/* Shared verified office printer telemetry, with the original brand entry points. */
const hpOfficeConfig=(kind,c)=>kind==="printer"&&hpOfficeModel(c)?officePrinterConfig(kind,c):c;
const hpOfficeSensorNumber=(s,units)=>officeSensorNumber(s,units);
const hpOfficeCompute=(hass,c,m)=>officePrinterCompute(hass,c,m);
