/* Porte rabattable (#1085) : dw-f = porte fermée (façade autour de la fenêtre), dw-b = porte ouverte à plat devant la cuve. */
// Bosch UK Home Connect dishwasher fronts, exact dimensions and panel/finish
// grouping from OEM product images. Integrated cabinetry is a neutral visual
// placeholder (manufacturer finish N/A), not a marketed appliance colour.
const BOSCH_DISHWASHERS = Object.freeze({
  bosch_sbh4hvx14g:["SBH4HVX14G",865,598,"built","cabinet","lighttop"],
  bosch_smd6ycx02g:["SMD6YCX02G",815,598,"built","cabinet","lighttop"],
  bosch_smd6zcx61g:["SMD6ZCX61G",815,598,"built","cabinet","lighttop"],
  bosch_smd8ycx04g:["SMD8YCX04G",815,598,"built","cabinet","lighttop"],
  bosch_smh4htx11g:["SMH4HTX11G",815,598,"built","cabinet","lighttop"],
  bosch_smh4hvx14g:["SMH4HVX14G",815,598,"built","cabinet","lighttop"],
  bosch_smi2hts06g:["SMI2HTS06G",815,598,"semi","steel","strip"],
  bosch_sms2hvi06g:["SMS2HVI06G",845,600,"free","steel","basic"],
  bosch_sms2hvw06g:["SMS2HVW06G",845,600,"free","white","basic"],
  bosch_sms2iti67g:["SMS2ITI67G",845,600,"free","steel","small"],
  bosch_sms2itw67g:["SMS2ITW67G",845,600,"free","white","small"],
  bosch_sms4eki06g:["SMS4EKI06G",845,600,"free","steel","wide"],
  bosch_sms4ekw06g:["SMS4EKW06G",845,600,"free","white","wide"],
  bosch_sms4emi06g:["SMS4EMI06G",845,600,"free","steel","wide"],
  bosch_sms4emw06g:["SMS4EMW06G",845,600,"free","white","wide"],
  bosch_sms6tci02g:["SMS6TCI02G",845,600,"free","steel","premium"],
  bosch_sms6zci10g:["SMS6ZCI10G",845,600,"free","steel","wide"],
  bosch_sms6zcw10g:["SMS6ZCW10G",845,600,"free","white","wide"],
  bosch_smv2htx02g:["SMV2HTX02G",815,598,"built","cabinet","darktop"],
  bosch_smv2itx55g:["SMV2ITX55G",815,598,"built","cabinet","darktop"],
  bosch_smv4eax23g:["SMV4EAX23G",815,598,"built","cabinet","lighttop"],
  bosch_smv4ecx23g:["SMV4ECX23G",815,598,"built","cabinet","lighttop"],
  bosch_smv6zcx10g:["SMV6ZCX10G",815,598,"built","cabinet","lighttop"],
  bosch_sps2ikw01g:["SPS2IKW01G",845,450,"free","white","basic"],
  bosch_sps4hmi14g:["SPS4HMI14G",845,450,"free","steel","wide"],
  bosch_sps4hmw14g:["SPS4HMW14G",845,450,"free","white","wide"],
  bosch_spv2hkx02g:["SPV2HKX02G",815,448,"built","cabinet","darktop"],
  bosch_spv4emx17g:["SPV4EMX17G",815,448,"built","cabinet","lighttop"],
});
const boschDishwasher = model => {
 const [sku,height,width,type,finish,panel]=BOSCH_DISHWASHERS[model], built=type==='built', semi=type==='semi', steel=finish==='steel', h=height>=860?122:height>=840?119:115, w=h*width/height,x=60-w/2,b=129,y=b-h,top=y+5,ctrl=top+11,doorTop=built?y+3:ctrl+2,winW=w-12;
 const dark=panel==='darktop'||['wide','premium','strip'].includes(panel), panelW=(panel==='premium'?.66:panel==='wide'||panel==='strip'?.67:panel==='small'?.25:.62)*w;
 const finishFill=built||semi?'url(#ID-dw-cabinet)':steel?'url(#ID-dw-steel)':'url(#ID-dw-white)';
 const controls=(cy,hidden=false)=>`<g class="bdw-controls ${hidden?'bdw-hidden-controls':''}"><rect x="${x+2}" y="${cy-5}" width="${w-4}" height="10" rx=".5" fill="${hidden?(panel==='darktop'?'#25282c':'url(#ID-dw-steel)'):(steel||semi?'url(#ID-dw-steel)':'url(#ID-dw-white)')}"/><rect x="${60-panelW/2}" y="${cy-2.7}" width="${panelW}" height="${panel==='premium'?6.7:5.2}" rx=".55" fill="${dark||panel==='small'?'#25282b':'#dadcde'}" stroke="#6a6c70" stroke-width=".35"/><rect x="${60-(panel==='small'?5:4)}" y="${cy-1.9}" width="${panel==='small'?10:8}" height="3.9" rx=".45" fill="#101318"/><text class="lcd bdw-lcd" x="60" y="${cy+.3}" text-anchor="middle" dominant-baseline="middle" style="font-size:1.9px;fill:#d1edff;">--</text><g fill="${dark?'#82878e':'#7b7e83'}">${[-4,-3,-2,2,3,4].map(i=>`<circle cx="${60+i*(panelW/11)}" cy="${cy}" r=".55"/>`).join('')}</g>${hidden?'':`<circle cx="${x+6}" cy="${cy}" r="1.2" fill="none" stroke="#808489" stroke-width=".4"/><circle cx="${x+w-6}" cy="${cy}" r=".75" fill="none" stroke="#85898e" stroke-width=".4"/>`}</g>`;
 return `<defs>${DEFS}
 <linearGradient id="ID-dw-steel" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#66696c"/><stop offset=".17" stop-color="#b0b2b2"/><stop offset=".47" stop-color="#e2e2df"/><stop offset=".72" stop-color="#b6b7b7"/><stop offset="1" stop-color="#707274"/></linearGradient>
 <linearGradient id="ID-dw-white" x1="0" y1="0" x2="1" y2=".3"><stop stop-color="#c9cbd0"/><stop offset=".3" stop-color="#fafafa"/><stop offset=".75" stop-color="#e9e9e9"/><stop offset="1" stop-color="#c4c6c8"/></linearGradient>
 <linearGradient id="ID-dw-cabinet" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e0e1e1"/><stop offset=".35" stop-color="#f7f7f6"/><stop offset="1" stop-color="#d7d9da"/></linearGradient>
 <linearGradient id="ID-dw-tub" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#6e747a"/><stop offset="1" stop-color="#353c43"/></linearGradient>
 </defs><g class="bosch-dw" data-model="${model}" data-installation="${type}" data-width="${width}" data-finish="${finish}" role="img" aria-label="Bosch ${sku}, ${width} mm ${type}">
 <ellipse cx="60" cy="131" rx="${w/2}" ry="4" fill="url(#ID-shadow)"/>
 <rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".6" fill="url(#ID-dw-steel)" stroke="#96989c" stroke-width=".45"/>
 <rect x="${x+4}" y="${doorTop}" width="${w-8}" height="${b-doorTop-7}" rx="2" fill="url(#ID-dw-tub)" stroke="#a4a7aa" stroke-width=".75"/>
 <g stroke="#adb3ba" fill="none" stroke-width=".8"><path d="M${x+8} ${doorTop+23}H${x+w-8}M${x+8} ${doorTop+26}H${x+w-8}M${x+8} ${b-27}H${x+w-8}M${x+8} ${b-24}H${x+w-8}"/>${Array.from({length:7},(_,i)=>`<path d="M${x+8+i*winW/7} ${doorTop+18}v5M${x+8+i*winW/7} ${b-34}v7"/>`).join('')}</g>
 <g class="bdw-door" style="--bdw-hinge:${b-7}px"><rect x="${x+1}" y="${doorTop}" width="${w-2}" height="${b-doorTop-7}" rx=".35" fill="${finishFill}"/><path d="M${x+2} ${doorTop+1}H${x+w-2}" stroke="#fff" stroke-opacity=".65" stroke-width=".5"/>${type==='free'?`<path d="M${60-panelW/2} ${ctrl+1}H${60+panelW/2}Q${60+panelW/2-2} ${ctrl+8} 60 ${ctrl+8}T${60-panelW/2} ${ctrl+1}Z" fill="#5a5d61"/><path d="M${60-panelW/2+2} ${ctrl+1.5}H${60+panelW/2-2}" stroke="#ececec" stroke-width="1.1"/>`:''}</g>
 ${built?controls(doorTop+3,true):controls(ctrl-4)}
 ${type==='free'?`<path d="M${x+1} ${b-8}H${x+w-1}" stroke="#121416" stroke-width="1.6"/><rect x="${x+1}" y="${b-6}" width="${w-2}" height="5.5" fill="${finishFill}"/>`:''}
 <g class="bdw-open-door" opacity="0"><path d="M${x+2} ${b-7}H${x+w-2}L${x+w+3} ${b+3}H${x-3}Z" fill="url(#ID-dw-steel)" stroke="#696d73" stroke-width=".5"/></g>
 <g class="bdw-symbol" aria-hidden="true"><circle cx="${x+w+7}" cy="${y+9}" r="3.3" fill="none" stroke="#5b9ad9" stroke-width=".9" stroke-dasharray="3 2"/></g><g class="bdw-lock" aria-hidden="true" fill="none" stroke="#8a9eaa" stroke-width=".8"><rect x="${x+w+5}" y="${y+20}" width="4" height="3" rx=".5"/><path d="M${x+w+5.8} ${y+20}v-1.5a1.2 1.2 0 0 1 2.4 0v1.5"/></g>
 </g>`;
};
SVG.dishwasher = (c) => Object.hasOwn(BOSCH_DISHWASHERS,c?.model) ? boschDishwasher(c.model) : `
<defs>${DEFS}<clipPath id="ID-win"><rect x="22" y="38" width="76" height="76" rx="4"/></clipPath>
<clipPath id="ID-dwd"><path clip-rule="evenodd" d="M13 23H107V118H13ZM26 38H94a4 4 0 0 1 4 4V110a4 4 0 0 1 -4 4H26a4 4 0 0 1 -4 -4V42a4 4 0 0 1 4 -4Z"/></clipPath>
<linearGradient id="ID-tub" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b646d"/><stop offset="1" stop-color="#2c3238"/></linearGradient></defs>
<ellipse class="floorlight" cx="60" cy="135" rx="9" ry="2.2"/>
<ellipse cx="60" cy="133" rx="50" ry="5" fill="url(#ID-shadow)"/>
<g>
  <rect x="14" y="8" width="92" height="120" rx="6" fill="url(#ID-inox)" stroke="#9aa2ab" stroke-width=".8"/>
  <rect x="14" y="8" width="92" height="15" rx="6" fill="url(#ID-dark)"/>
  <rect x="14" y="17" width="92" height="6" fill="url(#ID-dark)"/>
  ${lcd(45, 10, 30, 11)}
  <circle class="led l1" cx="22" cy="15.5" r="1.4"/><circle class="led l2" cx="28" cy="15.5" r="1.4"/>
  <circle class="led l4" cx="34" cy="15.5" r="1.4"/>
  <rect x="82" y="12.5" width="7" height="6" rx="1.5" fill="#3b424a" stroke="#58616b" stroke-width=".5"/>
  <rect x="92" y="12.5" width="7" height="6" rx="1.5" fill="#3b424a" stroke="#58616b" stroke-width=".5"/>
  <rect x="17" y="24" width="86" height="94" rx="3" fill="#8d959f"/><rect x="19" y="26" width="82" height="91" rx="3" fill="url(#ID-tub)"/>
  <path d="M20.5 62v8M99.5 62v8M20.5 100v8M99.5 100v8" stroke="#aab2ba" stroke-width="1.2"/>
  <g clip-path="url(#ID-win)">
    <g class="wash-light"><rect x="22" y="38" width="76" height="76" fill="#8fd3ff" opacity=".18"/></g>
    <path d="M26 62h68M26 66h68" stroke="#aab2ba" stroke-width="1.1"/>
    <path d="M30 62v-8M42 62v-8M54 62v-8M66 62v-8M78 62v-8M90 62v-8" stroke="#aab2ba" stroke-width=".7"/>
    <path d="M32 61l2-12h7l2 12z M47 61l2-12h7l2 12z M65 61l2-12h7l2 12z M80 61l2-12h7l2 12z" fill="#dff3ff" opacity=".7" stroke="#fff" stroke-width=".5"/>
    <path d="M26 100h68M26 104h68" stroke="#aab2ba" stroke-width="1.1"/>
    <ellipse cx="33" cy="88" rx="3.2" ry="13" fill="#f6f7f9" stroke="#c8ced5" stroke-width=".6"/>
    <ellipse cx="43" cy="88" rx="3.2" ry="13" fill="#f6f7f9" stroke="#c8ced5" stroke-width=".6"/>
    <ellipse cx="53" cy="88" rx="3.2" ry="13" fill="#f6f7f9" stroke="#c8ced5" stroke-width=".6"/>
    <ellipse cx="63" cy="91" rx="2.6" ry="10" fill="#e7f1fb" stroke="#c8ced5" stroke-width=".6"/>
    <ellipse cx="72" cy="91" rx="2.6" ry="10" fill="#e7f1fb" stroke="#c8ced5" stroke-width=".6"/>
    <path d="M80 99l3-14h9l3 14z" fill="#c4473a"/>
    <g class="arm arm-top"><rect x="36" y="68" width="48" height="2.6" rx="1.3" fill="#9aa3ad"/></g>
    <g class="arm arm-bot"><rect x="30" y="107" width="60" height="3" rx="1.5" fill="#9aa3ad"/></g>
    <circle cx="60" cy="69.3" r="2" fill="#7d868f"/><circle cx="60" cy="108.5" r="2.4" fill="#7d868f"/>
    <g class="jets">
      <path d="M40 106l-6-38M50 106l-2-40M70 106l2-40M80 106l6-38M45 67l-4-22M75 67l4-22"/>
    </g>
    <g class="drops">
      <circle cx="35" cy="44" r="1"/><circle cx="52" cy="46" r="1.2"/><circle cx="68" cy="43" r="1"/><circle cx="86" cy="47" r="1.1"/>
    </g>
    <g class="steam-in"><path d="M40 112q-4-10 2-18t0-16M60 112q-4-10 2-18t0-16M80 112q-4-10 2-18t0-16"/></g>
  </g>
  <rect x="14" y="118" width="92" height="10" rx="2" fill="#2b3036"/>
  <g class="dw-f"><g clip-path="url(#ID-dwd)"><rect x="14" y="8" width="92" height="120" rx="6" fill="url(#ID-inox)" stroke="#9aa2ab" stroke-width=".8"/></g>
  <rect x="40" y="26" width="40" height="5" rx="2.5" fill="#7c848d"/>
  <rect x="41" y="26" width="38" height="2.4" rx="1.2" fill="#2f353b" opacity=".6"/>
    <rect x="22" y="38" width="76" height="76" rx="4" fill="url(#ID-gloss)"/>
    <rect x="22" y="38" width="76" height="76" rx="4" fill="none" stroke="#7e8790" stroke-width="1.2"/></g>
  <g class="dw-b"><path d="M15 118H105L112 131H8Z" fill="url(#ID-inox)" stroke="#8a929b" stroke-width=".6"/><path d="M8 131H112V134.5Q112 136 110.5 136H9.5Q8 136 8 134.5Z" fill="#8b939c"/>
    <path d="M20 119.8H100L105 129H15Z" fill="#dfe3e7" stroke="#a7afb8" stroke-width=".5"/><path d="M48 122H62L63 127H47Z" fill="#59616a"/><path d="M66 122H73L74.4 127H66.8Z" fill="#7d868f"/></g>
</g>`;
