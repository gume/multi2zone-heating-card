import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import type { EntityLookup, LiveEntity } from "./diagram";
import { DIAGRAM_TYPE } from "./multi2zone-heating-diagram-card";
import "./multi2zone-heating-diagram-card";
import { roomReading } from "./readings";
import { VERSION } from "./version";

import type {
  CardConfig,
  CircuitPayload,
  ExternalCircuitPayload,
  HomeAssistant,
  RoomPayload,
  SystemPayload,
} from "./types";

const EVENT_UPDATED = "multi2zone_heating_updated";
const WS_SYSTEM = "multi2zone_heating/system";

const CARD_TYPE = "multi2zone-heating-card";
const EDITOR_TYPE = "multi2zone-heating-card-editor";

@customElement(CARD_TYPE)
export class Multi2ZoneHeatingCard extends LitElement {
  static styles = css`
    :host {
      display: block;
    }
    ha-card {
      padding: 16px;
    }
    .header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 12px;
    }
    .title {
      font-size: 1.2rem;
      font-weight: 600;
      color: var(--primary-text-color);
    }
    .subtitle {
      color: var(--secondary-text-color);
      font-size: 0.85rem;
      margin-top: 2px;
    }
    section {
      margin-top: 14px;
    }
    h3 {
      margin: 0 0 8px;
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--secondary-text-color);
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      align-items: center;
    }
    .chip {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      border-radius: 999px;
      padding: 3px 9px;
      font-size: 0.78rem;
      line-height: 1.3;
      border: 1px solid var(--divider-color);
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
      white-space: nowrap;
    }
    .chip.active {
      border-color: var(--success-color, #43a047);
      background: color-mix(in srgb, var(--success-color, #43a047) 14%, transparent);
    }
    .chip.warn {
      border-color: var(--warning-color, #ffa000);
      background: color-mix(in srgb, var(--warning-color, #ffa000) 14%, transparent);
    }
    .chip.bad {
      border-color: var(--error-color, #e53935);
      background: color-mix(in srgb, var(--error-color, #e53935) 14%, transparent);
    }
    .chip.idle {
      opacity: 0.75;
    }
    .circuits {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 8px;
    }
    .circuit {
      border: 1px solid var(--divider-color);
      border-radius: 10px;
      padding: 10px;
      background: var(--card-background-color);
    }
    .circuit.external {
      border-style: dashed;
      opacity: 0.9;
    }
    .circuit-name {
      font-weight: 600;
      margin-bottom: 6px;
      display: flex;
      justify-content: space-between;
      gap: 6px;
    }
    .rooms {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
      gap: 10px;
    }
    .room {
      border: 1px solid var(--divider-color);
      border-radius: 12px;
      padding: 10px;
      background: var(--card-background-color);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .room.heating {
      border-color: var(--success-color, #43a047);
    }
    .room.inhibited,
    .room.fault {
      border-color: var(--error-color, #e53935);
    }
    .room-head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
    }
    .room-name {
      font-weight: 600;
    }
    .room-temp {
      font-weight: 600;
      font-variant-numeric: tabular-nums;
      margin-right: auto;
      color: var(--primary-text-color);
    }
    .linked {
      cursor: pointer;
    }
    .room.linked:hover,
    .circuit.linked:hover {
      border-color: var(--primary-color);
    }
    .title.linked:hover {
      text-decoration: underline;
    }
    .badges,
    .gates {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
    }
    .controls {
      display: flex;
      gap: 14px;
      align-items: center;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
    }
    .controls label {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .footer {
      margin-top: 14px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
      color: var(--secondary-text-color);
      font-size: 0.85rem;
      border-top: 1px solid var(--divider-color);
      padding-top: 10px;
    }
    .loading,
    .error {
      padding: 12px 0;
      color: var(--secondary-text-color);
    }
    .error {
      color: var(--error-color, #e53935);
    }
    .empty {
      color: var(--secondary-text-color);
      font-size: 0.85rem;
    }
  `;

  @property({ attribute: false }) public config?: CardConfig;
  @state() private _payload?: SystemPayload;
  @state() private _error?: string;

  private _hass?: HomeAssistant;
  private _unsub?: () => void;
  private _loading = false;
  private _pending = false;

  public set hass(hass: HomeAssistant) {
    this._hass = hass;
    if (!this._unsub) {
      void this._subscribe();
    }
    this.requestUpdate();
  }

  public get hass(): HomeAssistant | undefined {
    return this._hass;
  }

  public setConfig(config: CardConfig): void {
    if (!config) {
      throw new Error("Multi2Zone card configuration is required");
    }
    this.config = config;
    if (this._hass && !this._unsub) {
      void this._subscribe();
    }
  }

  public getCardSize(): number {
    return 8;
  }

  public static getConfigElement(): HTMLElement {
    return document.createElement(EDITOR_TYPE);
  }

  public static getStubConfig(): CardConfig {
    return { type: `custom:${CARD_TYPE}` };
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this._unsub) {
      this._unsub();
      this._unsub = undefined;
    }
  }

  public connectedCallback(): void {
    super.connectedCallback();
    if (this._hass && !this._unsub) {
      void this._subscribe();
    }
  }

  private async _subscribe(): Promise<void> {
    if (!this._hass || this._unsub) {
      return;
    }
    const entryId = this.config?.entry_id;
    try {
      this._unsub = await this._hass.connection.subscribeEvents(
        (event) => {
          if (!entryId || event.data?.entry_id === entryId) {
            void this._load();
          }
        },
        EVENT_UPDATED
      );
    } catch (err) {
      this._error = this._message(err);
    }
    await this._load();
  }

  private async _load(): Promise<void> {
    if (!this._hass) {
      return;
    }
    if (this._loading) {
      // Coalesce rapid events into one follow-up refresh.
      this._pending = true;
      return;
    }
    this._loading = true;
    try {
      const payload = await this._hass.callWS<SystemPayload>({
        type: WS_SYSTEM,
        entry_id: this.config?.entry_id,
      });
      this._payload = payload;
      this._error = undefined;
    } catch (err) {
      this._error = this._message(err);
    } finally {
      this._loading = false;
      if (this._pending) {
        this._pending = false;
        void this._load();
      }
    }
  }

  private _message(err: unknown): string {
    if (err instanceof Error) {
      return err.message;
    }
    return String(err);
  }

  private _lookup: EntityLookup = (entityId) => {
    const state = this._hass?.states[entityId];
    if (!state) {
      return undefined;
    }
    const unit = state.attributes?.unit_of_measurement;
    const name = state.attributes?.friendly_name;
    const live: LiveEntity = {
      state: state.state,
      unit: typeof unit === "string" ? unit : undefined,
      name: typeof name === "string" ? name : undefined,
      attributes: state.attributes,
    };
    return live;
  };

  private _temperatureUnit(): string {
    return this._hass?.config?.unit_system?.temperature ?? "°C";
  }

  /** Open the device page of a room, a circuit or the system itself. */
  private _openDevice(deviceId: string | null | undefined): void {
    if (!deviceId) {
      return;
    }
    // Home Assistant routes on the URL and listens for this event, which is
    // what its own `navigate()` helper does.
    history.pushState(null, "", `/config/devices/device/${deviceId}`);
    window.dispatchEvent(
      new CustomEvent("location-changed", { bubbles: true, composed: true })
    );
  }

  private _activate(event: KeyboardEvent, deviceId: string | null | undefined): void {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }
    event.preventDefault();
    this._openDevice(deviceId);
  }

  private _tone(state: string | null | undefined): string {
    switch (state) {
      case "heating":
      case "active":
      case "external":
        return "active";
      case "fault":
      case "inhibited":
      case "disabled":
        return "bad";
      case "preheat":
      case "overrun":
      case "cooldown":
      case "waiting":
      case "passive_heat":
        return "warn";
      default:
        return "idle";
    }
  }

  private _chip(label: string, tone = "idle") {
    return html`<span class="chip ${tone}">${label}</span>`;
  }

  private _onOff(value: boolean | null | undefined): string {
    return value ? "on" : "off";
  }

  private async _toggle(entityId: string | null | undefined, event: Event): Promise<void> {
    if (!entityId || !this._hass) {
      return;
    }
    const checked = (event.target as { checked?: boolean }).checked ?? false;
    const [domain] = entityId.split(".");
    await this._hass.callService(domain, checked ? "turn_on" : "turn_off", {
      entity_id: entityId,
    });
  }

  protected render() {
    if (this._error && !this._payload) {
      return html`<ha-card><div class="error">${this._error}</div></ha-card>`;
    }
    if (!this._payload) {
      return html`<ha-card><div class="loading">Loading Multi2Zone…</div></ha-card>`;
    }

    const payload = this._payload;
    return html`
      <ha-card>
        <div class="header">
          <div>
            <div
              class="title ${payload.device_id ? "linked" : ""}"
              role=${payload.device_id ? "link" : nothing}
              tabindex=${payload.device_id ? 0 : nothing}
              title=${payload.device_id
                ? "Open the system in Home Assistant"
                : nothing}
              @click=${() => this._openDevice(payload.device_id)}
              @keydown=${(event: KeyboardEvent) => this._activate(event, payload.device_id)}
            >
              ${this.config?.title ?? payload.name}
            </div>
            <div class="subtitle">
              ${payload.rooms.length} rooms · ${payload.circuits.length} managed
              circuits · ${payload.external_circuits.length} external
            </div>
          </div>
          ${this._chip(payload.system_state ?? "unknown", this._tone(payload.system_state))}
        </div>

        ${this._renderBoiler(payload)} ${this._renderCircuits(payload)}
        ${this._renderRooms(payload)} ${this._renderFooter(payload)}
      </ha-card>
    `;
  }

  private _renderBoiler(payload: SystemPayload) {
    const boiler = payload.boiler;
    if (!boiler) {
      return nothing;
    }
    return html`
      <section>
        <h3>Boiler</h3>
        <div class="row">
          ${this._chip(boiler.state, this._tone(boiler.state))}
          ${this._chip(`mode: ${boiler.mode}`, "idle")}
          ${this._chip(`demand: ${this._onOff(boiler.demand)}`, boiler.demand ? "active" : "idle")}
          ${this._chip(`active: ${this._onOff(boiler.active)}`, boiler.active ? "active" : "idle")}
          ${boiler.inhibited
            ? this._chip(`inhibited: ${boiler.inhibit_reason}`, "bad")
            : nothing}
          ${boiler.unexpected_on ? this._chip("unexpected on", "warn") : nothing}
          ${!boiler.health_ok ? this._chip("unhealthy", "bad") : nothing}
        </div>
      </section>
    `;
  }

  private _renderCircuits(payload: SystemPayload) {
    if (!payload.circuits.length && !payload.external_circuits.length) {
      return nothing;
    }
    return html`
      <section>
        <h3>Circuits</h3>
        <div class="circuits">
          ${payload.circuits.map((circuit) => this._renderCircuit(circuit))}
          ${payload.external_circuits.map((circuit) =>
            this._renderExternalCircuit(circuit)
          )}
        </div>
      </section>
    `;
  }

  private _renderCircuit(circuit: CircuitPayload) {
    return html`
      <div
        class="circuit ${circuit.device_id ? "linked" : ""}"
        role=${circuit.device_id ? "link" : nothing}
        tabindex=${circuit.device_id ? 0 : nothing}
        title=${circuit.device_id ? "Open the circuit in Home Assistant" : nothing}
        @click=${() => this._openDevice(circuit.device_id)}
        @keydown=${(event: KeyboardEvent) => this._activate(event, circuit.device_id)}
      >
        <div class="circuit-name">
          <span>${circuit.name}</span>
          ${this._chip(circuit.state ?? "unknown", this._tone(circuit.state))}
        </div>
        <div class="badges">
          ${this._chip(`demand ${this._onOff(circuit.demand)}`, circuit.demand ? "active" : "idle")}
          ${this._chip(`active ${this._onOff(circuit.active)}`, circuit.active ? "active" : "idle")}
          ${circuit.overrun ? this._chip("overrun", "warn") : nothing}
          ${circuit.external_overrun ? this._chip("external overrun", "warn") : nothing}
          ${circuit.healthy === false ? this._chip("unhealthy", "bad") : nothing}
          ${circuit.parity && circuit.parity !== "none"
            ? this._chip(circuit.parity, "warn")
            : nothing}
        </div>
      </div>
    `;
  }

  private _renderExternalCircuit(circuit: ExternalCircuitPayload) {
    return html`
      <div
        class="circuit external ${circuit.device_id ? "linked" : ""}"
        role=${circuit.device_id ? "link" : nothing}
        tabindex=${circuit.device_id ? 0 : nothing}
        title=${circuit.device_id ? "Open the circuit in Home Assistant" : nothing}
        @click=${() => this._openDevice(circuit.device_id)}
        @keydown=${(event: KeyboardEvent) => this._activate(event, circuit.device_id)}
      >
        <div class="circuit-name">
          <span>${circuit.name}</span>
          ${this._chip(circuit.on ? "on" : "off", circuit.on ? "active" : "idle")}
        </div>
        <div class="badges">
          ${this._chip("external / read-only", "idle")}
          ${circuit.available === false ? this._chip("unavailable", "bad") : nothing}
        </div>
      </div>
    `;
  }

  private _renderRooms(payload: SystemPayload) {
    if (!payload.rooms.length) {
      return html`<section><h3>Rooms</h3><div class="empty">No rooms configured.</div></section>`;
    }
    return html`
      <section>
        <h3>Rooms</h3>
        <div class="rooms">${payload.rooms.map((room) => this._renderRoom(room))}</div>
      </section>
    `;
  }

  private _renderRoom(room: RoomPayload) {
    const reading = roomReading(
      room,
      this.config?.rooms?.[room.id],
      this._lookup,
      this._temperatureUnit()
    );
    return html`
      <div
        class="room ${room.state ?? ""} ${room.device_id ? "linked" : ""}"
        role=${room.device_id ? "link" : nothing}
        tabindex=${room.device_id ? 0 : nothing}
        title=${room.device_id ? "Open the room in Home Assistant" : nothing}
        @click=${() => this._openDevice(room.device_id)}
        @keydown=${(event: KeyboardEvent) => this._activate(event, room.device_id)}
      >
        <div class="room-head">
          <span class="room-name">${room.name}</span>
          ${reading.temperature
            ? html`<span class="room-temp">${reading.temperature}</span>`
            : nothing}
          ${this._chip(room.state ?? "unknown", this._tone(room.state))}
        </div>
        <div class="badges">
          ${this._chip(`demand ${this._onOff(room.demand)}`, room.demand ? "active" : "idle")}
          ${this._chip(`heat ${this._onOff(room.heating)}`, room.heating ? "active" : "idle")}
          ${reading.setpoint
            ? this._chip(`set ${reading.setpoint}`, "idle")
            : nothing}
          ${room.gates.length > 1
            ? nothing
            : this._chip(
                `gate ${room.gate_open ? "open" : "closed"}`,
                room.gate_open ? "warn" : "idle"
              )}
          ${room.inhibit ? this._chip(`inhibit: ${room.inhibit_reason}`, "bad") : nothing}
          ${room.parity ? this._chip(`parity: ${room.parity_reason}`, "warn") : nothing}
          ${room.gate_fault ? this._chip("gate fault", "warn") : nothing}
        </div>
        ${this._renderGates(room)}
        <div class="controls" @click=${(event: Event) => event.stopPropagation()}>
          <label>
            Enabled
            <ha-switch
              .checked=${room.enabled}
              @change=${(event: Event) => this._toggle(room.entities.heating, event)}
            ></ha-switch>
          </label>
          <label>
            Inhibit
            <ha-switch
              .checked=${room.inhibit ?? false}
              @change=${(event: Event) => this._toggle(room.entities.inhibition, event)}
            ></ha-switch>
          </label>
        </div>
      </div>
    `;
  }

  private _renderGates(room: RoomPayload) {
    if (!room.gates.length) {
      return nothing;
    }
    return html`
      <div class="gates">
        ${room.gates.map((gate) =>
          this._chip(
            `${gate.name}: ${gate.on ? "open" : "closed"}`,
            gate.on ? "warn" : "idle"
          )
        )}
      </div>
    `;
  }

  private _renderFooter(payload: SystemPayload) {
    return html`
      <div class="footer">
        <label>
          Keep-alive
          <ha-switch
            .checked=${payload.keep_alive.enabled}
            @change=${(event: Event) => this._toggle(payload.entities.keep_alive, event)}
          ></ha-switch>
        </label>
        <span>every ${payload.keep_alive.interval}s · ${payload.keep_alive.targets}</span>
        ${payload.parity_reasons.length
          ? this._chip(`parity: ${payload.parity_reasons.join(", ")}`, "warn")
          : this._chip("no parity", "idle")}
      </div>
    `;
  }
}

@customElement(EDITOR_TYPE)
export class Multi2ZoneHeatingCardEditor extends LitElement {
  static styles = css`
    .form {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 8px 0;
    }
    label {
      font-size: 0.85rem;
      color: var(--secondary-text-color);
    }
    input,
    select {
      padding: 8px;
      border-radius: 6px;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color);
      color: var(--primary-text-color);
    }
    p {
      margin: 0;
      font-size: 0.8rem;
      color: var(--secondary-text-color);
    }
  `;

  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public config?: CardConfig;

  protected render() {
    return html`
      <div class="form">
        <label for="title">Card title (optional)</label>
        <input
          id="title"
          .value=${this.config?.title ?? ""}
          @change=${(event: Event) => this._update("title", event)}
        />
        <p>Leave empty to use the system name.</p>

        <label for="entry_id">System entry id (optional)</label>
        <select
          id="entry_id"
          @change=${(event: Event) => this._update("entry_id", event)}
        >
          <option value="" ?selected=${!this.config?.entry_id}>
            First configured system
          </option>
          ${this._systems().map(
            (system) => html`
              <option
                value=${system.entry_id}
                ?selected=${this.config?.entry_id === system.entry_id}
              >
                ${system.name}
              </option>
            `
          )}
        </select>
        <p>Choose a system when more than one is configured.</p>
      </div>
    `;
  }

  private _systems(): Array<{ entry_id: string; name: string }> {
    return [];
  }

  private _update(field: "title" | "entry_id", event: Event): void {
    const value = (event.target as HTMLInputElement | HTMLSelectElement).value.trim();
    const config: CardConfig = { ...(this.config ?? { type: `custom:${CARD_TYPE}` }) };
    if (value) {
      config[field] = value;
    } else {
      delete config[field];
    }
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config },
        bubbles: true,
        composed: true,
      })
    );
  }
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: CARD_TYPE,
  name: "Multi2Zone Heating",
  description:
    "Topology, demand, inhibition and parity for a Multi2Zone heating system.",
  preview: false,
  documentationURL: "https://github.com/gume/multi2zone-heating-card",
});

// Both elements are registered by now: the diagram module is imported above.
// Naming them is the fastest way to tell a stale resource from a broken card,
// because a cached bundle registers neither and says so here.
(window as unknown as { multi2zoneHeatingCard?: string }).multi2zoneHeatingCard =
  VERSION;

console.info(
  `%c MULTI2ZONE %c ${VERSION} %c ${CARD_TYPE}, ${DIAGRAM_TYPE}`,
  "color: white; background: #2e7d32; font-weight: 700;",
  "color: #2e7d32; background: white; font-weight: 700;",
  "color: #6b7a8c; font-weight: 400;"
);
