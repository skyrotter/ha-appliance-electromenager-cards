/* Shared verified office printer telemetry, with the original brand entry points. */
const epsonOfficeConfig=(kind,c)=>kind==="printer"&&epsonOfficeModel(c)?officePrinterConfig(kind,c):c;
const epsOfficeSensorNumber=(s,units)=>officeSensorNumber(s,units);
const epsonOfficeCompute=(hass,c,m)=>officePrinterCompute(hass,c,m);
