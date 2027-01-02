// Issue 1237. The contact and plug are independent accessories.
const bekoProfile = (kind,c) => (kind==="washer" && c?.model==="beko_cm10121s") ||
  (kind==="dishwasher" && c?.model==="beko_bm4044i");

function bekoReport(m,c,hass) {
  function read(id,domain="sensor") {
    const e=hass.states[id], a=e?.attributes;
    if(!id || e?.entity_id!==id || domainOf(id)!==domain || !a || a.assumed_state || a.restored ||
       typeof e.state!=="string" || !e.state.trim() || ["unknown","unavailable"].includes(e.state)) return null;
    return e;
  }
  const reg=id=>hass.entities?.[id];
  function wd(id,key) {
    const e=read(id), r=reg(id), owner=reg(c.entity)?.device_id;
    if(!e || (r?.platform && r.platform!=="ha_washdata") || (r?.translation_key && r.translation_key!==key) ||
       (owner && r?.device_id && owner!==r.device_id)) return null;
    const {device_class:dc,unit_of_measurement:u}=e.attributes;
    if(key==="cycle_progress") return u==="%" && !dc ? e : null;
    return !u && (!dc || (key==="washer_state" && dc==="enum")) ? e : null;
  }
  function measure(id,dc,unit) {
    const e=read(id);
    return e && e.attributes.device_class===dc && e.attributes.unit_of_measurement===unit &&
      /^\d+(?:\.\d+)?$/.test(e.state) && Number.isFinite(Number(e.state)) ? e : null;
  }
  const op=wd(c.entity,"washer_state");
  const states={running:"running",paused:"paused",user_paused:"paused",idle:"idle",off:"off",
    starting:"idle",delay_wait:"idle",ending:"idle",finished:"finished",clean:"finished",
    anti_wrinkle:"idle",interrupted:"idle",force_stopped:"idle"};
  m.main=op && Object.hasOwn(states,op.state) ? op : null;
  m.status=m.main ? states[op.state] : "unavailable";
  const active=m.status==="running" || m.status==="paused";
  const phase=active && c.phase!==c.entity && wd(c.phase,"current_phase");
  m.phaseText=m.main ? "WashData · "+stateText(hass,op)+(phase?" · "+phase.state:"") : null;
  const progress=active && wd(c.progress,"cycle_progress");
  m.progress=progress && /^\d+(?:\.\d+)?$/.test(progress.state) && Number(progress.state)<=100 ? Number(progress.state) : null;
  const contact=read(c.door,"binary_sensor");
  m.door=contact && ["door","opening"].includes(contact.attributes.device_class) && ["on","off"].includes(contact.state) ? contact : null;
  m.pw=measure(c.power,"power","W");
  m.watts=m.wGrid=m.pw ? Number(m.pw.state) : null;
  m.energy=measure(c.energy,"energy","kWh");
  m.beko=true;
  return m;
}

for(const kind of ["washer","dishwasher"]) {
  const prev=SVG[kind];
  SVG[kind]=c=>bekoProfile(kind,c)?bekoFront(kind==="washer"):prev(c);
}

function bekoFront(washer) {
  return `<defs>
  <linearGradient id="ID-bkMetal" x2="1" y2=".09">
    <stop stop-color="#85868a"/><stop offset=".05" stop-color="#b7b8ba"/><stop offset=".44" stop-color="${washer?"#a19fa0":"#d6d8da"}"/><stop offset=".97" stop-color="#909195"/><stop offset="1" stop-color="#737478"/>
  </linearGradient>
  <linearGradient id="ID-bkGlass" x2=".36" y2="1"><stop stop-color="#53606b"/><stop offset=".5" stop-color="#14191e"/><stop offset="1" stop-color="#65707a"/></linearGradient>
  <radialGradient id="ID-bkSeal"><stop stop-color="#26272a"/><stop offset=".78" stop-color="#4a494c"/><stop offset=".84" stop-color="#121214"/><stop offset="1" stop-color="#242527"/></radialGradient>
  </defs>
  <g class="bk-front" fill="url(#ID-bkMetal)" stroke="#57595d" stroke-width=".5">
    <rect x="15" y="4" width="90" height="127.5" rx="1"/>
    <path d="M15 9h90M15 31h90"/><path d="M16 5h88" stroke="#eee"/>
    <text x="19" y="15" font-size="4" font-weight="bold" fill="#333" stroke="none">beko</text>
    ${washer?`<path d="M47 9v19H15M17 22h28l-3 5H20Z" fill="#424348"/>
     <path d="M41 21h5" stroke="#279ccc" stroke-width="1.2"/>
     <circle cx="60" cy="19" r="9" stroke="#d0d0d0" stroke-width="2" stroke-dasharray=".8 2.34"/>
     <circle cx="60" cy="19" r="5.6" fill="url(#ID-bkGlass)" stroke="#ccc"/>
     <rect x="74" y="12" width="24" height="13" rx=".8" fill="#17181c"/>
     <path d="M75 23h22" stroke="#898d92" stroke-dasharray="2 1"/>
     <circle cx="91" cy="119" r="8.5"/><path d="M89 111h4"/>
     <circle cx="60" cy="70" r="30" fill="#8c8d90"/>
     <circle cx="60" cy="70" r="25" fill="url(#ID-bkGlass)" stroke="#c2c4c8" stroke-width="3"/>
     <path d="M43 83Q59 67 77 83Q60 102 43 83" fill="#fff" opacity=".18"/>
     <g class="bk-leaf"><circle cx="60" cy="70" r="37" fill="url(#ID-bkSeal)"/>
      <circle cx="60" cy="70" r="25" fill="url(#ID-bkGlass)" stroke="#121314" stroke-width="2"/>
      <path d="M37 65Q43 42 68 49L51 67Z" fill="#fff" opacity=".14"/></g>`:
    `<path d="M15 119h90v12H15Z" fill="#797c81"/>
     <path d="M40 16h40v11H40Z" fill="#999b9e"/><path d="M41 17h38l-4 4H45Z" fill="#383b40"/>
     <circle cx="60" cy="21" r="5" fill="#15181a" stroke="#d3d4d6"/>
     <path d="M44 25h10m12 0h10" stroke-dasharray="1.5 1"/>
     <path d="M16 32h88" stroke="#eee"/>`}
    <path class="bk-report" d="M38 136h44" stroke="#1298ba" stroke-width="2.7" stroke-dasharray="5 5" stroke-linecap="round"/>
  </g>`;
}
