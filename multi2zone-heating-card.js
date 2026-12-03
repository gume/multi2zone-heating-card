/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Vt = globalThis, we = Vt.ShadowRoot && (Vt.ShadyCSS === void 0 || Vt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ke = Symbol(), We = /* @__PURE__ */ new WeakMap();
let mi = class {
  constructor(e, i, s) {
    if (this._$cssResult$ = !0, s !== ke) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = i;
  }
  get styleSheet() {
    let e = this.o;
    const i = this.t;
    if (we && e === void 0) {
      const s = i !== void 0 && i.length === 1;
      s && (e = We.get(i)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && We.set(i, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Ii = (t) => new mi(typeof t == "string" ? t : t + "", void 0, ke), Jt = (t, ...e) => {
  const i = t.length === 1 ? t[0] : e.reduce((s, r, n) => s + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + t[n + 1], t[0]);
  return new mi(i, t, ke);
}, Ri = (t, e) => {
  if (we) t.adoptedStyleSheets = e.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of e) {
    const s = document.createElement("style"), r = Vt.litNonce;
    r !== void 0 && s.setAttribute("nonce", r), s.textContent = i.cssText, t.appendChild(s);
  }
}, Ye = we ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let i = "";
  for (const s of e.cssRules) i += s.cssText;
  return Ii(i);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Di, defineProperty: ji, getOwnPropertyDescriptor: Li, getOwnPropertyNames: Bi, getOwnPropertySymbols: Fi, getPrototypeOf: Wi } = Object, Y = globalThis, qe = Y.trustedTypes, Yi = qe ? qe.emptyScript : "", pe = Y.reactiveElementPolyfillSupport, St = (t, e) => t, Gt = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? Yi : null;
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
} }, Ae = (t, e) => !Di(t, e), Ze = { attribute: !0, type: String, converter: Gt, reflect: !1, useDefault: !1, hasChanged: Ae };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), Y.litPropertyMetadata ?? (Y.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let ht = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, i = Ze) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(e, i), !i.noAccessor) {
      const s = Symbol(), r = this.getPropertyDescriptor(e, s, i);
      r !== void 0 && ji(this.prototype, e, r);
    }
  }
  static getPropertyDescriptor(e, i, s) {
    const { get: r, set: n } = Li(this.prototype, e) ?? { get() {
      return this[i];
    }, set(o) {
      this[i] = o;
    } };
    return { get: r, set(o) {
      const d = r == null ? void 0 : r.call(this);
      n == null || n.call(this, o), this.requestUpdate(e, d, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Ze;
  }
  static _$Ei() {
    if (this.hasOwnProperty(St("elementProperties"))) return;
    const e = Wi(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(St("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(St("properties"))) {
      const i = this.properties, s = [...Bi(i), ...Fi(i)];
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
      for (const r of s) i.unshift(Ye(r));
    } else e !== void 0 && i.push(Ye(e));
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
    return Ri(e, this.constructor.elementStyles), e;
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
      const o = (((n = s.converter) == null ? void 0 : n.toAttribute) !== void 0 ? s.converter : Gt).toAttribute(i, s.type);
      this._$Em = e, o == null ? this.removeAttribute(r) : this.setAttribute(r, o), this._$Em = null;
    }
  }
  _$AK(e, i) {
    var n, o;
    const s = this.constructor, r = s._$Eh.get(e);
    if (r !== void 0 && this._$Em !== r) {
      const d = s.getPropertyOptions(r), l = typeof d.converter == "function" ? { fromAttribute: d.converter } : ((n = d.converter) == null ? void 0 : n.fromAttribute) !== void 0 ? d.converter : Gt;
      this._$Em = r;
      const f = l.fromAttribute(i, d.type);
      this[r] = f ?? ((o = this._$Ej) == null ? void 0 : o.get(r)) ?? f, this._$Em = null;
    }
  }
  requestUpdate(e, i, s, r = !1, n) {
    var o;
    if (e !== void 0) {
      const d = this.constructor;
      if (r === !1 && (n = this[e]), s ?? (s = d.getPropertyOptions(e)), !((s.hasChanged ?? Ae)(n, i) || s.useDefault && s.reflect && n === ((o = this._$Ej) == null ? void 0 : o.get(e)) && !this.hasAttribute(d._$Eu(e, s)))) return;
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
        const { wrapped: d } = o, l = this[n];
        d !== !0 || this._$AL.has(n) || l === void 0 || this.C(n, void 0, o, l);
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
ht.elementStyles = [], ht.shadowRootOptions = { mode: "open" }, ht[St("elementProperties")] = /* @__PURE__ */ new Map(), ht[St("finalized")] = /* @__PURE__ */ new Map(), pe == null || pe({ ReactiveElement: ht }), (Y.reactiveElementVersions ?? (Y.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ot = globalThis, Ve = (t) => t, Xt = Ot.trustedTypes, Ge = Xt ? Xt.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, $i = "$lit$", W = `lit$${Math.random().toFixed(9).slice(2)}$`, _i = "?" + W, qi = `<${_i}>`, et = document, Mt = () => et.createComment(""), Pt = (t) => t === null || typeof t != "object" && typeof t != "function", Ee = Array.isArray, Zi = (t) => Ee(t) || typeof (t == null ? void 0 : t[Symbol.iterator]) == "function", ue = `[ 	
\f\r]`, kt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Xe = /-->/g, Ke = />/g, K = RegExp(`>|${ue}(?:([^\\s"'>=/]+)(${ue}*=${ue}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Je = /'/g, Qe = /"/g, vi = /^(?:script|style|textarea|title)$/i, gi = (t) => (e, ...i) => ({ _$litType$: t, strings: e, values: i }), y = gi(1), g = gi(2), ut = Symbol.for("lit-noChange"), h = Symbol.for("lit-nothing"), ti = /* @__PURE__ */ new WeakMap(), Q = et.createTreeWalker(et, 129);
function yi(t, e) {
  if (!Ee(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ge !== void 0 ? Ge.createHTML(e) : e;
}
const Vi = (t, e) => {
  const i = t.length - 1, s = [];
  let r, n = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = kt;
  for (let d = 0; d < i; d++) {
    const l = t[d];
    let f, m, _ = -1, E = 0;
    for (; E < l.length && (o.lastIndex = E, m = o.exec(l), m !== null); ) E = o.lastIndex, o === kt ? m[1] === "!--" ? o = Xe : m[1] !== void 0 ? o = Ke : m[2] !== void 0 ? (vi.test(m[2]) && (r = RegExp("</" + m[2], "g")), o = K) : m[3] !== void 0 && (o = K) : o === K ? m[0] === ">" ? (o = r ?? kt, _ = -1) : m[1] === void 0 ? _ = -2 : (_ = o.lastIndex - m[2].length, f = m[1], o = m[3] === void 0 ? K : m[3] === '"' ? Qe : Je) : o === Qe || o === Je ? o = K : o === Xe || o === Ke ? o = kt : (o = K, r = void 0);
    const O = o === K && t[d + 1].startsWith("/>") ? " " : "";
    n += o === kt ? l + qi : _ >= 0 ? (s.push(f), l.slice(0, _) + $i + l.slice(_) + W + O) : l + W + (_ === -2 ? d : O);
  }
  return [yi(t, n + (t[i] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class Tt {
  constructor({ strings: e, _$litType$: i }, s) {
    let r;
    this.parts = [];
    let n = 0, o = 0;
    const d = e.length - 1, l = this.parts, [f, m] = Vi(e, i);
    if (this.el = Tt.createElement(f, s), Q.currentNode = this.el.content, i === 2 || i === 3) {
      const _ = this.el.content.firstChild;
      _.replaceWith(..._.childNodes);
    }
    for (; (r = Q.nextNode()) !== null && l.length < d; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const _ of r.getAttributeNames()) if (_.endsWith($i)) {
          const E = m[o++], O = r.getAttribute(_).split(W), M = /([.?@])?(.*)/.exec(E);
          l.push({ type: 1, index: n, name: M[2], strings: O, ctor: M[1] === "." ? Xi : M[1] === "?" ? Ki : M[1] === "@" ? Ji : Qt }), r.removeAttribute(_);
        } else _.startsWith(W) && (l.push({ type: 6, index: n }), r.removeAttribute(_));
        if (vi.test(r.tagName)) {
          const _ = r.textContent.split(W), E = _.length - 1;
          if (E > 0) {
            r.textContent = Xt ? Xt.emptyScript : "";
            for (let O = 0; O < E; O++) r.append(_[O], Mt()), Q.nextNode(), l.push({ type: 2, index: ++n });
            r.append(_[E], Mt());
          }
        }
      } else if (r.nodeType === 8) if (r.data === _i) l.push({ type: 2, index: n });
      else {
        let _ = -1;
        for (; (_ = r.data.indexOf(W, _ + 1)) !== -1; ) l.push({ type: 7, index: n }), _ += W.length - 1;
      }
      n++;
    }
  }
  static createElement(e, i) {
    const s = et.createElement("template");
    return s.innerHTML = e, s;
  }
}
function ft(t, e, i = t, s) {
  var o, d;
  if (e === ut) return e;
  let r = s !== void 0 ? (o = i._$Co) == null ? void 0 : o[s] : i._$Cl;
  const n = Pt(e) ? void 0 : e._$litDirective$;
  return (r == null ? void 0 : r.constructor) !== n && ((d = r == null ? void 0 : r._$AO) == null || d.call(r, !1), n === void 0 ? r = void 0 : (r = new n(t), r._$AT(t, i, s)), s !== void 0 ? (i._$Co ?? (i._$Co = []))[s] = r : i._$Cl = r), r !== void 0 && (e = ft(t, r._$AS(t, e.values), r, s)), e;
}
class Gi {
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
    const { el: { content: i }, parts: s } = this._$AD, r = ((e == null ? void 0 : e.creationScope) ?? et).importNode(i, !0);
    Q.currentNode = r;
    let n = Q.nextNode(), o = 0, d = 0, l = s[0];
    for (; l !== void 0; ) {
      if (o === l.index) {
        let f;
        l.type === 2 ? f = new Nt(n, n.nextSibling, this, e) : l.type === 1 ? f = new l.ctor(n, l.name, l.strings, this, e) : l.type === 6 && (f = new Qi(n, this, e)), this._$AV.push(f), l = s[++d];
      }
      o !== (l == null ? void 0 : l.index) && (n = Q.nextNode(), o++);
    }
    return Q.currentNode = et, r;
  }
  p(e) {
    let i = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, i), i += s.strings.length - 2) : s._$AI(e[i])), i++;
  }
}
class Nt {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, i, s, r) {
    this.type = 2, this._$AH = h, this._$AN = void 0, this._$AA = e, this._$AB = i, this._$AM = s, this.options = r, this._$Cv = (r == null ? void 0 : r.isConnected) ?? !0;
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
    e = ft(this, e, i), Pt(e) ? e === h || e == null || e === "" ? (this._$AH !== h && this._$AR(), this._$AH = h) : e !== this._$AH && e !== ut && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Zi(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== h && Pt(this._$AH) ? this._$AA.nextSibling.data = e : this.T(et.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var n;
    const { values: i, _$litType$: s } = e, r = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = Tt.createElement(yi(s.h, s.h[0]), this.options)), s);
    if (((n = this._$AH) == null ? void 0 : n._$AD) === r) this._$AH.p(i);
    else {
      const o = new Gi(r, this), d = o.u(this.options);
      o.p(i), this.T(d), this._$AH = o;
    }
  }
  _$AC(e) {
    let i = ti.get(e.strings);
    return i === void 0 && ti.set(e.strings, i = new Tt(e)), i;
  }
  k(e) {
    Ee(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let s, r = 0;
    for (const n of e) r === i.length ? i.push(s = new Nt(this.O(Mt()), this.O(Mt()), this, this.options)) : s = i[r], s._$AI(n), r++;
    r < i.length && (this._$AR(s && s._$AB.nextSibling, r), i.length = r);
  }
  _$AR(e = this._$AA.nextSibling, i) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, i); e !== this._$AB; ) {
      const r = Ve(e).nextSibling;
      Ve(e).remove(), e = r;
    }
  }
  setConnected(e) {
    var i;
    this._$AM === void 0 && (this._$Cv = e, (i = this._$AP) == null || i.call(this, e));
  }
}
class Qt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, i, s, r, n) {
    this.type = 1, this._$AH = h, this._$AN = void 0, this.element = e, this.name = i, this._$AM = r, this.options = n, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = h;
  }
  _$AI(e, i = this, s, r) {
    const n = this.strings;
    let o = !1;
    if (n === void 0) e = ft(this, e, i, 0), o = !Pt(e) || e !== this._$AH && e !== ut, o && (this._$AH = e);
    else {
      const d = e;
      let l, f;
      for (e = n[0], l = 0; l < n.length - 1; l++) f = ft(this, d[s + l], i, l), f === ut && (f = this._$AH[l]), o || (o = !Pt(f) || f !== this._$AH[l]), f === h ? e = h : e !== h && (e += (f ?? "") + n[l + 1]), this._$AH[l] = f;
    }
    o && !r && this.j(e);
  }
  j(e) {
    e === h ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Xi extends Qt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === h ? void 0 : e;
  }
}
class Ki extends Qt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== h);
  }
}
class Ji extends Qt {
  constructor(e, i, s, r, n) {
    super(e, i, s, r, n), this.type = 5;
  }
  _$AI(e, i = this) {
    if ((e = ft(this, e, i, 0) ?? h) === ut) return;
    const s = this._$AH, r = e === h && s !== h || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, n = e !== h && (s === h || r);
    r && this.element.removeEventListener(this.name, this, s), n && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var i;
    typeof this._$AH == "function" ? this._$AH.call(((i = this.options) == null ? void 0 : i.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Qi {
  constructor(e, i, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    ft(this, e);
  }
}
const fe = Ot.litHtmlPolyfillSupport;
fe == null || fe(Tt, Nt), (Ot.litHtmlVersions ?? (Ot.litHtmlVersions = [])).push("3.3.3");
const ts = (t, e, i) => {
  const s = (i == null ? void 0 : i.renderBefore) ?? e;
  let r = s._$litPart$;
  if (r === void 0) {
    const n = (i == null ? void 0 : i.renderBefore) ?? null;
    s._$litPart$ = r = new Nt(e.insertBefore(Mt(), n), n, void 0, i ?? {});
  }
  return r._$AI(t), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const tt = globalThis;
class q extends ht {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ts(i, this.renderRoot, this.renderOptions);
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
    return ut;
  }
}
var fi;
q._$litElement$ = !0, q.finalized = !0, (fi = tt.litElementHydrateSupport) == null || fi.call(tt, { LitElement: q });
const me = tt.litElementPolyfillSupport;
me == null || me({ LitElement: q });
(tt.litElementVersions ?? (tt.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const te = (t) => (e, i) => {
  i !== void 0 ? i.addInitializer(() => {
    customElements.define(t, e);
  }) : customElements.define(t, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const es = { attribute: !0, type: String, converter: Gt, reflect: !1, hasChanged: Ae }, is = (t = es, e, i) => {
  const { kind: s, metadata: r } = i;
  let n = globalThis.litPropertyMetadata.get(r);
  if (n === void 0 && globalThis.litPropertyMetadata.set(r, n = /* @__PURE__ */ new Map()), s === "setter" && ((t = Object.create(t)).wrapped = !0), n.set(i.name, t), s === "accessor") {
    const { name: o } = i;
    return { set(d) {
      const l = e.get.call(this);
      e.set.call(this, d), this.requestUpdate(o, l, t, !0, d);
    }, init(d) {
      return d !== void 0 && this.C(o, void 0, t, d), d;
    } };
  }
  if (s === "setter") {
    const { name: o } = i;
    return function(d) {
      const l = this[o];
      e.call(this, d), this.requestUpdate(o, l, t, !0, d);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function st(t) {
  return (e, i) => typeof i == "object" ? is(t, e, i) : ((s, r, n) => {
    const o = r.hasOwnProperty(n);
    return r.constructor.createProperty(n, s), o ? Object.getOwnPropertyDescriptor(r, n) : void 0;
  })(t, e, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function It(t) {
  return st({ ...t, state: !0, attribute: !1 });
}
const B = 26, $e = 320, ei = 170, ii = 64, _e = 18, si = 120, ss = 64, F = 112, J = 120, rs = 30, ns = 44, ve = 96, ri = 48, os = 176, as = 196, ls = 112, ni = 64, cs = 138, ds = 198, qt = 260, ge = 80, hs = 34;
function zt(t) {
  return t.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
}
function oi(t) {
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
function C(t) {
  return t == null ? "—" : t ? "on" : "off";
}
function be(t) {
  const e = typeof t == "number" ? t : Number(t);
  if (Number.isFinite(e))
    return `${e.toFixed(1)} °C`;
}
function w(t) {
  if (!t)
    return "—";
  const e = Number(t.state), i = t.state.trim() !== "" && Number.isFinite(e) ? e.toFixed(Math.abs(e) >= 100 ? 0 : 1) : t.state;
  return t.unit ? `${i} ${t.unit}` : i;
}
function ai(t, e) {
  return t ? e ? w(e) : "not found in Home Assistant" : "not configured";
}
function At(t) {
  if (!t)
    return;
  const e = Number(t.state);
  return Number.isFinite(e) ? e : void 0;
}
function Kt(t, e) {
  var r;
  const i = (r = t == null ? void 0 : t.attributes) == null ? void 0 : r[e], s = typeof i == "number" ? i : Number(i);
  return Number.isFinite(s) ? s : void 0;
}
function li(t, e) {
  var s;
  const i = (s = t == null ? void 0 : t.attributes) == null ? void 0 : s[e];
  return typeof i == "string" && i ? i : void 0;
}
function pt(t, e, i = [], s = "") {
  const r = new Set(i.filter(Boolean)), n = [];
  for (const o of t ?? []) {
    if (r.has(o))
      continue;
    r.add(o);
    const d = e(o);
    if (!d) {
      n.push({ label: o, value: "not found" });
      continue;
    }
    const l = d.name || o;
    n.push({
      label: s && l.startsWith(s) ? l.slice(s.length) : l,
      value: w(d),
      note: o
    });
  }
  return n;
}
function ci(t) {
  const e = At(t);
  if (e !== void 0)
    return (t == null ? void 0 : t.unit) === "%" ? e : e * 100;
}
const ps = [
  [15, [247, 196, 186]],
  [25, [240, 158, 142]],
  [35, [224, 110, 92]],
  [45, [196, 58, 46]],
  [60, [138, 24, 18]]
], us = [
  [15, [24, 48, 92]],
  [25, [38, 76, 138]],
  [35, [70, 120, 184]],
  [45, [118, 168, 218]],
  [60, [180, 214, 240]]
];
function xi(t, e, i) {
  const s = t[0], r = t[t.length - 1], n = e === void 0 || !Number.isFinite(e) ? i : e, o = Math.min(r[0], Math.max(s[0], n));
  for (let d = 1; d < t.length; d += 1) {
    const [l, f] = t[d], [m, _] = t[d - 1];
    if (o <= l) {
      const E = l === m ? 0 : (o - m) / (l - m);
      return `rgb(${_.map(
        (M, _t) => Math.round(M + (f[_t] - M) * E)
      ).join(", ")})`;
    }
  }
  return `rgb(${r[1].join(", ")})`;
}
function Et(t) {
  return xi(ps, t, 40);
}
function Ct(t) {
  return xi(us, t, 40);
}
function Ce(t, e, i) {
  const s = [
    e == null ? void 0 : e.climate,
    `climate.${zt(t.id)}`,
    `climate.${zt(t.name)}`
  ].filter(Boolean);
  for (const r of s) {
    const n = i(r);
    if (n)
      return { entityId: r, live: n };
  }
}
function fs(t, e, i) {
  const s = Ce(t, e, i);
  return be(Kt(s == null ? void 0 : s.live, "current_temperature")) ?? bi(e, i);
}
function bi(t, e) {
  if (t != null && t.temperature)
    return w(e(t.temperature));
  for (const i of (t == null ? void 0 : t.entities) ?? []) {
    const s = e(i);
    if (s && (s.unit === "°C" || s.unit === "°F"))
      return w(s);
  }
}
function ms(t, e, i) {
  const s = Ce(t, e, i), r = Kt(s == null ? void 0 : s.live, "temperature");
  return r === void 0 ? void 0 : `set ${r.toFixed(1)} °C`;
}
function di(t, e) {
  for (const i of t ?? []) {
    const s = e(i);
    if (s && s.unit === "kW")
      return w(s);
  }
}
function $s(t, e, i, s) {
  const r = [
    {
      title: "Decision",
      facts: [
        { label: "state", value: t.state },
        { label: "mode", value: t.mode },
        { label: "demand", value: C(t.demand) },
        { label: "desired", value: C(t.desired_on) },
        { label: "active", value: C(t.active) },
        { label: "external on", value: C(t.external_on) },
        { label: "inhibited", value: t.inhibited ? t.inhibit_reason : "no" },
        { label: "unexpected on", value: C(t.unexpected_on) },
        {
          label: "health",
          value: t.health_ok ? "ok" : t.health_reason || "fault"
        }
      ]
    }
  ], n = pt(i, e, [], s);
  return n.length && r.push({ title: "Sensors", facts: n }), r;
}
function _s(t, e, i) {
  var Pe, Te, ze, Ue, He, Ne, Ie;
  const s = [], r = [], n = [], o = [], d = [], l = (a) => a.trim().toLowerCase().replace(/[^a-z0-9]+/g, ""), f = e.circuits ?? {}, m = /* @__PURE__ */ new Map();
  for (const [a, c] of Object.entries(f))
    m.set(l(a), c), c != null && c.id && m.set(l(c.id), c), c != null && c.name && m.set(l(c.name), c);
  const _ = /* @__PURE__ */ new Set(), E = (a, c) => {
    const x = f[a] ?? m.get(l(a)) ?? (c ? m.get(l(c)) : void 0);
    return x && _.add(x), x ?? {};
  }, O = e.rooms ?? {}, M = /* @__PURE__ */ new Map();
  for (const [a, c] of Object.entries(O))
    M.set(l(a), c), c != null && c.id && M.set(l(c.id), c), c != null && c.name && M.set(l(c.name), c);
  const _t = /* @__PURE__ */ new Set(), Ei = (a, c) => {
    const x = O[a] ?? M.get(l(a)) ?? (c ? M.get(l(c)) : void 0);
    return x && _t.add(x), x;
  }, Ci = (a, c) => Ei(a, c), nt = /* @__PURE__ */ new Map();
  for (const a of t.rooms) {
    const c = nt.get(a.circuit_id) ?? [];
    c.push(a), nt.set(a.circuit_id, c);
  }
  for (const a of nt.values())
    a.sort((c, x) => c.name.localeCompare(x.name));
  const Dt = [
    ...t.circuits.map((a) => ({
      id: a.id,
      name: a.name,
      external: !1,
      circuit: a,
      rooms: nt.get(a.id) ?? [],
      externalRoomIds: E(a.id, a.name).rooms ?? []
    })),
    ...t.external_circuits.map((a) => ({
      id: a.id,
      name: a.name,
      external: !0,
      externalCircuit: a,
      rooms: nt.get(a.id) ?? [],
      externalRoomIds: E(a.id, a.name).rooms ?? []
    }))
  ], Si = new Set(Dt.map((a) => a.id));
  for (const [a, c] of nt)
    Si.has(a) || Dt.push({
      id: a,
      name: a,
      external: !1,
      rooms: c,
      externalRoomIds: []
    });
  const Oi = Math.max(1, Dt.length), vt = B * 2 + Oi * $e, U = vt / 2, ee = {
    points: [
      [B, F],
      [vt - B, F]
    ],
    kind: "supply",
    live: !1,
    width: 3.5
  }, ie = {
    points: [
      [B, J],
      [vt - B, J]
    ],
    kind: "return",
    live: !1,
    width: 3.5
  };
  r.push(ee, ie);
  let se, re, Se = !1;
  const S = t.boiler, gt = (Pe = e.heat_source) == null ? void 0 : Pe.entities;
  if (S) {
    const a = U - ei / 2, x = pt(
      gt,
      i,
      [],
      e.entity_prefix
    ).find(($) => $.value.includes("°C"));
    s.push({
      key: "boiler",
      kind: "boiler",
      shape: "rect",
      x: a,
      y: _e,
      w: ei,
      h: ii,
      title: ((Te = e.heat_source) == null ? void 0 : Te.name) ?? "Boiler",
      value: x ? x.value.split(" · ")[0] : S.state,
      sub: `${S.state} · demand ${C(S.demand)}`,
      tone: oi(S.state),
      on: !!S.active,
      entityId: t.entities.boiler_state ?? (gt && gt[0]) ?? void 0,
      groups: $s(
        S,
        i,
        gt,
        e.entity_prefix ?? ""
      )
    });
    const k = _e + ii, j = (gt ?? []).map(($) => i($)).filter(($) => ($ == null ? void 0 : $.unit) === "°C").map(($) => At($)).find(($) => $ !== void 0), N = Et(j), Wt = Ct(j);
    r.push({
      points: [
        [U - 46, k],
        [U - 46, F]
      ],
      kind: "supply",
      live: !!S.active,
      width: 3.5,
      color: S.active ? N : void 0
    }), r.push({
      points: [
        [U + 46, k],
        [U + 46, J]
      ],
      kind: "return",
      live: !!S.active,
      width: 3.5,
      color: S.active ? Wt : void 0
    }), S.active && (n.push({
      key: "boiler-supply",
      points: [
        [U - 46, k],
        [U - 46, F]
      ],
      color: N,
      duration: 1.6
    }), n.push({
      key: "boiler-return",
      points: [
        [U + 46, J],
        [U + 46, k]
      ],
      color: Wt,
      duration: 1.6
    }));
  }
  const jt = e.outdoor ?? [];
  if (jt.length) {
    const a = i(jt[0]), c = pt(
      jt,
      i,
      [],
      e.entity_prefix
    );
    s.push({
      key: "outdoor",
      kind: "outdoor",
      shape: "rect",
      x: vt - B - si,
      y: _e,
      w: si,
      h: ss,
      title: "Outside",
      value: w(a),
      tone: "idle",
      entityId: jt[0],
      groups: [{ title: "Outside", facts: c }]
    });
  }
  let ne = 0;
  Dt.forEach((a, c) => {
    const x = B + c * $e, k = x + rs, j = x + ns, N = x + os, Wt = x + as, $ = E(a.id, a.name), v = a.circuit, ot = a.externalCircuit, P = a.external ? !!(ot != null && ot.on) : !!(v != null && v.active), Ti = a.external ? (ot == null ? void 0 : ot.state) ?? null : (v == null ? void 0 : v.state) ?? null;
    d.push({
      x,
      w: $e,
      title: a.name,
      external: a.external,
      live: P
    }), o.push({
      x: x + 6,
      y: F - 12,
      text: `${a.name}${a.external ? " · external" : ""}`,
      size: 10,
      anchor: "start",
      live: P
    });
    const at = a.rooms.map((b) => ({
      room: b,
      key: b.id
    }));
    for (const b of a.externalRoomIds)
      at.some((ct) => ct.key === b) || at.push({ room: void 0, key: b });
    ne = Math.max(ne, at.length);
    const Re = at.length > 0 ? qt + (at.length - 1) * ge + ni / 2 : qt, V = $.pump, yt = V ? i(V) : void 0, oe = (yt == null ? void 0 : yt.state) === "on", ae = $.flow ? i($.flow) : void 0, zi = $.flow ? w(ae) : void 0, D = $.flow_temp ? i($.flow_temp) : void 0, G = $.return_temp ? i($.return_temp) : void 0, T = At(D), X = At(G), Ui = T !== void 0 && X !== void 0 && X > T, I = T !== void 0 && X !== void 0 ? Math.min(T, X) : T ?? X, le = I === void 0 ? w(G) : `${I.toFixed(1)} °C`, De = D ? `${w(D)}${I === void 0 ? "" : ` → ${le}`}` : G ? `→ ${le}` : void 0, xt = V ? oe : P, lt = Et(T ?? I), ce = Ct(I), de = At(ae), je = de !== void 0 && de > 0 ? Math.min(2.6, Math.max(1, 12 / de)) : 2.2;
    r.push({
      points: [
        [k, F],
        [k, Re]
      ],
      kind: "supply",
      live: P,
      width: 3.5,
      color: P ? lt : void 0
    }), r.push({
      points: [
        [N, Re],
        [N, J]
      ],
      kind: "return",
      live: P,
      width: 3.5,
      color: P ? ce : void 0
    }), xt && (Se = !0, T !== void 0 && (se = Math.max(se ?? T, T)), I !== void 0 && (re = Math.min(re ?? I, I)));
    const Le = 168;
    D && o.push({
      x: k + 8,
      y: Le,
      text: w(D),
      size: 11,
      anchor: "start",
      color: T !== void 0 ? Et(T) : void 0,
      bold: !0
    }), G && o.push({
      x: N + 8,
      y: Le,
      text: X !== void 0 && T !== void 0 && X > T ? `${w(G)} (ignored)` : w(G),
      size: 11,
      anchor: "start",
      color: I !== void 0 ? Ct(I) : void 0,
      bold: !0
    });
    const Yt = a.external ? void 0 : $.switch ?? (v == null ? void 0 : v.switch_entity_id) ?? void 0, Be = Yt ? i(Yt) : void 0, A = $.mixer;
    if (A && (A.position || A.temperature || A.target)) {
      const b = ci(i(A.position ?? "")), ct = i(A.temperature ?? ""), bt = ci(i(A.target ?? "")), u = (dt) => dt === void 0 ? "—" : `${dt.toFixed(0)} %`, p = (dt, H, L) => dt ? H === void 0 ? "not found in Home Assistant" : L === void 0 ? w(H) : `${L.toFixed(0)} %` : "not configured";
      s.push({
        key: `${a.id}-mixer`,
        kind: "mixer",
        shape: "circle",
        x: k,
        y: cs,
        w: 0,
        h: 0,
        title: "Mixer",
        value: u(b),
        sub: w(ct),
        tone: P ? "on" : "idle",
        on: P,
        opening: b === void 0 ? void 0 : Math.min(1, Math.max(0, b / 100)),
        fill: lt,
        entityId: A.position,
        groups: [
          {
            title: "Pulse mixer",
            facts: [
              {
                label: "position",
                value: p(
                  A.position,
                  i(A.position ?? ""),
                  b
                ),
                note: A.position
              },
              {
                label: "target",
                value: p(A.target, i(A.target ?? ""), bt),
                note: A.target
              },
              {
                label: "mixed",
                value: p(A.temperature, ct, void 0),
                note: A.temperature
              }
            ]
          }
        ]
      });
    }
    s.push({
      key: `${a.id}-pump`,
      kind: "pump",
      shape: "circle",
      x: k,
      y: ds,
      w: 0,
      h: 0,
      title: "Pump",
      value: zi,
      sub: De,
      tone: oe ? "on" : "idle",
      on: oe,
      entityId: V,
      fill: lt,
      groups: [
        {
          title: "Pump",
          facts: [
            {
              label: "running",
              value: V ? yt ? yt.state : "not found in Home Assistant" : "no pump configured"
            },
            { label: "flow", value: ai($.flow, ae) },
            ...De ? [
              {
                label: "flow temp",
                value: w(D),
                note: $.flow_temp
              },
              {
                label: "return temp",
                value: le,
                note: $.return_temp
              },
              ...Ui ? [
                {
                  label: "return ignored",
                  value: `${w(G)} above forward`
                }
              ] : []
            ] : [],
            ...V ? [{ label: "entity", value: V }] : [],
            ...$.flow ? [{ label: "flow entity", value: $.flow }] : [],
            ...pt($.entities, i, [], e.entity_prefix)
          ]
        },
        {
          title: a.name,
          facts: [
            { label: "loop switch", value: Be ? Be.state : "—" },
            { label: "circuit", value: Ti ?? "—" },
            { label: "demand", value: C(v == null ? void 0 : v.demand) },
            { label: "desired", value: C(v == null ? void 0 : v.desired_on) },
            { label: "active", value: C(v == null ? void 0 : v.active) },
            { label: "overrun", value: C(v == null ? void 0 : v.overrun) },
            { label: "external overrun", value: C(v == null ? void 0 : v.external_overrun) },
            { label: "healthy", value: C(v == null ? void 0 : v.healthy) },
            { label: "parity", value: (v == null ? void 0 : v.parity) ?? "—" },
            ...Yt ? [{ label: "switch entity", value: Yt }] : []
          ]
        }
      ]
    }), at.forEach((b, ct) => {
      const bt = qt + ct * ge, u = b.room, p = Ci(b.key, u == null ? void 0 : u.name), dt = (u == null ? void 0 : u.name) ?? (p == null ? void 0 : p.name) ?? b.key, H = bt + ri / 2;
      if (r.push({
        points: [
          [k, H],
          [j, H]
        ],
        kind: "supply",
        live: P,
        width: 2,
        color: P ? lt : void 0
      }), r.push({
        points: [
          [j + ve, H],
          [N, H]
        ],
        kind: "return",
        live: P,
        width: 2,
        color: P ? ce : void 0
      }), xt) {
        const he = S ? U - 46 : k, Ni = S ? U + 46 : N;
        n.push({
          key: `${a.id}-flow-${b.key}`,
          points: [
            [he, F],
            [k, F],
            [k, H],
            [j, H]
          ],
          color: lt,
          duration: je
        }), n.push({
          key: `${a.id}-return-${b.key}`,
          points: [
            [j + ve, H],
            [N, H],
            [N, J],
            [Ni, J]
          ],
          color: ce,
          duration: je
        });
      }
      const L = p != null && p.emitter ? i(p.emitter) : void 0;
      s.push({
        key: `${a.id}-emit-${b.key}`,
        kind: "emitter",
        shape: "rect",
        x: j,
        y: bt,
        w: ve,
        h: ri,
        title: (p == null ? void 0 : p.emitter_label) ?? (a.external ? "floor" : "radiator"),
        // With no emitter sensor of its own, the reading that matters is the
        // water arriving from its loop: a floor slab has nothing to measure
        // anyway, and a dash tells nobody anything.
        value: p != null && p.emitter ? w(L) : D ? w(D) : void 0,
        sub: di(p == null ? void 0 : p.entities, i),
        tone: xt ? "on" : "idle",
        on: xt,
        fill: xt ? lt : void 0,
        entityId: p == null ? void 0 : p.emitter,
        groups: [
          {
            title: "Emitter",
            facts: [
              { label: "circuit", value: a.name },
              { label: "output", value: di(p == null ? void 0 : p.entities, i) ?? "—" },
              ...p != null && p.emitter ? [] : [
                {
                  label: "forward (no emitter sensor)",
                  value: $.flow_temp ? ai($.flow_temp, D) : "no flow_temp on the circuit",
                  note: $.flow_temp
                }
              ],
              ...p != null && p.emitter ? [
                {
                  label: (L == null ? void 0 : L.name) || "temperature",
                  value: `${w(L)} · ${p.emitter}`
                }
              ] : [],
              ...pt(
                p == null ? void 0 : p.entities,
                i,
                [p == null ? void 0 : p.emitter],
                e.entity_prefix
              )
            ]
          }
        ]
      });
      const R = u ? Ce(u, p, i) : void 0, wt = [];
      if (R) {
        const he = [
          {
            label: "current",
            value: be(Kt(R.live, "current_temperature")) ?? "—"
          },
          {
            label: "target",
            value: be(Kt(R.live, "temperature")) ?? "—"
          },
          { label: "action", value: li(R.live, "hvac_action") ?? "—" },
          { label: "mode", value: R.live.state },
          { label: "preset", value: li(R.live, "preset_mode") ?? "—" },
          { label: "entity", value: R.entityId }
        ];
        wt.push({ title: "Thermostat", facts: he });
      } else
        wt.push({
          title: "Thermostat",
          facts: [
            {
              label: "none found",
              value: p != null && p.climate ? `${p.climate} is not in Home Assistant` : `no rooms.${b.key}.climate, and no climate.${zt(
                (u == null ? void 0 : u.id) ?? b.key
              )}`
            }
          ]
        });
      const Hi = [
        { label: "state", value: (u == null ? void 0 : u.state) ?? "external" },
        { label: "request (thermostat)", value: C(u == null ? void 0 : u.request) },
        { label: "demand (plant)", value: C(u == null ? void 0 : u.demand) },
        { label: "heating", value: C(u == null ? void 0 : u.heating) },
        {
          label: "inhibit",
          value: u != null && u.inhibit ? u.inhibit_reason || "yes" : "no"
        },
        { label: "parity", value: u != null && u.parity ? u.parity_reason || "differs" : "ok" }
      ];
      wt.push({ title: "Multi2Zone", facts: Hi });
      const Fe = pt(
        p == null ? void 0 : p.entities,
        i,
        [p == null ? void 0 : p.emitter, p == null ? void 0 : p.climate, p == null ? void 0 : p.temperature],
        e.entity_prefix
      );
      Fe.length && wt.push({ title: "Sensors", facts: Fe }), s.push({
        key: `${a.id}-room-${b.key}`,
        kind: "room",
        shape: "rect",
        x: Wt,
        y: bt,
        w: ls,
        h: ni,
        title: dt,
        value: u ? fs(u, p, i) : bi(p, i),
        sub: u ? ms(u, p, i) : void 0,
        badges: u ? [
          { letter: "R", on: !!u.request },
          { letter: "D", on: !!u.demand },
          { letter: "H", on: !!u.heating }
        ] : [],
        tone: oi((u == null ? void 0 : u.state) ?? null),
        on: !!(u != null && u.heating),
        entityId: R == null ? void 0 : R.entityId,
        groups: wt
      });
    });
  });
  const Lt = Se || !!((ze = t.boiler) != null && ze.active);
  ee.live = Lt, ie.live = Lt, ee.color = Lt ? Et(se) : void 0, ie.color = Lt ? Ct(re) : void 0;
  const Oe = qt + ne * ge + B, Bt = [], Mi = [
    ...t.circuits ?? [],
    ...t.external_circuits ?? []
  ].map((a) => `${a.id} (${a.name})`);
  for (const [a, c] of Object.entries(f))
    _.has(c) || Bt.push(
      `circuits.${a}: the system has no circuit with that id or name, so this block does nothing. Use one of ${Mi.join(", ") || "none"} as the key, or keep your key and add id: <id>.`
    );
  const Pi = (t.rooms ?? []).map(
    (a) => `${a.id} (${a.name})`
  );
  for (const [a, c] of Object.entries(e.rooms ?? {}))
    _t.has(c) || Object.values(e.circuits ?? {}).some(
      (k) => (k.rooms ?? []).includes(a)
    ) || Bt.push(
      `rooms.${a}: no room with that id or name in the system, so this block does nothing. It reports ${Pi.join(", ") || "none"}. Keep your key and add id: <id> to point the block at one.`
    );
  const Me = [], z = (a, c) => {
    c && Me.push([a, c]);
  }, Ft = (a, c) => (c ?? []).forEach(
    (x, k) => z(`${a}[${k}]`, x)
  );
  Ft("outdoor", e.outdoor), Ft("heat_source.entities", (Ue = e.heat_source) == null ? void 0 : Ue.entities);
  for (const [a, c] of Object.entries(f))
    _.has(c) && (z(`circuits.${a}.pump`, c.pump), z(`circuits.${a}.flow`, c.flow), z(`circuits.${a}.flow_temp`, c.flow_temp), z(`circuits.${a}.return_temp`, c.return_temp), z(`circuits.${a}.switch`, c.switch), z(`circuits.${a}.mixer.position`, (He = c.mixer) == null ? void 0 : He.position), z(`circuits.${a}.mixer.temperature`, (Ne = c.mixer) == null ? void 0 : Ne.temperature), z(`circuits.${a}.mixer.target`, (Ie = c.mixer) == null ? void 0 : Ie.target), Ft(`circuits.${a}.entities`, c.entities));
  for (const [a, c] of Object.entries(O))
    _t.has(c) && (z(`rooms.${a}.climate`, c.climate), z(`rooms.${a}.temperature`, c.temperature), z(`rooms.${a}.emitter`, c.emitter), Ft(`rooms.${a}.entities`, c.entities));
  for (const [a, c] of Me)
    i(c) || Bt.push(`${a}: ${c} is not in Home Assistant.`);
  return {
    width: vt,
    height: Oe + hs,
    nodes: s,
    pipes: r,
    flows: n,
    labels: o,
    columns: d,
    legendY: Oe,
    warnings: Bt
  };
}
var vs = Object.defineProperty, gs = Object.getOwnPropertyDescriptor, Z = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? gs(e, i) : e, n = t.length - 1, o; n >= 0; n--)
    (o = t[n]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && vs(e, i, r), r;
};
const ys = "multi2zone_heating_updated", xs = "multi2zone_heating/system", mt = "multi2zone-heating-diagram", wi = "multi2zone-heating-diagram-editor", ye = "#d2793a", Zt = "#8494a3", hi = "#6f7a86", xe = {
  on: "var(--success-color, #43a047)",
  warn: "var(--warning-color, #ffa000)",
  bad: "var(--error-color, #e53935)",
  off: "var(--secondary-text-color)",
  idle: "var(--secondary-text-color)"
};
let it = class extends q {
  constructor() {
    super(...arguments), this._warned = !1, this._loading = !1, this._pending = !1, this._lookup = (t) => {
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
    return document.createElement(wi);
  }
  static getStubConfig() {
    return { type: `custom:${mt}` };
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
        ys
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
          type: xs,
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
    var d;
    if (!t.groups.length)
      return;
    const i = this.renderRoot.querySelector(".canvas");
    if (!i)
      return;
    const s = i.getBoundingClientRect(), r = e.clientX - s.left, n = e.clientY - s.top, o = this.renderRoot.querySelector(".tip");
    if (o && ((d = this._tip) == null ? void 0 : d.node.key) === t.key) {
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
    const r = s.clientWidth || s.getBoundingClientRect().width, n = s.clientHeight || s.getBoundingClientRect().height, o = t.offsetWidth, d = t.offsetHeight, l = 16;
    let f = e + l;
    f + o > r - 4 && (f = e - l - o), f = Math.max(4, Math.min(f, r - o - 4));
    let m = i + l;
    m + d > n - 4 && (m = i - l - d), m = Math.max(4, Math.min(m, n - d - 4)), t.style.left = `${f}px`, t.style.top = `${m}px`, t.style.visibility = "visible";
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
    const t = this._payload, e = _s(t, this.config, this._lookup), i = t.boiler;
    if (e.warnings.length && !this._warned) {
      this._warned = !0;
      for (const r of e.warnings)
        console.warn(`multi2zone-heating-diagram: ${r}`);
      const s = (r) => r.map((n) => `${n.id} (${n.name})`).join(", ") || "none";
      console.info(
        "multi2zone-heating-diagram: system reports circuits " + s(t.circuits) + (t.external_circuits.length ? ` · external ${s(t.external_circuits)}` : "") + " · rooms " + s(t.rooms)
      );
    }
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
                </span>` : h}
            ${t.parity_reasons.length ? y`<span class="chip warn"
                  >parity: ${t.parity_reasons.join(", ")}</span
                >` : h}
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
          ${this._tip ? this._renderTip(this._tip) : h}
        </div>
        ${e.warnings.length ? this._renderWarnings(e) : h}
      </ha-card>
    `;
  }
  /**
   * Configuration that matches nothing, on the card itself.  A wall of dashes
   * with no explanation is what makes a wiring mistake invisible, and the
   * console is not where anyone looks while a dashboard is open.
   */
  _renderWarnings(t) {
    return y`
      <div class="warnings">
        <div class="warnings-title">
          ${t.warnings.length}
          ${t.warnings.length === 1 ? "entry does" : "entries do"} not match
          this system
        </div>
        ${t.warnings.map(
      (e) => y`<div class="warning">${e}</div>`
    )}
      </div>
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
    return g`
      ${t.pipes.map(
      (e) => g`
          <polyline
            points=${e.points.map(([i, s]) => `${i},${s}`).join(" ")}
            fill="none"
            stroke=${e.color ?? hi}
            stroke-width=${e.width ?? 2}
            stroke-linecap="round"
            stroke-linejoin="round"
            opacity=${e.color ? 0.9 : e.live ? 0.45 : 0.8}
          />
        `
    )}
      ${t.flows.map(
      (e) => g`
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
      (e) => g`
          <text
            x=${e.x}
            y=${e.y}
            font-size=${e.size ?? 11}
            text-anchor=${e.anchor ?? "middle"}
            font-weight=${e.bold ? "600" : "normal"}
            fill=${e.color ?? h}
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
    const e = t.legendY, i = (o, d) => [18, 26, 34, 42, 50].map((l, f) => ({
      x: o + f * 9,
      color: d(l)
    })), s = i(112, Et), r = i(210, Ct), n = (o) => o.map(
      (d) => g`
          <line
            x1=${d.x}
            y1=${e}
            x2=${d.x + 6}
            y2=${e}
            stroke=${d.color}
            stroke-width="3"
            stroke-linecap="round"
          />
        `
    );
    return g`
      <line x1="26" y1=${e} x2="58" y2=${e} stroke=${hi} stroke-width="3" />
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
        stroke=${Zt}
        stroke-dasharray="3 2"
      />
      <text x="332" y=${e + 4} font-size="9" class="muted">external</text>
      <text x="396" y=${e + 4} font-size="9" class="muted">
        R = heat request · D = demand · H = heating
      </text>
    `;
  }
  _renderNode(t) {
    const e = t.groups.length > 0, i = t.kind === "emitter" && t.fill ? t.fill : t.tone === "on" || t.tone === "warn" || t.tone === "bad" ? xe[t.tone] : "var(--divider-color)";
    return g`
      <g
        class="node"
        data-detail=${e ? "1" : "0"}
        @pointerenter=${(s) => this._showTip(t, s)}
        @pointermove=${(s) => this._showTip(t, s)}
        @pointerleave=${() => this._hideTip()}
        @click=${() => this._moreInfo(t.entityId)}
      >
        ${t.shape === "circle" ? g`
                ${t.kind === "pump" && t.on ? this._renderPumpRing(t) : h}
                <circle
                  cx=${t.x}
                  cy=${t.y}
                  r="14"
                  class="box"
                  stroke=${i}
                />
                ${t.kind === "mixer" && t.opening !== void 0 ? this._renderMixerArc(t) : h}
                <circle
                  class="halo"
                  cx=${t.x}
                  cy=${t.y}
                  r="18"
                />
              ` : g`
                <rect
                  x=${t.x}
                  y=${t.y}
                  width=${t.w}
                  height=${t.h}
                  rx="8"
                  class="box"
                  stroke=${i}
                />
                ${t.fill ? g`
                      <rect
                        x=${t.x}
                        y=${t.y}
                        width=${t.w}
                        height=${t.h}
                        rx="8"
                        fill=${t.fill}
                        fill-opacity="0.26"
                      />
                    ` : h}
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
    return g`
      <g class="pump-ring" style="transform-origin:${t.x}px ${t.y}px">
        <circle
          cx=${t.x}
          cy=${t.y}
          r="18"
          fill="none"
          stroke=${t.fill ?? ye}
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
    return g`
      <circle
        cx=${t.x}
        cy=${t.y}
        r="14"
        fill="none"
        stroke=${t.fill ?? Zt}
        stroke-width="3"
        stroke-linecap="butt"
        stroke-dasharray=${`${(e * i).toFixed(1)} ${i.toFixed(1)}`}
        transform=${`rotate(-90 ${t.x} ${t.y})`}
      />
    `;
  }
  _renderGlyph(t) {
    if (t.kind === "pump")
      return g`
        <polygon
          points="${t.x - 4},${t.y - 6} ${t.x + 6},${t.y} ${t.x - 4},${t.y + 6}"
          fill=${t.on ? t.fill ?? ye : Zt}
          opacity=${t.on ? 1 : 0.5}
        />
      `;
    if (t.kind === "mixer")
      return g`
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
      const e = t.x + 8, i = t.y + 8, s = t.h - 16, r = t.on && t.fill ? t.fill : Zt;
      return (t.title ?? "").toLowerCase() === "floor" ? g`
          <path
            d=${this._spiral(t.x + 14, t.y + t.h / 2)}
            fill="none"
            stroke=${r}
            stroke-width="1.5"
            stroke-linecap="round"
          />
        ` : g`
        ${[0, 5, 10].map(
        (n) => g`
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
    return t.kind === "boiler" && t.on ? g`
        <circle cx=${t.x + t.w - 14} cy=${t.y + 14} r="4" fill=${ye} />
      ` : h;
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
        return g`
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
          ${t.sub ? g`
                  <text
                    x=${t.x + t.w / 2}
                    y=${t.y + 55}
                    font-size="9"
                    text-anchor="middle"
                    class="muted"
                  >
                    ${t.sub}
                  </text>
                ` : h}
        `;
      case "pump":
        return g`
          <text x=${t.x + 22} y=${t.y - 2} font-size="9" class="muted">
            pump
          </text>
          <text x=${t.x + 22} y=${t.y + 10} font-size="9">
            ${t.value ?? (t.on ? "on" : "off")}
          </text>
          ${t.sub ? g`
                  <text x=${t.x + 22} y=${t.y + 21} font-size="8" class="muted">
                    ${t.sub}
                  </text>
                ` : h}
        `;
      case "mixer":
        return g`
          <text x=${t.x + 20} y=${t.y - 3} font-size="9">
            ${t.value ?? ""}
          </text>
          <text x=${t.x + 20} y=${t.y + 8} font-size="9" class="muted">
            ${t.sub ?? ""}
          </text>
        `;
      case "emitter":
        return g`
          <text x=${t.x + 28} y=${t.y + 16} font-size="8" class="muted">
            ${(t.title ?? "").toUpperCase()}
          </text>
          <text x=${t.x + 28} y=${t.y + 32} font-size="11" font-weight="600">
            ${t.value ?? "—"}
          </text>
          ${t.sub ? g`
                  <text x=${t.x + 28} y=${t.y + 43} font-size="8" class="muted">
                    ${t.sub}
                  </text>
                ` : h}
        `;
      default:
        return g`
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
          ${t.sub ? g`
                  <text
                    x=${t.x + 8}
                    y=${t.y + 57}
                    font-size="9"
                    class="muted"
                    text-anchor="start"
                  >
                    ${t.sub}
                  </text>
                ` : h}
          ${(t.badges ?? []).map(
          (e, i) => g`
                <rect
                  x=${t.x + t.w - 30 + i * 10}
                  y=${t.y + t.h - 20}
                  width="8"
                  height="10"
                  rx="2"
                  fill=${e.on ? xe.on : "transparent"}
                  stroke=${e.on ? xe.on : "var(--divider-color)"}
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
                ${i.note && i.note !== i.label ? y`<div class="tip-note">${i.note}</div>` : h}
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
it.styles = Jt`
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
Z([
  st({ attribute: !1 })
], it.prototype, "config", 2);
Z([
  It()
], it.prototype, "_payload", 2);
Z([
  It()
], it.prototype, "_error", 2);
Z([
  It()
], it.prototype, "_tip", 2);
it = Z([
  te(mt)
], it);
let Ut = class extends q {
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
      ...this.config ?? { type: `custom:${mt}` }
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
Ut.styles = Jt`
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
Z([
  st({ attribute: !1 })
], Ut.prototype, "hass", 2);
Z([
  st({ attribute: !1 })
], Ut.prototype, "config", 2);
Ut = Z([
  te(wi)
], Ut);
function bs() {
  window.customCards = window.customCards || [], !window.customCards.some((t) => t.type === mt) && window.customCards.push({
    type: mt,
    name: "Multi2Zone Heating Diagram",
    description: "Hydraulic schematic of the heating system with live temperatures and hover detail.",
    preview: !1,
    documentationURL: "https://github.com/gume/multi2zone-heating-card"
  });
}
bs();
function pi(t, e) {
  var r;
  const i = (r = t == null ? void 0 : t.attributes) == null ? void 0 : r[e], s = typeof i == "number" ? i : Number(i);
  return Number.isFinite(s) ? s : void 0;
}
function ui(t, e) {
  return e ? `${t.toFixed(1)} ${e}` : `${t.toFixed(1)}°`;
}
function ws(t, e, i) {
  return [
    e == null ? void 0 : e.climate,
    t.request_kind === "climate" ? t.request_entity_id : void 0,
    `climate.${zt(t.id)}`,
    `climate.${zt(t.name)}`
  ].filter((r) => !!r).find((r) => i(r) !== void 0);
}
function ks(t, e, i, s = "°C") {
  const r = ws(t, e, i), n = r === void 0 ? void 0 : i(r), o = pi(n, "current_temperature"), d = pi(n, "temperature"), l = e == null ? void 0 : e.temperature, f = l === void 0 ? void 0 : i(l);
  return {
    temperature: o !== void 0 ? ui(o, s) : f === void 0 ? void 0 : w(f),
    setpoint: d === void 0 ? void 0 : ui(d, s),
    entityId: o !== void 0 ? r : f === void 0 ? void 0 : l,
    setpointEntityId: d === void 0 ? void 0 : r
  };
}
const ki = "0.3.12";
var As = Object.defineProperty, Es = Object.getOwnPropertyDescriptor, rt = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? Es(e, i) : e, n = t.length - 1, o; n >= 0; n--)
    (o = t[n]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && As(e, i, r), r;
};
const Cs = "multi2zone_heating_updated", Ss = "multi2zone_heating/system", Rt = "multi2zone-heating-card", Ai = "multi2zone-heating-card-editor";
let $t = class extends q {
  constructor() {
    super(...arguments), this._loading = !1, this._pending = !1, this._lookup = (t) => {
      var n, o, d;
      const e = (n = this._hass) == null ? void 0 : n.states[t];
      if (!e)
        return;
      const i = (o = e.attributes) == null ? void 0 : o.unit_of_measurement, s = (d = e.attributes) == null ? void 0 : d.friendly_name;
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
      throw new Error("Multi2Zone card configuration is required");
    this.config = t, this._hass && !this._unsub && this._subscribe();
  }
  getCardSize() {
    return 8;
  }
  static getConfigElement() {
    return document.createElement(Ai);
  }
  static getStubConfig() {
    return { type: `custom:${Rt}` };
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
        Cs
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
          type: Ss,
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
  _temperatureUnit() {
    var t, e, i;
    return ((i = (e = (t = this._hass) == null ? void 0 : t.config) == null ? void 0 : e.unit_system) == null ? void 0 : i.temperature) ?? "°C";
  }
  /** Open the device page of a room, a circuit or the system itself. */
  _openDevice(t) {
    t && (history.pushState(null, "", `/config/devices/device/${t}`), window.dispatchEvent(
      new CustomEvent("location-changed", { bubbles: !0, composed: !0 })
    ));
  }
  _activate(t, e) {
    t.key !== "Enter" && t.key !== " " || (t.preventDefault(), this._openDevice(e));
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
            <div
              class="title ${t.device_id ? "linked" : ""}"
              role=${t.device_id ? "link" : h}
              tabindex=${t.device_id ? 0 : h}
              title=${t.device_id ? "Open the system in Home Assistant" : h}
              @click=${() => this._openDevice(t.device_id)}
              @keydown=${(i) => this._activate(i, t.device_id)}
            >
              ${((e = this.config) == null ? void 0 : e.title) ?? t.name}
            </div>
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
          ${e.inhibited ? this._chip(`inhibited: ${e.inhibit_reason}`, "bad") : h}
          ${e.unexpected_on ? this._chip("unexpected on", "warn") : h}
          ${e.health_ok ? h : this._chip("unhealthy", "bad")}
        </div>
      </section>
    ` : h;
  }
  _renderCircuits(t) {
    return !t.circuits.length && !t.external_circuits.length ? h : y`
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
      <div
        class="circuit ${t.device_id ? "linked" : ""}"
        role=${t.device_id ? "link" : h}
        tabindex=${t.device_id ? 0 : h}
        title=${t.device_id ? "Open the circuit in Home Assistant" : h}
        @click=${() => this._openDevice(t.device_id)}
        @keydown=${(e) => this._activate(e, t.device_id)}
      >
        <div class="circuit-name">
          <span>${t.name}</span>
          ${this._chip(t.state ?? "unknown", this._tone(t.state))}
        </div>
        <div class="badges">
          ${this._chip(`demand ${this._onOff(t.demand)}`, t.demand ? "active" : "idle")}
          ${this._chip(`active ${this._onOff(t.active)}`, t.active ? "active" : "idle")}
          ${t.overrun ? this._chip("overrun", "warn") : h}
          ${t.external_overrun ? this._chip("external overrun", "warn") : h}
          ${t.healthy === !1 ? this._chip("unhealthy", "bad") : h}
          ${t.parity && t.parity !== "none" ? this._chip(t.parity, "warn") : h}
        </div>
      </div>
    `;
  }
  _renderExternalCircuit(t) {
    return y`
      <div
        class="circuit external ${t.device_id ? "linked" : ""}"
        role=${t.device_id ? "link" : h}
        tabindex=${t.device_id ? 0 : h}
        title=${t.device_id ? "Open the circuit in Home Assistant" : h}
        @click=${() => this._openDevice(t.device_id)}
        @keydown=${(e) => this._activate(e, t.device_id)}
      >
        <div class="circuit-name">
          <span>${t.name}</span>
          ${this._chip(t.on ? "on" : "off", t.on ? "active" : "idle")}
        </div>
        <div class="badges">
          ${this._chip("external / read-only", "idle")}
          ${t.available === !1 ? this._chip("unavailable", "bad") : h}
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
    var i, s;
    const e = ks(
      t,
      (s = (i = this.config) == null ? void 0 : i.rooms) == null ? void 0 : s[t.id],
      this._lookup,
      this._temperatureUnit()
    );
    return y`
      <div
        class="room ${t.state ?? ""} ${t.device_id ? "linked" : ""}"
        role=${t.device_id ? "link" : h}
        tabindex=${t.device_id ? 0 : h}
        title=${t.device_id ? "Open the room in Home Assistant" : h}
        @click=${() => this._openDevice(t.device_id)}
        @keydown=${(r) => this._activate(r, t.device_id)}
      >
        <div class="room-head">
          <span class="room-name">${t.name}</span>
          ${e.temperature ? y`<span class="room-temp">${e.temperature}</span>` : h}
          ${this._chip(t.state ?? "unknown", this._tone(t.state))}
        </div>
        <div class="badges">
          ${this._chip(`demand ${this._onOff(t.demand)}`, t.demand ? "active" : "idle")}
          ${this._chip(`heat ${this._onOff(t.heating)}`, t.heating ? "active" : "idle")}
          ${e.setpoint ? this._chip(`set ${e.setpoint}`, "idle") : h}
          ${t.gates.length > 1 ? h : this._chip(
      `gate ${t.gate_open ? "open" : "closed"}`,
      t.gate_open ? "warn" : "idle"
    )}
          ${t.inhibit ? this._chip(`inhibit: ${t.inhibit_reason}`, "bad") : h}
          ${t.parity ? this._chip(`parity: ${t.parity_reason}`, "warn") : h}
          ${t.gate_fault ? this._chip("gate fault", "warn") : h}
        </div>
        ${this._renderGates(t)}
        <div class="controls" @click=${(r) => r.stopPropagation()}>
          <label>
            Enabled
            <ha-switch
              .checked=${t.enabled}
              @change=${(r) => this._toggle(t.entities.heating, r)}
            ></ha-switch>
          </label>
          <label>
            Inhibit
            <ha-switch
              .checked=${t.inhibit ?? !1}
              @change=${(r) => this._toggle(t.entities.inhibition, r)}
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
    ` : h;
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
$t.styles = Jt`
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
rt([
  st({ attribute: !1 })
], $t.prototype, "config", 2);
rt([
  It()
], $t.prototype, "_payload", 2);
rt([
  It()
], $t.prototype, "_error", 2);
$t = rt([
  te(Rt)
], $t);
let Ht = class extends q {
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
    const i = e.target.value.trim(), s = { ...this.config ?? { type: `custom:${Rt}` } };
    i ? s[t] = i : delete s[t], this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: s },
        bubbles: !0,
        composed: !0
      })
    );
  }
};
Ht.styles = Jt`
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
rt([
  st({ attribute: !1 })
], Ht.prototype, "hass", 2);
rt([
  st({ attribute: !1 })
], Ht.prototype, "config", 2);
Ht = rt([
  te(Ai)
], Ht);
window.customCards = window.customCards || [];
window.customCards.push({
  type: Rt,
  name: "Multi2Zone Heating",
  description: "Topology, demand, inhibition and parity for a Multi2Zone heating system.",
  preview: !1,
  documentationURL: "https://github.com/gume/multi2zone-heating-card"
});
window.multi2zoneHeatingCard = ki;
console.info(
  `%c MULTI2ZONE %c ${ki} %c ${Rt}, ${mt}`,
  "color: white; background: #2e7d32; font-weight: 700;",
  "color: #2e7d32; background: white; font-weight: 700;",
  "color: #6b7a8c; font-weight: 400;"
);
export {
  $t as Multi2ZoneHeatingCard,
  Ht as Multi2ZoneHeatingCardEditor
};
//# sourceMappingURL=multi2zone-heating-card.js.map
