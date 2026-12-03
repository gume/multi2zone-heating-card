import { LitElement, css, html, nothing, svg } from "lit";
import { customElement, property, state } from "lit/decorators.js";

import {
  buildDiagram,
  returnColor,
  supplyColor,
  type DiagramCardConfig,
  type DiagramLayout,
  type DiagramNode,
  type FactGroup,
  type LiveEntity,
  type Tone,
} from "./diagram";
import type { HomeAssistant, SystemPayload } from "./types";

const EVENT_UPDATED = "multi2zone_heating_updated";
const WS_SYSTEM = "multi2zone_heating/system";

export const DIAGRAM_TYPE = "multi2zone-heating-diagram";
const DIAGRAM_EDITOR_TYPE = "multi2zone-heating-diagram-editor";

const SUPPLY = "#d2793a";
const MUTED = "#8494a3";
const IDLE = "#6f7a86";

const TONE_COLOR: Record<Tone, string> = {
  on: "var(--success-color, #43a047)",
  warn: "var(--warning-color, #ffa000)",
  bad: "var(--error-color, #e53935)",
  off: "var(--secondary-text-color)",
  idle: "var(--secondary-text-color)",
};

interface TipState {
  node: DiagramNode;
  /** pointer position, in the coordinate space of the canvas */
  ax: number;
  ay: number;
}

@customElement(DIAGRAM_TYPE)
export class Multi2ZoneHeatingDiagram extends LitElement {
  static styles = css`
    :host {
      display: block;
    }
    ha-card {
      padding: 12px 12px 4px;
    }
    .header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 4px;
    }
    .title {
      font-size: 1.15rem;
      font-weight: 600;
      color: var(--primary-text-color);
    }
    .subtitle {
      color: var(--secondary-text-color);
      font-size: 0.82rem;
      margin-top: 2px;
    }
    .chips {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      justify-content: flex-end;
    }
    .chip {
      border-radius: 999px;
      padding: 2px 9px;
      font-size: 0.75rem;
      border: 1px solid var(--divider-color);
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
      white-space: nowrap;
    }
    .chip.on {
      border-color: var(--success-color, #43a047);
    }
    .chip.warn {
      border-color: var(--warning-color, #ffa000);
    }
    .chip.bad {
      border-color: var(--error-color, #e53935);
    }
    .canvas {
      position: relative;
    }
    .scroller {
      overflow-x: auto;
      overflow-y: hidden;
    }
    svg {
      display: block;
      width: 100%;
      height: auto;
      min-width: 560px;
    }
    text {
      fill: var(--primary-text-color);
      font-family: var(
        --paper-font-body1_-_font-family,
        var(--paper-font-common-base_-_font-family, "Roboto", sans-serif)
      );
    }
    text.muted {
      fill: var(--secondary-text-color);
    }
    .box {
      fill: var(--card-background-color);
      stroke: var(--divider-color);
      stroke-width: 1.2;
    }
    .node {
      cursor: default;
    }
    .node[data-detail="1"] {
      cursor: help;
    }
    .node[data-detail="1"]:hover .halo,
    .node[data-detail="1"]:focus .halo {
      opacity: 1;
    }
    .halo {
      fill: none;
      stroke: var(--primary-color);
      stroke-width: 2;
      opacity: 0;
      transition: opacity 120ms ease-in;
    }
    .tip {
      position: absolute;
      z-index: 3;
      min-width: 190px;
      max-width: 300px;
      padding: 8px 10px;
      border-radius: 10px;
      font-size: 0.78rem;
      line-height: 1.35;
      background: var(--card-background-color);
      color: var(--primary-text-color);
      border: 1px solid var(--divider-color);
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.28);
      pointer-events: none;
      visibility: hidden;
    }
    .flow {
      stroke-dasharray: 7 7;
      animation-name: m2z-flow;
      animation-timing-function: linear;
      animation-iteration-count: infinite;
    }
    .pump-ring {
      animation: m2z-spin 2.2s linear infinite;
    }
    @keyframes m2z-flow {
      to {
        stroke-dashoffset: -28;
      }
    }
    @keyframes m2z-spin {
      to {
        transform: rotate(360deg);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .flow,
      .pump-ring {
        animation: none;
      }
    }
    .tip-title {
      font-weight: 600;
      margin-bottom: 4px;
    }
    .tip-group {
      margin-top: 6px;
      color: var(--secondary-text-color);
      text-transform: uppercase;
      font-size: 0.66rem;
      letter-spacing: 0.06em;
    }
    .tip-row {
      display: flex;
      gap: 8px;
      justify-content: space-between;
    }
    .tip-row span:first-child {
      color: var(--secondary-text-color);
      flex: 0 0 auto;
    }
    .tip-row span:last-child {
      text-align: right;
      word-break: break-all;
    }
    .tip-note {
      margin-top: -1px;
      text-align: right;
      font-size: 0.66rem;
      color: var(--secondary-text-color);
      word-break: break-all;
    }
    .warnings {
      margin-top: 8px;
      border-top: 1px solid var(--divider-color);
      padding-top: 8px;
      display: flex;
      flex-direction: column;
      gap: 3px;
      font-size: 0.78rem;
    }
    .warnings-title {
      color: var(--warning-color, #ffa000);
      font-weight: 600;
    }
    .warning {
      color: var(--secondary-text-color);
      font-family: var(--code-font-family, monospace);
      word-break: break-word;
    }
    .loading,
    .error {
      padding: 16px;
      color: var(--secondary-text-color);
    }
    .error {
      color: var(--error-color, #e53935);
    }
  `;

  @property({ attribute: false }) public config?: DiagramCardConfig;
  @state() private _payload?: SystemPayload;
  @state() private _error?: string;
  private _warned = false;
  @state() private _tip?: TipState;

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

  public setConfig(config: DiagramCardConfig): void {
    if (!config) {
      throw new Error("Multi2Zone diagram configuration is required");
    }
    this.config = config;
    if (this._hass && !this._unsub) {
      void this._subscribe();
    }
  }

  public getCardSize(): number {
    return 9;
  }

  public static getConfigElement(): HTMLElement {
    return document.createElement(DIAGRAM_EDITOR_TYPE);
  }

  public static getStubConfig(): DiagramCardConfig {
    return { type: `custom:${DIAGRAM_TYPE}` };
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
      this._pending = true;
      return;
    }
    this._loading = true;
    try {
      this._payload = await this._hass.callWS<SystemPayload>({
        type: WS_SYSTEM,
        entry_id: this.config?.entry_id,
      });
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
    return err instanceof Error ? err.message : String(err);
  }

  private _lookup = (entityId: string): LiveEntity | undefined => {
    const state = this._hass?.states[entityId];
    if (!state) {
      return undefined;
    }
    const unit = state.attributes?.unit_of_measurement;
    const name = state.attributes?.friendly_name;
    return {
      state: state.state,
      unit: typeof unit === "string" ? unit : undefined,
      name: typeof name === "string" ? name : undefined,
      attributes: state.attributes,
    };
  };

  private _showTip(node: DiagramNode, event: PointerEvent): void {
    if (!node.groups.length) {
      return;
    }
    const canvas = this.renderRoot.querySelector<HTMLElement>(".canvas");
    if (!canvas) {
      return;
    }
    const box = canvas.getBoundingClientRect();
    const ax = event.clientX - box.left;
    const ay = event.clientY - box.top;

    // Moving inside the same node only moves the bubble: no re-render.
    const existing = this.renderRoot.querySelector<HTMLElement>(".tip");
    if (existing && this._tip?.node.key === node.key) {
      // mutate in place: a state assignment would re-render on every move
      this._tip.ax = ax;
      this._tip.ay = ay;
      this._placeTip(existing, ax, ay);
      return;
    }
    this._tip = { node, ax, ay };
  }

  /**
   * Put the bubble on the side of the pointer with room for it: right and below
   * by default, above and to the left when it would leave the drawing.
   */
  private _placeTip(tip: HTMLElement, ax: number, ay: number): void {
    const canvas = this.renderRoot.querySelector<HTMLElement>(".canvas");
    if (!canvas) {
      return;
    }
    const width = canvas.clientWidth || canvas.getBoundingClientRect().width;
    const height = canvas.clientHeight || canvas.getBoundingClientRect().height;
    const tipWidth = tip.offsetWidth;
    const tipHeight = tip.offsetHeight;
    const gap = 16;

    let left = ax + gap;
    if (left + tipWidth > width - 4) {
      left = ax - gap - tipWidth;
    }
    left = Math.max(4, Math.min(left, width - tipWidth - 4));

    let top = ay + gap;
    if (top + tipHeight > height - 4) {
      top = ay - gap - tipHeight;
    }
    top = Math.max(4, Math.min(top, height - tipHeight - 4));

    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
    tip.style.visibility = "visible";
  }

  protected updated(): void {
    const tip = this._tip;
    if (!tip) {
      return;
    }
    const element = this.renderRoot.querySelector<HTMLElement>(".tip");
    if (element) {
      this._placeTip(element, tip.ax, tip.ay);
    }
  }

  private _hideTip(): void {
    this._tip = undefined;
  }

  protected render() {
    if (this._error && !this._payload) {
      return html`<ha-card><div class="error">${this._error}</div></ha-card>`;
    }
    if (!this._payload || !this.config) {
      return html`<ha-card><div class="loading">Loading Multi2Zone…</div></ha-card>`;
    }

    const payload = this._payload;
    const layout = buildDiagram(payload, this.config, this._lookup);
    const boiler = payload.boiler;

    // Configuration that matches nothing is otherwise invisible: the column keeps
    // drawing from the payload and every reading the block would have supplied is
    // just a dash.  Say which ids the system actually reports, once per load.
    if (layout.warnings.length && !this._warned) {
      this._warned = true;
      for (const warning of layout.warnings) {
        console.warn(`multi2zone-heating-diagram: ${warning}`);
      }
      // One line, so it can be copied out of the console without expanding
      // anything: an object here would have to be opened by hand.
      const ids = (entries: { id: string; name: string }[]): string =>
        entries.map((entry) => `${entry.id} (${entry.name})`).join(", ") || "none";
      console.info(
        "multi2zone-heating-diagram: system reports circuits " +
          ids(payload.circuits) +
          (payload.external_circuits.length
            ? ` · external ${ids(payload.external_circuits)}`
            : "") +
          " · rooms " +
          ids(payload.rooms)
      );
    }

    return html`
      <ha-card>
        <div class="header">
          <div>
            <div class="title">${this.config.title ?? payload.name}</div>
            <div class="subtitle">
              ${payload.rooms.length} rooms · ${payload.circuits.length} managed
              circuits · ${payload.external_circuits.length} external
            </div>
          </div>
          <div class="chips">
            <span class="chip ${this._tone(payload.system_state)}">
              ${payload.system_state ?? "unknown"}
            </span>
            ${boiler
              ? html`<span class="chip ${this._tone(boiler.state)}">
                  boiler ${boiler.state}
                </span>`
              : nothing}
            ${payload.parity_reasons.length
              ? html`<span class="chip warn"
                  >parity: ${payload.parity_reasons.join(", ")}</span
                >`
              : nothing}
          </div>
        </div>
        <div class="canvas" @pointerleave=${() => this._hideTip()}>
          <div class="scroller">
            <svg
              viewBox="0 0 ${layout.width} ${layout.height}"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label="Multi2Zone heating schematic"
            >
              ${this._renderSvg(layout)}
            </svg>
          </div>
          ${this._tip ? this._renderTip(this._tip) : nothing}
        </div>
        ${layout.warnings.length ? this._renderWarnings(layout) : nothing}
      </ha-card>
    `;
  }

  /**
   * Configuration that matches nothing, on the card itself.  A wall of dashes
   * with no explanation is what makes a wiring mistake invisible, and the
   * console is not where anyone looks while a dashboard is open.
   */
  private _renderWarnings(layout: DiagramLayout) {
    return html`
      <div class="warnings">
        <div class="warnings-title">
          ${layout.warnings.length}
          ${layout.warnings.length === 1 ? "entry does" : "entries do"} not match
          this system
        </div>
        ${layout.warnings.map(
          (warning) => html`<div class="warning">${warning}</div>`
        )}
      </div>
    `;
  }

  private _tone(state: string | null | undefined): string {
    switch (state) {
      case "heating":
      case "active":
      case "external":
        return "on";
      case "preheat":
      case "overrun":
      case "cooldown":
      case "waiting":
      case "passive_heat":
      case "demand":
        return "warn";
      case "fault":
      case "inhibited":
      case "disabled":
        return "bad";
      default:
        return "";
    }
  }

  private _renderSvg(layout: DiagramLayout) {
    return svg`
      ${layout.pipes.map(
        (pipe) => svg`
          <polyline
            points=${pipe.points.map(([x, y]) => `${x},${y}`).join(" ")}
            fill="none"
            stroke=${pipe.color ?? IDLE}
            stroke-width=${pipe.width ?? 2}
            stroke-linecap="round"
            stroke-linejoin="round"
            opacity=${pipe.color ? 0.9 : pipe.live ? 0.45 : 0.8}
          />
        `
      )}
      ${layout.flows.map(
        (flow) => svg`
          <polyline
            class="flow"
            points=${flow.points.map(([x, y]) => `${x},${y}`).join(" ")}
            fill="none"
            stroke=${flow.color}
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
            style=${`animation-duration:${flow.duration}s`}
          />
        `
      )}
      ${layout.labels.map(
        (label) => svg`
          <text
            x=${label.x}
            y=${label.y}
            font-size=${label.size ?? 11}
            text-anchor=${label.anchor ?? "middle"}
            font-weight=${label.bold ? "600" : "normal"}
            fill=${label.color ?? nothing}
            class=${label.live ? "" : "muted"}
          >
            ${label.text.toUpperCase()}
          </text>
        `
      )}
      ${layout.nodes.map((node) => this._renderNode(node))}
      ${this._renderLegend(layout)}
    `;
  }

  private _renderLegend(layout: DiagramLayout) {
    const y = layout.legendY;
    // one dash per temperature step: forward is always red, return always blue
    const ramp = (x0: number, colour: (celsius: number) => string) =>
      [18, 26, 34, 42, 50].map((celsius, index) => ({
        x: x0 + index * 9,
        color: colour(celsius),
      }));
    const forward = ramp(112, supplyColor);
    const back = ramp(210, returnColor);
    const dashes = (entries: Array<{ x: number; color: string }>) =>
      entries.map(
        (dash) => svg`
          <line
            x1=${dash.x}
            y1=${y}
            x2=${dash.x + 6}
            y2=${y}
            stroke=${dash.color}
            stroke-width="3"
            stroke-linecap="round"
          />
        `
      );
    return svg`
      <line x1="26" y1=${y} x2="58" y2=${y} stroke=${IDLE} stroke-width="3" />
      <text x="64" y=${y + 4} font-size="9" class="muted">idle</text>
      ${dashes(forward)}
      <text x="112" y=${y - 6} font-size="9" class="muted">forward</text>
      ${dashes(back)}
      <text x="210" y=${y - 6} font-size="9" class="muted">return</text>
      <rect
        x="300"
        y=${y - 6}
        width="26"
        height="12"
        rx="3"
        fill="none"
        stroke=${MUTED}
        stroke-dasharray="3 2"
      />
      <text x="332" y=${y + 4} font-size="9" class="muted">external</text>
      <text x="396" y=${y + 4} font-size="9" class="muted">
        R = heat request · D = demand · H = heating
      </text>
    `;
  }

  private _renderNode(node: DiagramNode) {
    const interactive = node.groups.length > 0;
    // an emitter in use takes the colour of its water, everything else its state
    const stroke =
      node.kind === "emitter" && node.fill
        ? node.fill
        : node.tone === "on" || node.tone === "warn" || node.tone === "bad"
          ? TONE_COLOR[node.tone]
          : "var(--divider-color)";
    return svg`
      <g
        class="node"
        data-detail=${interactive ? "1" : "0"}
        @pointerenter=${(event: PointerEvent) => this._showTip(node, event)}
        @pointermove=${(event: PointerEvent) => this._showTip(node, event)}
        @pointerleave=${() => this._hideTip()}
        @click=${() => this._moreInfo(node.entityId)}
      >
        ${
          node.shape === "circle"
            ? svg`
                ${node.kind === "pump" && node.on ? this._renderPumpRing(node) : nothing}
                <circle
                  cx=${node.x}
                  cy=${node.y}
                  r="14"
                  class="box"
                  stroke=${stroke}
                />
                ${node.kind === "mixer" && node.opening !== undefined
                  ? this._renderMixerArc(node)
                  : nothing}
                <circle
                  class="halo"
                  cx=${node.x}
                  cy=${node.y}
                  r="18"
                />
              `
            : svg`
                <rect
                  x=${node.x}
                  y=${node.y}
                  width=${node.w}
                  height=${node.h}
                  rx="8"
                  class="box"
                  stroke=${stroke}
                />
                ${node.fill
                  ? svg`
                      <rect
                        x=${node.x}
                        y=${node.y}
                        width=${node.w}
                        height=${node.h}
                        rx="8"
                        fill=${node.fill}
                        fill-opacity="0.26"
                      />
                    `
                  : nothing}
                <rect
                  class="halo"
                  x=${node.x - 2}
                  y=${node.y - 2}
                  width=${node.w + 4}
                  height=${node.h + 4}
                  rx="10"
                />
              `
        }
        ${this._renderGlyph(node)}
        ${this._renderLabels(node)}
      </g>
    `;
  }

  /** A running pump runs a ring of dashes around itself, in the water colour. */
  private _renderPumpRing(node: DiagramNode) {
    return svg`
      <g class="pump-ring" style="transform-origin:${node.x}px ${node.y}px">
        <circle
          cx=${node.x}
          cy=${node.y}
          r="18"
          fill="none"
          stroke=${node.fill ?? SUPPLY}
          stroke-width="2.6"
          stroke-linecap="round"
          stroke-dasharray="10 18"
        />
      </g>
    `;
  }

  /** The border of the mixer draws how far it is open, from the top going clockwise. */
  private _renderMixerArc(node: DiagramNode) {
    const opening = node.opening ?? 0;
    const circumference = 2 * Math.PI * 14;
    return svg`
      <circle
        cx=${node.x}
        cy=${node.y}
        r="14"
        fill="none"
        stroke=${node.fill ?? MUTED}
        stroke-width="3"
        stroke-linecap="butt"
        stroke-dasharray=${`${(opening * circumference).toFixed(1)} ${circumference.toFixed(1)}`}
        transform=${`rotate(-90 ${node.x} ${node.y})`}
      />
    `;
  }

  private _renderGlyph(node: DiagramNode) {
    if (node.kind === "pump") {
      return svg`
        <polygon
          points="${node.x - 4},${node.y - 6} ${node.x + 6},${node.y} ${node.x - 4},${
            node.y + 6
          }"
          fill=${node.on ? (node.fill ?? SUPPLY) : MUTED}
          opacity=${node.on ? 1 : 0.5}
        />
      `;
    }
    if (node.kind === "mixer") {
      return svg`
        <text
          x=${node.x}
          y=${node.y + 4}
          font-size="11"
          font-weight="600"
          text-anchor="middle"
        >
          M
        </text>
      `;
    }
    if (node.kind === "emitter") {
      const x = node.x + 8;
      const y = node.y + 8;
      const h = node.h - 16;
      const tint = node.on && node.fill ? node.fill : MUTED;
      if ((node.title ?? "").toLowerCase() === "floor") {
        return svg`
          <path
            d=${this._spiral(node.x + 14, node.y + node.h / 2)}
            fill="none"
            stroke=${tint}
            stroke-width="1.5"
            stroke-linecap="round"
          />
        `;
      }
      return svg`
        ${[0, 5, 10].map(
          (offset) => svg`
            <line
              x1=${x + offset}
              y1=${y}
              x2=${x + offset}
              y2=${y + h}
              stroke=${tint}
              stroke-width="1.4"
            />
          `
        )}
      `;
    }
    if (node.kind === "boiler" && node.on) {
      return svg`
        <circle cx=${node.x + node.w - 14} cy=${node.y + 14} r="4" fill=${SUPPLY} />
      `;
    }
    return nothing;
  }

  /** An Archimedean spiral: the snail's house drawn for a floor heating loop. */
  private _spiral(cx: number, cy: number): string {
    const points: string[] = [];
    const turns = 4.6 * Math.PI;
    for (let angle = 0; angle <= turns; angle += 0.16) {
      const x = cx + 0.66 * angle * Math.cos(angle);
      const y = cy + 0.98 * angle * Math.sin(angle);
      points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return `M ${points.join(" L ")}`;
  }

  private _renderLabels(node: DiagramNode) {
    switch (node.kind) {
      case "boiler":
      case "outdoor":
        return svg`
          <text
            x=${node.x + node.w / 2}
            y=${node.y + 16}
            font-size="9"
            text-anchor="middle"
            class="muted"
          >
            ${(node.title ?? "").toUpperCase()}
          </text>
          <text
            x=${node.x + node.w / 2}
            y=${node.y + 40}
            font-size="18"
            font-weight="600"
            text-anchor="middle"
          >
            ${node.value ?? ""}
          </text>
          ${
            node.sub
              ? svg`
                  <text
                    x=${node.x + node.w / 2}
                    y=${node.y + 55}
                    font-size="9"
                    text-anchor="middle"
                    class="muted"
                  >
                    ${node.sub}
                  </text>
                `
              : nothing
          }
        `;
      case "pump":
        return svg`
          <text x=${node.x + 22} y=${node.y - 2} font-size="9" class="muted">
            pump
          </text>
          <text x=${node.x + 22} y=${node.y + 10} font-size="9">
            ${node.value ?? (node.on ? "on" : "off")}
          </text>
          ${
            node.sub
              ? svg`
                  <text x=${node.x + 22} y=${node.y + 21} font-size="8" class="muted">
                    ${node.sub}
                  </text>
                `
              : nothing
          }
        `;
      case "mixer":
        return svg`
          <text x=${node.x + 20} y=${node.y - 3} font-size="9">
            ${node.value ?? ""}
          </text>
          <text x=${node.x + 20} y=${node.y + 8} font-size="9" class="muted">
            ${node.sub ?? ""}
          </text>
        `;
      case "emitter":
        return svg`
          <text x=${node.x + 28} y=${node.y + 16} font-size="8" class="muted">
            ${(node.title ?? "").toUpperCase()}
          </text>
          <text x=${node.x + 28} y=${node.y + 32} font-size="11" font-weight="600">
            ${node.value ?? "—"}
          </text>
          ${
            node.sub
              ? svg`
                  <text x=${node.x + 28} y=${node.y + 43} font-size="8" class="muted">
                    ${node.sub}
                  </text>
                `
              : nothing
          }
        `;
      default:
        return svg`
          <text x=${node.x + 8} y=${node.y + 16} font-size="9" class="muted">
            ${(node.title ?? "").toUpperCase()}
          </text>
          <text
            x=${node.x + node.w / 2}
            y=${node.y + 40}
            font-size="17"
            font-weight="600"
            text-anchor="middle"
          >
            ${node.value ?? "—"}
          </text>
          ${
            node.sub
              ? svg`
                  <text
                    x=${node.x + 8}
                    y=${node.y + 57}
                    font-size="9"
                    class="muted"
                    text-anchor="start"
                  >
                    ${node.sub}
                  </text>
                `
              : nothing
          }
          ${(node.badges ?? []).map(
            (badge, index) =>
              svg`
                <rect
                  x=${node.x + node.w - 30 + index * 10}
                  y=${node.y + node.h - 20}
                  width="8"
                  height="10"
                  rx="2"
                  fill=${badge.on ? TONE_COLOR.on : "transparent"}
                  stroke=${badge.on ? TONE_COLOR.on : "var(--divider-color)"}
                  stroke-width="1"
                />
                <text
                  x=${node.x + node.w - 26 + index * 10}
                  y=${node.y + node.h - 12}
                  font-size="7"
                  text-anchor="middle"
                  fill=${badge.on
                    ? "var(--text-primary-color, #fff)"
                    : "var(--secondary-text-color)"}
                >
                  ${badge.letter}
                </text>
              `
          )}
        `;
    }
  }

  private _renderTip(tip: TipState) {
    return html`
      <div class="tip">
        <div class="tip-title">
          ${tip.node.title ?? tip.node.kind}${tip.node.value
            ? ` · ${tip.node.value}`
            : ""}
        </div>
        ${tip.node.groups.map(
          (group: FactGroup) => html`
            <div class="tip-group">${group.title}</div>
            ${group.facts.map(
              (fact) => html`
                <div class="tip-row">
                  <span>${fact.label}</span><span>${fact.value}</span>
                </div>
                ${fact.note && fact.note !== fact.label
                  ? html`<div class="tip-note">${fact.note}</div>`
                  : nothing}
              `
            )}
          `
        )}
      </div>
    `;
  }

  private _moreInfo(entityId: string | undefined): void {
    if (!entityId) {
      return;
    }
    this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        detail: { entityId },
        bubbles: true,
        composed: true,
      })
    );
  }
}

@customElement(DIAGRAM_EDITOR_TYPE)
export class Multi2ZoneHeatingDiagramEditor extends LitElement {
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
    input {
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
  @property({ attribute: false }) public config?: DiagramCardConfig;

  protected render() {
    return html`
      <div class="form">
        <label for="title">Card title (optional)</label>
        <input
          id="title"
          .value=${this.config?.title ?? ""}
          @change=${(event: Event) => this._update("title", event)}
        />
        <label for="entry_id">System entry id (optional)</label>
        <input
          id="entry_id"
          .value=${this.config?.entry_id ?? ""}
          @change=${(event: Event) => this._update("entry_id", event)}
        />
        <p>
          Sensors for the boiler, the mixer, the pumps and the rooms are set in
          YAML.  Open the code editor to add <code>outdoor</code>,
          <code>heat_source</code>, <code>circuits</code> and
          <code>rooms</code>.
        </p>
      </div>
    `;
  }

  private _update(field: "title" | "entry_id", event: Event): void {
    const value = (event.target as HTMLInputElement).value.trim();
    const config: DiagramCardConfig = {
      ...(this.config ?? { type: `custom:${DIAGRAM_TYPE}` }),
    };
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

export function registerDiagramCard(): void {
  window.customCards = window.customCards || [];
  if (window.customCards.some((card) => card.type === DIAGRAM_TYPE)) {
    return;
  }
  window.customCards.push({
    type: DIAGRAM_TYPE,
    name: "Multi2Zone Heating Diagram",
    description:
      "Hydraulic schematic of the heating system with live temperatures and hover detail.",
    preview: false,
    documentationURL: "https://github.com/gume/multi2zone-heating-card",
  });
}

registerDiagramCard();
