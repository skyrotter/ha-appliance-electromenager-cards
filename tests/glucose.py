"""Run from repo root with Python Playwright and Chromium. All readings are synthetic."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from pathlib import Path
import sys
import json
from shutil import which
from playwright.sync_api import sync_playwright

def capture_review(page):
    """Capture the built picker with a fixed synthetic clock, no upstream data."""
    from io import BytesIO
    from PIL import Image

    page.emulate_media(reduced_motion="no-preference")
    page.clock.install(time="2026-01-01T11:59:50Z")
    page.clock.pause_at("2026-01-01T12:00:00Z")
    page.add_style_tag(content="""
        body {margin:0;display:block}
        main {width:700px;padding:26px 28px;background:#eef3f7}
        header {font:700 24px Arial;letter-spacing:-.5px}
        header small {float:right;font:700 12px Arial;letter-spacing:1px;
            background:#dbe6ef;border-radius:16px;padding:7px 12px}
        section {display:flex;gap:20px;align-items:flex-start}
        article {display:grid;gap:9px;text-align:center}
        h3 {font:600 14px Arial;color:#476075;margin:18px 0 10px}
        appliance-card {box-shadow:0 2px 5px #2838550c}
        main.pair {width:520px;min-height:442px}
    """)
    page.evaluate("""() => {
      document.body.innerHTML = '<main><header>Nightscout<small>SYNTHETIC DATA</small></header></main>';
      const main = document.querySelector('main');
      window.row = (caption, models, width, age=60000) => {
        const label=document.createElement('h3');
        label.textContent=caption;
        const group=document.createElement('section');
        main.append(label,group);
        return models.map((model,i)=>{
          const x=make('nightscout',model,width,age);
          const sample=x.h.states['sensor.g'];
          if(i%2 || model==='FreeStyle Libre 3 Plus'){
            sample.state='5.9';
            sample.attributes.unit_of_measurement='mmol/L';
            x.update();
          }
          const box=document.createElement('article');
          box.append(x.card);group.append(box);
          return x;
        });
      };
      row('340 px   /   Manual artwork', ['Dexcom G6','Dexcom G7'],340);
      row('160 px   /   Manual artwork', ['FreeStyle Libre 2','FreeStyle Libre 2 Plus',
           'FreeStyle Libre 3','FreeStyle Libre 3 Plus'],160);
    }""")
    def shot():
        return page.screenshot(clip=page.locator("main").bounding_box())

    Path("docs/glucose-monitor.png").write_bytes(shot())
    page.evaluate("""() => {
      const main=document.querySelector('main');
      main.className='pair';
      main.querySelectorAll('section,h3').forEach(e=>e.remove());
      window.wide=row('340 px   /   Source time expires', ['Dexcom G7'],340,599000)[0];
      window.narrow=row('160 px   /   Unavailable', ['FreeStyle Libre 3 Plus'],160)[0];
      const [a,b]=main.querySelectorAll('section');
      const [l,r]=main.querySelectorAll('h3');
      a.firstChild.prepend(l);b.firstChild.prepend(r);
      a.append(b.firstChild);b.remove();
    }""")
    values=page.locator('strong')
    assert values.all_text_contents()==['106','5.9']
    frames=[Image.open(BytesIO(shot()))]
    # Advance the timer only. No HA update is sent to the wide card.
    page.evaluate("""() => {
      window.freezeOpacity = x => {
        const svg = x.card.firstElementChild.shadowRoot.querySelector('svg');
        const fade = svg.getAnimations().find(a=>a.transitionProperty==='opacity');
        if(!fade) throw Error('Missing opacity transition');
        fade.pause();
        fade.currentTime=0;
        return fade;
      };
    }""")
    page.clock.run_for(1001)
    page.evaluate("window.fades=[freezeOpacity(wide)]")
    assert values.all_text_contents()==['—','5.9']
    page.evaluate("""() => {
      narrow.h.states['sensor.g'].state='unavailable';
      narrow.update();
      fades.push(freezeOpacity(narrow));
    }""")
    assert values.all_text_contents()==['—','—']
    assert page.locator('time').all_text_contents()==['','']
    assert page.locator('span').all_text_contents()==['No current reading']*2
    # Sample Chromium's own opacity transitions at fixed times.
    for ms in (0, 55, 110, 165, 220):
        page.evaluate("""ms => {
          for(const anim of fades){
            anim.pause();anim.currentTime=ms;
          }
        }""",ms)
        frames.append(Image.open(BytesIO(shot())))
    assert len({frame.size for frame in frames})==1
    frames[0].save("docs/glucose-monitor.gif", save_all=True, append_images=frames[1:],
                   duration=[2400,50,60,50,60,2600],loop=0)
    print("Captured synthetic picker evidence in docs/glucose-monitor.{png,gif}")


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
Thread(target=server.serve_forever, daemon=True).start()
base = "http://127.0.0.1:%s" % server.server_port
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which("chromium"))
    p = browser.new_page(locale="en-GB", timezone_id="UTC", viewport={"width": 1100, "height": 960})
    errors = []
    p.on("pageerror", lambda e: errors.append(str(e)))
    remote = []
    def local_only(route):
        if route.request.url.startswith(base + "/"):
            route.continue_()
        else:
            remote.append(route.request.url)
            route.abort()
    p.route("**/*", local_only)
    p.goto(base + "/")
    p.set_content('<style>body{display:flex;flex-wrap:wrap;align-content:start;align-items:flex-start;background:#eef2f5;color:#213748;font:16px Arial;gap:10px}appliance-card{height:auto!important;display:block;background:white;border-radius:18px}</style>')
    p.add_script_tag(url=base + "/dist/ha-appliance-electromenager-cards.js", type="module")
    p.evaluate("""async () => {
      const tag = 'appliance-glucose-monitor-card';
      await customElements.whenDefined('appliance-card');
      window.make = (source='nightscout', model='', width=160,age=60000) => {
        const card = document.createElement('appliance-card');
        card.style.width = width+'px';
        const config = {appliance:tag,source,model,entity:'sensor.g'};
        card.setConfig(config);
        const h = {language:'en',devices:{a:{config_entries:['entry']}},states:{},entities:{},
          callService(){throw Error('service')},callWS(){throw Error('request')}};
        function add(id,state,device_class,extra={}) {
          h.entities[id]={platform:source,device_id:source==='nightscout'?null:'a'};
          h.states[id]={entity_id:id,state,attributes:{device_class,...extra}};
        }
        const date=new Date(Date.now()-age).toISOString();
        add('sensor.g','106','blood_glucose_concentration',{unit_of_measurement:'mg/dL',...(source==='nightscout'?{date,direction:'Flat'}:{})});
        if(source==='libreview'){
          // PTST 1.1.9 GlucoseSensor has no device class or device association.
          add('sensor.g','106',undefined,{state_class:'measurement',unit_of_measurement:'mg/dl',
            value_mg_dl:106,value_mmol_l:5.9,app_unit_of_measurement:'mmol/L',trend:'stable',
            measurement_timestamp:date.slice(0,19)+'+00:00'});
          delete h.states['sensor.g'].attributes.device_class;
          delete h.entities['sensor.g'].device_id;
          delete h.devices;
        } else if(source!=='nightscout') {
          Object.assign(config,{entity_time:'sensor.t',entity_trend:'sensor.d'});
          if(source==='librelinkup') config.entity_stale='binary_sensor.s';
          add('sensor.t',date,'timestamp');
          add('sensor.d','steady','enum');
          add('binary_sensor.s','off','problem');
          card.setConfig(config);
        } else {
          delete h.devices;
          delete h.entities['sensor.g'].device_id;
        }
        card.hass=h;
        document.body.append(card);
        return {h,card,config,update:()=>card.hass=h};
      };
      window.f=make('nightscout');
    }""")
    p.wait_for_function("f.card.querySelector('appliance-glucose-monitor-card')?.shadowRoot?.querySelector('strong')", timeout=5000)
    p.evaluate("""async () => {
      const check=(a,b)=>{if(a!==b) throw Error(JSON.stringify([a,b]))};
      const root=x=>x.card.firstElementChild.shadowRoot;
      const text=(x,s='strong')=>root(x).querySelector(s).textContent;
      const test=(x,expect='—')=>{x.update();check(text(x),expect)};
      const {h,card,config}=f, g=h.states['sensor.g'];
      test(f,'106');check(text(f,'span'),'mg/dL →');
      const old=g.attributes.date;
      // An unchanged value can advance when date is on the very same entity.
      const newer=new Date(Date.now()-1000).toISOString().replace('Z','000+00:00');
      g.attributes.date=newer;test(f,'106');
      check(text(f,'time'),new Date(newer).toLocaleTimeString());
      g.attributes.date=old;test(f);
      for(const v of [undefined,'unknown','unavailable',Date.now(),newer.slice(0,19),
                      '2026-02-30T10:20:00Z','bad',new Date(Date.now()+60000).toISOString()]){
        g.attributes.date=v;test(f);
      }
      g.attributes.date=newer;
      for(const v of ['unknown','unavailable','0','-1','3x','Infinity','',null]){g.state=v;test(f)}
      g.state='5.9';g.attributes.unit_of_measurement='mmol/L';delete g.attributes.direction;
      test(f,'5.9');check(text(f,'span'),'mmol/L');
      g.attributes.unit_of_measurement='mg';test(f);
      g.attributes.unit_of_measurement='mg/dL';g.attributes.restored=true;test(f);delete g.attributes.restored;
      delete h.entities['sensor.g'];test(f);
      h.entities['sensor.g']={platform:'dexcom'};test(f);
      h.entities['sensor.g']={platform:'nightscout'};test(f,'5.9');
      for(const source of ['dexcom','librelinkup']) {
        for(const order of ['timestamp-first','value-first','unchanged']) {
          const x=make(source), states=x.h.states, value=states['sensor.g'], time=states['sensor.t'];
          const hidden=()=>{
            test(x);check(text(x,'time'),'');check(text(x,'span'),'No current reading');
          };
          hidden();
          const before=time.state;
          if(order==='value-first'){value.state='108';hidden()}
          time.state=new Date(Date.now()-500).toISOString();hidden();
          states['sensor.d'].state='rising';hidden();
          if(order==='timestamp-first'){value.state='108';hidden()}
          time.state=before;hidden();
          value.state='unavailable';hidden();
          time.state=new Date().toISOString();hidden();
          value.state='109';value.attributes.restored=true;hidden();
          delete value.attributes.restored;hidden();
          states['binary_sensor.s'].state='unavailable';hidden();
          x.h.entities['sensor.t'].device_id='other';hidden();
          // A plausible date on a different platform must not bypass the hold.
          value.attributes.date=time.state;x.card.setConfig({...x.config,source:'nightscout'});hidden();
        }
      }
      // Synthetic offline SDK probe. March 31 local 08:13 is two hours ahead.
      const realNow=Date.now;
      Date.now=()=>Date.parse('2026-03-31T06:14:00Z');
      const fixed=make('libreview'), fa=fixed.h.states['sensor.g'].attributes;
      fa.Timestamp='3/31/2026 8:13:25 AM';
      fa.FactoryTimestamp='3/31/2026 6:13:25 AM';
      fa.measurement_timestamp='2026-03-31T06:13:25+00:00';
      test(fixed,'106');check(text(fixed,'time'),'06:13:25');
      fa.measurement_timestamp='2026-03-31T08:13:25+00:00';test(fixed);
      delete fa.measurement_timestamp;test(fixed);
      Date.now=realNow;
      const lv=make('libreview','FreeStyle Libre 3',160);
      const sample=lv.h.states['sensor.g'], a=sample.attributes;
      const stamp=a.measurement_timestamp;
      test(lv,'106');check(text(lv,'span'),'mg/dL →');
      check(text(lv,'footer').includes('PTST'),true);
      for(const [trend,arrow] of [['decreasing_fast','↓'],['decreasing','↘'],['stable','→'],
          ['increasing','↗'],['increasing_fast','↑'],['Flat',''],['unknown',''],[undefined,'']]){
        a.trend=trend;test(lv,'106');check(text(lv,'span'),('mg/dL '+arrow).trim());
      }
      // Regional wall time differs by two hours. Only measurement_timestamp is eligible.
      a.Timestamp=new Date(Date.now()+7200000).toISOString();
      a.FactoryTimestamp='3/31/2026 6:13:25 AM';
      test(lv,'106');check(text(lv,'time'),new Date(stamp).toLocaleTimeString());
      a.measurement_timestamp=new Date(Date.now()-5000).toISOString().slice(0,19)+'Z';
      const advanced=a.measurement_timestamp;
      test(lv,'106');check(text(lv,'time'),new Date(advanced).toLocaleTimeString());
      a.date=advanced;sample.last_updated=advanced;sample.last_changed=advanced;
      lv.h.states['sensor.t']={state:advanced,attributes:{device_class:'timestamp'}};
      for(const invalid of [stamp,undefined,Date.now(),null,'',advanced.slice(0,19),
          advanced.slice(0,19)+'+01:00',a.Timestamp,a.FactoryTimestamp,'2026-02-30T03:00:00Z']){
        a.measurement_timestamp=invalid;test(lv);check(text(lv,'span'),'No current reading');
        check(text(lv,'time'),'');check(text(lv,'footer').includes('Unofficial API'),true);
      }
      a.measurement_timestamp=advanced;
      for(const bad of ['107','unknown','unavailable','NaN','Infinity','-1','0',null,106]){
        sample.state=bad;test(lv);
      }
      sample.state='106';
      for(const [key,bad] of [['value_mg_dl',107],['value_mg_dl',Infinity],['value_mmol_l',0],
          ['value_mmol_l',7.2],['value_mmol_l',undefined],['value_mg_dl','106'],
          ['app_unit_of_measurement',undefined],['unit_of_measurement','mg/L'],
          ['state_class',undefined],['device_class','timestamp'],['restored',true]]){
        const save=a[key];a[key]=bad;test(lv);a[key]=save;
      }
      a.value_mg_dl=108;a.value_mmol_l=6;sample.state='108';test(lv); // same timestamp, different sample
      a.value_mg_dl=106;a.value_mmol_l=5.9;sample.state='106';test(lv,'106');
      lv.h.entities['sensor.g'].platform='librelinkup';test(lv);
      lv.h.entities['sensor.g'].platform='libreview';lv.h.connected=false;test(lv);
      lv.h.connected=true;test(lv,'106');
      a.unit_of_measurement='mmol/L';sample.state='5.9';test(lv,'5.9');check(text(lv,'span'),'mmol/L');
      const converted=make('libreview'), cv=converted.h.states['sensor.g'];
      Object.assign(cv.attributes,{measurement_timestamp:advanced,app_unit_of_measurement:'mg/dL',unit_of_measurement:'mmol/L',value_mmol_l:106/18});
      cv.state=String(106/18);test(converted,cv.state);
      check(converted.card.scrollWidth<=160,true);
      const expired=make('libreview','',160,301000);test(expired);
      expired.h.states['sensor.g'].last_updated=advanced;test(expired);
      let n=make('nightscout'), v=n.h.states['sensor.g'];
      test(n,'106');check(text(n,'span'),'mg/dL →');
      delete v.attributes.direction;test(n,'106');check(text(n,'span'),'mg/dL');
      n=make('nightscout','',160,599700);v=n.h.states['sensor.g'];test(n,'106');
      await new Promise(resolve=>setTimeout(resolve,500));check(text(n),'—');check(text(n,'time'),'');
      v.last_updated=new Date().toISOString();test(n);
      document.querySelectorAll('appliance-card').forEach(el=>el.remove());
      const form=await customElements.get(config.appliance).getConfigForm();
      check(form.schema.length,3);
      check(form.schema[0].selector.select.options.map(x=>x.value).join(','),'nightscout,libreview');
      check(form.schema[1].selector.entity.device_class,undefined);
      check(root(f).querySelectorAll('a,button,input,select,[role=button],[tabindex]').length,0);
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
        const x=make('nightscout',model,340);test(x,'106');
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
    if "--media" in sys.argv:
        capture_review(p)
    p.evaluate("""() => {
        document.body.replaceChildren();
        document.body.append(document.createElement('main'));
        const main=document.querySelector('main');
        main.style.cssText='width:520px;padding:22px;background:#eef3f7';
        main.innerHTML='<h2 style="margin:0 0 16px">PTST LibreView · Synthetic data</h2><section style="display:flex;gap:20px;align-items:start"></section>';
        const wide=make('libreview','FreeStyle Libre 2 Plus',340);
        const compact=make('libreview','FreeStyle Libre 3',160);
        const state=compact.h.states['sensor.g'];
        state.state='5.9';state.attributes.unit_of_measurement='mmol/L';compact.update();
        main.querySelector('section').append(wide.card,compact.card);
        window.probe=compact;
    }""")
    assert p.locator("strong").all_text_contents()==["106","5.9"]
    if "--media" in sys.argv:
        p.locator("main").screenshot(path="docs/glucose-libreview.png")
    for path in Path("src/i18n").glob("*.json"):
        labels = json.loads(path.read_text())["glucose"]
        p.evaluate("language=>probe.card.setConfig({...probe.config,language})", path.stem)
        assert p.locator("footer").last.text_content() == labels["notice"]+" "+labels["libre"], path
        assert p.evaluate("probe.card.scrollWidth<=160"), path
    assert p.locator("main button,main a,main input,main [role=button]").count()==0
    p.evaluate("""() => {
        const a=probe.h.states['sensor.g'].attributes;
        a.measurement_timestamp=new Date(Date.now()-310000).toISOString().slice(0,19)+'Z';
        probe.update();
    }""")
    assert p.locator("strong").all_text_contents()==["106","—"]
    assert not remote, remote
    if "--media" in sys.argv:
        # The untouched wide card must expire locally, without an HA event.
        p.clock.run_for(240001)
        assert p.locator("strong").all_text_contents()==["—","—"]
        p.clock.resume()
    p.goto(base + "/docs/demo.html", wait_until="domcontentloaded")
    demo = p.locator("appliance-glucose-monitor-card strong").first
    assert demo.text_content(timeout=30000) == "5.7"
    print("Demo entry passed")
    assert not errors, errors
    print("Glucose checks passed (built picker, form, Nightscout, PTST LibreView, two split-source holds, expiry, reduced motion, 160px and 340px)")
    browser.close()
server.shutdown()
