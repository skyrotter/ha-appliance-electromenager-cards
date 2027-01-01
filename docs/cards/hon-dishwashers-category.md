# Haier / Candy / Hoover hOn dishwashers (six exact choices)

This category combines the original Haier renderer and Candy/Hoover extension exactly once. All model electronics and physical housings below are independently identified by exact manufacturer product code. The support list is [the pinned community hOn owner-reported compatibility table](https://github.com/poweredbycoffee/hon/blob/bbbe0b6919b5262e3ea2a8dc551926fb09310533/README.md). Each linked OEM sheet was downloaded from the manufacturer's document generator and visually reviewed; no OEM photos bundled. Use exact model selection and manual actual entity mapping, not unsupported remote-start controls. Actual browser checks use simulated Home Assistant entity reports, never physical devices.


| Card / key | Exact manufacturer sheet | Physical true front / genuine finish |
|---|---|---|
| DW `hoover_hdpn_4s603pw_e` | [32002179 HDPN 4S603PW/E](https://docgenerator.candy.it/docgenerator/productdetails?lan=EN&mkt=it&sku=32002179) | White 600×850 mm freestanding, central circular control, wide recessed grab, circular badge below it. |
| DW `hoover_hfb_5b2d3fw` | [32002182 HFB 5B2D3FW](https://docgenerator.candy.it/docgenerator/productdetails?lan=EN&mkt=it&sku=32002182) | White 598×850 mm, central ring controls and shallow handle, plain door without central badge. |
| DW `hoover_hfb_6b2s3fx` | [32002174 HFB 6B2S3FX](https://docgenerator.candy.it/docgenerator/productdetails?lan=EN&mkt=it&sku=32002174) | Stainless steel 598×850 mm, darker touch-ring panel and black recessed handle. |
| DW `candy_cf_3c7l0x` | [32002505 CF 3C7L0X](https://docgenerator.candy.it/docgenerator/productdetails?lan=EN&mkt=it&sku=32002505) | Stainless steel 597×850 mm, elongated black display, wide black recessed grab. |
| `haier_xib_3b2sfs_80` | [Exact OEM authored XIB 3B2SFS-80 32901553 datasheet p1](https://domestica.com.cy/wp-content/uploads/X1B6B2D3FB-1.pdf#page=1) | Full integrated 60cm, hidden metallic controls, matching customer cabinet. |
| `haier_xib_6b2d3fb` | [Exact Haier manufacturer sheet cited p2](https://api.cenoteka.rs/uploads/2023/03/informacije-o-proizvodu-haier-ugradna-masina-za-pranje-sudova-xib-6b2d3fb-640f9f97abc58.pdf#page=2), [manufacturer French product sheet exact 32901498](https://boulanger.scene7.com/is/content/Boulanger/8059019025285_f_0), [OEM Spain catalogue p88](https://www.abcgrup.com/catalogos_marcas/Haier_catalogo.pdf#page=88) | Full integrated 60cm, hidden black controls, customer cabinet. Closed external appearance legitimately follows cabinet, not OEM fascia color; no fake visible display. |

Map actual `machMode` sensor, reported phase sensor and optional door-class contact, salt and rinse-aid problem-class reports and remaining minutes. An integrated customer cabinet is not a marketed appliance finish. No inferred physical spray, floor projection, remote start or heat.

![Haier actual state capture](../roadmap-haier-03-dishwasher.gif)
![Candy/Hoover actual state capture](../roadmap-candy-hoover-02-dishwasher.gif)
