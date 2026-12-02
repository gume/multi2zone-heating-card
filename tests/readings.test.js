/**
 * Tests for the room readings of the list card.
 *
 * `src/readings.ts` is a pure function over the payload and a lookup of live
 * entities, so the temperature resolution can be checked without a browser.
 * Run with `npm test`, which compiles the module to `build-test/` first.
 */
import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { roomReading } from "../build-test/readings.js";

// ---- fixtures -----------------------------------------------------------------

function room(overrides = {}) {
  return {
    id: "living",
    name: "Living",
    circuit_id: "c1",
    device_id: "device_living",
    request_entity_id: null,
    request_kind: "switch",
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
    entities: {},
    ...overrides,
  };
}

/** A lookup over a plain entity table, shaped like Home Assistant state. */
function lookupOf(entities) {
  return (entityId) => entities[entityId];
}

function climate(current, target, extra = {}) {
  return {
    state: "heat",
    attributes: { current_temperature: current, temperature: target, ...extra },
  };
}

// ---- resolution ---------------------------------------------------------------

describe("room readings", () => {
  test("a room asking through a thermostat shows its temperature and setpoint", () => {
    const reading = roomReading(
      room({ request_entity_id: "climate.living", request_kind: "climate" }),
      undefined,
      lookupOf({ "climate.living": climate(21.44, 22) })
    );
    assert.equal(reading.temperature, "21.4 °C");
    assert.equal(reading.setpoint, "22.0 °C");
    assert.equal(reading.entityId, "climate.living");
    assert.equal(reading.setpointEntityId, "climate.living");
  });

  test("the card configuration names the thermostat when the integration does not", () => {
    const reading = roomReading(
      room(),
      { climate: "climate.dining" },
      lookupOf({ "climate.dining": climate(19, 20) })
    );
    assert.equal(reading.temperature, "19.0 °C");
    assert.equal(reading.entityId, "climate.dining");
  });

  test("the configured thermostat wins over the one the room asks through", () => {
    const reading = roomReading(
      room({ request_entity_id: "climate.living", request_kind: "climate" }),
      { climate: "climate.sitting" },
      lookupOf({
        "climate.living": climate(21, 22),
        "climate.sitting": climate(17, 18),
      })
    );
    assert.equal(reading.temperature, "17.0 °C");
  });

  test("a room without any configuration falls back to climate.<room id>", () => {
    const reading = roomReading(
      room(),
      undefined,
      lookupOf({ "climate.living": climate(20.5, 21) })
    );
    assert.equal(reading.temperature, "20.5 °C");
  });

  test("a room whose thermostat is named after the room name is still found", () => {
    const reading = roomReading(
      room({ id: "bed_room", name: "Bed Room" }),
      undefined,
      lookupOf({ "climate.bed_room": climate(18, 19) })
    );
    assert.equal(reading.temperature, "18.0 °C");
  });

  test("a room with no thermostat uses the configured thermometer", () => {
    const reading = roomReading(
      room(),
      { temperature: "sensor.bathroom_temperature" },
      lookupOf({
        "sensor.bathroom_temperature": {
          state: "23.25",
          unit: "°C",
          attributes: {},
        },
      })
    );
    assert.equal(reading.temperature, "23.3 °C");
    assert.equal(reading.setpoint, undefined);
    assert.equal(reading.entityId, "sensor.bathroom_temperature");
  });

  test("the thermostat is preferred over the configured thermometer", () => {
    const reading = roomReading(
      room(),
      { climate: "climate.living", temperature: "sensor.living_temperature" },
      lookupOf({
        "climate.living": climate(21, 22),
        "sensor.living_temperature": { state: "30", unit: "°C", attributes: {} },
      })
    );
    assert.equal(reading.temperature, "21.0 °C");
  });

  test("a configured thermometer that is missing is not invented", () => {
    const reading = roomReading(
      room(),
      { temperature: "sensor.gone" },
      lookupOf({})
    );
    assert.equal(reading.temperature, undefined);
    assert.equal(reading.setpoint, undefined);
  });

  test("a room with no source at all reads nothing", () => {
    const reading = roomReading(room(), undefined, lookupOf({}));
    assert.deepEqual(reading, {
      temperature: undefined,
      setpoint: undefined,
      entityId: undefined,
      setpointEntityId: undefined,
    });
  });

  test("the temperature is formatted in the unit the interface uses", () => {
    const reading = roomReading(
      room(),
      undefined,
      lookupOf({ "climate.living": climate(70.7, 71.6) }),
      "°F"
    );
    assert.equal(reading.temperature, "70.7 °F");
    assert.equal(reading.setpoint, "71.6 °F");
  });

  test("a thermostat without a target still reports its temperature", () => {
    const reading = roomReading(
      room(),
      undefined,
      lookupOf({
        "climate.living": {
          state: "heat",
          attributes: { current_temperature: 21.5 },
        },
      })
    );
    assert.equal(reading.temperature, "21.5 °C");
    assert.equal(reading.setpoint, undefined);
    assert.equal(reading.setpointEntityId, undefined);
  });
});
