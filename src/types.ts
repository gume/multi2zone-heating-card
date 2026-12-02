export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  config?: { unit_system?: { temperature?: string } };
  callService(
    domain: string,
    service: string,
    data?: Record<string, unknown>
  ): Promise<unknown>;
  callWS<T>(msg: Record<string, unknown>): Promise<T>;
  connection: {
    subscribeEvents(
      callback: (event: { event_type: string; data: Record<string, unknown> }) => void,
      eventType?: string
    ): Promise<() => void>;
  };
}

export interface CardConfig {
  type: string;
  entry_id?: string;
  title?: string;
  /** per-room temperature sources, when the room has no thermostat of its own */
  rooms?: Record<string, { climate?: string; temperature?: string }>;
}

export interface BoilerPayload {
  mode: string;
  demand: boolean;
  desired_on: boolean | null;
  inhibited: boolean;
  inhibit_reason: string;
  unexpected_on: boolean;
  external_on: boolean;
  active: boolean;
  health_ok: boolean;
  health_reason: string | null;
  state: string;
}

export interface GatePayload {
  id: string;
  name: string;
  entity_id: string;
  on?: boolean | null;
}

export interface RoomEntities {
  heating?: string | null;
  inhibition?: string | null;
  demand?: string | null;
  heating_active?: string | null;
  heat_without_demand?: string | null;
  gate_open?: string | null;
  gate_fault?: string | null;
  state?: string | null;
  reason?: string | null;
}

export interface RoomPayload {
  id: string;
  name: string;
  circuit_id: string;
  device_id?: string | null;
  request_entity_id?: string | null;
  request_kind?: string | null;
  enabled: boolean;
  state: string | null;
  request: boolean | null;
  demand: boolean | null;
  heating: boolean | null;
  inhibit: boolean | null;
  inhibit_reason: string | null;
  parity: boolean | null;
  parity_reason: string | null;
  gate_open: boolean | null;
  gate_fault: boolean | null;
  gates: GatePayload[];
  entities: RoomEntities;
}

export interface CircuitPayload {
  id: string;
  name: string;
  mode: string;
  device_id?: string | null;
  switch_entity_id: string | null;
  demand: boolean | null;
  desired_on: boolean | null;
  active: boolean | null;
  overrun: boolean | null;
  external_overrun: boolean | null;
  state: string | null;
  healthy: boolean | null;
  parity: string | null;
  entities: Record<string, string | null | undefined>;
}

export interface ExternalCircuitPayload {
  id: string;
  name: string;
  device_id?: string | null;
  on: boolean | null;
  available: boolean | null;
  state: string | null;
  entities: Record<string, string | null | undefined>;
}

export interface SystemPayload {
  entry_id: string;
  name: string;
  device_id?: string | null;
  system_state: string | null;
  boiler: BoilerPayload | null;
  parity_reasons: string[];
  rooms: RoomPayload[];
  circuits: CircuitPayload[];
  external_circuits: ExternalCircuitPayload[];
  entities: Record<string, string | null | undefined>;
  keep_alive: {
    enabled: boolean;
    interval: number;
    targets: string;
  };
}

declare global {
  interface Window {
    customCards?: Array<Record<string, unknown>>;
  }
}
