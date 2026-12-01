/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const It = globalThis, _e = It.ShadowRoot && (It.ShadyCSS === void 0 || It.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, $e = Symbol(), Pe = /* @__PURE__ */ new WeakMap();
let ei = class {
  constructor(e, i, s) {
    if (this._$cssResult$ = !0, s !== $e) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = i;
  }
  get styleSheet() {
    let e = this.o;
    const i = this.t;
    if (_e && e === void 0) {
      const s = i !== void 0 && i.length === 1;
      s && (e = Pe.get(i)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && Pe.set(i, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const $i = (t) => new ei(typeof t == "string" ? t : t + "", void 0, $e), Wt = (t, ...e) => {
  const i = t.length === 1 ? t[0] : e.reduce((s, r, n) => s + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + t[n + 1], t[0]);
  return new ei(i, t, $e);
}, mi = (t, e) => {
  if (_e) t.adoptedStyleSheets = e.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of e) {
    const s = document.createElement("style"), r = It.litNonce;
    r !== void 0 && s.setAttribute("nonce", r), s.textContent = i.cssText, t.appendChild(s);
  }
}, ze = _e ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let i = "";
  for (const s of e.cssRules) i += s.cssText;
  return $i(i);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: vi, defineProperty: yi, getOwnPropertyDescriptor: gi, getOwnPropertyNames: xi, getOwnPropertySymbols: bi, getPrototypeOf: wi } = Object, j = globalThis, Ue = j.trustedTypes, Ai = Ue ? Ue.emptyScript : "", re = j.reactiveElementPolyfillSupport, yt = (t, e) => t, Bt = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? Ai : null;
      break;
    case Object:
    case Array:
      t = t == null ? t : JSON.stringify(t);
  }
  return t;
}, fromAttribute(t, e) {
  let i = t;
  switch (e) {
    case Boolean:
      i = t !== null;
      break;
    case Number:
      i = t === null ? null : Number(t);
      break;
    case Object:
    case Array:
      try {
        i = JSON.parse(t);
      } catch {
        i = null;
      }
  }
  return i;
} }, me = (t, e) => !vi(t, e), He = { attribute: !0, type: String, converter: Bt, reflect: !1, useDefault: !1, hasChanged: me };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), j.litPropertyMetadata ?? (j.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let rt = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, i = He) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(e, i), !i.noAccessor) {
      const s = Symbol(), r = this.getPropertyDescriptor(e, s, i);
      r !== void 0 && yi(this.prototype, e, r);
    }
  }
  static getPropertyDescriptor(e, i, s) {
    const { get: r, set: n } = gi(this.prototype, e) ?? { get() {
      return this[i];
    }, set(o) {
      this[i] = o;
    } };
    return { get: r, set(o) {
      const a = r == null ? void 0 : r.call(this);
      n == null || n.call(this, o), this.requestUpdate(e, a, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? He;
  }
  static _$Ei() {
    if (this.hasOwnProperty(yt("elementProperties"))) return;
    const e = wi(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(yt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(yt("properties"))) {
      const i = this.properties, s = [...xi(i), ...bi(i)];
      for (const r of s) this.createProperty(r, i[r]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const i = litPropertyMetadata.get(e);
      if (i !== void 0) for (const [s, r] of i) this.elementProperties.set(s, r);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [i, s] of this.elementProperties) {
      const r = this._$Eu(i, s);
      r !== void 0 && this._$Eh.set(r, i);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const i = [];
    if (Array.isArray(e)) {
      const s = new Set(e.flat(1 / 0).reverse());
      for (const r of s) i.unshift(ze(r));
    } else e !== void 0 && i.push(ze(e));
    return i;
  }
  static _$Eu(e, i) {
    const s = i.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var e;
    this._$ES = new Promise((i) => this.enableUpdating = i), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (e = this.constructor.l) == null || e.forEach((i) => i(this));
  }
  addController(e) {
    var i;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(e), this.renderRoot !== void 0 && this.isConnected && ((i = e.hostConnected) == null || i.call(e));
  }
  removeController(e) {
    var i;
    (i = this._$EO) == null || i.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), i = this.constructor.elementProperties;
    for (const s of i.keys()) this.hasOwnProperty(s) && (e.set(s, this[s]), delete this[s]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return mi(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    var e;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (e = this._$EO) == null || e.forEach((i) => {
      var s;
      return (s = i.hostConnected) == null ? void 0 : s.call(i);
    });
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    var e;
    (e = this._$EO) == null || e.forEach((i) => {
      var s;
      return (s = i.hostDisconnected) == null ? void 0 : s.call(i);
    });
  }
  attributeChangedCallback(e, i, s) {
    this._$AK(e, s);
  }
  _$ET(e, i) {
    var n;
    const s = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, s);
    if (r !== void 0 && s.reflect === !0) {
      const o = (((n = s.converter) == null ? void 0 : n.toAttribute) !== void 0 ? s.converter : Bt).toAttribute(i, s.type);
      this._$Em = e, o == null ? this.removeAttribute(r) : this.setAttribute(r, o), this._$Em = null;
    }
  }
  _$AK(e, i) {
    var n, o;
    const s = this.constructor, r = s._$Eh.get(e);
    if (r !== void 0 && this._$Em !== r) {
      const a = s.getPropertyOptions(r), l = typeof a.converter == "function" ? { fromAttribute: a.converter } : ((n = a.converter) == null ? void 0 : n.fromAttribute) !== void 0 ? a.converter : Bt;
      this._$Em = r;
      const u = l.fromAttribute(i, a.type);
      this[r] = u ?? ((o = this._$Ej) == null ? void 0 : o.get(r)) ?? u, this._$Em = null;
    }
  }
  requestUpdate(e, i, s, r = !1, n) {
    var o;
    if (e !== void 0) {
      const a = this.constructor;
      if (r === !1 && (n = this[e]), s ?? (s = a.getPropertyOptions(e)), !((s.hasChanged ?? me)(n, i) || s.useDefault && s.reflect && n === ((o = this._$Ej) == null ? void 0 : o.get(e)) && !this.hasAttribute(a._$Eu(e, s)))) return;
      this.C(e, i, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, i, { useDefault: s, reflect: r, wrapped: n }, o) {
    s && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, o ?? i ?? this[e]), n !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || s || (i = void 0), this._$AL.set(e, i)), r === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (i) {
      Promise.reject(i);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var s;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [n, o] of this._$Ep) this[n] = o;
        this._$Ep = void 0;
      }
      const r = this.constructor.elementProperties;
      if (r.size > 0) for (const [n, o] of r) {
        const { wrapped: a } = o, l = this[n];
        a !== !0 || this._$AL.has(n) || l === void 0 || this.C(n, void 0, o, l);
      }
    }
    let e = !1;
    const i = this._$AL;
    try {
      e = this.shouldUpdate(i), e ? (this.willUpdate(i), (s = this._$EO) == null || s.forEach((r) => {
        var n;
        return (n = r.hostUpdate) == null ? void 0 : n.call(r);
      }), this.update(i)) : this._$EM();
    } catch (r) {
      throw e = !1, this._$EM(), r;
    }
    e && this._$AE(i);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    var i;
    (i = this._$EO) == null || i.forEach((s) => {
      var r;
      return (r = s.hostUpdated) == null ? void 0 : r.call(s);
    }), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((i) => this._$ET(i, this[i]))), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
rt.elementStyles = [], rt.shadowRootOptions = { mode: "open" }, rt[yt("elementProperties")] = /* @__PURE__ */ new Map(), rt[yt("finalized")] = /* @__PURE__ */ new Map(), re == null || re({ ReactiveElement: rt }), (j.reactiveElementVersions ?? (j.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const gt = globalThis, Re = (t) => t, jt = gt.trustedTypes, Ne = jt ? jt.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, ii = "$lit$", B = `lit$${Math.random().toFixed(9).slice(2)}$`, si = "?" + B, Ei = `<${si}>`, G = document, xt = () => G.createComment(""), bt = (t) => t === null || typeof t != "object" && typeof t != "function", ve = Array.isArray, ki = (t) => ve(t) || typeof (t == null ? void 0 : t[Symbol.iterator]) == "function", ne = `[ 	
\f\r]`, mt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Ie = /-->/g, De = />/g, Y = RegExp(`>|${ne}(?:([^\\s"'>=/]+)(${ne}*=${ne}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Le = /'/g, Be = /"/g, ri = /^(?:script|style|textarea|title)$/i, ni = (t) => (e, ...i) => ({ _$litType$: t, strings: e, values: i }), y = ni(1), m = ni(2), ot = Symbol.for("lit-noChange"), p = Symbol.for("lit-nothing"), je = /* @__PURE__ */ new WeakMap(), Z = G.createTreeWalker(G, 129);
function oi(t, e) {
  if (!ve(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ne !== void 0 ? Ne.createHTML(e) : e;
}
const Ci = (t, e) => {
  const i = t.length - 1, s = [];
  let r, n = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = mt;
  for (let a = 0; a < i; a++) {
    const l = t[a];
    let u, f, _ = -1, E = 0;
    for (; E < l.length && (o.lastIndex = E, f = o.exec(l), f !== null); ) E = o.lastIndex, o === mt ? f[1] === "!--" ? o = Ie : f[1] !== void 0 ? o = De : f[2] !== void 0 ? (ri.test(f[2]) && (r = RegExp("</" + f[2], "g")), o = Y) : f[3] !== void 0 && (o = Y) : o === Y ? f[0] === ">" ? (o = r ?? mt, _ = -1) : f[1] === void 0 ? _ = -2 : (_ = o.lastIndex - f[2].length, u = f[1], o = f[3] === void 0 ? Y : f[3] === '"' ? Be : Le) : o === Be || o === Le ? o = Y : o === Ie || o === De ? o = mt : (o = Y, r = void 0);
    const O = o === Y && t[a + 1].startsWith("/>") ? " " : "";
    n += o === mt ? l + Ei : _ >= 0 ? (s.push(u), l.slice(0, _) + ii + l.slice(_) + B + O) : l + B + (_ === -2 ? a : O);
  }
  return [oi(t, n + (t[i] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class wt {
  constructor({ strings: e, _$litType$: i }, s) {
    let r;
    this.parts = [];
    let n = 0, o = 0;
    const a = e.length - 1, l = this.parts, [u, f] = Ci(e, i);
    if (this.el = wt.createElement(u, s), Z.currentNode = this.el.content, i === 2 || i === 3) {
      const _ = this.el.content.firstChild;
      _.replaceWith(..._.childNodes);
    }
    for (; (r = Z.nextNode()) !== null && l.length < a; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const _ of r.getAttributeNames()) if (_.endsWith(ii)) {
          const E = f[o++], O = r.getAttribute(_).split(B), k = /([.?@])?(.*)/.exec(E);
          l.push({ type: 1, index: n, name: k[2], strings: O, ctor: k[1] === "." ? Mi : k[1] === "?" ? Oi : k[1] === "@" ? Ti : Yt }), r.removeAttribute(_);
        } else _.startsWith(B) && (l.push({ type: 6, index: n }), r.removeAttribute(_));
        if (ri.test(r.tagName)) {
          const _ = r.textContent.split(B), E = _.length - 1;
          if (E > 0) {
            r.textContent = jt ? jt.emptyScript : "";
            for (let O = 0; O < E; O++) r.append(_[O], xt()), Z.nextNode(), l.push({ type: 2, index: ++n });
            r.append(_[E], xt());
          }
        }
      } else if (r.nodeType === 8) if (r.data === si) l.push({ type: 2, index: n });
      else {
        let _ = -1;
        for (; (_ = r.data.indexOf(B, _ + 1)) !== -1; ) l.push({ type: 7, index: n }), _ += B.length - 1;
      }
      n++;
    }
  }
  static createElement(e, i) {
    const s = G.createElement("template");
    return s.innerHTML = e, s;
  }
}
function at(t, e, i = t, s) {
  var o, a;
  if (e === ot) return e;
  let r = s !== void 0 ? (o = i._$Co) == null ? void 0 : o[s] : i._$Cl;
  const n = bt(e) ? void 0 : e._$litDirective$;
  return (r == null ? void 0 : r.constructor) !== n && ((a = r == null ? void 0 : r._$AO) == null || a.call(r, !1), n === void 0 ? r = void 0 : (r = new n(t), r._$AT(t, i, s)), s !== void 0 ? (i._$Co ?? (i._$Co = []))[s] = r : i._$Cl = r), r !== void 0 && (e = at(t, r._$AS(t, e.values), r, s)), e;
}
class Si {
  constructor(e, i) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = i;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: i }, parts: s } = this._$AD, r = ((e == null ? void 0 : e.creationScope) ?? G).importNode(i, !0);
    Z.currentNode = r;
    let n = Z.nextNode(), o = 0, a = 0, l = s[0];
    for (; l !== void 0; ) {
      if (o === l.index) {
        let u;
        l.type === 2 ? u = new Ct(n, n.nextSibling, this, e) : l.type === 1 ? u = new l.ctor(n, l.name, l.strings, this, e) : l.type === 6 && (u = new Pi(n, this, e)), this._$AV.push(u), l = s[++a];
      }
      o !== (l == null ? void 0 : l.index) && (n = Z.nextNode(), o++);
    }
    return Z.currentNode = G, r;
  }
  p(e) {
    let i = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, i), i += s.strings.length - 2) : s._$AI(e[i])), i++;
  }
}
class Ct {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, i, s, r) {
    this.type = 2, this._$AH = p, this._$AN = void 0, this._$AA = e, this._$AB = i, this._$AM = s, this.options = r, this._$Cv = (r == null ? void 0 : r.isConnected) ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const i = this._$AM;
    return i !== void 0 && (e == null ? void 0 : e.nodeType) === 11 && (e = i.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, i = this) {
    e = at(this, e, i), bt(e) ? e === p || e == null || e === "" ? (this._$AH !== p && this._$AR(), this._$AH = p) : e !== this._$AH && e !== ot && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : ki(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== p && bt(this._$AH) ? this._$AA.nextSibling.data = e : this.T(G.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var n;
    const { values: i, _$litType$: s } = e, r = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = wt.createElement(oi(s.h, s.h[0]), this.options)), s);
    if (((n = this._$AH) == null ? void 0 : n._$AD) === r) this._$AH.p(i);
    else {
      const o = new Si(r, this), a = o.u(this.options);
      o.p(i), this.T(a), this._$AH = o;
    }
  }
  _$AC(e) {
    let i = je.get(e.strings);
    return i === void 0 && je.set(e.strings, i = new wt(e)), i;
  }
  k(e) {
    ve(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let s, r = 0;
    for (const n of e) r === i.length ? i.push(s = new Ct(this.O(xt()), this.O(xt()), this, this.options)) : s = i[r], s._$AI(n), r++;
    r < i.length && (this._$AR(s && s._$AB.nextSibling, r), i.length = r);
  }
  _$AR(e = this._$AA.nextSibling, i) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, i); e !== this._$AB; ) {
      const r = Re(e).nextSibling;
      Re(e).remove(), e = r;
    }
  }
  setConnected(e) {
    var i;
    this._$AM === void 0 && (this._$Cv = e, (i = this._$AP) == null || i.call(this, e));
  }
}
class Yt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, i, s, r, n) {
    this.type = 1, this._$AH = p, this._$AN = void 0, this.element = e, this.name = i, this._$AM = r, this.options = n, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = p;
  }
  _$AI(e, i = this, s, r) {
    const n = this.strings;
    let o = !1;
    if (n === void 0) e = at(this, e, i, 0), o = !bt(e) || e !== this._$AH && e !== ot, o && (this._$AH = e);
    else {
      const a = e;
      let l, u;
      for (e = n[0], l = 0; l < n.length - 1; l++) u = at(this, a[s + l], i, l), u === ot && (u = this._$AH[l]), o || (o = !bt(u) || u !== this._$AH[l]), u === p ? e = p : e !== p && (e += (u ?? "") + n[l + 1]), this._$AH[l] = u;
    }
    o && !r && this.j(e);
  }
  j(e) {
    e === p ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Mi extends Yt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === p ? void 0 : e;
  }
}
class Oi extends Yt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== p);
  }
}
class Ti extends Yt {
  constructor(e, i, s, r, n) {
    super(e, i, s, r, n), this.type = 5;
  }
  _$AI(e, i = this) {
    if ((e = at(this, e, i, 0) ?? p) === ot) return;
    const s = this._$AH, r = e === p && s !== p || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, n = e !== p && (s === p || r);
    r && this.element.removeEventListener(this.name, this, s), n && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var i;
    typeof this._$AH == "function" ? this._$AH.call(((i = this.options) == null ? void 0 : i.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Pi {
  constructor(e, i, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    at(this, e);
  }
}
const oe = gt.litHtmlPolyfillSupport;
oe == null || oe(wt, Ct), (gt.litHtmlVersions ?? (gt.litHtmlVersions = [])).push("3.3.3");
const zi = (t, e, i) => {
  const s = (i == null ? void 0 : i.renderBefore) ?? e;
  let r = s._$litPart$;
  if (r === void 0) {
    const n = (i == null ? void 0 : i.renderBefore) ?? null;
    s._$litPart$ = r = new Ct(e.insertBefore(xt(), n), n, void 0, i ?? {});
  }
  return r._$AI(t), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const V = globalThis;
class F extends rt {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var i;
    const e = super.createRenderRoot();
    return (i = this.renderOptions).renderBefore ?? (i.renderBefore = e.firstChild), e;
  }
  update(e) {
    const i = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = zi(i, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), (e = this._$Do) == null || e.setConnected(!0);
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), (e = this._$Do) == null || e.setConnected(!1);
  }
  render() {
    return ot;
  }
}
var ti;
F._$litElement$ = !0, F.finalized = !0, (ti = V.litElementHydrateSupport) == null || ti.call(V, { LitElement: F });
const ae = V.litElementPolyfillSupport;
ae == null || ae({ LitElement: F });
(V.litElementVersions ?? (V.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const qt = (t) => (e, i) => {
  i !== void 0 ? i.addInitializer(() => {
    customElements.define(t, e);
  }) : customElements.define(t, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ui = { attribute: !0, type: String, converter: Bt, reflect: !1, hasChanged: me }, Hi = (t = Ui, e, i) => {
  const { kind: s, metadata: r } = i;
  let n = globalThis.litPropertyMetadata.get(r);
  if (n === void 0 && globalThis.litPropertyMetadata.set(r, n = /* @__PURE__ */ new Map()), s === "setter" && ((t = Object.create(t)).wrapped = !0), n.set(i.name, t), s === "accessor") {
    const { name: o } = i;
    return { set(a) {
      const l = e.get.call(this);
      e.set.call(this, a), this.requestUpdate(o, l, t, !0, a);
    }, init(a) {
      return a !== void 0 && this.C(o, void 0, t, a), a;
    } };
  }
  if (s === "setter") {
    const { name: o } = i;
    return function(a) {
      const l = this[o];
      e.call(this, a), this.requestUpdate(o, l, t, !0, a);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function K(t) {
  return (e, i) => typeof i == "object" ? Hi(t, e, i) : ((s, r, n) => {
    const o = r.hasOwnProperty(n);
    return r.constructor.createProperty(n, s), o ? Object.getOwnPropertyDescriptor(r, n) : void 0;
  })(t, e, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function St(t) {
  return K({ ...t, state: !0, attribute: !1 });
}
const D = 26, le = 320, Fe = 170, We = 64, ce = 18, Ye = 120, Ri = 64, L = 112, q = 120, Ni = 30, Ii = 44, he = 96, qe = 48, Di = 176, Li = 196, Bi = 112, Ze = 64, ji = 138, Fi = 198, Rt = 260, de = 80, Wi = 34;
function Ve(t) {
  return t.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
}
function Ge(t) {
  switch (t) {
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
function b(t) {
  return t == null ? "—" : t ? "on" : "off";
}
function fe(t) {
  const e = typeof t == "number" ? t : Number(t);
  if (Number.isFinite(e))
    return `${e.toFixed(1)} °C`;
}
function A(t) {
  if (!t)
    return "—";
  const e = Number(t.state), i = t.state.trim() !== "" && Number.isFinite(e) ? e.toFixed(Math.abs(e) >= 100 ? 0 : 1) : t.state;
  return t.unit ? `${i} ${t.unit}` : i;
}
function vt(t) {
  if (!t)
    return;
  const e = Number(t.state);
  return Number.isFinite(e) ? e : void 0;
}
function Ft(t, e) {
  var r;
  const i = (r = t == null ? void 0 : t.attributes) == null ? void 0 : r[e], s = typeof i == "number" ? i : Number(i);
  return Number.isFinite(s) ? s : void 0;
}
function Xe(t, e) {
  var s;
  const i = (s = t == null ? void 0 : t.attributes) == null ? void 0 : s[e];
  return typeof i == "string" && i ? i : void 0;
}
function nt(t, e, i = [], s = "") {
  const r = new Set(i.filter(Boolean)), n = [];
  for (const o of t ?? []) {
    if (r.has(o))
      continue;
    r.add(o);
    const a = e(o);
    if (!a) {
      n.push({ label: o, value: "not found" });
      continue;
    }
    const l = a.name || o;
    n.push({
      label: s && l.startsWith(s) ? l.slice(s.length) : l,
      value: A(a),
      note: o
    });
  }
  return n;
}
function Ke(t) {
  const e = vt(t);
  if (e !== void 0)
    return (t == null ? void 0 : t.unit) === "%" ? e : e * 100;
}
const Yi = [
  [15, [247, 196, 186]],
  [25, [240, 158, 142]],
  [35, [224, 110, 92]],
  [45, [196, 58, 46]],
  [60, [138, 24, 18]]
], qi = [
  [15, [24, 48, 92]],
  [25, [38, 76, 138]],
  [35, [70, 120, 184]],
  [45, [118, 168, 218]],
  [60, [180, 214, 240]]
];
function ai(t, e, i) {
  const s = t[0], r = t[t.length - 1], n = e === void 0 || !Number.isFinite(e) ? i : e, o = Math.min(r[0], Math.max(s[0], n));
  for (let a = 1; a < t.length; a += 1) {
    const [l, u] = t[a], [f, _] = t[a - 1];
    if (o <= l) {
      const E = l === f ? 0 : (o - f) / (l - f);
      return `rgb(${_.map(
        (k, C) => Math.round(k + (u[C] - k) * E)
      ).join(", ")})`;
    }
  }
  return `rgb(${r[1].join(", ")})`;
}
function Dt(t) {
  return ai(Yi, t, 40);
}
function Lt(t) {
  return ai(qi, t, 40);
}
function ye(t, e, i) {
  const s = [
    e == null ? void 0 : e.climate,
    `climate.${Ve(t.id)}`,
    `climate.${Ve(t.name)}`
  ].filter(Boolean);
  for (const r of s) {
    const n = i(r);
    if (n)
      return { entityId: r, live: n };
  }
}
function Zi(t, e, i) {
  const s = ye(t, e, i);
  return fe(Ft(s == null ? void 0 : s.live, "current_temperature")) ?? li(e, i);
}
function li(t, e) {
  if (t != null && t.temperature)
    return A(e(t.temperature));
  for (const i of (t == null ? void 0 : t.entities) ?? []) {
    const s = e(i);
    if (s && (s.unit === "°C" || s.unit === "°F"))
      return A(s);
  }
}
function Vi(t, e, i) {
  const s = ye(t, e, i), r = Ft(s == null ? void 0 : s.live, "temperature");
  return r === void 0 ? void 0 : `set ${r.toFixed(1)} °C`;
}
function Je(t, e) {
  for (const i of t ?? []) {
    const s = e(i);
    if (s && s.unit === "kW")
      return A(s);
  }
}
function Gi(t, e, i, s) {
  const r = [
    {
      title: "Decision",
      facts: [
        { label: "state", value: t.state },
        { label: "mode", value: t.mode },
        { label: "demand", value: b(t.demand) },
        { label: "desired", value: b(t.desired_on) },
        { label: "active", value: b(t.active) },
        { label: "external on", value: b(t.external_on) },
        { label: "inhibited", value: t.inhibited ? t.inhibit_reason : "no" },
        { label: "unexpected on", value: b(t.unexpected_on) },
        {
          label: "health",
          value: t.health_ok ? "ok" : t.health_reason || "fault"
        }
      ]
    }
  ], n = nt(i, e, [], s);
  return n.length && r.push({ title: "Sensors", facts: n }), r;
}
function Xi(t, e, i) {
  var be, we, Ae;
  const s = [], r = [], n = [], o = [], a = [], l = (c) => {
    var x;
    return ((x = e.circuits) == null ? void 0 : x[c]) ?? {};
  }, u = (c) => {
    var x;
    return (x = e.rooms) == null ? void 0 : x[c];
  }, f = /* @__PURE__ */ new Map();
  for (const c of t.rooms) {
    const x = f.get(c.circuit_id) ?? [];
    x.push(c), f.set(c.circuit_id, x);
  }
  for (const c of f.values())
    c.sort((x, T) => x.name.localeCompare(T.name));
  const _ = [
    ...t.circuits.map((c) => ({
      id: c.id,
      name: c.name,
      external: !1,
      circuit: c,
      rooms: f.get(c.id) ?? [],
      externalRoomIds: l(c.id).rooms ?? []
    })),
    ...t.external_circuits.map((c) => ({
      id: c.id,
      name: c.name,
      external: !0,
      externalCircuit: c,
      rooms: f.get(c.id) ?? [],
      externalRoomIds: l(c.id).rooms ?? []
    }))
  ], E = new Set(_.map((c) => c.id));
  for (const [c, x] of f)
    E.has(c) || _.push({
      id: c,
      name: c,
      external: !1,
      rooms: x,
      externalRoomIds: []
    });
  const O = Math.max(1, _.length), k = D * 2 + O * le, C = k / 2, Vt = {
    points: [
      [D, L],
      [k - D, L]
    ],
    kind: "supply",
    live: !1,
    width: 3.5
  }, Gt = {
    points: [
      [D, q],
      [k - D, q]
    ],
    kind: "return",
    live: !1,
    width: 3.5
  };
  r.push(Vt, Gt);
  let Xt, Kt, ge = !1;
  const w = t.boiler, ct = (be = e.heat_source) == null ? void 0 : be.entities;
  if (w) {
    const c = C - Fe / 2, T = nt(
      ct,
      i,
      [],
      e.entity_prefix
    ).find((v) => v.value.includes("°C"));
    s.push({
      key: "boiler",
      kind: "boiler",
      shape: "rect",
      x: c,
      y: ce,
      w: Fe,
      h: We,
      title: ((we = e.heat_source) == null ? void 0 : we.name) ?? "Boiler",
      value: T ? T.value.split(" · ")[0] : w.state,
      sub: `${w.state} · demand ${b(w.demand)}`,
      tone: Ge(w.state),
      on: !!w.active,
      entityId: t.entities.boiler_state ?? (ct && ct[0]) ?? void 0,
      groups: Gi(
        w,
        i,
        ct,
        e.entity_prefix ?? ""
      )
    });
    const S = ce + We, R = (ct ?? []).map((v) => i(v)).filter((v) => (v == null ? void 0 : v.unit) === "°C").map((v) => vt(v)).find((v) => v !== void 0), U = Dt(R), Tt = Lt(R);
    r.push({
      points: [
        [C - 46, S],
        [C - 46, L]
      ],
      kind: "supply",
      live: !!w.active,
      width: 3.5,
      color: w.active ? U : void 0
    }), r.push({
      points: [
        [C + 46, S],
        [C + 46, q]
      ],
      kind: "return",
      live: !!w.active,
      width: 3.5,
      color: w.active ? Tt : void 0
    }), w.active && (n.push({
      key: "boiler-supply",
      points: [
        [C - 46, S],
        [C - 46, L]
      ],
      color: U,
      duration: 1.6
    }), n.push({
      key: "boiler-return",
      points: [
        [C + 46, q],
        [C + 46, S]
      ],
      color: Tt,
      duration: 1.6
    }));
  }
  const Mt = e.outdoor ?? [];
  if (Mt.length) {
    const c = i(Mt[0]), x = nt(
      Mt,
      i,
      [],
      e.entity_prefix
    );
    s.push({
      key: "outdoor",
      kind: "outdoor",
      shape: "rect",
      x: k - D - Ye,
      y: ce,
      w: Ye,
      h: Ri,
      title: "Outside",
      value: A(c),
      tone: "idle",
      entityId: Mt[0],
      groups: [{ title: "Outside", facts: x }]
    });
  }
  let Jt = 0;
  _.forEach((c, x) => {
    const T = D + x * le, S = T + Ni, R = T + Ii, U = T + Di, Tt = T + Li, v = l(c.id), $ = c.circuit, Q = c.externalCircuit, M = c.external ? !!(Q != null && Q.on) : !!($ != null && $.active), di = c.external ? (Q == null ? void 0 : Q.state) ?? null : ($ == null ? void 0 : $.state) ?? null;
    a.push({
      x: T,
      w: le,
      title: c.name,
      external: c.external,
      live: M
    }), o.push({
      x: T + 6,
      y: L - 12,
      text: `${c.name}${c.external ? " · external" : ""}`,
      size: 10,
      anchor: "start",
      live: M
    });
    const tt = c.rooms.map((g) => ({
      room: g,
      key: g.id
    }));
    for (const g of c.externalRoomIds)
      tt.some((st) => st.key === g) || tt.push({ room: void 0, key: g });
    Jt = Math.max(Jt, tt.length);
    const Ee = tt.length > 0 ? Rt + (tt.length - 1) * de + Ze / 2 : Rt, et = v.pump, ht = et ? i(et) : void 0, Qt = (ht == null ? void 0 : ht.state) === "on", ke = v.flow ? i(v.flow) : void 0, Ce = v.flow ? A(ke) : void 0, Pt = v.flow_temp ? i(v.flow_temp) : void 0, zt = v.return_temp ? i(v.return_temp) : void 0, H = vt(Pt), dt = vt(zt), pi = H !== void 0 && dt !== void 0 && dt > H, N = H !== void 0 && dt !== void 0 ? Math.min(H, dt) : H ?? dt, te = N === void 0 ? A(zt) : `${N.toFixed(1)} °C`, Se = Pt ? `${A(Pt)}${N === void 0 ? "" : ` → ${te}`}` : zt ? `→ ${te}` : void 0, pt = et ? Qt : M, it = Dt(H ?? N), ee = Lt(N), ie = vt(ke), Me = ie !== void 0 && ie > 0 ? Math.min(2.6, Math.max(1, 12 / ie)) : 2.2;
    r.push({
      points: [
        [S, L],
        [S, Ee]
      ],
      kind: "supply",
      live: M,
      width: 3.5,
      color: M ? it : void 0
    }), r.push({
      points: [
        [U, Ee],
        [U, q]
      ],
      kind: "return",
      live: M,
      width: 3.5,
      color: M ? ee : void 0
    }), pt && (ge = !0, H !== void 0 && (Xt = Math.max(Xt ?? H, H)), N !== void 0 && (Kt = Math.min(Kt ?? N, N)));
    const Ut = c.external ? void 0 : v.switch ?? ($ == null ? void 0 : $.switch_entity_id) ?? void 0, Oe = Ut ? i(Ut) : void 0, P = v.mixer;
    if (P && (P.position || P.temperature)) {
      const g = Ke(i(P.position ?? "")), st = i(P.temperature ?? ""), ut = Ke(i(P.target ?? "")), d = (h) => h === void 0 ? "—" : `${h.toFixed(0)} %`;
      s.push({
        key: `${c.id}-mixer`,
        kind: "mixer",
        shape: "circle",
        x: S,
        y: ji,
        w: 0,
        h: 0,
        title: "Mixer",
        value: d(g),
        sub: A(st),
        tone: M ? "on" : "idle",
        on: M,
        opening: g === void 0 ? void 0 : Math.min(1, Math.max(0, g / 100)),
        fill: it,
        entityId: P.position,
        groups: [
          {
            title: "Pulse mixer",
            facts: [
              { label: "position", value: d(g), note: P.position },
              { label: "target", value: d(ut), note: P.target },
              {
                label: "mixed",
                value: A(st),
                note: P.temperature
              }
            ]
          }
        ]
      });
    }
    s.push({
      key: `${c.id}-pump`,
      kind: "pump",
      shape: "circle",
      x: S,
      y: Fi,
      w: 0,
      h: 0,
      title: "Pump",
      value: Ce,
      sub: Se,
      tone: Qt ? "on" : "idle",
      on: Qt,
      entityId: et,
      fill: it,
      groups: [
        {
          title: "Pump",
          facts: [
            { label: "running", value: ht ? ht.state : "—" },
            { label: "flow", value: Ce ?? "—" },
            ...Se ? [
              {
                label: "flow temp",
                value: A(Pt),
                note: v.flow_temp
              },
              {
                label: "return temp",
                value: te,
                note: v.return_temp
              },
              ...pi ? [
                {
                  label: "return ignored",
                  value: `${A(zt)} above forward`
                }
              ] : []
            ] : [],
            ...et ? [{ label: "entity", value: et }] : [],
            ...v.flow ? [{ label: "flow entity", value: v.flow }] : [],
            ...nt(v.entities, i, [], e.entity_prefix)
          ]
        },
        {
          title: c.name,
          facts: [
            { label: "loop switch", value: Oe ? Oe.state : "—" },
            { label: "circuit", value: di ?? "—" },
            { label: "demand", value: b($ == null ? void 0 : $.demand) },
            { label: "desired", value: b($ == null ? void 0 : $.desired_on) },
            { label: "active", value: b($ == null ? void 0 : $.active) },
            { label: "overrun", value: b($ == null ? void 0 : $.overrun) },
            { label: "external overrun", value: b($ == null ? void 0 : $.external_overrun) },
            { label: "healthy", value: b($ == null ? void 0 : $.healthy) },
            { label: "parity", value: ($ == null ? void 0 : $.parity) ?? "—" },
            ...Ut ? [{ label: "switch entity", value: Ut }] : []
          ]
        }
      ]
    }), tt.forEach((g, st) => {
      const ut = Rt + st * de, d = g.room, h = u(g.key), ui = (d == null ? void 0 : d.name) ?? (h == null ? void 0 : h.name) ?? g.key, I = ut + qe / 2;
      if (r.push({
        points: [
          [S, I],
          [R, I]
        ],
        kind: "supply",
        live: M,
        width: 2,
        color: M ? it : void 0
      }), r.push({
        points: [
          [R + he, I],
          [U, I]
        ],
        kind: "return",
        live: M,
        width: 2,
        color: M ? ee : void 0
      }), pt) {
        const se = w ? C - 46 : S, _i = w ? C + 46 : U;
        n.push({
          key: `${c.id}-flow-${g.key}`,
          points: [
            [se, L],
            [S, L],
            [S, I],
            [R, I]
          ],
          color: it,
          duration: Me
        }), n.push({
          key: `${c.id}-return-${g.key}`,
          points: [
            [R + he, I],
            [U, I],
            [U, q],
            [_i, q]
          ],
          color: ee,
          duration: Me
        });
      }
      const ft = h != null && h.emitter ? i(h.emitter) : void 0;
      s.push({
        key: `${c.id}-emit-${g.key}`,
        kind: "emitter",
        shape: "rect",
        x: R,
        y: ut,
        w: he,
        h: qe,
        title: (h == null ? void 0 : h.emitter_label) ?? (c.external ? "floor" : "radiator"),
        value: h != null && h.emitter ? A(ft) : void 0,
        sub: Je(h == null ? void 0 : h.entities, i),
        tone: pt ? "on" : "idle",
        on: pt,
        fill: pt ? it : void 0,
        entityId: h == null ? void 0 : h.emitter,
        groups: [
          {
            title: "Emitter",
            facts: [
              { label: "circuit", value: c.name },
              { label: "output", value: Je(h == null ? void 0 : h.entities, i) ?? "—" },
              ...h != null && h.emitter ? [
                {
                  label: (ft == null ? void 0 : ft.name) || "temperature",
                  value: `${A(ft)} · ${h.emitter}`
                }
              ] : [],
              ...nt(
                h == null ? void 0 : h.entities,
                i,
                [h == null ? void 0 : h.emitter],
                e.entity_prefix
              )
            ]
          }
        ]
      });
      const z = d ? ye(d, h, i) : void 0, _t = (d == null ? void 0 : d.entities.heat_request) ?? void 0, $t = _t ? i(_t) : void 0, Ht = [];
      if (z) {
        const se = [
          {
            label: "current",
            value: fe(Ft(z.live, "current_temperature")) ?? "—"
          },
          {
            label: "target",
            value: fe(Ft(z.live, "temperature")) ?? "—"
          },
          { label: "action", value: Xe(z.live, "hvac_action") ?? "—" },
          { label: "mode", value: z.live.state },
          { label: "preset", value: Xe(z.live, "preset_mode") ?? "—" },
          { label: "entity", value: z.entityId }
        ];
        Ht.push({ title: "Thermostat", facts: se });
      }
      const fi = [
        { label: "state", value: (d == null ? void 0 : d.state) ?? "external" },
        { label: "heat request", value: $t ? $t.state : "—" },
        { label: "request", value: b(d == null ? void 0 : d.request) },
        { label: "demand", value: b(d == null ? void 0 : d.demand) },
        { label: "heating", value: b(d == null ? void 0 : d.heating) },
        {
          label: "inhibit",
          value: d != null && d.inhibit ? d.inhibit_reason || "yes" : "no"
        },
        { label: "parity", value: d != null && d.parity ? d.parity_reason || "differs" : "ok" },
        ..._t ? [{ label: "request entity", value: _t }] : []
      ];
      Ht.push({ title: "Multi2Zone", facts: fi });
      const Te = nt(
        h == null ? void 0 : h.entities,
        i,
        [h == null ? void 0 : h.emitter, h == null ? void 0 : h.climate, h == null ? void 0 : h.temperature],
        e.entity_prefix
      );
      Te.length && Ht.push({ title: "Sensors", facts: Te }), s.push({
        key: `${c.id}-room-${g.key}`,
        kind: "room",
        shape: "rect",
        x: Tt,
        y: ut,
        w: Bi,
        h: Ze,
        title: ui,
        value: d ? Zi(d, h, i) : li(h, i),
        sub: d ? Vi(d, h, i) : void 0,
        badges: d ? [
          { letter: "R", on: ($t == null ? void 0 : $t.state) === "on" },
          { letter: "D", on: !!d.demand },
          { letter: "H", on: !!d.heating }
        ] : [],
        tone: Ge((d == null ? void 0 : d.state) ?? null),
        on: !!(d != null && d.heating),
        entityId: (z == null ? void 0 : z.entityId) ?? _t,
        groups: Ht
      });
    });
  });
  const Ot = ge || !!((Ae = t.boiler) != null && Ae.active);
  Vt.live = Ot, Gt.live = Ot, Vt.color = Ot ? Dt(Xt) : void 0, Gt.color = Ot ? Lt(Kt) : void 0;
  const xe = Rt + Jt * de + D;
  return {
    width: k,
    height: xe + Wi,
    nodes: s,
    pipes: r,
    flows: n,
    labels: o,
    columns: a,
    legendY: xe
  };
}
var Ki = Object.defineProperty, Ji = Object.getOwnPropertyDescriptor, W = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Ji(e, i) : e, n = t.length - 1, o; n >= 0; n--)
    (o = t[n]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && Ki(e, i, r), r;
};
const Qi = "multi2zone_heating_updated", ts = "multi2zone_heating/system", At = "multi2zone-heating-diagram", ci = "multi2zone-heating-diagram-editor", pe = "#d2793a", Nt = "#8494a3", Qe = "#6f7a86", ue = {
  on: "var(--success-color, #43a047)",
  warn: "var(--warning-color, #ffa000)",
  bad: "var(--error-color, #e53935)",
  off: "var(--secondary-text-color)",
  idle: "var(--secondary-text-color)"
};
let X = class extends F {
  constructor() {
    super(...arguments), this._loading = !1, this._pending = !1, this._lookup = (t) => {
      var r, n, o;
      const e = (r = this._hass) == null ? void 0 : r.states[t];
      if (!e)
        return;
      const i = (n = e.attributes) == null ? void 0 : n.unit_of_measurement, s = (o = e.attributes) == null ? void 0 : o.friendly_name;
      return {
        state: e.state,
        unit: typeof i == "string" ? i : void 0,
        name: typeof s == "string" ? s : void 0,
        attributes: e.attributes
      };
    };
  }
  set hass(t) {
    this._hass = t, this._unsub || this._subscribe(), this.requestUpdate();
  }
  get hass() {
    return this._hass;
  }
  setConfig(t) {
    if (!t)
      throw new Error("Multi2Zone diagram configuration is required");
    this.config = t, this._hass && !this._unsub && this._subscribe();
  }
  getCardSize() {
    return 9;
  }
  static getConfigElement() {
    return document.createElement(ci);
  }
  static getStubConfig() {
    return { type: `custom:${At}` };
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._unsub && (this._unsub(), this._unsub = void 0);
  }
  connectedCallback() {
    super.connectedCallback(), this._hass && !this._unsub && this._subscribe();
  }
  async _subscribe() {
    var e;
    if (!this._hass || this._unsub)
      return;
    const t = (e = this.config) == null ? void 0 : e.entry_id;
    try {
      this._unsub = await this._hass.connection.subscribeEvents(
        (i) => {
          var s;
          (!t || ((s = i.data) == null ? void 0 : s.entry_id) === t) && this._load();
        },
        Qi
      );
    } catch (i) {
      this._error = this._message(i);
    }
    await this._load();
  }
  async _load() {
    var t;
    if (this._hass) {
      if (this._loading) {
        this._pending = !0;
        return;
      }
      this._loading = !0;
      try {
        this._payload = await this._hass.callWS({
          type: ts,
          entry_id: (t = this.config) == null ? void 0 : t.entry_id
        }), this._error = void 0;
      } catch (e) {
        this._error = this._message(e);
      } finally {
        this._loading = !1, this._pending && (this._pending = !1, this._load());
      }
    }
  }
  _message(t) {
    return t instanceof Error ? t.message : String(t);
  }
  _showTip(t, e) {
    var a;
    if (!t.groups.length)
      return;
    const i = this.renderRoot.querySelector(".canvas");
    if (!i)
      return;
    const s = i.getBoundingClientRect(), r = e.clientX - s.left, n = e.clientY - s.top, o = this.renderRoot.querySelector(".tip");
    if (o && ((a = this._tip) == null ? void 0 : a.node.key) === t.key) {
      this._tip.ax = r, this._tip.ay = n, this._placeTip(o, r, n);
      return;
    }
    this._tip = { node: t, ax: r, ay: n };
  }
  /**
   * Put the bubble on the side of the pointer with room for it: right and below
   * by default, above and to the left when it would leave the drawing.
   */
  _placeTip(t, e, i) {
    const s = this.renderRoot.querySelector(".canvas");
    if (!s)
      return;
    const r = s.clientWidth || s.getBoundingClientRect().width, n = s.clientHeight || s.getBoundingClientRect().height, o = t.offsetWidth, a = t.offsetHeight, l = 16;
    let u = e + l;
    u + o > r - 4 && (u = e - l - o), u = Math.max(4, Math.min(u, r - o - 4));
    let f = i + l;
    f + a > n - 4 && (f = i - l - a), f = Math.max(4, Math.min(f, n - a - 4)), t.style.left = `${u}px`, t.style.top = `${f}px`, t.style.visibility = "visible";
  }
  updated() {
    const t = this._tip;
    if (!t)
      return;
    const e = this.renderRoot.querySelector(".tip");
    e && this._placeTip(e, t.ax, t.ay);
  }
  _hideTip() {
    this._tip = void 0;
  }
  render() {
    if (this._error && !this._payload)
      return y`<ha-card><div class="error">${this._error}</div></ha-card>`;
    if (!this._payload || !this.config)
      return y`<ha-card><div class="loading">Loading Multi2Zone…</div></ha-card>`;
    const t = this._payload, e = Xi(t, this.config, this._lookup), i = t.boiler;
    return y`
      <ha-card>
        <div class="header">
          <div>
            <div class="title">${this.config.title ?? t.name}</div>
            <div class="subtitle">
              ${t.rooms.length} rooms · ${t.circuits.length} managed
              circuits · ${t.external_circuits.length} external
            </div>
          </div>
          <div class="chips">
            <span class="chip ${this._tone(t.system_state)}">
              ${t.system_state ?? "unknown"}
            </span>
            ${i ? y`<span class="chip ${this._tone(i.state)}">
                  boiler ${i.state}
                </span>` : p}
            ${t.parity_reasons.length ? y`<span class="chip warn"
                  >parity: ${t.parity_reasons.join(", ")}</span
                >` : p}
          </div>
        </div>
        <div class="canvas" @pointerleave=${() => this._hideTip()}>
          <div class="scroller">
            <svg
              viewBox="0 0 ${e.width} ${e.height}"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label="Multi2Zone heating schematic"
            >
              ${this._renderSvg(e)}
            </svg>
          </div>
          ${this._tip ? this._renderTip(this._tip) : p}
        </div>
      </ha-card>
    `;
  }
  _tone(t) {
    switch (t) {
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
  _renderSvg(t) {
    return m`
      ${t.pipes.map(
      (e) => m`
          <polyline
            points=${e.points.map(([i, s]) => `${i},${s}`).join(" ")}
            fill="none"
            stroke=${e.color ?? Qe}
            stroke-width=${e.width ?? 2}
            stroke-linecap="round"
            stroke-linejoin="round"
            opacity=${e.color ? 0.9 : e.live ? 0.45 : 0.8}
          />
        `
    )}
      ${t.flows.map(
      (e) => m`
          <polyline
            class="flow"
            points=${e.points.map(([i, s]) => `${i},${s}`).join(" ")}
            fill="none"
            stroke=${e.color}
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
            style=${`animation-duration:${e.duration}s`}
          />
        `
    )}
      ${t.labels.map(
      (e) => m`
          <text
            x=${e.x}
            y=${e.y}
            font-size=${e.size ?? 11}
            text-anchor=${e.anchor ?? "middle"}
            font-weight=${e.bold ? "600" : "normal"}
            class=${e.live ? "" : "muted"}
          >
            ${e.text.toUpperCase()}
          </text>
        `
    )}
      ${t.nodes.map((e) => this._renderNode(e))}
      ${this._renderLegend(t)}
    `;
  }
  _renderLegend(t) {
    const e = t.legendY, i = (o, a) => [18, 26, 34, 42, 50].map((l, u) => ({
      x: o + u * 9,
      color: a(l)
    })), s = i(112, Dt), r = i(210, Lt), n = (o) => o.map(
      (a) => m`
          <line
            x1=${a.x}
            y1=${e}
            x2=${a.x + 6}
            y2=${e}
            stroke=${a.color}
            stroke-width="3"
            stroke-linecap="round"
          />
        `
    );
    return m`
      <line x1="26" y1=${e} x2="58" y2=${e} stroke=${Qe} stroke-width="3" />
      <text x="64" y=${e + 4} font-size="9" class="muted">idle</text>
      ${n(s)}
      <text x="112" y=${e - 6} font-size="9" class="muted">forward</text>
      ${n(r)}
      <text x="210" y=${e - 6} font-size="9" class="muted">return</text>
      <rect
        x="300"
        y=${e - 6}
        width="26"
        height="12"
        rx="3"
        fill="none"
        stroke=${Nt}
        stroke-dasharray="3 2"
      />
      <text x="332" y=${e + 4} font-size="9" class="muted">external</text>
      <text x="396" y=${e + 4} font-size="9" class="muted">
        R = heat request · D = demand · H = heating
      </text>
    `;
  }
  _renderNode(t) {
    const e = t.groups.length > 0, i = t.kind === "emitter" && t.fill ? t.fill : t.tone === "on" || t.tone === "warn" || t.tone === "bad" ? ue[t.tone] : "var(--divider-color)";
    return m`
      <g
        class="node"
        data-detail=${e ? "1" : "0"}
        @pointerenter=${(s) => this._showTip(t, s)}
        @pointermove=${(s) => this._showTip(t, s)}
        @pointerleave=${() => this._hideTip()}
        @click=${() => this._moreInfo(t.entityId)}
      >
        ${t.shape === "circle" ? m`
                ${t.kind === "pump" && t.on ? this._renderPumpRing(t) : p}
                <circle
                  cx=${t.x}
                  cy=${t.y}
                  r="14"
                  class="box"
                  stroke=${i}
                />
                ${t.kind === "mixer" && t.opening !== void 0 ? this._renderMixerArc(t) : p}
                <circle
                  class="halo"
                  cx=${t.x}
                  cy=${t.y}
                  r="18"
                />
              ` : m`
                <rect
                  x=${t.x}
                  y=${t.y}
                  width=${t.w}
                  height=${t.h}
                  rx="8"
                  class="box"
                  stroke=${i}
                />
                ${t.fill ? m`
                      <rect
                        x=${t.x}
                        y=${t.y}
                        width=${t.w}
                        height=${t.h}
                        rx="8"
                        fill=${t.fill}
                        fill-opacity="0.26"
                      />
                    ` : p}
                <rect
                  class="halo"
                  x=${t.x - 2}
                  y=${t.y - 2}
                  width=${t.w + 4}
                  height=${t.h + 4}
                  rx="10"
                />
              `}
        ${this._renderGlyph(t)}
        ${this._renderLabels(t)}
      </g>
    `;
  }
  /** A running pump runs a ring of dashes around itself, in the water colour. */
  _renderPumpRing(t) {
    return m`
      <g class="pump-ring" style="transform-origin:${t.x}px ${t.y}px">
        <circle
          cx=${t.x}
          cy=${t.y}
          r="18"
          fill="none"
          stroke=${t.fill ?? pe}
          stroke-width="2.6"
          stroke-linecap="round"
          stroke-dasharray="10 18"
        />
      </g>
    `;
  }
  /** The border of the mixer draws how far it is open, from the top going clockwise. */
  _renderMixerArc(t) {
    const e = t.opening ?? 0, i = 2 * Math.PI * 14;
    return m`
      <circle
        cx=${t.x}
        cy=${t.y}
        r="14"
        fill="none"
        stroke=${t.fill ?? Nt}
        stroke-width="3"
        stroke-linecap="butt"
        stroke-dasharray=${`${(e * i).toFixed(1)} ${i.toFixed(1)}`}
        transform=${`rotate(-90 ${t.x} ${t.y})`}
      />
    `;
  }
  _renderGlyph(t) {
    if (t.kind === "pump")
      return m`
        <polygon
          points="${t.x - 4},${t.y - 6} ${t.x + 6},${t.y} ${t.x - 4},${t.y + 6}"
          fill=${t.on ? t.fill ?? pe : Nt}
          opacity=${t.on ? 1 : 0.5}
        />
      `;
    if (t.kind === "mixer")
      return m`
        <text
          x=${t.x}
          y=${t.y + 4}
          font-size="11"
          font-weight="600"
          text-anchor="middle"
        >
          M
        </text>
      `;
    if (t.kind === "emitter") {
      const e = t.x + 8, i = t.y + 8, s = t.h - 16, r = t.on && t.fill ? t.fill : Nt;
      return (t.title ?? "").toLowerCase() === "floor" ? m`
          <path
            d=${this._spiral(t.x + 14, t.y + t.h / 2)}
            fill="none"
            stroke=${r}
            stroke-width="1.5"
            stroke-linecap="round"
          />
        ` : m`
        ${[0, 5, 10].map(
        (n) => m`
            <line
              x1=${e + n}
              y1=${i}
              x2=${e + n}
              y2=${i + s}
              stroke=${r}
              stroke-width="1.4"
            />
          `
      )}
      `;
    }
    return t.kind === "boiler" && t.on ? m`
        <circle cx=${t.x + t.w - 14} cy=${t.y + 14} r="4" fill=${pe} />
      ` : p;
  }
  /** An Archimedean spiral: the snail's house drawn for a floor heating loop. */
  _spiral(t, e) {
    const i = [], s = 4.6 * Math.PI;
    for (let r = 0; r <= s; r += 0.16) {
      const n = t + 0.66 * r * Math.cos(r), o = e + 0.98 * r * Math.sin(r);
      i.push(`${n.toFixed(1)},${o.toFixed(1)}`);
    }
    return `M ${i.join(" L ")}`;
  }
  _renderLabels(t) {
    switch (t.kind) {
      case "boiler":
      case "outdoor":
        return m`
          <text
            x=${t.x + t.w / 2}
            y=${t.y + 16}
            font-size="9"
            text-anchor="middle"
            class="muted"
          >
            ${(t.title ?? "").toUpperCase()}
          </text>
          <text
            x=${t.x + t.w / 2}
            y=${t.y + 40}
            font-size="18"
            font-weight="600"
            text-anchor="middle"
          >
            ${t.value ?? ""}
          </text>
          ${t.sub ? m`
                  <text
                    x=${t.x + t.w / 2}
                    y=${t.y + 55}
                    font-size="9"
                    text-anchor="middle"
                    class="muted"
                  >
                    ${t.sub}
                  </text>
                ` : p}
        `;
      case "pump":
        return m`
          <text x=${t.x + 22} y=${t.y - 2} font-size="9" class="muted">
            pump
          </text>
          <text x=${t.x + 22} y=${t.y + 10} font-size="9">
            ${t.value ?? (t.on ? "on" : "off")}
          </text>
          ${t.sub ? m`
                  <text x=${t.x + 22} y=${t.y + 21} font-size="8" class="muted">
                    ${t.sub}
                  </text>
                ` : p}
        `;
      case "mixer":
        return m`
          <text x=${t.x + 20} y=${t.y - 3} font-size="9">
            ${t.value ?? ""}
          </text>
          <text x=${t.x + 20} y=${t.y + 8} font-size="9" class="muted">
            ${t.sub ?? ""}
          </text>
        `;
      case "emitter":
        return m`
          <text x=${t.x + 28} y=${t.y + 16} font-size="8" class="muted">
            ${(t.title ?? "").toUpperCase()}
          </text>
          <text x=${t.x + 28} y=${t.y + 32} font-size="11" font-weight="600">
            ${t.value ?? "—"}
          </text>
          ${t.sub ? m`
                  <text x=${t.x + 28} y=${t.y + 43} font-size="8" class="muted">
                    ${t.sub}
                  </text>
                ` : p}
        `;
      default:
        return m`
          <text x=${t.x + 8} y=${t.y + 16} font-size="9" class="muted">
            ${(t.title ?? "").toUpperCase()}
          </text>
          <text
            x=${t.x + t.w / 2}
            y=${t.y + 40}
            font-size="17"
            font-weight="600"
            text-anchor="middle"
          >
            ${t.value ?? "—"}
          </text>
          ${t.sub ? m`
                  <text
                    x=${t.x + 8}
                    y=${t.y + 57}
                    font-size="9"
                    class="muted"
                    text-anchor="start"
                  >
                    ${t.sub}
                  </text>
                ` : p}
          ${(t.badges ?? []).map(
          (e, i) => m`
                <rect
                  x=${t.x + t.w - 30 + i * 10}
                  y=${t.y + t.h - 20}
                  width="8"
                  height="10"
                  rx="2"
                  fill=${e.on ? ue.on : "transparent"}
                  stroke=${e.on ? ue.on : "var(--divider-color)"}
                  stroke-width="1"
                />
                <text
                  x=${t.x + t.w - 26 + i * 10}
                  y=${t.y + t.h - 12}
                  font-size="7"
                  text-anchor="middle"
                  fill=${e.on ? "var(--text-primary-color, #fff)" : "var(--secondary-text-color)"}
                >
                  ${e.letter}
                </text>
              `
        )}
        `;
    }
  }
  _renderTip(t) {
    return y`
      <div class="tip">
        <div class="tip-title">
          ${t.node.title ?? t.node.kind}${t.node.value ? ` · ${t.node.value}` : ""}
        </div>
        ${t.node.groups.map(
      (e) => y`
            <div class="tip-group">${e.title}</div>
            ${e.facts.map(
        (i) => y`
                <div class="tip-row">
                  <span>${i.label}</span><span>${i.value}</span>
                </div>
                ${i.note && i.note !== i.label ? y`<div class="tip-note">${i.note}</div>` : p}
              `
      )}
          `
    )}
      </div>
    `;
  }
  _moreInfo(t) {
    t && this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        detail: { entityId: t },
        bubbles: !0,
        composed: !0
      })
    );
  }
};
X.styles = Wt`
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
    .loading,
    .error {
      padding: 16px;
      color: var(--secondary-text-color);
    }
    .error {
      color: var(--error-color, #e53935);
    }
  `;
W([
  K({ attribute: !1 })
], X.prototype, "config", 2);
W([
  St()
], X.prototype, "_payload", 2);
W([
  St()
], X.prototype, "_error", 2);
W([
  St()
], X.prototype, "_tip", 2);
X = W([
  qt(At)
], X);
let Et = class extends F {
  render() {
    var t, e;
    return y`
      <div class="form">
        <label for="title">Card title (optional)</label>
        <input
          id="title"
          .value=${((t = this.config) == null ? void 0 : t.title) ?? ""}
          @change=${(i) => this._update("title", i)}
        />
        <label for="entry_id">System entry id (optional)</label>
        <input
          id="entry_id"
          .value=${((e = this.config) == null ? void 0 : e.entry_id) ?? ""}
          @change=${(i) => this._update("entry_id", i)}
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
  _update(t, e) {
    const i = e.target.value.trim(), s = {
      ...this.config ?? { type: `custom:${At}` }
    };
    i ? s[t] = i : delete s[t], this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: s },
        bubbles: !0,
        composed: !0
      })
    );
  }
};
Et.styles = Wt`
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
W([
  K({ attribute: !1 })
], Et.prototype, "hass", 2);
W([
  K({ attribute: !1 })
], Et.prototype, "config", 2);
Et = W([
  qt(ci)
], Et);
function es() {
  window.customCards = window.customCards || [], !window.customCards.some((t) => t.type === At) && window.customCards.push({
    type: At,
    name: "Multi2Zone Heating Diagram",
    description: "Hydraulic schematic of the heating system with live temperatures and hover detail.",
    preview: !1,
    documentationURL: "https://github.com/gume/multi2zone-heating-card"
  });
}
es();
var is = Object.defineProperty, ss = Object.getOwnPropertyDescriptor, J = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? ss(e, i) : e, n = t.length - 1, o; n >= 0; n--)
    (o = t[n]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && is(e, i, r), r;
};
const rs = "multi2zone_heating_updated", ns = "multi2zone_heating/system", Zt = "multi2zone-heating-card", hi = "multi2zone-heating-card-editor";
let lt = class extends F {
  constructor() {
    super(...arguments), this._loading = !1, this._pending = !1;
  }
  set hass(t) {
    this._hass = t, this._unsub || this._subscribe(), this.requestUpdate();
  }
  get hass() {
    return this._hass;
  }
  setConfig(t) {
    if (!t)
      throw new Error("Multi2Zone card configuration is required");
    this.config = t, this._hass && !this._unsub && this._subscribe();
  }
  getCardSize() {
    return 8;
  }
  static getConfigElement() {
    return document.createElement(hi);
  }
  static getStubConfig() {
    return { type: `custom:${Zt}` };
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._unsub && (this._unsub(), this._unsub = void 0);
  }
  connectedCallback() {
    super.connectedCallback(), this._hass && !this._unsub && this._subscribe();
  }
  async _subscribe() {
    var e;
    if (!this._hass || this._unsub)
      return;
    const t = (e = this.config) == null ? void 0 : e.entry_id;
    try {
      this._unsub = await this._hass.connection.subscribeEvents(
        (i) => {
          var s;
          (!t || ((s = i.data) == null ? void 0 : s.entry_id) === t) && this._load();
        },
        rs
      );
    } catch (i) {
      this._error = this._message(i);
    }
    await this._load();
  }
  async _load() {
    var t;
    if (this._hass) {
      if (this._loading) {
        this._pending = !0;
        return;
      }
      this._loading = !0;
      try {
        const e = await this._hass.callWS({
          type: ns,
          entry_id: (t = this.config) == null ? void 0 : t.entry_id
        });
        this._payload = e, this._error = void 0;
      } catch (e) {
        this._error = this._message(e);
      } finally {
        this._loading = !1, this._pending && (this._pending = !1, this._load());
      }
    }
  }
  _message(t) {
    return t instanceof Error ? t.message : String(t);
  }
  _tone(t) {
    switch (t) {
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
  _chip(t, e = "idle") {
    return y`<span class="chip ${e}">${t}</span>`;
  }
  _onOff(t) {
    return t ? "on" : "off";
  }
  async _toggle(t, e) {
    if (!t || !this._hass)
      return;
    const i = e.target.checked ?? !1, [s] = t.split(".");
    await this._hass.callService(s, i ? "turn_on" : "turn_off", {
      entity_id: t
    });
  }
  render() {
    var e;
    if (this._error && !this._payload)
      return y`<ha-card><div class="error">${this._error}</div></ha-card>`;
    if (!this._payload)
      return y`<ha-card><div class="loading">Loading Multi2Zone…</div></ha-card>`;
    const t = this._payload;
    return y`
      <ha-card>
        <div class="header">
          <div>
            <div class="title">${((e = this.config) == null ? void 0 : e.title) ?? t.name}</div>
            <div class="subtitle">
              ${t.rooms.length} rooms · ${t.circuits.length} managed
              circuits · ${t.external_circuits.length} external
            </div>
          </div>
          ${this._chip(t.system_state ?? "unknown", this._tone(t.system_state))}
        </div>

        ${this._renderBoiler(t)} ${this._renderCircuits(t)}
        ${this._renderRooms(t)} ${this._renderFooter(t)}
      </ha-card>
    `;
  }
  _renderBoiler(t) {
    const e = t.boiler;
    return e ? y`
      <section>
        <h3>Boiler</h3>
        <div class="row">
          ${this._chip(e.state, this._tone(e.state))}
          ${this._chip(`mode: ${e.mode}`, "idle")}
          ${this._chip(`demand: ${this._onOff(e.demand)}`, e.demand ? "active" : "idle")}
          ${this._chip(`active: ${this._onOff(e.active)}`, e.active ? "active" : "idle")}
          ${e.inhibited ? this._chip(`inhibited: ${e.inhibit_reason}`, "bad") : p}
          ${e.unexpected_on ? this._chip("unexpected on", "warn") : p}
          ${e.health_ok ? p : this._chip("unhealthy", "bad")}
        </div>
      </section>
    ` : p;
  }
  _renderCircuits(t) {
    return !t.circuits.length && !t.external_circuits.length ? p : y`
      <section>
        <h3>Circuits</h3>
        <div class="circuits">
          ${t.circuits.map((e) => this._renderCircuit(e))}
          ${t.external_circuits.map(
      (e) => this._renderExternalCircuit(e)
    )}
        </div>
      </section>
    `;
  }
  _renderCircuit(t) {
    return y`
      <div class="circuit">
        <div class="circuit-name">
          <span>${t.name}</span>
          ${this._chip(t.state ?? "unknown", this._tone(t.state))}
        </div>
        <div class="badges">
          ${this._chip(`demand ${this._onOff(t.demand)}`, t.demand ? "active" : "idle")}
          ${this._chip(`active ${this._onOff(t.active)}`, t.active ? "active" : "idle")}
          ${t.overrun ? this._chip("overrun", "warn") : p}
          ${t.external_overrun ? this._chip("external overrun", "warn") : p}
          ${t.healthy === !1 ? this._chip("unhealthy", "bad") : p}
          ${t.parity && t.parity !== "none" ? this._chip(t.parity, "warn") : p}
        </div>
      </div>
    `;
  }
  _renderExternalCircuit(t) {
    return y`
      <div class="circuit external">
        <div class="circuit-name">
          <span>${t.name}</span>
          ${this._chip(t.on ? "on" : "off", t.on ? "active" : "idle")}
        </div>
        <div class="badges">
          ${this._chip("external / read-only", "idle")}
          ${t.available === !1 ? this._chip("unavailable", "bad") : p}
        </div>
      </div>
    `;
  }
  _renderRooms(t) {
    return t.rooms.length ? y`
      <section>
        <h3>Rooms</h3>
        <div class="rooms">${t.rooms.map((e) => this._renderRoom(e))}</div>
      </section>
    ` : y`<section><h3>Rooms</h3><div class="empty">No rooms configured.</div></section>`;
  }
  _renderRoom(t) {
    return y`
      <div class="room ${t.state ?? ""}">
        <div class="room-head">
          <span class="room-name">${t.name}</span>
          ${this._chip(t.state ?? "unknown", this._tone(t.state))}
        </div>
        <div class="badges">
          ${this._chip(`demand ${this._onOff(t.demand)}`, t.demand ? "active" : "idle")}
          ${this._chip(`heat ${this._onOff(t.heating)}`, t.heating ? "active" : "idle")}
          ${t.gates.length > 1 ? p : this._chip(
      `gate ${t.gate_open ? "open" : "closed"}`,
      t.gate_open ? "warn" : "idle"
    )}
          ${t.inhibit ? this._chip(`inhibit: ${t.inhibit_reason}`, "bad") : p}
          ${t.parity ? this._chip(`parity: ${t.parity_reason}`, "warn") : p}
          ${t.gate_fault ? this._chip("gate fault", "warn") : p}
        </div>
        ${this._renderGates(t)}
        <div class="controls">
          <label>
            Heating
            <ha-switch
              .checked=${t.enabled}
              @change=${(e) => this._toggle(t.entities.heating, e)}
            ></ha-switch>
          </label>
          <label>
            Inhibit
            <ha-switch
              .checked=${t.inhibit ?? !1}
              @change=${(e) => this._toggle(t.entities.inhibition, e)}
            ></ha-switch>
          </label>
        </div>
      </div>
    `;
  }
  _renderGates(t) {
    return t.gates.length ? y`
      <div class="gates">
        ${t.gates.map(
      (e) => this._chip(
        `${e.name}: ${e.on ? "open" : "closed"}`,
        e.on ? "warn" : "idle"
      )
    )}
      </div>
    ` : p;
  }
  _renderFooter(t) {
    return y`
      <div class="footer">
        <label>
          Keep-alive
          <ha-switch
            .checked=${t.keep_alive.enabled}
            @change=${(e) => this._toggle(t.entities.keep_alive, e)}
          ></ha-switch>
        </label>
        <span>every ${t.keep_alive.interval}s · ${t.keep_alive.targets}</span>
        ${t.parity_reasons.length ? this._chip(`parity: ${t.parity_reasons.join(", ")}`, "warn") : this._chip("no parity", "idle")}
      </div>
    `;
  }
};
lt.styles = Wt`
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
      justify-content: space-between;
      align-items: center;
      gap: 8px;
    }
    .room-name {
      font-weight: 600;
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
J([
  K({ attribute: !1 })
], lt.prototype, "config", 2);
J([
  St()
], lt.prototype, "_payload", 2);
J([
  St()
], lt.prototype, "_error", 2);
lt = J([
  qt(Zt)
], lt);
let kt = class extends F {
  render() {
    var t, e;
    return y`
      <div class="form">
        <label for="title">Card title (optional)</label>
        <input
          id="title"
          .value=${((t = this.config) == null ? void 0 : t.title) ?? ""}
          @change=${(i) => this._update("title", i)}
        />
        <p>Leave empty to use the system name.</p>

        <label for="entry_id">System entry id (optional)</label>
        <select
          id="entry_id"
          @change=${(i) => this._update("entry_id", i)}
        >
          <option value="" ?selected=${!((e = this.config) != null && e.entry_id)}>
            First configured system
          </option>
          ${this._systems().map(
      (i) => {
        var s;
        return y`
              <option
                value=${i.entry_id}
                ?selected=${((s = this.config) == null ? void 0 : s.entry_id) === i.entry_id}
              >
                ${i.name}
              </option>
            `;
      }
    )}
        </select>
        <p>Choose a system when more than one is configured.</p>
      </div>
    `;
  }
  _systems() {
    return [];
  }
  _update(t, e) {
    const i = e.target.value.trim(), s = { ...this.config ?? { type: `custom:${Zt}` } };
    i ? s[t] = i : delete s[t], this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: s },
        bubbles: !0,
        composed: !0
      })
    );
  }
};
kt.styles = Wt`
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
J([
  K({ attribute: !1 })
], kt.prototype, "hass", 2);
J([
  K({ attribute: !1 })
], kt.prototype, "config", 2);
kt = J([
  qt(hi)
], kt);
window.customCards = window.customCards || [];
window.customCards.push({
  type: Zt,
  name: "Multi2Zone Heating",
  description: "Topology, demand, inhibition and parity for a Multi2Zone heating system.",
  preview: !1,
  documentationURL: "https://github.com/gume/multi2zone-heating-card"
});
console.info(
  "%c MULTI2ZONE-HEATING-CARD %c 0.2.2 ",
  "color: white; background: #2e7d32; font-weight: 700;",
  "color: #2e7d32; background: white; font-weight: 700;"
);
export {
  lt as Multi2ZoneHeatingCard,
  kt as Multi2ZoneHeatingCardEditor
};
//# sourceMappingURL=multi2zone-heating-card.js.map
