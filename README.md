# Multi2Zone Heating Card

![Multi2Zone Heating Card](https://raw.githubusercontent.com/gume/multi2zone-heating-card/main/docs/logo.png)

Lovelace cards for the
[Multi2Zone Heating](https://github.com/gume/multi2zone-heating) integration.
One bundle registers two cards:

| Card | What it shows |
| --- | --- |
| `custom:multi2zone-heating-card` | system state, boiler, managed and external circuits, every room with its temperature and setpoint, demand, heating, gate, inhibition and parity state, room switches, keep-alive |
| `custom:multi2zone-heating-diagram` | hydraulic schematic: heat source, supply/return manifolds, one column per circuit with its pump (and the mixer of an external circuit), emitters, rooms with live temperatures, animated flow, hover bubbles |

## Installation

### HACS (custom repository)

1. Add `https://github.com/gume/multi2zone-heating-card` as a custom repository
   in HACS (category: Dashboard).
2. Install **Multi2Zone Heating Card**.
3. Keep the resource URL HACS creates, and add it only if HACS does not. Both
   of these load the same bundle:

   ```
   /hacsfiles/multi2zone-heating-card/multi2zone-heating-card.js
   /hacsfiles/multi2zone-heating-card/dist/multi2zone-heating-card.js
   ```

   `hacs.json` declares the root file, and `npm run build` writes the bundle
   there as well as into `dist/`, so an install keeps working whichever layout
   HACS chose. Without that, an install that flattens the tree fails its own
   update with *The installed content has no dist/multi2zone-heating-card.js*.

   The console names the loaded version on every page load:
   `MULTI2ZONE 0.3.13 multi2zone-heating-card, multi2zone-heating-diagram`.

### Manual

Copy `dist/multi2zone-heating-card.js` to
`config/www/multi2zone-heating-card.js` and add it as a module resource:

```yaml
resources:
  - url: /local/multi2zone-heating-card.js
    type: module
```

`/local` is served with a 31-day cache; bump `?v=` on the resource URL after
replacing the bundle.

## The list card

```yaml
type: custom:multi2zone-heating-card
title: Heating
# entry_id: <config entry id>   # optional when only one system exists

rooms:                       # optional: where each room's temperature comes from
  living:
    climate: climate.living  # current temperature and setpoint
  bathroom:                  # a room with no thermostat
    temperature: sensor.bathroom_temperature
```

Every room shows its temperature next to its name, and the thermostat's target
as a `set …` chip. Nothing has to be configured for a room that asks for heat
through a thermostat: the integration says which entity that is, and the card
reads `current_temperature` from it. `rooms.<id>.climate` names a thermostat
the integration does not know about, and `rooms.<id>.temperature` a plain
thermometer — the same keys, and the same meaning, as the diagram card. The
unit is the one the interface uses.

The switch labelled `Enabled` is the room's enable, the one the integration
calls *heating enabled*: it is not the heat request, and not a switch of the
radiator. `Inhibit` is the inhibition output the thermostat reads.

Clicking a room, a circuit or the card's title opens its device page in Home
Assistant — the list of that room's, circuit's or system's entities. Clicking
the switches inside a room does not navigate.

## The diagram card

```yaml
type: custom:multi2zone-heating-diagram
title: Heating system
# entry_id: <config entry id>   # optional when only one system exists
entity_prefix: "ThermoBench heatpumpsn_house "   # stripped from entity names

outdoor:                     # first entity is the headline reading
  - sensor.heatpumpsn_house_outside_temperature
  - sensor.heatpumpsn_house_outside_mean_temperature

heat_source:                 # the boiler / heat pump box
  name: Heat pump
  entities:
    - sensor.heatpumpsn_controller_boiler_temperature
    - sensor.heatpumpsn_house_boiler1_supply_temp
    - binary_sensor.heatpumpsn_controller_heater_running

circuits:
  c1:                        # circuit id as configured in the integration
    pump: binary_sensor.heatpumpsn_controller_pump_1_running
    flow: sensor.heatpumpsn_house_pump1_flow
  ext:                       # an external circuit: mixer instead of a loop switch
    pump: binary_sensor.heatpumpsn_controller_floor_pump_running
    flow: sensor.heatpumpsn_house_pump3_flow
    mixer:                   # a pulse mixer: position feedback, or only a target
      position: sensor.heatpumpsn_controller_mixer_position
      temperature: sensor.heatpumpsn_controller_mixed_temperature
      target: sensor.heatpumpsn_controller_mixer_target_position
    rooms: [bathroom]        # rooms the system does not own but this loop feeds

rooms:
  living:
    climate: climate.living  # current temperature, target, action
    emitter: sensor.heatpumpsn_house_rad_living_mean_temp
    emitter_label: radiator
    entities:                # extra readings, shown in the bubble
      - sensor.heatpumpsn_house_rad_living_heat_kw
      - sensor.heatpumpsn_house_rad_living_return_temp
  bathroom:                  # a room with no thermostat
    name: Bathroom
    temperature: sensor.heatpumpsn_house_bathroom_temperature
    emitter: sensor.heatpumpsn_house_floor_bath_slab_temp
    emitter_label: floor
```

### What comes from where

The topology — circuits, external circuits, rooms, which room sits on which
circuit, loop switches, demand and inhibition decisions — comes from the
integration's websocket command `multi2zone_heating/system`. The readings come
from the entities named above, read from Home Assistant state; the integration
does not know which sensor measures what, so it cannot supply them.

A room without `climate` uses `temperature`. A room that the system does not
own (declared under `circuits.<id>.rooms`) has no request, demand or heating, so
it draws no R/D/H badges. A declared room the system *does* already report on
that circuit is drawn once, not twice, and the line is reported as dead weight.

`circuits` and `rooms` are both matched by id, then by the name the system gives
them, ignoring case and punctuation: `circuits: { "BF floor circuit": … }` wires
the circuit the integration calls *BF floor circuit* just as `circuits: { c1: … }`
does. A block keyed by your own shorthand says what it means with `id:` — or
`name:` — and keeps the short key:

```yaml
circuits:
  mf:                       # your key, short and readable
    id: mf_circuit          # the circuit this block is about ("MF circuit" works too)
    pump: binary_sensor.…
rooms:
  sport:
    id: mf_sport
    climate: climate.sport
```

The order is: the block's key, then its `id`, then its `name`, then the name the
system gives the circuit or room — case and punctuation ignored. A block that
matches none of them is reported, with the ids and names to use, so the wiring
cannot go silently nowhere.

### When a reading is a dash

Every configured entity that Home Assistant does not have leaves its reading a
dash, and until now the reason was invisible. Two things say why:

* the card lists the configuration that does not apply, under the drawing — a
  block whose key matches no circuit or room, and every configured entity id
  that is not in Home Assistant, with its path (`circuits.c1.return_temp:
  sensor.gone is not in Home Assistant`). The same lines go to the console;
* the hover bubble names the missing part: `running: no pump configured`,
  `flow: not found in Home Assistant`, `forward (no emitter sensor): no
  flow_temp on the circuit`, and for a room with no thermostat, the block to add
  (`no rooms.living.climate, and no climate.living`).

A pump is only animated when its entity is `on`, and a loop only flows when the
pump runs: a column with no `pump` falls back to the circuit's own `active`
flag, which is why a circuit can look busy with a stopped pump beside it.

Every box carries the readings that fit — a room shows its temperature and
setpoint, an emitter its mean temperature and output, a pump its flow, the mixer
its position and mixed temperature. Everything else, plus the entity ids behind
each value, is in the bubble that opens on hover. Clicking a box opens the
more-info dialog for its main entity.

The forward and return temperatures of a circuit are printed next to their
risers, in the colour of that water, so a loop that is doing nothing is visible
without hovering. A return above its forward is marked `(ignored)`, since another
circuit has heated the water at that point.

A room with no `emitter:` sensor draws the water arriving from its circuit in the
emitter box instead of a dash, and the bubble says `forward (no emitter sensor)`.
The glyph follows `emitter_label`: `floor` draws a spiral, anything else draws
radiator fins, and the comparison ignores case.

Legend: `R` = heat request, `D` = demand, `H` = heating.

### What moves, and what it is coloured by

* A loop that carries water is drawn as a dashed line running from the supply
  manifold, down the forward riser, through the emitter and back up the return
  riser — the dash travels in the direction of the water. A loop with no flow is
  a plain grey line.
* The pump decides. It is what moves the water, so a running pump is also the
  loop switch; there is no separate on/off box. The bubble of the pump carries
  the switch and circuit facts, so nothing is lost.
* The dash is coloured by the water temperature of that circuit, from blue at
  20 °C through amber to red at 55 °C. The two thermometers of the pump set it.
* A return reading hotter than the forward one is a sensor artefact — another
  circuit heats the water at that point — so the display takes the back as the
  forward. The bubble still shows the raw reading and marks it as ignored.
* A running pump turns a ring of dashes around itself, the faster the more it
  pumps.
* An emitter in use is washed in the colour of its water and its border takes
  it too; a radiator's fins are drawn in it. Floor heating gets a spiral, a
  radiator its fins.
* The mixer border draws how far the pulse mixer is open, clockwise from the
  top, in the same water colour.
* Emitters whose loop has no flow stay unpainted, so a stopped circuit is
  visible at a glance instead of only in the bubble.

The hover bubble places itself where it fits: below and right of the pointer by
default, flipped up or left when the drawing has no room, so it never leaves the
card and the page does not jump near the bottom. Motion is dropped for users who
set `prefers-reduced-motion`.

### Configuration the animation needs

Nothing beyond the wiring above. `circuits.<id>.pump` (state `on`/`off`) and
`flow_temp` / `return_temp` are what drive the animation, `flow` sets its speed
(`L/min`), and `mixer.position` (percent or fraction) the mixer arc. Without a
pump, a column falls back to the circuit's own `active` flag.


## Troubleshooting

`Custom element doesn't exist: multi2zone-heating-diagram` means the resource URL
did not load: either the path does not match the installed layout, or the file is
an old build, or the browser kept a cached copy. The bundle says which:

- the browser console shows `MULTI2ZONE 0.3.13 multi2zone-heating-card,
  multi2zone-heating-diagram` on every page load, and
- `window.multi2zoneHeatingCard` holds the same version.

If that line is missing or shows an older number, the loaded file is stale:
re-download the card in HACS, restart Home Assistant, and make sure the resource
URL carries HACS's `?hacstag=…` (or bump `?v=` yourself when serving from
`/local`).

## Development

```bash
npm install
npm run build
npm run typecheck
npm test
```

The built file is `dist/multi2zone-heating-card.js`.  It is committed because
HACS installs the repository content directly.

`src/readings.ts` resolves what a room reads — its thermostat, then a configured
thermometer — as a pure function over the payload and an entity lookup, for the
same reason: the list card's rendering is otherwise only testable in a browser.

`src/diagram.ts` is the whole schematic layout as a pure function — payload,
configuration and an entity lookup in, nodes/pipes/flows/labels out — so the
geometry can be exercised without a browser. `waterColor()` lives there too, so
the colour of the water is the same everywhere it appears.

That is what `npm test` does: `tsconfig.test.json` compiles the layout module to
`build-test/` (git-ignored) and `tests/diagram.test.js` runs it with the Node
test runner — no test framework, no browser. The suite is grouped by what it
guards: the water colour ramp, the return-temperature clamp, the pump as the
loop switch, the flow paths and their speed, the emitter wash, the mixer
opening, the geometry staying inside the drawing, and the small formatting
helpers. Add a case there whenever a layout rule changes; the fixtures in the
file's top third are enough to describe a whole system.

## Status

Both cards render and are installed in a live Home Assistant at version 0.3.0:
the animated flow, the pump ring, the emitter wash, the mixer arc, the spiral and
the bubble's flipping were checked against the ThermoBench stack. The layout
rules are covered by 79 tests (`npm test`); the drawing itself — animation
timing, colours on screen, bubble placement — still needs eyes or a screenshot.
Each card's visual editor only edits the title and the system; the room
temperature sources and the diagram's sensor wiring are YAML-only.
