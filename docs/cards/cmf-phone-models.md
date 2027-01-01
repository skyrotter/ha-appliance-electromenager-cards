# CMF by Nothing phone fronts

The Phone charger card also offers original straight-on vector representations of CMF by Nothing smartphones. Pick the physical phone and marketed finish in the model selector. The small diagram represents the reported Companion battery state and level, not the phone's actual display content or whether it is attached to a charger. Body and active-screen proportions come from the manufacturer's specifications. The narrow colour edge approximates the exposed physical casing/rail, not a full rear-cover illustration.

![CMF Phone Companion battery states](../cmf-phone-native.gif)

```yaml
type: custom:appliance-phone-charger-card
model: cmf_phone_2_pro_orange
entity: sensor.cmf_battery_state
battery_level: sensor.cmf_battery_level
```

| UK marketed handset | Factory finishes | Body (W × H) and display | Evidence |
| --- | --- | --- | --- |
| CMF Phone 1 | Black, Light Green, Orange | 77 × 164 mm; 6.67 in, 1080 × 2400 | [OEM specification and colours](https://checkout-eu.nothing.tech/pages/cmf-phone-1), [OEM front image](https://checkout-eu.nothing.tech/cdn/shop/files/cmf-display-ksp1_1d27b795-152d-42f2-a04e-a3a563f09772.jpg?v=1745057301&width=600), [UK support listing](https://nothing.tech/pages/support-product-help) |
| CMF Phone 2 Pro | Black, Light Green, Orange, White | 78 × 164 mm; 6.77 in, 1080 × 2392 | [OEM specification](https://checkout-eu.nothing.tech/pages/cmf-phone-2-pro), [manufacturer launch with all four colours and UK pricing](https://nothing.community/d/31617), [OEM front detail](https://checkout-eu.nothing.tech/cdn/shop/files/Display_-_Desktop_e9e3838e-8c90-4134-82c9-63f6f63a62ff_700x.jpg?v=1745662669), [UK product guide photo](https://checkout.nothing.tech/cdn/shop/files/Support_Guide_-_Bulbasaur.jpg?v=1745899666) |

The Phone 1 Blue factory handset is not included as a UK-market finish: it was an India-only sale variant at launch, while [the UK separately sold the blue replacement case](https://checkout.nothing.tech/products/cmf-phone-1-case?variant=42587065516171). The card depicts a bare handset and does not infer a fitted case, stand, lens, lanyard or accessory. No additional CMF handset was confirmed in the manufacturer's UK product guide. These are marketed models, not a claim of current retail stock.

## Live Home Assistant mapping

Use the same phone's [Android Companion app](https://companion.home-assistant.io/docs/core/sensors/#battery-sensors) `battery_state` and `battery_level` sensors. The existing native phone discovery and explicit manual mapping operate unchanged. A real `charging` state animates a small charge symbol, `full` stops it, and `discharging` / `not_charging` retain a static percentage. Invalid or missing values remain unknown; a valid percentage can remain visible independently of an unknown state. Percentage is constrained to 0–100 and no fill is invented. Reduced motion disables the pulse. No power, physical screen/lock, physical charge dock, wireless charging, presence, camera/Essential Space or accessory controls are added.

Artwork is manually selected, not inferred from a live hardware image. No physical device pairing was performed; actual browser tests use representative Companion entity fixtures.
