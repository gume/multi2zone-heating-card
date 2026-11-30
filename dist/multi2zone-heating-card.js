/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const z = globalThis, F = z.ShadowRoot && (z.ShadyCSS === void 0 || z.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, G = Symbol(), J = /* @__PURE__ */ new WeakMap();
let ce = class {
  constructor(e, t, s) {
    if (this._$cssResult$ = !0, s !== G) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (F && e === void 0) {
      const s = t !== void 0 && t.length === 1;
      s && (e = J.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && J.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const me = (i) => new ce(typeof i == "string" ? i : i + "", void 0, G), le = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((s, r, o) => s + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + i[o + 1], i[0]);
  return new ce(t, i, G);
}, ve = (i, e) => {
  if (F) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const s = document.createElement("style"), r = z.litNonce;
    r !== void 0 && s.setAttribute("nonce", r), s.textContent = t.cssText, i.appendChild(s);
  }
}, Q = F ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const s of e.cssRules) t += s.cssText;
  return me(t);
})(i) : i;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: ye, defineProperty: be, getOwnPropertyDescriptor: Ae, getOwnPropertyNames: xe, getOwnPropertySymbols: we, getPrototypeOf: Ee } = Object, g = globalThis, X = g.trustedTypes, Se = X ? X.emptyScript : "", q = g.reactiveElementPolyfillSupport, O = (i, e) => i, D = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? Se : null;
      break;
    case Object:
    case Array:
      i = i == null ? i : JSON.stringify(i);
  }
  return i;
}, fromAttribute(i, e) {
  let t = i;
  switch (e) {
    case Boolean:
      t = i !== null;
      break;
    case Number:
      t = i === null ? null : Number(i);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(i);
      } catch {
        t = null;
      }
  }
  return t;
} }, K = (i, e) => !ye(i, e), ee = { attribute: !0, type: String, converter: D, reflect: !1, useDefault: !1, hasChanged: K };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), g.litPropertyMetadata ?? (g.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let x = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = ee) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const s = Symbol(), r = this.getPropertyDescriptor(e, s, t);
      r !== void 0 && be(this.prototype, e, r);
    }
  }
  static getPropertyDescriptor(e, t, s) {
    const { get: r, set: o } = Ae(this.prototype, e) ?? { get() {
      return this[t];
    }, set(n) {
      this[t] = n;
    } };
    return { get: r, set(n) {
      const h = r == null ? void 0 : r.call(this);
      o == null || o.call(this, n), this.requestUpdate(e, h, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? ee;
  }
  static _$Ei() {
    if (this.hasOwnProperty(O("elementProperties"))) return;
    const e = Ee(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(O("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(O("properties"))) {
      const t = this.properties, s = [...xe(t), ...we(t)];
      for (const r of s) this.createProperty(r, t[r]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [s, r] of t) this.elementProperties.set(s, r);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, s] of this.elementProperties) {
      const r = this._$Eu(t, s);
      r !== void 0 && this._$Eh.set(r, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const s = new Set(e.flat(1 / 0).reverse());
      for (const r of s) t.unshift(Q(r));
    } else e !== void 0 && t.push(Q(e));
    return t;
  }
  static _$Eu(e, t) {
    const s = t.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var e;
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (e = this.constructor.l) == null || e.forEach((t) => t(this));
  }
  addController(e) {
    var t;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(e), this.renderRoot !== void 0 && this.isConnected && ((t = e.hostConnected) == null || t.call(e));
  }
  removeController(e) {
    var t;
    (t = this._$EO) == null || t.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
    for (const s of t.keys()) this.hasOwnProperty(s) && (e.set(s, this[s]), delete this[s]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return ve(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    var e;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (e = this._$EO) == null || e.forEach((t) => {
      var s;
      return (s = t.hostConnected) == null ? void 0 : s.call(t);
    });
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    var e;
    (e = this._$EO) == null || e.forEach((t) => {
      var s;
      return (s = t.hostDisconnected) == null ? void 0 : s.call(t);
    });
  }
  attributeChangedCallback(e, t, s) {
    this._$AK(e, s);
  }
  _$ET(e, t) {
    var o;
    const s = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, s);
    if (r !== void 0 && s.reflect === !0) {
      const n = (((o = s.converter) == null ? void 0 : o.toAttribute) !== void 0 ? s.converter : D).toAttribute(t, s.type);
      this._$Em = e, n == null ? this.removeAttribute(r) : this.setAttribute(r, n), this._$Em = null;
    }
  }
  _$AK(e, t) {
    var o, n;
    const s = this.constructor, r = s._$Eh.get(e);
    if (r !== void 0 && this._$Em !== r) {
      const h = s.getPropertyOptions(r), a = typeof h.converter == "function" ? { fromAttribute: h.converter } : ((o = h.converter) == null ? void 0 : o.fromAttribute) !== void 0 ? h.converter : D;
      this._$Em = r;
      const d = a.fromAttribute(t, h.type);
      this[r] = d ?? ((n = this._$Ej) == null ? void 0 : n.get(r)) ?? d, this._$Em = null;
    }
  }
  requestUpdate(e, t, s, r = !1, o) {
    var n;
    if (e !== void 0) {
      const h = this.constructor;
      if (r === !1 && (o = this[e]), s ?? (s = h.getPropertyOptions(e)), !((s.hasChanged ?? K)(o, t) || s.useDefault && s.reflect && o === ((n = this._$Ej) == null ? void 0 : n.get(e)) && !this.hasAttribute(h._$Eu(e, s)))) return;
      this.C(e, t, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: s, reflect: r, wrapped: o }, n) {
    s && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, n ?? t ?? this[e]), o !== !0 || n !== void 0) || (this._$AL.has(e) || (this.hasUpdated || s || (t = void 0), this._$AL.set(e, t)), r === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (t) {
      Promise.reject(t);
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
        for (const [o, n] of this._$Ep) this[o] = n;
        this._$Ep = void 0;
      }
      const r = this.constructor.elementProperties;
      if (r.size > 0) for (const [o, n] of r) {
        const { wrapped: h } = n, a = this[o];
        h !== !0 || this._$AL.has(o) || a === void 0 || this.C(o, void 0, n, a);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), (s = this._$EO) == null || s.forEach((r) => {
        var o;
        return (o = r.hostUpdate) == null ? void 0 : o.call(r);
      }), this.update(t)) : this._$EM();
    } catch (r) {
      throw e = !1, this._$EM(), r;
    }
    e && this._$AE(t);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    var t;
    (t = this._$EO) == null || t.forEach((s) => {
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
    this._$Eq && (this._$Eq = this._$Eq.forEach((t) => this._$ET(t, this[t]))), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
x.elementStyles = [], x.shadowRootOptions = { mode: "open" }, x[O("elementProperties")] = /* @__PURE__ */ new Map(), x[O("finalized")] = /* @__PURE__ */ new Map(), q == null || q({ ReactiveElement: x }), (g.reactiveElementVersions ?? (g.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const U = globalThis, te = (i) => i, j = U.trustedTypes, ie = j ? j.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, de = "$lit$", $ = `lit$${Math.random().toFixed(9).slice(2)}$`, pe = "?" + $, Ce = `<${pe}>`, b = document, k = () => b.createComment(""), M = (i) => i === null || typeof i != "object" && typeof i != "function", Y = Array.isArray, Pe = (i) => Y(i) || typeof (i == null ? void 0 : i[Symbol.iterator]) == "function", W = `[ 	
\f\r]`, P = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, se = /-->/g, re = />/g, m = RegExp(`>|${W}(?:([^\\s"'>=/]+)(${W}*=${W}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ne = /'/g, oe = /"/g, ue = /^(?:script|style|textarea|title)$/i, Oe = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), u = Oe(1), E = Symbol.for("lit-noChange"), c = Symbol.for("lit-nothing"), ae = /* @__PURE__ */ new WeakMap(), v = b.createTreeWalker(b, 129);
function _e(i, e) {
  if (!Y(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ie !== void 0 ? ie.createHTML(e) : e;
}
const Ue = (i, e) => {
  const t = i.length - 1, s = [];
  let r, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", n = P;
  for (let h = 0; h < t; h++) {
    const a = i[h];
    let d, p, l = -1, _ = 0;
    for (; _ < a.length && (n.lastIndex = _, p = n.exec(a), p !== null); ) _ = n.lastIndex, n === P ? p[1] === "!--" ? n = se : p[1] !== void 0 ? n = re : p[2] !== void 0 ? (ue.test(p[2]) && (r = RegExp("</" + p[2], "g")), n = m) : p[3] !== void 0 && (n = m) : n === m ? p[0] === ">" ? (n = r ?? P, l = -1) : p[1] === void 0 ? l = -2 : (l = n.lastIndex - p[2].length, d = p[1], n = p[3] === void 0 ? m : p[3] === '"' ? oe : ne) : n === oe || n === ne ? n = m : n === se || n === re ? n = P : (n = m, r = void 0);
    const f = n === m && i[h + 1].startsWith("/>") ? " " : "";
    o += n === P ? a + Ce : l >= 0 ? (s.push(d), a.slice(0, l) + de + a.slice(l) + $ + f) : a + $ + (l === -2 ? h : f);
  }
  return [_e(i, o + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class T {
  constructor({ strings: e, _$litType$: t }, s) {
    let r;
    this.parts = [];
    let o = 0, n = 0;
    const h = e.length - 1, a = this.parts, [d, p] = Ue(e, t);
    if (this.el = T.createElement(d, s), v.currentNode = this.el.content, t === 2 || t === 3) {
      const l = this.el.content.firstChild;
      l.replaceWith(...l.childNodes);
    }
    for (; (r = v.nextNode()) !== null && a.length < h; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const l of r.getAttributeNames()) if (l.endsWith(de)) {
          const _ = p[n++], f = r.getAttribute(l).split($), N = /([.?@])?(.*)/.exec(_);
          a.push({ type: 1, index: o, name: N[2], strings: f, ctor: N[1] === "." ? Me : N[1] === "?" ? Te : N[1] === "@" ? He : L }), r.removeAttribute(l);
        } else l.startsWith($) && (a.push({ type: 6, index: o }), r.removeAttribute(l));
        if (ue.test(r.tagName)) {
          const l = r.textContent.split($), _ = l.length - 1;
          if (_ > 0) {
            r.textContent = j ? j.emptyScript : "";
            for (let f = 0; f < _; f++) r.append(l[f], k()), v.nextNode(), a.push({ type: 2, index: ++o });
            r.append(l[_], k());
          }
        }
      } else if (r.nodeType === 8) if (r.data === pe) a.push({ type: 2, index: o });
      else {
        let l = -1;
        for (; (l = r.data.indexOf($, l + 1)) !== -1; ) a.push({ type: 7, index: o }), l += $.length - 1;
      }
      o++;
    }
  }
  static createElement(e, t) {
    const s = b.createElement("template");
    return s.innerHTML = e, s;
  }
}
function S(i, e, t = i, s) {
  var n, h;
  if (e === E) return e;
  let r = s !== void 0 ? (n = t._$Co) == null ? void 0 : n[s] : t._$Cl;
  const o = M(e) ? void 0 : e._$litDirective$;
  return (r == null ? void 0 : r.constructor) !== o && ((h = r == null ? void 0 : r._$AO) == null || h.call(r, !1), o === void 0 ? r = void 0 : (r = new o(i), r._$AT(i, t, s)), s !== void 0 ? (t._$Co ?? (t._$Co = []))[s] = r : t._$Cl = r), r !== void 0 && (e = S(i, r._$AS(i, e.values), r, s)), e;
}
class ke {
  constructor(e, t) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: t }, parts: s } = this._$AD, r = ((e == null ? void 0 : e.creationScope) ?? b).importNode(t, !0);
    v.currentNode = r;
    let o = v.nextNode(), n = 0, h = 0, a = s[0];
    for (; a !== void 0; ) {
      if (n === a.index) {
        let d;
        a.type === 2 ? d = new R(o, o.nextSibling, this, e) : a.type === 1 ? d = new a.ctor(o, a.name, a.strings, this, e) : a.type === 6 && (d = new Re(o, this, e)), this._$AV.push(d), a = s[++h];
      }
      n !== (a == null ? void 0 : a.index) && (o = v.nextNode(), n++);
    }
    return v.currentNode = b, r;
  }
  p(e) {
    let t = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, t), t += s.strings.length - 2) : s._$AI(e[t])), t++;
  }
}
class R {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, t, s, r) {
    this.type = 2, this._$AH = c, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = s, this.options = r, this._$Cv = (r == null ? void 0 : r.isConnected) ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const t = this._$AM;
    return t !== void 0 && (e == null ? void 0 : e.nodeType) === 11 && (e = t.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, t = this) {
    e = S(this, e, t), M(e) ? e === c || e == null || e === "" ? (this._$AH !== c && this._$AR(), this._$AH = c) : e !== this._$AH && e !== E && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Pe(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== c && M(this._$AH) ? this._$AA.nextSibling.data = e : this.T(b.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var o;
    const { values: t, _$litType$: s } = e, r = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = T.createElement(_e(s.h, s.h[0]), this.options)), s);
    if (((o = this._$AH) == null ? void 0 : o._$AD) === r) this._$AH.p(t);
    else {
      const n = new ke(r, this), h = n.u(this.options);
      n.p(t), this.T(h), this._$AH = n;
    }
  }
  _$AC(e) {
    let t = ae.get(e.strings);
    return t === void 0 && ae.set(e.strings, t = new T(e)), t;
  }
  k(e) {
    Y(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let s, r = 0;
    for (const o of e) r === t.length ? t.push(s = new R(this.O(k()), this.O(k()), this, this.options)) : s = t[r], s._$AI(o), r++;
    r < t.length && (this._$AR(s && s._$AB.nextSibling, r), t.length = r);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, t); e !== this._$AB; ) {
      const r = te(e).nextSibling;
      te(e).remove(), e = r;
    }
  }
  setConnected(e) {
    var t;
    this._$AM === void 0 && (this._$Cv = e, (t = this._$AP) == null || t.call(this, e));
  }
}
class L {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, s, r, o) {
    this.type = 1, this._$AH = c, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = o, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = c;
  }
  _$AI(e, t = this, s, r) {
    const o = this.strings;
    let n = !1;
    if (o === void 0) e = S(this, e, t, 0), n = !M(e) || e !== this._$AH && e !== E, n && (this._$AH = e);
    else {
      const h = e;
      let a, d;
      for (e = o[0], a = 0; a < o.length - 1; a++) d = S(this, h[s + a], t, a), d === E && (d = this._$AH[a]), n || (n = !M(d) || d !== this._$AH[a]), d === c ? e = c : e !== c && (e += (d ?? "") + o[a + 1]), this._$AH[a] = d;
    }
    n && !r && this.j(e);
  }
  j(e) {
    e === c ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Me extends L {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === c ? void 0 : e;
  }
}
class Te extends L {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== c);
  }
}
class He extends L {
  constructor(e, t, s, r, o) {
    super(e, t, s, r, o), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = S(this, e, t, 0) ?? c) === E) return;
    const s = this._$AH, r = e === c && s !== c || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, o = e !== c && (s === c || r);
    r && this.element.removeEventListener(this.name, this, s), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var t;
    typeof this._$AH == "function" ? this._$AH.call(((t = this.options) == null ? void 0 : t.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Re {
  constructor(e, t, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    S(this, e);
  }
}
const Z = U.litHtmlPolyfillSupport;
Z == null || Z(T, R), (U.litHtmlVersions ?? (U.litHtmlVersions = [])).push("3.3.3");
const Ne = (i, e, t) => {
  const s = (t == null ? void 0 : t.renderBefore) ?? e;
  let r = s._$litPart$;
  if (r === void 0) {
    const o = (t == null ? void 0 : t.renderBefore) ?? null;
    s._$litPart$ = r = new R(e.insertBefore(k(), o), o, void 0, t ?? {});
  }
  return r._$AI(i), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const y = globalThis;
class w extends x {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var t;
    const e = super.createRenderRoot();
    return (t = this.renderOptions).renderBefore ?? (t.renderBefore = e.firstChild), e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Ne(t, this.renderRoot, this.renderOptions);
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
    return E;
  }
}
var he;
w._$litElement$ = !0, w.finalized = !0, (he = y.litElementHydrateSupport) == null || he.call(y, { LitElement: w });
const V = y.litElementPolyfillSupport;
V == null || V({ LitElement: w });
(y.litElementVersions ?? (y.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const fe = (i) => (e, t) => {
  t !== void 0 ? t.addInitializer(() => {
    customElements.define(i, e);
  }) : customElements.define(i, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ze = { attribute: !0, type: String, converter: D, reflect: !1, hasChanged: K }, De = (i = ze, e, t) => {
  const { kind: s, metadata: r } = t;
  let o = globalThis.litPropertyMetadata.get(r);
  if (o === void 0 && globalThis.litPropertyMetadata.set(r, o = /* @__PURE__ */ new Map()), s === "setter" && ((i = Object.create(i)).wrapped = !0), o.set(t.name, i), s === "accessor") {
    const { name: n } = t;
    return { set(h) {
      const a = e.get.call(this);
      e.set.call(this, h), this.requestUpdate(n, a, i, !0, h);
    }, init(h) {
      return h !== void 0 && this.C(n, void 0, i, h), h;
    } };
  }
  if (s === "setter") {
    const { name: n } = t;
    return function(h) {
      const a = this[n];
      e.call(this, h), this.requestUpdate(n, a, i, !0, h);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function I(i) {
  return (e, t) => typeof t == "object" ? De(i, e, t) : ((s, r, o) => {
    const n = r.hasOwnProperty(o);
    return r.constructor.createProperty(o, s), n ? Object.getOwnPropertyDescriptor(r, o) : void 0;
  })(i, e, t);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function $e(i) {
  return I({ ...i, state: !0, attribute: !1 });
}
var je = Object.defineProperty, Le = Object.getOwnPropertyDescriptor, A = (i, e, t, s) => {
  for (var r = s > 1 ? void 0 : s ? Le(e, t) : e, o = i.length - 1, n; o >= 0; o--)
    (n = i[o]) && (r = (s ? n(e, t, r) : n(r)) || r);
  return s && r && je(e, t, r), r;
};
const Ie = "multi2zone_heating_updated", Be = "multi2zone_heating/system", B = "multi2zone-heating-card", ge = "multi2zone-heating-card-editor";
let C = class extends w {
  constructor() {
    super(...arguments), this._loading = !1, this._pending = !1;
  }
  set hass(i) {
    this._hass = i, this._unsub || this._subscribe(), this.requestUpdate();
  }
  get hass() {
    return this._hass;
  }
  setConfig(i) {
    if (!i)
      throw new Error("Multi2Zone card configuration is required");
    this.config = i, this._hass && !this._unsub && this._subscribe();
  }
  getCardSize() {
    return 8;
  }
  static getConfigElement() {
    return document.createElement(ge);
  }
  static getStubConfig() {
    return { type: `custom:${B}` };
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
    const i = (e = this.config) == null ? void 0 : e.entry_id;
    try {
      this._unsub = await this._hass.connection.subscribeEvents(
        (t) => {
          var s;
          (!i || ((s = t.data) == null ? void 0 : s.entry_id) === i) && this._load();
        },
        Ie
      );
    } catch (t) {
      this._error = this._message(t);
    }
    await this._load();
  }
  async _load() {
    var i;
    if (this._hass) {
      if (this._loading) {
        this._pending = !0;
        return;
      }
      this._loading = !0;
      try {
        const e = await this._hass.callWS({
          type: Be,
          entry_id: (i = this.config) == null ? void 0 : i.entry_id
        });
        this._payload = e, this._error = void 0;
      } catch (e) {
        this._error = this._message(e);
      } finally {
        this._loading = !1, this._pending && (this._pending = !1, this._load());
      }
    }
  }
  _message(i) {
    return i instanceof Error ? i.message : String(i);
  }
  _tone(i) {
    switch (i) {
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
  _chip(i, e = "idle") {
    return u`<span class="chip ${e}">${i}</span>`;
  }
  _onOff(i) {
    return i ? "on" : "off";
  }
  async _toggle(i, e) {
    if (!i || !this._hass)
      return;
    const t = e.target.checked ?? !1, [s] = i.split(".");
    await this._hass.callService(s, t ? "turn_on" : "turn_off", {
      entity_id: i
    });
  }
  render() {
    var e;
    if (this._error && !this._payload)
      return u`<ha-card><div class="error">${this._error}</div></ha-card>`;
    if (!this._payload)
      return u`<ha-card><div class="loading">Loading Multi2Zone…</div></ha-card>`;
    const i = this._payload;
    return u`
      <ha-card>
        <div class="header">
          <div>
            <div class="title">${((e = this.config) == null ? void 0 : e.title) ?? i.name}</div>
            <div class="subtitle">
              ${i.rooms.length} rooms · ${i.circuits.length} managed
              circuits · ${i.external_circuits.length} external
            </div>
          </div>
          ${this._chip(i.system_state ?? "unknown", this._tone(i.system_state))}
        </div>

        ${this._renderBoiler(i)} ${this._renderCircuits(i)}
        ${this._renderRooms(i)} ${this._renderFooter(i)}
      </ha-card>
    `;
  }
  _renderBoiler(i) {
    const e = i.boiler;
    return e ? u`
      <section>
        <h3>Boiler</h3>
        <div class="row">
          ${this._chip(e.state, this._tone(e.state))}
          ${this._chip(`mode: ${e.mode}`, "idle")}
          ${this._chip(`demand: ${this._onOff(e.demand)}`, e.demand ? "active" : "idle")}
          ${this._chip(`active: ${this._onOff(e.active)}`, e.active ? "active" : "idle")}
          ${e.inhibited ? this._chip(`inhibited: ${e.inhibit_reason}`, "bad") : c}
          ${e.unexpected_on ? this._chip("unexpected on", "warn") : c}
          ${e.health_ok ? c : this._chip("unhealthy", "bad")}
        </div>
      </section>
    ` : c;
  }
  _renderCircuits(i) {
    return !i.circuits.length && !i.external_circuits.length ? c : u`
      <section>
        <h3>Circuits</h3>
        <div class="circuits">
          ${i.circuits.map((e) => this._renderCircuit(e))}
          ${i.external_circuits.map(
      (e) => this._renderExternalCircuit(e)
    )}
        </div>
      </section>
    `;
  }
  _renderCircuit(i) {
    return u`
      <div class="circuit">
        <div class="circuit-name">
          <span>${i.name}</span>
          ${this._chip(i.state ?? "unknown", this._tone(i.state))}
        </div>
        <div class="badges">
          ${this._chip(`demand ${this._onOff(i.demand)}`, i.demand ? "active" : "idle")}
          ${this._chip(`active ${this._onOff(i.active)}`, i.active ? "active" : "idle")}
          ${i.overrun ? this._chip("overrun", "warn") : c}
          ${i.external_overrun ? this._chip("external overrun", "warn") : c}
          ${i.healthy === !1 ? this._chip("unhealthy", "bad") : c}
          ${i.parity && i.parity !== "none" ? this._chip(i.parity, "warn") : c}
        </div>
      </div>
    `;
  }
  _renderExternalCircuit(i) {
    return u`
      <div class="circuit external">
        <div class="circuit-name">
          <span>${i.name}</span>
          ${this._chip(i.on ? "on" : "off", i.on ? "active" : "idle")}
        </div>
        <div class="badges">
          ${this._chip("external / read-only", "idle")}
          ${i.available === !1 ? this._chip("unavailable", "bad") : c}
        </div>
      </div>
    `;
  }
  _renderRooms(i) {
    return i.rooms.length ? u`
      <section>
        <h3>Rooms</h3>
        <div class="rooms">${i.rooms.map((e) => this._renderRoom(e))}</div>
      </section>
    ` : u`<section><h3>Rooms</h3><div class="empty">No rooms configured.</div></section>`;
  }
  _renderRoom(i) {
    return u`
      <div class="room ${i.state ?? ""}">
        <div class="room-head">
          <span class="room-name">${i.name}</span>
          ${this._chip(i.state ?? "unknown", this._tone(i.state))}
        </div>
        <div class="badges">
          ${this._chip(`demand ${this._onOff(i.demand)}`, i.demand ? "active" : "idle")}
          ${this._chip(`heat ${this._onOff(i.heating)}`, i.heating ? "active" : "idle")}
          ${i.gates.length > 1 ? c : this._chip(
      `gate ${i.gate_open ? "open" : "closed"}`,
      i.gate_open ? "warn" : "idle"
    )}
          ${i.inhibit ? this._chip(`inhibit: ${i.inhibit_reason}`, "bad") : c}
          ${i.parity ? this._chip(`parity: ${i.parity_reason}`, "warn") : c}
          ${i.gate_fault ? this._chip("gate fault", "warn") : c}
        </div>
        ${this._renderGates(i)}
        <div class="controls">
          <label>
            Heating
            <ha-switch
              .checked=${i.enabled}
              @change=${(e) => this._toggle(i.entities.heating, e)}
            ></ha-switch>
          </label>
          <label>
            Inhibit
            <ha-switch
              .checked=${i.inhibit ?? !1}
              @change=${(e) => this._toggle(i.entities.inhibition, e)}
            ></ha-switch>
          </label>
        </div>
      </div>
    `;
  }
  _renderGates(i) {
    return i.gates.length ? u`
      <div class="gates">
        ${i.gates.map(
      (e) => this._chip(
        `${e.name}: ${e.on ? "open" : "closed"}`,
        e.on ? "warn" : "idle"
      )
    )}
      </div>
    ` : c;
  }
  _renderFooter(i) {
    return u`
      <div class="footer">
        <label>
          Keep-alive
          <ha-switch
            .checked=${i.keep_alive.enabled}
            @change=${(e) => this._toggle(i.entities.keep_alive, e)}
          ></ha-switch>
        </label>
        <span>every ${i.keep_alive.interval}s · ${i.keep_alive.targets}</span>
        ${i.parity_reasons.length ? this._chip(`parity: ${i.parity_reasons.join(", ")}`, "warn") : this._chip("no parity", "idle")}
      </div>
    `;
  }
};
C.styles = le`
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
A([
  I({ attribute: !1 })
], C.prototype, "config", 2);
A([
  $e()
], C.prototype, "_payload", 2);
A([
  $e()
], C.prototype, "_error", 2);
C = A([
  fe(B)
], C);
let H = class extends w {
  render() {
    var i, e;
    return u`
      <div class="form">
        <label for="title">Card title (optional)</label>
        <input
          id="title"
          .value=${((i = this.config) == null ? void 0 : i.title) ?? ""}
          @change=${(t) => this._update("title", t)}
        />
        <p>Leave empty to use the system name.</p>

        <label for="entry_id">System entry id (optional)</label>
        <select
          id="entry_id"
          @change=${(t) => this._update("entry_id", t)}
        >
          <option value="" ?selected=${!((e = this.config) != null && e.entry_id)}>
            First configured system
          </option>
          ${this._systems().map(
      (t) => {
        var s;
        return u`
              <option
                value=${t.entry_id}
                ?selected=${((s = this.config) == null ? void 0 : s.entry_id) === t.entry_id}
              >
                ${t.name}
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
  _update(i, e) {
    const t = e.target.value.trim(), s = { ...this.config ?? { type: `custom:${B}` } };
    t ? s[i] = t : delete s[i], this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: s },
        bubbles: !0,
        composed: !0
      })
    );
  }
};
H.styles = le`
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
A([
  I({ attribute: !1 })
], H.prototype, "hass", 2);
A([
  I({ attribute: !1 })
], H.prototype, "config", 2);
H = A([
  fe(ge)
], H);
window.customCards = window.customCards || [];
window.customCards.push({
  type: B,
  name: "Multi2Zone Heating",
  description: "Topology, demand, inhibition and parity for a Multi2Zone heating system.",
  preview: !1,
  documentationURL: "https://github.com/gume/multi2zone-heating-card"
});
console.info(
  "%c MULTI2ZONE-HEATING-CARD %c 0.1.1 ",
  "color: white; background: #2e7d32; font-weight: 700;",
  "color: #2e7d32; background: white; font-weight: 700;"
);
export {
  C as Multi2ZoneHeatingCard,
  H as Multi2ZoneHeatingCardEditor
};
//# sourceMappingURL=multi2zone-heating-card.js.map
