/**
 * Layout for the hydraulic schematic of a Multi2Zone system.
 *
 * The drawing follows the physical wiring rather than the integration's model:
 * the heat source at the top, a supply and a return manifold under it, and one
 * vertical column per circuit.  On the forward line of a column sits the mixer
 * of an external circuit, then the pump; the emitters hang between the forward
 * and return lines with their room to the right.  A running pump moves its own
 * gate, so no separate loop switch is drawn.
 *
 * Everything in this module is pure: it takes the websocket payload, the card
 * configuration and a lookup of live entities, and returns nodes, pipes and
 * labels with absolute coordinates.
 */

import type {
  BoilerPayload,
  CircuitPayload,
  ExternalCircuitPayload,
  RoomPayload,
  SystemPayload,
} from "./types";

export type Tone = "on" | "off" | "warn" | "bad" | "idle";

export interface LiveEntity {
  state: string;
  unit?: string;
  name?: string;
  attributes?: Record<string, unknown>;
}

export type EntityLookup = (entityId: string) => LiveEntity | undefined;

export interface Fact {
  label: string;
  value: string;
  /** where the value comes from, shown small in the bubble */
  note?: string;
}

export interface FactGroup {
  title: string;
  facts: Fact[];
}

export interface NodeBadge {
  letter: string;
  on: boolean;
}

export interface DiagramNode {
  key: string;
  kind: "boiler" | "outdoor" | "pump" | "mixer" | "emitter" | "room";
  shape: "rect" | "circle";
  /** rect: top-left corner.  circle: centre. */
  x: number;
  y: number;
  w: number;
  h: number;
  title?: string;
  value?: string;
  sub?: string;
  badges?: NodeBadge[];
  tone: Tone;
  on?: boolean;
  entityId?: string;
  /** an emitter in use is washed in the colour of the water running through it */
  fill?: string;
  /** a mixer reports how far it is open, 0..1 */
  opening?: number;
  groups: FactGroup[];
}

export interface DiagramPipe {
  points: Array<[number, number]>;
  kind: "supply" | "return";
  /** a live line is drawn in its medium's colour, an idle one muted */
  live: boolean;
  width?: number;
  /** the colour of the water in this segment; forward red, return blue */
  color?: string;
}

/** A moving dashed line: the water travelling from the supply back to the return. */
export interface DiagramFlow {
  key: string;
  points: Array<[number, number]>;
  /** colour of the water, from cold blue to hot red */
  color: string;
  /** seconds for one dash to travel its own length */
  duration: number;
}

export interface DiagramLabel {
  x: number;
  y: number;
  text: string;
  size?: number;
  anchor?: "start" | "middle" | "end";
  live?: boolean;
  bold?: boolean;
  /** the colour of the reading, when it belongs to the water */
  color?: string;
}

export interface DiagramColumn {
  x: number;
  w: number;
  title: string;
  external: boolean;
  live: boolean;
}

export interface DiagramLayout {
  width: number;
  height: number;
  nodes: DiagramNode[];
  pipes: DiagramPipe[];
  flows: DiagramFlow[];
  labels: DiagramLabel[];
  columns: DiagramColumn[];
  legendY: number;
  /** configuration that matches nothing in the payload, and why */
  warnings: string[];
}

// ---- card configuration -------------------------------------------------------

export interface MixerConfig {
  position?: string;
  temperature?: string;
  target?: string;
}

export interface CircuitConfig {
  /**
   * The circuit this block is about, when the key is your own shorthand.  It
   * takes the id the system reports or its name, so `mf: { id: mf_circuit }`
   * wires the circuit called `mf_circuit` and keeps the short key.
   */
  id?: string;
  /** the circuit's name in the system, matched like `id` */
  name?: string;
  pump?: string;
  flow?: string;
  /** the pump's two pipe thermometers */
  flow_temp?: string;
  return_temp?: string;
  switch?: string;
  mixer?: MixerConfig;
  /** rooms that belong to this circuit but are not part of the system (external) */
  rooms?: string[];
  entities?: string[];
}

export interface RoomDiagramConfig {
  /** the room this block is about: the id the system reports, or its name */
  id?: string;
  name?: string;
  climate?: string;
  /** the room reading when there is no climate entity */
  temperature?: string;
  emitter?: string;
  emitter_label?: string;
  entities?: string[];
}

export interface DiagramCardConfig {
  type: string;
  title?: string;
  entry_id?: string;
  /** stripped from entity names, so bubbles do not repeat the same prefix */
  entity_prefix?: string;
  outdoor?: string[];
  heat_source?: { name?: string; entities?: string[] };
  circuits?: Record<string, CircuitConfig>;
  rooms?: Record<string, RoomDiagramConfig>;
}

// ---- geometry -----------------------------------------------------------------

const M = 26;
const COL_W = 320;
const BOILER_W = 170;
const BOILER_H = 64;
const BOILER_Y = 18;
const OUTDOOR_W = 120;
const OUTDOOR_H = 64;
const BUS_SUPPLY_Y = 112;
const BUS_RETURN_Y = 120;
const FX_OFF = 30;
const EMIT_OFF = 44;
const EMIT_W = 96;
const EMIT_H = 48;
const RX_OFF = 176;
const ROOM_OFF = 196;
const ROOM_W = 112;
const ROOM_H = 64;
const VALVE_Y = 138;
const PUMP_Y = 198;
const ROWS_Y0 = 260;
const ROW_H = 80;
const LEGEND_H = 34;

// ---- helpers ------------------------------------------------------------------

export function slug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function stateTone(state: string | null | undefined): Tone {
  switch (state) {
    case "heating":
    case "active":
    case "external":
    case "cooling":
      return "on";
    case "demand":
    case "preheat":
    case "waiting":
    case "overrun":
    case "cooldown":
    case "passive_heat":
      return "warn";
    case "fault":
    case "inhibited":
    case "disabled":
      return "bad";
    case "idle":
    case "off":
    case "none":
      return "idle";
    default:
      return "idle";
  }
}

function onOff(value: boolean | null | undefined): string {
  if (value === null || value === undefined) {
    return "—";
  }
  return value ? "on" : "off";
}

function temp(value: unknown): string | undefined {
  const parsed = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(parsed)) {
    return undefined;
  }
  return `${parsed.toFixed(1)} °C`;
}

/** One decimal for a numeric state, the raw state otherwise, plus the unit. */
export function formatEntity(live: LiveEntity | undefined): string {
  if (!live) {
    return "—";
  }
  const parsed = Number(live.state);
  const value =
    live.state.trim() !== "" && Number.isFinite(parsed)
      ? parsed.toFixed(Math.abs(parsed) >= 100 ? 0 : 1)
      : live.state;
  return live.unit ? `${value} ${live.unit}` : value;
}

/** A configured reading, or why it has none: an absent entity is not a zero. */
function readingOf(
  entityId: string | undefined,
  live: LiveEntity | undefined
): string {
  if (!entityId) {
    return "not configured";
  }
  return live ? formatEntity(live) : "not found in Home Assistant";
}

function numericState(live: LiveEntity | undefined): number | undefined {
  if (!live) {
    return undefined;
  }
  const parsed = Number(live.state);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function attrNumber(live: LiveEntity | undefined, key: string): number | undefined {
  const raw = live?.attributes?.[key];
  const parsed = typeof raw === "number" ? raw : Number(raw);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function attrString(live: LiveEntity | undefined, key: string): string | undefined {
  const raw = live?.attributes?.[key];
  return typeof raw === "string" && raw ? raw : undefined;
}

function entityFacts(
  entityIds: string[] | undefined,
  lookup: EntityLookup,
  skip: Array<string | null | undefined> = [],
  prefix = ""
): Fact[] {
  const seen = new Set(skip.filter(Boolean) as string[]);
  const facts: Fact[] = [];
  for (const entityId of entityIds ?? []) {
    if (seen.has(entityId)) {
      continue;
    }
    seen.add(entityId);
    const live = lookup(entityId);
    if (!live) {
      facts.push({ label: entityId, value: "not found" });
      continue;
    }
    const name = live.name || entityId;
    facts.push({
      label: prefix && name.startsWith(prefix) ? name.slice(prefix.length) : name,
      value: formatEntity(live),
      note: entityId,
    });
  }
  return facts;
}

/** Mixer positions arrive either as a fraction or already as a percentage. */
function percentOf(live: LiveEntity | undefined): number | undefined {
  const value = numericState(live);
  if (value === undefined) {
    return undefined;
  }
  return live?.unit === "%" ? value : value * 100;
}

/** Coldest and hottest water the scale resolves, with its colour. */
const WATER_STOPS: Array<[number, [number, number, number]]> = [
  [15, [47, 111, 176]],
  [25, [79, 154, 192]],
  [35, [200, 138, 60]],
  [45, [210, 105, 58]],
  [55, [217, 71, 58]],
];

/** Forward water is always red: light when cool, dark when hot. */
const SUPPLY_STOPS: Array<[number, [number, number, number]]> = [
  [15, [247, 196, 186]],
  [25, [240, 158, 142]],
  [35, [224, 110, 92]],
  [45, [196, 58, 46]],
  [60, [138, 24, 18]],
];

/** Return water is always blue: dark when cool, light when hot. */
const RETURN_STOPS: Array<[number, [number, number, number]]> = [
  [15, [24, 48, 92]],
  [25, [38, 76, 138]],
  [35, [70, 120, 184]],
  [45, [118, 168, 218]],
  [60, [180, 214, 240]],
];

/** Interpolate a stop table, clamped at both ends. */
function rampColor(
  stops: Array<[number, [number, number, number]]>,
  celsius: number | undefined,
  fallback: number
): string {
  const first = stops[0];
  const last = stops[stops.length - 1];
  const wanted =
    celsius === undefined || !Number.isFinite(celsius) ? fallback : celsius;
  const value = Math.min(last[0], Math.max(first[0], wanted));
  for (let index = 1; index < stops.length; index += 1) {
    const [highTemp, highColor] = stops[index];
    const [lowTemp, lowColor] = stops[index - 1];
    if (value <= highTemp) {
      const ratio = highTemp === lowTemp ? 0 : (value - lowTemp) / (highTemp - lowTemp);
      const rgb = lowColor.map((channel, channelIndex) =>
        Math.round(channel + (highColor[channelIndex] - channel) * ratio)
      );
      return `rgb(${rgb.join(", ")})`;
    }
  }
  return `rgb(${last[1].join(", ")})`;
}

/**
 * The colour of water at a temperature: blue when the loop is cold, amber in
 * the middle of a heating curve, red at the top of it.
 */
export function waterColor(celsius: number | undefined): string {
  return rampColor(WATER_STOPS, celsius, 40);
}

/**
 * The colour of the forward line.  Always a red, from a pale wash at the cold
 * end to a deep red at the hot end, so it reads as supply even when the water
 * is barely lukewarm.
 */
export function supplyColor(celsius: number | undefined): string {
  return rampColor(SUPPLY_STOPS, celsius, 40);
}

/**
 * The colour of the return line.  Always a blue, deep when the water coming
 * back is cold and pale when it is still warm, so the two legs of a loop never
 * look the same even when their temperatures nearly are.
 */
export function returnColor(celsius: number | undefined): string {
  return rampColor(RETURN_STOPS, celsius, 40);
}

/** The card may only have a temperature entity where the source is a climate. */
function roomClimate(
  room: RoomPayload,
  config: RoomDiagramConfig | undefined,
  lookup: EntityLookup
): { entityId: string; live: LiveEntity } | undefined {
  const candidates = [
    config?.climate,
    `climate.${slug(room.id)}`,
    `climate.${slug(room.name)}`,
  ].filter(Boolean) as string[];
  for (const entityId of candidates) {
    const live = lookup(entityId);
    if (live) {
      return { entityId, live };
    }
  }
  return undefined;
}

function roomTemperature(
  room: RoomPayload,
  config: RoomDiagramConfig | undefined,
  lookup: EntityLookup
): string | undefined {
  const climate = roomClimate(room, config, lookup);
  const fromClimate = temp(attrNumber(climate?.live, "current_temperature"));
  return fromClimate ?? configTemperature(config, lookup);
}

/** The reading of a room: its thermostat, then its configured thermometer. */
function configTemperature(
  config: RoomDiagramConfig | undefined,
  lookup: EntityLookup
): string | undefined {
  if (config?.temperature) {
    return formatEntity(lookup(config.temperature));
  }
  for (const entityId of config?.entities ?? []) {
    const live = lookup(entityId);
    if (live && (live.unit === "°C" || live.unit === "°F")) {
      return formatEntity(live);
    }
  }
  return undefined;
}

function setpoint(
  room: RoomPayload,
  config: RoomDiagramConfig | undefined,
  lookup: EntityLookup
): string | undefined {
  const climate = roomClimate(room, config, lookup);
  const target = attrNumber(climate?.live, "temperature");
  return target === undefined ? undefined : `set ${target.toFixed(1)} °C`;
}

function powerFact(
  entityIds: string[] | undefined,
  lookup: EntityLookup
): string | undefined {
  for (const entityId of entityIds ?? []) {
    const live = lookup(entityId);
    if (live && live.unit === "kW") {
      return formatEntity(live);
    }
  }
  return undefined;
}

// ---- boiler / outdoor ---------------------------------------------------------

function boilerGroups(
  boiler: BoilerPayload,
  lookup: EntityLookup,
  entities: string[] | undefined,
  prefix: string
): FactGroup[] {
  const groups: FactGroup[] = [
    {
      title: "Decision",
      facts: [
        { label: "state", value: boiler.state },
        { label: "mode", value: boiler.mode },
        { label: "demand", value: onOff(boiler.demand) },
        { label: "desired", value: onOff(boiler.desired_on) },
        { label: "active", value: onOff(boiler.active) },
        { label: "external on", value: onOff(boiler.external_on) },
        { label: "inhibited", value: boiler.inhibited ? boiler.inhibit_reason : "no" },
        { label: "unexpected on", value: onOff(boiler.unexpected_on) },
        {
          label: "health",
          value: boiler.health_ok ? "ok" : boiler.health_reason || "fault",
        },
      ],
    },
  ];
  const facts = entityFacts(entities, lookup, [], prefix);
  if (facts.length) {
    groups.push({ title: "Sensors", facts });
  }
  return groups;
}

// ---- layout -------------------------------------------------------------------

export function buildDiagram(
  payload: SystemPayload,
  config: DiagramCardConfig,
  lookup: EntityLookup
): DiagramLayout {
  const nodes: DiagramNode[] = [];
  const pipes: DiagramPipe[] = [];
  const flows: DiagramFlow[] = [];
  const labels: DiagramLabel[] = [];
  const columns: DiagramColumn[] = [];

  const normalise = (value: string): string =>
    value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "");

  const circuitConfigs = config.circuits ?? {};
  const circuitConfigByName = new Map<string, CircuitConfig>();
  for (const [key, entry] of Object.entries(circuitConfigs)) {
    circuitConfigByName.set(normalise(key), entry);
    if (entry?.id) {
      circuitConfigByName.set(normalise(entry.id), entry);
    }
    if (entry?.name) {
      circuitConfigByName.set(normalise(entry.name), entry);
    }
  }
  const usedCircuitConfigs = new Set<CircuitConfig>();
  // A circuit block is matched by its key, then by the `id` or `name` it
  // declares, then by the name the system gives the circuit.  Rooms were
  // already matched by name, and writing a short key with an `id:` alias is
  // easier than renaming the block to the id the integration invented.
  const circuitConfig = (id: string, name?: string): CircuitConfig => {
    const match =
      circuitConfigs[id] ??
      circuitConfigByName.get(normalise(id)) ??
      (name ? circuitConfigByName.get(normalise(name)) : undefined);
    if (match) {
      usedCircuitConfigs.add(match);
    }
    return match ?? {};
  };

  // A room is matched by id, then by the name the system gives it.  Room ids are
  // the integration's, and users write YAML against the room *names* they see -
  // so matching by name turns a silent column of dashes into the intended wiring.
  const roomConfigs = config.rooms ?? {};
  const roomConfigByName = new Map<string, RoomDiagramConfig>();
  for (const [key, entry] of Object.entries(roomConfigs)) {
    roomConfigByName.set(normalise(key), entry);
    if (entry?.id) {
      roomConfigByName.set(normalise(entry.id), entry);
    }
    if (entry?.name) {
      roomConfigByName.set(normalise(entry.name), entry);
    }
  }
  const usedRoomConfigs = new Set<RoomDiagramConfig>();
  const matchedRoomConfig = (
    id: string,
    name?: string
  ): RoomDiagramConfig | undefined => {
    const match =
      roomConfigs[id] ??
      roomConfigByName.get(normalise(id)) ??
      (name ? roomConfigByName.get(normalise(name)) : undefined);
    if (match) {
      usedRoomConfigs.add(match);
    }
    return match;
  };
  const roomConfig = (id: string, name?: string): RoomDiagramConfig | undefined =>
    matchedRoomConfig(id, name);

  const roomsByCircuit = new Map<string, RoomPayload[]>();
  for (const room of payload.rooms) {
    const list = roomsByCircuit.get(room.circuit_id) ?? [];
    list.push(room);
    roomsByCircuit.set(room.circuit_id, list);
  }
  for (const list of roomsByCircuit.values()) {
    list.sort((a, b) => a.name.localeCompare(b.name));
  }

  type Column = {
    id: string;
    name: string;
    external: boolean;
    circuit?: CircuitPayload;
    externalCircuit?: ExternalCircuitPayload;
    rooms: RoomPayload[];
    externalRoomIds: string[];
  };

  const columnSpecs: Column[] = [
    ...payload.circuits.map((circuit) => ({
      id: circuit.id,
      name: circuit.name,
      external: false,
      circuit,
      rooms: roomsByCircuit.get(circuit.id) ?? [],
      externalRoomIds: circuitConfig(circuit.id, circuit.name).rooms ?? [],
    })),
    ...payload.external_circuits.map((circuit) => ({
      id: circuit.id,
      name: circuit.name,
      external: true,
      externalCircuit: circuit,
      rooms: roomsByCircuit.get(circuit.id) ?? [],
      externalRoomIds: circuitConfig(circuit.id, circuit.name).rooms ?? [],
    })),
  ];

  const known = new Set(columnSpecs.map((column) => column.id));
  for (const [circuitId, rooms] of roomsByCircuit) {
    if (!known.has(circuitId)) {
      columnSpecs.push({
        id: circuitId,
        name: circuitId,
        external: false,
        rooms,
        externalRoomIds: [],
      });
    }
  }

  const nCols = Math.max(1, columnSpecs.length);
  const width = M * 2 + nCols * COL_W;
  const centre = width / 2;

  // manifold buses: drawn in the water colour once anything is flowing, so the
  // links under the boiler are not grey while the plant is running
  const supplyBus: DiagramPipe = {
    points: [
      [M, BUS_SUPPLY_Y],
      [width - M, BUS_SUPPLY_Y],
    ],
    kind: "supply",
    live: false,
    width: 3.5,
  };
  const returnBus: DiagramPipe = {
    points: [
      [M, BUS_RETURN_Y],
      [width - M, BUS_RETURN_Y],
    ],
    kind: "return",
    live: false,
    width: 3.5,
  };
  pipes.push(supplyBus, returnBus);

  let hottestForward: number | undefined;
  let coolestBack: number | undefined;
  let anyFlowing = false;

  // heat source
  const boiler = payload.boiler;
  const heatSourceEntities = config.heat_source?.entities;
  if (boiler) {
    const bx = centre - BOILER_W / 2;
    const boilerFacts = entityFacts(
      heatSourceEntities,
      lookup,
      [],
      config.entity_prefix
    );
    const firstTemperature = boilerFacts.find((fact) => fact.value.includes("°C"));
    nodes.push({
      key: "boiler",
      kind: "boiler",
      shape: "rect",
      x: bx,
      y: BOILER_Y,
      w: BOILER_W,
      h: BOILER_H,
      title: config.heat_source?.name ?? "Boiler",
      value: firstTemperature
        ? firstTemperature.value.split(" · ")[0]
        : boiler.state,
      sub: `${boiler.state} · demand ${onOff(boiler.demand)}`,
      tone: stateTone(boiler.state),
      on: Boolean(boiler.active),
      entityId:
        payload.entities.boiler_state ??
        (heatSourceEntities && heatSourceEntities[0]) ??
        undefined,
      groups: boilerGroups(
        boiler,
        lookup,
        heatSourceEntities,
        config.entity_prefix ?? ""
      ),
    });
    const stubTop = BOILER_Y + BOILER_H;
    const sourceTemp = (heatSourceEntities ?? [])
      .map((entityId) => lookup(entityId))
      .filter((live) => live?.unit === "°C")
      .map((live) => numericState(live))
      .find((value) => value !== undefined);
    const sourceWater = supplyColor(sourceTemp);
    const sourceBack = returnColor(sourceTemp);
    pipes.push({
      points: [
        [centre - 46, stubTop],
        [centre - 46, BUS_SUPPLY_Y],
      ],
      kind: "supply",
      live: Boolean(boiler.active),
      width: 3.5,
      color: boiler.active ? sourceWater : undefined,
    });
    pipes.push({
      points: [
        [centre + 46, stubTop],
        [centre + 46, BUS_RETURN_Y],
      ],
      kind: "return",
      live: Boolean(boiler.active),
      width: 3.5,
      color: boiler.active ? sourceBack : undefined,
    });
    if (boiler.active) {
      flows.push({
        key: "boiler-supply",
        points: [
          [centre - 46, stubTop],
          [centre - 46, BUS_SUPPLY_Y],
        ],
        color: sourceWater,
        duration: 1.6,
      });
      flows.push({
        key: "boiler-return",
        points: [
          [centre + 46, BUS_RETURN_Y],
          [centre + 46, stubTop],
        ],
        color: sourceBack,
        duration: 1.6,
      });
    }
  }

  // outdoor
  const outdoorEntities = config.outdoor ?? [];
  if (outdoorEntities.length) {
    const first = lookup(outdoorEntities[0]);
    const facts = entityFacts(
      outdoorEntities,
      lookup,
      [],
      config.entity_prefix
    );
    nodes.push({
      key: "outdoor",
      kind: "outdoor",
      shape: "rect",
      x: width - M - OUTDOOR_W,
      y: BOILER_Y,
      w: OUTDOOR_W,
      h: OUTDOOR_H,
      title: "Outside",
      value: formatEntity(first),
      tone: "idle",
      entityId: outdoorEntities[0],
      groups: [{ title: "Outside", facts }],
    });
  }

  // columns
  let maxRows = 0;
  // declared rooms that the system already draws, reported with the rest
  const deadRoomEntries: string[] = [];
  columnSpecs.forEach((column, index) => {
    const x0 = M + index * COL_W;
    const fx = x0 + FX_OFF;
    const emitX = x0 + EMIT_OFF;
    const rx = x0 + RX_OFF;
    const roomX = x0 + ROOM_OFF;
    const cfg = circuitConfig(column.id, column.name);

    const circuit = column.circuit;
    const external = column.externalCircuit;
    const circuitLive = column.external
      ? Boolean(external?.on)
      : Boolean(circuit?.active);
    const circuitState = column.external
      ? external?.state ?? null
      : circuit?.state ?? null;

    columns.push({
      x: x0,
      w: COL_W,
      title: column.name,
      external: column.external,
      live: circuitLive,
    });

    labels.push({
      x: x0 + 6,
      y: BUS_SUPPLY_Y - 12,
      text: `${column.name}${column.external ? " · external" : ""}`,
      size: 10,
      anchor: "start",
      live: circuitLive,
    });

    // rows: rooms of this column, plus the extra rooms declared in the config.
    // A declared room is skipped when the system already draws it here — the
    // same id, the same name, or the same configuration block — because the row
    // would appear twice: once with the request, demand and heating of the
    // room, once as a room the system does not own.
    const rows = column.rooms.map((room) => ({
      room,
      key: room.id,
    }));
    const drawnNames = new Set<string>();
    const drawnBlocks = new Set<RoomDiagramConfig>();
    for (const room of column.rooms) {
      drawnNames.add(normalise(room.id));
      drawnNames.add(normalise(room.name));
      const block = roomConfig(room.id, room.name);
      if (block) {
        drawnBlocks.add(block);
      }
    }
    for (const roomId of column.externalRoomIds) {
      const block = roomConfig(roomId);
      const already =
        rows.some((row) => row.key === roomId) ||
        drawnNames.has(normalise(roomId)) ||
        (block !== undefined && drawnBlocks.has(block));
      if (already) {
        deadRoomEntries.push(
          `circuits.${column.id}.rooms: ${roomId} is already a room of this circuit, so the entry draws nothing.`
        );
        continue;
      }
      rows.push({ room: undefined as unknown as RoomPayload, key: roomId });
    }
    maxRows = Math.max(maxRows, rows.length);
    const lastRowY =
      rows.length > 0 ? ROWS_Y0 + (rows.length - 1) * ROW_H + ROOM_H / 2 : ROWS_Y0;

    // water side: the pump settles the temperature pair of the whole circuit.
    // Another circuit can heat the return line above the forward one; that
    // reading is a sensor artefact, so the back is taken as the forward.
    const pumpEntityId = cfg.pump;
    const pumpLive = pumpEntityId ? lookup(pumpEntityId) : undefined;
    const running = pumpLive?.state === "on";
    const flowLive = cfg.flow ? lookup(cfg.flow) : undefined;
    const flowValue = cfg.flow ? formatEntity(flowLive) : undefined;
    const flowTempLive = cfg.flow_temp ? lookup(cfg.flow_temp) : undefined;
    const returnTempLive = cfg.return_temp ? lookup(cfg.return_temp) : undefined;
    const flowTemp = numericState(flowTempLive);
    const returnTemp = numericState(returnTempLive);
    const clamped =
      flowTemp !== undefined && returnTemp !== undefined && returnTemp > flowTemp;
    const backTemp =
      flowTemp !== undefined && returnTemp !== undefined
        ? Math.min(flowTemp, returnTemp)
        : flowTemp ?? returnTemp;
    const backReading =
      backTemp === undefined ? formatEntity(returnTempLive) : `${backTemp.toFixed(1)} °C`;
    const pipeTemps = flowTempLive
      ? `${formatEntity(flowTempLive)}${
          backTemp === undefined ? "" : ` → ${backReading}`
        }`
      : returnTempLive
        ? `→ ${backReading}`
        : undefined;

    // the pump is what makes water move: a configured pump decides, a column
    // without one falls back to the circuit's own state
    const flowing = pumpEntityId ? running : circuitLive;
    const water = supplyColor(flowTemp ?? backTemp);
    const backWater = returnColor(backTemp);
    const flowRate = numericState(flowLive);
    const flowDuration =
      flowRate !== undefined && flowRate > 0
        ? Math.min(2.6, Math.max(1.0, 12 / flowRate))
        : 2.2;

    // forward and return lines, each in the colour of its own water
    pipes.push({
      points: [
        [fx, BUS_SUPPLY_Y],
        [fx, lastRowY],
      ],
      kind: "supply",
      live: circuitLive,
      width: 3.5,
      color: circuitLive ? water : undefined,
    });
    pipes.push({
      points: [
        [rx, lastRowY],
        [rx, BUS_RETURN_Y],
      ],
      kind: "return",
      live: circuitLive,
      width: 3.5,
      color: circuitLive ? backWater : undefined,
    });

    if (flowing) {
      anyFlowing = true;
      if (flowTemp !== undefined) {
        hottestForward = Math.max(hottestForward ?? flowTemp, flowTemp);
      }
      if (backTemp !== undefined) {
        coolestBack = Math.min(coolestBack ?? backTemp, backTemp);
      }
    }

    // The forward and return readings sit on their risers: a pair of numbers in
    // a hover bubble is not a diagram, and these two are what says whether the
    // loop is doing anything.
    const readingY = 168;
    if (flowTempLive) {
      labels.push({
        x: fx + 8,
        y: readingY,
        text: formatEntity(flowTempLive),
        size: 11,
        anchor: "start",
        color: flowTemp !== undefined ? supplyColor(flowTemp) : undefined,
        bold: true,
      });
    }
    if (returnTempLive) {
      labels.push({
        x: rx + 8,
        y: readingY,
        text:
          returnTemp !== undefined && flowTemp !== undefined && returnTemp > flowTemp
            ? `${formatEntity(returnTempLive)} (ignored)`
            : formatEntity(returnTempLive),
        size: 11,
        anchor: "start",
        color: backTemp !== undefined ? returnColor(backTemp) : undefined,
        bold: true,
      });
    }

    const switchEntityId = column.external
      ? undefined
      : cfg.switch ?? circuit?.switch_entity_id ?? undefined;
    const switchLive = switchEntityId ? lookup(switchEntityId) : undefined;

    // the mixer of an external circuit sits on the forward line
    const mixer = cfg.mixer;
    if (mixer && (mixer.position || mixer.temperature || mixer.target)) {
      const position = percentOf(lookup(mixer.position ?? ""));
      const mixed = lookup(mixer.temperature ?? "");
      const target = percentOf(lookup(mixer.target ?? ""));
      const pct = (value: number | undefined): string =>
        value === undefined ? "—" : `${value.toFixed(0)} %`;
      // the bubble says why a number is missing; the drawing stays short
      const reading = (
        entityId: string | undefined,
        live: LiveEntity | undefined,
        percentage: number | undefined
      ): string =>
        !entityId
          ? "not configured"
          : live === undefined
            ? "not found in Home Assistant"
            : percentage === undefined
              ? formatEntity(live)
              : `${percentage.toFixed(0)} %`;
      nodes.push({
        key: `${column.id}-mixer`,
        kind: "mixer",
        shape: "circle",
        x: fx,
        y: VALVE_Y,
        w: 0,
        h: 0,
        title: "Mixer",
        value: pct(position),
        sub: formatEntity(mixed),
        tone: circuitLive ? "on" : "idle",
        on: circuitLive,
        opening:
          position === undefined
            ? undefined
            : Math.min(1, Math.max(0, position / 100)),
        fill: water,
        entityId: mixer.position,
        groups: [
          {
            title: "Pulse mixer",
            facts: [
              {
                label: "position",
                value: reading(
                  mixer.position,
                  lookup(mixer.position ?? ""),
                  position
                ),
                note: mixer.position,
              },
              {
                label: "target",
                value: reading(mixer.target, lookup(mixer.target ?? ""), target),
                note: mixer.target,
              },
              {
                label: "mixed",
                value: reading(mixer.temperature, mixed, undefined),
                note: mixer.temperature,
              },
            ],
          },
        ],
      });
    }

    // pump: a running pump is its own loop switch, so its bubble carries both
    nodes.push({
      key: `${column.id}-pump`,
      kind: "pump",
      shape: "circle",
      x: fx,
      y: PUMP_Y,
      w: 0,
      h: 0,
      title: "Pump",
      value: flowValue,
      sub: pipeTemps,
      tone: running ? "on" : "idle",
      on: running,
      entityId: pumpEntityId,
      fill: water,
      groups: [
        {
          title: "Pump",
          facts: [
            {
              label: "running",
              value: pumpEntityId
                ? pumpLive
                  ? pumpLive.state
                  : "not found in Home Assistant"
                : "no pump configured",
            },
            { label: "flow", value: readingOf(cfg.flow, flowLive) },
            ...(pipeTemps
              ? [
                  {
                    label: "flow temp",
                    value: formatEntity(flowTempLive),
                    note: cfg.flow_temp,
                  },
                  {
                    label: "return temp",
                    value: backReading,
                    note: cfg.return_temp,
                  },
                  ...(clamped
                    ? [
                        {
                          label: "return ignored",
                          value: `${formatEntity(returnTempLive)} above forward`,
                        },
                      ]
                    : []),
                ]
              : []),
            ...(pumpEntityId ? [{ label: "entity", value: pumpEntityId }] : []),
            ...(cfg.flow ? [{ label: "flow entity", value: cfg.flow }] : []),
            ...entityFacts(cfg.entities, lookup, [], config.entity_prefix),
          ],
        },
        {
          title: column.name,
          facts: [
            { label: "loop switch", value: switchLive ? switchLive.state : "—" },
            { label: "circuit", value: circuitState ?? "—" },
            { label: "demand", value: onOff(circuit?.demand) },
            { label: "desired", value: onOff(circuit?.desired_on) },
            { label: "active", value: onOff(circuit?.active) },
            { label: "overrun", value: onOff(circuit?.overrun) },
            { label: "external overrun", value: onOff(circuit?.external_overrun) },
            { label: "healthy", value: onOff(circuit?.healthy) },
            { label: "parity", value: circuit?.parity ?? "—" },
            ...(switchEntityId ? [{ label: "switch entity", value: switchEntityId }] : []),
          ],
        },
      ],
    });

    // rows
    rows.forEach((row, rowIndex) => {
      const rowY = ROWS_Y0 + rowIndex * ROW_H;
      const room = row.room;
      const cfgRoom = roomConfig(row.key, room?.name);
      const label = room?.name ?? cfgRoom?.name ?? row.key;
      const stubY = rowY + EMIT_H / 2;

      // the emitter is fed from the forward line and returns into the return line
      pipes.push({
        points: [
          [fx, stubY],
          [emitX, stubY],
        ],
        kind: "supply",
        live: circuitLive,
        width: 2,
        color: circuitLive ? water : undefined,
      });
      pipes.push({
        points: [
          [emitX + EMIT_W, stubY],
          [rx, stubY],
        ],
        kind: "return",
        live: circuitLive,
        width: 2,
        color: circuitLive ? backWater : undefined,
      });

      // a moving loop: forward water leaves the heat source, runs along the
      // supply manifold, down the riser and into the emitter; return water
      // leaves the emitter, drops to the return manifold and runs home again
      if (flowing) {
        const supplyOrigin = boiler ? centre - 46 : fx;
        const returnSink = boiler ? centre + 46 : rx;
        flows.push({
          key: `${column.id}-flow-${row.key}`,
          points: [
            [supplyOrigin, BUS_SUPPLY_Y],
            [fx, BUS_SUPPLY_Y],
            [fx, stubY],
            [emitX, stubY],
          ],
          color: water,
          duration: flowDuration,
        });
        flows.push({
          key: `${column.id}-return-${row.key}`,
          points: [
            [emitX + EMIT_W, stubY],
            [rx, stubY],
            [rx, BUS_RETURN_Y],
            [returnSink, BUS_RETURN_Y],
          ],
          color: backWater,
          duration: flowDuration,
        });
      }

      // emitter
      const emitterLive = cfgRoom?.emitter ? lookup(cfgRoom.emitter) : undefined;
      nodes.push({
        key: `${column.id}-emit-${row.key}`,
        kind: "emitter",
        shape: "rect",
        x: emitX,
        y: rowY,
        w: EMIT_W,
        h: EMIT_H,
        title: cfgRoom?.emitter_label ?? (column.external ? "floor" : "radiator"),
        // With no emitter sensor of its own, the reading that matters is the
        // water arriving from its loop: a floor slab has nothing to measure
        // anyway, and a dash tells nobody anything.
        value: cfgRoom?.emitter
          ? formatEntity(emitterLive)
          : flowTempLive
            ? formatEntity(flowTempLive)
            : undefined,
        sub: powerFact(cfgRoom?.entities, lookup),
        tone: flowing ? "on" : "idle",
        on: flowing,
        fill: flowing ? water : undefined,
        entityId: cfgRoom?.emitter,
        groups: [
          {
            title: "Emitter",
            facts: [
              { label: "circuit", value: column.name },
              { label: "output", value: powerFact(cfgRoom?.entities, lookup) ?? "—" },
              ...(cfgRoom?.emitter
                ? []
                : [
                    {
                      label: "forward (no emitter sensor)",
                      value: cfg.flow_temp
                        ? readingOf(cfg.flow_temp, flowTempLive)
                        : "no flow_temp on the circuit",
                      note: cfg.flow_temp,
                    },
                  ]),
              ...(cfgRoom?.emitter
                ? [
                    {
                      label: emitterLive?.name || "temperature",
                      value: `${formatEntity(emitterLive)} · ${cfgRoom.emitter}`,
                    },
                  ]
                : []),
              ...entityFacts(cfgRoom?.entities, lookup, [cfgRoom?.emitter],
                config.entity_prefix
              ),
            ],
          },
        ],
      });

      // room
      const climate = room ? roomClimate(room, cfgRoom, lookup) : undefined;
      const groups: FactGroup[] = [];

      if (climate) {
        const facts: Fact[] = [
          {
            label: "current",
            value: temp(attrNumber(climate.live, "current_temperature")) ?? "—",
          },
          {
            label: "target",
            value: temp(attrNumber(climate.live, "temperature")) ?? "—",
          },
          { label: "action", value: attrString(climate.live, "hvac_action") ?? "—" },
          { label: "mode", value: climate.live.state },
          { label: "preset", value: attrString(climate.live, "preset_mode") ?? "—" },
          { label: "entity", value: climate.entityId },
        ];
        groups.push({ title: "Thermostat", facts });
      } else {
        groups.push({
          title: "Thermostat",
          facts: [
            {
              label: "none found",
              value: cfgRoom?.climate
                ? `${cfgRoom.climate} is not in Home Assistant`
                : `no rooms.${row.key}.climate, and no climate.${slug(
                    room?.id ?? row.key
                  )}`,
            },
          ],
        });
      }

      const multis: Fact[] = [
        { label: "state", value: room?.state ?? "external" },
        { label: "request (thermostat)", value: onOff(room?.request) },
        { label: "demand (plant)", value: onOff(room?.demand) },
        { label: "heating", value: onOff(room?.heating) },
        {
          label: "inhibit",
          value: room?.inhibit ? room.inhibit_reason || "yes" : "no",
        },
        { label: "parity", value: room?.parity ? room.parity_reason || "differs" : "ok" },
      ];
      groups.push({ title: "Multi2Zone", facts: multis });

      const extras = entityFacts(
        cfgRoom?.entities,
        lookup,
        [cfgRoom?.emitter, cfgRoom?.climate, cfgRoom?.temperature],
        config.entity_prefix
      );
      if (extras.length) {
        groups.push({ title: "Sensors", facts: extras });
      }

      nodes.push({
        key: `${column.id}-room-${row.key}`,
        kind: "room",
        shape: "rect",
        x: roomX,
        y: rowY,
        w: ROOM_W,
        h: ROOM_H,
        title: label,
        value: room
          ? roomTemperature(room, cfgRoom, lookup)
          : configTemperature(cfgRoom, lookup),
        sub: room ? setpoint(room, cfgRoom, lookup) : undefined,
        badges: room
          ? [
              { letter: "R", on: Boolean(room.request) },
              { letter: "D", on: Boolean(room.demand) },
              { letter: "H", on: Boolean(room.heating) },
            ]
          : [],
        tone: stateTone(room?.state ?? null),
        on: Boolean(room?.heating),
        entityId: climate?.entityId,
        groups,
      });
    });
  });

  // the manifold links take the colour of the water once anything moves, so
  // the headers under the heat source are not grey while the plant is running
  const busLive = anyFlowing || Boolean(payload.boiler?.active);
  supplyBus.live = busLive;
  returnBus.live = busLive;
  supplyBus.color = busLive ? supplyColor(hottestForward) : undefined;
  returnBus.color = busLive ? returnColor(coolestBack) : undefined;

  const legendY = ROWS_Y0 + maxRows * ROW_H + M;
  // What did not line up.  A key that matches nothing is silent otherwise: the
  // column keeps drawing from the payload, so the wiring simply does not apply
  // and every reading it would have supplied stays a dash.
  const warnings: string[] = [];
  const knownCircuits = [
    ...(payload.circuits ?? []),
    ...(payload.external_circuits ?? []),
  ].map((circuit) => `${circuit.id} (${circuit.name})`);
  for (const [key, entry] of Object.entries(circuitConfigs)) {
    if (!usedCircuitConfigs.has(entry)) {
      warnings.push(
        `circuits.${key}: the system has no circuit with that id or name, so this block does nothing. Use one of ${knownCircuits.join(", ") || "none"} as the key, or keep your key and add id: <id>.`
      );
    }
  }
  const knownRooms = (payload.rooms ?? []).map(
    (room) => `${room.id} (${room.name})`
  );
  for (const [key, entry] of Object.entries(config.rooms ?? {})) {
    if (!usedRoomConfigs.has(entry)) {
      const declared = Object.values(config.circuits ?? {}).some((circuit) =>
        (circuit.rooms ?? []).includes(key)
      );
      if (!declared) {
        warnings.push(
          `rooms.${key}: no room with that id or name in the system, so this block does nothing. It reports ${knownRooms.join(", ") || "none"}. Keep your key and add id: <id> to point the block at one.`
        );
      }
    }
  }

  // Every configured entity that Home Assistant does not have leaves its
  // reading a dash, and the reason is invisible.  Say which ids are absent, path
  // by path, so the YAML can be fixed without guessing.
  const declared: Array<[string, string]> = [];
  const declare = (path: string, entityId: string | undefined): void => {
    if (entityId) {
      declared.push([path, entityId]);
    }
  };
  const declareAll = (path: string, entityIds: string[] | undefined): void =>
    (entityIds ?? []).forEach((entityId, index) =>
      declare(`${path}[${index}]`, entityId)
    );
  declareAll("outdoor", config.outdoor);
  declareAll("heat_source.entities", config.heat_source?.entities);
  for (const [key, entry] of Object.entries(circuitConfigs)) {
    if (!usedCircuitConfigs.has(entry)) {
      continue;
    }
    declare(`circuits.${key}.pump`, entry.pump);
    declare(`circuits.${key}.flow`, entry.flow);
    declare(`circuits.${key}.flow_temp`, entry.flow_temp);
    declare(`circuits.${key}.return_temp`, entry.return_temp);
    declare(`circuits.${key}.switch`, entry.switch);
    declare(`circuits.${key}.mixer.position`, entry.mixer?.position);
    declare(`circuits.${key}.mixer.temperature`, entry.mixer?.temperature);
    declare(`circuits.${key}.mixer.target`, entry.mixer?.target);
    declareAll(`circuits.${key}.entities`, entry.entities);
  }
  for (const [key, entry] of Object.entries(roomConfigs)) {
    if (!usedRoomConfigs.has(entry)) {
      continue;
    }
    declare(`rooms.${key}.climate`, entry.climate);
    declare(`rooms.${key}.temperature`, entry.temperature);
    declare(`rooms.${key}.emitter`, entry.emitter);
    declareAll(`rooms.${key}.entities`, entry.entities);
  }
  for (const [path, entityId] of declared) {
    if (!lookup(entityId)) {
      warnings.push(`${path}: ${entityId} is not in Home Assistant.`);
    }
  }
  warnings.push(...deadRoomEntries);

  return {
    width,
    height: legendY + LEGEND_H,
    nodes,
    pipes,
    flows,
    labels,
    columns,
    legendY,
    warnings,
  };
}
