/* Carte « Humidificateur » — custom:appliance-humidifier-card
 * Humidificateur à évaporation (Xiaomi Smartmi Evaporative Humidifier 2…) : humidité actuelle et cible, vitesse du ventilateur,
 * modes (Dry, Clean…), niveau d'eau du réservoir, température. Deux illustrations au choix (option style) :
 *   svg (dessin générique), smartmi (photo détourée du Smartmi Evaporative Humidifier 2) et xiaomi2 (photo du Xiaomi Smart Humidifier 2,
 *   sans écran : sa fenêtre verticale de niveau d'eau se remplit en bleu) et mijiapro (dessin du Mijia Smart Evaporative Humidifier Pro,
 *   vu un peu de dessus : écran rond au centre de la grille du ventilateur, fenêtre de niveau d'eau en façade).
 * Mêmes calques animés dans les deux cas, dans le repère de la photo (1023 × 1590) : écran LCD redessiné (humidité, wifi, barre d'eau,
 * vitesse, mode), brume qui monte de l'ouverture du dessus, halo du bouton « Clean » pendant le nettoyage.
 * États : off, humidifying, target (humidité cible atteinte), dry (mode Dry), clean (mode Clean), unavailable ; alerte « réservoir bas ».
 * Boutons : marche / arrêt, humidité cible − / +, un bouton par mode, un bouton par vitesse du ventilateur.
 */
(() => {
  const TAG = 'appliance-humidifier-card';
  if (customElements.get(TAG)) return;

  const T = /*@i18n humidifier*/{};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const IMG = 'data:image/webp;base64,UklGRiogAABXRUJQVlA4WAoAAAAQAAAAywEAygIAQUxQSCwMAAAB16e4bRsncvbful/5R0QaP4ihc0VE8UCEcRtJirRMtflHzHTwiuj/BEgxMoyR7wBj5JEYI39qWo9Ai4G5AE0ghBDwxf//OTf+/93ur0Fs1dxmyzXeWr8/tm3r0Lbtz5lt2/YyZbZRkRQxJjPzuh/MZJpk+07zWGQiYgLYeFFp1r85L3DLwSbuwTMHVye4O5YmphZTNlIWmDeuAFdUb2pTDeW5tCNLsndXAm48PmCg41iz78GSztK87woqjgwP3VZtxdFbNazOptQq8KYSmMpEsKu7w1ebP+jxpIblV4tn2p3s3SMg09nItnB5ukDtpctrOTP6p/k96cgr81WcAgK8GQQGsgmNe8/sAu67v9s38scHqHU+bRd36m0fsZHzZ9v7PP7P465Iz/73iouA8MYBSZPyT52h48xgJ5BroNK1CHAtqtgG9kaIytViFV/4p/nCf7+yUlxFeIOS5u6DR4435B4/pSRLVVdRLRixve4KsWbRxQsvzV8bGhphowc+68nD/V0ZEsDVVCUCvYYAe/HGX/7y0LI3Ijn+RZ+zn6pGhKVBwPzLf/xbE+sn8h//lZ0GEaFGXP6m30vXDR15qEPEqSn9wTdd1jrJjR/5XiIFa+Rr/4B1Ng9/SJ+IlaXv+2G0LqLrYx7HihQo/cx3rhN0nGi0CFXz0reJde7pIl5Lv3cMrYcbnzoWL9btz2lkHUXfe7pRtGA91I7uzC3PncEETFcbdy5OfNZhK2KOPybfEbTvTQjZ/R91FN2ZU0LWmec+OO87cfOpzpiBnhPNqDZx9KP6rJBx8tAJ7jTz2AkRtac/uNWqRT7wIf0oZuSWD3qAmp195l2JCdujx+UaRM9Tu6y4aezJobUg25UQtnLzew5Ro7W3i8jV48/mvIZo+YgHUNyIvg87jKqhM0+1mcC17j9AdbnphYcI3lzDGtAx2IJip+vJbqva0eMykSu3f/zzWVe48T2HCV5x9LOOIxAnP6gDxQ7OnLxfgPXQaUz43r5iEN3HWwng5of2ATzxQXkresTRr/7EBtz8+BERwNn9Tw3A7kearACyzzyecHiQEJb2P9aqntYYwpkjfYee70IhBEf2H3q8wQTxSiFJCGJxcZRAnl+KJCmS3rpsR1JTQxyZowfiCHo7I+nWTByJ4bE4gqVCJEmRVJ+kAsnsG4gjOLAnkhJF0s6xU0fS2NU4EhOTcQRm59jlciRduRxJN6+hOApmRVK6mgbS4vkZHEala8vs4DOJpIYj7YHUdKgNhZFE3f91/7+V3ixOLIcRzF5YCSSX2cmnIynTrEDqHGwOpOJiKZDmhguBhHkbbGVBYdQx2FReKseQaNnbuHhuGkeQWRhfLt9YIYjnLq4gRZHLvFVZkdR6MB9GouNocxhBWnIYmZmzi2EExcVyGInu061hZNKiwwimhxYDqbzsQELUKTl5PZLGxyOpXI4iYeK4QCRfTiLpNpEsR1Ld/3X/vxVfgaR0uhhGZv7VuTCC0nwpkBA7/nQkZXORdOBAJPX1R1KaRtKV8Ui6dj2S7Eiq+7/u/x2RK5LSFRRHc0MLOIwKkwVi2ARyrisXRqL1VDvgEMJJew4yLZkQUuHyInScaUPxYxYvLQApMeySYfbVeRxBVctLZQJZ1P1fx2UplCZeR3F06zo7xXYktXVH0qFBHEc2gTxyAcXRwjSRrFB6W2w7kvKNkXTwWCTlGnAcjZ5HcbQ4TyBLkVT3f93/d/9yOY7EyJU4gqs3I8mOpLr/6/7f2bhCaTUNI6tw9nYYQfH6Eg6juv/r/t+palpyIF0bTgVIIbRwm8rigiNo73EZuPnKihw/rd0JmMJsmQg2lRJvNb59NQ2k68NWHJVL1P1f9/+Oye1ASsduxpE8MhVHkKaRtLNPKZIO9sWRMwf74wgSRdJblxVJ6c35OJIvXI0jWF6NJPFOyXYgeXw6jKziaByJ7L7OMAIvrVaTAohcpooO9cePM4d6Kqw93fGjdPR2hdLXr4ePKY5OV8C16fDZUbYjSflMGMm5431hBBpoDyREJE8vhZFVHJoKI0gXC4GEFEk7+3QkqSETRnLuRH8YgfraqqXlAKrx5nCq+CmWq82MFXHwqHzxRrUANqWrc2FU93/d/3X/v83+3LUSDqObF8oijMurBHLrgAKp73jOCqNco4jjldk0kCaHinIYFeaIZIVS3f91/79Z0pHUOqBA6j+Zs8IoLZo4vv5qUQ6jlRkiWaH0NttSIKWLhTCyiq9NhhEwsxJJou7/d7R2KLXm48jJ/o44Unp9Pn6SbDWYXomf3sGMq4n47diTRVVi2aHU2xxGcv7UQBgBJoyt1dcmwwi4tRRJou7/nXQrkkorDqSL/7MqB5HSs+eJYx1/IuMosk6eyqAgArXkiWKRCSSzOrkURnDjXEGu0L6O+Jm7aipNljiW//tlK4pgcsTEsU34SmtFcPs+BVKSwXE0M2bFkVPq/q/7v+7/tzdMMpHUc1/GcdS5L4vCCLG2AqjG8u0CDiJreegWgbxQjCTxttVSJC1MlXEYTZ0riTAurRDJCqW6/+v+f5OkFEkLK3Ekn5+IIzy3FEZm8XoxjGB+ooDDqPNwIwoi0dibJZDNDkGnrkfSxCiKo7RE3f8775Z7f+Az30JkJ2FkzU3nauj5ns8IHZi7gdIqOP/pHy1HjgvUKI59WLcVN2I4W4sbnjtD3Lo8MtZcA2agsxQ2TkZ+u1d4LUSpoyVqWH55FlGz1ZyLGWvuD2fzSmsDmxTFC8N/X2BdfXu2HCzW6uV/nUnk9WBxfEw4Ulj849/sYZ3F9K3VZRQlhpt/8+P/h7w+GCaulQlSi+s//xujZVLWf3Vl+LUCjhAm//Off3+MjW5570d+9B6s2LDK47//Z9PShqH9n/+Rx/NYcWGp9J+/NsLmTLof/pRn9maxYsKSr/z5399C2hSgPe9571MnM0SkpeL//9N//Y+Q2Zwy6nzPZzzTkQMUChblqb/8k5cLbGoZDb7vsY8cACsMjCiN/P0/vCzQpgIZHfrij21pb8YoAiwozrz4C/+3BGLzyxw83fTkRx9MMGh7zyCvjv3Tv597CcQbt//ZD334YCtgtF1nBIz958X//49JEG9c4WRg8OknOw7uAqNtNwOCdOnW0B/+1c2CkXlDy9DW1/7Ys6ePNmC0jWYQQHrp9anXXh8aK4DMG14Ycn2nn33kgV4MqrC2s1whwPNDI+ny3/3X0kwRhLkrCgytB5/9sEd7AIPAgLaZXE1UpstTVy5e/KfLLs+XQJi7qTD5oy98/APZhgy4kE8AXKHtISOqF1fNjSsXhofGrs6vAghz1xWm4bEHmwb3oZvDjz6acaY1W7HZveVRNdekCm8SuRZtLmBxRaXx2+mlUaejw5OzRUCAuUvLJElXq1ieHTydddOpvvYjDbmu3Obarrz54uzq2WsqDk95eh6ngABzV5epNenIdx5u6PyEF3KbKZ2a95Ym6exQldnptKK1YSbfm6tYuFWuku0pTafrps7O9NYC5HqK02m+v3kz/ccfL+QbMGsKMB8ItYapro/8rhPWpklf/NPryZZGRw4lFR6/VAa8q22k9WSrgavniwLceHzl4gYcOlI8f11uOr44XNz/lY9am2b1MtUFmA/MApQOfO+nJ2xSq/D3t/CWhkxeVYolKpWUaUgELpaonnOJ9U8aXDCQc4ldP/yJbBZrejIjMJgP7HLuS76l09osxZlEbG3NmqpihKmqNYw2wIAAIxq+6uva0mRzwNQCMltB+YO+74xBG2cyK//VJLa6qmZqVBWzOYUBZOCJ73geo40zycJ/9LFl7P+gj3+2DQzaAEPCyr+8mOUeOv/pX3swCwZtgJFY/Pcp8FaB5NQXflh/YwIY0B0ZkGBh5F9vZbmn7v3gUydP7M+Bq6k2V0kor4z81UqeraT2PDH4vocz+TYqfScJULp9eWJ4sot77aRx1wPP3X9wT1M1I8BVpCork/97drGTLWf+1Mls/zPHM2S78ncys7j0+tjYXKaRe/PuvvsePdZ7pMFJRzOVqlK4XU7HJtOrE9kcyFsLYSB/9HA2bX7uyaQm3fq3CZK2BBC+5xIGmlu6Djc4d/9jvSNzJPsOdxUW0hdfXCWxWgGUstUUmKoHD2dqcr6NSkHKPbnAVG3c33VlUWkx7Sws0E91gc3dElZQOCDYEwAA0LwAnQEqzAHLAj5VJJBHI6GhoaEwuThwColpbuVXnbymLPKtYBvUXtTnOWcRyx/7iB7AFPb9hO5j/McwM9Sd5f+BxP8Aj0z/quKbAH+R/1f/XeG//Zekf2W817/J8dP9z9QP+Yf2v+/fdn8sGhr6u/9XuJfyr+jf6b7k+Qy/UMNZavNKvIwI++wLPS4FzpHxIOH0SZZ7jBnFJiTnHjkDDgUBYzbscfycoVVxyh57jBnGMO/cSV/QeXSQ350CpfJS6kMEXMWx57bg/CoeJqjDPyhq+afAgT0SVnpeMv4JFsc1moXwe3YtcpzWFP3jJunM9HwHQ8rneAsMr/ugWsyyjWcYAz3BeDKfG31Q+ejWsTOdtDbXAbeNl1JyFd/ZpIXFMfaVP2hqjcIq3p5AEFHrxaa5acxQq7Hbvg/cJ0+7qQrrq7oWt3YUzjPybovEjYQI8PF8duYHgZ6zK0obeBMp/OvR2zlYTxGzjGWe4LLwVrZJYND36JfWaEl4MVaj8uQmUOAUbDTDY1DSfiG1K3WtV3xzqxEsIcU9vRHU2Mm/l0KhFoKJ8NHzasRijVztrHCGfp9j6BFbYq5Ka5BgYKCqWH+4ZNzIgdwonw0fIedE+uMhwtADJuFxWFL0G+GyAdYNzioStSM5Ke8+OxorCqkaGMT7GNHrg1U576CaPFqT+lDi8X0cphTtZAU7iZRyTu1NJ9HCulxGeZb9poAziBx9thhRZ5UqRGbJBsVzcK9hUjWsvSjDLgt9njBd7GuNjxq0Q7QR4RMy/wjqWReIXj7W6SWEGqFL3V3DUk/9Q4PU8xLoxLhlRLGB95FVngnIQHuCCTHNySP9xVZgDoMC7NxrX8uPVYcETJ+a5PdPakB3hXVfgFN8hMCiPKRdCZNxSj5CjOAc0xV6OnOtWtUf9JHHp3dQOOrZkUT4o4MZMsmSXx9g/32Rdvi/jv2zRXjEABrdsJ0UCSo3V3o6mRBMvs96MFFfx8KxjIjkWoJtAEp216qxMY+bR6Wpju1/FHV7fJXAQg0rgoKJ8NHyLgor8jPCheuYVEr5j5GM9Ep71Yxrs19tisDaoi1Z6JT4QzKzzwSffY+JZyYFsIi6JhecMYL6JWfWiU959qUvVRDHL4RkKY1ffr6q5JUzT3oFZVW6WRithL4aPoKG+OdmvWVO2xQd6sYGCID70HaJtyw/Lm35ZXBQUT4aI/c096BWUlj6SkRlxN9VmKyJXtDwqPm1YmVT/HZ9z5qbVHzaudaJT3nyHVe9NykbftEpHOzGtEpqm8omPEpocd24EpD216RxzChMq4YuE9IK9FMlu6VZqEHvLI0kr1cFvgWxHWu/x+t8prGwGAb31DImX+F/aInR82rnZr1lPy6FQiz+P1J9R/xd8kajfTFQt6w8gSB8/6rx4KuSaVNYGCIFYvuAqsZeSmWSbBxM4qNfaWVkS0TYjdnT1K4do+sO1FCm0lJU9wkoMFFZLj5GOQ+SVkjndzymXWBn6q5ybEmBgqJuGsBeKGK/ha4I/88orVc6sKo+bWqLn2ItczEj9CEvghzCifDR81MW7+TRf4xSFZqP5Wpld9zcE/itEp6kgorVpyrqbRZ3nb+zWzcKRhWJjMHdsGL+xwLsX3AVfZ6GYtm171qQ2laJT1GBI4le+4GOrgqpHEqbznDF7aWmHAq7DvcyHMKaw3MeZtwAwmMfNqwhZHjjoMqw2velTAPNOFuwqngrVck0zcpaUdCXxbgzGXWBO2VEp7RtGjvrJy3VqfKVqsmk2xBTYn5warPwDQivogmY3/WTGAQZC6HqIakLRCBCeHKa/brMQiyWtOhlO/EHh64j0V+kNJFNYnizbeFRiSJv0uprV3q9GnuMGQB+UqIZRn5xjLPad8OVeM5a+Dk++Gfl83MFnY8SyaOZayR8H1gZIoT0UgZQ++hpMapzeHWqkV0+VEMLimtPF38CY3qjS9Bx9N/oTmydcrw//DQM9qR/+kXTaoM6g+ParhX1dfTQtoun1hlZskNtW61vYL/L6oYnFWf6AAD+/0h9/19WfrwQKxVMqUheUpdBR1koTH9Bfb5VrYu9FA0A5f43X1/a9zxpSAo1AS/gUceaBlD6xvOubOfosmFXStAZU+xKwx+6y4X2iTziBx3N9mvRstDvCbqLvo6jz9Haq0XQY3mIDdJwJZ/jdzlQXOZHGjnjU7txjO20SWV5+DARqP52FV9g8M7VwMoC67i4bA/yyo56WLNbJAUHWQuxE0pXJ9yQYjsKVrICzbMX+Modnawe9G6KWNe/QTpeW5NDEOkFGjjefm98Ej3isJbGjik79/5T3yaKGQWapbo4bv6MKN7NkWlcsA+QxvD7ZjDNV9e1Vq+C8rThHg2VkNgMESOs79SQvA0vab1RO8B9yh5Xan0rOTDywQD/nHdtpBpMbi54A+iJ2nn/zd+f6uODuUNA296Az1Cs24VZ43/+TxRHk+z07R+jhpB0OSbEmW5mWXC6QLe6uzaUxA+9xhYmikwp7SMdnwEchtltOfR0U3G23qrow658/6wDNK8wUKcRoaSavaVmz3nR1iDgqI+pC5y7Kndgp2BvBeMG0dgrGEWLwljmSsT7zXSxRPScyV/SDQGbCzgIPToDZREZ6+L66UbuzZVbVXDfFB6Bb1UMvn2t1sj+VUcBVIB0USLqLk82fsPgBCMtWeXH9g7IWE41yJWB2W7j1kh5xktwzXuHoHKKrSSWBjzw6Iv3ZY8BkcbVqXmcFwnPkvSC6OGSsClnDpTqf8Bk3+Uv1TSbWSE/8T4G6bhfoQRXYQ/+6/t3EyLBHNr1JvSevFHU5jYUIPBFXrqZFbySebK78b/KkzvgHw1CrGwbNIo8Ngbx+AO4WyEk0DRuPIyjtIyY0JotxujF/Ge8rN98ej9/dmX5jfEKfDiTsD5YgjBTIW1+7j4niwzSoCLWu84vu/mPXb+bkcDJy/sOku27q4JO+4O6liI7Shn4w3OmzG06d2rw82qpmqvrbKS66UPQO9M76FqZO0VZN+kmv5NOCw/3dp6ow1Ch3vzDUGi/7w6lv3yvuDUTagoWGSnG0Mt8B/+bcfv/6XC4z2pI59LGU3XbaMW951EaOf5yLxrbvQBzBakpK13MB2DffQJ8CimjakkeAqt8AkJZ28FFJviwMA/1T+eHLQV5jOuC8XjJpxLGBIGnb1vXv7XF+VpLnTJAH2cUs8ziEB0sgWdIaPEojijH0ZKgyAdnHs8tskZ0VH+6WH7LQ5DKR9nJpe4X4e3aoZ7Yc3X0jvBjlh2yoaOwe8cP/Lei9PaTlWXcFGA9q/O+BHbS7vVKf23itgEPpl+kE/SGBUwsJE4ghDb/340f39zil/Rc/SUD8fv+yQOHyex/Jt3ut+fjViNg3ZxgWsqGDCowFUecxrGXZCzdiKtxDh4rcIb4JNiSNxRHlox/DDjYvv4YrHOOmZZdftEysKBR7thZlHqbouDJ7lNFTCYjICiRWpfPP5jiFH5m5KGOYIJA3kSDPkZ6O5WEwZFjK+3H45Kdmg7Hu+hPOENrFs0MWUQJR9Ie4ln6Ub+sXXkw2YXqylIjj1OLRaH0P2keX8HJ4pqvnIXcqs42yjdwQN3FFvCwWD6C10M3ec/I/hlv7enzb96m174X1+BXl21T3H6nRHL+hpmnoWYQU59OnJ5b/DBAj24cx/Zq2o94oabXuzPG3/qHtUqmCeyfaZKhFlthLZY0mCw6OZhxqfPQjgokrCBp14SVaMWTZqS26OdKLxMHvq3PBg2TDXSfHs4S/tEZytiqb1U00bmvoB6O8AWvAG9m9QA+LCa4Cc6lN+qLDUOKfvXDjf4bOuPZ0nSHFkXknUFxrUG4oG5OuEO2OiSVZzePZsM0MZkL0fkB5HJ6pkslqSNI57qxRudo/8ZXv1+cBJqm3PE4cgIAJdug4c0tuybgNB7U0lscVoEQCj7Nd98Qu/Cv3HGGntvWkI8tYP0ZNBx7H8MAMI3aZpSbvG9r+WDh3yU0O7mMQ3+nQVpQuIstB3n6fwo7W/0JGa6WHSv3YZmhMeZRrugwxtJLhBwCiXfrqJ+P5H+e4tK8HHala/UThpHZrPrHeY83Zf3IHMTZNCC7WI7WzCvgf22bYzJttcKAJl7Cqyhb9f0cFe+tfo6DsHc441799zlm0YAcAX3CWG6WmgIKzmGFZOUt+sf/obJZR3vv5UtY46T3EvLrPoSCzzYGdR07PU9u3tKGoq+AUMj4yacBFiq5rIRbclDjfbnJ8Zp4dCcdzJRz6fxlk5HSO/C7N1BgWGSAUKxQIQHZo0wDfigeZL4wHp31sf3V9cGuWJq45o7EVLgajZftPlSCE4BU+YhxLPz+arSfQHrjd1SKfdyr3e7JPtsDtAz+E13R07KFKH/EoINB2EQcQXEZtdbTg3BFp5DMR7zOXkXpHRyfDG3nTxj7ItxgycQt+5ZI4L1bxLHyhEbDvuu7wFMDu6h6NSGpcX3qTxG/tzhFh0av1JTGLgcAtLArAxKVikxBDnDlqYw4bdAMd5+vicBxIwZ60IgdfnYOfwWpfHo/UKt0da8qt2B+qY9/XReJHVj/gY9mTVviiTcIWSeXcLFRHftjGmCq7mf/r1Cj/9HEvzVQZl5EZQoXSjvnijmjw7nXGhYlTGsN+YDJrap0mOs76DqjWslO0pPYdUhMfFOftJuLUNtzmYREY3TW57zBO+COmlbi/mlldXljzPsl0AmFIu6bePrjZO6jpua3fvVay5qbZcmmgh4izbcNSnP96AY4zB7QTUWsi+7vKDkNOTkRmpJ/OpqGOHzJvAPEnzkYGiydVdjOGpBhDdfz9pgZhN+/BOETk+k73+nnnsgirzx47lWcifpxeFEfzNBWR5CASPAjIMTxVjCFSWX2tjiO/wjdtbCPgrHhS3sZPi9YXR/P9Y+Ir85ncl3U9Z/6DlJDAEj3Fka73/QnwsIryUplY8gWZsp34cuv0mB8uN7g0catv0hjHYbN9dhGlb9HnOiYNI6gGK4wm3Cr9FQ9mAVRQu73XDclMKzZ4tklYUDRx15k3e2n7ZmZgtgpIFEkaj4RUuThZF/r5wuNlweMbBDxmCBoVdsUUoC90mzatAdhWGBhL5EYtsnX045d7BRzGgojDO4TOCiM9hCBSe4RrECeJZH/PUD4Pg+zeTqvnAq9WVGl1huzoXGzZySfgeCyCjb81Hw1PiBO6WGmDItw3wPLC5lvRXkXMRk/1itjeGoyYynRIN9DppCk4q4Ra128u7XLlkaZL4UNy4bxNdoR5xaR7wQn+r2C/vE1awRYaSMZtEVHOxeSj3IPTF3A2NpUgMR1IUpMs5Ttcts/DvnohSQeNXnnBg7a0zf5hfJbo4dKJyWzMFfjojBYCKj285IK2ihNlZX6cJFwrsbCtaPbwQoDqw2ONBeJxTRewXS07bNpH8A6q7pYV/NkcBVamBgqfZ9uxT8Lv1eYqa/lVpX+rwcBJ2K/J42hUV3c0t9GlKYRQPEoiUcJZNns1iY6iAOy96XUW3kqHDUpYhwgOsF4Yg7QT4me+W02xe3V/M6qeZ1VqdCju+UV17vlPumAQUz8ImA7B9Zk5te3LQ89EDqSohqRdTkbVOA4ugoezTteJj1+VYapptt1uirJNtmiWw3mOVHIe+DmdCHJ3y/F+ImChakd/lo9AB1KhJYHNWaTFFzCTPRYT0igCYy5nyP40WB4XmA9/3wCUyoG2OD/nVSEn0oU07GVZK+53U3i3iYPqWliwFGaz5t6RwanM3eAl+tDNdy9Iez+b9/FT7IoSGGQEIUKdaF0rAUBiOOIhjZ1KE+zBUuV/kwBCB5TrGW8a5wF1L4UuqJsMpqHqjh/Ft8mwZeKpVEwLt9hhG1AjanlZQmmP5mxTenhCSfl1DdArJL4zDq/SH4lqzYn25KimWU4yVc7+Kprt0afAH8D6XnkUg0X70c+yCtVy564HCGh+CD07LOBy75UtzjdZdDgJCV6b/bxdi2yIuWnK6qIoM0XLj/VsrmAB1IlCvXeFSk794266EKhC0MnOAlH3l81lmIkuRwb7zt8USPnZW9y6MWBbWJZGnv8G05YtPanUf/hn/0u8fSE53j+VPod/QhivCt1XSO2zmtAAY2AMSg+++xrv6H1ETkkMk6wdsDKYQ/csltgJHlA7OaqglTlPuMvT//LeDUuTyCNnxfOjtfRJnJSYJayY0rktkdmzXlRTXwVE/Vu06g8fH6a933Z8XLfguUT6vakAKB+LkpRH2uyBfoMVUzwlHDK+0MRmt1sCBbZExNJNxhjpUcnWuRwE2QwsDjqvSgHc567HJ6VxVeFjbOfsgaTBsqEPneNlW9roPJRFRNDFgWOoOfTNvIUX73U8Q29vLvMZ23L/6j3u32XUvVlA0f8TaqAEgY4S8KyqGAr3urJ6MriLg1f0sQdGrp0aF7uL8Ci5MJh9f4Lv6ywSX5V/nYomEyvxtbevc15lTEzVBv0tgdkB7wltiVF5yflfODj4A9+W4bB/EZAEiQkNOzf+g+nItMzgVNp/7GFdr8SvmWZJuKR0JFNik8cV1gCJjM6SgsCsk37WSgKhR+2N7MNnXOiKNagkdwwv7VdS9X61XZ972fCsnPBi6XhwZrXdvXz5X3uBVcjG8uUF7OgI+8zkoK8WShOAa/FF8Pt+6f3/IY9epAzo/7oGBXKjGbc+OhuNGtu/YUZnXj1rLMjBq3D6eviuvSX8xG8jz8y7+amhI/F2/ei//AHnIcBxMb7/oOn6+7WGjHO4CZgspCetK75vu9dgd/20ynsOtRc7m/D+etZAAAAAA==';
  // photo officielle détourée du Xiaomi Smart Humidifier 2 (645 × 1163 à l'origine, fenêtre de niveau d'eau en x 315-329, y 78-648)
  const IMG2 = 'data:image/webp;base64,UklGRuwXAABXRUJQVlA4WAoAAAAQAAAAuwEAHwMAQUxQSHwHAAAB/yckSPD/eGtEpO4jaty2jaA6W/X/D/feO0T0fwIElMvD9fbXqRepupcU0O0rR1Q0SiGbtEn+/zx07BARSeDrse5p27bDsf//u66qStJJa1kv2+Z77vf4PXvP9ATe2/sRWCNzZtu2bdtsd9JJ7vseVFRZq1Fvnud1RcQEgAjy/z8kEZGoWGXqhNlmeaNwNAEHHYDTy4CbO5xoNd2ystFopsaykTCWQQIkAYIACDlIJkSSIEgwkIwACIQIBkQAISJwGBGIGDjo255ZMHd3c3cHae5m5jSjuSMmma3KtMSc6zgVkJi+aDiaAOEA4HCgtWBNCJCghFBJCEBAhUBGJQE5ZCdGkAHDsQMzN3Mzs74ZjL1uz4c0dzenm9FobpamgooKOI4z01HElFmrycJbTXdvoAO0F9xa5nSasdxQCZB5TFUpcYAilFWpzGEcWNjrk+w5HF14z+Fd7O44BkMz79Md9ChT6qg0kQrIUc0G8syMakVrxZc6y77YhhkczlajyIQqStGyzDLNSuXQzZnpuElZRhSWw8C6uzvu3CK7W75NbmAQkGKIGPbNR0EFCYAKQSArPG8sH7djp48tLbTdmp2l5aWFjDmNNFPITNMonURndSTJMSozjUCICDHE4e7Wzna33/Ouba39nevYHrp7EgBKSsbmiQs8TR5rBdtgo8hyM6pMmabREUfInIQqgMqUEQGIA+vvce1v/BP//Mc/bPQjpLjijmuuXN7d3GGUydMkKkfynERl8sGW++bab3/+y+/86pmt3T0ZnQhASyq1I0cQgEJG/v0Pv/j60wCkEQpIPcoRKtgKmYAj6tYE9EIh9e221Ln/W4X//vvvv//++++///7777///vvvv//++++///7777///vvvv//++++///7777///vvvv//++++///7777///vvvv//++++///7777///vvvv//++++///7777///vvvv//++/8/ii/VN/ZvPFrr+GJiPUN25LdNaD2jaPWf8fZ3/lq0jvnLO943eP1bXvppkxq2+6WXvwPAYM2OSapXVM7on4YCaCYn7luVWjWhdffVkqkAiXr82mbU+kRTfuMFJEpZhafOSY1KnD/ToMpoEtceE61LVJavTiDGq3RWgmhNAi63oTIpkZ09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';
  const H35='blueair_h35i_white';
  const monitorVisibility=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
    for(const e of entries)if(e.target._config?.style===H35)e.target.toggleAttribute('offscreen',!e.isIntersecting);
  }):null;
  const STYLES = ['svg', 'smartmi', 'xiaomi2', 'mijiapro', 'switchbot_humidifier', 'switchbot_evaporative', 'switchbot_evaporative_standalone', H35];
  const SWITCHBOT_STYLES = {switchbot_humidifier:'SwitchBot Smart Humidifier (WoHumi)',switchbot_evaporative:'SwitchBot Evaporative Humidifier (Auto-refill / Plus)',switchbot_evaporative_standalone:'SwitchBot Evaporative Humidifier (Standalone)'};
  const OFF_RE = /^(off|false|0|standby|idle_off)$/i, BAD_RE = /^(unavailable|unknown|none|)$/i;
  const CLEAN_RE = /clean|nettoy|reinig|pulizia|schoon|czysz|curat|очист|clea/i, DRY_RE = /^(dry|sec|trocken|secco|droog|suchy|uscat|сух)|dry/i;

  const CSS = `
:host{display:block;height:100%}ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;
  --hm-ok:var(--appliance-ok-color,#43a047);--hm-cold:var(--appliance-cold-color,#2b9af9);--hm-warn:var(--appliance-warn-color,#ffa000);--hm-alert:var(--appliance-alert-color,#db4437);--spd:1}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.humidifying .badge{background:color-mix(in srgb,var(--hm-cold) 22%,transparent);color:var(--hm-cold)}
.target .badge{background:color-mix(in srgb,var(--hm-ok) 22%,transparent);color:var(--hm-ok)}
.dry .badge,.clean .badge{background:color-mix(in srgb,var(--hm-warn) 24%,transparent);color:var(--hm-warn)}
.lowwater .badge{background:color-mix(in srgb,var(--hm-alert) 22%,transparent);color:var(--hm-alert)}
.alert-line{display:none;margin-top:4px;font-size:12px;font-weight:600;color:var(--hm-alert);align-items:center;gap:4px}.lowwater .alert-line{display:flex}.alert-line ha-icon{--mdc-icon-size:16px}
.body{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-top:4px}
ha-card.lowwater:not(.dry):has([data-model^="switchbot_"]) :is(.mist,.pfan,.hm-evap-air){animation:none!important;opacity:0}
@media(prefers-reduced-motion:reduce) { ha-card:has([data-model^="switchbot_"]) * { animation:none!important; transition:none!important; } }
.noanim:has([data-model^="switchbot_"]) * { transition:none!important; }
svg{display:block;flex:0 1 calc(190px * var(--illus-scale,1));width:calc(190px * var(--illus-scale,1));max-width:100%;height:auto;margin:0 auto;cursor:pointer;overflow:visible}
.tiles{flex:1 1 130px;display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:6px;min-width:0}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.warn .v{color:var(--hm-alert)}
/* ---- boutons : marche / arrêt, humidité cible, modes, vitesses ---- */
.ctl{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px;margin-top:8px}.ctl.hide{display:none}
.ctl button{flex:0 1 auto;min-width:44px;display:flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:10px;padding:6px 10px;cursor:pointer;
  background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.ctl button ha-icon{--mdc-icon-size:16px}.ctl button:hover{filter:brightness(1.12)}.ctl button:disabled{opacity:.4;cursor:default;filter:none}
.ctl button.on{background:var(--hm-cold);color:#fff}
.ctl .tg{font-size:13px;font-weight:600;min-width:64px;text-align:center;color:var(--primary-text-color)}
.ctl .lbl{width:100%;text-align:center;font-size:10px;color:var(--secondary-text-color);margin-bottom:-2px}
/* ---- compact ---- */
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none;gap:4px}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}
.compact .body{flex:1 1 auto;min-height:0;flex-wrap:nowrap;gap:6px;margin-top:3px;align-items:stretch}
.compact svg{flex:1 1 0;min-width:0;width:auto;height:100%;max-width:none;margin:0}
.compact .tiles{flex:0 0 42%;grid-template-columns:1fr;gap:3px;align-content:center}
.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .l ha-icon{--mdc-icon-size:12px}.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
/* ---- illustration (repère 1023 × 1590) ---- */
.shadow{opacity:.2}
.lcd{transition:opacity .5s}.off .lcd,.unavailable .lcd{opacity:.1}
.mist{opacity:0}
.humidifying .mist{animation:hmrise calc(4s * var(--spd)) ease-out infinite}.dry .mist{animation:hmrise calc(5s * var(--spd)) ease-out infinite;opacity:0}
.mist.m2{animation-delay:calc(-1.3s * var(--spd))!important}.mist.m3{animation-delay:calc(-2.6s * var(--spd))!important}.mist.m4{animation-delay:calc(-3.5s * var(--spd))!important}
.cring{opacity:0;fill:none;stroke:#7fe9ff;stroke-width:6}.clean .cring{opacity:.9;animation:hmpulse 1.6s ease-in-out infinite}
#hmxw{fill:#4aa3ff;opacity:.9;transition:y .8s,height .8s}.lowwater #hmxw{fill:#ff5a4d;animation:hmblink 1s steps(2) infinite}
.wbar{fill:#eef2f5}.wbar.e{fill:#ffffff;opacity:.22}.lowwater .wbar:not(.e){fill:#ff5a4d;animation:hmblink 1s steps(2) infinite}
.unavailable svg{filter:grayscale(.85) opacity(.65)}
.noanim *{animation:none!important}
.pfan{transform-box:fill-box;transform-origin:center}.humidifying .pfan,.dry .pfan,.clean .pfan{animation:hmspin calc(2.4s * var(--spd)) linear infinite}
.hm-evap-air{opacity:0}.humidifying .hm-evap-air,.dry .hm-evap-air{opacity:.65;animation:hm-airflow 1.8s linear infinite}
@keyframes hm-airflow{to{stroke-dashoffset:-108}}
@keyframes hmspin{to{transform:rotate(360deg)}}
@keyframes hmrise{0%{opacity:0;transform:translateY(40px) scale(.6)}15%{opacity:.8}100%{opacity:0;transform:translateY(-260px) scale(1.7)}}
@keyframes hmpulse{50%{opacity:.3}}
@keyframes hmblink{50%{opacity:.25}}
`;

  // corps : photo détourée (smartmi) ou dessin générique, dans le repère 1023 × 1590
  const sbEvaporativeBody = (style, autoRefill) => `<defs><linearGradient id="hmsbew"><stop stop-color="#d5dade"/><stop offset=".32" stop-color="#fff"/><stop offset=".82" stop-color="#f4f5f6"/><stop offset="1" stop-color="#d3d8db"/></linearGradient><linearGradient id="hmsbet"><stop stop-color="#96999e" stop-opacity=".88"/><stop offset=".25" stop-color="#e4e8ec" stop-opacity=".8"/><stop offset=".72" stop-color="#83868b" stop-opacity=".58"/><stop offset="1" stop-color="#e8ebec" stop-opacity=".7"/></linearGradient><clipPath id="hmsbwc"><rect x="83" y="204" width="532" height="1040" rx="40"/></clipPath></defs>
      <g class="sb-detail" data-model="${style}" data-view="angled"><path d="M70 134Q70 90 260 75H936Q978 75 978 123V1444L791 1550H70Z" fill="#e7eaed" stroke="#c6cdd3" stroke-width="6"/><path d="M621 143L978 123V1444L621 1548Z" fill="#e0e3e6" stroke="#c0c7cb" stroke-width="5"/><path d="M70 134Q77 96 260 75H936Q972 78 978 123L621 143Z" fill="#f2f4f5" stroke="#c6ccd0" stroke-width="5"/><path d="M70 134Q332 121 621 143V1548Q326 1552 70 1534Z" fill="url(#hmsbew)" stroke="#c6cdd3" stroke-width="5"/>
      <rect x="83" y="204" width="532" height="1040" rx="40" fill="url(#hmsbet)" stroke="#bfc8cc" stroke-width="4"/><rect id="hmxw" x="83" y="1244" width="532" height="0" opacity=".3" clip-path="url(#hmsbwc)" data-y="204" data-h="1040"/><path d="M246 240H450" stroke="#fff" stroke-width="7"/><text x="349" y="277" fill="#fff" text-anchor="middle" font-size="32" font-family="sans-serif">MAX</text><path d="M136 1540Q135 1484 177 1484H470Q510 1484 510 1545Z" fill="#6a6d72"/>
      <g stroke="#a9b3b9" stroke-width="5" fill="none" opacity=".55">${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${350+i*45} ${90+i}l170 37"/>`).join('')}</g><path d="M621 1242L976 1165M620 144V1546" fill="none" stroke="#bec1c4" stroke-width="4"/>
      <path d="M128 221V1215M572 226V1214" stroke="white" stroke-width="19" opacity=".29"/>
      <ellipse cx="282" cy="116" rx="49" ry="11" fill="#bebfc1" stroke="white" stroke-width="6"/>
      ${autoRefill?`<g class="hm-refill-port" data-physical="auto-refill"><path d="M662 1323L897 1298V1419L662 1482Z" fill="#eef0f1" stroke="#c7c9ca" stroke-width="5"/><path d="M679 1344L872 1321V1349L679 1386Z" fill="#282b30" stroke="#777d82" stroke-width="4"/><path d="M701 1425L856 1389V1418L701 1458Z" fill="#d4d7da" stroke="#c1c4c6" stroke-width="3"/></g>`:''}<text x="798" y="1150" fill="#adb6bd" font-size="38" text-anchor="middle" font-family="sans-serif">SwitchBot</text><g class="hm-evap-air" stroke="#81b7d0" fill="none" stroke-width="16" stroke-linecap="round" stroke-dasharray="24 30"><path d="M240 83Q188 7 218 -108M440 76Q410 -10 447 -124M640 83Q667 -10 635 -115"/></g></g>`;
  const BODY = {
    // WoHumi: tall ultrasonic unit with 3.5 L removable tank and 360° outlet.
    switchbot_humidifier: () => `<defs><linearGradient id="hmsbw"><stop stop-color="#d2d8dd"/><stop offset=".3" stop-color="#fff"/><stop offset=".75" stop-color="#f7f8f9"/><stop offset="1" stop-color="#d0d5da"/></linearGradient><linearGradient id="hmsbt"><stop stop-color="#171d23"/><stop offset=".28" stop-color="#78828a"/><stop offset=".63" stop-color="#343e47"/><stop offset="1" stop-color="#192026"/></linearGradient><clipPath id="hmsbwc"><path d="M156 160Q166 86 512 84Q858 86 868 160Q934 584 912 1052Q510 1105 111 1052Q90 584 156 160Z"/></clipPath></defs>
      <g class="sb-detail" data-model="switchbot_humidifier" data-view="angled">
      <path d="M156 160Q166 86 512 84Q858 86 868 160Q934 584 912 1052Q510 1105 111 1052Q90 584 156 160Z" fill="url(#hmsbt)" stroke="#60696f" stroke-width="7"/><rect id="hmxw" x="80" y="1055" width="864" height="0" opacity=".35" clip-path="url(#hmsbwc)" data-y="175" data-h="880"/><path d="M427 158H592L623 1025Q536 1045 406 1025Z" fill="url(#hmsbw)" opacity=".24"/>
      <path d="M167 200Q489 253 861 197M128 965Q490 1024 896 965" stroke="#dce3e8" fill="none" opacity=".3" stroke-width="6"/>
      <path d="M211 202Q152 652 170 989L199 992Q183 640 246 204Z" fill="#fff" opacity=".22"/>
      <path d="M825 214Q875 616 856 959" fill="none" stroke="#fff" opacity=".25" stroke-width="7"/>
      <ellipse cx="512" cy="126" rx="354" ry="57" fill="url(#hmsbw)" stroke="#aab5bc" stroke-width="6"/>
      <ellipse cx="512" cy="117" rx="303" ry="42" fill="#edeeef" stroke="#c7c8c9" stroke-width="5"/>
      <ellipse cx="512" cy="112" rx="91" ry="17" fill="#36373a" stroke="#c6c7ce" stroke-width="7"/>
      <path d="M111 1052Q512 1100 912 1052L898 1440Q512 1515 126 1440Z" fill="url(#hmsbw)" stroke="#cad1d5" stroke-width="5"/><path d="M114 1058Q512 1100 910 1058" stroke="#f7f9fa" stroke-width="5" fill="none"/><circle cx="512" cy="1257" r="49" fill="#eef2f4" stroke="#acb8c1" stroke-width="8"/><path d="M512 1225v25M490 1240a30 30 0 1 0 44 0" stroke="#82959f" stroke-width="6" fill="none" stroke-linecap="round"/><text x="512" y="1032" text-anchor="middle" fill="#a9b2b7" font-size="36" font-family="sans-serif">SwitchBot</text></g>`,
    // Tall translucent reservoir, white rectangular shell; mist-free airflow only.
    switchbot_evaporative: () => sbEvaporativeBody('switchbot_evaporative',true),
    switchbot_evaporative_standalone: () => sbEvaporativeBody('switchbot_evaporative_standalone',false),
    smartmi: () => `<image href="${IMG}" x="0" y="0" width="1023" height="1590"/>`,
    // Xiaomi Smart Humidifier 2 : photo mise à la hauteur du repère, fenêtre verticale de niveau d'eau qui se remplit en bleu
    xiaomi2: () => { const k = 1590 / 1163, x0 = (1023 - 645 * k) / 2, wx = x0 + 315 * k, ww = 14 * k, wy = 78 * k, wh = 570 * k;
      return `<image href="${IMG2}" x="${x0.toFixed(1)}" y="0" width="${(645 * k).toFixed(1)}" height="1590"/>
      <clipPath id="hmxc"><rect x="${wx.toFixed(1)}" y="${wy.toFixed(1)}" width="${ww.toFixed(1)}" height="${wh.toFixed(1)}" rx="${(ww / 2).toFixed(1)}"/></clipPath>
      <rect id="hmxw" clip-path="url(#hmxc)" x="${wx.toFixed(1)}" y="${(wy + wh).toFixed(1)}" width="${ww.toFixed(1)}" height="0" data-y="${wy.toFixed(1)}" data-h="${wh.toFixed(1)}"/>`; },
    // Mijia Smart Evaporative Humidifier Pro : cylindre vu un peu de dessus (dessus = ellipse rx 340 / ry 140),
    // grille du ventilateur qui tourne, écran rond au centre (humidité), bande micro-perforée, fenêtre de niveau d'eau en façade
    mijiapro: () => {
      const cx = 512, R = 340, RY = 140, top = 200, bot = 1420, sq = RY / R;
      // cercle horizontal à la hauteur h, moitié avant (ligne de couture)
      const arc = (h) => `M${cx - R} ${h}A${R} ${RY} 0 0 0 ${cx + R} ${h}`;
      // micro-perforations posées sur le cylindre (plus serrées vers les bords)
      let dots = '';
      for (let j = 0, h = 520; h <= 770; j++, h += 26)
        for (let a = -84 + (j % 2) * 2.4; a <= 84; a += 4.8) {
          const t = a * Math.PI / 180, k = Math.cos(t);
          dots += `<ellipse cx="${(cx + R * Math.sin(t)).toFixed(1)}" cy="${(h + RY * k).toFixed(1)}" rx="${(5 * k + .6).toFixed(1)}" ry="5"/>`;
        }
      // pales du ventilateur dans le repère du cercle (avant écrasement vertical)
      const blades = [...Array(40)].map((_, i) => `<path d="M128 0Q210 -26 282 -62" transform="rotate(${i * 9})"/>`).join('');
      const wy = 1110, wh = 340, ww = 26, wx = cx - ww / 2;
      return `<defs><linearGradient id="hmpb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9dee3"/><stop offset=".18" stop-color="#f3f5f7"/><stop offset=".55" stop-color="#ffffff"/><stop offset=".9" stop-color="#e9edf0"/><stop offset="1" stop-color="#d3d9de"/></linearGradient>
        <radialGradient id="hmpg" cx=".5" cy=".5" r=".5"><stop offset=".45" stop-color="#b9c1c8"/><stop offset="1" stop-color="#d7dce1"/></radialGradient></defs>
      <path d="M${cx - R} ${top}V${bot}A${R} ${RY} 0 0 0 ${cx + R} ${bot}V${top}Z" fill="url(#hmpb)" stroke="#d3d9df" stroke-width="5"/>
      <path d="${arc(bot - 34)}" fill="none" stroke="#cfd5db" stroke-width="4"/>
      <path d="${arc(505)}" fill="none" stroke="#dfe4e8" stroke-width="3"/><path d="${arc(790)}" fill="none" stroke="#d5dbe0" stroke-width="4"/><path d="${arc(794)}" fill="none" stroke="#fff" stroke-width="3" opacity=".9"/>
      <g fill="#8c959d" opacity=".75">${dots}</g>
      <!-- logo Mijia -->
      <path d="M${cx - 16} ${top + RY + 92}V${top + RY + 74}L${cx} ${top + RY + 62}L${cx + 16} ${top + RY + 74}V${top + RY + 92}Z" fill="none" stroke="#b5bdc4" stroke-width="4" stroke-linejoin="round"/>
      <!-- fenêtre de niveau d'eau -->
      <rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" rx="${ww / 2}" fill="#e6eaee" stroke="#cdd4da" stroke-width="3"/>
      <clipPath id="hmxc"><rect x="${wx + 5}" y="${wy + 5}" width="${ww - 10}" height="${wh - 10}" rx="${(ww - 10) / 2}"/></clipPath>
      <rect id="hmxw" clip-path="url(#hmxc)" x="${wx + 5}" y="${wy + wh - 5}" width="${ww - 10}" height="0" data-y="${wy + 5}" data-h="${wh - 10}"/>
      <!-- dessus : rebord, grille et ventilateur, écran rond -->
      <ellipse cx="${cx}" cy="${top}" rx="${R}" ry="${RY}" fill="#f6f7f8" stroke="#d5dbe0" stroke-width="5"/>
      <g transform="translate(${cx} ${top + 4}) scale(1 ${sq.toFixed(3)})">
        <circle r="290" fill="url(#hmpg)"/>
        <clipPath id="hmpc"><circle r="286"/></clipPath>
        <g clip-path="url(#hmpc)"><g class="pfan" fill="none" stroke="#f7f8f9" stroke-width="10" stroke-linecap="round">${blades}<circle r="286" stroke="none"/></g></g>
        <circle r="290" fill="none" stroke="#c9d0d6" stroke-width="5"/>
        <circle r="122" fill="#fbfcfc" stroke="#dde2e6" stroke-width="5"/>
      </g>
      <circle cx="${cx - 44}" cy="${top + RY - 11}" r="6" fill="none" stroke="#b5bdc4" stroke-width="3"/><circle cx="${cx + 44}" cy="${top + RY - 11}" r="6" fill="none" stroke="#b5bdc4" stroke-width="3"/>
      <g class="lcd" fill="#5d6b77" font-family="Roboto,Arial,sans-serif" text-anchor="middle">
        <text id="hmpv" x="0" y="72" font-size="104" transform="translate(${cx} ${top + 4}) scale(1 ${sq.toFixed(3)})">--</text>
        <circle cx="${cx - 26}" cy="${top - 30}" r="4"/><circle cx="${cx}" cy="${top - 30}" r="4"/><circle cx="${cx + 26}" cy="${top - 30}" r="4"/>
      </g>`;
    },
    svg: () => `<defs><linearGradient id="hmb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e3e7eb"/><stop offset=".12" stop-color="#fbfcfd"/><stop offset=".85" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe3e8"/></linearGradient>
      <linearGradient id="hmt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset="1" stop-color="#dde2e7"/></linearGradient></defs>
      <rect x="0" y="0" width="1023" height="1560" rx="70" fill="url(#hmb)" stroke="#d3d9df" stroke-width="5"/>
      <rect x="40" y="36" width="943" height="110" rx="50" fill="url(#hmt)"/><rect x="101" y="51" width="810" height="66" rx="30" fill="#dfe4e9"/><rect x="101" y="51" width="810" height="14" rx="7" fill="#000" opacity=".1"/>
      <path d="M2 930H1021" stroke="#cfd5db" stroke-width="5"/><path d="M2 937H1021" stroke="#fff" stroke-width="4" opacity=".9"/>
      <rect x="150" y="1546" width="110" height="44" rx="20" fill="#e6eaee" stroke="#cfd5db" stroke-width="4"/><rect x="763" y="1546" width="110" height="44" rx="20" fill="#e6eaee" stroke="#cfd5db" stroke-width="4"/>
      <rect x="209" y="324" width="604" height="98" rx="49" fill="url(#hmlcd)"/>
      <circle cx="259" cy="372" r="30" fill="none" stroke="#8d949b" stroke-width="3"/><circle cx="259" cy="372" r="7" fill="none" stroke="#8d949b" stroke-width="3"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => `<line x1="259" y1="348" x2="259" y2="341" stroke="#8d949b" stroke-width="3" transform="rotate(${k * 45} 259 372)"/>`).join('')}
      <circle cx="763" cy="372" r="30" fill="none" stroke="#8d949b" stroke-width="3"/>`,
  };

  // Orthographic front, only the actual front face. Refill port is on the side
  // and therefore stays visible in the optional angled portrait only.
  const sbFrontBody = style => {
    const evap=style.startsWith('switchbot_evaporative');
    const x=evap?160:111,w=evap?703:802;
    return `<defs><linearGradient id="hmsbfrontwhite"><stop stop-color="#c9cfd1"/><stop offset=".2" stop-color="#fdfdfd"/><stop offset=".55" stop-color="#f4f5f5"/><stop offset="1" stop-color="#d8dbdc"/></linearGradient><linearGradient id="hmsbfronttank"><stop stop-color="${evap?'#a9adb3':'#202831'}"/><stop offset=".3" stop-color="${evap?'#dedfe3':'#79828a'}"/><stop offset=".72" stop-color="${evap?'#a6aab0':'#3b454d'}"/><stop offset="1" stop-color="${evap?'#d0d4d8':'#202831'}"/></linearGradient><clipPath id="hmsbwc">${evap?`<rect x="${x+14}" y="205" width="${w-28}" height="1040" rx="36"/>`:'<path d="M156 155Q160 110 202 110H820Q862 110 866 155Q929 584 912 1055H111Q94 584 156 155Z"/>'}</clipPath></defs><g class="sb-detail" data-model="${style}" data-view="front">${evap?
      `<rect x="${x}" y="110" width="${w}" height="1435" rx="42" fill="url(#hmsbfrontwhite)" stroke="#c3c9cc" stroke-width="7"/><path d="M${x+15} 188H${x+w-15}" stroke="#bfc6c9" stroke-width="5"/><rect x="${x+14}" y="205" width="${w-28}" height="1040" rx="36" fill="url(#hmsbfronttank)" stroke="#bec6ca" stroke-width="5"/><rect id="hmxw" x="${x+14}" y="1245" width="${w-28}" height="0" opacity=".35" clip-path="url(#hmsbwc)" data-y="205" data-h="1040"/><path d="M${x+70} 239V1208M${x+w-70} 239V1208" stroke="#fff" stroke-width="19" opacity=".3"/><path d="M400 240H623" stroke="#fff" stroke-width="7"/><text x="512" y="275" fill="#fff" font-size="32" font-family="sans-serif" text-anchor="middle">MAX</text><path d="M${x+15} 1248H${x+w-15}" stroke="#c3c9cc" stroke-width="5"/><path d="M322 1543Q322 1486 361 1486H662Q701 1486 701 1543Z" fill="#686a6e"/><g class="hm-evap-air" stroke="#81b7d0" fill="none" stroke-width="16" stroke-linecap="round" stroke-dasharray="24 30"><path d="M300 109Q248 7 278 -108M512 109Q482 -10 519 -124M724 109Q751 -10 719 -115"/></g>`
      :`<path d="M156 155Q160 110 202 110H820Q862 110 866 155Q929 584 912 1055H111Q94 584 156 155Z" fill="url(#hmsbfronttank)" stroke="#626c72" stroke-width="7"/><rect id="hmxw" x="125" y="1055" width="774" height="0" opacity=".35" clip-path="url(#hmsbwc)" data-y="155" data-h="900"/><path d="M166 150H856L850 109Q846 89 811 89H211Q176 89 172 109Z" fill="url(#hmsbfrontwhite)" stroke="#b1bac0" stroke-width="5"/><path d="M200 187Q152 652 170 989M823 187Q871 652 851 989" fill="none" stroke="#fff" stroke-width="16" opacity=".2"/><path d="M111 1055H912L898 1440Q895 1465 867 1467H158Q130 1465 126 1440Z" fill="url(#hmsbfrontwhite)" stroke="#cad1d5" stroke-width="5"/><circle cx="512" cy="1257" r="49" fill="#eef2f4" stroke="#acb8c1" stroke-width="8"/><path d="M512 1225v25M490 1240a30 30 0 1 0 44 0" stroke="#82959f" stroke-width="6" fill="none" stroke-linecap="round"/><text x="512" y="1032" text-anchor="middle" fill="#a9b2b7" font-size="36" font-family="sans-serif">SwitchBot</text>`}</g>`;
  };
  const SVG = (style, label, view) => `<svg viewBox="-40 -250 1103 1890" role="img" aria-label="${esc(label)}"><defs>
    <linearGradient id="hmlcd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#25272b"/><stop offset=".5" stop-color="#0d0e10"/><stop offset="1" stop-color="#050506"/></linearGradient>
    <filter id="hmblur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter></defs>
    <ellipse class="shadow" cx="511" cy="${style === 'switchbot_humidifier' ? 1470 : 1590}" rx="470" ry="26" fill="#000"/>
    ${Object.hasOwn(SWITCHBOT_STYLES,style)&&view!=='angled'?sbFrontBody(style):(BODY[style] || BODY.svg)()}
    <!-- brume : monte de l'ouverture du dessus -->
    <g${style.startsWith('switchbot_evaporative') ? ' display="none"' : ''} filter="url(#hmblur)" fill="#8fc2e8"><ellipse class="mist m1" cx="330" cy="90" rx="95" ry="48"/><ellipse class="mist m2" cx="520" cy="80" rx="110" ry="50"/><ellipse class="mist m3" cx="700" cy="92" rx="95" ry="46"/><ellipse class="mist m4" cx="450" cy="86" rx="80" ry="42"/></g>
    <!-- écran LCD redessiné : humidité, wifi, barre d'eau, vitesse, mode (le Xiaomi Smart Humidifier 2 n'a pas d'écran) -->
    <g${style === 'xiaomi2' || style === 'mijiapro' || Object.hasOwn(SWITCHBOT_STYLES,style) ? ' display="none"' : ''}>
    <rect x="322" y="334" width="400" height="76" rx="14" fill="url(#hmlcd)"/>
    <g class="lcd" fill="#f4f7f9">
      <text id="hmv" x="362" y="394" font-size="68" font-family="Roboto,Arial,sans-serif" font-weight="300" letter-spacing="-2">--</text>
      <text x="452" y="394" font-size="30" font-family="Roboto,Arial,sans-serif" font-weight="300">%</text>
      <rect x="486" y="346" width="6" height="52" rx="3" fill="#3ddc5a"/>
      <g transform="translate(523 366)" fill="none" stroke="#f4f7f9" stroke-width="4" stroke-linecap="round"><path d="M-17 -6a24 24 0 0 1 34 0"/><path d="M-10 2a14 14 0 0 1 20 0"/><circle cx="0" cy="11" r="2.4" fill="#f4f7f9"/></g>
      <path d="M514 384h10v14a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3z" fill="none" stroke="#f4f7f9" stroke-width="3"/>
      <g id="hmw">${[...Array(20)].map((_, k) => `<rect class="wbar e" x="${536 + k * 5.2}" y="385" width="3" height="14"/>`).join('')}</g>
      <text id="hmf" x="618" y="378" font-size="52" font-family="Roboto,Arial,sans-serif" font-weight="300" text-anchor="middle">A</text>
      <text id="hmm" x="690" y="372" font-size="24" font-family="Roboto,Arial,sans-serif" font-weight="600" text-anchor="middle" fill="#ffb74d"></text>
    </g>
    <!-- bouton Clean : tourne pendant le nettoyage -->
    <circle class="cring" cx="763" cy="372" r="34"/></g>
  </svg>`;

  const TILES = [['humidity', 'mdi:water-percent', 'show_humidity'], ['target', 'mdi:target', 'show_target'], ['temperature', 'mdi:thermometer', 'show_temperature'],
    ['tank', 'mdi:water', 'show_tank'], ['fan', 'mdi:fan', 'show_fan']];

  class ApplianceHumidifierCard extends HTMLElement {
    // option `device` (see core/device.js)
    static deviceRules(c) {
      if(c?.style===H35)return null;
      return {
        entity: 'humidifier', humidity: '$humidity', temperature: '$temperature', water_level: 'sensor:water_level', low_water: 'binary_sensor:water_lacks|no_water|is_water_shortage',
      };
    }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      return { entity: ids.find((i) => /^humidifier\./.test(i) && !/dehum|deshum/i.test(i)) || '' };
    }
    connectedCallback(){if(this._c?.style===H35)monitorVisibility?.observe(this);}
    disconnectedCallback(){monitorVisibility?.unobserve(this);}
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { style: 'svg', water_low: 20, target_step: 5, show_controls: true, ...Object.fromEntries(TILES.map(([, , o]) => [o, true])), ...c };
      if(c.style===H35&&this.isConnected)monitorVisibility?.observe(this);
      else if(this._c.style!==H35){monitorVisibility?.unobserve(this);this.removeAttribute('offscreen');}
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && (this._c.style===H35 || window.applianceChanged(this, h, this._c)); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !BAD_RE.test(String(s.state)) && !/^unavailable$/i.test(String(s.state)); }
    _dom(id) { return id ? String(id).split('.')[0] : ''; }
    _val(id, attr) { const s = this._st(id); if (!this._ok(s)) return NaN; const v = parseFloat(String(attr ? s.attributes[attr] : s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _unit(id, d) { const s = this._st(id); return String((s && s.attributes && s.attributes.unit_of_measurement) || d).trim(); }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _said(id, attr) { const s = this._st(id); try { return this._dom(id) === 'humidifier' ? this._hass.formatEntityAttributeValue(s, attr) : this._hass.formatEntityState(s); } catch (e) { return ''; } }
    _style() { return STYLES.includes(this._c.style) ? this._c.style : 'svg'; }
    _main() { return this._c.entity || this._c.switch || ''; }

    // options d'une entité de sélection (select, input_select, fan, humidifier) et option active
    _opts(id) {
      const s = this._st(id); if (!s) return [];
      const a = s.attributes || {}, d = this._dom(id);
      return (d === 'select' || d === 'input_select' ? a.options : d === 'fan' ? a.preset_modes : d === 'humidifier' ? a.available_modes : []) || [];
    }
    _cur(id) {
      const s = this._st(id); if (!this._ok(s)) return '';
      const a = s.attributes || {}, d = this._dom(id);
      return String(d === 'fan' ? a.preset_mode ?? '' : d === 'humidifier' ? a.mode ?? '' : s.state);
    }
    // entité des modes : option mode, sinon l'entité humidifier elle-même
    _modeId() { const c = this._c; return c.mode || (this._dom(c.entity) === 'humidifier' ? c.entity : ''); }
    _fanId() { return this._c.fan_speed || ''; }
    _pick(id, opt) {
      if(this._c.style===H35)return;
      if (!this._hass || !id) return;
      if (Object.hasOwn(SWITCHBOT_STYLES,this._style()) && (!this._ok(this._st(id))||this._compute().st==='unavailable'||!this._opts(id).includes(opt))) return;
      const d = this._dom(id), svc = { select: ['select', 'select_option', { option: opt }], input_select: ['input_select', 'select_option', { option: opt }],
        fan: ['fan', 'set_preset_mode', { preset_mode: opt }], humidifier: ['humidifier', 'set_mode', { mode: opt }] }[d];
      if (svc) this._hass.callService(svc[0], svc[1], { entity_id: id, ...svc[2] });
    }
    _power() {
      if(this._c.style===H35)return;
      const id = this._c.switch || this._c.entity; if (!this._hass || !id) return;
      if (Object.hasOwn(SWITCHBOT_STYLES,this._style()) && (!this._ok(this._st(id))||this._compute().st==='unavailable')) return;
      this._hass.callService('homeassistant', 'toggle', { entity_id: id });
    }
    // humidité cible : number / input_number ; à défaut l'attribut humidity de l'entité humidifier
    _setTarget(v) {
      if(this._c.style===H35)return;
      const c = this._c; if (!this._hass) return;
      if (Object.hasOwn(SWITCHBOT_STYLES,this._style()) && !this._sbTargetReady(this._compute().tgt)) return;
      const t = c.target_humidity, d = this._dom(t);
      const lo = this._lim('min'), hi = this._lim('max'); v = Math.max(lo, Math.min(hi, Math.round(v)));
      if (t && (d === 'number' || d === 'input_number')) this._hass.callService(d, 'set_value', { entity_id: t, value: v });
      else if (this._dom(c.entity) === 'humidifier') this._hass.callService('humidifier', 'set_humidity', { entity_id: c.entity, humidity: v });
    }
    _lim(k) {
      const t = this._st(this._c.target_humidity), e = this._st(this._c.entity), a = (t && t.attributes) || {}, b = (e && e.attributes) || {};
      const v = Number(a[k] ?? b[`${k}_humidity`] ?? NaN);
      return isFinite(v) ? v : k === 'min' ? 30 : 80;
    }
    _sbTargetReady(value) {
      const c = this._c;
      const id = ['number','input_number'].includes(this._dom(c.target_humidity)) ? c.target_humidity : c.entity;
      return Number.isFinite(value) && (!c.entity||this._ok(this._st(c.entity))) && this._ok(this._st(id)) && (!c.target_humidity || this._ok(this._st(c.target_humidity)));
    }
    _targetCtl() {
      const c = this._c;
      return !!(c.target_humidity && ['number', 'input_number'].includes(this._dom(c.target_humidity))) || this._dom(c.entity) === 'humidifier';
    }

    _compute() {
      const c = this._c, e = this._st(c.entity), sw = this._st(c.switch), a = (e && e.attributes) || {};
      const sb=Object.hasOwn(SWITCHBOT_STYLES,this._style());
      const mainOk = sb ? (!!c.entity||!!c.switch) && (!c.entity||this._ok(e)) && (!c.switch||this._ok(sw)) : this._ok(e)||this._ok(sw);
      const stateOf = (s) => (this._ok(s) ? String(s.state).toLowerCase() : '');
      const swS = stateOf(sw), eS = stateOf(e);
      const on = swS ? !OFF_RE.test(swS) : eS ? !OFF_RE.test(eS) : false;
      const reading = v => !sb ? isFinite(Number(v)) : this._ok(e) && (typeof v === 'number' || typeof v === 'string' && v.trim()) && Number(v) >= 0 && Number(v) <= 100;
      const percentSensor=id=>{const o=this._st(id),u=String(o?.attributes?.unit_of_measurement||'').trim(),raw=o?.state,v=typeof raw==='number'||typeof raw==='string'&&raw.trim()?Number(raw):NaN;return this._ok(o)&&(!u||u==='%')&&v>=0&&v<=100?v:NaN;};
      const hum = sb&&c.humidity?percentSensor(c.humidity):!isNaN(this._val(c.humidity)) ? this._val(c.humidity) : reading(a.current_humidity) ? Number(a.current_humidity) : NaN;
      const tgt = sb&&c.target_humidity?percentSensor(c.target_humidity):!isNaN(this._val(c.target_humidity)) ? this._val(c.target_humidity) : reading(a.humidity) ? Number(a.humidity) : NaN;
      const mode = this._cur(this._modeId()).toLowerCase(), action = String(a.action || '').toLowerCase();
      const fanTxt = this._cur(this._fanId());
      const water = sb?percentSensor(c.water_level):this._val(c.water_level), lowS = this._st(c.low_water);
      const lowKnown=this._ok(lowS)&&/^(on|off|true|false|low|empty|vide|bas|ok|normal)$/i.test(String(lowS.state));
      const wl = Number(c.water_low) > 0 ? Number(c.water_low) : 20;
      const low = (this._ok(lowS) && /^(on|true|low|empty|vide|bas)$/i.test(String(lowS.state))) || (!isNaN(water) && water <= wl);
      const lg = !!this._lgOwn; // LG: "air_clean" cleans the air of the room, the appliance has no cleaning mode
      let st = !mainOk ? 'unavailable' : !on ? 'off' : (lg ? /^air.?clean$/ : CLEAN_RE).test(mode) ? 'clean' : !lg && DRY_RE.test(mode) ? 'dry'
        : action === 'idle' || (!isNaN(hum) && !isNaN(tgt) && hum >= tgt) ? 'target' : 'humidifying';
      if (st === 'unavailable' || st === 'off') { /* pas d'alerte réservoir quand l'appareil est éteint */ }
      // A power report or humidity target does not establish mist or airflow.
      if (sb && mainOk && on) {
        st = !this._ok(e) ? 'powered' : action === 'humidifying' ? 'humidifying' : action === 'drying' && this._style().startsWith('switchbot_evaporative') ? 'dry' : action === 'idle' ? 'idle' : 'powered';
      }
      return { st, on: on && mainOk, hum, tgt, mode, fanTxt, water, low: low && st !== 'unavailable' && (!sb||st!=='off'), lowReport:low, lowKnown, temp: this._val(c.temperature) };
    }

    // lettre de la vitesse affichée sur l'écran : A (auto), 1, 2, 3
    _fanLetter(t) {
      const s = String(t || '').toLowerCase().trim(); if (!s) return '';
      if (/auto/.test(s)) return 'A';
      const n = s.match(/\d+/); if (n) return n[0];
      return /low|bas|nuit|night|sleep|silent|min/.test(s) ? '1' : /med|moy|mid/.test(s) ? '2' : /high|haut|max|turbo/.test(s) ? '3' : s.charAt(0).toUpperCase();
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="hmtitle"></div><div class="badge" id="hmbadge"></div></div>
        <div class="alert-line"><ha-icon icon="mdi:water-alert-outline"></ha-icon><span id="hmalert"></span></div>
        <div class="body">${SVG(this._style(), this._c.name || this._t('name'), this._c.view)}
          <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
        </div>
        <div class="ctl" id="hmmain"><button id="hmpw"><ha-icon icon="mdi:power"></ha-icon><span></span></button>
          <button id="hmdn" aria-label="-"><ha-icon icon="mdi:minus"></ha-icon></button><span class="tg" id="hmtg"></span><button id="hmup" aria-label="+"><ha-icon icon="mdi:plus"></ha-icon></button></div>
        <div class="ctl" id="hmmodes"></div><div class="ctl" id="hmfans"></div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity || this._c.humidity || this._c.switch));
      if (window.applianceLgArt) window.applianceLgArt(this, 'humidifier', this._c, root.querySelector('.body svg')); // LG: drawing in the file of the LG models
      root.getElementById('hmpw').addEventListener('click', () => this._power());
      root.getElementById('hmdn').addEventListener('click', () => { const v = this._compute().tgt; this._setTarget((isNaN(v) ? this._lim('min') + (this._lim('max') - this._lim('min')) / 2 : v) - (Number(this._c.target_step) || 5)); });
      root.getElementById('hmup').addEventListener('click', () => { const v = this._compute().tgt; this._setTarget((isNaN(v) ? this._lim('min') : v) + (Number(this._c.target_step) || 5)); });
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const c = this._c; this._more({ humidity: c.humidity || c.entity, target: c.target_humidity || c.entity, temperature: c.temperature, tank: c.water_level || c.low_water, fan: c.fan_speed }[el.dataset.k] || c.entity);
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    // une rangée de boutons (modes ou vitesses) : le bouton de l'option active est allumé
    _row(el, id, label, fmt) {
      const opts = this._opts(id), cur = this._cur(id);
      el.classList.toggle('hide', !opts.length || this._c.show_controls === false);
      el.replaceChildren();
      if (!opts.length) return;
      const lb = document.createElement('div'); lb.className = 'lbl'; lb.textContent = label; el.appendChild(lb);
      opts.forEach((o) => {
        const b = document.createElement('button'); b.textContent = fmt(o); b.className = String(o).toLowerCase() === cur.toLowerCase() ? 'on' : '';
        b.disabled = !this._ok(this._st(id)) || (Object.hasOwn(SWITCHBOT_STYLES,this._style()) && this._compute().st==='unavailable'); b.addEventListener('click', () => this._pick(id, o)); el.appendChild(b);
      });
    }

    _renderH35(){
      const c=this._c,h=this._hass,id=c.entity,s=h.states?.[id],a=s?.attributes||{};
      const reg=h.entities?.[id],d=h.devices?.[reg?.device_id],devices=[c.device].flat().filter(Boolean);
      const valid=/^humidifier\.[a-z0-9_]+$/.test(id)&&s&&(!reg?.platform||reg.platform==='ha_blueair')&&
        (!devices.length||devices.includes(reg?.device_id))&&(!d?.manufacturer||String(d.manufacturer).toLowerCase()==='blueair')&&
        (!d?.model||['Blueair Humidifier H35i','H35i','112693'].includes(d.model))&&(!d?.model_id||d.model_id==='112693')&&
        (!a.device_class||a.device_class==='humidifier')&&(!a.unit_of_measurement||a.unit_of_measurement==='%');
      const state=!valid?'unavailable':a.assumed_state||a.restored?'unknown':['on','off','unavailable'].includes(s.state)?s.state:'unknown';
      const root=this.shadowRoot||this.attachShadow({mode:'open'});
      if(!this._built){
        const angle=c.view==='angled',r=angle?11:1;
        root.innerHTML=`<style>
          ha-card{display:block;padding:12px;color:var(--primary-text-color);overflow-wrap:anywhere}
          header,div{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}
          span{font-size:12px}span::before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:currentColor;margin-right:5px}
          [data-state=on] span::before{background:#27bdac}
          @keyframes h35-report{50%{opacity:.45}}
          @media(prefers-reduced-motion:no-preference){:host(:not([offscreen])) .motion[data-state=on] span::before{animation:h35-report 2s ease-in-out infinite}}
          svg{display:block;width:100%;max-height:210px;margin:4px auto}
          div{padding:6px;background:rgba(128,128,128,.1);border-radius:8px;margin-top:4px;font-size:13px}
          .compact{padding:7px;font-size:12px}.compact svg{max-height:132px}.compact div{font-size:12px;padding:4px}
          [hidden]{display:none}
        </style><ha-card><header><strong></strong><span role="status"></span></header>
        <svg data-model="blueair_h35i_white" data-view="${angle?'angled':'front'}" viewBox="0 0 220 176" role="img" aria-label="Blueair H35i">
          <defs>
            <linearGradient id="h35-case"><stop stop-color="#b8bec4"/><stop offset=".21" stop-color="#fff"/><stop offset=".62" stop-color="#eceef0"/><stop offset="1" stop-color="#bcc1c6"/></linearGradient>
            <pattern id="h35-holes" width="4" height="3" patternUnits="userSpaceOnUse"><path d="M0 1h2m0 1.5h2" stroke="#747f88" stroke-width=".8"/></pattern>
          </defs>
          <ellipse cx="110" cy="165" rx="51" ry="4" opacity=".18"/>
          <rect x="61" y="${10+r}" width="98" height="${154-r}" rx="13" fill="url(#h35-case)"/>
          <path d="M61 113q49 ${2*r} 98 0v29q-49 ${2*r} -98 0Z" fill="#899aaa" opacity=".33"/>
          <path d="M61 74q49 ${2*r} 98 0v31q-49 ${2*r} -98 0Z" fill="url(#h35-holes)"/>
          <path d="M61 49V${10+r}h98V49" fill="url(#h35-case)"/>
          <ellipse cx="110" cy="${10+r}" rx="49" ry="${r}" fill="#e0e2e5"/>
          <ellipse cx="110" cy="${9+r}" rx="20" ry="${r*.46+1}" fill="#3c4249"/>
          <path d="M101 39h18" stroke="#a6a9ad" stroke-width="2"/>
        </svg>${['humidity','target_tile','mode'].map(k=>`<div data-k="${k}"><label></label><b></b></div>`).join('')}</ha-card>`;
        this._built=true;
      }
      const card=root.querySelector('ha-card');
      card.dataset.state=state;
      card.classList.toggle('compact',!!c.compact||c.layout==='compact');
      card.classList.toggle('motion',c.animations!==false);
      card.querySelector('strong').textContent=c.name||'Blueair H35i';
      const badge=card.querySelector('span');
      badge.hidden=c.show_status===false;badge.textContent=this._t(state==='on'?'powered':state);
      const percent=v=>Number.isFinite(v)&&v>=0&&v<=100?this._fmt(v,Number.isInteger(v)?0:1)+' %':'';
      const mode=['auto','sleep','fan_speed'].includes(a.mode)&&Array.isArray(a.available_modes)&&a.available_modes.includes(a.mode)&&
        (a.supported_features==null||(Number.isSafeInteger(a.supported_features)&&a.supported_features>=0&&(a.supported_features&1)))?a.mode:'';
      const values={humidity:c.show_humidity&&percent(a.current_humidity),target_tile:c.show_target&&percent(a.humidity),mode};
      for(const row of card.querySelectorAll('div[data-k]')){
        const key=row.dataset.k,value=state==='on'&&values[key];
        row.hidden=!value;row.querySelector('label').textContent=this._l(key);row.querySelector('b').textContent=value||'';
      }
    }
    _render() {
      if(this._c.style===H35)return this._renderH35();
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      const d = this._compute(), { st, on, hum, tgt, mode, fanTxt, water, low, temp } = d;
      if (this._lgOwn) this._lgOwn({ hass: this._hass, c, d });
      card.className = `${st}${low ? ' lowwater' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      card.style.setProperty('--spd', String(!Object.hasOwn(SWITCHBOT_STYLES,this._style()) && st === 'humidifying' && !isNaN(hum) && !isNaN(tgt) ? Math.max(.7, Math.min(1.4, 1 + (hum - tgt) / 40)).toFixed(2) : 1));
      r.getElementById('hmtitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('hmbadge');
      badge.textContent = low && st !== 'off' && st !== 'unavailable' ? this._t('low_water') : (this._lgOwn && st === 'clean' && (this._said(this._modeId(), 'mode') || mode.replace(/_/g, ' '))) || this._t(st);
      if (Object.hasOwn(SWITCHBOT_STYLES,this._style()) && st === 'unavailable' && this._st(c.entity)?.state === 'unknown') {
        badge.textContent = this._hass.formatEntityState?.(this._st(c.entity)) || this._t('unknown');
      }
      badge.style.display = c.show_status === false ? 'none' : '';
      r.getElementById('hmalert').textContent = this._t('low_water_alert');
      if (this._lgOwn) r.querySelector('.alert-line').style.display = 'none'; // the drawing and the badge say it, the card keeps its height

      // écran LCD
      const hv = r.getElementById('hmv'); hv.textContent = isNaN(hum) ? '--' : String(Math.round(hum));
      const pv = r.getElementById('hmpv'); if (pv) pv.textContent = hv.textContent;
      r.getElementById('hmf').textContent = this._fanLetter(fanTxt) || '';
      const mm = r.getElementById('hmm'); mm.textContent = st === 'clean' ? 'CLEAN' : st === 'dry' ? 'DRY' : ''; mm.setAttribute('fill', st === 'clean' ? '#7fe9ff' : '#ffb74d');
      const full = isNaN(water) ? (Object.hasOwn(SWITCHBOT_STYLES,this._style()) ? 0 : low ? 1 : 20) : Math.round(Math.max(0, Math.min(100, water)) / 5);
      r.querySelectorAll('#hmw .wbar').forEach((b, i) => b.classList.toggle('e', i >= full));
      const xw = r.getElementById('hmxw'); if (xw) { const h = Number(xw.dataset.h) * full / 20; xw.setAttribute('height', h.toFixed(1)); xw.setAttribute('y', (Number(xw.dataset.y) + Number(xw.dataset.h) - h).toFixed(1)); }

      // boutons
      const mainRow = r.getElementById('hmmain'), hasT = this._targetCtl();
      mainRow.classList.toggle('hide', c.show_controls === false || (!c.entity && !c.switch));
      const pw = r.getElementById('hmpw'); pw.classList.toggle('on', on); pw.querySelector('span').textContent = this._t(on ? 'turn_off' : 'turn_on'); pw.disabled = st === 'unavailable' || (Object.hasOwn(SWITCHBOT_STYLES,this._style()) && !this._ok(this._st(c.switch || c.entity)));
      ['hmdn', 'hmup', 'hmtg'].forEach((id) => { r.getElementById(id).style.display = hasT ? '' : 'none'; });
      r.getElementById('hmtg').textContent = isNaN(tgt) ? '-- %' : `${Math.round(tgt)} %`;
      r.getElementById('hmdn').disabled = r.getElementById('hmup').disabled = !on || st === 'unavailable' || (Object.hasOwn(SWITCHBOT_STYLES,this._style()) && !this._sbTargetReady(tgt));
      this._row(r.getElementById('hmmodes'), this._modeId(), this._l('mode'), (o) => String(o));
      this._row(r.getElementById('hmfans'), this._fanId(), this._l('fan'), (o) => String(o));

      const V = {
        humidity: [!isNaN(hum), this._fmt(hum, 0), '%'],
        target: [!isNaN(tgt), this._fmt(tgt, 0), '%'],
        temperature: [c.temperature, this._fmt(temp, 1), this._unit(c.temperature, '°C')],
        tank: [c.water_level || c.low_water, !isNaN(water) ? this._fmt(water, 0) : Object.hasOwn(SWITCHBOT_STYLES,this._style()) ? d.lowReport?this._t('low'):d.lowKnown?this._t('ok'):'—' : low ? this._t('low') : this._t('ok'), !isNaN(water) ? this._unit(c.water_level, '%') : ''],
        fan: [fanTxt, fanTxt, ''],
      };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [show, val, unit] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.classList.toggle('warn', k === 'tank' && low);
        el.querySelector('.lbl').textContent = this._l(k === 'target' ? 'target_tile' : k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }
  customElements.define(TAG, ApplianceHumidifierCard);

  /* ---- éditeur visuel ---- */
  class ApplianceHumidifierCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          this._c = e.detail.value;
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      const tr = { ...T.en, ...T[window.applianceLang(T, this._c, this._hass)] }; // repli par clé sur l'anglais
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'style', selector: { select: { mode: 'dropdown', options: STYLES.map((value) => ({ value, label: value===H35?'Blueair H35i · White':SWITCHBOT_STYLES[value] || tr[`style_${value}`] || T.en[`style_${value}`] || value })) } } },
        { name: 'view', selector: { select: { mode: 'dropdown', options: [{value:'front',label:'Vue de face / Front view'},{value:'angled',label:'Vue en perspective / Angled view'}] } } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity', ['humidifier', 'switch', 'fan', 'input_boolean']), ent('switch', ['switch', 'input_boolean', 'fan']),
        ent('humidity', 'sensor'), ent('target_humidity', ['number', 'input_number', 'sensor']), ent('temperature', 'sensor'),
        ent('fan_speed', ['select', 'input_select', 'fan']), ent('mode', ['select', 'input_select', 'fan', 'humidifier']),
        ent('water_level', 'sensor'), ent('low_water', ['binary_sensor', 'sensor', 'input_boolean']),
        ...(window.applianceLgForm ? window.applianceLgForm('humidifier') : []),
        { type: 'grid', name: '', schema: [
          { name: 'water_low', default: 20, selector: { number: { min: 1, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } },
          { name: 'target_step', default: 5, selector: { number: { min: 1, max: 20, step: 1, mode: 'box', unit_of_measurement: '%' } } }] },
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('compact', false), bool('show_status'), bool('show_controls'), ...TILES.map(([, , o]) => bool(o)), bool('animations')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => window.applianceEditorLabel(s.name, this._hass);
    }
  }
  customElements.define(TAG + '-editor', ApplianceHumidifierCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Humidificateur animé (Smartmi, Xiaomi…) : humidité actuelle et cible, vitesses, modes Dry / Clean, niveau d\'eau, brume ; dessin SVG ou photo.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/humidifier.md',
  });
})();
