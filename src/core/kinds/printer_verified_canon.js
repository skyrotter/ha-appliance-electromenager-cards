/* Shared verified office printer telemetry, with the original brand entry points. */
const canonOfficeConfig=(kind,c)=>kind==="printer"&&canonOfficeModel(c)?officePrinterConfig(kind,c):c;
const canOfficeSensorNumber=(s,units)=>officeSensorNumber(s,units);
const canonOfficeCompute=(hass,c,m)=>officePrinterCompute(hass,c,m);
