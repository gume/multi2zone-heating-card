# Multi2Zone Heating Card

Lovelace card for the
[Multi2Zone Heating](https://github.com/gume/multi2zone-heating) integration.

It shows:

- the system state and boiler state,
- managed circuits and read-only external circuits,
- every room with demand, heating, gate, inhibition and parity state,
- room enable and inhibition switches,
- keep-alive status.

## Installation

### HACS (custom repository)

1. Add `https://github.com/gume/multi2zone-heating-card` as a custom repository
   in HACS (category: Dashboard).
2. Install **Multi2Zone Heating Card**.
3. Add the resource if HACS does not add it automatically:
   `/hacsfiles/multi2zone-heating-card/multi2zone-heating-card.js` (module).

### Manual

Copy `dist/multi2zone-heating-card.js` to
`config/www/multi2zone-heating-card.js` and add it as a module resource:

```yaml
resources:
  - url: /local/multi2zone-heating-card.js
    type: module
```

## Configuration

```yaml
type: custom:multi2zone-heating-card
title: Heating
# entry_id: <config entry id>   # optional when only one system exists
```

## Development

```bash
npm install
npm run build
npm run typecheck
```

The built file is `dist/multi2zone-heating-card.js`.  It is committed because
HACS installs the repository content directly.

## Data source

The card calls the integration websocket command
`multi2zone_heating/system` and subscribes to
`multi2zone_heating_updated` events.  It does not scrape entity names.

## Status

Working topology/room/circuit/boiler view with room toggles, per-gate state and
a visual editor (title and optional system).  Browser rendering and a richer
editor (system picker) are next.
