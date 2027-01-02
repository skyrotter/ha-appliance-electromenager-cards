# Samsung Galaxy Z foldable fronts

This extension of the [Samsung Galaxy Companion battery cards](galaxy-models.md) adds **14 UK marketed foldables, 65 finish choices, and two manual fronts per finish (130 choices)**. Pick the cover front or unfolded front as part of the model; the two images are not an animation of a physical hinge and Home Assistant does not report fold posture through the standard battery sensors. The dimensions and cover-screen/camera profiles follow Samsung launch specifications and product photos. Frame colours, reflections and bezel geometry are original vector approximations. Rear-only material distinctions are not fabricated. The small Flip3/4 display sits next to its cameras; a separately framed dashboard battery overlay occupies the coloured region so the gauge remains legible. These overlays are not the handset's actual display.

![Rendered Fold and Flip Companion battery states](../galaxy-z-foldables.gif)

## Home Assistant mapping

Same [Android Companion app battery sensors](https://companion.home-assistant.io/docs/core/sensors/#battery-sensors) and existing device picker as the Galaxy phone/tablet range. Select the exact model, finish and cover/unfolded view. Use the actual battery state sensor and battery level sensor; explicit mappings override discovery.

```yaml
type: custom:appliance-phone-charger-card
name: Galaxy Z Fold8
model: galaxy_z_fold8_lavender_unfolded
entity: sensor.galaxy_z_fold8_battery_state
battery_level: sensor.galaxy_z_fold8_battery_level
```

Charging animates a gentle symbolic charge pulse only; full/standby/unavailable remain still. Unknown level is shown as unknown, including where charging is known. No automatic folding, lock, presence, docking, charger type, display state or remote commands. Reduced-motion/animations:false retains the correct static cue and reported level. These are browser-tested with simulated Companion sensor entities, not a claim of physical testing.

## UK model and finish ledger

Dimensions are width × height in mm, excluding hinge thickness; model series code identifies the UK family, not individual storage/operator SKUs. Every colour listed is a standard or Samsung online-exclusive UK marketed finish, not necessarily currently stocked. The keys use `galaxy_<model>_<finish>_cover` / `_unfolded`, replacing spaces with underscores.

| Model / series code | Cover / unfolded dimensions | Finish choices | Samsung source |
| --- | --- | --- | --- |
| Z Fold3 5G / SM-F926B | 67.1 × 158.2 / 128.1 × 158.2 | Phantom Black; Phantom Green; Phantom Silver | [UK OEM](https://news.samsung.com/uk/the-next-chapter-in-mobile-innovation-unfold-your-world-with-samsung-galaxy-z-fold3-and-z-flip3) |
| Z Flip3 5G / SM-F711B | 72.2 × 86.4 / 72.2 × 166 | Cream; Lavender; Green; Phantom Black; Grey; White; Light Pink | [UK OEM](https://news.samsung.com/uk/the-next-chapter-in-mobile-innovation-unfold-your-world-with-samsung-galaxy-z-fold3-and-z-flip3) |
| Z Fold4 / SM-F936B | 67.1 × 155.1 / 130.1 × 155.1 | Greygreen; Phantom Black; Beige; Burgundy | [UK OEM](https://news.samsung.com/uk/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones) |
| Z Flip4 / SM-F721B | 71.9 × 84.9 / 71.9 × 165.2 | Bora Purple; Graphite; Pink Gold; Blue | [UK OEM](https://news.samsung.com/uk/introducing-samsung-galaxy-z-flip4-and-galaxy-z-fold4-the-most-versatile-devices-changing-the-way-we-interact-with-smartphones) |
| Z Fold5 / SM-F946B | 67.1 × 154.9 / 129.9 × 154.9 | Icy Blue; Phantom Black; Cream; Grey; Blue | [UK OEM](https://news.samsung.com/uk/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise) |
| Z Flip5 / SM-F731B | 71.9 × 85.1 / 71.9 × 165.1 | Mint; Graphite; Cream; Lavender; Grey; Blue; Green; Yellow | [UK OEM](https://news.samsung.com/uk/samsung-galaxy-z-flip5-and-galaxy-z-fold5-delivering-flexibility-and-versatility-without-compromise) |
| Z Fold6 / SM-F956B | 68.1 × 153.5 / 132.6 × 153.5 | Silver Shadow; Pink; Navy; Crafted Black; White | [UK OEM](https://news.samsung.com/uk/samsung-galaxy-z-fold6-and-z-flip6-elevate-galaxy-ai-to-new-heights) |
| Z Flip6 / SM-F741B | 71.9 × 85.1 / 71.9 × 165.1 | Silver Shadow; Yellow; Blue; Mint; Crafted Black; White; Peach | [UK OEM](https://news.samsung.com/uk/samsung-galaxy-z-fold6-and-z-flip6-elevate-galaxy-ai-to-new-heights) |
| Z Fold7 / SM-F966B | 72.8 × 158.4 / 143.2 × 158.4 | Blue Shadow; Silver Shadow; Jetblack; Mint | [UK OEM](https://news.samsung.com/uk/samsung-galaxy-z-fold7-raising-the-bar-for-smartphones) |
| Z Flip7 / SM-F766B | 75.2 × 85.5 / 75.2 × 166.7 | Blue Shadow; Jetblack; Coralred; Mint | [UK OEM](https://news.samsung.com/uk/samsung-galaxy-z-flip7-a-pocket-sized-ai-powerhouse-with-a-new-edge-to-edge-flexwindow) |
| Z Flip7 FE / SM-F761B | 71.9 × 85.1 / 71.9 × 165.1 | Black; White | [UK OEM](https://www.samsung.com/uk/support/mobile-devices/galaxy-z-flip7-vs-galaxy-z-flip7-fe-comparison/) |
| Z Fold8 / SM-F971B | 81.9 × 123.9 / 161.4 × 123.9 | Graphite; Cream; Lavender; Pistachio | [UK OEM](https://news.samsung.com/uk/samsung-galaxy-z-fold8-ultra-fold8-and-flip8-foldables-perfected-for-every-way-of-living) |
| Z Fold8 Ultra / SM-F976B | 72.8 × 158.4 / 143.2 × 158.4 | Graphite; Cream; Violet Shadow; Green Shadow | [UK OEM](https://news.samsung.com/uk/samsung-galaxy-z-fold8-ultra-fold8-and-flip8-foldables-perfected-for-every-way-of-living) |
| Z Flip8 / SM-F776B | 75.4 × 85.7 / 75.4 × 166.9 | Graphite; Cream; Pink; Mint | [UK OEM](https://news.samsung.com/uk/samsung-galaxy-z-fold8-ultra-fold8-and-flip8-foldables-perfected-for-every-way-of-living) |


For the Fold3/Flip3 dimensions see the [global OEM specification table](https://news.samsung.com/global/the-next-chapter-in-mobile-innovation-unfold-your-world-with-galaxy-z-fold3-5g-and-galaxy-z-flip3-5g). Fold5 uses the launch table's 129.9 mm open width. The Fold8/Ultra/Flip8 model series are separately evidenced on Samsung UK product pages: [Fold8](https://www.samsung.com/uk/business/smartphones/galaxy-z/galaxy-z-fold8-lavender-256gb-sm-f971blvbeub/), [Fold8 Ultra](https://www.samsung.com/uk/business/smartphones/galaxy-z/galaxy-z-fold8-ultra-violet-shadow-256gb-sm-f976bzvbeub/), [Flip8](https://www.samsung.com/uk/business/smartphones/galaxy-z/galaxy-z-flip8-pink-256gb-sm-f776bligeub/buy/).

### Deliberately held
Historic original Fold/Flip, Flip 5G, Fold2, configurable Bespoke multi-panel permutations, limited-edition collaborations and non-UK regional products (including TriFold and Fold Special Edition) are not claimed. Their exact UK marketed configuration or front geometry is outside this verified recent range. Storage/network SKUs with the same housing are not duplicate artwork.
