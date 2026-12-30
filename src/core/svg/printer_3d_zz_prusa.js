/* Original Prusa printers, drawn in SVG straight from the front (no photo, no logo): MK4S, MK3.9S, MK3.9, MK3.5S, MINI+, CORE One and One+, CORE One L+, both also with the INDX tool changer (one to eight tools), XL and XL+ with one to five tools; the MMU3 on the MK models.
   Each one is laid out in the units of its reference photo and scaled as a whole, so the proportions are the real ones.
   The photos of the MK4 and MK3 (printer_3d_prusa.js) keep their names: the drawings end in "_svg".
   States: the nine of PrusaLink and Prusa Connect (idle, ready, busy, printing, paused, finished, stopped, error, attention), see kinds/compute.js; looks in printer-3d.css (.p3-pr).
   Shared parts (pd..., bf...): printer_3d_zz_a_parts.js, printer_3d_zz_a_stages.js, printer_3d_zz_bambu_fine.js; screws, cables, fans, spool and their colours: printer_3d_zz_c_metal.js. */
const PR_MODELS = { __proto__: null };
const prModel = (m) => {
  const k = String(m || "").toLowerCase().replace(/\+/g, "plus").replace(/[^a-z0-9]/g, "").replace(/^(original)?prusa/, "").replace(/gen2/, "");
  return /^(i3)?mk\d/.test(k) && !/svg$/.test(k) ? undefined : PR_MODELS[k.replace(/svg$/, "")];
};
/* MMU3 on a printer with one head: chosen with ams_model, or as soon as `ams` lists more than one slot */
const prMmu = (c) => { const k = String((c && c.ams_model) || "").toLowerCase(); return k !== "none" && (k === "mmu3" || prCount(c) > 1); };
const PR_O = "#fa6831";
/* the printer's own screen: menu with its orange pictures when idle or ready (green tick when ready), hourglass when busy, bar while a job is there, warning triangle on "attention", red on an error.
   port: upright screen of the MINI+ */
const prScreen = (x, y, w, h, f, port) => {
  const n = port ? 3 : 6, r = port ? 2 : 1, a = port ? w * .24 : h * .27, gx = (w - n * a) / (n + 1), X = (i) => x + gx + (i % n) * (a + gx), Y = (i) => (port ? y + h * .47 + Math.floor(i / n) * a * 1.32 : y + h * .64), my = port ? y + h * .62 : y + h * .77, q = port ? w * .17 : h * .15;
  const ico = ["M-.2 -.28L.3 0L-.2 .28Z", "M-.26 .28H.26M-.18 .08V-.28M0 .08V-.28M.18 .08V-.28", "M0 -.27A.27 .27 0 1 0 .01 -.27M0 -.07A.07 .07 0 1 0 .01 -.07", "M0 -.3V.3M-.3 0H.3M0 -.17A.17 .17 0 1 0 .01 -.17", "M0 -.2A.2 .2 0 1 0 .01 -.2M0 -.34V-.24M0 .24V.34M-.34 0H-.24M.24 0H.34", "M0 -.3A.3 .3 0 1 0 .01 -.3M0 -.06V.16M0 -.16V-.15"];
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w, h) * .05}" fill="#050506"/><rect class="pd-scr pu-scr" x="${x + Math.min(w, h) * .03}" y="${y + Math.min(w, h) * .03}" width="${w - Math.min(w, h) * .06}" height="${h - Math.min(w, h) * .06}" rx="${Math.min(w, h) * .04}" stroke-width="${Math.min(w, h) * .045}"/>
<g class="bf-txt" style="--lf:${f}px"><text class="lcd pd-lcd" text-rendering="geometricPrecision" x="${x + w / 2}" y="${y + h * (port ? .24 : .37)}" text-anchor="middle" dominant-baseline="central" fill="#7ec8e3">OFF</text></g>
<g class="p3-bar"><rect x="${x + w * .1}" y="${my - q * .3}" width="${w * .8}" height="${q * .6}" rx="${q * .1}" fill="#3a3f47"/><rect class="p3-bar-fill" x="${x + w * .1}" y="${my - q * .3}" width="${w * .8}" height="${q * .6}" rx="${q * .1}" fill="${PR_O}"/></g>
<g class="pu-menu">${ico.map((d, i) => `<rect x="${X(i)}" y="${Y(i)}" width="${a}" height="${a}" rx="${a * .12}" fill="${i ? "#4b5054" : "#e9ecee"}"/><path d="${d}" transform="translate(${X(i) + a / 2} ${Y(i) + a / 2}) scale(${a})" fill="${i ? "none" : PR_O}" stroke="${PR_O}" stroke-width=".09" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}</g>
<g class="pu-ok"><circle cx="${x + w / 2}" cy="${my}" r="${q}" fill="#2fbf6b"/><path d="M${x + w / 2 - q * .5} ${my}l${q * .36} ${q * .38}l${q * .62} ${-q * .74}" fill="none" stroke="#fff" stroke-width="${q * .28}" stroke-linecap="round" stroke-linejoin="round"/></g>
<g class="pu-wait"><path d="M${x + w / 2 - q * .7} ${my - q}h${q * 1.4}M${x + w / 2 - q * .7} ${my + q}h${q * 1.4}M${x + w / 2 - q * .5} ${my - q}c0 ${q * .9} ${q} ${q * 1.1} ${q} ${q * 2}M${x + w / 2 + q * .5} ${my - q}c0 ${q * .9} ${-q} ${q * 1.1} ${-q} ${q * 2}" fill="none" stroke="#fff" stroke-width="${q * .2}" stroke-linecap="round"/></g>
<g class="pu-warn"><path d="M${x + w / 2} ${my - q * 1.1}L${x + w / 2 + q * 1.25} ${my + q}H${x + w / 2 - q * 1.25}Z" fill="#ffd400" stroke="#ffd400" stroke-width="${q * .2}" stroke-linejoin="round"/><path d="M${x + w / 2} ${my - q * .4}v${q * .55}M${x + w / 2} ${my + q * .62}v.1" stroke="#111" stroke-width="${q * .3}" stroke-linecap="round"/></g>`;
};
/* knob and reset key of the screen box */
const prKnob = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#0d0e0f" stroke="#54595d" stroke-width="${r * .08}"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${x} ${y - r * .98}v${r * .3}" stroke="#4d5256" stroke-width="${r * .13}" transform="rotate(${i * 30} ${x} ${y})"/>`).join("")}<circle cx="${x}" cy="${y}" r="${r * .62}" fill="url(#ID-prblk)"/>`;
const P3D_BEFORE_PR = SVG.printer_3d;
SVG.printer_3d = (c) => { const f = prModel(c && c.model); return f ? f(c) : P3D_BEFORE_PR(c); };
