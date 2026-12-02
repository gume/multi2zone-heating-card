/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const jt = globalThis, ve = jt.ShadowRoot && (jt.ShadyCSS === void 0 || jt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ye = Symbol(), Ie = /* @__PURE__ */ new WeakMap();
let ai = class {
  constructor(e, i, s) {
    if (this._$cssResult$ = !0, s !== ye) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = i;
  }
  get styleSheet() {
    let e = this.o;
    const i = this.t;
    if (ve && e === void 0) {
      const s = i !== void 0 && i.length === 1;
      s && (e = Ie.get(i)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && Ie.set(i, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Ei = (t) => new ai(typeof t == "string" ? t : t + "", void 0, ye), Zt = (t, ...e) => {
  const i = t.length === 1 ? t[0] : e.reduce((s, r, n) => s + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + t[n + 1], t[0]);
  return new ai(i, t, ye);
}, Ai = (t, e) => {
  if (ve) t.adoptedStyleSheets = e.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of e) {
    const s = document.createElement("style"), r = jt.litNonce;
    r !== void 0 && s.setAttribute("nonce", r), s.textContent = i.cssText, t.appendChild(s);
  }
}, Re = ve ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let i = "";
  for (const s of e.cssRules) i += s.cssText;
  return Ei(i);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Ci, defineProperty: Si, getOwnPropertyDescriptor: Oi, getOwnPropertyNames: Mi, getOwnPropertySymbols: Pi, getPrototypeOf: Ti } = Object, W = globalThis, De = W.trustedTypes, zi = De ? De.emptyScript : "", ae = W.reactiveElementPolyfillSupport, kt = (t, e) => t, Ft = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? zi : null;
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
} }, ge = (t, e) => !Ci(t, e), Le = { attribute: !0, type: String, converter: Ft, reflect: !1, useDefault: !1, hasChanged: ge };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), W.litPropertyMetadata ?? (W.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let lt = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, i = Le) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(e, i), !i.noAccessor) {
      const s = Symbol(), r = this.getPropertyDescriptor(e, s, i);
      r !== void 0 && Si(this.prototype, e, r);
    }
  }
  static getPropertyDescriptor(e, i, s) {
    const { get: r, set: n } = Oi(this.prototype, e) ?? { get() {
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
    return this.elementProperties.get(e) ?? Le;
  }
  static _$Ei() {
    if (this.hasOwnProperty(kt("elementProperties"))) return;
    const e = Ti(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(kt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(kt("properties"))) {
      const i = this.properties, s = [...Mi(i), ...Pi(i)];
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
      for (const r of s) i.unshift(Re(r));
    } else e !== void 0 && i.push(Re(e));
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
    return Ai(e, this.constructor.elementStyles), e;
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
      const o = (((n = s.converter) == null ? void 0 : n.toAttribute) !== void 0 ? s.converter : Ft).toAttribute(i, s.type);
      this._$Em = e, o == null ? this.removeAttribute(r) : this.setAttribute(r, o), this._$Em = null;
    }
  }
  _$AK(e, i) {
    var n, o;
    const s = this.constructor, r = s._$Eh.get(e);
    if (r !== void 0 && this._$Em !== r) {
      const a = s.getPropertyOptions(r), c = typeof a.converter == "function" ? { fromAttribute: a.converter } : ((n = a.converter) == null ? void 0 : n.fromAttribute) !== void 0 ? a.converter : Ft;
      this._$Em = r;
      const u = c.fromAttribute(i, a.type);
      this[r] = u ?? ((o = this._$Ej) == null ? void 0 : o.get(r)) ?? u, this._$Em = null;
    }
  }
  requestUpdate(e, i, s, r = !1, n) {
    var o;
    if (e !== void 0) {
      const a = this.constructor;
      if (r === !1 && (n = this[e]), s ?? (s = a.getPropertyOptions(e)), !((s.hasChanged ?? ge)(n, i) || s.useDefault && s.reflect && n === ((o = this._$Ej) == null ? void 0 : o.get(e)) && !this.hasAttribute(a._$Eu(e, s)))) return;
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
        const { wrapped: a } = o, c = this[n];
        a !== !0 || this._$AL.has(n) || c === void 0 || this.C(n, void 0, o, c);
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
lt.elementStyles = [], lt.shadowRootOptions = { mode: "open" }, lt[kt("elementProperties")] = /* @__PURE__ */ new Map(), lt[kt("finalized")] = /* @__PURE__ */ new Map(), ae == null || ae({ ReactiveElement: lt }), (W.reactiveElementVersions ?? (W.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Et = globalThis, Be = (t) => t, Wt = Et.trustedTypes, je = Wt ? Wt.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, li = "$lit$", F = `lit$${Math.random().toFixed(9).slice(2)}$`, ci = "?" + F, Ui = `<${ci}>`, Q = document, At = () => Q.createComment(""), Ct = (t) => t === null || typeof t != "object" && typeof t != "function", xe = Array.isArray, Hi = (t) => xe(t) || typeof (t == null ? void 0 : t[Symbol.iterator]) == "function", le = `[ 	
\f\r]`, gt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Fe = /-->/g, We = />/g, G = RegExp(`>|${le}(?:([^\\s"'>=/]+)(${le}*=${le}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ye = /'/g, qe = /"/g, di = /^(?:script|style|textarea|title)$/i, hi = (t) => (e, ...i) => ({ _$litType$: t, strings: e, values: i }), g = hi(1), y = hi(2), dt = Symbol.for("lit-noChange"), d = Symbol.for("lit-nothing"), Ze = /* @__PURE__ */ new WeakMap(), K = Q.createTreeWalker(Q, 129);
function pi(t, e) {
  if (!xe(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return je !== void 0 ? je.createHTML(e) : e;
}
const Ni = (t, e) => {
  const i = t.length - 1, s = [];
  let r, n = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = gt;
  for (let a = 0; a < i; a++) {
    const c = t[a];
    let u, f, _ = -1, A = 0;
    for (; A < c.length && (o.lastIndex = A, f = o.exec(c), f !== null); ) A = o.lastIndex, o === gt ? f[1] === "!--" ? o = Fe : f[1] !== void 0 ? o = We : f[2] !== void 0 ? (di.test(f[2]) && (r = RegExp("</" + f[2], "g")), o = G) : f[3] !== void 0 && (o = G) : o === G ? f[0] === ">" ? (o = r ?? gt, _ = -1) : f[1] === void 0 ? _ = -2 : (_ = o.lastIndex - f[2].length, u = f[1], o = f[3] === void 0 ? G : f[3] === '"' ? qe : Ye) : o === qe || o === Ye ? o = G : o === Fe || o === We ? o = gt : (o = G, r = void 0);
    const M = o === G && t[a + 1].startsWith("/>") ? " " : "";
    n += o === gt ? c + Ui : _ >= 0 ? (s.push(u), c.slice(0, _) + li + c.slice(_) + F + M) : c + F + (_ === -2 ? a : M);
  }
  return [pi(t, n + (t[i] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class St {
  constructor({ strings: e, _$litType$: i }, s) {
    let r;
    this.parts = [];
    let n = 0, o = 0;
    const a = e.length - 1, c = this.parts, [u, f] = Ni(e, i);
    if (this.el = St.createElement(u, s), K.currentNode = this.el.content, i === 2 || i === 3) {
      const _ = this.el.content.firstChild;
      _.replaceWith(..._.childNodes);
    }
    for (; (r = K.nextNode()) !== null && c.length < a; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const _ of r.getAttributeNames()) if (_.endsWith(li)) {
          const A = f[o++], M = r.getAttribute(_).split(F), N = /([.?@])?(.*)/.exec(A);
          c.push({ type: 1, index: n, name: N[2], strings: M, ctor: N[1] === "." ? Ri : N[1] === "?" ? Di : N[1] === "@" ? Li : Vt }), r.removeAttribute(_);
        } else _.startsWith(F) && (c.push({ type: 6, index: n }), r.removeAttribute(_));
        if (di.test(r.tagName)) {
          const _ = r.textContent.split(F), A = _.length - 1;
          if (A > 0) {
            r.textContent = Wt ? Wt.emptyScript : "";
            for (let M = 0; M < A; M++) r.append(_[M], At()), K.nextNode(), c.push({ type: 2, index: ++n });
            r.append(_[A], At());
          }
        }
      } else if (r.nodeType === 8) if (r.data === ci) c.push({ type: 2, index: n });
      else {
        let _ = -1;
        for (; (_ = r.data.indexOf(F, _ + 1)) !== -1; ) c.push({ type: 7, index: n }), _ += F.length - 1;
      }
      n++;
    }
  }
  static createElement(e, i) {
    const s = Q.createElement("template");
    return s.innerHTML = e, s;
  }
}
function ht(t, e, i = t, s) {
  var o, a;
  if (e === dt) return e;
  let r = s !== void 0 ? (o = i._$Co) == null ? void 0 : o[s] : i._$Cl;
  const n = Ct(e) ? void 0 : e._$litDirective$;
  return (r == null ? void 0 : r.constructor) !== n && ((a = r == null ? void 0 : r._$AO) == null || a.call(r, !1), n === void 0 ? r = void 0 : (r = new n(t), r._$AT(t, i, s)), s !== void 0 ? (i._$Co ?? (i._$Co = []))[s] = r : i._$Cl = r), r !== void 0 && (e = ht(t, r._$AS(t, e.values), r, s)), e;
}
class Ii {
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
    const { el: { content: i }, parts: s } = this._$AD, r = ((e == null ? void 0 : e.creationScope) ?? Q).importNode(i, !0);
    K.currentNode = r;
    let n = K.nextNode(), o = 0, a = 0, c = s[0];
    for (; c !== void 0; ) {
      if (o === c.index) {
        let u;
        c.type === 2 ? u = new Pt(n, n.nextSibling, this, e) : c.type === 1 ? u = new c.ctor(n, c.name, c.strings, this, e) : c.type === 6 && (u = new Bi(n, this, e)), this._$AV.push(u), c = s[++a];
      }
      o !== (c == null ? void 0 : c.index) && (n = K.nextNode(), o++);
    }
    return K.currentNode = Q, r;
  }
  p(e) {
    let i = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, i), i += s.strings.length - 2) : s._$AI(e[i])), i++;
  }
}
class Pt {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, i, s, r) {
    this.type = 2, this._$AH = d, this._$AN = void 0, this._$AA = e, this._$AB = i, this._$AM = s, this.options = r, this._$Cv = (r == null ? void 0 : r.isConnected) ?? !0;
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
    e = ht(this, e, i), Ct(e) ? e === d || e == null || e === "" ? (this._$AH !== d && this._$AR(), this._$AH = d) : e !== this._$AH && e !== dt && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Hi(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== d && Ct(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Q.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var n;
    const { values: i, _$litType$: s } = e, r = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = St.createElement(pi(s.h, s.h[0]), this.options)), s);
    if (((n = this._$AH) == null ? void 0 : n._$AD) === r) this._$AH.p(i);
    else {
      const o = new Ii(r, this), a = o.u(this.options);
      o.p(i), this.T(a), this._$AH = o;
    }
  }
  _$AC(e) {
    let i = Ze.get(e.strings);
    return i === void 0 && Ze.set(e.strings, i = new St(e)), i;
  }
  k(e) {
    xe(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let s, r = 0;
    for (const n of e) r === i.length ? i.push(s = new Pt(this.O(At()), this.O(At()), this, this.options)) : s = i[r], s._$AI(n), r++;
    r < i.length && (this._$AR(s && s._$AB.nextSibling, r), i.length = r);
  }
  _$AR(e = this._$AA.nextSibling, i) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, i); e !== this._$AB; ) {
      const r = Be(e).nextSibling;
      Be(e).remove(), e = r;
    }
  }
  setConnected(e) {
    var i;
    this._$AM === void 0 && (this._$Cv = e, (i = this._$AP) == null || i.call(this, e));
  }
}
class Vt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, i, s, r, n) {
    this.type = 1, this._$AH = d, this._$AN = void 0, this.element = e, this.name = i, this._$AM = r, this.options = n, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = d;
  }
  _$AI(e, i = this, s, r) {
    const n = this.strings;
    let o = !1;
    if (n === void 0) e = ht(this, e, i, 0), o = !Ct(e) || e !== this._$AH && e !== dt, o && (this._$AH = e);
    else {
      const a = e;
      let c, u;
      for (e = n[0], c = 0; c < n.length - 1; c++) u = ht(this, a[s + c], i, c), u === dt && (u = this._$AH[c]), o || (o = !Ct(u) || u !== this._$AH[c]), u === d ? e = d : e !== d && (e += (u ?? "") + n[c + 1]), this._$AH[c] = u;
    }
    o && !r && this.j(e);
  }
  j(e) {
    e === d ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Ri extends Vt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === d ? void 0 : e;
  }
}
class Di extends Vt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== d);
  }
}
class Li extends Vt {
  constructor(e, i, s, r, n) {
    super(e, i, s, r, n), this.type = 5;
  }
  _$AI(e, i = this) {
    if ((e = ht(this, e, i, 0) ?? d) === dt) return;
    const s = this._$AH, r = e === d && s !== d || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, n = e !== d && (s === d || r);
    r && this.element.removeEventListener(this.name, this, s), n && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var i;
    typeof this._$AH == "function" ? this._$AH.call(((i = this.options) == null ? void 0 : i.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Bi {
  constructor(e, i, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    ht(this, e);
  }
}
const ce = Et.litHtmlPolyfillSupport;
ce == null || ce(St, Pt), (Et.litHtmlVersions ?? (Et.litHtmlVersions = [])).push("3.3.3");
const ji = (t, e, i) => {
  const s = (i == null ? void 0 : i.renderBefore) ?? e;
  let r = s._$litPart$;
  if (r === void 0) {
    const n = (i == null ? void 0 : i.renderBefore) ?? null;
    s._$litPart$ = r = new Pt(e.insertBefore(At(), n), n, void 0, i ?? {});
  }
  return r._$AI(t), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const J = globalThis;
class Y extends lt {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ji(i, this.renderRoot, this.renderOptions);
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
    return dt;
  }
}
var oi;
Y._$litElement$ = !0, Y.finalized = !0, (oi = J.litElementHydrateSupport) == null || oi.call(J, { LitElement: Y });
const de = J.litElementPolyfillSupport;
de == null || de({ LitElement: Y });
(J.litElementVersions ?? (J.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Gt = (t) => (e, i) => {
  i !== void 0 ? i.addInitializer(() => {
    customElements.define(t, e);
  }) : customElements.define(t, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Fi = { attribute: !0, type: String, converter: Ft, reflect: !1, hasChanged: ge }, Wi = (t = Fi, e, i) => {
  const { kind: s, metadata: r } = i;
  let n = globalThis.litPropertyMetadata.get(r);
  if (n === void 0 && globalThis.litPropertyMetadata.set(r, n = /* @__PURE__ */ new Map()), s === "setter" && ((t = Object.create(t)).wrapped = !0), n.set(i.name, t), s === "accessor") {
    const { name: o } = i;
    return { set(a) {
      const c = e.get.call(this);
      e.set.call(this, a), this.requestUpdate(o, c, t, !0, a);
    }, init(a) {
      return a !== void 0 && this.C(o, void 0, t, a), a;
    } };
  }
  if (s === "setter") {
    const { name: o } = i;
    return function(a) {
      const c = this[o];
      e.call(this, a), this.requestUpdate(o, c, t, !0, a);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function et(t) {
  return (e, i) => typeof i == "object" ? Wi(t, e, i) : ((s, r, n) => {
    const o = r.hasOwnProperty(n);
    return r.constructor.createProperty(n, s), o ? Object.getOwnPropertyDescriptor(r, n) : void 0;
  })(t, e, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function Tt(t) {
  return et({ ...t, state: !0, attribute: !1 });
}
const B = 26, he = 320, Ve = 170, Ge = 64, pe = 18, Xe = 120, Yi = 64, j = 112, X = 120, qi = 30, Zi = 44, ue = 96, Ke = 48, Vi = 176, Gi = 196, Xi = 112, Je = 64, Ki = 138, Ji = 198, Lt = 260, fe = 80, Qi = 34;
function Yt(t) {
  return t.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
}
function Qe(t) {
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
function E(t) {
  return t == null ? "—" : t ? "on" : "off";
}
function $e(t) {
  const e = typeof t == "number" ? t : Number(t);
  if (Number.isFinite(e))
    return `${e.toFixed(1)} °C`;
}
function x(t) {
  if (!t)
    return "—";
  const e = Number(t.state), i = t.state.trim() !== "" && Number.isFinite(e) ? e.toFixed(Math.abs(e) >= 100 ? 0 : 1) : t.state;
  return t.unit ? `${i} ${t.unit}` : i;
}
function xt(t) {
  if (!t)
    return;
  const e = Number(t.state);
  return Number.isFinite(e) ? e : void 0;
}
function qt(t, e) {
  var r;
  const i = (r = t == null ? void 0 : t.attributes) == null ? void 0 : r[e], s = typeof i == "number" ? i : Number(i);
  return Number.isFinite(s) ? s : void 0;
}
function ti(t, e) {
  var s;
  const i = (s = t == null ? void 0 : t.attributes) == null ? void 0 : s[e];
  return typeof i == "string" && i ? i : void 0;
}
function ct(t, e, i = [], s = "") {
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
    const c = a.name || o;
    n.push({
      label: s && c.startsWith(s) ? c.slice(s.length) : c,
      value: x(a),
      note: o
    });
  }
  return n;
}
function ei(t) {
  const e = xt(t);
  if (e !== void 0)
    return (t == null ? void 0 : t.unit) === "%" ? e : e * 100;
}
const ts = [
  [15, [247, 196, 186]],
  [25, [240, 158, 142]],
  [35, [224, 110, 92]],
  [45, [196, 58, 46]],
  [60, [138, 24, 18]]
], es = [
  [15, [24, 48, 92]],
  [25, [38, 76, 138]],
  [35, [70, 120, 184]],
  [45, [118, 168, 218]],
  [60, [180, 214, 240]]
];
function ui(t, e, i) {
  const s = t[0], r = t[t.length - 1], n = e === void 0 || !Number.isFinite(e) ? i : e, o = Math.min(r[0], Math.max(s[0], n));
  for (let a = 1; a < t.length; a += 1) {
    const [c, u] = t[a], [f, _] = t[a - 1];
    if (o <= c) {
      const A = c === f ? 0 : (o - f) / (c - f);
      return `rgb(${_.map(
        (N, R) => Math.round(N + (u[R] - N) * A)
      ).join(", ")})`;
    }
  }
  return `rgb(${r[1].join(", ")})`;
}
function bt(t) {
  return ui(ts, t, 40);
}
function wt(t) {
  return ui(es, t, 40);
}
function be(t, e, i) {
  const s = [
    e == null ? void 0 : e.climate,
    `climate.${Yt(t.id)}`,
    `climate.${Yt(t.name)}`
  ].filter(Boolean);
  for (const r of s) {
    const n = i(r);
    if (n)
      return { entityId: r, live: n };
  }
}
function is(t, e, i) {
  const s = be(t, e, i);
  return $e(qt(s == null ? void 0 : s.live, "current_temperature")) ?? fi(e, i);
}
function fi(t, e) {
  if (t != null && t.temperature)
    return x(e(t.temperature));
  for (const i of (t == null ? void 0 : t.entities) ?? []) {
    const s = e(i);
    if (s && (s.unit === "°C" || s.unit === "°F"))
      return x(s);
  }
}
function ss(t, e, i) {
  const s = be(t, e, i), r = qt(s == null ? void 0 : s.live, "temperature");
  return r === void 0 ? void 0 : `set ${r.toFixed(1)} °C`;
}
function ii(t, e) {
  for (const i of t ?? []) {
    const s = e(i);
    if (s && s.unit === "kW")
      return x(s);
  }
}
function rs(t, e, i, s) {
  const r = [
    {
      title: "Decision",
      facts: [
        { label: "state", value: t.state },
        { label: "mode", value: t.mode },
        { label: "demand", value: E(t.demand) },
        { label: "desired", value: E(t.desired_on) },
        { label: "active", value: E(t.active) },
        { label: "external on", value: E(t.external_on) },
        { label: "inhibited", value: t.inhibited ? t.inhibit_reason : "no" },
        { label: "unexpected on", value: E(t.unexpected_on) },
        {
          label: "health",
          value: t.health_ok ? "ok" : t.health_reason || "fault"
        }
      ]
    }
  ], n = ct(i, e, [], s);
  return n.length && r.push({ title: "Sensors", facts: n }), r;
}
function ns(t, e, i) {
  var Ae, Ce, Se;
  const s = [], r = [], n = [], o = [], a = [], c = (l) => {
    var $;
    return (($ = e.circuits) == null ? void 0 : $[l]) ?? {};
  }, u = (l) => l.trim().toLowerCase().replace(/[^a-z0-9]+/g, ""), f = e.rooms ?? {}, _ = /* @__PURE__ */ new Map();
  for (const [l, $] of Object.entries(f))
    _.set(u(l), $), $ != null && $.name && _.set(u($.name), $);
  const A = /* @__PURE__ */ new Set(), M = (l, $) => {
    const w = f[l] ?? ($ ? _.get(u($)) : void 0);
    return w && A.add(w), w;
  }, N = (l, $) => M(l, $), R = /* @__PURE__ */ new Map();
  for (const l of t.rooms) {
    const $ = R.get(l.circuit_id) ?? [];
    $.push(l), R.set(l.circuit_id, $);
  }
  for (const l of R.values())
    l.sort(($, w) => $.name.localeCompare(w.name));
  const Ut = [
    ...t.circuits.map((l) => ({
      id: l.id,
      name: l.name,
      external: !1,
      circuit: l,
      rooms: R.get(l.id) ?? [],
      externalRoomIds: c(l.id).rooms ?? []
    })),
    ...t.external_circuits.map((l) => ({
      id: l.id,
      name: l.name,
      external: !0,
      externalCircuit: l,
      rooms: R.get(l.id) ?? [],
      externalRoomIds: c(l.id).rooms ?? []
    }))
  ], vi = new Set(Ut.map((l) => l.id));
  for (const [l, $] of R)
    vi.has(l) || Ut.push({
      id: l,
      name: l,
      external: !1,
      rooms: $,
      externalRoomIds: []
    });
  const yi = Math.max(1, Ut.length), ft = B * 2 + yi * he, P = ft / 2, Xt = {
    points: [
      [B, j],
      [ft - B, j]
    ],
    kind: "supply",
    live: !1,
    width: 3.5
  }, Kt = {
    points: [
      [B, X],
      [ft - B, X]
    ],
    kind: "return",
    live: !1,
    width: 3.5
  };
  r.push(Xt, Kt);
  let Jt, Qt, we = !1;
  const C = t.boiler, _t = (Ae = e.heat_source) == null ? void 0 : Ae.entities;
  if (C) {
    const l = P - Ve / 2, w = ct(
      _t,
      i,
      [],
      e.entity_prefix
    ).find((v) => v.value.includes("°C"));
    s.push({
      key: "boiler",
      kind: "boiler",
      shape: "rect",
      x: l,
      y: pe,
      w: Ve,
      h: Ge,
      title: ((Ce = e.heat_source) == null ? void 0 : Ce.name) ?? "Boiler",
      value: w ? w.value.split(" · ")[0] : C.state,
      sub: `${C.state} · demand ${E(C.demand)}`,
      tone: Qe(C.state),
      on: !!C.active,
      entityId: t.entities.boiler_state ?? (_t && _t[0]) ?? void 0,
      groups: rs(
        C,
        i,
        _t,
        e.entity_prefix ?? ""
      )
    });
    const k = pe + Ge, D = (_t ?? []).map((v) => i(v)).filter((v) => (v == null ? void 0 : v.unit) === "°C").map((v) => xt(v)).find((v) => v !== void 0), T = bt(D), It = wt(D);
    r.push({
      points: [
        [P - 46, k],
        [P - 46, j]
      ],
      kind: "supply",
      live: !!C.active,
      width: 3.5,
      color: C.active ? T : void 0
    }), r.push({
      points: [
        [P + 46, k],
        [P + 46, X]
      ],
      kind: "return",
      live: !!C.active,
      width: 3.5,
      color: C.active ? It : void 0
    }), C.active && (n.push({
      key: "boiler-supply",
      points: [
        [P - 46, k],
        [P - 46, j]
      ],
      color: T,
      duration: 1.6
    }), n.push({
      key: "boiler-return",
      points: [
        [P + 46, X],
        [P + 46, k]
      ],
      color: It,
      duration: 1.6
    }));
  }
  const Ht = e.outdoor ?? [];
  if (Ht.length) {
    const l = i(Ht[0]), $ = ct(
      Ht,
      i,
      [],
      e.entity_prefix
    );
    s.push({
      key: "outdoor",
      kind: "outdoor",
      shape: "rect",
      x: ft - B - Xe,
      y: pe,
      w: Xe,
      h: Yi,
      title: "Outside",
      value: x(l),
      tone: "idle",
      entityId: Ht[0],
      groups: [{ title: "Outside", facts: $ }]
    });
  }
  let te = 0;
  Ut.forEach((l, $) => {
    const w = B + $ * he, k = w + qi, D = w + Zi, T = w + Vi, It = w + Gi, v = c(l.id), m = l.circuit, st = l.externalCircuit, S = l.external ? !!(st != null && st.on) : !!(m != null && m.active), gi = l.external ? (st == null ? void 0 : st.state) ?? null : (m == null ? void 0 : m.state) ?? null;
    a.push({
      x: w,
      w: he,
      title: l.name,
      external: l.external,
      live: S
    }), o.push({
      x: w + 6,
      y: j - 12,
      text: `${l.name}${l.external ? " · external" : ""}`,
      size: 10,
      anchor: "start",
      live: S
    });
    const rt = l.rooms.map((b) => ({
      room: b,
      key: b.id
    }));
    for (const b of l.externalRoomIds)
      rt.some((at) => at.key === b) || rt.push({ room: void 0, key: b });
    te = Math.max(te, rt.length);
    const Oe = rt.length > 0 ? Lt + (rt.length - 1) * fe + Je / 2 : Lt, nt = v.pump, mt = nt ? i(nt) : void 0, ie = (mt == null ? void 0 : mt.state) === "on", Me = v.flow ? i(v.flow) : void 0, Pe = v.flow ? x(Me) : void 0, I = v.flow_temp ? i(v.flow_temp) : void 0, Z = v.return_temp ? i(v.return_temp) : void 0, O = xt(I), V = xt(Z), xi = O !== void 0 && V !== void 0 && V > O, z = O !== void 0 && V !== void 0 ? Math.min(O, V) : O ?? V, se = z === void 0 ? x(Z) : `${z.toFixed(1)} °C`, Te = I ? `${x(I)}${z === void 0 ? "" : ` → ${se}`}` : Z ? `→ ${se}` : void 0, $t = nt ? ie : S, ot = bt(O ?? z), re = wt(z), ne = xt(Me), ze = ne !== void 0 && ne > 0 ? Math.min(2.6, Math.max(1, 12 / ne)) : 2.2;
    r.push({
      points: [
        [k, j],
        [k, Oe]
      ],
      kind: "supply",
      live: S,
      width: 3.5,
      color: S ? ot : void 0
    }), r.push({
      points: [
        [T, Oe],
        [T, X]
      ],
      kind: "return",
      live: S,
      width: 3.5,
      color: S ? re : void 0
    }), $t && (we = !0, O !== void 0 && (Jt = Math.max(Jt ?? O, O)), z !== void 0 && (Qt = Math.min(Qt ?? z, z)));
    const Ue = 168;
    I && o.push({
      x: k + 8,
      y: Ue,
      text: x(I),
      size: 11,
      anchor: "start",
      color: O !== void 0 ? bt(O) : void 0,
      bold: !0
    }), Z && o.push({
      x: T + 8,
      y: Ue,
      text: V !== void 0 && O !== void 0 && V > O ? `${x(Z)} (ignored)` : x(Z),
      size: 11,
      anchor: "start",
      color: z !== void 0 ? wt(z) : void 0,
      bold: !0
    });
    const Rt = l.external ? void 0 : v.switch ?? (m == null ? void 0 : m.switch_entity_id) ?? void 0, He = Rt ? i(Rt) : void 0, U = v.mixer;
    if (U && (U.position || U.temperature)) {
      const b = ei(i(U.position ?? "")), at = i(U.temperature ?? ""), vt = ei(i(U.target ?? "")), p = (h) => h === void 0 ? "—" : `${h.toFixed(0)} %`;
      s.push({
        key: `${l.id}-mixer`,
        kind: "mixer",
        shape: "circle",
        x: k,
        y: Ki,
        w: 0,
        h: 0,
        title: "Mixer",
        value: p(b),
        sub: x(at),
        tone: S ? "on" : "idle",
        on: S,
        opening: b === void 0 ? void 0 : Math.min(1, Math.max(0, b / 100)),
        fill: ot,
        entityId: U.position,
        groups: [
          {
            title: "Pulse mixer",
            facts: [
              { label: "position", value: p(b), note: U.position },
              { label: "target", value: p(vt), note: U.target },
              {
                label: "mixed",
                value: x(at),
                note: U.temperature
              }
            ]
          }
        ]
      });
    }
    s.push({
      key: `${l.id}-pump`,
      kind: "pump",
      shape: "circle",
      x: k,
      y: Ji,
      w: 0,
      h: 0,
      title: "Pump",
      value: Pe,
      sub: Te,
      tone: ie ? "on" : "idle",
      on: ie,
      entityId: nt,
      fill: ot,
      groups: [
        {
          title: "Pump",
          facts: [
            { label: "running", value: mt ? mt.state : "—" },
            { label: "flow", value: Pe ?? "—" },
            ...Te ? [
              {
                label: "flow temp",
                value: x(I),
                note: v.flow_temp
              },
              {
                label: "return temp",
                value: se,
                note: v.return_temp
              },
              ...xi ? [
                {
                  label: "return ignored",
                  value: `${x(Z)} above forward`
                }
              ] : []
            ] : [],
            ...nt ? [{ label: "entity", value: nt }] : [],
            ...v.flow ? [{ label: "flow entity", value: v.flow }] : [],
            ...ct(v.entities, i, [], e.entity_prefix)
          ]
        },
        {
          title: l.name,
          facts: [
            { label: "loop switch", value: He ? He.state : "—" },
            { label: "circuit", value: gi ?? "—" },
            { label: "demand", value: E(m == null ? void 0 : m.demand) },
            { label: "desired", value: E(m == null ? void 0 : m.desired_on) },
            { label: "active", value: E(m == null ? void 0 : m.active) },
            { label: "overrun", value: E(m == null ? void 0 : m.overrun) },
            { label: "external overrun", value: E(m == null ? void 0 : m.external_overrun) },
            { label: "healthy", value: E(m == null ? void 0 : m.healthy) },
            { label: "parity", value: (m == null ? void 0 : m.parity) ?? "—" },
            ...Rt ? [{ label: "switch entity", value: Rt }] : []
          ]
        }
      ]
    }), rt.forEach((b, at) => {
      const vt = Lt + at * fe, p = b.room, h = N(b.key, p == null ? void 0 : p.name), bi = (p == null ? void 0 : p.name) ?? (h == null ? void 0 : h.name) ?? b.key, L = vt + Ke / 2;
      if (r.push({
        points: [
          [k, L],
          [D, L]
        ],
        kind: "supply",
        live: S,
        width: 2,
        color: S ? ot : void 0
      }), r.push({
        points: [
          [D + ue, L],
          [T, L]
        ],
        kind: "return",
        live: S,
        width: 2,
        color: S ? re : void 0
      }), $t) {
        const oe = C ? P - 46 : k, ki = C ? P + 46 : T;
        n.push({
          key: `${l.id}-flow-${b.key}`,
          points: [
            [oe, j],
            [k, j],
            [k, L],
            [D, L]
          ],
          color: ot,
          duration: ze
        }), n.push({
          key: `${l.id}-return-${b.key}`,
          points: [
            [D + ue, L],
            [T, L],
            [T, X],
            [ki, X]
          ],
          color: re,
          duration: ze
        });
      }
      const yt = h != null && h.emitter ? i(h.emitter) : void 0;
      s.push({
        key: `${l.id}-emit-${b.key}`,
        kind: "emitter",
        shape: "rect",
        x: D,
        y: vt,
        w: ue,
        h: Ke,
        title: (h == null ? void 0 : h.emitter_label) ?? (l.external ? "floor" : "radiator"),
        // With no emitter sensor of its own, the reading that matters is the
        // water arriving from its loop: a floor slab has nothing to measure
        // anyway, and a dash tells nobody anything.
        value: h != null && h.emitter ? x(yt) : I ? x(I) : void 0,
        sub: ii(h == null ? void 0 : h.entities, i),
        tone: $t ? "on" : "idle",
        on: $t,
        fill: $t ? ot : void 0,
        entityId: h == null ? void 0 : h.emitter,
        groups: [
          {
            title: "Emitter",
            facts: [
              { label: "circuit", value: l.name },
              { label: "output", value: ii(h == null ? void 0 : h.entities, i) ?? "—" },
              ...h != null && h.emitter ? [] : [
                {
                  label: "forward (no emitter sensor)",
                  value: x(I),
                  note: v.flow_temp
                }
              ],
              ...h != null && h.emitter ? [
                {
                  label: (yt == null ? void 0 : yt.name) || "temperature",
                  value: `${x(yt)} · ${h.emitter}`
                }
              ] : [],
              ...ct(
                h == null ? void 0 : h.entities,
                i,
                [h == null ? void 0 : h.emitter],
                e.entity_prefix
              )
            ]
          }
        ]
      });
      const H = p ? be(p, h, i) : void 0, Dt = [];
      if (H) {
        const oe = [
          {
            label: "current",
            value: $e(qt(H.live, "current_temperature")) ?? "—"
          },
          {
            label: "target",
            value: $e(qt(H.live, "temperature")) ?? "—"
          },
          { label: "action", value: ti(H.live, "hvac_action") ?? "—" },
          { label: "mode", value: H.live.state },
          { label: "preset", value: ti(H.live, "preset_mode") ?? "—" },
          { label: "entity", value: H.entityId }
        ];
        Dt.push({ title: "Thermostat", facts: oe });
      }
      const wi = [
        { label: "state", value: (p == null ? void 0 : p.state) ?? "external" },
        { label: "request (thermostat)", value: E(p == null ? void 0 : p.request) },
        { label: "demand (plant)", value: E(p == null ? void 0 : p.demand) },
        { label: "heating", value: E(p == null ? void 0 : p.heating) },
        {
          label: "inhibit",
          value: p != null && p.inhibit ? p.inhibit_reason || "yes" : "no"
        },
        { label: "parity", value: p != null && p.parity ? p.parity_reason || "differs" : "ok" }
      ];
      Dt.push({ title: "Multi2Zone", facts: wi });
      const Ne = ct(
        h == null ? void 0 : h.entities,
        i,
        [h == null ? void 0 : h.emitter, h == null ? void 0 : h.climate, h == null ? void 0 : h.temperature],
        e.entity_prefix
      );
      Ne.length && Dt.push({ title: "Sensors", facts: Ne }), s.push({
        key: `${l.id}-room-${b.key}`,
        kind: "room",
        shape: "rect",
        x: It,
        y: vt,
        w: Xi,
        h: Je,
        title: bi,
        value: p ? is(p, h, i) : fi(h, i),
        sub: p ? ss(p, h, i) : void 0,
        badges: p ? [
          { letter: "R", on: !!p.request },
          { letter: "D", on: !!p.demand },
          { letter: "H", on: !!p.heating }
        ] : [],
        tone: Qe((p == null ? void 0 : p.state) ?? null),
        on: !!(p != null && p.heating),
        entityId: H == null ? void 0 : H.entityId,
        groups: Dt
      });
    });
  });
  const Nt = we || !!((Se = t.boiler) != null && Se.active);
  Xt.live = Nt, Kt.live = Nt, Xt.color = Nt ? bt(Jt) : void 0, Kt.color = Nt ? wt(Qt) : void 0;
  const ke = Lt + te * fe + B, ee = [], Ee = /* @__PURE__ */ new Set([
    ...(t.circuits ?? []).map((l) => l.id),
    ...(t.external_circuits ?? []).map((l) => l.id)
  ]);
  for (const l of Object.keys(e.circuits ?? {}))
    Ee.has(l) || ee.push(
      `circuits.${l}: the system has no circuit with that id. It reports ${[...Ee].join(", ") || "none"}.`
    );
  for (const [l, $] of Object.entries(e.rooms ?? {}))
    A.has($) || Object.values(e.circuits ?? {}).some(
      (k) => (k.rooms ?? []).includes(l)
    ) || ee.push(
      `rooms.${l}: no room with that id or name in the system, so this block does nothing.`
    );
  return {
    width: ft,
    height: ke + Qi,
    nodes: s,
    pipes: r,
    flows: n,
    labels: o,
    columns: a,
    legendY: ke,
    warnings: ee
  };
}
var os = Object.defineProperty, as = Object.getOwnPropertyDescriptor, q = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? as(e, i) : e, n = t.length - 1, o; n >= 0; n--)
    (o = t[n]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && os(e, i, r), r;
};
const ls = "multi2zone_heating_updated", cs = "multi2zone_heating/system", pt = "multi2zone-heating-diagram", _i = "multi2zone-heating-diagram-editor", _e = "#d2793a", Bt = "#8494a3", si = "#6f7a86", me = {
  on: "var(--success-color, #43a047)",
  warn: "var(--warning-color, #ffa000)",
  bad: "var(--error-color, #e53935)",
  off: "var(--secondary-text-color)",
  idle: "var(--secondary-text-color)"
};
let tt = class extends Y {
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
    return document.createElement(_i);
  }
  static getStubConfig() {
    return { type: `custom:${pt}` };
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
        ls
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
          type: cs,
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
    const r = s.clientWidth || s.getBoundingClientRect().width, n = s.clientHeight || s.getBoundingClientRect().height, o = t.offsetWidth, a = t.offsetHeight, c = 16;
    let u = e + c;
    u + o > r - 4 && (u = e - c - o), u = Math.max(4, Math.min(u, r - o - 4));
    let f = i + c;
    f + a > n - 4 && (f = i - c - a), f = Math.max(4, Math.min(f, n - a - 4)), t.style.left = `${u}px`, t.style.top = `${f}px`, t.style.visibility = "visible";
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
      return g`<ha-card><div class="error">${this._error}</div></ha-card>`;
    if (!this._payload || !this.config)
      return g`<ha-card><div class="loading">Loading Multi2Zone…</div></ha-card>`;
    const t = this._payload, e = ns(t, this.config, this._lookup), i = t.boiler;
    if (e.warnings.length && !this._warned) {
      this._warned = !0;
      for (const r of e.warnings)
        console.warn(`multi2zone-heating-diagram: ${r}`);
      const s = (r) => r.map((n) => `${n.id} (${n.name})`).join(", ") || "none";
      console.info(
        "multi2zone-heating-diagram: system reports circuits " + s(t.circuits) + (t.external_circuits.length ? ` · external ${s(t.external_circuits)}` : "") + " · rooms " + s(t.rooms)
      );
    }
    return g`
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
            ${i ? g`<span class="chip ${this._tone(i.state)}">
                  boiler ${i.state}
                </span>` : d}
            ${t.parity_reasons.length ? g`<span class="chip warn"
                  >parity: ${t.parity_reasons.join(", ")}</span
                >` : d}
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
          ${this._tip ? this._renderTip(this._tip) : d}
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
    return y`
      ${t.pipes.map(
      (e) => y`
          <polyline
            points=${e.points.map(([i, s]) => `${i},${s}`).join(" ")}
            fill="none"
            stroke=${e.color ?? si}
            stroke-width=${e.width ?? 2}
            stroke-linecap="round"
            stroke-linejoin="round"
            opacity=${e.color ? 0.9 : e.live ? 0.45 : 0.8}
          />
        `
    )}
      ${t.flows.map(
      (e) => y`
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
      (e) => y`
          <text
            x=${e.x}
            y=${e.y}
            font-size=${e.size ?? 11}
            text-anchor=${e.anchor ?? "middle"}
            font-weight=${e.bold ? "600" : "normal"}
            fill=${e.color ?? d}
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
    const e = t.legendY, i = (o, a) => [18, 26, 34, 42, 50].map((c, u) => ({
      x: o + u * 9,
      color: a(c)
    })), s = i(112, bt), r = i(210, wt), n = (o) => o.map(
      (a) => y`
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
    return y`
      <line x1="26" y1=${e} x2="58" y2=${e} stroke=${si} stroke-width="3" />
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
        stroke=${Bt}
        stroke-dasharray="3 2"
      />
      <text x="332" y=${e + 4} font-size="9" class="muted">external</text>
      <text x="396" y=${e + 4} font-size="9" class="muted">
        R = heat request · D = demand · H = heating
      </text>
    `;
  }
  _renderNode(t) {
    const e = t.groups.length > 0, i = t.kind === "emitter" && t.fill ? t.fill : t.tone === "on" || t.tone === "warn" || t.tone === "bad" ? me[t.tone] : "var(--divider-color)";
    return y`
      <g
        class="node"
        data-detail=${e ? "1" : "0"}
        @pointerenter=${(s) => this._showTip(t, s)}
        @pointermove=${(s) => this._showTip(t, s)}
        @pointerleave=${() => this._hideTip()}
        @click=${() => this._moreInfo(t.entityId)}
      >
        ${t.shape === "circle" ? y`
                ${t.kind === "pump" && t.on ? this._renderPumpRing(t) : d}
                <circle
                  cx=${t.x}
                  cy=${t.y}
                  r="14"
                  class="box"
                  stroke=${i}
                />
                ${t.kind === "mixer" && t.opening !== void 0 ? this._renderMixerArc(t) : d}
                <circle
                  class="halo"
                  cx=${t.x}
                  cy=${t.y}
                  r="18"
                />
              ` : y`
                <rect
                  x=${t.x}
                  y=${t.y}
                  width=${t.w}
                  height=${t.h}
                  rx="8"
                  class="box"
                  stroke=${i}
                />
                ${t.fill ? y`
                      <rect
                        x=${t.x}
                        y=${t.y}
                        width=${t.w}
                        height=${t.h}
                        rx="8"
                        fill=${t.fill}
                        fill-opacity="0.26"
                      />
                    ` : d}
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
    return y`
      <g class="pump-ring" style="transform-origin:${t.x}px ${t.y}px">
        <circle
          cx=${t.x}
          cy=${t.y}
          r="18"
          fill="none"
          stroke=${t.fill ?? _e}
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
    return y`
      <circle
        cx=${t.x}
        cy=${t.y}
        r="14"
        fill="none"
        stroke=${t.fill ?? Bt}
        stroke-width="3"
        stroke-linecap="butt"
        stroke-dasharray=${`${(e * i).toFixed(1)} ${i.toFixed(1)}`}
        transform=${`rotate(-90 ${t.x} ${t.y})`}
      />
    `;
  }
  _renderGlyph(t) {
    if (t.kind === "pump")
      return y`
        <polygon
          points="${t.x - 4},${t.y - 6} ${t.x + 6},${t.y} ${t.x - 4},${t.y + 6}"
          fill=${t.on ? t.fill ?? _e : Bt}
          opacity=${t.on ? 1 : 0.5}
        />
      `;
    if (t.kind === "mixer")
      return y`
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
      const e = t.x + 8, i = t.y + 8, s = t.h - 16, r = t.on && t.fill ? t.fill : Bt;
      return (t.title ?? "").toLowerCase() === "floor" ? y`
          <path
            d=${this._spiral(t.x + 14, t.y + t.h / 2)}
            fill="none"
            stroke=${r}
            stroke-width="1.5"
            stroke-linecap="round"
          />
        ` : y`
        ${[0, 5, 10].map(
        (n) => y`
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
    return t.kind === "boiler" && t.on ? y`
        <circle cx=${t.x + t.w - 14} cy=${t.y + 14} r="4" fill=${_e} />
      ` : d;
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
        return y`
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
          ${t.sub ? y`
                  <text
                    x=${t.x + t.w / 2}
                    y=${t.y + 55}
                    font-size="9"
                    text-anchor="middle"
                    class="muted"
                  >
                    ${t.sub}
                  </text>
                ` : d}
        `;
      case "pump":
        return y`
          <text x=${t.x + 22} y=${t.y - 2} font-size="9" class="muted">
            pump
          </text>
          <text x=${t.x + 22} y=${t.y + 10} font-size="9">
            ${t.value ?? (t.on ? "on" : "off")}
          </text>
          ${t.sub ? y`
                  <text x=${t.x + 22} y=${t.y + 21} font-size="8" class="muted">
                    ${t.sub}
                  </text>
                ` : d}
        `;
      case "mixer":
        return y`
          <text x=${t.x + 20} y=${t.y - 3} font-size="9">
            ${t.value ?? ""}
          </text>
          <text x=${t.x + 20} y=${t.y + 8} font-size="9" class="muted">
            ${t.sub ?? ""}
          </text>
        `;
      case "emitter":
        return y`
          <text x=${t.x + 28} y=${t.y + 16} font-size="8" class="muted">
            ${(t.title ?? "").toUpperCase()}
          </text>
          <text x=${t.x + 28} y=${t.y + 32} font-size="11" font-weight="600">
            ${t.value ?? "—"}
          </text>
          ${t.sub ? y`
                  <text x=${t.x + 28} y=${t.y + 43} font-size="8" class="muted">
                    ${t.sub}
                  </text>
                ` : d}
        `;
      default:
        return y`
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
          ${t.sub ? y`
                  <text
                    x=${t.x + 8}
                    y=${t.y + 57}
                    font-size="9"
                    class="muted"
                    text-anchor="start"
                  >
                    ${t.sub}
                  </text>
                ` : d}
          ${(t.badges ?? []).map(
          (e, i) => y`
                <rect
                  x=${t.x + t.w - 30 + i * 10}
                  y=${t.y + t.h - 20}
                  width="8"
                  height="10"
                  rx="2"
                  fill=${e.on ? me.on : "transparent"}
                  stroke=${e.on ? me.on : "var(--divider-color)"}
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
    return g`
      <div class="tip">
        <div class="tip-title">
          ${t.node.title ?? t.node.kind}${t.node.value ? ` · ${t.node.value}` : ""}
        </div>
        ${t.node.groups.map(
      (e) => g`
            <div class="tip-group">${e.title}</div>
            ${e.facts.map(
        (i) => g`
                <div class="tip-row">
                  <span>${i.label}</span><span>${i.value}</span>
                </div>
                ${i.note && i.note !== i.label ? g`<div class="tip-note">${i.note}</div>` : d}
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
tt.styles = Zt`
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
q([
  et({ attribute: !1 })
], tt.prototype, "config", 2);
q([
  Tt()
], tt.prototype, "_payload", 2);
q([
  Tt()
], tt.prototype, "_error", 2);
q([
  Tt()
], tt.prototype, "_tip", 2);
tt = q([
  Gt(pt)
], tt);
let Ot = class extends Y {
  render() {
    var t, e;
    return g`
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
      ...this.config ?? { type: `custom:${pt}` }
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
Ot.styles = Zt`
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
q([
  et({ attribute: !1 })
], Ot.prototype, "hass", 2);
q([
  et({ attribute: !1 })
], Ot.prototype, "config", 2);
Ot = q([
  Gt(_i)
], Ot);
function ds() {
  window.customCards = window.customCards || [], !window.customCards.some((t) => t.type === pt) && window.customCards.push({
    type: pt,
    name: "Multi2Zone Heating Diagram",
    description: "Hydraulic schematic of the heating system with live temperatures and hover detail.",
    preview: !1,
    documentationURL: "https://github.com/gume/multi2zone-heating-card"
  });
}
ds();
function ri(t, e) {
  var r;
  const i = (r = t == null ? void 0 : t.attributes) == null ? void 0 : r[e], s = typeof i == "number" ? i : Number(i);
  return Number.isFinite(s) ? s : void 0;
}
function ni(t, e) {
  return e ? `${t.toFixed(1)} ${e}` : `${t.toFixed(1)}°`;
}
function hs(t, e, i) {
  return [
    e == null ? void 0 : e.climate,
    t.request_kind === "climate" ? t.request_entity_id : void 0,
    `climate.${Yt(t.id)}`,
    `climate.${Yt(t.name)}`
  ].filter((r) => !!r).find((r) => i(r) !== void 0);
}
function ps(t, e, i, s = "°C") {
  const r = hs(t, e, i), n = r === void 0 ? void 0 : i(r), o = ri(n, "current_temperature"), a = ri(n, "temperature"), c = e == null ? void 0 : e.temperature, u = c === void 0 ? void 0 : i(c);
  return {
    temperature: o !== void 0 ? ni(o, s) : u === void 0 ? void 0 : x(u),
    setpoint: a === void 0 ? void 0 : ni(a, s),
    entityId: o !== void 0 ? r : u === void 0 ? void 0 : c,
    setpointEntityId: a === void 0 ? void 0 : r
  };
}
const mi = "0.3.10";
var us = Object.defineProperty, fs = Object.getOwnPropertyDescriptor, it = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? fs(e, i) : e, n = t.length - 1, o; n >= 0; n--)
    (o = t[n]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && us(e, i, r), r;
};
const _s = "multi2zone_heating_updated", ms = "multi2zone_heating/system", zt = "multi2zone-heating-card", $i = "multi2zone-heating-card-editor";
let ut = class extends Y {
  constructor() {
    super(...arguments), this._loading = !1, this._pending = !1, this._lookup = (t) => {
      var n, o, a;
      const e = (n = this._hass) == null ? void 0 : n.states[t];
      if (!e)
        return;
      const i = (o = e.attributes) == null ? void 0 : o.unit_of_measurement, s = (a = e.attributes) == null ? void 0 : a.friendly_name;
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
    return document.createElement($i);
  }
  static getStubConfig() {
    return { type: `custom:${zt}` };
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
        _s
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
          type: ms,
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
    return g`<span class="chip ${e}">${t}</span>`;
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
      return g`<ha-card><div class="error">${this._error}</div></ha-card>`;
    if (!this._payload)
      return g`<ha-card><div class="loading">Loading Multi2Zone…</div></ha-card>`;
    const t = this._payload;
    return g`
      <ha-card>
        <div class="header">
          <div>
            <div
              class="title ${t.device_id ? "linked" : ""}"
              role=${t.device_id ? "link" : d}
              tabindex=${t.device_id ? 0 : d}
              title=${t.device_id ? "Open the system in Home Assistant" : d}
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
    return e ? g`
      <section>
        <h3>Boiler</h3>
        <div class="row">
          ${this._chip(e.state, this._tone(e.state))}
          ${this._chip(`mode: ${e.mode}`, "idle")}
          ${this._chip(`demand: ${this._onOff(e.demand)}`, e.demand ? "active" : "idle")}
          ${this._chip(`active: ${this._onOff(e.active)}`, e.active ? "active" : "idle")}
          ${e.inhibited ? this._chip(`inhibited: ${e.inhibit_reason}`, "bad") : d}
          ${e.unexpected_on ? this._chip("unexpected on", "warn") : d}
          ${e.health_ok ? d : this._chip("unhealthy", "bad")}
        </div>
      </section>
    ` : d;
  }
  _renderCircuits(t) {
    return !t.circuits.length && !t.external_circuits.length ? d : g`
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
    return g`
      <div
        class="circuit ${t.device_id ? "linked" : ""}"
        role=${t.device_id ? "link" : d}
        tabindex=${t.device_id ? 0 : d}
        title=${t.device_id ? "Open the circuit in Home Assistant" : d}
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
          ${t.overrun ? this._chip("overrun", "warn") : d}
          ${t.external_overrun ? this._chip("external overrun", "warn") : d}
          ${t.healthy === !1 ? this._chip("unhealthy", "bad") : d}
          ${t.parity && t.parity !== "none" ? this._chip(t.parity, "warn") : d}
        </div>
      </div>
    `;
  }
  _renderExternalCircuit(t) {
    return g`
      <div
        class="circuit external ${t.device_id ? "linked" : ""}"
        role=${t.device_id ? "link" : d}
        tabindex=${t.device_id ? 0 : d}
        title=${t.device_id ? "Open the circuit in Home Assistant" : d}
        @click=${() => this._openDevice(t.device_id)}
        @keydown=${(e) => this._activate(e, t.device_id)}
      >
        <div class="circuit-name">
          <span>${t.name}</span>
          ${this._chip(t.on ? "on" : "off", t.on ? "active" : "idle")}
        </div>
        <div class="badges">
          ${this._chip("external / read-only", "idle")}
          ${t.available === !1 ? this._chip("unavailable", "bad") : d}
        </div>
      </div>
    `;
  }
  _renderRooms(t) {
    return t.rooms.length ? g`
      <section>
        <h3>Rooms</h3>
        <div class="rooms">${t.rooms.map((e) => this._renderRoom(e))}</div>
      </section>
    ` : g`<section><h3>Rooms</h3><div class="empty">No rooms configured.</div></section>`;
  }
  _renderRoom(t) {
    var i, s;
    const e = ps(
      t,
      (s = (i = this.config) == null ? void 0 : i.rooms) == null ? void 0 : s[t.id],
      this._lookup,
      this._temperatureUnit()
    );
    return g`
      <div
        class="room ${t.state ?? ""} ${t.device_id ? "linked" : ""}"
        role=${t.device_id ? "link" : d}
        tabindex=${t.device_id ? 0 : d}
        title=${t.device_id ? "Open the room in Home Assistant" : d}
        @click=${() => this._openDevice(t.device_id)}
        @keydown=${(r) => this._activate(r, t.device_id)}
      >
        <div class="room-head">
          <span class="room-name">${t.name}</span>
          ${e.temperature ? g`<span class="room-temp">${e.temperature}</span>` : d}
          ${this._chip(t.state ?? "unknown", this._tone(t.state))}
        </div>
        <div class="badges">
          ${this._chip(`demand ${this._onOff(t.demand)}`, t.demand ? "active" : "idle")}
          ${this._chip(`heat ${this._onOff(t.heating)}`, t.heating ? "active" : "idle")}
          ${e.setpoint ? this._chip(`set ${e.setpoint}`, "idle") : d}
          ${t.gates.length > 1 ? d : this._chip(
      `gate ${t.gate_open ? "open" : "closed"}`,
      t.gate_open ? "warn" : "idle"
    )}
          ${t.inhibit ? this._chip(`inhibit: ${t.inhibit_reason}`, "bad") : d}
          ${t.parity ? this._chip(`parity: ${t.parity_reason}`, "warn") : d}
          ${t.gate_fault ? this._chip("gate fault", "warn") : d}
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
    return t.gates.length ? g`
      <div class="gates">
        ${t.gates.map(
      (e) => this._chip(
        `${e.name}: ${e.on ? "open" : "closed"}`,
        e.on ? "warn" : "idle"
      )
    )}
      </div>
    ` : d;
  }
  _renderFooter(t) {
    return g`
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
ut.styles = Zt`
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
it([
  et({ attribute: !1 })
], ut.prototype, "config", 2);
it([
  Tt()
], ut.prototype, "_payload", 2);
it([
  Tt()
], ut.prototype, "_error", 2);
ut = it([
  Gt(zt)
], ut);
let Mt = class extends Y {
  render() {
    var t, e;
    return g`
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
        return g`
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
    const i = e.target.value.trim(), s = { ...this.config ?? { type: `custom:${zt}` } };
    i ? s[t] = i : delete s[t], this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: s },
        bubbles: !0,
        composed: !0
      })
    );
  }
};
Mt.styles = Zt`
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
it([
  et({ attribute: !1 })
], Mt.prototype, "hass", 2);
it([
  et({ attribute: !1 })
], Mt.prototype, "config", 2);
Mt = it([
  Gt($i)
], Mt);
window.customCards = window.customCards || [];
window.customCards.push({
  type: zt,
  name: "Multi2Zone Heating",
  description: "Topology, demand, inhibition and parity for a Multi2Zone heating system.",
  preview: !1,
  documentationURL: "https://github.com/gume/multi2zone-heating-card"
});
window.multi2zoneHeatingCard = mi;
console.info(
  `%c MULTI2ZONE %c ${mi} %c ${zt}, ${pt}`,
  "color: white; background: #2e7d32; font-weight: 700;",
  "color: #2e7d32; background: white; font-weight: 700;",
  "color: #6b7a8c; font-weight: 400;"
);
export {
  ut as Multi2ZoneHeatingCard,
  Mt as Multi2ZoneHeatingCardEditor
};
//# sourceMappingURL=multi2zone-heating-card.js.map
