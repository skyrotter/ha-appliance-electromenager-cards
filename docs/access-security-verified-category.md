# Verified access devices: smart locks and garage/gate motors

This grouping preserves two distinct card kinds: named Smart Lock profiles and Somfy Access garage/gate motors. All exact preceding source files, model identifiers, controls/feature gates, mappings, documentation, and original demonstrations are retained. Named profiles are read-only, report the actual configured HA entity, and never infer physical lock status, automatic unlock, access or gate travel. Generic pre-existing supported native controls remain as before.

- [Smart-lock model and entity mapping](cards/smart-lock.md) · [Current category demo](smart-lock-verified-category.gif)
- [Somfy Access model and native entity mapping](cards/somfy-access-exact.md) · [Dexxo Smart/Pro](roadmap-somfy-dexxo-pro-smart.gif) · [Dexxo Compact](roadmap-somfy-dexxo-compact.gif) · [Elixo](roadmap-somfy-elixo.gif) · [Compact layout](roadmap-somfy-compact-layout.gif)

Mock HA fixture testing does not establish physical device behavior. Exact connected devices and genuine reported feedback remain required.
