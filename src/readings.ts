/**
 * Room readings for the list card.
 *
 * The integration knows the rooms and their decisions, but not which sensor
 * measures what: a room asks for heat through a thermostat, a switch or a binary
 * sensor, and only the first of those carries a temperature.  The reading is
 * therefore resolved from the entities the card can see — the room's own
 * thermostat when it has one, a thermometer named in the card configuration
 * otherwise — exactly as the diagram card does it.
 */

import { formatEntity, slug, type EntityLookup } from "./diagram.js";
import type { RoomPayload } from "./types";

/** Per-room overrides in the card configuration. */
export interface RoomReadingConfig {
  /** the room's thermostat: current temperature and setpoint */
  climate?: string;
  /** the room's thermometer, for a room without a thermostat */
  temperature?: string;
}

export interface RoomReading {
  /** the temperature, formatted with its unit */
  temperature?: string;
  /** what the thermostat is asking for */
  setpoint?: string;
  /** the entity the temperature comes from */
  entityId?: string;
  /** the entity the setpoint comes from */
  setpointEntityId?: string;
}

function numberAttribute(
  live: { attributes?: Record<string, unknown> } | undefined,
  key: string
): number | undefined {
  const raw = live?.attributes?.[key];
  const parsed = typeof raw === "number" ? raw : Number(raw);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function degrees(celsius: number, unit: string): string {
  return unit ? `${celsius.toFixed(1)} ${unit}` : `${celsius.toFixed(1)}°`;
}

/**
 * The room's thermostat: the one the card is told about, the one the room asks
 * for heat through, then the usual `climate.<room>` naming as a last resort.
 */
function climateOf(
  room: RoomPayload,
  config: RoomReadingConfig | undefined,
  lookup: EntityLookup
): string | undefined {
  const candidates = [
    config?.climate,
    room.request_kind === "climate" ? room.request_entity_id : undefined,
    `climate.${slug(room.id)}`,
    `climate.${slug(room.name)}`,
  ].filter((candidate): candidate is string => Boolean(candidate));
  return candidates.find((entityId) => lookup(entityId) !== undefined);
}

/** What one room shows: its temperature and, when it has one, its setpoint. */
export function roomReading(
  room: RoomPayload,
  config: RoomReadingConfig | undefined,
  lookup: EntityLookup,
  unit = "°C"
): RoomReading {
  const climateId = climateOf(room, config, lookup);
  const climate = climateId === undefined ? undefined : lookup(climateId);
  const current = numberAttribute(climate, "current_temperature");
  const target = numberAttribute(climate, "temperature");

  const sensorId = config?.temperature;
  const sensor = sensorId === undefined ? undefined : lookup(sensorId);

  const temperature =
    current !== undefined
      ? degrees(current, unit)
      : sensor === undefined
        ? undefined
        : formatEntity(sensor);

  return {
    temperature,
    setpoint: target === undefined ? undefined : degrees(target, unit),
    entityId: current !== undefined ? climateId : sensor === undefined ? undefined : sensorId,
    setpointEntityId: target === undefined ? undefined : climateId,
  };
}
