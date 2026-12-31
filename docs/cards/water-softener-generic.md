# Water softener (generic)

This card is now an option of the [water softener card](water-softener.md): use `model: generic`.

`device`: choose the device (or several) and the card finds the entities by itself: `entity_flow`, `entity_capacity`, `entity_salt`, `entity_salt_days`, `entity_today`, `entity_regen_days`, `entity_last_regen`, `entity`. What you fill in always wins. See [Choose the device](../configuration.md#choose-the-device).

```yaml
type: custom:appliance-water-softener-card
model: generic
```

`custom:appliance-water-softener-generic-card` still works (same card, `model: generic` by default), so existing dashboards keep working.

[← All cards](../../README.md#the-cards)
