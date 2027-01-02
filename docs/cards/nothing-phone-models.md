# Nothing phone front models

The phone-charger card offers exact marketed Nothing model/finish choices. These original orthographic **front-on** diagrams use Nothing model dimensions, front camera positioning, and approximate visible frame finishes. The physical Nothing hardware is not a charging accessory. Nothing's rear Glyph interface, rear camera, lights, a dock, lock, presence and actual display state are not rendered or inferred. Some finishes have essentially the same front silhouette; distinct OEM finish labels are retained and a special-edition rear design does not justify invented front details.

This is an incremental follow-on to the shared Android battery implementation in the [verified Pixel branch](https://github.com/samdrake113/ha-appliance-electromenager-cards/commit/fa2175a542f8667cf2628d8fc8d070d9618f1faf), based on [iPhone PR #1207](https://github.com/skyrotter/ha-appliance-electromenager-cards/pull/1207). Stage/merge the prerequisites first. All existing Pixel/iPhone and generic artwork is unchanged. Samsung, iPad and CMF are separate manufacturer/device batches; this patch does not introduce their model keys.

## Verified UK marketed choices

| Model | Body W × H mm | Front camera | Factory finishes (selector key) | OEM evidence |
|---|---|---|---|---|
| Nothing Phone (1) | 75.8 × 159.2 | left punch-hole | Black (`nothing_phone_1_black`), White (`nothing_phone_1_white`) | [UK specs](https://checkout.nothing.tech/pages/phone-1), [UK finishes](https://checkout.nothing.tech/products/phone-1) |
| Nothing Phone (2) | 76.4 × 162.1 | centre punch-hole | Dark Grey (`nothing_phone_2_dark_grey`), White (`nothing_phone_2_white`) | [Dimensions](https://support.nothing.tech/hc/en-us/articles/16770164555153-What-are-the-dimensions-of-Phone-2), [display](https://support.nothing.tech/hc/en-us/articles/16770133073681-What-is-the-screen-parameter-of-Phone-2), [UK white](https://nothing.tech/products/phone-2), [UK Dark Grey](https://nothing.tech/products/phone-2?Capacity=12%2B256GB&Colour=Dark+Grey) |
| Nothing Phone (2a) | 76.32 × 161.74 | centre punch-hole | Black (`nothing_phone_2a_black`), White (`nothing_phone_2a_white`), Milk (`nothing_phone_2a_milk`), Special Edition (`nothing_phone_2a_special_edition`) | [UK specs](https://checkout.nothing.tech/pages/phone-2a), [OEM launch release](https://www.prnewswire.com/news-releases/nothing-introduces-phone-2a-302079831.html), [UK Special Edition](https://nothing.community/d/10897-introducing-phone-2a-special-edition) |
| Nothing Phone (2a) Plus | 76.32 × 161.74 | centre punch-hole | Black (`nothing_phone_2a_plus_black`), Grey (`nothing_phone_2a_plus_grey`), Community Edition Green (`nothing_phone_2a_plus_community_edition_green`) | [OEM specs](https://checkout-eu.nothing.tech/pages/phone-2a-plus), [dimensions](https://support.nothing.tech/hc/en-us/articles/26184942377489-What-are-the-dimensions-of-Phone-2a-Plus), [UK Community Edition](https://nothing.community/d/19157-introducing-phone-2a-plus-community-edition) |
| Nothing Phone (3) | 75.59 × 160.6 | centre punch-hole | Black (`nothing_phone_3_black`), White (`nothing_phone_3_white`) | [UK specs](https://nothing.tech/products/phone-3) |
| Nothing Phone (3a) | 77.5 × 163.52 | centre punch-hole | Black (`nothing_phone_3a_black`), White (`nothing_phone_3a_white`), Blue (`nothing_phone_3a_blue`), Community Edition 2025 (`nothing_phone_3a_community_edition_2025`) | [OEM specs](https://checkout-eu.nothing.tech/pages/phone-3a), [UK launch](https://nothing.community/d/27793-phone-3a-and-3a-pro-are-here), [UK Community Edition](https://nothing.community/d/49230-phone-3a-community-edition-2025-available-now) |
| Nothing Phone (3a) Pro | 77.5 × 163.52 | centre punch-hole | Black (`nothing_phone_3a_pro_black`), Grey (`nothing_phone_3a_pro_grey`) | [OEM specs](https://checkout-eu.nothing.tech/pages/phone-3a-pro), [UK launch](https://nothing.community/d/27793-phone-3a-and-3a-pro-are-here) |
| Nothing Phone (3a) Lite | 78.08 × 164.1 | centre punch-hole | Black (`nothing_phone_3a_lite_black`), White (`nothing_phone_3a_lite_white`) | [OEM support dimensions](https://support.nothing.tech/hc/en-us/articles/40034822081553-What-are-the-dimensions-of-Nothing-Phone-3a-Lite-and-how-much-does-it-weigh), [OEM display](https://intl.nothing.tech/products/phone-3a-lite), [UK launch](https://nothing.community/d/45822) |
| Nothing Phone (4a) | 77.5 × 163.9 | centre punch-hole | White (`nothing_phone_4a_white`), Black (`nothing_phone_4a_black`), Blue (`nothing_phone_4a_blue`), Pink (`nothing_phone_4a_pink`) | [UK specs](https://nothing.tech/products/phone-4a) |
| Nothing Phone (4a) Pro | 76.6 × 163.6 | centre punch-hole | Silver (`nothing_phone_4a_pro_silver`), Black (`nothing_phone_4a_pro_black`), Pink (`nothing_phone_4a_pro_pink`) | [UK specs](https://nothing.tech/products/phone-4a-pro) |

| Nothing Phone (4b) | 78.2 × 164.4 | centre punch-hole | White (`nothing_phone_4b_white`), Black (`nothing_phone_4b_black`), Blue (UK web exclusive, `nothing_phone_4b_blue`) | [UK specs](https://nothing.tech/products/phone-4b), [UK phone catalogue](https://nothing.tech/collections/phones) |

The UK-marketed Phone (2a) Special Edition has the same front geometry as its base handset; its primary-colour rear design is not fabricated on the display. The Phone (2a) Plus Community Edition was sold in the UK and has a phosphorescent green rear design; only the pale factory-finish rail swatch is represented, without any glow animation. The Phone (3a) Community Edition uses a light rail and a pink Essential key visible in Nothing's launch image, with teal rear excluded. Phone (2a) Blue is held outside this UK set: initial release was India-only, and a separate UK OEM launch was not verified. The THE100 London drop packaging is not a distinct physical front finish. CMF models are intentionally a separate brand tranche. No model-specific physical device has been tested. The (4a), (4a) Pro and (4b) body figures use the rounded values on the current UK product specification pages.

## Actual Android Companion battery telemetry

Select the individual physical device with the official [Home Assistant Companion app battery sensors](https://companion.home-assistant.io/docs/core/sensors/#battery-sensors) enabled, or map its two sensor entities explicitly. Android reported `charging`, `full`, `discharging`, and `not_charging` control the visual state independently of reported battery percentage. Only reported `charging` pulses the bolt. A valid 0–100% sensor is depicted accurately; invalid/missing values remain unknown. A 100% reading while discharging does not become Full. The card is a battery telemetry diagram, not a display/lock/online/Glyph indicator, charger control or smart plug power proxy. No new service action is supplied; reduced motion or disabled animations stops the pulse.

```yaml
type: custom:appliance-phone-charger-card
model: nothing_phone_4a_pro_silver
entity: sensor.my_nothing_phone_battery_state
battery_level: sensor.my_nothing_phone_battery_level
```

![Actual rendered Nothing phone battery animation](../nothing-phone-native.gif)
