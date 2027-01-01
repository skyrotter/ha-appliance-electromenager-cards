# Tesla Powerwall 2 and 3

The official [Tesla Powerwall 2 UK datasheet](https://www.tesla.com/sites/default/files/pdfs/powerwall/Powerwall%202_AC_Datasheet_en_GB.pdf#page=1) and [Powerwall 3 UK datasheet, pages 1 and 3](https://energylibrary.tesla.com/docs/Public/EnergyStorage/Powerwall/3/Datasheet/en-uk/Powerwall-3-Datasheet-EN.pdf#page=3) show the actual frontal geometry and finish. Independent native SVG portraits retain the white rectangular front, Powerwall 2 wordmark and Powerwall 3 taller/narrower white glass front with centered T mark. The icon is static and does not imply a physical LED is lit. No added cabling, LCD or connector indicators.

| Model | Documented H × W × D | Supported data scope |
|---|---|---|
| `tesla_powerwall_2` | 1150 × 755 × 155 mm, white | Site aggregate or explicitly mapped individual battery |
| `tesla_powerwall_3` | 1105 × 609 × 193 mm, white glass | Site aggregate only |

The [official Home Assistant local Tesla Powerwall integration](https://www.home-assistant.io/integrations/powerwall/) documents site aggregate Battery Now (negative when charging), Charge (%) and Powerwall 2 per-battery Capacity, Remaining energy and Battery Power (negative when charging). Powerwall 3 specifically lacks individual battery data and several Gateway features. The new card draws **one representative enclosure** regardless of configured count and always displays data scope. Site totals do not describe each separate battery. It will not infer which battery is charging, which source supplies it or whether grid backup is operating. It cannot initiate off-grid or other energy actions.

For a site aggregate (both models), explicitly choose the HA Battery Now and Charge sensors:

```yaml
type: custom:appliance-battery-card
model: tesla_powerwall_3
powerwall_scope: site
entity_soc: sensor.example_powerwall_charge
entity_power: sensor.example_powerwall_battery_now
```

For an individual Powerwall 2, set `powerwall_scope: unit`, manually choose its Battery Power entity and, if available, a percentage template derived from that battery's actual remaining/capacity pair. A missing or non-percentage SOC is left unknown rather than guessing from the site's SOC. A Powerwall 3 configured as unit remains labelled site. Manual entity mapping is required to avoid parent/child or multiple-sensor guessing. The native signed sensor convention is negative charge, positive discharge by default (explicit `invert_power: false` reverses this; for two explicitly mapped directional power entities, both nonnegative readings are required and existing `invert_power: true` reverses charge-minus-discharge). W/kW/MW and decimal values are validated, zero is idle, missing or malformed power is unavailable. Invalid percentages remain unknown. The external symbolic arrows and percentage meter respond to reported values only, and stop in idle, unknown and reduced-motion states. No battery-level lamp, cable or physical flow is fabricated. Estimated remaining time and implicit energy/capacity fill are disabled. Optional manually mapped energy is shown only when supported and explicitly enabled.

**Excluded:** Backup Gateway 2 and Gateway 3 independent enclosure/status portraits are held because this integration exposes gateway-associated site telemetry, not verified independent hardware state or controls. Powerwall 3 Expansion, Powerwall+ and other models are held pending exact independently attributable HA telemetry. The two selected model fronts are a bounded verified battery scope, not the entire Tesla Energy catalogue.

No live HA or physical device validation.

## Actual distribution previews

[Normal dashboard](../roadmap-tesla-powerwall-normal.gif) · [Compact split dashboard](../roadmap-tesla-powerwall-compact.gif)

These capture the built cards with simulated signed HA sensor readings and the explicit site/individual scope. Both models were checked in normal, compact and reduced-motion styles; read-only states, errors, unavailable and actual zero are distinguished. No actual connected hardware was modified.
