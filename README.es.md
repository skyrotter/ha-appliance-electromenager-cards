# Appliance Électroménager Cards para Home Assistant

<p align="center"><a href="https://github.com/sponsors/skyrotter">❤️ Patrocina en GitHub</a> · <a href="https://paypal.me/skyrotter">💙 Dona con PayPal.me</a><br><a href="https://buymeacoffee.com/skyrotter"><img src="https://img.buymeacoffee.com/button-api/?text=Buy%20me%20a%20coffee&emoji=%E2%98%95&slug=skyrotter&button_colour=FFDD00&font_colour=000000&font_family=Poppins&outline_colour=000000&coffee_colour=ffffff" alt="Buy me a coffee"></a></p>

[![Home Assistant Marketplace](https://img.shields.io/badge/Home_Assistant-Marketplace-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![Validate](https://github.com/skyrotter/ha-appliance-electromenager-cards/actions/workflows/validate.yml/badge.svg)](https://github.com/skyrotter/ha-appliance-electromenager-cards/actions/workflows/validate.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/LICENSE)

[🇬🇧 English](README.md) · [🇫🇷 Français](README.fr.md) · [🇮🇹 Italiano](README.it.md) · [🇩🇪 Deutsch](README.de.md) · 🇪🇸 Español · [🇵🇹 Português (Portugal)](README.pt-PT.md) · [🇧🇷 Português (Brasil)](README.pt-BR.md)

## ❤️ Apoya el proyecto

Este proyecto es gratuito y de código abierto, desarrollado en mi tiempo libre. Si hace que tu panel de control se vea mejor, una pequeña donación me ayuda a añadir nuevas tarjetas y a mantener las existentes al día. ¿Te falta algún electrodoméstico? [Propónlo en las incidencias](https://github.com/skyrotter/ha-appliance-electromenager-cards/issues), así llegaron al proyecto el calefactor diésel y el jacuzzi.

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/overview-social-en.png" width="560" alt="149 tarjetas animadas de electrodomésticos para Home Assistant"></p>

**149 tarjetas Lovelace para electrodomésticos**, cada una con una ilustración animada realista: el tambor de una lavadora girando, la llama parpadeante de una estufa de pellets, un calefactor diésel con su corona azul de combustión, un jacuzzi con sus chorros burbujeantes, un robot aspirador, un contador Linky, una batería doméstica... Muestran el estado en directo, la potencia, la energía y el coste, siguen el tema de Home Assistant (claro/oscuro) y hablan inglés, francés, alemán, noruego, sueco, neerlandés, rumano, ruso, serbio, italiano, español, checo, danés, húngaro y polaco.

Basta con un simple enchufe inteligente con sensor de potencia. Los electrodomésticos conectados pueden añadir programa, tiempo restante, progreso, puerta, temperaturas...

**▶ [Pruébalo online](https://skyrotter.github.io/ha-appliance-electromenager-cards/docs/demo.html)** (datos simulados, no hace falta Home Assistant) · [Ver el vídeo](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/electromenager-51-cartes-facebook.mp4) · [Pruebas automatizadas](https://skyrotter.github.io/ha-appliance-electromenager-cards/docs/tests.html)

## Galería

Renderizados en vivo de las tarjetas, agrupadas por temática (datos simulados).

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/gallery-poubelle.png" width="860" alt="Nueva tarjeta: cubo de basura (días de recogida), cubos, bolsa y voluminosos en sus distintos estados"></p>

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/gallery-latest.png" width="860" alt="Últimas tarjetas: spa hinchable, calefactor de aire, impresora Bambu Lab A1, pluviómetro"></p>

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/gallery-1-127-a.png" width="860" alt="Novedades 1.127: aljibe de agua de lluvia con grupo de presión, impresoras Prusa MK4 y MK3, Google Chromecast"></p>

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/gallery-1-127-b.png" width="860" alt="Altavoces y termostato: Echo Dot 3.ª y 5.ª generación, termostato Nest con consigna arrastrable"></p>

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/gallery-outdoor-lighting.png" width="860" alt="Exterior e iluminación: toldo, tira LED, barras de luz para TV, bomba dosificadora peristáltica"></p>

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/gallery-it-box.png" width="860" alt="Informática y cajas: mini PC, NAS Synology, Freebox Player Pop, impresora Brother"></p>

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/gallery-pets-air-plants.png" width="860" alt="Mascotas, aire y plantas: comedero para perros, humidificador, sensor de plantas"></p>

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/gallery-water-irrigation.png" width="860" alt="Agua y riego: descalcificador, riego del jardín, válvula motorizada"></p>

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/smart-speaker.png" width="860" alt="Altavoces inteligentes y asistentes de voz: Amazon Echo, Google Nest, Sonos, Devialet, Apple HomePod"></p>

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/gallery-heating.png" width="860" alt="Calefacción y agua caliente: radiador, estufa de pellets, calderas, bomba de calor, termo, suelo radiante"></p>

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/gallery-outdoor.png" width="860" alt="Robots y exterior: robot aspirador, cortacésped, robot de piscina, puertas, acuario, jacuzzi, sauna"></p>

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/gallery-kitchen.png" width="860" alt="Cocina y hogar: lavadora, secadora, lavavajillas, horno, microondas, freidora de aire, cafetera, frigorífico"></p>

## Instalación

**Marketplace (recomendado)**

Pulsa este botón para abrir el repositorio directamente en el Marketplace de Home Assistant:

[![Open in Marketplace](https://img.shields.io/badge/Home_Assistant-Open_in_Marketplace-41BDF5?logo=homeassistant&logoColor=white)](https://my.home-assistant.io/redirect/hacs_repository/?owner=skyrotter&repository=ha-appliance-electromenager-cards&category=dashboard)

**O búscalo en el Marketplace**

1. Abre **Ajustes** → **Marketplace** y busca **Animated Appliance & Energy Cards**.
2. Pulsa **Instalar**, confirma y recarga el navegador (Ctrl+F5).

Si la búsqueda aún no lo encuentra: **Añadir desde un enlace** (*Add from link*, arriba a la derecha) → introduce `https://github.com/skyrotter/ha-appliance-electromenager-cards` → **Añadir**.

El Marketplace sustituye a HACS desde Home Assistant 2026.11. En una versión anterior, sigue los mismos pasos en HACS (**Descargar** en lugar de **Instalar**, ⋮ → *Repositorios personalizados* en lugar de **Añadir desde un enlace**).

**Manual**

1. Copia todo el contenido de `dist/` (el archivo `.js` *y* la carpeta `cards/`) en `/config/www/`.
2. Ajustes → Paneles de control → ⋮ → Recursos → añade `/local/ha-appliance-electromenager-cards.js` (módulo JavaScript).

## Inicio rápido

Todas las tarjetas tienen un editor visual. Al añadir una desde el selector de tarjetas, las entidades se detectan por nombre (`lave_linge`, `washer`, `fridge`, `ballon`…). En YAML:

```yaml
type: custom:appliance-washer-card
entity: input_boolean.washer_running   # entidad de estado opcional
power: sensor.washer_plug_power        # basta con un enchufe inteligente
energy: sensor.washer_plug_energy_today
cost: sensor.washer_cost_today
```

Todas las opciones, cómo se calcula el estado, la personalización de tema y la seguridad del botón de encendido están en **[docs/configuration.md](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/configuration.md)** (en inglés).

## Las tarjetas

Pulsa una tarjeta para ver sus opciones y ejemplos (documentación en inglés).

### Cocina y lavandería

| Tarjeta | Tipo |
|---|---|
| [Lavadora](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/washer-dryer-dishwasher.md) | `custom:appliance-washer-card` |
| [Secadora](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/washer-dryer-dishwasher.md) | `custom:appliance-dryer-card` |
| [Lavasecadora](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/washer-dryer-dishwasher.md) | `custom:appliance-washer-dryer-card` |
| [Lavavajillas](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/washer-dryer-dishwasher.md) | `custom:appliance-dishwasher-card` |
| [Horno](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/configuration.md#type-specific-options) | `custom:appliance-oven-card` |
| [Microondas](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/configuration.md#type-specific-options) | `custom:appliance-microwave-card` |
| [Frigorífico (4 diseños)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/wine-cooler-fridge.md) | `custom:appliance-fridge-card` |
| [Congelador arcón](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/freezers.md) | `custom:appliance-chest-freezer-card` |
| [Congelador vertical de cajones](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/freezers.md) | `custom:appliance-drawer-freezer-card` |
| [Encimera eléctrica](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/hob.md) | `custom:appliance-hob-card` |
| [Freidora de aire (doble cesta, lado a lado o apilada)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/air-fryer.md) | `custom:appliance-air-fryer-card` |
| [Cafetera (goteo, cápsulas, espresso)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/coffee-maker.md) | `custom:appliance-coffee-maker-card` |
| [Hervidor de agua](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/kettle-toaster.md) | `custom:appliance-kettle-card` |
| [Tostadora](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/kettle-toaster.md) | `custom:appliance-toaster-card` |
| [Plancha](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/iron-steam.md) | `custom:appliance-iron-card` |
| [Centro de planchado](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/iron-steam.md) | `custom:appliance-steam-station-card` |
| [Campana extractora](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/tv-range-hood.md) | `custom:appliance-range-hood-card` |
| [Vinoteca (una o dos zonas)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/wine-cooler-fridge.md) | `custom:appliance-wine-cooler-card` |
| [Barril de cerveza](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/beer-tap-av-receiver.md) | `custom:appliance-beer-tap-card` |

### Calefacción, agua caliente y aire

| Tarjeta | Tipo |
|---|---|
| [Termo eléctrico (con enrutador solar)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/water-heater.md) | `custom:appliance-water-heater-card` |
| [Termo termodinámico](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/thermo-heater.md) | `custom:appliance-thermo-heater-card` |
| [Calefactor de aire (eléctrico pequeño)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/fan-heater.md) | `custom:appliance-fan-heater-card` |
| [Manta eléctrica (calefactable)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/heated-blanket.md) | `custom:appliance-heated-blanket-card` |
| [Masajeador de pies (shiatsu)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/foot-massager.md) | `custom:appliance-foot-massager-card` |
| [Panel calefactor infrarrojo](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/infrared-panel.md) | `custom:appliance-infrared-panel-card` |
| [Suelo radiante (agua o eléctrico)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/underfloor-heating.md) | `custom:appliance-underfloor-heating-card` |
| [Radiador eléctrico](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/radiator.md) | `custom:appliance-radiator-card` |
| [Toallero eléctrico](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/towel-rack-pc-laptop.md) | `custom:appliance-towel-dryer-card` |
| [Estufa de pellets](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/pellet-stove.md) | `custom:appliance-pellet-stove-card` |
| [Caldera de pellets](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/pellet-boiler.md) | `custom:appliance-pellet-boiler-card` |
| [Caldera de gas](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/gas-boiler.md) | `custom:appliance-gas-boiler-card` |
| [Calefactor diésel](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/diesel-heater.md) | `custom:appliance-diesel-heater-card` |
| [Caldera de gasóleo](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/oil-furnace.md) | `custom:appliance-oil-furnace-card` |
| [Chimenea hidro (insert de leña con caldera)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/hydro-fireplace.md) | `custom:appliance-hydro-fireplace-card` |
| [Estufa de leña](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/wood-stove.md) | `custom:appliance-wood-stove-card` |
| [Chimenea de gas (con o sin conducto)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/gas-fireplace.md) | `custom:appliance-gas-fireplace-card` |
| [Calentador eléctrico instantáneo](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/tankless-water-heater.md) | `custom:appliance-tankless-water-heater-card` |
| [Bomba de calor agua-agua / geotérmica](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/water-heat-pump.md) | `custom:appliance-water-heat-pump-card` |
| [Bomba de calor aire-agua, 2 zonas](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/air-water-heat-pump.md) | `custom:appliance-air-water-heat-pump-card` |
| [Aire acondicionado, split interior](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/air-conditioning.md) | `custom:appliance-ac-split-card` |
| [Bomba de calor, unidad exterior](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/air-conditioning.md) | `custom:appliance-heat-pump-card` |
| [Extractor de baño (VMC)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/vmc.md) | `custom:appliance-vmc-card` |
| [Ventilación de doble flujo](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/heat-recovery.md) | `custom:appliance-heat-recovery-card` |
| [Clima de la habitación (temperatura, humedad, histórico, 12 estilos)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/room-climate.md) | `custom:appliance-room-climate-card` |
| [Deshumidificador](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/dehumidifier.md) | `custom:appliance-dehumidifier-card` |
| [Purificador de aire](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/air-purifier.md) | `custom:appliance-air-purifier-card` |
| [Airbowl (higienizador de aire)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/airbowl.md) | `custom:appliance-airbowl-card` |

### Energía, piscina, spa y acuario

| Tarjeta | Tipo |
|---|---|
| [Paneles solares](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/solar.md) | `custom:appliance-solar-card` |
| [Casa solar (flujo de energía)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/solar-house.md) | `custom:appliance-solar-house-card` |
| [Batería doméstica](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/battery.md) | `custom:appliance-battery-card` |
| [Batería Deye SE-G5.1 Pro-B (módulos apilables)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/deye-pro-b-battery.md) | `custom:appliance-deye-pro-b-battery-card` |
| [Batería solar Anker Solix (Solarbank 2 / 3 / 4 + Power Dock)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/solarbank.md) | `custom:appliance-solarbank-card` |
| [Cargador de coche eléctrico (wallbox + coche)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/ev-charger.md) | `custom:appliance-ev-charger-card` |
| [Tesla (coche eléctrico)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/tesla.md) | `custom:appliance-tesla-card` |
| [Vehículo (coche eléctrico, híbrido o de combustión; Volvo)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/vehicle.md) | `custom:appliance-vehicle-card` |
| [Contador eléctrico Linky](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/linky.md) | `custom:appliance-linky-card` |
| [Contador de agua](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/water-meter.md) | `custom:appliance-water-meter-card` |
| [Contador de calor (calefacción urbana)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/heat-meter.md) | `custom:appliance-heat-meter-card` |
| [Contador de gas](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/gas-meter.md) | `custom:appliance-gas-meter-card` |
| [Bombona de gas (GLP / propano)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/gas-cylinder.md) | `custom:appliance-gas-cylinder-card` |
| [Termómetro de barbacoa (sonda)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/bbq-thermometer.md) | `custom:appliance-bbq-thermometer-card` |
| [Contador eléctrico (genérico)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/electric-meter.md) | `custom:appliance-electric-meter-card` |
| [Válvula de radiador (TRV)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/trv.md) | `custom:appliance-trv-card` |
| [Bomba de piscina](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/pool-pump.md) | `custom:appliance-pool-pump-card` |
| [Bomba dosificadora (pH+ / pH-)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/dosing-pump.md) | `custom:appliance-dosing-pump-card` |
| [Robot limpiafondos de piscina](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/pool-robot.md) | `custom:appliance-pool-robot-card` |
| [Bomba de agua (jardín, pozo, agua de lluvia)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/pumps.md) | `custom:appliance-water-pump-card` |
| [Bomba industrial](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/pumps.md) | `custom:appliance-industrial-pump-card` |
| [Bomba de achique](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/pumps.md) | `custom:appliance-sump-pump-card` |
| [Jacuzzi (spa de hidromasaje)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/jacuzzi.md) | `custom:appliance-jacuzzi-card` |
| [Acuario](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/aquarium.md) | `custom:appliance-aquarium-card` |

### Puertas, garaje y sauna

| Tarjeta | Tipo |
|---|---|
| [Barrera](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/access.md) | `custom:appliance-barrier-card` |
| [Puerta corredera](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/access.md) | `custom:appliance-sliding-gate-card` |
| [Puerta batiente](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/access.md) | `custom:appliance-swing-gate-card` |
| [Puerta de garaje](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/access.md) | `custom:appliance-garage-door-card` |
| [Buzón (correo y paquetes)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/mailbox.md) | `custom:appliance-mailbox-card` |
| [Detector de humo (humo, CO, 2 modelos)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/smoke-detector.md) | `custom:appliance-smoke-detector-card` |
| [Cerradura inteligente (Nuki, 2 modelos)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/smart-lock.md) | `custom:appliance-smart-lock-card` |
| [Acceso de puerta (puerta con su lector y hub, UniFi Access)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/door-access.md) | `custom:appliance-door-access-card` |
| [Hue Play HDMI Sync Box](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/hue-sync-box.md) | `custom:appliance-hue-sync-box-card` |
| [Sensor de puerta](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/door-sensor.md) | `custom:appliance-door-sensor-card` |
| [Sensor de movimiento](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/motion-sensor.md) | `custom:appliance-motion-sensor-card` |
| [Calidad del aire](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/air-quality.md) | `custom:appliance-air-quality-card` |
| [Monitor de CO₂](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/co2-monitor.md) | `custom:appliance-co2-monitor-card` |
| [Barómetro](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/barometer.md) | `custom:appliance-barometer-card` |
| [Anemómetro (rosa de los vientos, cazoletas o estación ultrasónica)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/anemometer.md) | `custom:appliance-anemometer-card` |
| [Estación meteorológica (estilo Davis Vantage Pro2)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/weather-station.md) | `custom:appliance-weather-station-card` |
| [Tiempo animado](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/weather.md) | `custom:appliance-weather-card` |
| [Monitor de energía (estilo Ecojoko)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/energy-monitor.md) | `custom:appliance-energy-monitor-card` |
| [Temporizador de cocina](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/kitchen-timer.md) | `custom:appliance-kitchen-timer-card` |
| [Horno y placa (un solo sensor)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/oven-hob.md) | `custom:appliance-oven-hob-card` |
| [Detector de fugas de agua](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/leak-detector.md) | `custom:appliance-leak-detector-card` |
| [Sirena y timbre](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/siren.md) | `custom:appliance-siren-card` |
| [Teclado, mando, central y relé de alarma](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/alarm-device.md) | `custom:appliance-alarm-device-card` |
| [Pluviómetro (intensidad, totales)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/rain-gauge.md) | `custom:appliance-rain-gauge-card` |
| [Monitor de plantas (Mi Flora: humedad, luz, fertilidad)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/plant-monitor.md) | `custom:appliance-plant-monitor-card` |
| [Humidificador (foto Smartmi o dibujo)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/humidifier.md) | `custom:appliance-humidifier-card` |
| [Spa hinchable (estilo Lay-Z-Spa)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/inflatable-spa.md) | `custom:appliance-inflatable-spa-card` |
| [Sauna](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/sauna.md) | `custom:appliance-sauna-card` |

### Iluminación

| Tarjeta | Tipo |
|---|---|
| [Bombilla](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-light-bulb-card` |
| [Bombilla de color](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-color-bulb-card` |
| [Bombilla de filamento](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-filament-bulb-card` |
| [Lámpara colgante](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-pendant-light-card` |
| [Grupo de lámparas colgantes](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-pendant-cluster-card` |
| [Lámpara de escritorio](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-desk-lamp-card` |
| [Lámpara de pie](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-floor-lamp-card` |
| [Araña de luces](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-chandelier-card` |
| [Foco de jardín](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-garden-spotlight-card` |
| [Focos de piscina](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-pool-spot-card` |
| [Focos empotrados](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-ceiling-spot-card` |
| [Plafón globo](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-ceiling-globe-card` |
| [Árbol de Navidad](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-christmas-tree-card` |
| [Guirnalda de luces LED](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/plugs-piano-garland.md) | `custom:appliance-garland-card` |
| [Proyector de estrellas / galaxia (Govee H6095 y otros)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/star-projector.md) | `custom:appliance-star-projector-card` |
| [Difusor de perfume (Rituals Perfume Genie y otros)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/perfume-diffuser.md) | `custom:appliance-perfume-diffuser-card` |
| [Triturador de residuos de cocina (Dreame SF25 y otros)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/food-recycler.md) | `custom:appliance-food-recycler-card` |

### Persianas y toldos

| Tarjeta | Tipo |
|---|---|
| [Persiana enrollable](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/shutters.md) | `custom:appliance-roller-shutter-card` |
| [Cortinas correderas](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/sliding-curtain.md) | `custom:appliance-sliding-curtain-card` |
| [Persiana veneciana](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/shutters.md) | `custom:appliance-venetian-blind-card` |
| [Contraventanas batientes](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/shutters.md) | `custom:appliance-swing-shutter-card` |
| [Pérgola bioclimática](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/shutters.md) | `custom:appliance-pergola-card` |
| [Ventana de tejado (Velux)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/shutters.md) | `custom:appliance-roof-window-card` |
| [Ventana (motorizada, dos hojas)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/shutters.md) | `custom:appliance-window-card` |
| [Toldo retráctil](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/shutters.md) | `custom:appliance-awning-card` |
| [Toldo doble autoportante](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/shutters.md) | `custom:appliance-double-awning-card` |

### Entretenimiento e informática

| Tarjeta | Tipo |
|---|---|
| [Televisor plano](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/tv-range-hood.md) | `custom:appliance-tv-card` |
| [Pantalla de proyección](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/projector-screen.md) | `custom:appliance-projector-screen-card` |
| [Elevador de proyector](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/projector-lift.md) | `custom:appliance-projector-lift-card` |
| [PC de cine en casa (Kodi…)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/htpc.md) | `custom:appliance-htpc-card` |
| [Amplificador de cine en casa (receptor AV)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/beer-tap-av-receiver.md) | `custom:appliance-av-receiver-card` |
| [Soundbar + subwoofer (Bose)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/soundbar.md) | `custom:appliance-soundbar-card` |
| [Altavoz inteligente (Echo, Nest, Sonos, Devialet, HomePod)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/smart-speaker.md) | `custom:appliance-smart-speaker-card` |
| [PlayStation 5 / PlayStation 4](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/ps5.md) | `custom:appliance-ps5-card` |
| [Xbox One / Xbox Series X / Series S](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/xbox-one.md) | `custom:appliance-xbox-one-card` |
| [Nintendo Switch 2 / Switch / Switch OLED](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/switch2.md) | `custom:appliance-switch2-card` |
| [Elíptica](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/fitness.md) | `custom:appliance-elliptical-card` |
| [Bicicleta estática](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/fitness.md) | `custom:appliance-exercise-bike-card` |
| [Máquina de remo](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/fitness.md) | `custom:appliance-rowing-machine-card` |
| [Cinta de correr](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/fitness.md) | `custom:appliance-treadmill-card` |
| [Thermomix (TM6 / TM7)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/thermomix.md) | `custom:appliance-thermomix-card` |
| [Cookeo (robot de cocina)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/cookeo.md) | `custom:appliance-cookeo-card` |
| [Rack de servidores (homelab)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/towel-rack-pc-laptop.md) | `custom:appliance-server-rack-card` |
| [SAI (NUT)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/ups.md) | `custom:appliance-ups-card` |
| [Mini PC (foto BMAX B9 Max)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/mini-pc.md) | `custom:appliance-mini-pc-card` |
| [NAS (foto Synology DS423+)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/nas.md) | `custom:appliance-nas-card` |
| [Decodificador TV (Freebox Player Pop, Freebox Player Devialet, Xiaomi TV Box S, NVIDIA Shield, UniFi Viewport)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/tv-box.md) | `custom:appliance-tv-box-card` |
| [Router de operador (Freebox Pop, SFR Box, BT Whole Home)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/internet-box.md) | `custom:appliance-internet-box-card` |
| [Antena Starlink (Standard, Mini, Actuated, Gen1)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/starlink.md) | `custom:appliance-starlink-card` |
| [Pasarela domótica (Somfy TaHoma / TaHoma switch, puente Philips Hue, Legrand Control with Netatmo, Bubendorff iDiamant, Aeotec Z-Stick 7)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/gateway.md) | `custom:appliance-gateway-card` |
| [Aire acondicionado portátil](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/portable-ac.md) | `custom:appliance-portable-ac-card` |
| [Dispensador de comida (Aqara C1, PETKIT Solo)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/pet-feeder.md) | `custom:appliance-pet-feeder-card` |
| [Gallinero](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/chicken-coop.md) | `custom:appliance-chicken-coop-card` |
| [Arenero automático (PETKIT Pura Max)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/litter-box.md) | `custom:appliance-litter-box-card` |
| [Cubo de basura (días de recogida)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/poubelle.md) | `custom:appliance-poubelle-card` |
| [PC de sobremesa](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/towel-rack-pc-laptop.md) | `custom:appliance-desktop-pc-card` |
| [Monitores (1 a 3)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/towel-rack-pc-laptop.md) | `custom:appliance-monitor-card` |
| [Portátil](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/towel-rack-pc-laptop.md) | `custom:appliance-laptop-card` |
| [Regleta de enchufes](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/plugs-piano-garland.md) | `custom:appliance-power-strip-card` |
| [Enchufe inteligente](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/plugs-piano-garland.md) | `custom:appliance-smart-plug-card` |
| [Interruptor simple (estilo interruptor de luz)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/simple-switch.md) | `custom:appliance-simple-switch-card` |
| [Impresora / escáner](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/printer.md) | `custom:appliance-printer-card` |
| [Cargador de móvil](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/plugs-piano-garland.md) | `custom:appliance-phone-charger-card` |
| [Piano digital](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/plugs-piano-garland.md) | `custom:appliance-piano-card` |
| [Impresora 3D](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/printer-3d.md) | `custom:appliance-printer-3d-card` |
| [Grabadora láser (xTool M2 y otras)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/laser-engraver.md) | `custom:appliance-laser-engraver-card` |

### Robots, ventiladores y más

| Tarjeta | Tipo |
|---|---|
| [Robot aspirador](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/robots.md) | `custom:appliance-robot-vacuum-solo-card` |
| [Friegasuelos (aspira y friega)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/wet-vacuum.md) | `custom:appliance-wet-vacuum-card` |
| [Robot cortacésped](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/robots.md) | `custom:appliance-robot-mower-solo-card` |
| [Ventilador](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/fan.md) | `custom:appliance-fan-card` |
| [Ventilador de techo](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/ceiling-fan.md) | `custom:appliance-ceiling-fan-card` |
| [Cargador de baterías de herramientas](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/tool-charger.md) | `custom:appliance-tool-charger-card` |
| [Báscula inteligente (foto Withings)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/scale.md) | `custom:appliance-scale-card` |
| [Cepillo de dientes eléctrico (Oral-B)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/toothbrush.md) | `custom:appliance-toothbrush-card` |
| [Tensiómetro (foto o dibujo)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/blood-pressure.md) | `custom:appliance-blood-pressure-card` |
| [Grifo inteligente (válvula de jardín Zigbee)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/smart-tap.md) | `custom:appliance-smart-tap-card` |
| [Válvula de agua motorizada (actuador de bola)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/water-valve.md) | `custom:appliance-water-valve-card` |
| [Descalcificador de agua (depósito de resina y de salmuera)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/water-softener.md) | `custom:appliance-water-softener-card` |
| [Gatera (microchip, entradas / salidas de mascotas)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/cat-flap.md) | `custom:appliance-cat-flap-card` |
| [Fuente de agua para mascotas](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/pet-fountain.md) | `custom:appliance-pet-fountain-card` |
| [Electrodoméstico genérico (tu propia imagen)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/generic.md) | `custom:appliance-generic-card` |

## 🤝 Funciona bien con

**[Appliance AutoNotify](https://appliance-autonotify.rhizomatics.org.uk)**: detecta los ciclos de tus electrodomésticos y envía notificaciones al móvil, sin automatizaciones ni YAML. Las tarjetas de lavadora, secadora, lavasecadora y lavavajillas encuentran sus entidades por sí solas ([detalles](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/washer-dryer-dishwasher.md#cycle-detection-stops-the-flicker)), y puede crear un panel con estas tarjetas.

## Documentación

- [Configuración](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/configuration.md): opciones comunes, cómo se calcula el estado, modos, personalización de tema, seguridad del botón de encendido (en inglés).
- [Detección de ciclos para lavadoras, secadoras y lavavajillas](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/washer-dryer-dishwasher.md): la automatización recomendada con un enchufe inteligente (en inglés).
- [Desarrollo y traducciones](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/development.md): compilación, cómo añadir una tarjeta o un idioma (en inglés).
- [Descriptions en français](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards-fr.md)

## Contribuir

Consulta [CONTRIBUTING.md](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/CONTRIBUTING.md) para la guía completa (en inglés). Los informes de errores y las peticiones de tarjetas son bienvenidos en las [incidencias](https://github.com/skyrotter/ha-appliance-electromenager-cards/issues). `dist/` se genera automáticamente: edita `src/`, ejecuta `node build.js` y haz commit de ambos (ver [desarrollo](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/development.md)).

## Licencia

[MIT](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/LICENSE)
