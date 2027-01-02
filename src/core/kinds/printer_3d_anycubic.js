// Adapted from a0654402. Only explicit Anycubic SVG profiles use these job words.
const acProfile = c => p3VerifiedModel(c)?.label.startsWith("Anycubic ");
const acJob = (hass,c,raw) => {
  const words = {
    print:"printing", pause:"paused", finish:"finished", stop:"stopped", free:"idle", available:"idle",
    downloading:"busy", checking:"busy", monitoring:"busy", slicing:"busy", leveling:"busy",
    levelling:"busy", moving:"busy", drying:"busy", init:"busy", online:"ready"
  };
  // Cloud can retain the previous result while the printer prepares the next job.
  // Never override a lost connection, a fault or an explicit current job.
  const stage = hass.states[c.stage];
  if (["online","idle","busy","available","free"].includes(raw) && stage && domainOf(c.stage)==="sensor") {
    const job = String(stage.state).trim().toLowerCase();
    if (["printing","print","paused","pause","pausing","resuming","preheating","slicing","checking","downloading","levelling","stopping"].includes(job)) raw=job;
    else if (["online","idle","available","free"].includes(raw) && ["finished","complete","completed","failed","stopped","cancelled","canceled"].includes(job)) raw=job;
  }
  return Object.hasOwn(words,raw) ? words[raw] : raw;
};
// One 1-based loaded-slot sensor per ACE. Do not shift indexes across missing slots.
const acReportedSlots = (hass,c,status) => {
  const entries=v=>Array.isArray(v) ? v : p3List(v);
  const units=entries(c.ams_active);
  return entries(c.ams).slice(0,8).map((entry,i)=>{
    const id=typeof entry==="string" ? entry : "";
    const st=domainOf(id)==="sensor" && hass.states[id], a=st?.attributes || {};
    const value=String(st?.state ?? "").trim();
    const missing=!value || ["unknown","unavailable","none"].includes(value);
    const empty=!missing && (value.toLowerCase()==="empty" || a.spool_loaded===false || a.loaded===false);
    const type=missing ? "—" : value==="Unknown" ? "?" : value;
    const hex=[a.color_hex,a.color].map(v=>typeof v==="string" && v.trim().match(/^#?([a-f0-9]{6})(?:[a-f0-9]{2})?$/i)).find(Boolean);
    const color=!missing && !empty && hex ? "#"+hex[1] : null;
    const unit=units[Math.floor(i/4)];
    const active=!missing && !empty && !["off","unavailable"].includes(status) && typeof unit==="string" &&
      domainOf(unit)==="sensor" && hass.states[unit]?.state===String(i%4+1);
    return {id,name:type,type,empty,active,color,plain:true};
  });
};
