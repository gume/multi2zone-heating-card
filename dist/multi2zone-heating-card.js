/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Bt = globalThis, _e = Bt.ShadowRoot && (Bt.ShadyCSS === void 0 || Bt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ve = Symbol(), Ne = /* @__PURE__ */ new WeakMap();
let ni = class {
  constructor(e, i, s) {
    if (this._$cssResult$ = !0, s !== ve) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = i;
  }
  get styleSheet() {
    let e = this.o;
    const i = this.t;
    if (_e && e === void 0) {
      const s = i !== void 0 && i.length === 1;
      s && (e = Ne.get(i)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && Ne.set(i, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const wi = (t) => new ni(typeof t == "string" ? t : t + "", void 0, ve), qt = (t, ...e) => {
  const i = t.length === 1 ? t[0] : e.reduce((s, r, n) => s + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + t[n + 1], t[0]);
  return new ni(i, t, ve);
}, Ei = (t, e) => {
  if (_e) t.adoptedStyleSheets = e.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of e) {
    const s = document.createElement("style"), r = Bt.litNonce;
    r !== void 0 && s.setAttribute("nonce", r), s.textContent = i.cssText, t.appendChild(s);
  }
}, Re = _e ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let i = "";
  for (const s of e.cssRules) i += s.cssText;
  return wi(i);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Ai, defineProperty: ki, getOwnPropertyDescriptor: Ci, getOwnPropertyNames: Si, getOwnPropertySymbols: Oi, getPrototypeOf: Mi } = Object, W = globalThis, Ie = W.trustedTypes, Pi = Ie ? Ie.emptyScript : "", oe = W.reactiveElementPolyfillSupport, Et = (t, e) => t, Ft = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? Pi : null;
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
} }, ge = (t, e) => !Ai(t, e), Le = { attribute: !0, type: String, converter: Ft, reflect: !1, useDefault: !1, hasChanged: ge };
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
      r !== void 0 && ki(this.prototype, e, r);
    }
  }
  static getPropertyDescriptor(e, i, s) {
    const { get: r, set: n } = Ci(this.prototype, e) ?? { get() {
      return this[i];
    }, set(o) {
      this[i] = o;
    } };
    return { get: r, set(o) {
      const l = r == null ? void 0 : r.call(this);
      n == null || n.call(this, o), this.requestUpdate(e, l, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Le;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Et("elementProperties"))) return;
    const e = Mi(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Et("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Et("properties"))) {
      const i = this.properties, s = [...Si(i), ...Oi(i)];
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
    return Ei(e, this.constructor.elementStyles), e;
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
      const l = s.getPropertyOptions(r), c = typeof l.converter == "function" ? { fromAttribute: l.converter } : ((n = l.converter) == null ? void 0 : n.fromAttribute) !== void 0 ? l.converter : Ft;
      this._$Em = r;
      const u = c.fromAttribute(i, l.type);
      this[r] = u ?? ((o = this._$Ej) == null ? void 0 : o.get(r)) ?? u, this._$Em = null;
    }
  }
  requestUpdate(e, i, s, r = !1, n) {
    var o;
    if (e !== void 0) {
      const l = this.constructor;
      if (r === !1 && (n = this[e]), s ?? (s = l.getPropertyOptions(e)), !((s.hasChanged ?? ge)(n, i) || s.useDefault && s.reflect && n === ((o = this._$Ej) == null ? void 0 : o.get(e)) && !this.hasAttribute(l._$Eu(e, s)))) return;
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
        const { wrapped: l } = o, c = this[n];
        l !== !0 || this._$AL.has(n) || c === void 0 || this.C(n, void 0, o, c);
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
lt.elementStyles = [], lt.shadowRootOptions = { mode: "open" }, lt[Et("elementProperties")] = /* @__PURE__ */ new Map(), lt[Et("finalized")] = /* @__PURE__ */ new Map(), oe == null || oe({ ReactiveElement: lt }), (W.reactiveElementVersions ?? (W.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const At = globalThis, De = (t) => t, Wt = At.trustedTypes, je = Wt ? Wt.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, oi = "$lit$", F = `lit$${Math.random().toFixed(9).slice(2)}$`, ai = "?" + F, Ti = `<${ai}>`, Q = document, kt = () => Q.createComment(""), Ct = (t) => t === null || typeof t != "object" && typeof t != "function", ye = Array.isArray, zi = (t) => ye(t) || typeof (t == null ? void 0 : t[Symbol.iterator]) == "function", ae = `[ 	
\f\r]`, yt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Be = /-->/g, Fe = />/g, G = RegExp(`>|${ae}(?:([^\\s"'>=/]+)(${ae}*=${ae}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), We = /'/g, Ye = /"/g, li = /^(?:script|style|textarea|title)$/i, ci = (t) => (e, ...i) => ({ _$litType$: t, strings: e, values: i }), y = ci(1), g = ci(2), ht = Symbol.for("lit-noChange"), p = Symbol.for("lit-nothing"), qe = /* @__PURE__ */ new WeakMap(), K = Q.createTreeWalker(Q, 129);
function hi(t, e) {
  if (!ye(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return je !== void 0 ? je.createHTML(e) : e;
}
const Ui = (t, e) => {
  const i = t.length - 1, s = [];
  let r, n = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = yt;
  for (let l = 0; l < i; l++) {
    const c = t[l];
    let u, m, f = -1, k = 0;
    for (; k < c.length && (o.lastIndex = k, m = o.exec(c), m !== null); ) k = o.lastIndex, o === yt ? m[1] === "!--" ? o = Be : m[1] !== void 0 ? o = Fe : m[2] !== void 0 ? (li.test(m[2]) && (r = RegExp("</" + m[2], "g")), o = G) : m[3] !== void 0 && (o = G) : o === G ? m[0] === ">" ? (o = r ?? yt, f = -1) : m[1] === void 0 ? f = -2 : (f = o.lastIndex - m[2].length, u = m[1], o = m[3] === void 0 ? G : m[3] === '"' ? Ye : We) : o === Ye || o === We ? o = G : o === Be || o === Fe ? o = yt : (o = G, r = void 0);
    const M = o === G && t[l + 1].startsWith("/>") ? " " : "";
    n += o === yt ? c + Ti : f >= 0 ? (s.push(u), c.slice(0, f) + oi + c.slice(f) + F + M) : c + F + (f === -2 ? l : M);
  }
  return [hi(t, n + (t[i] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class St {
  constructor({ strings: e, _$litType$: i }, s) {
    let r;
    this.parts = [];
    let n = 0, o = 0;
    const l = e.length - 1, c = this.parts, [u, m] = Ui(e, i);
    if (this.el = St.createElement(u, s), K.currentNode = this.el.content, i === 2 || i === 3) {
      const f = this.el.content.firstChild;
      f.replaceWith(...f.childNodes);
    }
    for (; (r = K.nextNode()) !== null && c.length < l; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const f of r.getAttributeNames()) if (f.endsWith(oi)) {
          const k = m[o++], M = r.getAttribute(f).split(F), N = /([.?@])?(.*)/.exec(k);
          c.push({ type: 1, index: n, name: N[2], strings: M, ctor: N[1] === "." ? Ni : N[1] === "?" ? Ri : N[1] === "@" ? Ii : Zt }), r.removeAttribute(f);
        } else f.startsWith(F) && (c.push({ type: 6, index: n }), r.removeAttribute(f));
        if (li.test(r.tagName)) {
          const f = r.textContent.split(F), k = f.length - 1;
          if (k > 0) {
            r.textContent = Wt ? Wt.emptyScript : "";
            for (let M = 0; M < k; M++) r.append(f[M], kt()), K.nextNode(), c.push({ type: 2, index: ++n });
            r.append(f[k], kt());
          }
        }
      } else if (r.nodeType === 8) if (r.data === ai) c.push({ type: 2, index: n });
      else {
        let f = -1;
        for (; (f = r.data.indexOf(F, f + 1)) !== -1; ) c.push({ type: 7, index: n }), f += F.length - 1;
      }
      n++;
    }
  }
  static createElement(e, i) {
    const s = Q.createElement("template");
    return s.innerHTML = e, s;
  }
}
function dt(t, e, i = t, s) {
  var o, l;
  if (e === ht) return e;
  let r = s !== void 0 ? (o = i._$Co) == null ? void 0 : o[s] : i._$Cl;
  const n = Ct(e) ? void 0 : e._$litDirective$;
  return (r == null ? void 0 : r.constructor) !== n && ((l = r == null ? void 0 : r._$AO) == null || l.call(r, !1), n === void 0 ? r = void 0 : (r = new n(t), r._$AT(t, i, s)), s !== void 0 ? (i._$Co ?? (i._$Co = []))[s] = r : i._$Cl = r), r !== void 0 && (e = dt(t, r._$AS(t, e.values), r, s)), e;
}
class Hi {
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
    let n = K.nextNode(), o = 0, l = 0, c = s[0];
    for (; c !== void 0; ) {
      if (o === c.index) {
        let u;
        c.type === 2 ? u = new Pt(n, n.nextSibling, this, e) : c.type === 1 ? u = new c.ctor(n, c.name, c.strings, this, e) : c.type === 6 && (u = new Li(n, this, e)), this._$AV.push(u), c = s[++l];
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
    e = dt(this, e, i), Ct(e) ? e === p || e == null || e === "" ? (this._$AH !== p && this._$AR(), this._$AH = p) : e !== this._$AH && e !== ht && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : zi(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== p && Ct(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Q.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var n;
    const { values: i, _$litType$: s } = e, r = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = St.createElement(hi(s.h, s.h[0]), this.options)), s);
    if (((n = this._$AH) == null ? void 0 : n._$AD) === r) this._$AH.p(i);
    else {
      const o = new Hi(r, this), l = o.u(this.options);
      o.p(i), this.T(l), this._$AH = o;
    }
  }
  _$AC(e) {
    let i = qe.get(e.strings);
    return i === void 0 && qe.set(e.strings, i = new St(e)), i;
  }
  k(e) {
    ye(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let s, r = 0;
    for (const n of e) r === i.length ? i.push(s = new Pt(this.O(kt()), this.O(kt()), this, this.options)) : s = i[r], s._$AI(n), r++;
    r < i.length && (this._$AR(s && s._$AB.nextSibling, r), i.length = r);
  }
  _$AR(e = this._$AA.nextSibling, i) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, i); e !== this._$AB; ) {
      const r = De(e).nextSibling;
      De(e).remove(), e = r;
    }
  }
  setConnected(e) {
    var i;
    this._$AM === void 0 && (this._$Cv = e, (i = this._$AP) == null || i.call(this, e));
  }
}
class Zt {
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
    if (n === void 0) e = dt(this, e, i, 0), o = !Ct(e) || e !== this._$AH && e !== ht, o && (this._$AH = e);
    else {
      const l = e;
      let c, u;
      for (e = n[0], c = 0; c < n.length - 1; c++) u = dt(this, l[s + c], i, c), u === ht && (u = this._$AH[c]), o || (o = !Ct(u) || u !== this._$AH[c]), u === p ? e = p : e !== p && (e += (u ?? "") + n[c + 1]), this._$AH[c] = u;
    }
    o && !r && this.j(e);
  }
  j(e) {
    e === p ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Ni extends Zt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === p ? void 0 : e;
  }
}
class Ri extends Zt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== p);
  }
}
class Ii extends Zt {
  constructor(e, i, s, r, n) {
    super(e, i, s, r, n), this.type = 5;
  }
  _$AI(e, i = this) {
    if ((e = dt(this, e, i, 0) ?? p) === ht) return;
    const s = this._$AH, r = e === p && s !== p || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, n = e !== p && (s === p || r);
    r && this.element.removeEventListener(this.name, this, s), n && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var i;
    typeof this._$AH == "function" ? this._$AH.call(((i = this.options) == null ? void 0 : i.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Li {
  constructor(e, i, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    dt(this, e);
  }
}
const le = At.litHtmlPolyfillSupport;
le == null || le(St, Pt), (At.litHtmlVersions ?? (At.litHtmlVersions = [])).push("3.3.3");
const Di = (t, e, i) => {
  const s = (i == null ? void 0 : i.renderBefore) ?? e;
  let r = s._$litPart$;
  if (r === void 0) {
    const n = (i == null ? void 0 : i.renderBefore) ?? null;
    s._$litPart$ = r = new Pt(e.insertBefore(kt(), n), n, void 0, i ?? {});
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Di(i, this.renderRoot, this.renderOptions);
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
    return ht;
  }
}
var ri;
Y._$litElement$ = !0, Y.finalized = !0, (ri = J.litElementHydrateSupport) == null || ri.call(J, { LitElement: Y });
const ce = J.litElementPolyfillSupport;
ce == null || ce({ LitElement: Y });
(J.litElementVersions ?? (J.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Vt = (t) => (e, i) => {
  i !== void 0 ? i.addInitializer(() => {
    customElements.define(t, e);
  }) : customElements.define(t, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ji = { attribute: !0, type: String, converter: Ft, reflect: !1, hasChanged: ge }, Bi = (t = ji, e, i) => {
  const { kind: s, metadata: r } = i;
  let n = globalThis.litPropertyMetadata.get(r);
  if (n === void 0 && globalThis.litPropertyMetadata.set(r, n = /* @__PURE__ */ new Map()), s === "setter" && ((t = Object.create(t)).wrapped = !0), n.set(i.name, t), s === "accessor") {
    const { name: o } = i;
    return { set(l) {
      const c = e.get.call(this);
      e.set.call(this, l), this.requestUpdate(o, c, t, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(o, void 0, t, l), l;
    } };
  }
  if (s === "setter") {
    const { name: o } = i;
    return function(l) {
      const c = this[o];
      e.call(this, l), this.requestUpdate(o, c, t, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function et(t) {
  return (e, i) => typeof i == "object" ? Bi(t, e, i) : ((s, r, n) => {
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
const j = 26, he = 320, Ze = 170, Ve = 64, de = 18, Ge = 120, Fi = 64, B = 112, X = 120, Wi = 30, Yi = 44, pe = 96, Xe = 48, qi = 176, Zi = 196, Vi = 112, Ke = 64, Gi = 138, Xi = 198, Dt = 260, ue = 80, Ki = 34;
function Je(t) {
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
function A(t) {
  return t == null ? "—" : t ? "on" : "off";
}
function me(t) {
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
function Yt(t, e) {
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
    const l = e(o);
    if (!l) {
      n.push({ label: o, value: "not found" });
      continue;
    }
    const c = l.name || o;
    n.push({
      label: s && c.startsWith(s) ? c.slice(s.length) : c,
      value: x(l),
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
const Ji = [
  [15, [247, 196, 186]],
  [25, [240, 158, 142]],
  [35, [224, 110, 92]],
  [45, [196, 58, 46]],
  [60, [138, 24, 18]]
], Qi = [
  [15, [24, 48, 92]],
  [25, [38, 76, 138]],
  [35, [70, 120, 184]],
  [45, [118, 168, 218]],
  [60, [180, 214, 240]]
];
function di(t, e, i) {
  const s = t[0], r = t[t.length - 1], n = e === void 0 || !Number.isFinite(e) ? i : e, o = Math.min(r[0], Math.max(s[0], n));
  for (let l = 1; l < t.length; l += 1) {
    const [c, u] = t[l], [m, f] = t[l - 1];
    if (o <= c) {
      const k = c === m ? 0 : (o - m) / (c - m);
      return `rgb(${f.map(
        (N, I) => Math.round(N + (u[I] - N) * k)
      ).join(", ")})`;
    }
  }
  return `rgb(${r[1].join(", ")})`;
}
function bt(t) {
  return di(Ji, t, 40);
}
function wt(t) {
  return di(Qi, t, 40);
}
function xe(t, e, i) {
  const s = [
    e == null ? void 0 : e.climate,
    `climate.${Je(t.id)}`,
    `climate.${Je(t.name)}`
  ].filter(Boolean);
  for (const r of s) {
    const n = i(r);
    if (n)
      return { entityId: r, live: n };
  }
}
function ts(t, e, i) {
  const s = xe(t, e, i);
  return me(Yt(s == null ? void 0 : s.live, "current_temperature")) ?? pi(e, i);
}
function pi(t, e) {
  if (t != null && t.temperature)
    return x(e(t.temperature));
  for (const i of (t == null ? void 0 : t.entities) ?? []) {
    const s = e(i);
    if (s && (s.unit === "°C" || s.unit === "°F"))
      return x(s);
  }
}
function es(t, e, i) {
  const s = xe(t, e, i), r = Yt(s == null ? void 0 : s.live, "temperature");
  return r === void 0 ? void 0 : `set ${r.toFixed(1)} °C`;
}
function ii(t, e) {
  for (const i of t ?? []) {
    const s = e(i);
    if (s && s.unit === "kW")
      return x(s);
  }
}
function is(t, e, i, s) {
  const r = [
    {
      title: "Decision",
      facts: [
        { label: "state", value: t.state },
        { label: "mode", value: t.mode },
        { label: "demand", value: A(t.demand) },
        { label: "desired", value: A(t.desired_on) },
        { label: "active", value: A(t.active) },
        { label: "external on", value: A(t.external_on) },
        { label: "inhibited", value: t.inhibited ? t.inhibit_reason : "no" },
        { label: "unexpected on", value: A(t.unexpected_on) },
        {
          label: "health",
          value: t.health_ok ? "ok" : t.health_reason || "fault"
        }
      ]
    }
  ], n = ct(i, e, [], s);
  return n.length && r.push({ title: "Sensors", facts: n }), r;
}
function ss(t, e, i) {
  var Ae, ke, Ce;
  const s = [], r = [], n = [], o = [], l = [], c = (a) => {
    var _;
    return ((_ = e.circuits) == null ? void 0 : _[a]) ?? {};
  }, u = (a) => a.trim().toLowerCase().replace(/[^a-z0-9]+/g, ""), m = e.rooms ?? {}, f = /* @__PURE__ */ new Map();
  for (const [a, _] of Object.entries(m))
    f.set(u(a), _), _ != null && _.name && f.set(u(_.name), _);
  const k = /* @__PURE__ */ new Set(), M = (a, _) => {
    const w = m[a] ?? (_ ? f.get(u(_)) : void 0);
    return w && k.add(w), w;
  }, N = (a, _) => M(a, _), I = /* @__PURE__ */ new Map();
  for (const a of t.rooms) {
    const _ = I.get(a.circuit_id) ?? [];
    _.push(a), I.set(a.circuit_id, _);
  }
  for (const a of I.values())
    a.sort((_, w) => _.name.localeCompare(w.name));
  const Ut = [
    ...t.circuits.map((a) => ({
      id: a.id,
      name: a.name,
      external: !1,
      circuit: a,
      rooms: I.get(a.id) ?? [],
      externalRoomIds: c(a.id).rooms ?? []
    })),
    ...t.external_circuits.map((a) => ({
      id: a.id,
      name: a.name,
      external: !0,
      externalCircuit: a,
      rooms: I.get(a.id) ?? [],
      externalRoomIds: c(a.id).rooms ?? []
    }))
  ], mi = new Set(Ut.map((a) => a.id));
  for (const [a, _] of I)
    mi.has(a) || Ut.push({
      id: a,
      name: a,
      external: !1,
      rooms: _,
      externalRoomIds: []
    });
  const _i = Math.max(1, Ut.length), ft = j * 2 + _i * he, P = ft / 2, Gt = {
    points: [
      [j, B],
      [ft - j, B]
    ],
    kind: "supply",
    live: !1,
    width: 3.5
  }, Xt = {
    points: [
      [j, X],
      [ft - j, X]
    ],
    kind: "return",
    live: !1,
    width: 3.5
  };
  r.push(Gt, Xt);
  let Kt, Jt, be = !1;
  const C = t.boiler, $t = (Ae = e.heat_source) == null ? void 0 : Ae.entities;
  if (C) {
    const a = P - Ze / 2, w = ct(
      $t,
      i,
      [],
      e.entity_prefix
    ).find((v) => v.value.includes("°C"));
    s.push({
      key: "boiler",
      kind: "boiler",
      shape: "rect",
      x: a,
      y: de,
      w: Ze,
      h: Ve,
      title: ((ke = e.heat_source) == null ? void 0 : ke.name) ?? "Boiler",
      value: w ? w.value.split(" · ")[0] : C.state,
      sub: `${C.state} · demand ${A(C.demand)}`,
      tone: Qe(C.state),
      on: !!C.active,
      entityId: t.entities.boiler_state ?? ($t && $t[0]) ?? void 0,
      groups: is(
        C,
        i,
        $t,
        e.entity_prefix ?? ""
      )
    });
    const E = de + Ve, L = ($t ?? []).map((v) => i(v)).filter((v) => (v == null ? void 0 : v.unit) === "°C").map((v) => xt(v)).find((v) => v !== void 0), T = bt(L), Rt = wt(L);
    r.push({
      points: [
        [P - 46, E],
        [P - 46, B]
      ],
      kind: "supply",
      live: !!C.active,
      width: 3.5,
      color: C.active ? T : void 0
    }), r.push({
      points: [
        [P + 46, E],
        [P + 46, X]
      ],
      kind: "return",
      live: !!C.active,
      width: 3.5,
      color: C.active ? Rt : void 0
    }), C.active && (n.push({
      key: "boiler-supply",
      points: [
        [P - 46, E],
        [P - 46, B]
      ],
      color: T,
      duration: 1.6
    }), n.push({
      key: "boiler-return",
      points: [
        [P + 46, X],
        [P + 46, E]
      ],
      color: Rt,
      duration: 1.6
    }));
  }
  const Ht = e.outdoor ?? [];
  if (Ht.length) {
    const a = i(Ht[0]), _ = ct(
      Ht,
      i,
      [],
      e.entity_prefix
    );
    s.push({
      key: "outdoor",
      kind: "outdoor",
      shape: "rect",
      x: ft - j - Ge,
      y: de,
      w: Ge,
      h: Fi,
      title: "Outside",
      value: x(a),
      tone: "idle",
      entityId: Ht[0],
      groups: [{ title: "Outside", facts: _ }]
    });
  }
  let Qt = 0;
  Ut.forEach((a, _) => {
    const w = j + _ * he, E = w + Wi, L = w + Yi, T = w + qi, Rt = w + Zi, v = c(a.id), $ = a.circuit, st = a.externalCircuit, S = a.external ? !!(st != null && st.on) : !!($ != null && $.active), vi = a.external ? (st == null ? void 0 : st.state) ?? null : ($ == null ? void 0 : $.state) ?? null;
    l.push({
      x: w,
      w: he,
      title: a.name,
      external: a.external,
      live: S
    }), o.push({
      x: w + 6,
      y: B - 12,
      text: `${a.name}${a.external ? " · external" : ""}`,
      size: 10,
      anchor: "start",
      live: S
    });
    const rt = a.rooms.map((b) => ({
      room: b,
      key: b.id
    }));
    for (const b of a.externalRoomIds)
      rt.some((at) => at.key === b) || rt.push({ room: void 0, key: b });
    Qt = Math.max(Qt, rt.length);
    const Se = rt.length > 0 ? Dt + (rt.length - 1) * ue + Ke / 2 : Dt, nt = v.pump, mt = nt ? i(nt) : void 0, ee = (mt == null ? void 0 : mt.state) === "on", Oe = v.flow ? i(v.flow) : void 0, Me = v.flow ? x(Oe) : void 0, R = v.flow_temp ? i(v.flow_temp) : void 0, Z = v.return_temp ? i(v.return_temp) : void 0, O = xt(R), V = xt(Z), gi = O !== void 0 && V !== void 0 && V > O, z = O !== void 0 && V !== void 0 ? Math.min(O, V) : O ?? V, ie = z === void 0 ? x(Z) : `${z.toFixed(1)} °C`, Pe = R ? `${x(R)}${z === void 0 ? "" : ` → ${ie}`}` : Z ? `→ ${ie}` : void 0, _t = nt ? ee : S, ot = bt(O ?? z), se = wt(z), re = xt(Oe), Te = re !== void 0 && re > 0 ? Math.min(2.6, Math.max(1, 12 / re)) : 2.2;
    r.push({
      points: [
        [E, B],
        [E, Se]
      ],
      kind: "supply",
      live: S,
      width: 3.5,
      color: S ? ot : void 0
    }), r.push({
      points: [
        [T, Se],
        [T, X]
      ],
      kind: "return",
      live: S,
      width: 3.5,
      color: S ? se : void 0
    }), _t && (be = !0, O !== void 0 && (Kt = Math.max(Kt ?? O, O)), z !== void 0 && (Jt = Math.min(Jt ?? z, z)));
    const ze = 168;
    R && o.push({
      x: E + 8,
      y: ze,
      text: x(R),
      size: 11,
      anchor: "start",
      color: O !== void 0 ? bt(O) : void 0,
      bold: !0
    }), Z && o.push({
      x: T + 8,
      y: ze,
      text: V !== void 0 && O !== void 0 && V > O ? `${x(Z)} (ignored)` : x(Z),
      size: 11,
      anchor: "start",
      color: z !== void 0 ? wt(z) : void 0,
      bold: !0
    });
    const It = a.external ? void 0 : v.switch ?? ($ == null ? void 0 : $.switch_entity_id) ?? void 0, Ue = It ? i(It) : void 0, U = v.mixer;
    if (U && (U.position || U.temperature)) {
      const b = ei(i(U.position ?? "")), at = i(U.temperature ?? ""), vt = ei(i(U.target ?? "")), d = (h) => h === void 0 ? "—" : `${h.toFixed(0)} %`;
      s.push({
        key: `${a.id}-mixer`,
        kind: "mixer",
        shape: "circle",
        x: E,
        y: Gi,
        w: 0,
        h: 0,
        title: "Mixer",
        value: d(b),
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
              { label: "position", value: d(b), note: U.position },
              { label: "target", value: d(vt), note: U.target },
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
      key: `${a.id}-pump`,
      kind: "pump",
      shape: "circle",
      x: E,
      y: Xi,
      w: 0,
      h: 0,
      title: "Pump",
      value: Me,
      sub: Pe,
      tone: ee ? "on" : "idle",
      on: ee,
      entityId: nt,
      fill: ot,
      groups: [
        {
          title: "Pump",
          facts: [
            { label: "running", value: mt ? mt.state : "—" },
            { label: "flow", value: Me ?? "—" },
            ...Pe ? [
              {
                label: "flow temp",
                value: x(R),
                note: v.flow_temp
              },
              {
                label: "return temp",
                value: ie,
                note: v.return_temp
              },
              ...gi ? [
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
          title: a.name,
          facts: [
            { label: "loop switch", value: Ue ? Ue.state : "—" },
            { label: "circuit", value: vi ?? "—" },
            { label: "demand", value: A($ == null ? void 0 : $.demand) },
            { label: "desired", value: A($ == null ? void 0 : $.desired_on) },
            { label: "active", value: A($ == null ? void 0 : $.active) },
            { label: "overrun", value: A($ == null ? void 0 : $.overrun) },
            { label: "external overrun", value: A($ == null ? void 0 : $.external_overrun) },
            { label: "healthy", value: A($ == null ? void 0 : $.healthy) },
            { label: "parity", value: ($ == null ? void 0 : $.parity) ?? "—" },
            ...It ? [{ label: "switch entity", value: It }] : []
          ]
        }
      ]
    }), rt.forEach((b, at) => {
      const vt = Dt + at * ue, d = b.room, h = N(b.key, d == null ? void 0 : d.name), yi = (d == null ? void 0 : d.name) ?? (h == null ? void 0 : h.name) ?? b.key, D = vt + Xe / 2;
      if (r.push({
        points: [
          [E, D],
          [L, D]
        ],
        kind: "supply",
        live: S,
        width: 2,
        color: S ? ot : void 0
      }), r.push({
        points: [
          [L + pe, D],
          [T, D]
        ],
        kind: "return",
        live: S,
        width: 2,
        color: S ? se : void 0
      }), _t) {
        const ne = C ? P - 46 : E, bi = C ? P + 46 : T;
        n.push({
          key: `${a.id}-flow-${b.key}`,
          points: [
            [ne, B],
            [E, B],
            [E, D],
            [L, D]
          ],
          color: ot,
          duration: Te
        }), n.push({
          key: `${a.id}-return-${b.key}`,
          points: [
            [L + pe, D],
            [T, D],
            [T, X],
            [bi, X]
          ],
          color: se,
          duration: Te
        });
      }
      const gt = h != null && h.emitter ? i(h.emitter) : void 0;
      s.push({
        key: `${a.id}-emit-${b.key}`,
        kind: "emitter",
        shape: "rect",
        x: L,
        y: vt,
        w: pe,
        h: Xe,
        title: (h == null ? void 0 : h.emitter_label) ?? (a.external ? "floor" : "radiator"),
        // With no emitter sensor of its own, the reading that matters is the
        // water arriving from its loop: a floor slab has nothing to measure
        // anyway, and a dash tells nobody anything.
        value: h != null && h.emitter ? x(gt) : R ? x(R) : void 0,
        sub: ii(h == null ? void 0 : h.entities, i),
        tone: _t ? "on" : "idle",
        on: _t,
        fill: _t ? ot : void 0,
        entityId: h == null ? void 0 : h.emitter,
        groups: [
          {
            title: "Emitter",
            facts: [
              { label: "circuit", value: a.name },
              { label: "output", value: ii(h == null ? void 0 : h.entities, i) ?? "—" },
              ...h != null && h.emitter ? [] : [
                {
                  label: "forward (no emitter sensor)",
                  value: x(R),
                  note: v.flow_temp
                }
              ],
              ...h != null && h.emitter ? [
                {
                  label: (gt == null ? void 0 : gt.name) || "temperature",
                  value: `${x(gt)} · ${h.emitter}`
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
      const H = d ? xe(d, h, i) : void 0, Lt = [];
      if (H) {
        const ne = [
          {
            label: "current",
            value: me(Yt(H.live, "current_temperature")) ?? "—"
          },
          {
            label: "target",
            value: me(Yt(H.live, "temperature")) ?? "—"
          },
          { label: "action", value: ti(H.live, "hvac_action") ?? "—" },
          { label: "mode", value: H.live.state },
          { label: "preset", value: ti(H.live, "preset_mode") ?? "—" },
          { label: "entity", value: H.entityId }
        ];
        Lt.push({ title: "Thermostat", facts: ne });
      }
      const xi = [
        { label: "state", value: (d == null ? void 0 : d.state) ?? "external" },
        { label: "request (thermostat)", value: A(d == null ? void 0 : d.request) },
        { label: "demand (plant)", value: A(d == null ? void 0 : d.demand) },
        { label: "heating", value: A(d == null ? void 0 : d.heating) },
        {
          label: "inhibit",
          value: d != null && d.inhibit ? d.inhibit_reason || "yes" : "no"
        },
        { label: "parity", value: d != null && d.parity ? d.parity_reason || "differs" : "ok" }
      ];
      Lt.push({ title: "Multi2Zone", facts: xi });
      const He = ct(
        h == null ? void 0 : h.entities,
        i,
        [h == null ? void 0 : h.emitter, h == null ? void 0 : h.climate, h == null ? void 0 : h.temperature],
        e.entity_prefix
      );
      He.length && Lt.push({ title: "Sensors", facts: He }), s.push({
        key: `${a.id}-room-${b.key}`,
        kind: "room",
        shape: "rect",
        x: Rt,
        y: vt,
        w: Vi,
        h: Ke,
        title: yi,
        value: d ? ts(d, h, i) : pi(h, i),
        sub: d ? es(d, h, i) : void 0,
        badges: d ? [
          { letter: "R", on: !!d.request },
          { letter: "D", on: !!d.demand },
          { letter: "H", on: !!d.heating }
        ] : [],
        tone: Qe((d == null ? void 0 : d.state) ?? null),
        on: !!(d != null && d.heating),
        entityId: H == null ? void 0 : H.entityId,
        groups: Lt
      });
    });
  });
  const Nt = be || !!((Ce = t.boiler) != null && Ce.active);
  Gt.live = Nt, Xt.live = Nt, Gt.color = Nt ? bt(Kt) : void 0, Xt.color = Nt ? wt(Jt) : void 0;
  const we = Dt + Qt * ue + j, te = [], Ee = /* @__PURE__ */ new Set([
    ...(t.circuits ?? []).map((a) => a.id),
    ...(t.external_circuits ?? []).map((a) => a.id)
  ]);
  for (const a of Object.keys(e.circuits ?? {}))
    Ee.has(a) || te.push(
      `circuits.${a}: the system has no circuit with that id. It reports ${[...Ee].join(", ") || "none"}.`
    );
  for (const [a, _] of Object.entries(e.rooms ?? {}))
    k.has(_) || Object.values(e.circuits ?? {}).some(
      (E) => (E.rooms ?? []).includes(a)
    ) || te.push(
      `rooms.${a}: no room with that id or name in the system, so this block does nothing.`
    );
  return {
    width: ft,
    height: we + Ki,
    nodes: s,
    pipes: r,
    flows: n,
    labels: o,
    columns: l,
    legendY: we,
    warnings: te
  };
}
var rs = Object.defineProperty, ns = Object.getOwnPropertyDescriptor, q = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? ns(e, i) : e, n = t.length - 1, o; n >= 0; n--)
    (o = t[n]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && rs(e, i, r), r;
};
const os = "multi2zone_heating_updated", as = "multi2zone_heating/system", pt = "multi2zone-heating-diagram", ui = "multi2zone-heating-diagram-editor", fe = "#d2793a", jt = "#8494a3", si = "#6f7a86", $e = {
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
    return document.createElement(ui);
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
        os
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
          type: as,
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
    var l;
    if (!t.groups.length)
      return;
    const i = this.renderRoot.querySelector(".canvas");
    if (!i)
      return;
    const s = i.getBoundingClientRect(), r = e.clientX - s.left, n = e.clientY - s.top, o = this.renderRoot.querySelector(".tip");
    if (o && ((l = this._tip) == null ? void 0 : l.node.key) === t.key) {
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
    const r = s.clientWidth || s.getBoundingClientRect().width, n = s.clientHeight || s.getBoundingClientRect().height, o = t.offsetWidth, l = t.offsetHeight, c = 16;
    let u = e + c;
    u + o > r - 4 && (u = e - c - o), u = Math.max(4, Math.min(u, r - o - 4));
    let m = i + c;
    m + l > n - 4 && (m = i - c - l), m = Math.max(4, Math.min(m, n - l - 4)), t.style.left = `${u}px`, t.style.top = `${m}px`, t.style.visibility = "visible";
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
    const t = this._payload, e = ss(t, this.config, this._lookup), i = t.boiler;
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
    return g`
      ${t.pipes.map(
      (e) => g`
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
            fill=${e.color ?? p}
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
    const e = t.legendY, i = (o, l) => [18, 26, 34, 42, 50].map((c, u) => ({
      x: o + u * 9,
      color: l(c)
    })), s = i(112, bt), r = i(210, wt), n = (o) => o.map(
      (l) => g`
          <line
            x1=${l.x}
            y1=${e}
            x2=${l.x + 6}
            y2=${e}
            stroke=${l.color}
            stroke-width="3"
            stroke-linecap="round"
          />
        `
    );
    return g`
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
        stroke=${jt}
        stroke-dasharray="3 2"
      />
      <text x="332" y=${e + 4} font-size="9" class="muted">external</text>
      <text x="396" y=${e + 4} font-size="9" class="muted">
        R = heat request · D = demand · H = heating
      </text>
    `;
  }
  _renderNode(t) {
    const e = t.groups.length > 0, i = t.kind === "emitter" && t.fill ? t.fill : t.tone === "on" || t.tone === "warn" || t.tone === "bad" ? $e[t.tone] : "var(--divider-color)";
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
    return g`
      <g class="pump-ring" style="transform-origin:${t.x}px ${t.y}px">
        <circle
          cx=${t.x}
          cy=${t.y}
          r="18"
          fill="none"
          stroke=${t.fill ?? fe}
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
        stroke=${t.fill ?? jt}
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
          fill=${t.on ? t.fill ?? fe : jt}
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
      const e = t.x + 8, i = t.y + 8, s = t.h - 16, r = t.on && t.fill ? t.fill : jt;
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
        <circle cx=${t.x + t.w - 14} cy=${t.y + 14} r="4" fill=${fe} />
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
                ` : p}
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
                ` : p}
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
                ` : p}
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
                ` : p}
          ${(t.badges ?? []).map(
          (e, i) => g`
                <rect
                  x=${t.x + t.w - 30 + i * 10}
                  y=${t.y + t.h - 20}
                  width="8"
                  height="10"
                  rx="2"
                  fill=${e.on ? $e.on : "transparent"}
                  stroke=${e.on ? $e.on : "var(--divider-color)"}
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
tt.styles = qt`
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
  Vt(pt)
], tt);
let Ot = class extends Y {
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
Ot.styles = qt`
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
  Vt(ui)
], Ot);
function ls() {
  window.customCards = window.customCards || [], !window.customCards.some((t) => t.type === pt) && window.customCards.push({
    type: pt,
    name: "Multi2Zone Heating Diagram",
    description: "Hydraulic schematic of the heating system with live temperatures and hover detail.",
    preview: !1,
    documentationURL: "https://github.com/gume/multi2zone-heating-card"
  });
}
ls();
const fi = "0.3.9";
var cs = Object.defineProperty, hs = Object.getOwnPropertyDescriptor, it = (t, e, i, s) => {
  for (var r = s > 1 ? void 0 : s ? hs(e, i) : e, n = t.length - 1, o; n >= 0; n--)
    (o = t[n]) && (r = (s ? o(e, i, r) : o(r)) || r);
  return s && r && cs(e, i, r), r;
};
const ds = "multi2zone_heating_updated", ps = "multi2zone_heating/system", zt = "multi2zone-heating-card", $i = "multi2zone-heating-card-editor";
let ut = class extends Y {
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
        ds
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
          type: ps,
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
ut.styles = qt`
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
  Vt(zt)
], ut);
let Mt = class extends Y {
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
Mt.styles = qt`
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
  Vt($i)
], Mt);
window.customCards = window.customCards || [];
window.customCards.push({
  type: zt,
  name: "Multi2Zone Heating",
  description: "Topology, demand, inhibition and parity for a Multi2Zone heating system.",
  preview: !1,
  documentationURL: "https://github.com/gume/multi2zone-heating-card"
});
window.multi2zoneHeatingCard = fi;
console.info(
  `%c MULTI2ZONE %c ${fi} %c ${zt}, ${pt}`,
  "color: white; background: #2e7d32; font-weight: 700;",
  "color: #2e7d32; background: white; font-weight: 700;",
  "color: #6b7a8c; font-weight: 400;"
);
export {
  ut as Multi2ZoneHeatingCard,
  Mt as Multi2ZoneHeatingCardEditor
};
//# sourceMappingURL=multi2zone-heating-card.js.map
