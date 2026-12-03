/**
 * Tests for the diagram layout.
 *
 * `src/diagram.ts` is a pure function, so the schematic can be checked without a
 * browser: build a payload, build a lookup of live entities, and assert what the
 * layout puts where.  Run with `npm test`, which compiles the module to
 * `build-test/` first (see tsconfig.test.json) and then runs this file with the
 * built-in test runner.
 */
import assert from "node:assert/strict";
import { describe, test } from "node:test";

import {
  buildDiagram,
  formatEntity,
  returnColor,
  slug,
  supplyColor,
  waterColor,
} from "../build-test/diagram.js";

// ---- fixtures -----------------------------------------------------------------

const BOILER = {
  mode: "managed",
  demand: true,
  desired_on: true,
  inhibited: false,
  inhibit_reason: "",
  unexpected_on: false,
  external_on: false,
  active: true,
  health_ok: true,
  health_reason: null,
  state: "heating",
};

function room(overrides = {}) {
  return {
    id: "living",
    name: "Living",
    circuit_id: "c1",
    enabled: true,
    state: "heating",
    request: true,
    demand: true,
    heating: true,
    inhibit: false,
    inhibit_reason: null,
    parity: false,
    parity_reason: null,
    gate_open: true,
    gate_fault: false,
    gates: [],
    entities: { heat_request: "switch.living_heat_request" },
    ...overrides,
  };
}

function circuit(overrides = {}) {
  return {
    id: "c1",
    name: "Loop 1",
    mode: "managed",
    switch_entity_id: "switch.c1_switch",
    demand: true,
    desired_on: true,
    active: true,
    overrun: false,
    external_overrun: false,
    state: "heating",
    healthy: true,
    parity: null,
    entities: {},
    ...overrides,
  };
}

function payload(overrides = {}) {
  return {
    entry_id: "entry",
    name: "Test system",
    system_state: "heating",
    boiler: BOILER,
    parity_reasons: [],
    rooms: [room()],
    circuits: [circuit()],
    external_circuits: [],
    entities: {},
    keep_alive: { enabled: true, interval: 240, targets: "circuits" },
    ...overrides,
  };
}

/** The entity readings a fixture expects; anything else looks "not found". */
function lookupFrom(states) {
  return (entityId) => states[entityId];
}

const LIVE = {
  "binary_sensor.pump1": { state: "on" },
  "sensor.flow": { state: "16", unit: "L/min" },
  "sensor.flow_temp": { state: "45", unit: "°C" },
  "sensor.return_temp": { state: "44", unit: "°C" },
  "switch.c1_switch": { state: "on" },
  "switch.living_heat_request": { state: "on" },
};

const CONFIG = {
  type: "custom:multi2zone-heating-diagram",
  circuits: {
    c1: {
      pump: "binary_sensor.pump1",
      flow: "sensor.flow",
      flow_temp: "sensor.flow_temp",
      return_temp: "sensor.return_temp",
    },
  },
};

/** The layout of a one-circuit system, with the readings optionally changed. */
function layoutWith(states = {}, config = CONFIG, data = payload()) {
  return buildDiagram(data, config, lookupFrom({ ...LIVE, ...states }));
}

function pumpFacts(layout) {
  const pump = layout.nodes.find((node) => node.kind === "pump");
  assert.ok(pump, "the layout has a pump");
  return pump.groups.flatMap((group) => group.facts);
}

function fact(layout, label) {
  return pumpFacts(layout).find((entry) => entry.label === label);
}

/** "rgb(45, 111, 176)" -> [45, 111, 176] */
function channels(color) {
  const match = /rgb\((\d+), (\d+), (\d+)\)/.exec(color);
  assert.ok(match, `a rgb colour, got ${color}`);
  return match.slice(1).map(Number);
}

// ---- the water colour ---------------------------------------------------------

describe("waterColor", () => {
  test("is blue at the bottom of the scale and red at the top", () => {
    assert.equal(waterColor(15), "rgb(47, 111, 176)");
    assert.equal(waterColor(55), "rgb(217, 71, 58)");
  });

  test("turns from red towards blue as the water cools", () => {
    const warm = channels(waterColor(50));
    const cool = channels(waterColor(22));
    assert.ok(warm[0] > cool[0], "warmer water is redder");
    assert.ok(warm[2] < cool[2], "cooler water is bluer");
  });

  test("interpolates between two stops", () => {
    const cold = channels(waterColor(15));
    const mid = channels(waterColor(20));
    const warm = channels(waterColor(25));
    assert.ok(cold[0] < mid[0] && mid[0] < warm[0]);
  });

  test("clamps outside the scale instead of extrapolating", () => {
    assert.equal(waterColor(-40), waterColor(15));
    assert.equal(waterColor(120), waterColor(55));
  });

  test("falls back to a mid temperature without a reading", () => {
    assert.equal(waterColor(undefined), waterColor(40));
    assert.equal(waterColor(Number.NaN), waterColor(40));
  });
});

// ---- the two legs have their own scale ---------------------------------------

describe("forward and return colours", () => {
  test("the forward line only ever takes a red, pale to deep", () => {
    const cold = channels(supplyColor(15));
    const hot = channels(supplyColor(60));
    assert.ok(cold[0] > cold[1] && cold[0] > cold[2], "cold forward is a red");
    assert.ok(hot[0] > hot[1] && hot[0] > hot[2], "hot forward is a red too");
    const coldLightness = cold[0] + cold[1] + cold[2];
    const hotLightness = hot[0] + hot[1] + hot[2];
    assert.ok(coldLightness > hotLightness, "and it darkens as it heats");
  });

  test("the return line only ever takes a blue, deep to pale", () => {
    const cold = channels(returnColor(15));
    const warm = channels(returnColor(60));
    assert.ok(cold[2] > cold[0] && cold[2] > cold[1], "cold return is a blue");
    assert.ok(warm[2] > warm[0] && warm[2] > warm[1], "warm return is a blue");
    const coldLightness = cold[0] + cold[1] + cold[2];
    const warmLightness = warm[0] + warm[1] + warm[2];
    assert.ok(warmLightness > coldLightness, "and it pales as it warms");
  });

  test("never collides, even when the temperatures are equal", () => {
    for (const celsius of [15, 25, 35, 45, 55]) {
      assert.notEqual(supplyColor(celsius), returnColor(celsius));
    }
  });

  test("clamps outside the scale instead of extrapolating", () => {
    assert.equal(supplyColor(-40), supplyColor(15));
    assert.equal(supplyColor(120), supplyColor(60));
    assert.equal(returnColor(-40), returnColor(15));
    assert.equal(returnColor(120), returnColor(60));
  });
});

// ---- the return temperature ---------------------------------------------------

describe("return temperature", () => {
  test("is shown as it is when it is colder than the forward line", () => {
    const layout = layoutWith({ "sensor.return_temp": { state: "44", unit: "°C" } });
    const pump = layout.nodes.find((node) => node.kind === "pump");
    assert.equal(pump.sub, "45.0 °C → 44.0 °C");
    assert.equal(fact(layout, "return temp").value, "44.0 °C");
    assert.equal(fact(layout, "return ignored"), undefined);
  });

  test("is clamped to the forward line when it reads hotter", () => {
    const layout = layoutWith({ "sensor.return_temp": { state: "47", unit: "°C" } });
    const pump = layout.nodes.find((node) => node.kind === "pump");
    assert.equal(pump.sub, "45.0 °C → 45.0 °C");
    assert.equal(fact(layout, "return temp").value, "45.0 °C");
  });

  test("keeps the raw reading in the bubble, marked as ignored", () => {
    const layout = layoutWith({ "sensor.return_temp": { state: "47", unit: "°C" } });
    assert.equal(fact(layout, "return ignored").value, "47.0 °C above forward");
  });

  test("leaves the reading alone when only the return sensor exists", () => {
    const layout = layoutWith(
      { "sensor.return_temp": { state: "47", unit: "°C" } },
      { ...CONFIG, circuits: { c1: { ...CONFIG.circuits.c1, flow_temp: undefined } } }
    );
    const pump = layout.nodes.find((node) => node.kind === "pump");
    assert.equal(pump.sub, "→ 47.0 °C");
  });
});

// ---- the pump is the loop switch ---------------------------------------------

describe("the loop switch", () => {
  test("is not drawn as its own box", () => {
    const layout = layoutWith();
    assert.equal(layout.nodes.some((node) => node.kind === "switch"), false);
  });

  test("keeps its facts in the pump's bubble", () => {
    const layout = layoutWith();
    assert.equal(fact(layout, "loop switch").value, "on");
    assert.equal(fact(layout, "circuit").value, "heating");
    assert.equal(fact(layout, "demand").value, "on");
    assert.equal(fact(layout, "active").value, "on");
    assert.equal(fact(layout, "switch entity").value, "switch.c1_switch");
  });
});

// ---- the flow animation -------------------------------------------------------

describe("flow", () => {
  test("leaves the heat source on the supply leg and comes back on the return leg", () => {
    const layout = layoutWith();
    const forward = layout.flows.find((entry) => entry.key === "c1-flow-living");
    const back = layout.flows.find((entry) => entry.key === "c1-return-living");
    assert.ok(forward, "the room gets a forward flow");
    assert.ok(back, "and a return flow");
    assert.deepEqual(forward.points[0], [forward.points[0][0], 112]);
    assert.deepEqual(back.points.at(-1), [back.points.at(-1)[0], 120]);
    const stubY = forward.points.at(-1)[1];
    assert.equal(back.points[0][1], stubY, "both legs meet the emitter row");
    assert.equal(forward.points[2][1], stubY, "the forward leg drops to that row");
    assert.ok(forward.points.length >= 3, "along the manifold and down the riser");
    assert.ok(back.points.length >= 3, "across, down the riser and home");
  });

  test("takes the forward colour on the supply leg and the return colour on the back", () => {
    const layout = layoutWith();
    const forward = layout.flows.find((entry) => entry.key === "c1-flow-living");
    const back = layout.flows.find((entry) => entry.key === "c1-return-living");
    assert.equal(forward.color, supplyColor(45));
    assert.equal(back.color, returnColor(44));
  });

  test("speeds up with the flow rate and stays inside its bounds", () => {
    const slow = layoutWith({ "sensor.flow": { state: "2", unit: "L/min" } });
    const fast = layoutWith({ "sensor.flow": { state: "24", unit: "L/min" } });
    const slowLoop = slow.flows.find((entry) => entry.key === "c1-flow-living");
    const fastLoop = fast.flows.find((entry) => entry.key === "c1-flow-living");
    assert.equal(slowLoop.duration, 2.6, "slow water falls back to the slowest dash");
    assert.equal(fastLoop.duration, 1.0, "a fast loop is capped at one second");
  });

  test("uses a neutral speed without a flow sensor", () => {
    const layout = layoutWith(
      {},
      { ...CONFIG, circuits: { c1: { ...CONFIG.circuits.c1, flow: undefined } } }
    );
    const flow = layout.flows.find((entry) => entry.key === "c1-flow-living");
    assert.equal(flow.duration, 2.2);
  });

  test("disappears when the pump stops, whatever the circuit says", () => {
    const layout = layoutWith({ "binary_sensor.pump1": { state: "off" } });
    assert.equal(
      layout.flows.some((entry) => entry.key.startsWith("c1-flow-")),
      false
    );
  });

  test("is drawn for every room of a live circuit, out and back", () => {
    const data = payload({
      rooms: [room(), room({ id: "kitchen", name: "Kitchen" })],
    });
    const layout = layoutWith({}, CONFIG, data);
    const keys = layout.flows.map((entry) => entry.key);
    assert.deepEqual(
      keys.filter((key) => key.includes("-flow-")).sort(),
      ["c1-flow-kitchen", "c1-flow-living"]
    );
    assert.deepEqual(
      keys.filter((key) => key.includes("-return-")).sort(),
      ["c1-return-kitchen", "c1-return-living"]
    );
  });

  test("colours the manifold links while the plant runs", () => {
    const live = layoutWith();
    const idle = layoutWith(
      { "binary_sensor.pump1": { state: "off" } },
      CONFIG,
      payload({ boiler: { ...BOILER, active: false } })
    );
    const bus = (layout, kind) =>
      layout.pipes.find(
        (pipe) =>
          pipe.points.length === 2 &&
          pipe.points[0][0] < pipe.points[1][0] &&
          pipe.kind === kind
      );
    const supply = bus(live, "supply");
    const back = bus(live, "return");
    assert.equal(supply.color, supplyColor(45));
    assert.equal(back.color, returnColor(44));
    assert.equal(bus(live, "supply").live, true);
    assert.equal(bus(idle, "supply").color, undefined);
    assert.equal(bus(idle, "return").color, undefined);
  });

  test("animates the source stubs while the boiler is active", () => {
    const burning = layoutWith();
    const idle = layoutWith({}, CONFIG, payload({ boiler: { ...BOILER, active: false } }));
    assert.ok(burning.flows.some((entry) => entry.key === "boiler-supply"));
    assert.ok(burning.flows.some((entry) => entry.key === "boiler-return"));
    assert.equal(
      idle.flows.some((entry) => entry.key.startsWith("boiler-")),
      false
    );
  });
});

// ---- emitters -----------------------------------------------------------------

describe("emitters", () => {
  test("are washed in the water colour while the loop runs", () => {
    const layout = layoutWith();
    const emitter = layout.nodes.find((node) => node.kind === "emitter");
    assert.equal(emitter.fill, supplyColor(45));
    assert.equal(emitter.on, true);
  });

  test("stay unpainted when the pump is off", () => {
    const layout = layoutWith({ "binary_sensor.pump1": { state: "off" } });
    const emitter = layout.nodes.find((node) => node.kind === "emitter");
    assert.equal(emitter.fill, undefined);
    assert.equal(emitter.on, false);
  });

  test("carry the room's own emitter reading", () => {
    const layout = layoutWith(
      { "sensor.rad": { state: "41.5", unit: "°C" } },
      { ...CONFIG, rooms: { living: { emitter: "sensor.rad" } } }
    );
    const emitter = layout.nodes.find((node) => node.kind === "emitter");
    assert.equal(emitter.value, "41.5 °C");
  });
});

// ---- the pulse mixer ----------------------------------------------------------

describe("the mixer", () => {
  const mixerConfig = (states) =>
    layoutWith(states, {
      ...CONFIG,
      circuits: {
        c1: {
          ...CONFIG.circuits.c1,
          mixer: { position: "sensor.mixer", temperature: "sensor.mixed" },
        },
      },
    });

  test("reports its opening as a fraction of the border, from a percentage", () => {
    const layout = mixerConfig({ "sensor.mixer": { state: "45", unit: "%" } });
    const mixer = layout.nodes.find((node) => node.kind === "mixer");
    assert.equal(mixer.opening, 0.45);
  });

  test("accepts a fraction as well", () => {
    const layout = mixerConfig({ "sensor.mixer": { state: "0.45" } });
    const mixer = layout.nodes.find((node) => node.kind === "mixer");
    assert.equal(mixer.opening, 0.45);
  });

  test("clamps an out of range position", () => {
    const wide = mixerConfig({ "sensor.mixer": { state: "130", unit: "%" } });
    assert.equal(wide.nodes.find((node) => node.kind === "mixer").opening, 1);
    const shut = mixerConfig({ "sensor.mixer": { state: "-10", unit: "%" } });
    assert.equal(shut.nodes.find((node) => node.kind === "mixer").opening, 0);
  });

  test("has no opening without a position sensor", () => {
    const layout = mixerConfig({ "sensor.mixed": { state: "40", unit: "°C" } });
    const mixer = layout.nodes.find((node) => node.kind === "mixer");
    assert.equal(mixer.opening, undefined);
  });

  test("is not drawn when no mixer is configured", () => {
    const layout = layoutWith();
    assert.equal(layout.nodes.some((node) => node.kind === "mixer"), false);
  });

  test("is drawn for a target valve, the way a pulse mixer is wired", () => {
    // A pulse mixer has a target position and no position feedback, which is
    // the only reading some of them report.
    const layout = layoutWith(
      { "sensor.mixer_target": { state: "30", unit: "%" } },
      {
        ...CONFIG,
        circuits: {
          c1: {
            ...CONFIG.circuits.c1,
            mixer: { target: "sensor.mixer_target" },
          },
        },
      }
    );
    const mixer = layout.nodes.find((node) => node.kind === "mixer");
    assert.ok(mixer, "the mixer is drawn for a target on its own");
    assert.equal(mixer.opening, undefined, "no feedback, so no arc");
    const facts = mixer.groups.flatMap((group) => group.facts);
    const target = facts.find((fact) => fact.label === "target");
    assert.equal(target.value, "30 %");
    const position = facts.find((fact) => fact.label === "position");
    assert.equal(position.value, "not configured");
  });

  test("says which head is missing instead of leaving a dash", () => {
    const layout = layoutWith(
      {},
      {
        ...CONFIG,
        circuits: {
          c1: { ...CONFIG.circuits.c1, mixer: { position: "sensor.gone" } },
        },
      }
    );
    const mixer = layout.nodes.find((node) => node.kind === "mixer");
    const facts = mixer.groups.flatMap((group) => group.facts);
    assert.equal(
      facts.find((fact) => fact.label === "position").value,
      "not found in Home Assistant"
    );
    assert.equal(
      facts.find((fact) => fact.label === "mixed").value,
      "not configured"
    );
  });
});

// ---- geometry -----------------------------------------------------------------

describe("geometry", () => {
  test("keeps every node inside the drawing", () => {
    const layout = layoutWith();
    for (const node of layout.nodes) {
      assert.ok(node.x >= 0, `${node.key} starts inside`);
      assert.ok(node.y >= 0, `${node.key} starts inside`);
      if (node.shape === "rect") {
        assert.ok(node.x + node.w <= layout.width, `${node.key} ends inside`);
        assert.ok(node.y + node.h <= layout.height, `${node.key} ends inside`);
      } else {
        assert.ok(node.x <= layout.width, `${node.key} ends inside`);
      }
    }
  });

  test("keeps every flow point inside the drawing", () => {
    const layout = layoutWith();
    for (const flow of layout.flows) {
      for (const [x, y] of flow.points) {
        assert.ok(x >= 0 && x <= layout.width, `${flow.key} at ${x}`);
        assert.ok(y >= 0 && y <= layout.height, `${flow.key} at ${y}`);
      }
    }
  });

  test("gives every column its width", () => {
    const one = layoutWith();
    const two = layoutWith(
      {},
      CONFIG,
      payload({
        circuits: [circuit(), circuit({ id: "c2", name: "Loop 2" })],
        rooms: [room(), room({ id: "kitchen", name: "Kitchen", circuit_id: "c2" })],
      })
    );
    assert.equal(two.width - one.width, 320);
    assert.equal(two.columns.length, 2);
  });

  test("puts the legend below the lowest emitter", () => {
    const layout = layoutWith();
    const lowest = Math.max(
      ...layout.nodes
        .filter((node) => node.kind === "emitter")
        .map((node) => node.y + node.h)
    );
    assert.ok(layout.legendY > lowest, "the legend stays clear of the drawing");
    assert.ok(layout.height > layout.legendY);
  });

  test("draws one column per circuit, external ones included", () => {
    const layout = layoutWith(
      {},
      CONFIG,
      payload({
        external_circuits: [
          { id: "ext", name: "Floor loop", on: true, available: true, state: "external", entities: {} },
        ],
      })
    );
    assert.equal(layout.columns.length, 2);
    assert.equal(layout.columns[1].external, true);
  });
});

// ---- small helpers ------------------------------------------------------------

describe("formatting", () => {
  test("slug folds a name into an entity id fragment", () => {
    assert.equal(slug("Living Room"), "living_room");
    assert.equal(slug("  Kitchen / Dining  "), "kitchen_dining");
  });

  test("formatEntity keeps one decimal, and none at three digits", () => {
    assert.equal(formatEntity({ state: "45.54" }), "45.5");
    assert.equal(formatEntity({ state: "45.56" }), "45.6");
    assert.equal(formatEntity({ state: "123.4" }), "123");
    assert.equal(formatEntity({ state: "45.5", unit: "°C" }), "45.5 °C");
  });

  test("formatEntity passes text through and marks a missing entity", () => {
    assert.equal(formatEntity({ state: "on" }), "on");
    assert.equal(formatEntity(undefined), "—");
  });
});

// ---- rooms that are part of the plant but not of the system -------------------

describe("rooms declared on a circuit", () => {
  test("draw as their own card with a temperature and no demand", () => {
    const layout = layoutWith(
      { "sensor.dining": { state: "20.5", unit: "°C" } },
      {
        ...CONFIG,
        circuits: { c1: { ...CONFIG.circuits.c1, rooms: ["dining"] } },
        rooms: { dining: { name: "Dining room", temperature: "sensor.dining" } },
      }
    );
    const dining = layout.nodes.find(
      (node) => node.kind === "room" && node.title === "Dining room"
    );
    assert.ok(dining, "the extra room is drawn");
    assert.equal(dining.value, "20.5 °C");
    assert.equal(dining.on, false, "it owns no demand");
    assert.deepEqual(dining.badges, [], "no request, demand or heating badges");
  });

  test("still show water moving through their loop", () => {
    // The room owns no demand, but its loop is open whenever the circuit runs.
    const withExtra = layoutWith(
      { "sensor.dining": { state: "20.5", unit: "°C" } },
      {
        ...CONFIG,
        circuits: { c1: { ...CONFIG.circuits.c1, rooms: ["dining"] } },
        rooms: { dining: { name: "Dining room", temperature: "sensor.dining" } },
      }
    );
    assert.deepEqual(
      withExtra.flows
        .map((entry) => entry.key)
        .filter((key) => key.includes("dining"))
        .sort(),
      ["c1-flow-dining", "c1-return-dining"]
    );
  });

  test("can ask for the floor glyph in any letter case", () => {
    const layout = layoutWith(
      { "sensor.dining": { state: "20.5", unit: "°C" } },
      {
        ...CONFIG,
        circuits: { c1: { ...CONFIG.circuits.c1, rooms: ["dining"] } },
        rooms: {
          dining: {
            name: "Dining room",
            temperature: "sensor.dining",
            emitter_label: "Floor",
          },
        },
      }
    );
    const emitter = layout.nodes.find(
      (node) => node.kind === "emitter" && node.title === "Floor"
    );
    assert.ok(emitter, "the emitter carries the label the config asked for");
  });
});

// ---- matching the configuration to the system --------------------------------

describe("configuration matching", () => {
  const roomPayload = (overrides = {}) =>
    room({ id: "lab", name: "Bottom floor", circuit_id: "c1", ...overrides });

  const floorLive = {
    "climate.thermostat_floor": {
      state: "heat",
      attributes: { current_temperature: 19.5, temperature: 21 },
    },
    "sensor.lab": { state: "19.4", unit: "°C" },
  };

  test("matches a room by its name when the id differs", () => {
    const data = payload({
      rooms: [roomPayload()],
      circuits: [circuit({ id: "c1" })],
    });
    const config = {
      type: "custom:multi2zone-heating-diagram",
      rooms: {
        bf_floor: { name: "Bottom floor", climate: "climate.thermostat_floor" },
      },
    };

    const layout = buildDiagram(data, config, lookupFrom({ ...LIVE, ...floorLive }));
    const node = layout.nodes.find((entry) => entry.kind === "room");

    assert.equal(node.value, "19.5 °C");
    assert.deepEqual(layout.warnings, []);
  });

  test("warns about a circuit id the system does not report", () => {
    const data = payload({ circuits: [circuit({ id: "c1", name: "Loop 1" })] });
    const config = {
      type: "custom:multi2zone-heating-diagram",
      circuits: { bf: { pump: "binary_sensor.pump1" } },
    };

    const layout = buildDiagram(data, config, lookupFrom(LIVE));
    assert.equal(layout.warnings.length, 1);
    assert.match(layout.warnings[0], /circuits\.bf/);
    assert.match(layout.warnings[0], /c1/);
  });

  test("warns about a room block that matches nothing", () => {
    const data = payload({
      rooms: [roomPayload()],
      circuits: [circuit({ id: "c1" })],
    });
    const config = {
      type: "custom:multi2zone-heating-diagram",
      rooms: { tf_aa: { name: "AA room", climate: "climate.aa" } },
    };

    const layout = buildDiagram(data, config, lookupFrom(LIVE));
    assert.equal(layout.warnings.length, 1);
    assert.match(layout.warnings[0], /rooms\.tf_aa/);
  });

  test("stays silent when every block lines up", () => {
    const layout = layoutWith();
    assert.deepEqual(layout.warnings, []);
  });

  test("matches a circuit by its name when the key is not its id", () => {
    const data = payload({ circuits: [circuit({ id: "c1", name: "Loop 1" })] });
    const config = {
      type: "custom:multi2zone-heating-diagram",
      circuits: { "Loop 1": { pump: "binary_sensor.pump1" } },
    };

    const layout = buildDiagram(data, config, lookupFrom(LIVE));
    const pump = layout.nodes.find((node) => node.kind === "pump");

    assert.equal(pump.on, true, "the pump is decided by the block that names it");
    assert.deepEqual(layout.warnings, []);
  });

  test("warns about a configured entity Home Assistant does not have", () => {
    const layout = layoutWith(
      {},
      {
        ...CONFIG,
        circuits: {
          c1: { ...CONFIG.circuits.c1, return_temp: "sensor.return_temp_gone" },
        },
      }
    );

    assert.equal(layout.warnings.length, 1);
    assert.match(layout.warnings[0], /circuits\.c1\.return_temp/);
    assert.match(layout.warnings[0], /sensor\.return_temp_gone/);
  });

  test("wires a block keyed by shorthand through its id", () => {
    const data = payload({ circuits: [circuit({ id: "mf_circuit", name: "MF circuit" })] });
    const config = {
      type: "custom:multi2zone-heating-diagram",
      circuits: {
        mf: { id: "mf_circuit", pump: "binary_sensor.pump1", flow: "sensor.flow" },
      },
    };

    const layout = buildDiagram(data, config, lookupFrom(LIVE));
    const pump = layout.nodes.find((node) => node.kind === "pump");

    assert.equal(pump.on, true, "the alias selects the circuit");
    assert.equal(pump.value, "16.0 L/min", "and with it the flow reading");
    assert.deepEqual(layout.warnings, []);
  });

  test("wires a room block keyed by shorthand through its id", () => {
    const data = payload({
      rooms: [roomPayload({ id: "mf_sport", name: "Sport" })],
      circuits: [circuit({ id: "c1" })],
    });
    const config = {
      type: "custom:multi2zone-heating-diagram",
      rooms: { sport: { id: "mf_sport", climate: "climate.thermostat_floor" } },
    };

    const layout = buildDiagram(data, config, lookupFrom({ ...LIVE, ...floorLive }));
    const node = layout.nodes.find((entry) => entry.kind === "room");

    assert.equal(node.value, "19.5 °C");
    assert.equal(node.title, "Sport", "the system's name still labels the box");
    assert.deepEqual(layout.warnings, []);
  });

  test("a circuit warning says what to use as the key", () => {
    const data = payload({ circuits: [circuit({ id: "mf_circuit", name: "MF circuit" })] });
    const config = {
      type: "custom:multi2zone-heating-diagram",
      circuits: { mf: { pump: "binary_sensor.pump1" } },
    };

    const layout = buildDiagram(data, config, lookupFrom(LIVE));
    assert.equal(layout.warnings.length, 1);
    assert.match(layout.warnings[0], /mf_circuit \(MF circuit\)/);
    assert.match(layout.warnings[0], /id: <id>/);
  });

  test("draws a declared room once when the system already owns it", () => {
    const data = payload({
      rooms: [room({ id: "bf_lab", name: "Lab", circuit_id: "c1" })],
      circuits: [circuit({ id: "c1", name: "Loop 1" })],
    });
    const config = {
      type: "custom:multi2zone-heating-diagram",
      circuits: { c1: { ...CONFIG.circuits.c1, rooms: ["lab"] } },
      rooms: { lab: { name: "Lab", climate: "climate.thermostat_floor" } },
    };

    const layout = buildDiagram(data, config, lookupFrom({ ...LIVE, ...floorLive }));
    const rooms = layout.nodes.filter((node) => node.kind === "room");

    assert.equal(rooms.length, 1, "one Lab, not two");
    assert.equal(rooms[0].title, "Lab");
    assert.equal(layout.warnings.length, 1);
    assert.match(layout.warnings[0], /circuits\.c1\.rooms: lab/);
    assert.match(layout.warnings[0], /already a room of this circuit/);
  });

  test("still draws a declared room the system does not own", () => {
    const data = payload({
      rooms: [room({ id: "bf_lab", name: "Lab", circuit_id: "c1" })],
      circuits: [circuit({ id: "c1", name: "Loop 1" })],
    });
    const config = {
      type: "custom:multi2zone-heating-diagram",
      circuits: { c1: { ...CONFIG.circuits.c1, rooms: ["bathroom"] } },
      rooms: { bathroom: { name: "Bathroom", temperature: "sensor.bath" } },
    };

    const layout = buildDiagram(
      data,
      config,
      lookupFrom({ ...LIVE, ...floorLive, "sensor.bath": { state: "22", unit: "°C" } })
    );
    const rooms = layout.nodes.filter((node) => node.kind === "room");

    assert.equal(rooms.length, 2);
    assert.equal(
      layout.warnings.filter((entry) => entry.includes("already a room")).length,
      0
    );
  });

  test("a room warning lists the rooms the system reports", () => {
    const data = payload({
      rooms: [room({ id: "mf_sport", name: "Sport" })],
      circuits: [circuit({ id: "c1" })],
    });
    const config = {
      type: "custom:multi2zone-heating-diagram",
      rooms: { sport_room: { climate: "climate.sport" } },
    };

    const layout = buildDiagram(data, config, lookupFrom(LIVE));
    const warning = layout.warnings.find((entry) => entry.includes("rooms.sport_room"));
    assert.match(warning, /mf_sport \(Sport\)/);
  });

  test("does not warn about a circuit block that matches nothing twice", () => {
    const data = payload({ circuits: [circuit({ id: "c1", name: "Loop 1" })] });
    const config = {
      type: "custom:multi2zone-heating-diagram",
      circuits: { bf: { pump: "binary_sensor.nowhere" } },
    };

    const layout = buildDiagram(data, config, lookupFrom(LIVE));
    assert.equal(layout.warnings.length, 1, "one reason, not two");
  });
});

// ---- what the bubbles say when there is no reading ---------------------------

describe("missing readings", () => {
  test("a pump with no entity says so", () => {
    const layout = layoutWith({}, { type: "custom:multi2zone-heating-diagram" });
    assert.equal(fact(layout, "running").value, "no pump configured");
  });

  test("a pump whose entity is gone says that instead of off", () => {
    const layout = layoutWith(
      {},
      {
        ...CONFIG,
        circuits: { c1: { ...CONFIG.circuits.c1, pump: "binary_sensor.gone" } },
      }
    );
    assert.equal(fact(layout, "running").value, "not found in Home Assistant");
    assert.equal(
      layout.nodes.find((node) => node.kind === "pump").on,
      false,
      "and the pump is still drawn as stopped"
    );
  });

  test("an emitter with no sensor of its own names the missing flow temperature", () => {
    const layout = layoutWith(
      {},
      { type: "custom:multi2zone-heating-diagram" }
    );
    const emitter = layout.nodes.find((node) => node.kind === "emitter");
    const forward = emitter.groups
      .flatMap((group) => group.facts)
      .find((fact) => fact.label === "forward (no emitter sensor)");
    assert.equal(forward.value, "no flow_temp on the circuit");
  });

  test("a room with no thermostat says which one it looked for", () => {
    const layout = layoutWith({}, { type: "custom:multi2zone-heating-diagram" });
    const roomNode = layout.nodes.find((node) => node.kind === "room");
    const thermostat = roomNode.groups.find(
      (group) => group.title === "Thermostat"
    );
    assert.match(thermostat.facts[0].value, /rooms\.living\.climate/);
  });
});

// ---- readings on the drawing -------------------------------------------------

describe("pipe readings", () => {
  const withTemps = (states = {}) =>
    layoutWith({ "sensor.flow_temp": { state: "38.5", unit: "°C" }, "sensor.return_temp": { state: "31.2", unit: "°C" }, ...states });

  test("the forward and return go on the risers, not only in the bubble", () => {
    const layout = withTemps();
    const texts = layout.labels.map((label) => label.text);

    assert.ok(texts.includes("38.5 °C"), `expected the forward reading, got ${texts}`);
    assert.ok(texts.includes("31.2 °C"), `expected the return reading, got ${texts}`);

    const forward = layout.labels.find((label) => label.text === "38.5 °C");
    const back = layout.labels.find((label) => label.text === "31.2 °C");
    assert.match(forward.color, /^rgb\(/);
    assert.match(back.color, /^rgb\(/);
    assert.notEqual(forward.color, back.color);
  });

  test("a return above the forward is marked as ignored", () => {
    const layout = withTemps({
      "sensor.flow_temp": { state: "30", unit: "°C" },
      "sensor.return_temp": { state: "34", unit: "°C" },
    });
    const texts = layout.labels.map((label) => label.text);
    assert.ok(texts.some((text) => text.includes("34.0 °C") && text.includes("ignored")));
  });

  test("no reading, no label", () => {
    const layout = buildDiagram(payload(), { type: "custom:multi2zone-heating-diagram" }, lookupFrom(LIVE));
    assert.deepEqual(
      layout.labels.filter((label) => label.text.includes("°C")),
      []
    );
  });

  test("an emitter with no sensor shows the water it receives", () => {
    const layout = withTemps();
    const emitter = layout.nodes.find((node) => node.kind === "emitter");
    assert.equal(emitter.value, "38.5 °C");
    const facts = emitter.groups.flatMap((group) => group.facts);
    assert.ok(facts.some((fact) => fact.label.startsWith("forward")));
  });

  test("an emitter with its own sensor keeps it", () => {
    const data = payload();
    const config = {
      type: "custom:multi2zone-heating-diagram",
      circuits: { c1: { flow_temp: "sensor.flow_temp", return_temp: "sensor.return_temp" } },
      rooms: { living: { emitter: "sensor.slab", emitter_label: "floor" } },
    };
    const layout = buildDiagram(
      data,
      config,
      lookupFrom({ ...LIVE, "sensor.slab": { state: "24.4", unit: "°C" }, "sensor.flow_temp": { state: "38.5", unit: "°C" } })
    );
    const emitter = layout.nodes.find((node) => node.kind === "emitter");
    assert.equal(emitter.value, "24.4 °C");
    assert.equal(emitter.title, "floor");
  });
});
