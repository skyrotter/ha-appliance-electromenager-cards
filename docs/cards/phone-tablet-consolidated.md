# Exact phone and tablet fronts

One existing `custom:appliance-phone-charger-card` picker now includes **918 unique model/finish/manual-view options** and keeps the three legacy generic choices (iPhone stand, iPad stand and Apple Watch). These are bounded, previously verified manufacturer ranges, not claimed complete global catalogues.

**New OPPO tablets** · [Pad Neo, Pad 3 Pro, Pad SE and Pad 5](oppo-pads.md) add six exact variants for a total of 921 entries including legacy options. [320 px examples](../oppo-pads-320.png) · [160 px reduced motion](../oppo-pads-160.png)

![Six OPPO tablets with synthetic Android Companion reports](../oppo-pads.gif)

**Also available** · [Galaxy Tab S9 FE and FE+](galaxy-tab-s9-fe.md) in Grey, Silver and Mint. These six choices cover Wi-Fi 128 GB. [320 px examples](../galaxy-tab-s9-fe-320.png) · [160 px reduced motion](../galaxy-tab-s9-fe-160.png)

![Six Tab S9 FE cards with synthetic Android Companion reports](../galaxy-tab-s9-fe.gif)

**Also available** · [Galaxy Tab S9, S9+ and S9 Ultra](galaxy-tab-s9.md) in Graphite and Beige. These six choices cover Wi-Fi 256 GB. [320 px examples](../galaxy-tab-s9-320.png) · [160 px reduced motion](../galaxy-tab-s9-160.png)

![Six Tab S9 cards with synthetic Android Companion battery reports](../galaxy-tab-s9.gif)

![Actual combined card runtime with simulated Companion battery sensors](../phone-tablet-consolidated.gif)

| Range | Verified selector choices | Detailed model and finish guide |
|---|---:|---|
| Apple iPhone | 98 | [iPhone 13–17](iphone-models.md) |
| Apple iPad | 70 | [iPad](ipad-models.md) |
| Google Pixel | 75 | [Pixel 6–10](google-pixel-models.md) |
| Nothing | 31 | [Nothing phones](nothing-phone-models.md) |
| CMF | 7 | [CMF phones](cmf-phone-models.md) |
| OnePlus | 39 | [OnePlus phones](oneplus-phone-models.md) |
| Samsung Galaxy S, Tab, A, XCover and Z | 347 | [S/Tab](galaxy-models.md), [Tab S9 series](galaxy-tab-s9.md), [Tab S9 FE and FE+](galaxy-tab-s9-fe.md), [Tab A9 and A9+](galaxy-tab-a9.md), [A/XCover](galaxy-a-xcover-models.md), [Z Fold/Flip](galaxy-foldables.md) |
| HONOR | 135 | [HONOR phones](honor-phone-models.md) |
| OPPO | 67 | [OPPO phones](oppo-models.md), [OPPO tablets](oppo-pads.md) |
| Sony Xperia | 49 | [Xperia phones](sony-xperia-models.md) |
| **Total** | **918** | 3 additional legacy picker choices remain |

HONOR previously listed 137 raw records but two repeated identifiers had identical geometry/finish/view data (50 Lite Deep Sea Blue and Midnight Black). Both distinct choices remain; the corrected unique count is 135.

```yaml
type: custom:appliance-phone-charger-card
model: galaxy_s26_ultra_cobalt_violet
entity: sensor.s26_battery_state
battery_level: sensor.s26_battery_level
```

Use the [Home Assistant Companion battery sensors](https://companion.home-assistant.io/docs/core/sensors/#battery-sensors) reported by the same device. One explicitly selected device can resolve unambiguous non-Watch Mobile App sensor entities; manual mappings take precedence. Missing, incompatible, stale or unknown data is not inferred from watts, presence, lock, dock or screen. Folded/unfolded/cover fronts are manually selected art views, not a claim of detected hinge position. Symbolic overlays display only the reported battery state and percentage. A physical handset, smart plug or charger is never controlled by these exact native fronts.

All source-backed individual artwork and model guides are retained. The composite preview contains representative models, charging, full, not charging and unknown states from the actual rendered card with simulated entities. Normal and compact layouts support reduced motion. This does not establish physical testing of each handset; the telemetry contract is supported by the Companion integration and local browser tests.
