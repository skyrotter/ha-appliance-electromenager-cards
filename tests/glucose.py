"""Run from repo root with Python Playwright and Chromium. All readings are synthetic."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from shutil import which
from playwright.sync_api import sync_playwright

class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
Thread(target=server.serve_forever, daemon=True).start()
base = "http://127.0.0.1:%s" % server.server_port
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which("chromium"))
    p = browser.new_page(viewport={"width": 1100, "height": 960})
    errors = []
    p.on("pageerror", lambda e: errors.append(str(e)))
    p.goto(base + "/")
    p.set_content('<style>body{display:flex;flex-wrap:wrap;align-content:start;align-items:flex-start;background:#eef2f5;color:#213748;font:16px Arial;gap:10px}appliance-card{height:auto!important;display:block;background:white;border-radius:18px}</style>')
    p.add_script_tag(url=base + "/dist/ha-appliance-electromenager-cards.js", type="module")
    p.evaluate("""async () => {
      const tag = 'appliance-glucose-monitor-card';
      await customElements.whenDefined('appliance-card');
      window.make = (source='dexcom', model='', width=160,age=60000) => {
        const card = document.createElement('appliance-card');
        card.style.width = width+'px';
        const config = {appliance:tag,source,model,entity:'sensor.g',entity_time:'sensor.t',entity_stale:'binary_sensor.s'};
        card.setConfig(config);
        const h = {language:'en',devices:{a:{config_entries:['entry']}},states:{},entities:{},
          callService(){throw Error('service')},callWS(){throw Error('request')}};
        function add(id,state,device_class,extra={}) {
          h.entities[id]={platform:source,device_id:source==='nightscout'?null:'a'};
          h.states[id]={entity_id:id,state,attributes:{device_class,...extra}};
        }
        const date=new Date(Date.now()-age).toISOString();
        add('sensor.g','106','blood_glucose_concentration',{unit_of_measurement:'mg/dL',...(source==='nightscout'?{date,direction:'Flat'}:{})});
        add('sensor.t',date,'timestamp');
        add('binary_sensor.s','off','problem');
        card.hass=h;
        document.body.append(card);
        return {h,card,config,update:()=>card.hass=h};
      };
      window.f=make();
    }""")
    p.wait_for_function("f.card.querySelector('appliance-glucose-monitor-card')?.shadowRoot?.querySelector('strong')", timeout=5000)
    p.evaluate("""async () => {
      const check=(a,b)=>{if(a!==b) throw Error(JSON.stringify([a,b]))};
      const root=x=>x.card.firstElementChild.shadowRoot;
      const text=(x,s='strong')=>root(x).querySelector(s).textContent;
      const test=(x,expect='—')=>{x.update();check(text(x),expect)};
      const {h,card,config}=f, g=h.states['sensor.g'], t=h.states['sensor.t'];
      test(f,'106');check(text(f,'span'),'mg/dL');
      h.entities['sensor.d']={platform:'dexcom',device_id:'a'};
      h.states['sensor.d']={entity_id:'sensor.d',state:'rising',attributes:{device_class:'enum'}};
      card.setConfig({...config,entity_trend:'sensor.d'});test(f,'106');check(text(f,'span'),'mg/dL ↑');
      h.states['sensor.d'].state='unknown';test(f,'106');check(text(f,'span'),'mg/dL');
      card.setConfig(config);
      const old=t.state;
      t.state=new Date(Date.now()-1000).toISOString();test(f,'106');
      check(text(f,'time'),new Date(t.state).toLocaleTimeString());
      t.state=old;test(f);
      for(const v of [undefined,'unknown','unavailable','2026-02-30T10:20:00Z','bad',new Date(Date.now()+60000).toISOString()]){
        t.state=v;test(f);
      }
      t.state=new Date().toISOString();
      for(const v of ['unknown','unavailable','0','-1','3x','Infinity','',null]){g.state=v;test(f)}
      g.state='5.9';g.attributes.unit_of_measurement='mmol/L';test(f,'5.9');check(text(f,'span'),'mmol/L');
      g.attributes.unit_of_measurement='mg';test(f);
      g.attributes.unit_of_measurement='mg/dL';g.attributes.restored=true;test(f);delete g.attributes.restored;
      h.entities['sensor.t'].device_id='b';test(f);
      h.entities['sensor.t'].device_id='a';h.entities['sensor.t'].config_entry_id='wrong';test(f);
      delete h.entities['sensor.t'].config_entry_id;test(f,'5.9');
      const l=make('librelinkup'), stale=l.h.states['binary_sensor.s'];
      for(const v of ['on','unknown','unavailable']){stale.state=v;test(l)}
      stale.state='off';test(l,'106');
      l.h.entities['sensor.age']={platform:'librelinkup',device_id:'a'};
      l.h.states['sensor.age']={entity_id:'sensor.age',state:'1',attributes:{unit_of_measurement:'min'}};
      l.card.setConfig({...l.config,entity_age:'sensor.age'}); test(l,'106');
      l.h.states['sensor.age'].state='6';test(l);l.card.setConfig(l.config);
      l.h.entities['binary_sensor.s'].device_id='b';test(l);
      let n=make('nightscout'), v=n.h.states['sensor.g'];
      test(n,'106');check(text(n,'span'),'mg/dL →');
      delete v.attributes.direction;test(n,'106');check(text(n,'span'),'mg/dL');
      n=make('nightscout','',160,599700);v=n.h.states['sensor.g'];test(n,'106');
      await new Promise(resolve=>setTimeout(resolve,500));check(text(n),'—');check(text(n,'time'),'');
      v.last_updated=new Date().toISOString();test(n);
      document.querySelectorAll('appliance-card').forEach(el=>el.remove());
      const form=await customElements.get(config.appliance).getConfigForm();
      check(form.schema.length,7);
      const editor=document.createElement('appliance-card-editor');
      editor.hass=h;editor.setConfig({type:'custom:appliance-card',...config});
      document.body.append(editor);
      const opts=editor.querySelector('ha-form').schema.find(x=>x.name==='appliance').selector.select.options;
      check(opts.find(x=>x.value===config.appliance)?.label,'Glucose monitor');
      editor.remove();
      for(const model of form.schema.at(-1).selector.select.options){
        const x=make('nightscout',model);test(x,'106');
        check(x.card.scrollWidth<=160,true);
      }
      for(const model of form.schema.at(-1).selector.select.options) {
        const x=make('dexcom',model,340);test(x,'106');
        check(x.card.scrollWidth<=340,true);
      }
      const blank=make('nightscout','generic',160);
      blank.h.connected=false;test(blank);
      check(text(blank,'span'),'No current reading');
      const invalid=make('librelinkup','generic',340);
      invalid.h.states['binary_sensor.s'].state='unavailable';test(invalid);
      check(text(invalid,'time'),'');
    }""")
    p.emulate_media(reduced_motion="reduce")
    assert p.locator("svg").first.evaluate("e=>getComputedStyle(e).transitionDuration") == "0s"
    p.add_style_tag(content="appliance-card > * {height:auto!important}")
    p.screenshot(path="/tmp/glucose.png", full_page=True)
    p.goto(base + "/docs/demo.html", wait_until="domcontentloaded")
    demo = p.locator("appliance-glucose-monitor-card strong").first
    assert demo.text_content(timeout=30000) == "5.7"
    print("Demo entry passed")
    assert not errors, errors
    print("Glucose checks passed (built picker, form, 3 sources, expiry, reduced motion, 160px and 340px)")
    browser.close()
server.shutdown()
