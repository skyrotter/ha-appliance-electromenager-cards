# Appliance Électroménager Cards für Home Assistant

<p align="center"><a href="https://github.com/sponsors/skyrotter">❤️ Auf GitHub unterstützen</a> · <a href="https://paypal.me/skyrotter">💙 Spenden mit PayPal.me</a><br><a href="https://buymeacoffee.com/skyrotter"><img src="https://img.buymeacoffee.com/button-api/?text=Buy%20me%20a%20coffee&emoji=%E2%98%95&slug=skyrotter&button_colour=FFDD00&font_colour=000000&font_family=Poppins&outline_colour=000000&coffee_colour=ffffff" alt="Buy me a coffee"></a></p>

[![Home Assistant Marketplace](https://img.shields.io/badge/Home_Assistant-Marketplace-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![Validate](https://github.com/skyrotter/ha-appliance-electromenager-cards/actions/workflows/validate.yml/badge.svg)](https://github.com/skyrotter/ha-appliance-electromenager-cards/actions/workflows/validate.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/LICENSE)

[🇬🇧 English](README.md) · [🇫🇷 Français](README.fr.md) · [🇮🇹 Italiano](README.it.md) · 🇩🇪 Deutsch · [🇪🇸 Español](README.es.md) · [🇵🇹 Português (Portugal)](README.pt-PT.md) · [🇧🇷 Português (Brasil)](README.pt-BR.md)

## ❤️ Das Projekt unterstützen

Dieses Projekt ist kostenlos und Open Source und entsteht in meiner Freizeit. Wenn es dein Dashboard schöner macht, hilft mir eine kleine Spende, neue Karten zu entwickeln und die bestehenden aktuell zu halten. Dir fehlt ein Gerät? [Schlag es in den Issues vor](https://github.com/skyrotter/ha-appliance-electromenager-cards/issues) – so haben es die Dieselheizung und der Whirlpool ins Projekt geschafft.

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/overview-social-en.png" width="560" alt="149 animierte Gerätekarten für Home Assistant"></p>

**149 Lovelace-Karten für Haushaltsgeräte**, jede mit einer realistischen animierten Illustration: eine rotierende Waschmaschinentrommel, eine flackernde Pelletofen-Flamme, eine Dieselheizung mit blauer Brennerkrone, ein Whirlpool mit sprudelnden Düsen, ein Saugroboter, ein Linky-Zähler, ein Heimspeicher … Sie zeigen Status, Leistung, Energie und Kosten live an, folgen deinem Home-Assistant-Theme (hell/dunkel) und sprechen Englisch, Französisch, Deutsch, Norwegisch, Schwedisch, Niederländisch, Rumänisch, Russisch, Serbisch, Italienisch, Spanisch, Tschechisch, Dänisch, Ungarisch und Polnisch.

Eine einfache smarte Steckdose mit Leistungsmessung genügt. Vernetzte Geräte können zusätzlich Programm, Restzeit, Fortschritt, Tür, Temperaturen … anzeigen.

**▶ [Online ausprobieren](https://skyrotter.github.io/ha-appliance-electromenager-cards/docs/demo.html)** (simulierte Daten, kein Home Assistant nötig) · [Video ansehen](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/electromenager-51-cartes-facebook.mp4) · [Automatisierte Tests](https://skyrotter.github.io/ha-appliance-electromenager-cards/docs/tests.html)

## Galerie

Echte Darstellungen der Karten, nach Themen gruppiert (simulierte Daten).

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/gallery-poubelle.png" width="860" alt="Neue Karte: Mülltonne (Abfuhrtage), Tonnen, Sack und Sperrmüll in ihren verschiedenen Zuständen"></p>

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/gallery-latest.png" width="860" alt="Neueste Karten: aufblasbarer Whirlpool, Heizlüfter, Bambu Lab A1, Regenmesser"></p>

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/gallery-1-127-a.png" width="860" alt="Neu in 1.127: Regenwasserzisterne mit Hauswasserwerk, Prusa-Drucker MK4 und MK3, Google Chromecast"></p>

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/gallery-1-127-b.png" width="860" alt="Lautsprecher und Thermostat: Echo Dot 3. und 5. Generation, Nest-Thermostat mit ziehbarem Sollwertbogen"></p>

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/gallery-outdoor-lighting.png" width="860" alt="Außen und Beleuchtung: Markise, LED-Streifen, TV-Lichtleisten, peristaltische Dosierpumpe"></p>

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/gallery-it-box.png" width="860" alt="IT und Boxen: Mini-PC, Synology-NAS, Freebox Player Pop, Brother-Drucker"></p>

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/gallery-pets-air-plants.png" width="860" alt="Tiere, Luft und Pflanzen: Hundefutterautomat, Luftbefeuchter, Pflanzensensor"></p>

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/gallery-water-irrigation.png" width="860" alt="Wasser und Bewässerung: Wasserenthärter, Gartenbewässerung, motorisiertes Ventil"></p>

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/smart-speaker.png" width="860" alt="Smart Speaker und Sprachassistenten: Amazon Echo, Google Nest, Sonos, Devialet, Apple HomePod"></p>

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/gallery-heating.png" width="860" alt="Heizung und Warmwasser: Heizkörper, Pelletofen, Heizkessel, Wärmepumpe, Boiler, Fußbodenheizung"></p>

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/gallery-outdoor.png" width="860" alt="Roboter und Außenbereich: Saugroboter, Mähroboter, Poolroboter, Tore, Aquarium, Whirlpool, Sauna"></p>

<p align="center"><img src="https://raw.githubusercontent.com/skyrotter/ha-appliance-electromenager-cards/main/docs/gallery-kitchen.png" width="860" alt="Küche und Haushalt: Waschmaschine, Trockner, Geschirrspüler, Backofen, Mikrowelle, Heißluftfritteuse, Kaffeemaschine, Kühlschrank"></p>

## Installation

**Marketplace (empfohlen)**

Mit diesem Button öffnest du das Repository direkt im Marketplace von Home Assistant:

[![Open in Marketplace](https://img.shields.io/badge/Home_Assistant-Open_in_Marketplace-41BDF5?logo=homeassistant&logoColor=white)](https://my.home-assistant.io/redirect/hacs_repository/?owner=skyrotter&repository=ha-appliance-electromenager-cards&category=dashboard)

**Oder im Marketplace suchen**

1. Öffne **Einstellungen** → **Marketplace** und suche nach **Animated Appliance & Energy Cards**.
2. Klicke auf **Installieren**, bestätige und lade dann den Browser neu (Strg+F5).

Falls die Suche nichts findet: **Über Link hinzufügen** (*Add from link*, oben rechts) → `https://github.com/skyrotter/ha-appliance-electromenager-cards` eingeben → **Hinzufügen**.

Der Marketplace ersetzt HACS seit Home Assistant 2026.11. Mit einer älteren Version gelten dieselben Schritte in HACS (**Herunterladen** statt **Installieren**, ⋮ → *Benutzerdefinierte Repositories* statt **Über Link hinzufügen**).

**Manuell**

1. Kopiere den gesamten Inhalt von `dist/` (die `.js`-Datei *und* den Ordner `cards/`) nach `/config/www/`.
2. Einstellungen → Dashboards → ⋮ → Ressourcen → füge `/local/ha-appliance-electromenager-cards.js` hinzu (JavaScript-Modul).

## Schnellstart

Jede Karte hat einen visuellen Editor. Wenn du eine Karte über die Kartenauswahl hinzufügst, werden Entitäten anhand ihres Namens erkannt (`lave_linge`, `washer`, `fridge`, `ballon` …). In YAML:

```yaml
type: custom:appliance-washer-card
entity: input_boolean.washer_running   # optionale Status-Entität
power: sensor.washer_plug_power        # eine smarte Steckdose genügt
energy: sensor.washer_plug_energy_today
cost: sensor.washer_cost_today
```

Alle Optionen, die Berechnung des Status, Theming und die Sicherung des Ein/Aus-Schalters findest du in **[docs/configuration.md](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/configuration.md)** (auf Englisch).

## Die Karten

Klicke auf eine Karte für ihre Optionen und Beispiele.

### Küche und Wäsche

| Karte | Typ |
|---|---|
| [Waschmaschine](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/washer-dryer-dishwasher.md) | `custom:appliance-washer-card` |
| [Trockner](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/washer-dryer-dishwasher.md) | `custom:appliance-dryer-card` |
| [Waschtrockner](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/washer-dryer-dishwasher.md) | `custom:appliance-washer-dryer-card` |
| [Geschirrspüler](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/washer-dryer-dishwasher.md) | `custom:appliance-dishwasher-card` |
| [Backofen](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/configuration.md#type-specific-options) | `custom:appliance-oven-card` |
| [Mikrowelle](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/configuration.md#type-specific-options) | `custom:appliance-microwave-card` |
| [Kühlschrank (4 Layouts)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/wine-cooler-fridge.md) | `custom:appliance-fridge-card` |
| [Gefriertruhe](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/freezers.md) | `custom:appliance-chest-freezer-card` |
| [Gefrierschrank mit Schubladen](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/freezers.md) | `custom:appliance-drawer-freezer-card` |
| [Elektro-Kochfeld](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/hob.md) | `custom:appliance-hob-card` |
| [Heißluftfritteuse (Doppelkorb, neben- oder übereinander)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/air-fryer.md) | `custom:appliance-air-fryer-card` |
| [Kaffeemaschine (Filter, Kapsel, Espresso)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/coffee-maker.md) | `custom:appliance-coffee-maker-card` |
| [Wasserkocher](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/kettle-toaster.md) | `custom:appliance-kettle-card` |
| [Toaster](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/kettle-toaster.md) | `custom:appliance-toaster-card` |
| [Bügeleisen](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/iron-steam.md) | `custom:appliance-iron-card` |
| [Dampfbügelstation](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/iron-steam.md) | `custom:appliance-steam-station-card` |
| [Dunstabzugshaube](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/tv-range-hood.md) | `custom:appliance-range-hood-card` |
| [Weinkühlschrank (eine oder zwei Zonen)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/wine-cooler-fridge.md) | `custom:appliance-wine-cooler-card` |
| [Bierzapfanlage](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/beer-tap-av-receiver.md) | `custom:appliance-beer-tap-card` |

### Heizung, Warmwasser und Luft

| Karte | Typ |
|---|---|
| [Warmwasserspeicher (mit Solar-Router)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/water-heater.md) | `custom:appliance-water-heater-card` |
| [Wärmepumpen-Warmwasserbereiter](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/thermo-heater.md) | `custom:appliance-thermo-heater-card` |
| [Heizlüfter (kleiner Elektro-Heizer)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/fan-heater.md) | `custom:appliance-fan-heater-card` |
| [Heizdecke (elektrisch)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/heated-blanket.md) | `custom:appliance-heated-blanket-card` |
| [Fußmassagegerät (Shiatsu)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/foot-massager.md) | `custom:appliance-foot-massager-card` |
| [Infrarot-Heizpaneel](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/infrared-panel.md) | `custom:appliance-infrared-panel-card` |
| [Fußbodenheizung (Wasser oder elektrisch)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/underfloor-heating.md) | `custom:appliance-underfloor-heating-card` |
| [Elektroheizkörper](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/radiator.md) | `custom:appliance-radiator-card` |
| [Handtuchheizkörper](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/towel-rack-pc-laptop.md) | `custom:appliance-towel-dryer-card` |
| [Pelletofen](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/pellet-stove.md) | `custom:appliance-pellet-stove-card` |
| [Pelletkessel](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/pellet-boiler.md) | `custom:appliance-pellet-boiler-card` |
| [Gaskessel](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/gas-boiler.md) | `custom:appliance-gas-boiler-card` |
| [Dieselheizung](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/diesel-heater.md) | `custom:appliance-diesel-heater-card` |
| [Ölheizung](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/oil-furnace.md) | `custom:appliance-oil-furnace-card` |
| [Wassergeführter Kamineinsatz](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/hydro-fireplace.md) | `custom:appliance-hydro-fireplace-card` |
| [Kaminofen (Holzofen)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/wood-stove.md) | `custom:appliance-wood-stove-card` |
| [Gaskamin (mit oder ohne Abzug)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/gas-fireplace.md) | `custom:appliance-gas-fireplace-card` |
| [Elektrischer Durchlauferhitzer](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/tankless-water-heater.md) | `custom:appliance-tankless-water-heater-card` |
| [Wasser-Wasser- / Erdwärmepumpe](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/water-heat-pump.md) | `custom:appliance-water-heat-pump-card` |
| [Luft-Wasser-Wärmepumpe, 2 Zonen](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/air-water-heat-pump.md) | `custom:appliance-air-water-heat-pump-card` |
| [Klimaanlage, Split-Innengerät](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/air-conditioning.md) | `custom:appliance-ac-split-card` |
| [Wärmepumpe, Außengerät](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/air-conditioning.md) | `custom:appliance-heat-pump-card` |
| [Badlüfter / Wohnraumlüftung (VMC)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/vmc.md) | `custom:appliance-vmc-card` |
| [Lüftung mit Wärmerückgewinnung](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/heat-recovery.md) | `custom:appliance-heat-recovery-card` |
| [Raumklima (Temperatur, Luftfeuchtigkeit, Verlauf, 12 Stile)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/room-climate.md) | `custom:appliance-room-climate-card` |
| [Luftentfeuchter](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/dehumidifier.md) | `custom:appliance-dehumidifier-card` |
| [Luftreiniger](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/air-purifier.md) | `custom:appliance-air-purifier-card` |
| [Airbowl Luftreiniger](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/airbowl.md) | `custom:appliance-airbowl-card` |

### Energie, Pool, Spa und Aquarium

| Karte | Typ |
|---|---|
| [Solarmodule](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/solar.md) | `custom:appliance-solar-card` |
| [Solarhaus (Energiefluss)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/solar-house.md) | `custom:appliance-solar-house-card` |
| [Heimspeicher](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/battery.md) | `custom:appliance-battery-card` |
| [Deye SE-G5.1 Pro-B Batterie (stapelbare Module)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/deye-pro-b-battery.md) | `custom:appliance-deye-pro-b-battery-card` |
| [Anker Solix Solarbatterie (Solarbank 2 / 3 / 4 + Power Dock)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/solarbank.md) | `custom:appliance-solarbank-card` |
| [E-Auto-Ladestation (Wallbox + Auto)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/ev-charger.md) | `custom:appliance-ev-charger-card` |
| [Tesla (Elektroauto)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/tesla.md) | `custom:appliance-tesla-card` |
| [Fahrzeug (Elektro, Hybrid oder Verbrenner; Volvo)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/vehicle.md) | `custom:appliance-vehicle-card` |
| [Linky-Stromzähler](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/linky.md) | `custom:appliance-linky-card` |
| [Wasserzähler](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/water-meter.md) | `custom:appliance-water-meter-card` |
| [Wärmezähler (Fernwärme)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/heat-meter.md) | `custom:appliance-heat-meter-card` |
| [Gaszähler](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/gas-meter.md) | `custom:appliance-gas-meter-card` |
| [Gasflasche (Flüssiggas / Propan)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/gas-cylinder.md) | `custom:appliance-gas-cylinder-card` |
| [Grillthermometer (Fleischsonde)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/bbq-thermometer.md) | `custom:appliance-bbq-thermometer-card` |
| [Stromzähler (allgemein)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/electric-meter.md) | `custom:appliance-electric-meter-card` |
| [Heizkörperthermostat (TRV)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/trv.md) | `custom:appliance-trv-card` |
| [Poolpumpe](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/pool-pump.md) | `custom:appliance-pool-pump-card` |
| [Dosierpumpe (pH+ / pH-)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/dosing-pump.md) | `custom:appliance-dosing-pump-card` |
| [Poolroboter](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/pool-robot.md) | `custom:appliance-pool-robot-card` |
| [Wasserpumpe (Garten, Brunnen, Regenwasser)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/pumps.md) | `custom:appliance-water-pump-card` |
| [Industriepumpe](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/pumps.md) | `custom:appliance-industrial-pump-card` |
| [Schmutzwasser-/Tauchpumpe](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/pumps.md) | `custom:appliance-sump-pump-card` |
| [Whirlpool (Jacuzzi)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/jacuzzi.md) | `custom:appliance-jacuzzi-card` |
| [Aquarium](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/aquarium.md) | `custom:appliance-aquarium-card` |

### Tore, Garage und Sauna

| Karte | Typ |
|---|---|
| [Schranke](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/access.md) | `custom:appliance-barrier-card` |
| [Schiebetor](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/access.md) | `custom:appliance-sliding-gate-card` |
| [Drehtor](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/access.md) | `custom:appliance-swing-gate-card` |
| [Garagentor](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/access.md) | `custom:appliance-garage-door-card` |
| [Briefkasten (Post und Pakete)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/mailbox.md) | `custom:appliance-mailbox-card` |
| [Rauchmelder (Rauch, CO, 2 Modelle)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/smoke-detector.md) | `custom:appliance-smoke-detector-card` |
| [Smartes Türschloss (Nuki, 2 Modelle)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/smart-lock.md) | `custom:appliance-smart-lock-card` |
| [Türzugang (Tür mit Leser und Hub, UniFi Access)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/door-access.md) | `custom:appliance-door-access-card` |
| [Hue Play HDMI Sync Box](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/hue-sync-box.md) | `custom:appliance-hue-sync-box-card` |
| [Türsensor](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/door-sensor.md) | `custom:appliance-door-sensor-card` |
| [Bewegungsmelder](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/motion-sensor.md) | `custom:appliance-motion-sensor-card` |
| [Luftqualität](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/air-quality.md) | `custom:appliance-air-quality-card` |
| [CO₂-Monitor](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/co2-monitor.md) | `custom:appliance-co2-monitor-card` |
| [Barometer](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/barometer.md) | `custom:appliance-barometer-card` |
| [Windsensor (Windrose, Schalenanemometer oder Ultraschallstation)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/anemometer.md) | `custom:appliance-anemometer-card` |
| [Wetterstation (Stil Davis Vantage Pro2)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/weather-station.md) | `custom:appliance-weather-station-card` |
| [Animiertes Wetter](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/weather.md) | `custom:appliance-weather-card` |
| [Energiemonitor (Stil Ecojoko)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/energy-monitor.md) | `custom:appliance-energy-monitor-card` |
| [Küchentimer](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/kitchen-timer.md) | `custom:appliance-kitchen-timer-card` |
| [Backofen und Kochfeld (ein Sensor)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/oven-hob.md) | `custom:appliance-oven-hob-card` |
| [Wassermelder](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/leak-detector.md) | `custom:appliance-leak-detector-card` |
| [Sirene und Türgong](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/siren.md) | `custom:appliance-siren-card` |
| [Alarmtastatur, Handsender, Zentrale und Relais](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/alarm-device.md) | `custom:appliance-alarm-device-card` |
| [Regenmesser (Intensität, Summen)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/rain-gauge.md) | `custom:appliance-rain-gauge-card` |
| [Pflanzenmonitor (Mi Flora: Feuchte, Licht, Nährstoffe)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/plant-monitor.md) | `custom:appliance-plant-monitor-card` |
| [Luftbefeuchter (Smartmi-Foto oder Zeichnung)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/humidifier.md) | `custom:appliance-humidifier-card` |
| [Aufblasbarer Whirlpool (Lay-Z-Spa)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/inflatable-spa.md) | `custom:appliance-inflatable-spa-card` |
| [Sauna](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/sauna.md) | `custom:appliance-sauna-card` |

### Beleuchtung

| Karte | Typ |
|---|---|
| [Glühbirne](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-light-bulb-card` |
| [Farbige Glühbirne](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-color-bulb-card` |
| [Filament-Glühbirne](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-filament-bulb-card` |
| [Pendelleuchte](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-pendant-light-card` |
| [Pendelleuchten-Gruppe](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-pendant-cluster-card` |
| [Schreibtischlampe](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-desk-lamp-card` |
| [Stehlampe](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-floor-lamp-card` |
| [Kronleuchter](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-chandelier-card` |
| [Gartenstrahler](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-garden-spotlight-card` |
| [Poolscheinwerfer](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-pool-spot-card` |
| [Einbaustrahler](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-ceiling-spot-card` |
| [Deckenleuchte Kugel](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-ceiling-globe-card` |
| [Weihnachtsbaum](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/lights.md) | `custom:appliance-christmas-tree-card` |
| [LED-Lichterkette](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/plugs-piano-garland.md) | `custom:appliance-garland-card` |
| [Sternen- / Galaxieprojektor (Govee H6095 und andere)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/star-projector.md) | `custom:appliance-star-projector-card` |
| [Duftdiffusor (Rituals Perfume Genie und andere)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/perfume-diffuser.md) | `custom:appliance-perfume-diffuser-card` |
| [Küchenabfall-Zerkleinerer (Dreame SF25 und andere)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/food-recycler.md) | `custom:appliance-food-recycler-card` |

### Rollläden und Jalousien

| Karte | Typ |
|---|---|
| [Rollladen](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/shutters.md) | `custom:appliance-roller-shutter-card` |
| [Schiebevorhänge](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/sliding-curtain.md) | `custom:appliance-sliding-curtain-card` |
| [Jalousie](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/shutters.md) | `custom:appliance-venetian-blind-card` |
| [Fensterläden](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/shutters.md) | `custom:appliance-swing-shutter-card` |
| [Bioklimatische Pergola](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/shutters.md) | `custom:appliance-pergola-card` |
| [Dachfenster (Velux)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/shutters.md) | `custom:appliance-roof-window-card` |
| [Fenster (motorisiert, zwei Flügel)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/shutters.md) | `custom:appliance-window-card` |
| [Markise](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/shutters.md) | `custom:appliance-awning-card` |
| [Freistehende Doppelmarkise](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/shutters.md) | `custom:appliance-double-awning-card` |

### Unterhaltung und IT

| Karte | Typ |
|---|---|
| [Flachbildfernseher](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/tv-range-hood.md) | `custom:appliance-tv-card` |
| [Leinwand](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/projector-screen.md) | `custom:appliance-projector-screen-card` |
| [Beamer-Lift](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/projector-lift.md) | `custom:appliance-projector-lift-card` |
| [Heimkino-PC (Kodi…)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/htpc.md) | `custom:appliance-htpc-card` |
| [Heimkino-Verstärker (AV-Receiver)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/beer-tap-av-receiver.md) | `custom:appliance-av-receiver-card` |
| [Soundbar + subwoofer (Bose)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/soundbar.md) | `custom:appliance-soundbar-card` |
| [Smart Speaker (Echo, Nest, Sonos, Devialet, HomePod)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/smart-speaker.md) | `custom:appliance-smart-speaker-card` |
| [PlayStation 5 / PlayStation 4](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/ps5.md) | `custom:appliance-ps5-card` |
| [Xbox One / Xbox Series X / Series S](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/xbox-one.md) | `custom:appliance-xbox-one-card` |
| [Nintendo Switch 2 / Switch / Switch OLED](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/switch2.md) | `custom:appliance-switch2-card` |
| [Crosstrainer](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/fitness.md) | `custom:appliance-elliptical-card` |
| [Heimtrainer](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/fitness.md) | `custom:appliance-exercise-bike-card` |
| [Rudergerät](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/fitness.md) | `custom:appliance-rowing-machine-card` |
| [Laufband](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/fitness.md) | `custom:appliance-treadmill-card` |
| [Thermomix (TM6 / TM7)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/thermomix.md) | `custom:appliance-thermomix-card` |
| [Serverschrank (Homelab)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/towel-rack-pc-laptop.md) | `custom:appliance-server-rack-card` |
| [USV (NUT)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/ups.md) | `custom:appliance-ups-card` |
| [Mini-PC (Foto BMAX B9 Max)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/mini-pc.md) | `custom:appliance-mini-pc-card` |
| [NAS (Foto Synology DS423+)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/nas.md) | `custom:appliance-nas-card` |
| [TV-Box (Freebox Player Pop, Freebox Player Devialet, Xiaomi TV Box S, NVIDIA Shield, UniFi Viewport)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/tv-box.md) | `custom:appliance-tv-box-card` |
| [Internet-Box (Freebox Pop, SFR Box, BT Whole Home)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/internet-box.md) | `custom:appliance-internet-box-card` |
| [Starlink-Antenne (Standard, Mini, Actuated, Gen1)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/starlink.md) | `custom:appliance-starlink-card` |
| [Smart-Home-Gateway (Somfy TaHoma / TaHoma switch, Philips Hue Bridge, Legrand Control with Netatmo, Bubendorff iDiamant, Aeotec Z-Stick 7)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/gateway.md) | `custom:appliance-gateway-card` |
| [Mobiles Klimagerät](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/portable-ac.md) | `custom:appliance-portable-ac-card` |
| [Futterautomat (Aqara C1, PETKIT Solo)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/pet-feeder.md) | `custom:appliance-pet-feeder-card` |
| [Hühnerstall](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/chicken-coop.md) | `custom:appliance-chicken-coop-card` |
| [Automatische Katzentoilette (PETKIT Pura Max)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/litter-box.md) | `custom:appliance-litter-box-card` |
| [Mülltonne (Abfuhrtage)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/poubelle.md) | `custom:appliance-poubelle-card` |
| [Desktop-PC](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/towel-rack-pc-laptop.md) | `custom:appliance-desktop-pc-card` |
| [Monitore (1 bis 3)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/towel-rack-pc-laptop.md) | `custom:appliance-monitor-card` |
| [Laptop](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/towel-rack-pc-laptop.md) | `custom:appliance-laptop-card` |
| [Steckdosenleiste](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/plugs-piano-garland.md) | `custom:appliance-power-strip-card` |
| [Smarte Steckdose](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/plugs-piano-garland.md) | `custom:appliance-smart-plug-card` |
| [Einfacher Schalter (Lichtschalter-Stil)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/simple-switch.md) | `custom:appliance-simple-switch-card` |
| [Drucker / Scanner](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/printer.md) | `custom:appliance-printer-card` |
| [Handy-Ladegerät](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/plugs-piano-garland.md) | `custom:appliance-phone-charger-card` |
| [Digitalpiano](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/plugs-piano-garland.md) | `custom:appliance-piano-card` |
| [3D-Drucker](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/printer-3d.md) | `custom:appliance-printer-3d-card` |
| [Lasergravierer (xTool M2 und andere)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/laser-engraver.md) | `custom:appliance-laser-engraver-card` |

### Roboter, Ventilatoren und mehr

| Karte | Typ |
|---|---|
| [Saugroboter](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/robots.md) | `custom:appliance-robot-vacuum-solo-card` |
| [Nass-/Trockensauger](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/wet-vacuum.md) | `custom:appliance-wet-vacuum-card` |
| [Mähroboter](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/robots.md) | `custom:appliance-robot-mower-solo-card` |
| [Ventilator](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/fan.md) | `custom:appliance-fan-card` |
| [Deckenventilator](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/ceiling-fan.md) | `custom:appliance-ceiling-fan-card` |
| [Akku-Ladegerät für Werkzeug](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/tool-charger.md) | `custom:appliance-tool-charger-card` |
| [Smarte Waage (Foto Withings)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/scale.md) | `custom:appliance-scale-card` |
| [Elektrische Zahnbürste (Oral-B)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/toothbrush.md) | `custom:appliance-toothbrush-card` |
| [Blutdruckmessgerät (Foto oder Zeichnung)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/blood-pressure.md) | `custom:appliance-blood-pressure-card` |
| [Katzenklappe (Chip, Tiere drinnen / draußen)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/cat-flap.md) | `custom:appliance-cat-flap-card` |
| [Trinkbrunnen für Haustiere](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/pet-fountain.md) | `custom:appliance-pet-fountain-card` |
| [Allgemeines Gerät (eigenes Bild)](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/generic.md) | `custom:appliance-generic-card` |

## 🤝 Passt gut zu

**[Appliance AutoNotify](https://appliance-autonotify.rhizomatics.org.uk)**: erkennt die Programme deiner Geräte und sendet Benachrichtigungen aufs Handy, ohne Automation und ohne YAML. Die Karten für Waschmaschine, Trockner, Waschtrockner und Geschirrspüler finden seine Entitäten von selbst ([Details](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/washer-dryer-dishwasher.md#cycle-detection-stops-the-flicker)), und es kann ein Dashboard mit diesen Karten erstellen.

## Dokumentation

- [Konfiguration](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/configuration.md): allgemeine Optionen, Berechnung des Status, Modi, Theming, Sicherung des Ein/Aus-Schalters (Englisch).
- [Zykluserkennung für Waschmaschinen, Trockner und Geschirrspüler](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/washer-dryer-dishwasher.md): die empfohlene Automatisierung mit einer smarten Steckdose (Englisch).
- [Entwicklung und Übersetzungen](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/development.md): Build, Hinzufügen einer Karte oder einer Sprache (Englisch).
- [Descriptions en français](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards-fr.md)

## Mitwirken

Den vollständigen Leitfaden findest du in [CONTRIBUTING.md](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/CONTRIBUTING.md). Fehlerberichte und Kartenwünsche sind in den [Issues](https://github.com/skyrotter/ha-appliance-electromenager-cards/issues) willkommen. `dist/` wird generiert: Bearbeite `src/`, führe `node build.js` aus und committe beides (siehe [Entwicklung](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/development.md)).

## Lizenz

[MIT](https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/LICENSE)
