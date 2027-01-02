/* Exact OEM front profiles. See docs/cards/daikin-mitsubishi-climate.md. */
const CLIMATE_MODELS = Object.freeze({
  "daikin_ftxm20qvma": {"label":"Daikin FTXM20QVMA","code":"FTXM20QVMA","profile":"cora","w":770,"h":285,"finish":"white","kind":"ac_split","route":"Cora; BRP072A42 or actual supported controller (exact 25QVMA confirmed)"},
  "daikin_rxm20qvma": {"label":"Daikin RXM20QVMA","code":"RXM20QVMA","profile":"daikin_out","w":675,"h":550,"finish":"cream","kind":"heat_pump","route":"paired Cora climate only; no fan/compressor proof"},
  "daikin_ftxm25qvma": {"label":"Daikin FTXM25QVMA","code":"FTXM25QVMA","profile":"cora","w":770,"h":285,"finish":"white","kind":"ac_split","route":"Cora; BRP072A42 or actual supported controller (exact 25QVMA confirmed)"},
  "daikin_rxm25qvma": {"label":"Daikin RXM25QVMA","code":"RXM25QVMA","profile":"daikin_out","w":675,"h":550,"finish":"cream","kind":"heat_pump","route":"paired Cora climate only; no fan/compressor proof"},
  "daikin_ftxm35qvma": {"label":"Daikin FTXM35QVMA","code":"FTXM35QVMA","profile":"cora","w":770,"h":285,"finish":"white","kind":"ac_split","route":"Cora; BRP072A42 or actual supported controller (exact 25QVMA confirmed)"},
  "daikin_rxm35qvma": {"label":"Daikin RXM35QVMA","code":"RXM35QVMA","profile":"daikin_out","w":675,"h":550,"finish":"cream","kind":"heat_pump","route":"paired Cora climate only; no fan/compressor proof"},
  "daikin_ftxm46qvma": {"label":"Daikin FTXM46QVMA","code":"FTXM46QVMA","profile":"cora","w":770,"h":285,"finish":"white","kind":"ac_split","route":"Cora; BRP072A42 or actual supported controller (exact 25QVMA confirmed)"},
  "daikin_rxm46qvma": {"label":"Daikin RXM46QVMA","code":"RXM46QVMA","profile":"daikin_out","w":930,"h":695,"finish":"cream","kind":"heat_pump","route":"paired Cora climate only; no fan/compressor proof"},
  "daikin_ftxm50qvma": {"label":"Daikin FTXM50QVMA","code":"FTXM50QVMA","profile":"cora","w":990,"h":295,"finish":"white","kind":"ac_split","route":"Cora; BRP072A42 or actual supported controller (exact 25QVMA confirmed)"},
  "daikin_rxm50qvma": {"label":"Daikin RXM50QVMA","code":"RXM50QVMA","profile":"daikin_out","w":930,"h":695,"finish":"cream","kind":"heat_pump","route":"paired Cora climate only; no fan/compressor proof"},
  "daikin_ftxm60qvma": {"label":"Daikin FTXM60QVMA","code":"FTXM60QVMA","profile":"cora","w":990,"h":295,"finish":"white","kind":"ac_split","route":"Cora; BRP072A42 or actual supported controller (exact 25QVMA confirmed)"},
  "daikin_rxm60qvma": {"label":"Daikin RXM60QVMA","code":"RXM60QVMA","profile":"daikin_out","w":930,"h":695,"finish":"cream","kind":"heat_pump","route":"paired Cora climate only; no fan/compressor proof"},
  "daikin_ftxm71qvma": {"label":"Daikin FTXM71QVMA","code":"FTXM71QVMA","profile":"cora","w":990,"h":295,"finish":"white","kind":"ac_split","route":"Cora; BRP072A42 or actual supported controller (exact 25QVMA confirmed)"},
  "daikin_rxm71qvma": {"label":"Daikin RXM71QVMA","code":"RXM71QVMA","profile":"daikin_out","w":930,"h":695,"finish":"cream","kind":"heat_pump","route":"paired Cora climate only; no fan/compressor proof"},
  "daikin_ftxm85pvma": {"label":"Daikin FTXM85PVMA","code":"FTXM85PVMA","profile":"cora_large","w":1200,"h":340,"finish":"white","kind":"ac_split","route":"Cora; BRP072A42 or actual supported controller (exact 25QVMA confirmed)"},
  "daikin_rxm85pvma": {"label":"Daikin RXM85PVMA","code":"RXM85PVMA","profile":"daikin_out_tall","w":940,"h":990,"finish":"cream","kind":"heat_pump","route":"paired Cora climate only; no fan/compressor proof"},
  "daikin_ftxm95pvma": {"label":"Daikin FTXM95PVMA","code":"FTXM95PVMA","profile":"cora_large","w":1200,"h":340,"finish":"white","kind":"ac_split","route":"Cora; BRP072A42 or actual supported controller (exact 25QVMA confirmed)"},
  "daikin_rxm95pvma": {"label":"Daikin RXM95PVMA","code":"RXM95PVMA","profile":"daikin_out_tall","w":940,"h":990,"finish":"cream","kind":"heat_pump","route":"paired Cora climate only; no fan/compressor proof"},
  "daikin_ftxm20yvma": {"label":"Daikin FTXM20YVMA","code":"FTXM20YVMA","profile":"alira_sensor","w":838,"h":299,"finish":"white","kind":"ac_split","route":"Alira X; actual supported controller; exact 20YVMA/60WVMA confirmed"},
  "daikin_ftxm25yvma": {"label":"Daikin FTXM25YVMA","code":"FTXM25YVMA","profile":"alira_sensor","w":838,"h":299,"finish":"white","kind":"ac_split","route":"Alira X; actual supported controller; exact 20YVMA/60WVMA confirmed"},
  "daikin_ftxm35yvma": {"label":"Daikin FTXM35YVMA","code":"FTXM35YVMA","profile":"alira_sensor","w":838,"h":299,"finish":"white","kind":"ac_split","route":"Alira X; actual supported controller; exact 20YVMA/60WVMA confirmed"},
  "daikin_ftxm46wvma": {"label":"Daikin FTXM46WVMA","code":"FTXM46WVMA","profile":"alira_sensor","w":920,"h":299,"finish":"white","kind":"ac_split","route":"Alira X; actual supported controller; exact 20YVMA/60WVMA confirmed"},
  "daikin_ftxm50wvma": {"label":"Daikin FTXM50WVMA","code":"FTXM50WVMA","profile":"alira","w":1100,"h":299,"finish":"white","kind":"ac_split","route":"Alira X; actual supported controller; exact 20YVMA/60WVMA confirmed"},
  "daikin_ftxm60wvma": {"label":"Daikin FTXM60WVMA","code":"FTXM60WVMA","profile":"alira","w":1100,"h":299,"finish":"white","kind":"ac_split","route":"Alira X; actual supported controller; exact 20YVMA/60WVMA confirmed"},
  "daikin_ftxm71wvma": {"label":"Daikin FTXM71WVMA","code":"FTXM71WVMA","profile":"alira","w":1100,"h":299,"finish":"white","kind":"ac_split","route":"Alira X; actual supported controller; exact 20YVMA/60WVMA confirmed"},
  "daikin_fdyan50av1": {"label":"Daikin FDYAN50AV1","code":"FDYAN50AV1","profile":"ducted","w":1210,"h":300,"finish":"galvanised","kind":"ac_split","route":"AirBase/AirHub supported controller; concealed unit service front; zone mapped climate"},
  "daikin_fdyan60av1": {"label":"Daikin FDYAN60AV1","code":"FDYAN60AV1","profile":"ducted","w":1210,"h":300,"finish":"galvanised","kind":"ac_split","route":"AirBase/AirHub supported controller; concealed unit service front; zone mapped climate"},
  "daikin_fdyan71av1": {"label":"Daikin FDYAN71AV1","code":"FDYAN71AV1","profile":"ducted","w":1210,"h":300,"finish":"galvanised","kind":"ac_split","route":"AirBase/AirHub supported controller; concealed unit service front; zone mapped climate"},
  "daikin_fdyan85av1": {"label":"Daikin FDYAN85AV1","code":"FDYAN85AV1","profile":"ducted","w":1210,"h":300,"finish":"galvanised","kind":"ac_split","route":"AirBase/AirHub supported controller; concealed unit service front; zone mapped climate"},
  "daikin_fdyan100av1": {"label":"Daikin FDYAN100AV1","code":"FDYAN100AV1","profile":"ducted","w":1210,"h":300,"finish":"galvanised","kind":"ac_split","route":"AirBase/AirHub supported controller; concealed unit service front; zone mapped climate"},
  "daikin_fdyan125av1": {"label":"Daikin FDYAN125AV1","code":"FDYAN125AV1","profile":"ducted","w":1520,"h":360,"finish":"galvanised","kind":"ac_split","route":"AirBase/AirHub supported controller; concealed unit service front; zone mapped climate"},
  "daikin_fdyan140av1": {"label":"Daikin FDYAN140AV1","code":"FDYAN140AV1","profile":"ducted","w":1520,"h":360,"finish":"galvanised","kind":"ac_split","route":"AirBase/AirHub supported controller; concealed unit service front; zone mapped climate"},
  "daikin_fdyan160av1": {"label":"Daikin FDYAN160AV1","code":"FDYAN160AV1","profile":"ducted","w":1520,"h":360,"finish":"galvanised","kind":"ac_split","route":"AirBase/AirHub supported controller; concealed unit service front; zone mapped climate"},
  "mitsubishi_msz_ln18vg2r": {"label":"Mitsubishi Electric MSZ-LN18VG2R","code":"MSZ-LN18VG2R","profile":"ln","w":890,"h":307,"finish":"ruby_red","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi; match actual climate entity"},
  "mitsubishi_msz_ln18vg2b": {"label":"Mitsubishi Electric MSZ-LN18VG2B","code":"MSZ-LN18VG2B","profile":"ln","w":890,"h":307,"finish":"onyx_black","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi; match actual climate entity"},
  "mitsubishi_msz_ln18vg2v": {"label":"Mitsubishi Electric MSZ-LN18VG2V","code":"MSZ-LN18VG2V","profile":"ln","w":890,"h":307,"finish":"pearl_white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi; match actual climate entity"},
  "mitsubishi_msz_ln18vg2w": {"label":"Mitsubishi Electric MSZ-LN18VG2W","code":"MSZ-LN18VG2W","profile":"ln","w":890,"h":307,"finish":"natural_white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi; match actual climate entity"},
  "mitsubishi_msz_ln25vg2r": {"label":"Mitsubishi Electric MSZ-LN25VG2R","code":"MSZ-LN25VG2R","profile":"ln","w":890,"h":307,"finish":"ruby_red","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi; match actual climate entity"},
  "mitsubishi_msz_ln25vg2b": {"label":"Mitsubishi Electric MSZ-LN25VG2B","code":"MSZ-LN25VG2B","profile":"ln","w":890,"h":307,"finish":"onyx_black","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi; match actual climate entity"},
  "mitsubishi_msz_ln25vg2v": {"label":"Mitsubishi Electric MSZ-LN25VG2V","code":"MSZ-LN25VG2V","profile":"ln","w":890,"h":307,"finish":"pearl_white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi; match actual climate entity"},
  "mitsubishi_msz_ln25vg2w": {"label":"Mitsubishi Electric MSZ-LN25VG2W","code":"MSZ-LN25VG2W","profile":"ln","w":890,"h":307,"finish":"natural_white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi; match actual climate entity"},
  "mitsubishi_msz_ln35vg2r": {"label":"Mitsubishi Electric MSZ-LN35VG2R","code":"MSZ-LN35VG2R","profile":"ln","w":890,"h":307,"finish":"ruby_red","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi; match actual climate entity"},
  "mitsubishi_msz_ln35vg2b": {"label":"Mitsubishi Electric MSZ-LN35VG2B","code":"MSZ-LN35VG2B","profile":"ln","w":890,"h":307,"finish":"onyx_black","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi; match actual climate entity"},
  "mitsubishi_msz_ln35vg2v": {"label":"Mitsubishi Electric MSZ-LN35VG2V","code":"MSZ-LN35VG2V","profile":"ln","w":890,"h":307,"finish":"pearl_white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi; match actual climate entity"},
  "mitsubishi_msz_ln35vg2w": {"label":"Mitsubishi Electric MSZ-LN35VG2W","code":"MSZ-LN35VG2W","profile":"ln","w":890,"h":307,"finish":"natural_white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi; match actual climate entity"},
  "mitsubishi_msz_ln50vg2r": {"label":"Mitsubishi Electric MSZ-LN50VG2R","code":"MSZ-LN50VG2R","profile":"ln","w":890,"h":307,"finish":"ruby_red","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi; match actual climate entity"},
  "mitsubishi_msz_ln50vg2b": {"label":"Mitsubishi Electric MSZ-LN50VG2B","code":"MSZ-LN50VG2B","profile":"ln","w":890,"h":307,"finish":"onyx_black","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi; match actual climate entity"},
  "mitsubishi_msz_ln50vg2v": {"label":"Mitsubishi Electric MSZ-LN50VG2V","code":"MSZ-LN50VG2V","profile":"ln","w":890,"h":307,"finish":"pearl_white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi; match actual climate entity"},
  "mitsubishi_msz_ln50vg2w": {"label":"Mitsubishi Electric MSZ-LN50VG2W","code":"MSZ-LN50VG2W","profile":"ln","w":890,"h":307,"finish":"natural_white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi; match actual climate entity"},
  "mitsubishi_msz_ln60vg2r": {"label":"Mitsubishi Electric MSZ-LN60VG2R","code":"MSZ-LN60VG2R","profile":"ln","w":890,"h":307,"finish":"ruby_red","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi; match actual climate entity"},
  "mitsubishi_msz_ln60vg2b": {"label":"Mitsubishi Electric MSZ-LN60VG2B","code":"MSZ-LN60VG2B","profile":"ln","w":890,"h":307,"finish":"onyx_black","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi; match actual climate entity"},
  "mitsubishi_msz_ln60vg2v": {"label":"Mitsubishi Electric MSZ-LN60VG2V","code":"MSZ-LN60VG2V","profile":"ln","w":890,"h":307,"finish":"pearl_white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi; match actual climate entity"},
  "mitsubishi_msz_ln60vg2w": {"label":"Mitsubishi Electric MSZ-LN60VG2W","code":"MSZ-LN60VG2W","profile":"ln","w":890,"h":307,"finish":"natural_white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi; match actual climate entity"},
  "mitsubishi_msz_ef18vgkb": {"label":"Mitsubishi Electric MSZ-EF18VGKB","code":"MSZ-EF18VGKB","profile":"ef","w":885,"h":299,"finish":"black","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_ef18vgks": {"label":"Mitsubishi Electric MSZ-EF18VGKS","code":"MSZ-EF18VGKS","profile":"ef","w":885,"h":299,"finish":"silver","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_ef18vgkw": {"label":"Mitsubishi Electric MSZ-EF18VGKW","code":"MSZ-EF18VGKW","profile":"ef","w":885,"h":299,"finish":"white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_ef22vgkb": {"label":"Mitsubishi Electric MSZ-EF22VGKB","code":"MSZ-EF22VGKB","profile":"ef","w":885,"h":299,"finish":"black","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_ef22vgks": {"label":"Mitsubishi Electric MSZ-EF22VGKS","code":"MSZ-EF22VGKS","profile":"ef","w":885,"h":299,"finish":"silver","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_ef22vgkw": {"label":"Mitsubishi Electric MSZ-EF22VGKW","code":"MSZ-EF22VGKW","profile":"ef","w":885,"h":299,"finish":"white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_ef25vgkb": {"label":"Mitsubishi Electric MSZ-EF25VGKB","code":"MSZ-EF25VGKB","profile":"ef","w":885,"h":299,"finish":"black","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_ef25vgks": {"label":"Mitsubishi Electric MSZ-EF25VGKS","code":"MSZ-EF25VGKS","profile":"ef","w":885,"h":299,"finish":"silver","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_ef25vgkw": {"label":"Mitsubishi Electric MSZ-EF25VGKW","code":"MSZ-EF25VGKW","profile":"ef","w":885,"h":299,"finish":"white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_ef35vgkb": {"label":"Mitsubishi Electric MSZ-EF35VGKB","code":"MSZ-EF35VGKB","profile":"ef","w":885,"h":299,"finish":"black","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_ef35vgks": {"label":"Mitsubishi Electric MSZ-EF35VGKS","code":"MSZ-EF35VGKS","profile":"ef","w":885,"h":299,"finish":"silver","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_ef35vgkw": {"label":"Mitsubishi Electric MSZ-EF35VGKW","code":"MSZ-EF35VGKW","profile":"ef","w":885,"h":299,"finish":"white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_ef50vgkb": {"label":"Mitsubishi Electric MSZ-EF50VGKB","code":"MSZ-EF50VGKB","profile":"ef","w":885,"h":299,"finish":"black","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_ef50vgks": {"label":"Mitsubishi Electric MSZ-EF50VGKS","code":"MSZ-EF50VGKS","profile":"ef","w":885,"h":299,"finish":"silver","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_ef50vgkw": {"label":"Mitsubishi Electric MSZ-EF50VGKW","code":"MSZ-EF50VGKW","profile":"ef","w":885,"h":299,"finish":"white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_ay15vgk": {"label":"Mitsubishi Electric MSZ-AY15VGK","code":"MSZ-AY15VGK","profile":"ay_small","w":760,"h":250,"finish":"white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_ay20vgk": {"label":"Mitsubishi Electric MSZ-AY20VGK","code":"MSZ-AY20VGK","profile":"ay_small","w":760,"h":250,"finish":"white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_ay25vgk": {"label":"Mitsubishi Electric MSZ-AY25VGK","code":"MSZ-AY25VGK","profile":"ay","w":798,"h":299,"finish":"white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_ay35vgk": {"label":"Mitsubishi Electric MSZ-AY35VGK","code":"MSZ-AY35VGK","profile":"ay","w":798,"h":299,"finish":"white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_ay42vgk": {"label":"Mitsubishi Electric MSZ-AY42VGK","code":"MSZ-AY42VGK","profile":"ay","w":798,"h":299,"finish":"white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_ay50vgk": {"label":"Mitsubishi Electric MSZ-AY50VGK","code":"MSZ-AY50VGK","profile":"ay","w":798,"h":299,"finish":"white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_ap60vgk": {"label":"Mitsubishi Electric MSZ-AP60VGK","code":"MSZ-AP60VGK","profile":"ap","w":1100,"h":325,"finish":"white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_ap71vgk": {"label":"Mitsubishi Electric MSZ-AP71VGK","code":"MSZ-AP71VGK","profile":"ap","w":1100,"h":325,"finish":"white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_hr25vf": {"label":"Mitsubishi Electric MSZ-HR25VF","code":"MSZ-HR25VF","profile":"hr","w":838,"h":280,"finish":"white","kind":"ac_split","route":"optional compatible MELCloud Wi-Fi module"},
  "mitsubishi_msz_hr35vf": {"label":"Mitsubishi Electric MSZ-HR35VF","code":"MSZ-HR35VF","profile":"hr","w":838,"h":280,"finish":"white","kind":"ac_split","route":"optional compatible MELCloud Wi-Fi module"},
  "mitsubishi_msz_hr50vf": {"label":"Mitsubishi Electric MSZ-HR50VF","code":"MSZ-HR50VF","profile":"hr","w":838,"h":280,"finish":"white","kind":"ac_split","route":"optional compatible MELCloud Wi-Fi module"},
  "mitsubishi_msz_hr60vf": {"label":"Mitsubishi Electric MSZ-HR60VF","code":"MSZ-HR60VF","profile":"hr","w":923,"h":305,"finish":"white","kind":"ac_split","route":"optional compatible MELCloud Wi-Fi module"},
  "mitsubishi_msz_hr71vf": {"label":"Mitsubishi Electric MSZ-HR71VF","code":"MSZ-HR71VF","profile":"hr","w":923,"h":305,"finish":"white","kind":"ac_split","route":"optional compatible MELCloud Wi-Fi module"},
  "mitsubishi_msz_rz25vu": {"label":"Mitsubishi Electric MSZ-RZ25VU","code":"MSZ-RZ25VU","profile":"rz","w":998,"h":305,"finish":"white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_msz_rz35vu": {"label":"Mitsubishi Electric MSZ-RZ35VU","code":"MSZ-RZ35VU","profile":"rz","w":998,"h":305,"finish":"white","kind":"ac_split","route":"MELCloud-compatible built-in Wi-Fi"},
  "mitsubishi_mlz_kp25vf": {"label":"Mitsubishi Electric MLZ-KP25VF","code":"MLZ-KP25VF","profile":"cassette_1","w":1200,"h":424,"finish":"natural_white","kind":"ac_split","route":"optional MAC-567IF-E MELCloud adapter; user-facing underside"},
  "mitsubishi_mlz_kp35vf": {"label":"Mitsubishi Electric MLZ-KP35VF","code":"MLZ-KP35VF","profile":"cassette_1","w":1200,"h":424,"finish":"natural_white","kind":"ac_split","route":"optional MAC-567IF-E MELCloud adapter; user-facing underside"},
  "mitsubishi_mlz_kp50vf": {"label":"Mitsubishi Electric MLZ-KP50VF","code":"MLZ-KP50VF","profile":"cassette_1","w":1200,"h":424,"finish":"natural_white","kind":"ac_split","route":"optional MAC-567IF-E MELCloud adapter; user-facing underside"},
  "mitsubishi_slz_m15fa": {"label":"Mitsubishi Electric SLZ-M15FA","code":"SLZ-M15FA","profile":"cassette_4","w":625,"h":625,"finish":"white","kind":"ac_split","route":"optional compatible MELCloud Wi-Fi; SLP-2FALM panel; user-facing underside"},
  "mitsubishi_slz_m25fa": {"label":"Mitsubishi Electric SLZ-M25FA","code":"SLZ-M25FA","profile":"cassette_4","w":625,"h":625,"finish":"white","kind":"ac_split","route":"optional compatible MELCloud Wi-Fi; SLP-2FALM panel; user-facing underside"},
  "mitsubishi_slz_m35fa": {"label":"Mitsubishi Electric SLZ-M35FA","code":"SLZ-M35FA","profile":"cassette_4","w":625,"h":625,"finish":"white","kind":"ac_split","route":"optional compatible MELCloud Wi-Fi; SLP-2FALM panel; user-facing underside"},
  "mitsubishi_slz_m50fa": {"label":"Mitsubishi Electric SLZ-M50FA","code":"SLZ-M50FA","profile":"cassette_4","w":625,"h":625,"finish":"white","kind":"ac_split","route":"optional compatible MELCloud Wi-Fi; SLP-2FALM panel; user-facing underside"},
  "mitsubishi_slz_m60fa": {"label":"Mitsubishi Electric SLZ-M60FA","code":"SLZ-M60FA","profile":"cassette_4","w":625,"h":625,"finish":"white","kind":"ac_split","route":"optional compatible MELCloud Wi-Fi; SLP-2FALM panel; user-facing underside"},
  "mitsubishi_puz_wm85vaa": {"label":"Mitsubishi Electric PUZ-WM85VAA","code":"PUZ-WM85VAA","profile":"ecodan","w":1050,"h":1020,"finish":"white","kind":"heat_pump","route":"MELCloud enabled Ecodan system/zone climate; read system mode only, not compressor or fan"},
  "toshiba_ras_b07g3kvsg_e": {"label":"Toshiba SHORAI Edge RAS-B07G3KVSG-E","code":"RAS-B07G3KVSG-E","profile":"shorai_edge","w":800,"h":293,"finish":"white","kind":"ac_split","route":"Toshiba Home AC Control via h4de5/toshiba_ac, manual climate entity"},
  "toshiba_ras_b10g3kvsg_e": {"label":"Toshiba SHORAI Edge RAS-B10G3KVSG-E","code":"RAS-B10G3KVSG-E","profile":"shorai_edge","w":800,"h":293,"finish":"white","kind":"ac_split","route":"Toshiba Home AC Control via h4de5/toshiba_ac, manual climate entity"},
  "toshiba_ras_b13g3kvsg_e": {"label":"Toshiba SHORAI Edge RAS-B13G3KVSG-E","code":"RAS-B13G3KVSG-E","profile":"shorai_edge","w":800,"h":293,"finish":"white","kind":"ac_split","route":"Toshiba Home AC Control via h4de5/toshiba_ac, manual climate entity"},
  "toshiba_ras_b16g3kvsg_e": {"label":"Toshiba SHORAI Edge RAS-B16G3KVSG-E","code":"RAS-B16G3KVSG-E","profile":"shorai_edge","w":800,"h":293,"finish":"white","kind":"ac_split","route":"Toshiba Home AC Control via h4de5/toshiba_ac, manual climate entity"},
  "toshiba_ras_b24g3kvsg_e": {"label":"Toshiba SHORAI Edge RAS-B24G3KVSG-E","code":"RAS-B24G3KVSG-E","profile":"shorai_edge","w":1053,"h":320,"finish":"white","kind":"ac_split","route":"Toshiba Home AC Control via h4de5/toshiba_ac, manual climate entity"},
  "panasonic_cs_z20xkew": {"label":"Panasonic Etherea CS-Z20XKEW","code":"CS-Z20XKEW","profile":"etherea_xke","w":870,"h":295,"finish":"pure_white_matt","kind":"ac_split","modeOnly":true,"route":"Panasonic Comfort Cloud via panasonic_cc"},
  "panasonic_cs_z35xkew": {"label":"Panasonic Etherea CS-Z35XKEW","code":"CS-Z35XKEW","profile":"etherea_xke","w":870,"h":295,"finish":"pure_white_matt","kind":"ac_split","modeOnly":true,"route":"Panasonic Comfort Cloud via panasonic_cc"},
  "fujitsu_asyg07kmcc": {"label":"Fujitsu ASYG07KMCC","code":"ASYG07KMCC","profile":"kmcc","w":834,"h":270,"finish":"white","kind":"ac_split","modeOnly":true,"route":"faircon FujitsuAC via HA MQTT discovery"},
  "fujitsu_asyg09kmcc": {"label":"Fujitsu ASYG09KMCC","code":"ASYG09KMCC","profile":"kmcc","w":834,"h":270,"finish":"white","kind":"ac_split","modeOnly":true,"route":"faircon FujitsuAC via HA MQTT discovery"},
  "fujitsu_asyg12kmcc": {"label":"Fujitsu ASYG12KMCC","code":"ASYG12KMCC","profile":"kmcc","w":834,"h":270,"finish":"white","kind":"ac_split","modeOnly":true,"route":"faircon FujitsuAC via HA MQTT discovery"},
  "fujitsu_asyg14kmcc": {"label":"Fujitsu ASYG14KMCC","code":"ASYG14KMCC","profile":"kmcc","w":834,"h":270,"finish":"white","kind":"ac_split","modeOnly":true,"route":"faircon FujitsuAC via HA MQTT discovery"},
});
// Model key identifies the marketed finish; case-insensitive exact OEM codes are explicit aliases.
const CLIMATE_CODES=Object.fromEntries(Object.entries(CLIMATE_MODELS).map(([key,m])=>[m.code.toLowerCase(),key]));
const climateModelOf = (kind,c) => {
  if(kind!=="ac_split"&&kind!=="heat_pump")return null;
  const raw=String(c?.model||'').trim().toLowerCase();
  if(!raw)return null;
  const key=raw==='puz-wm85vaa-bs'?'mitsubishi_puz_wm85vaa':Object.hasOwn(CLIMATE_MODELS,raw)?raw:(Object.hasOwn(CLIMATE_CODES,raw)?CLIMATE_CODES[raw]:null);
  const m=key&&CLIMATE_MODELS[key];return m?.kind===kind?m:null;
};
const climateModelsFor = kind => Object.entries(CLIMATE_MODELS).filter(([,m])=>m.kind===kind).map(([value,m])=>({value,label:m.label+' ('+m.finish.replaceAll('_',' ')+')'}));
// App status cue reflects reported climate action or selected mode. No guessed mechanical state, season, fan, wattage or physical LCD.
const climateModelState = (kind,c,main) => {
  const model=climateModelOf(kind,c);
  if(!model)return null;
  const raw=typeof main?.entity_id==='string'&&main.entity_id.startsWith('climate.')?String(main.state||'').toLowerCase():'';
  const modes=['off','heat','cool','heat_cool','auto','dry','fan_only'];
  if(!modes.includes(raw))return {status:'unavailable',acMode:null,dmUnknown:raw==='unknown'};
  if(raw==='off')return {status:'off',acMode:null,dmUnknown:false};
  // panasonic_cc and faircon derive action from mode or temperature comparisons.
  if(model.modeOnly)return {status:'on',acMode:raw,dmUnknown:false};
  const reported=String(main.attributes?.hvac_action||'').toLowerCase();
  const status={off:'off',cooling:'cooling',heating:'heating',preheating:'preheating',drying:'ac_dry',fan:'ac_fan',idle:'idle',defrosting:'defrost'}[reported]||'on';
  return {status,acMode:raw,dmUnknown:false};
};
const climateMeasured = (m,c,S) => {
  for(const [value,field] of [["tempVal","temperature"],["targetVal","target_temperature"],["humidity","humidity"]]){
    const selected=c[field]&&S(c[field]),v=m[value];
    if((c[field]&&(!selected||["unknown","unavailable","none",""].includes(String(selected.state||"").toLowerCase())))||(!c[field]&&m.status==="unavailable")||v==null||typeof v==="boolean"||String(v).trim()===""||!Number.isFinite(Number(v))||(field==="humidity"&&(Number(v)<0||Number(v)>100)))m[value]=null;
    else m[value]=Number(v);
  }
};
const climateArt = (m,view) => {
  const palettes={pure_white_matt:['#fffefd','#e7e5e3','#c7c4c2'],white:['#f5f7f8','#d6dadd','#bac0c6'],natural_white:['#f0f0eb','#dcded9','#c0c4c1'],pearl_white:['#f5f7fc','#ccd5e0','#abb6c5'],ruby_red:['#a3262b','#660b14','#34080c'],onyx_black:['#25252c','#101116','#09090b'],black:['#34363a','#111317','#0f1013'],silver:['#b4b8bd','#868e97','#6c747e'],cream:['#f3f1e7','#cbc8bd','#aaa99f'],galvanised:['#c8cdd0','#90999f','#747e85']};
  const [top,bottom,edge]=palettes[m.finish],dark=['ruby_red','onyx_black','black'].includes(m.finish),out=m.kind==='heat_pump',cass=m.profile.startsWith('cassette'),duct=m.profile==='ducted';
  const w=Math.min(106,100*m.w/m.h),h=w*m.h/m.w,x=(120-w)/2,y=61-h/2,rr=(v)=>Math.round(v*100)/100, n=(v)=>rr(v), box=(a,b,c,d,r,f,s='none')=>'<rect x="'+n(a)+'" y="'+n(b)+'" width="'+n(c)+'" height="'+n(d)+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width=".38"/>';
  let art='';
  const bx=x+w*.045,by=y+h*.08,bw=w*.91,bh=h*.84,body='url(#ID-dmcase)',line=dark?'#08090b':'#929da6',logo=dark?'#b8bbc0':'#737b80';
  const brand=(a,b,t,sz=2.5)=>'<text x="'+n(a)+'" y="'+n(b)+'" font-size="'+sz+'" text-anchor="middle" fill="'+logo+'">'+t+'</text>';
  const grills=(a,b,c,d,count)=>Array.from({length:count},(_,i)=>'<path d="M'+n(a)+' '+n(b+d*(i+1)/(count+1))+'h'+n(c)+'" stroke="#767f85" stroke-width=".35"/>').join('');
  const angled=['shorai_edge','kmcc','etherea_xke'].includes(m.profile) && view==='angled';
  if(m.profile==='shorai_edge'){
    // The lower bevel exposes the closed outlet and the unlit receiver strip.
    // The low viewpoint shows more of the underside. Neither moves with mode.
    const lip=angled?22:12, seam=100-lip, inset=angled?2.4:0.6;
    const right=m.w===1053?89:86;
    art=`<g transform="translate(${n(x)} ${n(y)}) scale(${w/100} ${h/100})">
      <path d="M${angled?1:0} 0 H${angled?99:100} L100 ${seam} H0Z" fill="${body}" stroke="#b6bfc5" stroke-width=".32"/>
      <path d="M0 ${seam} H100 L${100-inset} 100 H${inset}Z" fill="#bcc1c5"/>
      <path d="M0 ${seam} H100" stroke="#a1a9ae" stroke-width="1.1"/>
      <path d="M5 ${seam+1} H${right} L${right-inset} 96 H${5+inset}Z" fill="#7c8489"/>
      <path d="M5.5 ${seam+1} H${right-.5} L${right-inset} 95 H${5+inset}Z" fill="#d4d8db"/>
      <path d="M91 91 h1 m.6 0 h1 m-3 2 h1" stroke="#eff2f3" stroke-width=".85"/>
      <ellipse cx="95" cy="93" rx="1" ry="1.15" fill="#929ca4"/>
    </g>`+brand(x+6,y+h*(seam-5)/100,'TOSHIBA',1.95);
  }else if(m.profile==='etherea_xke'){
    // Smooth face wrapping around both ends, recessed full-width lower panel.
    const seam=angled?70:79, inset=angled?3:1.6;
    art=`<g transform="translate(${n(x)} ${n(y)}) scale(${w/100} ${h/100})">
      <path d="M.3 1 Q50 -1 99.7 1 V${seam+3} Q100 89 ${100-inset} 99 H${inset} Q0 90 .3 ${seam+3}Z" fill="${body}" stroke="#b6b7ba" stroke-width=".45"/>
      <path d="M1 ${seam+7} Q.8 ${seam} 3 ${seam} H97 Q99 ${seam} 99 ${seam+7} L${100-inset} 99 H${inset}Z" fill="#cbc9c8" stroke="#9e9a99" stroke-width=".5"/>
      <path d="M1.6 ${seam+5} H98.4 L${99-inset} 98 H${1+inset}Z" fill="#dedbd9"/>
      <path d="M2 ${seam+5} H98 M3 93 H97" stroke="#9b9999" stroke-width=".6"/>
      <path d="M80 ${seam+2}h2 m1 0h2 m1 0h1 m4 0h4" stroke="#777c81" stroke-width=".85"/>
    </g>`+brand(x+7,y+h*(seam-5)/100,'Panasonic',2.05);
  }else if(m.profile==='kmcc'){
    // Rounded bottom corners and short outlet ending before the right receiver.
    const seam=angled?73:85, inset=angled?3:0.8;
    art=`<g transform="translate(${n(x)} ${n(y)}) scale(${w/100} ${h/100})">
      <rect x=".2" y=".6" width="99.6" height="98.8" rx="2.2" ry="8" fill="${body}" stroke="#aab2b7" stroke-width=".5"/>
      <path d="M.6 ${seam-5} Q1 ${seam+3} 6 ${seam+3} H94 Q99 ${seam+3} 99.4 ${seam-5} L${100-inset} 96 Q98 100 95 100 H5 Q2 100 ${inset} 96Z" fill="#c3c9cd" stroke="#9ba5ac" stroke-width=".45"/>
      <path d="M5 ${seam+4}H84V99H5Z" fill="#626c72"/>
      <path d="M5.5 ${seam+5}H83.6L82.8 97H6Z" fill="#e2e6e9"/>
      <path d="M6 94H83 M88 ${seam+7}h1 m.6 0h1 m.6 0h1" stroke="#929ba0" stroke-width="1"/>
    </g>`+brand(x+w/2,y+h*.62,'FUJITSU',2.05);
  }else if(out){
    const ec=m.profile==='ecodan',fx=x+w*(ec?.38:.40),fy=y+h*.51,rad=Math.min(w*(ec?.32:.32),h*.40);
    art+=box(x,y,w,h,1.5,body,edge)+box(x+w*.025,y+h*.025,w*.95,h*.035,.8,top);
    if(ec)art+=box(x+w*.055,y+h*.05,w*.63,h*.9,.5,'#252a2e',edge);
    else art+=box(x+w*.045,y+h*.08,w*.68,h*.84,1,'#a8adb0',edge);
    art+='<circle cx="'+n(fx)+'" cy="'+n(fy)+'" r="'+n(rad)+'" fill="#252b30" stroke="#8c9499" stroke-width="1"/><circle cx="'+n(fx)+'" cy="'+n(fy)+'" r="'+n(rad*.22)+'" fill="#5b6267"/>';
    // Static visible fan behind grille. Never animate it from a zone or indoor climate report.
    art+=Array.from({length:5},(_,i)=>'<path d="M'+n(fx)+' '+n(fy)+'q'+n(rad*.8)+' '+n(-rad*.88)+' '+n(rad*.9)+' '+n(-rad*.29)+'q'+n(-rad*.2)+' '+n(rad*.4)+' '+n(-rad*.9)+' '+n(rad*.29)+'" fill="#4b5358" transform="rotate('+72*i+' '+n(fx)+' '+n(fy)+')"/>').join('');
    art+=grills(x+w*.07,y+h*.08,w*.63,h*.84,24)+Array.from({length:17},(_,i)=>'<path d="M'+n(x+w*.07+w*.63*(i+1)/18)+' '+n(y+h*.08)+'v'+n(h*.84)+'" stroke="#8a9399" stroke-width=".33"/>').join('');
    art+=box(x+w*.73,y+h*.07,w*.24,h*.87,1,body,edge)+brand(x+w*.85,y+h*.20,ec?'ecodan':'DAIKIN',ec?3.3:2.6);
    art+=box(x+w*.12,y+h,w*.11,2,.3,'#777f84')+box(x+w*.77,y+h,w*.11,2,.3,'#777f84');
  }else if(duct){
    // Concealed casing service face, not an installed room grille or fake display.
    art+=box(x,y,w,h,1.3,body,edge)+box(x+w*.04,y+h*.105,w*.80,h*.73,.6,'#30373b',line);
    art+=grills(x+w*.065,y+h*.14,w*.75,h*.66,10)+box(x+w*.87,y+h*.075,w*.09,h*.82,.5,'#b2b9bd',edge)+brand(x+w*.91,y+h*.58,'DAIKIN',2.2);
  }else if(cass){
    art+=box(x,y,w,h,2,body,edge);
    const four=m.profile==='cassette_4',a=x+w*.11,b=y+h*.12,c=w*.78,d=h*.76;
    if(four){art+=box(x+w*.20,y+h*.20,w*.60,h*.60,2,'#cfd6d9',line)+grills(x+w*.23,y+h*.23,w*.54,h*.54,18);art+=box(a,y+h*.08,c,h*.075,.6,'#69767e')+box(a,y+h*.845,c,h*.075,.6,'#69767e')+box(x+w*.08,b,w*.075,d,.6,'#69767e')+box(x+w*.845,b,w*.075,d,.6,'#69767e');}
    else {art+=box(a,y+h*.14,c,h*.30,1,'#c8cfd2',line)+grills(a+1,y+h*.16,c-2,h*.25,7)+box(a,y+h*.54,c,h*.24,1,'#858f93',line)+box(a+2,y+h*.58,c-4,h*.15,.6,top);}
    art+=brand(x+w*.87,y+h*.91,'M',2);
  }else{
    const p=m.profile,ln=p==='ln',ef=p==='ef',cora=p.startsWith('cora'),ali=p.startsWith('alira'),ap=p==='ap',hr=p==='hr',rz=p==='rz';
    art+=box(x,y,w,h,ln||ef?1.2:2.7,body,edge);
    const slotY=y+h*(ln?.49:ap?.60:ef?.81:.80),slotH=h*(ln?.06:ap?.055:ef?.06:.08);
    if(ln){art+=box(x+w*.014,y+h*.035,w*.97,h*.43,1,top,edge)+box(x+w*.014,y+h*.55,w*.97,h*.41,1,body,edge);}
    else if(ef){art+=box(x+w*.02,y+h*.04,w*.96,h*.75,.5,body,edge);if(dark)art+='<path d="M'+n(x+w*.66)+' '+n(y+h*.04)+'h'+n(w*.32)+'v'+n(h*.75)+'h-'+n(w*.48)+'z" fill="#fff" opacity=".09"/>';}
    else if(ap||hr)art+=box(x+w*.06,y+h*(ap?.60:.71),w*.88,.55,.2,'#9da6ab');
    else if(ali)art+=box(x+w*.04,y+h*.07,w*.92,h*.65,1.2,top);
    else if(cora)art+='<path d="M'+n(x+w*.035)+' '+n(y+h*.69)+'Q'+n(x+w*.5)+' '+n(y+h*.79)+' '+n(x+w*.965)+' '+n(y+h*.69)+'" fill="none" stroke="#b8c0c7" stroke-width=".7"/>';
    art+=box(x+w*.062,slotY,w*(ali?.73:ln?.88:.78),slotH,.35,line)+box(x+w*.069,slotY+slotH*.56,w*(ali?.716:ln?.866:.766),h*.05,.3,top);
    if(ali||cora){art+=brand(x+w*.125,y+h*.69,'DAIKIN',2.6);if(p==='alira_sensor')art+='<circle cx="'+n(x+w*.86)+'" cy="'+n(y+h*.86)+'" r="'+n(h*.031)+'" fill="#bac4ca" stroke="#78858d" stroke-width=".25"/>';art+=box(x+w*.82,y+h*.91,w*.10,.8,.3,'#8a969e');}
    else{art+=brand(ln?x+w*.07:ef||hr?x+w*.50:x+w*.89,y+h*(ln?.91:ef?.76:hr?.69:.91),'M',2.5);if(ln||rz)art+=box(x+w*.83,y+h*.95,w*.045,h*.07,.4,'#747f86');}
  }
  // Separate application cue. Nothing here purports to be a physical LED or screen.
  const cueY=Math.min(127,y+h+15),labelY=Math.min(137,cueY+7);
  const flow=out||m.modeOnly?'':'<g class="dm-flow" aria-hidden="true">'+[-18,0,18].map(dx=>'<path d="M'+(60+dx)+' '+n(y+h+2)+'q-2 3 0 6t0 5"/>').join('')+'</g>';
  return '<defs><linearGradient id="ID-dmcase" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+top+'"/><stop offset=".72" stop-color="'+top+'"/><stop offset="1" stop-color="'+bottom+'"/></linearGradient></defs>'+
    '<g class="dm-art" data-view="'+(angled?'angled':'front')+'" data-model="'+m.code+'" data-finish="'+m.finish+'" data-profile="'+m.profile+'"><title>'+m.label+' — '+m.finish+'</title>'+art+flow+
    '<g class="dm-cue" aria-hidden="true" transform="translate(60 '+n(cueY)+')"><rect class="dm-track" x="-27" y="-1.8" width="54" height="3.6" rx="1.8"/><rect class="dm-pulse" x="-26" y="-1.05" width="12" height="2.1" rx="1.05"/></g>'+
    '<text x="60" y="'+n(labelY)+'" text-anchor="middle" font-size="5.1" fill="var(--secondary-text-color)" class="dm-label">'+m.code+'</text></g>';
};
