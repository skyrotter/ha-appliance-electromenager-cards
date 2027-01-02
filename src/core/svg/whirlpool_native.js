const WP_MODELS=Object.freeze({
 whirlpool_spiw309a2wf:["ac_split","SPIW309A2WF","White • EU","ac905"],
 whirlpool_spiw312a2wf:["ac_split","SPIW312A2WF","White • EU","ac905"],
 whirlpool_spiw409a2wf:["ac_split","SPIW409A2WF","White • EU","ac888"],
});
const whirlpoolModel=(kind,c)=>{
 const m=Object.prototype.hasOwnProperty.call(WP_MODELS,c?.model)?WP_MODELS[c.model]:null;
 return m?.[0]===kind?m:null;
};
const whirlpoolOptions=(kind)=>Object.entries(WP_MODELS).filter(([,m])=>m[0]===kind).map(([value,m])=>({value,label:`Whirlpool ${m[1]} (${m[2]})`}));
function whirlpoolSvg(kind,c){
 const [,sku,region,shape]=whirlpoolModel(kind,c);
 const defs=`<defs>${DEFS}
 <linearGradient id="ID-wp-ac" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c3cbd0"/><stop offset=".4" stop-color="#e2e7e9"/><stop offset=".6" stop-color="#f8f9fa"/><stop offset=".85" stop-color="#ccd4d9"/><stop offset="1" stop-color="#e1e5e7"/></linearGradient>
 </defs>`;
 const logo=(x,y,size=3.2)=>`<text x="${x}" y="${y}" font-family="Arial,sans-serif" font-size="${size}" font-weight="bold" text-anchor="middle" fill="#33383a">Whirlpool</text><path d="M${x-4} ${y+1}q-1-3 4-4t4 2q0 2-3 3" fill="none" stroke="#ac8b4e" stroke-width=".35" opacity=".75"/>`;
 const indicator=(x,y)=>`<g class="wp-indicator" transform="translate(${x} ${y})"><circle r="6.4" fill="#182229" stroke="#65777e" stroke-width=".6"/><circle r="4.5" fill="none" stroke="#a5b2b8" stroke-width="1.2" opacity=".4"/><circle class="wp-arc" r="4.5" fill="none" stroke="#67d7c7" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="10 18.27" transform="rotate(-90)"/><circle class="wp-point" r="1.9" fill="#a6b5bb"/></g>`;
  const x=shape==="ac888"?5:3,w=120-2*x,h=shape==="ac888"?34.5:34,y=48;
  const art=`<ellipse cx="60" cy="87" rx="55" ry="2.7" fill="url(#ID-shadow)"/>
   <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="url(#ID-wp-ac)" stroke="#b0bbc0" stroke-width=".55"/>
   <path d="M${x+1} ${y+6}q2-5 6-5h${w-14}q4 0 6 5" fill="none" stroke="#fff" stroke-width=".8" opacity=".65"/>
   <path d="M${x+2} ${y+24}h${w-4}l-3 7q-2 2-6 2H${x+11}q-4 0-6-2z" fill="#dce1e3" stroke="#adb7bc" stroke-width=".5"/>
   <path d="M${x+10} ${y+28}H${x+w-10}" stroke="#8c999e" stroke-width=".75"/>
   <path d="M${x+11} ${y+31}H${x+w-11}" stroke="#f5f8f9" stroke-width=".7"/>
   <path d="M${x+12} ${y+22}l1-2 1 2-1 2zM${x+w-13} ${y+20}q3 0 3 2t-3 2" fill="none" stroke="#a4aeb1" stroke-width=".5"/>
   ${logo(60,y+24,3.1)}${indicator(111,39)}`;
 return `${defs}<g class="whirlpool-native" data-model="${c.model}" aria-label="Whirlpool ${sku} ${region}">${art}</g>`;
}
