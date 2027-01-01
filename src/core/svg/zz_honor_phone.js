/* HONOR UK exact models & finishes: Original front/cover/unfolded diagrams from OEM body dimensions,
 * display ratios, cutouts, rails and static view choices. See docs/cards/honor-phone-models.md.
 * No screen, fold posture, dock, charging source or charger power inferred; Android Companion battery only.
 */
const HONOR_PHONE_MODELS = Object.fromEntries([
  {"key":"honor_200_lite_starry_blue","model":"200 Lite","finish":"Starry Blue","frame":"#c3d6db","w":74.55,"h":161.05,"display":6.7,"aspect":2.2333333333333334,"r":5.4,"cam":"pill","curved":false,"view":"front"},
  {"key":"honor_200_lite_cyan_lake","model":"200 Lite","finish":"Cyan Lake","frame":"#7eafb6","w":74.55,"h":161.05,"display":6.7,"aspect":2.2333333333333334,"r":5.4,"cam":"pill","curved":false,"view":"front"},
  {"key":"honor_200_lite_midnight_black","model":"200 Lite","finish":"Midnight Black","frame":"#2a2c32","w":74.55,"h":161.05,"display":6.7,"aspect":2.2333333333333334,"r":5.4,"cam":"pill","curved":false,"view":"front"},
  {"key":"honor_200_pro_moonlight_white","model":"200 Pro","finish":"Moonlight White","frame":"#dce0e4","w":75.2,"h":163.3,"display":6.78,"aspect":2.2058823529411766,"r":4.1,"cam":"pill","curved":true,"view":"front"},
  {"key":"honor_200_pro_ocean_cyan","model":"200 Pro","finish":"Ocean Cyan","frame":"#c3e2e0","w":75.2,"h":163.3,"display":6.78,"aspect":2.2058823529411766,"r":4.1,"cam":"pill","curved":true,"view":"front"},
  {"key":"honor_200_pro_black","model":"200 Pro","finish":"Black","frame":"#2a2c32","w":75.2,"h":163.3,"display":6.78,"aspect":2.2058823529411766,"r":4.1,"cam":"pill","curved":true,"view":"front"},
  {"key":"honor_200_smart_forest_green","model":"200 Smart","finish":"Forest Green","frame":"#6b8588","w":76.8,"h":166.9,"display":6.8,"aspect":2.2333333333333334,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_200_smart_midnight_black","model":"200 Smart","finish":"Midnight Black","frame":"#2a2c32","w":76.8,"h":166.9,"display":6.8,"aspect":2.2333333333333334,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_200_emerald_green","model":"200","finish":"Emerald Green","frame":"#c3e2e0","w":74.6,"h":161.5,"display":6.7,"aspect":2.22,"r":4.1,"cam":"hole","curved":true,"view":"front"},
  {"key":"honor_200_moonlight_white","model":"200","finish":"Moonlight White","frame":"#dce0e4","w":74.6,"h":161.5,"display":6.7,"aspect":2.22,"r":4.1,"cam":"hole","curved":true,"view":"front"},
  {"key":"honor_200_black","model":"200","finish":"Black","frame":"#2a2c32","w":74.6,"h":161.5,"display":6.7,"aspect":2.22,"r":4.1,"cam":"hole","curved":true,"view":"front"},
  {"key":"honor_400_lite_velvet_grey","model":"400 Lite","finish":"Velvet Grey","frame":"#e5e5e5","w":74.55,"h":161.0,"display":6.7,"aspect":2.2333333333333334,"r":7.1,"cam":"pill","curved":false,"view":"front"},
  {"key":"honor_400_lite_velvet_black","model":"400 Lite","finish":"Velvet Black","frame":"#2a2c32","w":74.55,"h":161.0,"display":6.7,"aspect":2.2333333333333334,"r":7.1,"cam":"pill","curved":false,"view":"front"},
  {"key":"honor_400_lite_marrs_green","model":"400 Lite","finish":"Marrs Green","frame":"#8ad2cd","w":74.55,"h":161.0,"display":6.7,"aspect":2.2333333333333334,"r":7.1,"cam":"pill","curved":false,"view":"front"},
  {"key":"honor_400_pro_lunar_grey","model":"400 Pro","finish":"Lunar Grey","frame":"#e5e5e5","w":76.1,"h":160.8,"display":6.7,"aspect":2.1875,"r":4.1,"cam":"pill","curved":true,"view":"front"},
  {"key":"honor_400_pro_midnight_black","model":"400 Pro","finish":"Midnight Black","frame":"#2a2c32","w":76.1,"h":160.8,"display":6.7,"aspect":2.1875,"r":4.1,"cam":"pill","curved":true,"view":"front"},
  {"key":"honor_400_smart_5g_meteor_silver","model":"400 Smart 5G","finish":"Meteor Silver","frame":"#e5e5e5","w":76.8,"h":166.89,"display":6.77,"aspect":2.236111111111111,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_400_smart_5g_velvet_black","model":"400 Smart 5G","finish":"Velvet Black","frame":"#2a2c32","w":76.8,"h":166.89,"display":6.77,"aspect":2.236111111111111,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_400_smart_desert_gold","model":"400 Smart","finish":"Desert Gold","frame":"#e5d1b6","w":76.8,"h":166.89,"display":6.77,"aspect":2.236111111111111,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_400_smart_velvet_black","model":"400 Smart","finish":"Velvet Black","frame":"#2a2c32","w":76.8,"h":166.89,"display":6.77,"aspect":2.236111111111111,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_400_desert_gold","model":"400","finish":"Desert Gold","frame":"#e5d1b6","w":74.6,"h":156.5,"display":6.55,"aspect":2.1645569620253164,"r":7.1,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_400_meteor_silver","model":"400","finish":"Meteor Silver","frame":"#e5e5e5","w":74.6,"h":156.5,"display":6.55,"aspect":2.1645569620253164,"r":7.1,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_400_midnight_black","model":"400","finish":"Midnight Black","frame":"#2a2c32","w":74.6,"h":156.5,"display":6.55,"aspect":2.1645569620253164,"r":7.1,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_50_lite_deep_sea_blue","model":"50 Lite","finish":"Deep Sea Blue","frame":"#557398","w":74.7,"h":161.8,"display":6.67,"aspect":2.2,"r":5.4,"cam":"pill_left","curved":false,"view":"front"},
  {"key":"honor_50_lite_midnight_black","model":"50 Lite","finish":"Midnight Black","frame":"#24272c","w":74.7,"h":161.8,"display":6.67,"aspect":2.2,"r":5.4,"cam":"pill_left","curved":false,"view":"front"},
  {"key":"honor_600_lite_mint_green","model":"600 Lite","finish":"Mint Green","frame":"#e1f1e6","w":75.35,"h":157.43,"display":6.6,"aspect":2.1666666666666665,"r":5.4,"cam":"pill","curved":false,"view":"front"},
  {"key":"honor_600_lite_velvet_grey","model":"600 Lite","finish":"Velvet Grey","frame":"#e5e5e5","w":75.35,"h":157.43,"display":6.6,"aspect":2.1666666666666665,"r":5.4,"cam":"pill","curved":false,"view":"front"},
  {"key":"honor_600_lite_velvet_black","model":"600 Lite","finish":"Velvet Black","frame":"#2a2c32","w":75.35,"h":157.43,"display":6.6,"aspect":2.1666666666666665,"r":5.4,"cam":"pill","curved":false,"view":"front"},
  {"key":"honor_600_pro_molly_golden_white","model":"600 Pro MOLLY Limited Edition","finish":"Golden White","frame":"#e3d2bb","w":74.7,"h":156.0,"display":6.57,"aspect":2.1582278481012658,"r":7.1,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_600_pro_golden_white","model":"600 Pro","finish":"Golden White","frame":"#e3d2bb","w":74.7,"h":156.0,"display":6.57,"aspect":2.1582278481012658,"r":7.1,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_600_pro_black","model":"600 Pro","finish":"Black","frame":"#2a2c32","w":74.7,"h":156.0,"display":6.57,"aspect":2.1582278481012658,"r":7.1,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_600_smart_5g_meteor_silver","model":"600 Smart 5G","finish":"Meteor Silver","frame":"#e5e5e5","w":78.54,"h":168.3,"display":6.872,"aspect":2.2111111111111112,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_600_smart_5g_velvet_black","model":"600 Smart 5G","finish":"Velvet Black","frame":"#2a2c32","w":78.54,"h":168.3,"display":6.872,"aspect":2.2111111111111112,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_600_orange","model":"600","finish":"Orange","frame":"#ffa500","w":74.7,"h":156.0,"display":6.57,"aspect":2.1582278481012658,"r":7.1,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_600_black","model":"600","finish":"Black","frame":"#2a2c32","w":74.7,"h":156.0,"display":6.57,"aspect":2.1582278481012658,"r":7.1,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_600_golden_white","model":"600","finish":"Golden White","frame":"#e3d2bb","w":74.7,"h":156.0,"display":6.57,"aspect":2.1582278481012658,"r":7.1,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_70_lite_titanium_silver","model":"70 Lite","finish":"Titanium Silver","frame":"#e5e5e5","w":75.13,"h":163.66,"display":6.5,"aspect":2.2222222222222223,"r":5.8,"cam":"drop","curved":false,"view":"front"},
  {"key":"honor_70_lite_ocean_blue","model":"70 Lite","finish":"Ocean Blue","frame":"#0a6db1","w":75.13,"h":163.66,"display":6.5,"aspect":2.2222222222222223,"r":5.8,"cam":"drop","curved":false,"view":"front"},
  {"key":"honor_70_lite_midnight_black","model":"70 Lite","finish":"Midnight Black","frame":"#2a2c32","w":75.13,"h":163.66,"display":6.5,"aspect":2.2222222222222223,"r":5.8,"cam":"drop","curved":false,"view":"front"},
  {"key":"honor_70_crystal_silver","model":"70","finish":"Crystal Silver","frame":"#e1e5e9","w":73.3,"h":161.4,"display":6.67,"aspect":2.2222222222222223,"r":4.1,"cam":"hole","curved":true,"view":"front"},
  {"key":"honor_70_emerald_green","model":"70","finish":"Emerald Green","frame":"#6b8588","w":73.3,"h":161.4,"display":6.67,"aspect":2.2222222222222223,"r":4.1,"cam":"hole","curved":true,"view":"front"},
  {"key":"honor_70_midnight_black","model":"70","finish":"Midnight Black","frame":"#2a2c32","w":73.3,"h":161.4,"display":6.67,"aspect":2.2222222222222223,"r":4.1,"cam":"hole","curved":true,"view":"front"},
  {"key":"honor_90_lite_cyan_lake","model":"90 Lite","finish":"Cyan Lake","frame":"#6197ab","w":74.5,"h":162.9,"display":6.7,"aspect":2.2111111111111112,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_90_lite_titanium_silver","model":"90 Lite","finish":"Titanium Silver","frame":"#e1e5e9","w":74.5,"h":162.9,"display":6.7,"aspect":2.2111111111111112,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_90_lite_midnight_black","model":"90 Lite","finish":"Midnight Black","frame":"#2a2c32","w":74.5,"h":162.9,"display":6.7,"aspect":2.2111111111111112,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_90_smart_5g_emerald_green","model":"90 Smart 5G","finish":"Emerald Green","frame":"#6b8588","w":76.5,"h":166.7,"display":6.8,"aspect":2.2333333333333334,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_90_smart_5g_midnight_black","model":"90 Smart 5G","finish":"Midnight Black","frame":"#2a2c32","w":76.5,"h":166.7,"display":6.8,"aspect":2.2333333333333334,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_90_diamond_silver","model":"90","finish":"Diamond Silver","frame":"#e1e5e9","w":74.1,"h":161.9,"display":6.7,"aspect":2.22,"r":4.1,"cam":"hole","curved":true,"view":"front"},
  {"key":"honor_90_midnight_black","model":"90","finish":"Midnight Black","frame":"#2a2c32","w":74.1,"h":161.9,"display":6.7,"aspect":2.22,"r":4.1,"cam":"hole","curved":true,"view":"front"},
  {"key":"honor_90_emerald_green","model":"90","finish":"Emerald Green","frame":"#6b8588","w":74.1,"h":161.9,"display":6.7,"aspect":2.22,"r":4.1,"cam":"hole","curved":true,"view":"front"},
  {"key":"honor_90_peacock_blue","model":"90","finish":"Peacock Blue","frame":"#c5deeb","w":74.1,"h":161.9,"display":6.7,"aspect":2.22,"r":4.1,"cam":"hole","curved":true,"view":"front"},
  {"key":"honor_magic_v2_rsr_porsche_design_agate_grey_cover","model":"Magic V2 RSR Porsche Design","finish":"Agate Grey","frame":"#808080","w":74.0,"h":156.7,"display":6.43,"aspect":2.241509433962264,"r":3.4,"cam":"hole","curved":false,"view":"cover"},
  {"key":"honor_magic_v2_rsr_porsche_design_agate_grey_unfolded","model":"Magic V2 RSR Porsche Design","finish":"Agate Grey","frame":"#808080","w":145.4,"h":156.7,"display":7.92,"aspect":1.0871985157699444,"r":5.1,"cam":"inner","curved":false,"view":"unfolded"},
  {"key":"honor_magic_v2_purple_cover","model":"Magic V2","finish":"Purple","frame":"#6e6584","w":74.0,"h":156.7,"display":6.43,"aspect":2.241509433962264,"r":3.4,"cam":"hole","curved":false,"view":"cover"},
  {"key":"honor_magic_v2_black_pu_cover","model":"Magic V2","finish":"Black(PU)","frame":"#2a2c32","w":74.0,"h":156.7,"display":6.43,"aspect":2.241509433962264,"r":3.4,"cam":"hole","curved":false,"view":"cover"},
  {"key":"honor_magic_v2_purple_unfolded","model":"Magic V2","finish":"Purple","frame":"#6e6584","w":145.4,"h":156.7,"display":7.92,"aspect":1.0871985157699444,"r":5.1,"cam":"inner","curved":false,"view":"unfolded"},
  {"key":"honor_magic_v2_black_pu_unfolded","model":"Magic V2","finish":"Black(PU)","frame":"#2a2c32","w":145.4,"h":156.7,"display":7.92,"aspect":1.0871985157699444,"r":5.1,"cam":"inner","curved":false,"view":"unfolded"},
  {"key":"honor_magic_v3_reddish_brown_cover","model":"Magic V3","finish":"Reddish Brown","frame":"#78372b","w":74.0,"h":156.6,"display":6.43,"aspect":2.241509433962264,"r":3.4,"cam":"hole","curved":false,"view":"cover"},
  {"key":"honor_magic_v3_green_cover","model":"Magic V3","finish":"Green","frame":"#1f3c38","w":74.0,"h":156.6,"display":6.43,"aspect":2.241509433962264,"r":3.4,"cam":"hole","curved":false,"view":"cover"},
  {"key":"honor_magic_v3_black_cover","model":"Magic V3","finish":"Black","frame":"#2a2c32","w":74.0,"h":156.6,"display":6.43,"aspect":2.241509433962264,"r":3.4,"cam":"hole","curved":false,"view":"cover"},
  {"key":"honor_magic_v3_reddish_brown_unfolded","model":"Magic V3","finish":"Reddish Brown","frame":"#78372b","w":145.3,"h":156.6,"display":7.92,"aspect":1.0871985157699444,"r":5.1,"cam":"inner","curved":false,"view":"unfolded"},
  {"key":"honor_magic_v3_green_unfolded","model":"Magic V3","finish":"Green","frame":"#1f3c38","w":145.3,"h":156.6,"display":7.92,"aspect":1.0871985157699444,"r":5.1,"cam":"inner","curved":false,"view":"unfolded"},
  {"key":"honor_magic_v3_black_unfolded","model":"Magic V3","finish":"Black","frame":"#2a2c32","w":145.3,"h":156.6,"display":7.92,"aspect":1.0871985157699444,"r":5.1,"cam":"inner","curved":false,"view":"unfolded"},
  {"key":"honor_magic_v5_dawn_gold_cover","model":"Magic V5","finish":"Dawn Gold","frame":"#e5d1b6","w":74.3,"h":156.8,"display":6.43,"aspect":2.241509433962264,"r":3.4,"cam":"hole","curved":false,"view":"cover"},
  {"key":"honor_magic_v5_ivory_white_cover","model":"Magic V5","finish":"Ivory White","frame":"#e9e7de","w":74.3,"h":156.8,"display":6.43,"aspect":2.241509433962264,"r":3.4,"cam":"hole","curved":false,"view":"cover"},
  {"key":"honor_magic_v5_black_cover","model":"Magic V5","finish":"Black","frame":"#2a2c32","w":74.3,"h":156.8,"display":6.43,"aspect":2.241509433962264,"r":3.4,"cam":"hole","curved":false,"view":"cover"},
  {"key":"honor_magic_v5_dawn_gold_unfolded","model":"Magic V5","finish":"Dawn Gold","frame":"#e5d1b6","w":145.9,"h":156.8,"display":7.95,"aspect":1.0828729281767955,"r":5.1,"cam":"inner","curved":false,"view":"unfolded"},
  {"key":"honor_magic_v5_ivory_white_unfolded","model":"Magic V5","finish":"Ivory White","frame":"#e9e7de","w":145.9,"h":156.8,"display":7.95,"aspect":1.0828729281767955,"r":5.1,"cam":"inner","curved":false,"view":"unfolded"},
  {"key":"honor_magic_v5_black_unfolded","model":"Magic V5","finish":"Black","frame":"#2a2c32","w":145.9,"h":156.8,"display":7.95,"aspect":1.0828729281767955,"r":5.1,"cam":"inner","curved":false,"view":"unfolded"},
  {"key":"honor_magic_v6_red_cover","model":"Magic V6","finish":"Red","frame":"#78372b","w":74.5,"h":156.7,"display":6.52,"aspect":2.240740740740741,"r":3.4,"cam":"hole","curved":false,"view":"cover"},
  {"key":"honor_magic_v6_gold_cover","model":"Magic V6","finish":"Gold","frame":"#e5d1b6","w":74.5,"h":156.7,"display":6.52,"aspect":2.240740740740741,"r":3.4,"cam":"hole","curved":false,"view":"cover"},
  {"key":"honor_magic_v6_white_cover","model":"Magic V6","finish":"White","frame":"#dce0e4","w":74.5,"h":156.7,"display":6.52,"aspect":2.240740740740741,"r":3.4,"cam":"hole","curved":false,"view":"cover"},
  {"key":"honor_magic_v6_black_cover","model":"Magic V6","finish":"Black","frame":"#2a2c32","w":74.5,"h":156.7,"display":6.52,"aspect":2.240740740740741,"r":3.4,"cam":"hole","curved":false,"view":"cover"},
  {"key":"honor_magic_v6_red_unfolded","model":"Magic V6","finish":"Red","frame":"#78372b","w":145.6,"h":156.7,"display":7.95,"aspect":1.0828729281767955,"r":5.1,"cam":"inner","curved":false,"view":"unfolded"},
  {"key":"honor_magic_v6_gold_unfolded","model":"Magic V6","finish":"Gold","frame":"#e5d1b6","w":145.6,"h":156.7,"display":7.95,"aspect":1.0828729281767955,"r":5.1,"cam":"inner","curved":false,"view":"unfolded"},
  {"key":"honor_magic_v6_white_unfolded","model":"Magic V6","finish":"White","frame":"#dce0e4","w":145.6,"h":156.7,"display":7.95,"aspect":1.0828729281767955,"r":5.1,"cam":"inner","curved":false,"view":"unfolded"},
  {"key":"honor_magic_v6_black_unfolded","model":"Magic V6","finish":"Black","frame":"#2a2c32","w":145.6,"h":156.7,"display":7.95,"aspect":1.0828729281767955,"r":5.1,"cam":"inner","curved":false,"view":"unfolded"},
  {"key":"honor_magic_vs_cyan_cover","model":"Magic VS","finish":"Cyan","frame":"#c3e2e0","w":72.6,"h":160.3,"display":6.45,"aspect":2.3703703703703702,"r":3.4,"cam":"hole","curved":false,"view":"cover"},
  {"key":"honor_magic_vs_black_cover","model":"Magic VS","finish":"Black","frame":"#2a2c32","w":72.6,"h":160.3,"display":6.45,"aspect":2.3703703703703702,"r":3.4,"cam":"hole","curved":false,"view":"cover"},
  {"key":"honor_magic4_lite_5g_titanium_silver","model":"Magic4 Lite 5G","finish":"Titanium Silver","frame":"#e5e5e5","w":75.78,"h":166.07,"display":6.81,"aspect":2.2111111111111112,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_magic4_lite_5g_ocean_blue","model":"Magic4 Lite 5G","finish":"Ocean Blue","frame":"#0a6db1","w":75.78,"h":166.07,"display":6.81,"aspect":2.2111111111111112,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_magic4_lite_5g_midnight_black","model":"Magic4 Lite 5G","finish":"Midnight Black","frame":"#24272c","w":75.78,"h":166.07,"display":6.81,"aspect":2.2111111111111112,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_magic4_pro_cyan","model":"Magic4 Pro","finish":"Cyan","frame":"#9fd2cf","w":74.7,"h":163.6,"display":6.81,"aspect":2.1707317073170733,"r":4.1,"cam":"pill_left","curved":true,"view":"front"},
  {"key":"honor_magic4_pro_black","model":"Magic4 Pro","finish":"Black","frame":"#282b30","w":74.7,"h":163.6,"display":6.81,"aspect":2.1707317073170733,"r":4.1,"cam":"pill_left","curved":true,"view":"front"},
  {"key":"honor_magic5_lite_emerald_green","model":"Magic5 Lite","finish":"Emerald Green","frame":"#85a389","w":73.9,"h":161.6,"display":6.67,"aspect":2.2222222222222223,"r":4.1,"cam":"hole","curved":true,"view":"front"},
  {"key":"honor_magic5_lite_titanium_silver","model":"Magic5 Lite","finish":"Titanium Silver","frame":"#e5e5e5","w":73.9,"h":161.6,"display":6.67,"aspect":2.2222222222222223,"r":4.1,"cam":"hole","curved":true,"view":"front"},
  {"key":"honor_magic5_lite_midnight_black","model":"Magic5 Lite","finish":"Midnight Black","frame":"#2a2c32","w":73.9,"h":161.6,"display":6.67,"aspect":2.2222222222222223,"r":4.1,"cam":"hole","curved":true,"view":"front"},
  {"key":"honor_magic5_pro_meadow_green","model":"Magic5 Pro","finish":"Meadow Green","frame":"#c3e2e0","w":76.7,"h":162.9,"display":6.81,"aspect":2.1707317073170733,"r":4.1,"cam":"pill_left","curved":true,"view":"front"},
  {"key":"honor_magic5_pro_black","model":"Magic5 Pro","finish":"Black","frame":"#2a2c32","w":76.7,"h":162.9,"display":6.81,"aspect":2.1707317073170733,"r":4.1,"cam":"pill_left","curved":true,"view":"front"},
  {"key":"honor_magic6_lite_emerald_green","model":"Magic6 Lite","finish":"Emerald Green","frame":"#6b8588","w":75.5,"h":163.6,"display":6.78,"aspect":2.21,"r":4.1,"cam":"hole","curved":true,"view":"front"},
  {"key":"honor_magic6_lite_sunrise_orange_vegan_leather","model":"Magic6 Lite","finish":"Sunrise Orange(Vegan leather)","frame":"#ffa500","w":75.5,"h":163.6,"display":6.78,"aspect":2.21,"r":4.1,"cam":"hole","curved":true,"view":"front"},
  {"key":"honor_magic6_lite_midnight_black","model":"Magic6 Lite","finish":"Midnight Black","frame":"#2a2c32","w":75.5,"h":163.6,"display":6.78,"aspect":2.21,"r":4.1,"cam":"hole","curved":true,"view":"front"},
  {"key":"honor_magic6_pro_black","model":"Magic6 Pro","finish":"Black","frame":"#2a2c32","w":75.8,"h":162.5,"display":6.8,"aspect":2.1875,"r":4.1,"cam":"pill","curved":true,"view":"front"},
  {"key":"honor_magic6_pro_epi_green","model":"Magic6 Pro","finish":"Epi Green","frame":"#c3e2e0","w":75.8,"h":162.5,"display":6.8,"aspect":2.1875,"r":4.1,"cam":"pill","curved":true,"view":"front"},
  {"key":"honor_magic6_rsr_porsche_design_agate_grey","model":"Magic6 RSR Porsche Design","finish":"Agate Grey","frame":"#808080","w":75.8,"h":162.5,"display":6.8,"aspect":2.1875,"r":4.1,"cam":"pill","curved":true,"view":"front"},
  {"key":"honor_magic7_lite_titanium_purple","model":"Magic7 Lite","finish":"Titanium Purple","frame":"#e8c8c1","w":75.5,"h":162.8,"display":6.78,"aspect":2.2058823529411766,"r":4.1,"cam":"pill","curved":true,"view":"front"},
  {"key":"honor_magic7_lite_titanium_black","model":"Magic7 Lite","finish":"Titanium Black","frame":"#2a2c32","w":75.5,"h":162.8,"display":6.78,"aspect":2.2058823529411766,"r":4.1,"cam":"pill","curved":true,"view":"front"},
  {"key":"honor_magic7_pro_lunar_shadow_grey","model":"Magic7 Pro","finish":"Lunar shadow Grey","frame":"#e5e5e5","w":77.1,"h":162.7,"display":6.8,"aspect":2.1875,"r":4.1,"cam":"pill","curved":true,"view":"front"},
  {"key":"honor_magic7_pro_breeze_blue","model":"Magic7 Pro","finish":"Breeze Blue","frame":"#c5deeb","w":77.1,"h":162.7,"display":6.8,"aspect":2.1875,"r":4.1,"cam":"pill","curved":true,"view":"front"},
  {"key":"honor_magic7_pro_black","model":"Magic7 Pro","finish":"Black","frame":"#2a2c32","w":77.1,"h":162.7,"display":6.8,"aspect":2.1875,"r":4.1,"cam":"pill","curved":true,"view":"front"},
  {"key":"honor_magic7_rsr_porsche_design_agate_grey","model":"Magic7 RSR Porsche Design","finish":"Agate Grey","frame":"#808080","w":77.1,"h":162.7,"display":6.8,"aspect":2.1875,"r":4.1,"cam":"pill","curved":true,"view":"front"},
  {"key":"honor_magic8_lite_reddish_brown","model":"Magic8 Lite","finish":"Reddish Brown","frame":"#cc0000","w":76.1,"h":161.9,"display":6.79,"aspect":2.2,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_magic8_lite_forest_green","model":"Magic8 Lite","finish":"Forest Green","frame":"#727e71","w":76.1,"h":161.9,"display":6.79,"aspect":2.2,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_magic8_lite_midnight_black","model":"Magic8 Lite","finish":"Midnight Black","frame":"#2a2c32","w":76.1,"h":161.9,"display":6.79,"aspect":2.2,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_magic8_pro_sunrise_gold","model":"Magic8 Pro","finish":"Sunrise Gold","frame":"#e3d2bb","w":75.0,"h":161.15,"display":6.71,"aspect":2.2356687898089174,"r":7.1,"cam":"pill","curved":false,"view":"front"},
  {"key":"honor_magic8_pro_sky_cyan","model":"Magic8 Pro","finish":"Sky Cyan","frame":"#c3e2e0","w":75.0,"h":161.15,"display":6.71,"aspect":2.2356687898089174,"r":7.1,"cam":"pill","curved":false,"view":"front"},
  {"key":"honor_magic8_pro_black","model":"Magic8 Pro","finish":"Black","frame":"#2a2c32","w":75.0,"h":161.15,"display":6.71,"aspect":2.2356687898089174,"r":7.1,"cam":"pill","curved":false,"view":"front"},
  {"key":"honor_magic9_lite_plus_reddish_brown","model":"Magic9 Lite+","finish":"Reddish Brown","frame":"#78372b","w":77.0,"h":162.2,"display":6.8,"aspect":2.178125,"r":7.1,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_magic9_lite_plus_dawn_gold","model":"Magic9 Lite+","finish":"Dawn Gold","frame":"#e3d2bb","w":77.0,"h":162.2,"display":6.8,"aspect":2.178125,"r":7.1,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_magic9_lite_plus_midnight_black","model":"Magic9 Lite+","finish":"Midnight Black","frame":"#2a2c32","w":77.0,"h":162.2,"display":6.8,"aspect":2.178125,"r":7.1,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_magic9_pro_max_moss_green","model":"Magic9 Pro Max","finish":"Moss Green","frame":"#cad583","w":76.98,"h":161.64,"display":6.8,"aspect":2.172727272727273,"r":7.1,"cam":"pill","curved":false,"view":"front"},
  {"key":"honor_x6_ocean_blue","model":"X6","finish":"Ocean Blue","frame":"#0a6db1","w":75.13,"h":163.66,"display":6.5,"aspect":2.2222222222222223,"r":5.8,"cam":"drop","curved":false,"view":"front"},
  {"key":"honor_x6_midnight_black","model":"X6","finish":"Midnight Black","frame":"#2a2c32","w":75.13,"h":163.66,"display":6.5,"aspect":2.2222222222222223,"r":5.8,"cam":"drop","curved":false,"view":"front"},
  {"key":"honor_x6a_cyan_lake","model":"X6a","finish":"Cyan Lake","frame":"#6197ab","w":75.07,"h":163.32,"display":6.56,"aspect":2.238888888888889,"r":5.8,"cam":"drop","curved":false,"view":"front"},
  {"key":"honor_x6a_midnight_black","model":"X6a","finish":"Midnight Black","frame":"#2a2c32","w":75.07,"h":163.32,"display":6.56,"aspect":2.238888888888889,"r":5.8,"cam":"drop","curved":false,"view":"front"},
  {"key":"honor_x6b_forest_green","model":"X6b","finish":"Forest Green","frame":"#6b8588","w":75.33,"h":163.59,"display":6.56,"aspect":2.238888888888889,"r":5.8,"cam":"drop","curved":false,"view":"front"},
  {"key":"honor_x6b_midnight_black","model":"X6b","finish":"Midnight Black","frame":"#2a2c32","w":75.33,"h":163.59,"display":6.56,"aspect":2.238888888888889,"r":5.8,"cam":"drop","curved":false,"view":"front"},
  {"key":"honor_x6c_ocean_cyan","model":"X6c","finish":"Ocean Cyan","frame":"#8ad2cd","w":75.6,"h":163.95,"display":6.61,"aspect":2.227777777777778,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_x6c_midnight_black","model":"X6c","finish":"Midnight Black","frame":"#2a2c32","w":75.6,"h":163.95,"display":6.61,"aspect":2.227777777777778,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_x7_titanium_silver","model":"X7","finish":"Titanium Silver","frame":"#e5e5e5","w":77.19,"h":167.59,"display":6.74,"aspect":2.2222222222222223,"r":5.8,"cam":"drop","curved":false,"view":"front"},
  {"key":"honor_x7_midnight_black","model":"X7","finish":"Midnight Black","frame":"#2a2c32","w":77.19,"h":167.59,"display":6.74,"aspect":2.2222222222222223,"r":5.8,"cam":"drop","curved":false,"view":"front"},
  {"key":"honor_x7_ocean_blue","model":"X7","finish":"Ocean Blue","frame":"#0a6db1","w":77.19,"h":167.59,"display":6.74,"aspect":2.2222222222222223,"r":5.8,"cam":"drop","curved":false,"view":"front"},
  {"key":"honor_x7a_titanium_silver","model":"X7a","finish":"Titanium Silver","frame":"#c3d6db","w":76.85,"h":167.48,"display":6.74,"aspect":2.2222222222222223,"r":5.8,"cam":"drop","curved":false,"view":"front"},
  {"key":"honor_x7a_ocean_blue","model":"X7a","finish":"Ocean Blue","frame":"#384b77","w":76.85,"h":167.48,"display":6.74,"aspect":2.2222222222222223,"r":5.8,"cam":"drop","curved":false,"view":"front"},
  {"key":"honor_x7a_midnight_black","model":"X7a","finish":"Midnight Black","frame":"#2a2c32","w":76.85,"h":167.48,"display":6.74,"aspect":2.2222222222222223,"r":5.8,"cam":"drop","curved":false,"view":"front"},
  {"key":"honor_x7b_emerald_green","model":"X7b","finish":"Emerald Green","frame":"#6b8588","w":76.5,"h":166.7,"display":6.8,"aspect":2.2333333333333334,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_x7b_midnight_black","model":"X7b","finish":"Midnight Black","frame":"#2a2c32","w":76.5,"h":166.7,"display":6.8,"aspect":2.2333333333333334,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_x8_5g_midnight_black","model":"X8 5G","finish":"Midnight Black","frame":"#2a2c32","w":75.13,"h":163.66,"display":6.5,"aspect":2.2222222222222223,"r":5.8,"cam":"drop","curved":false,"view":"front"},
  {"key":"honor_x8_5g_ocean_blue","model":"X8 5G","finish":"Ocean Blue","frame":"#0a6db1","w":75.13,"h":163.66,"display":6.5,"aspect":2.2222222222222223,"r":5.8,"cam":"drop","curved":false,"view":"front"},
  {"key":"honor_x8_titanium_silver","model":"X8","finish":"Titanium Silver","frame":"#e5e5e5","w":74.7,"h":163.4,"display":6.7,"aspect":2.2111111111111112,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_x8_midnight_black","model":"X8","finish":"Midnight Black","frame":"#2a2c32","w":74.7,"h":163.4,"display":6.7,"aspect":2.2111111111111112,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_x8_ocean_blue","model":"X8","finish":"Ocean Blue","frame":"#0a6db1","w":74.7,"h":163.4,"display":6.7,"aspect":2.2111111111111112,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_x8a_cyan_lake","model":"X8a","finish":"Cyan Lake","frame":"#6197ab","w":74.5,"h":162.9,"display":6.7,"aspect":2.2111111111111112,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_x8a_titanium_silver","model":"X8a","finish":"Titanium Silver","frame":"#e5e5e5","w":74.5,"h":162.9,"display":6.7,"aspect":2.2111111111111112,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_x8a_midnight_black","model":"X8a","finish":"Midnight Black","frame":"#2a2c32","w":74.5,"h":162.9,"display":6.7,"aspect":2.2111111111111112,"r":5.4,"cam":"hole","curved":false,"view":"front"},
  {"key":"honor_50_lite_deep_sea_blue","model":"50 Lite","finish":"Deep Sea Blue","frame":"#557398","w":74.7,"h":161.8,"display":6.67,"aspect":2.2,"r":5.4,"cam":"pill_left","curved":false,"view":"front"},
  {"key":"honor_50_lite_midnight_black","model":"50 Lite","finish":"Midnight Black","frame":"#24272c","w":74.7,"h":161.8,"display":6.67,"aspect":2.2,"r":5.4,"cam":"pill_left","curved":false,"view":"front"}
].map(m=>[m.key,m]));
const honorModel=c=>c&&Object.prototype.hasOwnProperty.call(HONOR_PHONE_MODELS,c.model)?HONOR_PHONE_MODELS[c.model]:null;
const honorOptions=()=>Object.entries(HONOR_PHONE_MODELS).map(([value,m])=>({value,label:"HONOR "+m.model+" — "+m.finish+(m.view==="front"?"":m.view==="cover"?" · Cover":" · Unfolded")}));
const honorState=(s,id)=>{
  if(!s||!id||domainOf(id)!=="sensor")return "unavailable";
  const t=String(s.state).trim().toLowerCase();
  return t==="charging"?"charging":t==="full"?"charged":["discharging","not_charging","not charging"].includes(t)?"standby":"unavailable";
};
const honorBattery=(s,id)=>{
  if(!s||!id||domainOf(id)!=="sensor"||!/^(?:\d+(?:\.\d+)?)$/.test(String(s.state).trim()))return null;
  const n=Number(s.state);return Number.isFinite(n)&&n>=0&&n<=100?n:null;
};
const honorGenericPhone=SVG.phone_charger;
SVG.phone_charger=c=>{
  const m=honorModel(c);if(!m)return honorGenericPhone(c);
  const scale=m.view==="unfolded"?110/145.9:124/168.3,w=m.w*scale,h=m.h*scale,x=60-w/2,y=70-h/2;
  const dg=m.display*25.4*scale,ratio=m.aspect,sw=Math.min(w-2,dg/Math.hypot(ratio,1)),sh=Math.min(h-2,dg*ratio/Math.hypot(ratio,1));
  const sx=60-sw/2+(m.view==="cover"?.75:0),sy=70-sh/2-(m.cam==="drop"?.45:0),camY=sy+3.2,sr=Math.max(1,m.r-1.2);
  const lens=(cx,cy,r=1.25)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#05070a" stroke="#27333e" stroke-width=".2"/><circle cx="${cx}" cy="${cy}" r="${r*.43}" fill="#293a54"/><circle cx="${cx-.2}" cy="${cy-.2}" r=".15" fill="#7d91aa"/>`;
  const pill=m.cam==="pill"||m.cam==="pill_left",px=m.cam==="pill_left"?sx+7:60,inner=m.view==="unfolded",cover=m.view==="cover",cx=inner?sx+sw*.75:cover?sx+sw*.5:60;
  const btn=(dy,len)=>`<rect x="${x+w-.15}" y="${y+h*dy}" width=".95" height="${h*len}" rx=".45" fill="${m.frame}" stroke="#242630" stroke-width=".2"/>`;
  return `<defs>${DEFS}
  <linearGradient id="ID-hon-rail" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${m.frame}"/><stop offset=".25" stop-color="${m.frame}"/><stop offset=".52" stop-color="#242933" stop-opacity=".26"/><stop offset=".84" stop-color="${m.frame}"/><stop offset="1" stop-color="${m.frame}"/></linearGradient>
  <linearGradient id="ID-hon-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#334156"/><stop offset=".43" stop-color="#172536"/><stop offset="1" stop-color="#0c121c"/></linearGradient>
  <linearGradient id="ID-hon-ref" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".13"/><stop offset=".3" stop-color="#fff" stop-opacity=".03"/><stop offset=".56" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="ID-hon-crease" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".38" stop-color="#fff" stop-opacity=".07"/><stop offset=".55" stop-color="#000" stop-opacity=".19"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
  </defs>
  <g class="honor-front" data-model="${m.model}" data-finish="${m.finish}" data-view="${m.view}" data-camera="${m.cam}">
  <ellipse cx="60" cy="${Math.min(137,y+h+3)}" rx="${w*.53}" ry="2.6" fill="url(#ID-shadow)"/>
  ${btn(.19,.13)}${btn(.37,.08)}
  <rect class="honor-shell" x="${x}" y="${y}" width="${w}" height="${h}" rx="${m.r}" fill="${m.frame}" stroke="#10151d" stroke-width=".48"/>
  <rect x="${x+.33}" y="${y+.33}" width="${w-.66}" height="${h-.66}" rx="${m.r-.33}" fill="url(#ID-hon-rail)" stroke="#fff" stroke-opacity=".35" stroke-width=".38"/>
  <rect x="${x+.78}" y="${y+.78}" width="${w-1.56}" height="${h-1.56}" rx="${m.r-.7}" fill="#05070a" stroke="#1c2530" stroke-width=".28"/>
  ${cover?`<rect x="${x+.5}" y="${y+1.5}" width="2.1" height="${h-3}" rx=".85" fill="url(#ID-hon-rail)" stroke="#262a30" stroke-width=".24"/>`:""}
  <rect class="honor-display" x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="${sr}" fill="url(#ID-hon-glass)" stroke="#3e4e61" stroke-opacity=".8" stroke-width=".3"/>
  ${m.curved?`<path d="M${sx+.35} ${sy+sr} V${sy+sh-sr} M${sx+sw-.35} ${sy+sr} V${sy+sh-sr}" fill="none" stroke="#bfd1e9" stroke-opacity=".20" stroke-width=".8"/>`:""}
  ${inner?`<rect x="57.5" y="${sy+.15}" width="5" height="${sh-.3}" fill="url(#ID-hon-crease)"/><rect x="57" y="${y+.15}" width="6" height=".85" rx=".3" fill="${m.frame}"/><rect x="57" y="${y+h-1}" width="6" height=".85" rx=".3" fill="${m.frame}"/>`:""}
  <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="${sr}" fill="url(#ID-hon-ref)" pointer-events="none"/>
  ${pill?`<rect x="${px-4.6}" y="${camY-1.65}" width="9.2" height="3.3" rx="1.65" fill="#040609"/>${lens(px-2,camY,1.1)}`:m.cam==="drop"?`<path d="M54.8 ${sy-.18}H65.2Q62.7 ${sy+1.5} 62.1 ${sy+3}Q60 ${sy+5.3} 57.9 ${sy+3}Q57.3 ${sy+1.5} 54.8 ${sy-.18}Z" fill="#05070a"/>${lens(60,sy+2.2,1.15)}`:lens(cx,camY,1.2)}
  <g class="honor-ui" text-anchor="middle" font-family="system-ui,sans-serif" transform="${inner?"translate(6 8) scale(.9)":""}">
  <text class="honor-pct" x="60" y="66.5" fill="#f4f7fb" font-size="14" font-weight="600">— %</text>
  <rect x="44" y="74" width="31" height="11" rx="2.8" stroke="#c5d1de" stroke-width=".9" fill="#0b111b"/><rect x="76" y="77.3" width="1.8" height="4.5" rx=".65" fill="#c5d1de"/>
  <rect class="honor-batt-fill" x="46" y="76" width="0" height="7" rx="1.3" fill="#b9c4d5"/>
  <g class="honor-bolt" opacity="0"><circle cx="60" cy="94" r="5.8" fill="#183a2b" stroke="#7bd4a9" stroke-width=".6"/><path d="M60.8 89.5l-3.6 5h3l-1 3.7 4.1-5.5h-3z" fill="#bdf8d7"/></g>
  </g>
  </g>`;
};
