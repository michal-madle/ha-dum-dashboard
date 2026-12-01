const Lt = globalThis, Gt = Lt.ShadowRoot && (Lt.ShadyCSS === void 0 || Lt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Zt = /* @__PURE__ */ Symbol(), ye = /* @__PURE__ */ new WeakMap();
let Re = class {
  constructor(t, e, n) {
    if (this._$cssResult$ = !0, n !== Zt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (Gt && t === void 0) {
      const n = e !== void 0 && e.length === 1;
      n && (t = ye.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), n && ye.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const gt = (i) => new Re(typeof i == "string" ? i : i + "", void 0, Zt), W = (i, ...t) => {
  const e = i.length === 1 ? i[0] : t.reduce((n, s, o) => n + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + i[o + 1], i[0]);
  return new Re(e, i, Zt);
}, Je = (i, t) => {
  if (Gt) i.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const n = document.createElement("style"), s = Lt.litNonce;
    s !== void 0 && n.setAttribute("nonce", s), n.textContent = e.cssText, i.appendChild(n);
  }
}, $e = Gt ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const n of t.cssRules) e += n.cssText;
  return gt(e);
})(i) : i;
const { is: Qe, defineProperty: tn, getOwnPropertyDescriptor: en, getOwnPropertyNames: nn, getOwnPropertySymbols: sn, getPrototypeOf: on } = Object, Bt = globalThis, xe = Bt.trustedTypes, an = xe ? xe.emptyScript : "", rn = Bt.reactiveElementPolyfillSupport, St = (i, t) => i, Pt = { toAttribute(i, t) {
  switch (t) {
    case Boolean:
      i = i ? an : null;
      break;
    case Object:
    case Array:
      i = i == null ? i : JSON.stringify(i);
  }
  return i;
}, fromAttribute(i, t) {
  let e = i;
  switch (t) {
    case Boolean:
      e = i !== null;
      break;
    case Number:
      e = i === null ? null : Number(i);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(i);
      } catch {
        e = null;
      }
  }
  return e;
} }, Xt = (i, t) => !Qe(i, t), we = { attribute: !0, type: String, converter: Pt, reflect: !1, useDefault: !1, hasChanged: Xt };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), Bt.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let mt = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = we) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(t, n, e);
      s !== void 0 && tn(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, e, n) {
    const { get: s, set: o } = en(this.prototype, t) ?? { get() {
      return this[e];
    }, set(a) {
      this[e] = a;
    } };
    return { get: s, set(a) {
      const r = s?.call(this);
      o?.call(this, a), this.requestUpdate(t, r, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? we;
  }
  static _$Ei() {
    if (this.hasOwnProperty(St("elementProperties"))) return;
    const t = on(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(St("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(St("properties"))) {
      const e = this.properties, n = [...nn(e), ...sn(e)];
      for (const s of n) this.createProperty(s, e[s]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [n, s] of e) this.elementProperties.set(n, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, n] of this.elementProperties) {
      const s = this._$Eu(e, n);
      s !== void 0 && this._$Eh.set(s, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const n = new Set(t.flat(1 / 0).reverse());
      for (const s of n) e.unshift($e(s));
    } else t !== void 0 && e.push($e(t));
    return e;
  }
  static _$Eu(t, e) {
    const n = e.attribute;
    return n === !1 ? void 0 : typeof n == "string" ? n : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
  }
  addController(t) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const n of e.keys()) this.hasOwnProperty(n) && (t.set(n, this[n]), delete this[n]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Je(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, e, n) {
    this._$AK(t, n);
  }
  _$ET(t, e) {
    const n = this.constructor.elementProperties.get(t), s = this.constructor._$Eu(t, n);
    if (s !== void 0 && n.reflect === !0) {
      const o = (n.converter?.toAttribute !== void 0 ? n.converter : Pt).toAttribute(e, n.type);
      this._$Em = t, o == null ? this.removeAttribute(s) : this.setAttribute(s, o), this._$Em = null;
    }
  }
  _$AK(t, e) {
    const n = this.constructor, s = n._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const o = n.getPropertyOptions(s), a = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : Pt;
      this._$Em = s;
      const r = a.fromAttribute(e, o.type);
      this[s] = r ?? this._$Ej?.get(s) ?? r, this._$Em = null;
    }
  }
  requestUpdate(t, e, n, s = !1, o) {
    if (t !== void 0) {
      const a = this.constructor;
      if (s === !1 && (o = this[t]), n ??= a.getPropertyOptions(t), !((n.hasChanged ?? Xt)(o, e) || n.useDefault && n.reflect && o === this._$Ej?.get(t) && !this.hasAttribute(a._$Eu(t, n)))) return;
      this.C(t, e, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: n, reflect: s, wrapped: o }, a) {
    n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, a ?? e ?? this[t]), o !== !0 || a !== void 0) || (this._$AL.has(t) || (this.hasUpdated || n || (e = void 0), this._$AL.set(t, e)), s === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [s, o] of this._$Ep) this[s] = o;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [s, o] of n) {
        const { wrapped: a } = o, r = this[s];
        a !== !0 || this._$AL.has(s) || r === void 0 || this.C(s, void 0, o, r);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), this._$EO?.forEach((n) => n.hostUpdate?.()), this.update(e)) : this._$EM();
    } catch (n) {
      throw t = !1, this._$EM(), n;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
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
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
mt.elementStyles = [], mt.shadowRootOptions = { mode: "open" }, mt[St("elementProperties")] = /* @__PURE__ */ new Map(), mt[St("finalized")] = /* @__PURE__ */ new Map(), rn?.({ ReactiveElement: mt }), (Bt.reactiveElementVersions ??= []).push("2.1.2");
const Jt = globalThis, ke = (i) => i, Ft = Jt.trustedTypes, _e = Ft ? Ft.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, Ue = "$lit$", it = `lit$${Math.random().toFixed(9).slice(2)}$`, Be = "?" + it, ln = `<${Be}>`, ct = document, Mt = () => ct.createComment(""), Ct = (i) => i === null || typeof i != "object" && typeof i != "function", Qt = Array.isArray, dn = (i) => Qt(i) || typeof i?.[Symbol.iterator] == "function", Yt = `[ 	
\f\r]`, _t = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Ae = /-->/g, Se = />/g, rt = RegExp(`>|${Yt}(?:([^\\s"'>=/]+)(${Yt}*=${Yt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Me = /'/g, Ce = /"/g, Ie = /^(?:script|style|textarea|title)$/i, hn = (i) => (t, ...e) => ({ _$litType$: i, strings: t, values: e }), u = hn(1), vt = /* @__PURE__ */ Symbol.for("lit-noChange"), f = /* @__PURE__ */ Symbol.for("lit-nothing"), Te = /* @__PURE__ */ new WeakMap(), dt = ct.createTreeWalker(ct, 129);
function He(i, t) {
  if (!Qt(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return _e !== void 0 ? _e.createHTML(t) : t;
}
const cn = (i, t) => {
  const e = i.length - 1, n = [];
  let s, o = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", a = _t;
  for (let r = 0; r < e; r++) {
    const l = i[r];
    let d, m, h = -1, p = 0;
    for (; p < l.length && (a.lastIndex = p, m = a.exec(l), m !== null); ) p = a.lastIndex, a === _t ? m[1] === "!--" ? a = Ae : m[1] !== void 0 ? a = Se : m[2] !== void 0 ? (Ie.test(m[2]) && (s = RegExp("</" + m[2], "g")), a = rt) : m[3] !== void 0 && (a = rt) : a === rt ? m[0] === ">" ? (a = s ?? _t, h = -1) : m[1] === void 0 ? h = -2 : (h = a.lastIndex - m[2].length, d = m[1], a = m[3] === void 0 ? rt : m[3] === '"' ? Ce : Me) : a === Ce || a === Me ? a = rt : a === Ae || a === Se ? a = _t : (a = rt, s = void 0);
    const c = a === rt && i[r + 1].startsWith("/>") ? " " : "";
    o += a === _t ? l + ln : h >= 0 ? (n.push(d), l.slice(0, h) + Ue + l.slice(h) + it + c) : l + it + (h === -2 ? r : c);
  }
  return [He(i, o + (i[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), n];
};
class Tt {
  constructor({ strings: t, _$litType$: e }, n) {
    let s;
    this.parts = [];
    let o = 0, a = 0;
    const r = t.length - 1, l = this.parts, [d, m] = cn(t, e);
    if (this.el = Tt.createElement(d, n), dt.currentNode = this.el.content, e === 2 || e === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (s = dt.nextNode()) !== null && l.length < r; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const h of s.getAttributeNames()) if (h.endsWith(Ue)) {
          const p = m[a++], c = s.getAttribute(h).split(it), v = /([.?@])?(.*)/.exec(p);
          l.push({ type: 1, index: o, name: v[2], strings: c, ctor: v[1] === "." ? pn : v[1] === "?" ? mn : v[1] === "@" ? fn : It }), s.removeAttribute(h);
        } else h.startsWith(it) && (l.push({ type: 6, index: o }), s.removeAttribute(h));
        if (Ie.test(s.tagName)) {
          const h = s.textContent.split(it), p = h.length - 1;
          if (p > 0) {
            s.textContent = Ft ? Ft.emptyScript : "";
            for (let c = 0; c < p; c++) s.append(h[c], Mt()), dt.nextNode(), l.push({ type: 2, index: ++o });
            s.append(h[p], Mt());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Be) l.push({ type: 2, index: o });
      else {
        let h = -1;
        for (; (h = s.data.indexOf(it, h + 1)) !== -1; ) l.push({ type: 7, index: o }), h += it.length - 1;
      }
      o++;
    }
  }
  static createElement(t, e) {
    const n = ct.createElement("template");
    return n.innerHTML = t, n;
  }
}
function yt(i, t, e = i, n) {
  if (t === vt) return t;
  let s = n !== void 0 ? e._$Co?.[n] : e._$Cl;
  const o = Ct(t) ? void 0 : t._$litDirective$;
  return s?.constructor !== o && (s?._$AO?.(!1), o === void 0 ? s = void 0 : (s = new o(i), s._$AT(i, e, n)), n !== void 0 ? (e._$Co ??= [])[n] = s : e._$Cl = s), s !== void 0 && (t = yt(i, s._$AS(i, t.values), s, n)), t;
}
class un {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: n } = this._$AD, s = (t?.creationScope ?? ct).importNode(e, !0);
    dt.currentNode = s;
    let o = dt.nextNode(), a = 0, r = 0, l = n[0];
    for (; l !== void 0; ) {
      if (a === l.index) {
        let d;
        l.type === 2 ? d = new Et(o, o.nextSibling, this, t) : l.type === 1 ? d = new l.ctor(o, l.name, l.strings, this, t) : l.type === 6 && (d = new gn(o, this, t)), this._$AV.push(d), l = n[++r];
      }
      a !== l?.index && (o = dt.nextNode(), a++);
    }
    return dt.currentNode = ct, s;
  }
  p(t) {
    let e = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(t, n, e), e += n.strings.length - 2) : n._$AI(t[e])), e++;
  }
}
class Et {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, e, n, s) {
    this.type = 2, this._$AH = f, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = n, this.options = s, this._$Cv = s?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && t?.nodeType === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = yt(this, t, e), Ct(t) ? t === f || t == null || t === "" ? (this._$AH !== f && this._$AR(), this._$AH = f) : t !== this._$AH && t !== vt && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : dn(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== f && Ct(this._$AH) ? this._$AA.nextSibling.data = t : this.T(ct.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: e, _$litType$: n } = t, s = typeof n == "number" ? this._$AC(t) : (n.el === void 0 && (n.el = Tt.createElement(He(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === s) this._$AH.p(e);
    else {
      const o = new un(s, this), a = o.u(this.options);
      o.p(e), this.T(a), this._$AH = o;
    }
  }
  _$AC(t) {
    let e = Te.get(t.strings);
    return e === void 0 && Te.set(t.strings, e = new Tt(t)), e;
  }
  k(t) {
    Qt(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let n, s = 0;
    for (const o of t) s === e.length ? e.push(n = new Et(this.O(Mt()), this.O(Mt()), this, this.options)) : n = e[s], n._$AI(o), s++;
    s < e.length && (this._$AR(n && n._$AB.nextSibling, s), e.length = s);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    for (this._$AP?.(!1, !0, e); t !== this._$AB; ) {
      const n = ke(t).nextSibling;
      ke(t).remove(), t = n;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class It {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, n, s, o) {
    this.type = 1, this._$AH = f, this._$AN = void 0, this.element = t, this.name = e, this._$AM = s, this.options = o, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = f;
  }
  _$AI(t, e = this, n, s) {
    const o = this.strings;
    let a = !1;
    if (o === void 0) t = yt(this, t, e, 0), a = !Ct(t) || t !== this._$AH && t !== vt, a && (this._$AH = t);
    else {
      const r = t;
      let l, d;
      for (t = o[0], l = 0; l < o.length - 1; l++) d = yt(this, r[n + l], e, l), d === vt && (d = this._$AH[l]), a ||= !Ct(d) || d !== this._$AH[l], d === f ? t = f : t !== f && (t += (d ?? "") + o[l + 1]), this._$AH[l] = d;
    }
    a && !s && this.j(t);
  }
  j(t) {
    t === f ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class pn extends It {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === f ? void 0 : t;
  }
}
class mn extends It {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== f);
  }
}
class fn extends It {
  constructor(t, e, n, s, o) {
    super(t, e, n, s, o), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = yt(this, t, e, 0) ?? f) === vt) return;
    const n = this._$AH, s = t === f && n !== f || t.capture !== n.capture || t.once !== n.once || t.passive !== n.passive, o = t !== f && (n === f || s);
    s && this.element.removeEventListener(this.name, this, n), o && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class gn {
  constructor(t, e, n) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    yt(this, t);
  }
}
const bn = Jt.litHtmlPolyfillSupport;
bn?.(Tt, Et), (Jt.litHtmlVersions ??= []).push("3.3.3");
const vn = (i, t, e) => {
  const n = e?.renderBefore ?? t;
  let s = n._$litPart$;
  if (s === void 0) {
    const o = e?.renderBefore ?? null;
    n._$litPart$ = s = new Et(t.insertBefore(Mt(), o), o, void 0, e ?? {});
  }
  return s._$AI(i), s;
};
const te = globalThis;
class I extends mt {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = vn(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return vt;
  }
}
I._$litElement$ = !0, I.finalized = !0, te.litElementHydrateSupport?.({ LitElement: I });
const yn = te.litElementPolyfillSupport;
yn?.({ LitElement: I });
(te.litElementVersions ??= []).push("4.2.2");
const We = /* @__PURE__ */ Symbol.for(""), $n = (i) => {
  if (i?.r === We) return i?._$litStatic$;
}, ee = (i) => ({ _$litStatic$: i, r: We }), Ee = /* @__PURE__ */ new Map(), xn = (i) => (t, ...e) => {
  const n = e.length;
  let s, o;
  const a = [], r = [];
  let l, d = 0, m = !1;
  for (; d < n; ) {
    for (l = t[d]; d < n && (o = e[d], (s = $n(o)) !== void 0); ) l += s + t[++d], m = !0;
    d !== n && r.push(o), a.push(l), d++;
  }
  if (d === n && a.push(t[n]), m) {
    const h = a.join("$$lit$$");
    (t = Ee.get(h)) === void 0 && (a.raw = a, Ee.set(h, t = a)), e = r;
  }
  return i(t, ...e);
}, ne = xn(u);
const wn = { attribute: !0, type: String, converter: Pt, reflect: !1, hasChanged: Xt }, kn = (i = wn, t, e) => {
  const { kind: n, metadata: s } = e;
  let o = globalThis.litPropertyMetadata.get(s);
  if (o === void 0 && globalThis.litPropertyMetadata.set(s, o = /* @__PURE__ */ new Map()), n === "setter" && ((i = Object.create(i)).wrapped = !0), o.set(e.name, i), n === "accessor") {
    const { name: a } = e;
    return { set(r) {
      const l = t.get.call(this);
      t.set.call(this, r), this.requestUpdate(a, l, i, !0, r);
    }, init(r) {
      return r !== void 0 && this.C(a, void 0, i, r), r;
    } };
  }
  if (n === "setter") {
    const { name: a } = e;
    return function(r) {
      const l = this[a];
      t.call(this, r), this.requestUpdate(a, l, i, !0, r);
    };
  }
  throw Error("Unsupported decorator location: " + n);
};
function b(i) {
  return (t, e) => typeof e == "object" ? kn(i, t, e) : ((n, s, o) => {
    const a = s.hasOwnProperty(o);
    return s.constructor.createProperty(o, n), a ? Object.getOwnPropertyDescriptor(s, o) : void 0;
  })(i, t, e);
}
function N(i) {
  return b({ ...i, state: !0, attribute: !1 });
}
function ft(i, t = {}) {
  return i.length < 2 ? u`${i[0] ?? f}` : u`<span class="joined ${t.whole ? "whole" : ""}">${i.map(
    (e, n) => u`${n ? u`<span class="joined-sep"><span class="joined-dot">\u00a0·</span> </span>` : f}<span class="joined-part">${e}</span>`
  )}</span>`;
}
function bt(i, t = {}) {
  return ft(i.split(" · "), t);
}
function jt(i, t) {
  i.querySelectorAll(".joined").forEach((e) => {
    const n = `${t}|${e.textContent}`;
    if (e.dataset.fit === n) return;
    e.classList.remove("stacked", "flow", "probe");
    const s = [...e.querySelectorAll(":scope > .joined-sep")];
    s.forEach((l) => l.classList.remove("break"));
    const o = [...e.querySelectorAll(":scope > .joined-part")], a = o.map((l) => l.getBoundingClientRect());
    if (!a.length || !a[0].width) {
      delete e.dataset.fit;
      return;
    }
    e.dataset.fit = n;
    const r = s.filter((l, d) => a[d + 1].top > a[d].top + 1);
    if (r.length) {
      if (!e.classList.contains("whole")) {
        e.classList.add("probe");
        const l = o.some((d) => d.scrollWidth > d.clientWidth + 0.5);
        if (e.classList.remove("probe"), l) {
          e.classList.add("flow");
          return;
        }
      }
      e.classList.add("stacked"), r.forEach((l) => l.classList.add("break"));
    }
  });
}
const se = W`
  .joined {
    min-width: 0;
  }

  .joined-part {
    white-space: nowrap;
  }

  .joined-only {
    display: none;
  }

  .joined.stacked .joined-only {
    display: inline;
  }

  /* Where the line breaks the dot goes; the space stays, so a copied or read text keeps its words apart. */
  .joined.stacked .joined-sep.break .joined-dot {
    display: none;
  }

  .joined.stacked .joined-sep.break::after {
    content: "\\A";
    white-space: pre;
  }

  /* Measuring only: every part on its own line. */
  .joined.probe {
    display: block;
  }

  .joined.probe .joined-part {
    display: block;
  }

  .joined.flow .joined-part {
    white-space: normal;
  }

  /* A part on its own line that is still too long (measured before the font or the width settled, iPhone) wraps
     rather than pushing the card wider than the screen. */
  .joined.stacked .joined-part {
    white-space: normal;
  }

  .joined.flow .joined-sep {
    white-space: nowrap;
  }
`, _n = '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", Inter, Roboto, "Helvetica Neue", sans-serif', Ht = W`
  :host {
    font-family: ${gt(_n)};
    font-feature-settings: "tnum" 1;
    -webkit-font-smoothing: antialiased;
  }
`, Ve = 25, Rt = 5, Ye = 21, ie = ["off", "cool", "wind_free", "heat", "fan_only", "dry", "auto", "sleep"], An = ["plan", "manual", "boost", "off"];
function oe(i) {
  return i === void 0 || i === "" || i === "unavailable" || i === "unknown";
}
function ot(i) {
  return Array.isArray(i) ? i.filter((t) => typeof t == "string") : [];
}
function ut(i) {
  const t = typeof i == "string" ? Number.parseFloat(i) : i;
  return typeof t == "number" && Number.isFinite(t) ? t : void 0;
}
function ht(i, t) {
  const e = t?.state;
  if (!t || oe(e)) return;
  if (i === "heating") {
    if (e === "auto") return "plan";
    if (e === "off") return "off";
    if (e === "heat") {
      const s = ut(t.attributes.temperature);
      return s !== void 0 && s <= Rt ? "off" : s === Ve ? "boost" : "manual";
    }
    return;
  }
  const n = String(t.attributes.preset_mode ?? "");
  return e === "off" ? "off" : e === "cool" && n === "wind_free" ? "wind_free" : n === "sleep" ? "sleep" : e === "heat_cool" ? "auto" : ie.includes(e) ? e : void 0;
}
function Ut(i, t) {
  const e = ht(i, t);
  return e === void 0 ? void 0 : e !== "off";
}
function Sn(i, t, e, n, s) {
  if (n.includes(s)) return n.length > 1 ? n.filter((a) => a !== s) : n;
  const o = Ut(i, t?.states[s]);
  return o === void 0 ? n : e.filter((a) => Ut(i, t?.states[a.entity]) === o).map((a) => a.entity);
}
function Mn(i, t) {
  return t.flatMap((e) => {
    const n = ut(i?.states[e]?.attributes.temperature);
    return n === void 0 ? [] : [{ entity: e, value: n }];
  });
}
function Cn(i, t, e) {
  const n = new Set(e.map((s) => ht(i, t?.states[s])).filter((s) => s !== void 0));
  return n.size === 1 ? [...n][0] : void 0;
}
function Tn(i, t) {
  const e = i === "heating" ? 0.5 : 1, n = ut(t?.attributes.min_temp) ?? (i === "heating" ? 5 : 16), s = ut(t?.attributes.max_temp) ?? (i === "heating" ? 25 : 30);
  return { min: Math.ceil(n / e) * e, max: Math.floor(s / e) * e, step: e };
}
function En(i) {
  const t = ot(i?.attributes.hvac_modes), e = ot(i?.attributes.preset_modes);
  return ie.filter((n) => n === "wind_free" ? t.includes("cool") && e.includes("wind_free") : n === "sleep" ? e.includes("sleep") : n === "auto" ? t.includes("auto") || t.includes("heat_cool") : t.includes(n));
}
function Nn(i, t, e) {
  const n = t.map((s) => ot(i?.states[s]?.attributes[e])).filter((s) => s.length);
  return n.length ? n[0].filter((s) => n.every((o) => o.includes(s))) : [];
}
function zn(i, t, e) {
  const n = new Set(t.map((s) => i?.states[s]?.attributes[e]).filter((s) => typeof s == "string"));
  return n.size === 1 ? [...n][0] : void 0;
}
function Kt(i) {
  return !!i?.services?.tado_ce?.set_climate_timer;
}
function Ne(i) {
  return `${String(Math.floor(i / 60)).padStart(2, "0")}:${String(i % 60).padStart(2, "0")}:00`;
}
function On(i, t, e, n) {
  const s = e.mode ?? (e.temperature !== void 0 ? "manual" : ht("heating", t));
  if (s === void 0) return [];
  if (s === "plan") return [{ domain: "climate", service: "set_hvac_mode", data: { entity_id: i, hvac_mode: "auto" } }];
  if (s === "off") {
    const d = e.manualFor ?? "forever";
    if (!n || d === "forever") return [{ domain: "climate", service: "set_hvac_mode", data: { entity_id: i, hvac_mode: "off" } }];
    const m = { entity_id: i, temperature: Rt };
    return d === "next" ? m.overlay = "next_time_block" : m.time_period = Ne(Number(d)), [{ domain: "tado_ce", service: "set_climate_timer", data: m }];
  }
  const o = ut(t?.attributes.temperature), a = s === "boost" ? Ve : e.temperature ?? (o !== void 0 && o > Rt ? o : Ye);
  if (!n)
    return s === "manual" ? [{ domain: "climate", service: "set_temperature", data: { entity_id: i, temperature: a, hvac_mode: "heat" } }] : [];
  const r = e.manualFor ?? (s === "boost" ? "30" : "next"), l = { entity_id: i, temperature: a };
  return r === "next" ? l.overlay = "next_time_block" : r === "forever" ? l.overlay = "manual" : l.time_period = Ne(Number(r)), [{ domain: "tado_ce", service: "set_climate_timer", data: l }];
}
function Ln(i, t, e) {
  const n = [], s = { entity_id: i }, o = ot(t?.attributes.hvac_modes), a = ot(t?.attributes.preset_modes), r = String(t?.attributes.preset_mode ?? ""), l = e.mode;
  if (l !== void 0) {
    const d = (h) => n.push({ domain: "climate", service: "set_hvac_mode", data: { ...s, hvac_mode: h } }), m = (h) => n.push({ domain: "climate", service: "set_preset_mode", data: { ...s, preset_mode: h } });
    l === "wind_free" ? (d("cool"), m("wind_free")) : l === "sleep" ? ((t?.state === "off" || oe(t?.state)) && d("cool"), m("sleep")) : (d(l === "auto" ? o.includes("auto") ? "auto" : "heat_cool" : l), l !== "off" && (r === "wind_free" || r === "sleep") && a.includes("none") && m("none"));
  }
  return e.temperature !== void 0 && l !== "off" && n.push({ domain: "climate", service: "set_temperature", data: { ...s, temperature: Math.round(e.temperature) } }), e.fan !== void 0 && ot(t?.attributes.fan_modes).includes(e.fan) && n.push({ domain: "climate", service: "set_fan_mode", data: { ...s, fan_mode: e.fan } }), e.swing !== void 0 && ot(t?.attributes.swing_modes).includes(e.swing) && n.push({ domain: "climate", service: "set_swing_mode", data: { ...s, swing_mode: e.swing } }), n;
}
function Dn(i, t) {
  const e = t.mode;
  return e === void 0 ? i?.state : e === "wind_free" || e === "sleep" && (i?.state === "off" || oe(i?.state)) ? "cool" : e === "sleep" ? i?.state : e === "auto" ? ot(i?.attributes.hvac_modes).includes("auto") ? "auto" : "heat_cool" : e;
}
function Pn(i, t, e) {
  const n = Math.round(t * 60), s = [{ delay: { hours: Math.floor(n / 3600), minutes: Math.floor(n % 3600 / 60), seconds: n % 60 } }];
  return e !== void 0 && s.push({ condition: "state", entity_id: i, state: e }), s.push({ action: "climate.set_hvac_mode", target: { entity_id: i }, data: { hvac_mode: "off" } }), { type: "execute_script", sequence: s };
}
var Fn = Object.defineProperty, K = (i, t, e, n) => {
  for (var s = void 0, o = i.length - 1, a; o >= 0; o--)
    (a = i[o]) && (s = a(t, e, s) || s);
  return s && Fn(t, e, s), s;
};
const jn = ["next", "30", "60", "180", "forever"], Rn = [0, 60, 180, 480], he = class he extends I {
  constructor() {
    super(...arguments), this.system = "heating", this.rooms = [], this.selected = [], this.prefix = "hdk", this.delayMs = 2e3, this.draft = {}, this.busy = !1, this.error = "";
  }
  updated() {
    jt(this.renderRoot, String(Math.round(this.getBoundingClientRect().width)));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.flush();
  }
  willUpdate(t) {
    (t.has("system") && t.get("system") !== void 0 || t.has("rooms") && t.get("rooms") !== void 0) && this.flush(t.get("selected") ?? this.selected, t.get("system") ?? this.system);
  }
  /** Sends what waits at once (the sheet closes). */
  async flush(t = this.selected, e = this.system) {
    window.clearTimeout(this.timer), this.timer = void 0;
    const n = this.draft;
    Object.keys(n).length && (this.draft = {}, await this.send(n, t, e));
  }
  change(t) {
    this.draft = { ...this.draft, ...t }, this.error = "", this.busy = !0, window.clearTimeout(this.timer), this.timer = window.setTimeout(() => {
      this.flush();
    }, this.delayMs);
  }
  /** Sends a draft to the rooms it was made for, with the system it was made in (the popup may have switched since). */
  async send(t, e, n) {
    const s = this.hass;
    if (!s) return;
    this.busy = !0;
    const o = Kt(s);
    try {
      for (const a of e) {
        const r = s.states[a];
        if (!r || ht(n, r) === void 0) continue;
        const l = n === "heating" ? On(a, r, t, o) : Ln(a, r, t);
        for (const h of l) await s.callService(h.domain, h.service, h.data);
        const d = t.offAfter ?? 0, m = n === "cooling" ? Dn(r, t) : void 0;
        d > 0 && m !== void 0 && m !== "off" && await s.callWS(Pn(a, d, m));
      }
      this.dispatchEvent(new CustomEvent("hdk-sent", { bubbles: !0, composed: !0 }));
    } catch (a) {
      this.error = `${this.texts?.failed ?? "Failed"}: ${a instanceof Error ? a.message : String(a)}`, this.dispatchEvent(new CustomEvent("hdk-error", { detail: { message: this.error }, bubbles: !0, composed: !0 }));
    } finally {
      this.busy = this.timer !== void 0;
    }
  }
  name(t) {
    return this.rooms.find((e) => e.entity === t)?.name ?? t;
  }
  degrees(t) {
    const e = this.i18n;
    return `${e ? this.system === "heating" ? e.half(t) : e.whole(t) : String(t)}°`;
  }
  /** The state of a room in words for its tile ("Chlazení · 22°", "Plán · 21°", "Vypnuto"). */
  roomText(t) {
    const e = this.texts, n = this.hass?.states[t], s = ht(this.system, n);
    if (s === void 0) return e.unavailable;
    const o = ut(n?.attributes.temperature);
    return s !== "off" && s !== "boost" && s !== "fan_only" && o !== void 0 ? `${e.modes[s]} · ${this.degrees(o)}` : e.modes[s];
  }
  selectRoom(t) {
    const e = Sn(this.system, this.hass, this.rooms, this.selected, t);
    e.join() !== this.selected.join() && (this.flush(this.selected), this.selected = e, this.dispatchEvent(new CustomEvent("hdk-select-rooms", { detail: { selected: e }, bubbles: !0, composed: !0 })));
  }
  render() {
    const t = this.texts, e = this.i18n;
    if (!t || !e) return f;
    const n = this.hass, s = n?.states[this.selected[0]], { min: o, max: a, step: r } = Tn(this.system, s), l = Mn(n, this.selected), d = [...new Set(l.map(($) => $.value))], m = Cn(this.system, n, this.selected), h = this.draft.mode ?? m, p = this.draft.temperature === void 0 && d.length > 1, c = d[0], v = this.draft.temperature ?? (h === "boost" ? 25 : h === "manual" && c !== void 0 && c <= Rt ? Ye : c), y = h === "off" || h === "fan_only", w = y && h !== void 0 ? t.modes[h] : p ? `${this.degrees(Math.min(...d)).replace(/°$/, "")}–${this.degrees(Math.max(...d))}` : v !== void 0 ? this.degrees(v) : "––", g = this.selected.flatMap(($) => {
      const C = ut(n?.states[$]?.attributes.current_temperature);
      return C === void 0 ? [] : [{ id: $, text: `${e.one(C)} °C` }];
    }), x = this.system === "heating" && this.selected.length === 1 && n?.states[this.selected[0]]?.attributes.hvac_action === "heating", A = p ? t.targets(l.map(($) => `${this.name($.entity)} ${this.degrees($.value)}`).join(" · ")) : g.length ? t.now(this.selected.length === 1 ? `${g[0].text}${x ? ` · ${t.heats}` : ""}` : g.map(($) => `${this.name($.id)} ${$.text}`).join(" · ")) : "", M = this.system === "heating" ? An.filter(($) => $ !== "boost" || Kt(n)) : ie.filter(($) => this.selected.some((C) => En(n?.states[C]).includes($))), _ = this.draft.mode === void 0 && m === void 0 && this.selected.length > 1, z = this.system === "cooling" && (h === "off" || h === "fan_only");
    return u`
      <div class="rooms" role="group" aria-label=${t.rooms}>
        ${this.rooms.map(($) => {
      const C = n?.states[$.entity], X = Ut(this.system, C), at = this.selected.includes($.entity);
      return ze(this.prefix, {
        name: $.name,
        text: this.roomText($.entity),
        state: at ? "on" : X ? "idle" : "off",
        disabled: X === void 0,
        pressed: at,
        onPress: () => this.selectRoom($.entity)
      });
    })}
      </div>
      <div class="target">
        <div class="big ${y ? "word" : ""}" aria-live="polite">${w}</div>
        <div class="sub">${A}</div>
        ${this.busy ? u`<span class="busy" role="status" aria-label=${t.sending}
              ><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10 2.5a7.5 7.5 0 1 1-7.5 7.5"></path></svg
            ></span>` : f}
      </div>
      <div class="slider">
        ${Un(this.prefix, {
      min: o,
      max: a,
      step: r,
      value: v ?? o,
      mixed: p,
      marks: p ? d : [],
      label: t.temperature,
      valueText: v !== void 0 ? this.degrees(v) : "",
      minLabel: this.degrees(o),
      maxLabel: this.degrees(a),
      disabled: z || !this.selected.length,
      onChange: ($) => (
        // Moving the temperature of the heating is Ručně (spec: „Posunutí teploty přepne Plán na Ručně“).
        this.change(this.system === "heating" && h !== "manual" ? { temperature: $, mode: "manual" } : { temperature: $ })
      )
    })}
      </div>
      <h3>${t.mode}</h3>
      ${this.system === "heating" ? Nt(this.prefix, {
      label: t.mode,
      options: M.map(($) => ({ value: $, label: t.modes[$] })),
      value: h ?? "",
      onSelect: ($) => this.change({ mode: $, ...$ === "plan" || $ === "off" ? { temperature: void 0 } : {} })
    }) : u`<div class="modes" role="group" aria-label=${t.mode}>
            ${M.map(
      ($) => ze(this.prefix, {
        centered: !0,
        name: t.modes[$],
        state: h === $ ? "on" : "idle",
        pressed: h === $,
        onPress: () => this.change({ mode: $ })
      })
    )}
          </div>`}
      ${_ ? u`<div class="note">${bt(t.mixedModes(this.selected.map(($) => `${this.name($)} ${t.modes[ht(this.system, n?.states[$]) ?? "off"] ?? ""}`).join(" · ")))}</div>` : f}
      ${(p || _) && !Object.keys(this.draft).length ? u`<div class="note">${t.firstChange}</div>` : f}
      ${this.system === "heating" ? this.renderManualFor(h) : [this.renderAttribute("fan"), this.renderAttribute("swing"), this.renderOffAfter(h)]}
      ${this.error ? u`<div class="error" role="alert">${this.error}</div>` : f}
      ${this.selected.length === 1 ? u`<button
            class="detail"
            type="button"
            @click=${() => this.dispatchEvent(new CustomEvent("hdk-more-info", { detail: { entityId: this.selected[0] }, bubbles: !0, composed: !0 }))}
          >
            ${t.detail}<span aria-hidden="true"> ›</span>
          </button>` : f}
    `;
  }
  renderManualFor(t) {
    const e = this.texts;
    if (!Kt(this.hass)) return f;
    const n = t === "off", s = t === "manual" || t === "boost" || n, o = this.draft.manualFor ?? (t === "boost" ? "30" : n ? "forever" : "next"), a = Number(o), r = () => this.i18n.time(Date.now() + a * 6e4), l = s ? n ? o === "next" ? e.offUntilNextPlan : o === "forever" ? e.offUntilChanged : e.offUntilTime(r()) : o === "next" ? e.untilNextPlan : o === "forever" ? e.untilChanged : e.untilTime(r()) : "", d = n ? e.offFor : e.manualFor;
    return u`<h3>${d}</h3>
      ${Nt(this.prefix, {
      label: d,
      options: jn.map((m) => ({ value: m, label: e.manualForChoices[m] })),
      value: o,
      disabled: !s,
      wrap: !0,
      onSelect: (m) => this.change({ manualFor: m, ...this.draft.mode === void 0 && t ? { mode: t } : {} })
    })}
      <div class="footer">${l}</div>`;
  }
  /** Síla větru or Směr proudění: the choices every selected air conditioner offers; none, no section. */
  renderAttribute(t) {
    const e = this.texts, n = Nn(this.hass, this.selected, t === "fan" ? "fan_modes" : "swing_modes");
    if (!n.length) return f;
    const s = t === "fan" ? e.fanModes : e.swingModes, o = this.draft[t] ?? zn(this.hass, this.selected, t === "fan" ? "fan_mode" : "swing_mode") ?? "", a = t === "fan" ? e.fan : e.swing;
    return u`<h3>${a}</h3>
      ${Nt(this.prefix, {
      label: a,
      options: n.map((r) => ({ value: r, label: s[r] ?? r })),
      value: o,
      onSelect: (r) => this.change(t === "fan" ? { fan: r } : { swing: r })
    })}`;
  }
  renderOffAfter(t) {
    const e = this.texts, n = this.draft.offAfter ?? 0, s = t !== void 0 ? t !== "off" : this.selected.length > 0 && this.selected.every((a) => Ut(this.system, this.hass?.states[a]) === !0), o = s ? n === 0 ? e.runsUntilOff : e.offAt(this.i18n.time(Date.now() + n * 6e4)) : "";
    return u`<h3>${e.offAfter}</h3>
      ${Nt(this.prefix, {
      label: e.offAfter,
      options: Rn.map((a) => ({ value: String(a), label: e.offAfterChoices[String(a)] })),
      value: String(n),
      disabled: !s,
      onSelect: (a) => this.change({ offAfter: Number(a) })
    })}
      <div class="footer">${o}</div>`;
  }
};
he.styles = [Ht, se, W`
    :host {
      display: block;
    }
    .rooms {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }
    .target {
      position: relative;
      margin: 18px 0 4px;
      text-align: center;
    }
    .big {
      font-size: 64px;
      font-weight: 600;
      line-height: 72px;
      letter-spacing: -1px;
      font-variant-numeric: tabular-nums;
    }
    .big.word {
      font-size: 40px;
      line-height: 72px;
    }
    .sub,
    .note,
    .footer {
      color: var(--hdk-secondary, #98989f);
      font-size: 15px;
      line-height: 20px;
    }
    .sub {
      min-height: 20px;
    }
    .busy {
      position: absolute;
      top: 6px;
      right: 0;
      width: 20px;
      height: 20px;
      color: var(--hdk-secondary, #98989f);
    }
    .busy svg {
      width: 20px;
      height: 20px;
      animation: spin 1s linear infinite;
    }
    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .busy svg {
        animation: none;
      }
    }
    .slider {
      margin: 12px 0 0;
    }
    h3 {
      margin: 20px 4px 8px;
      color: var(--hdk-secondary, #98989f);
      font-size: 13px;
      font-weight: 400;
      line-height: 18px;
      text-transform: uppercase;
    }
    .modes {
      display: grid;
      /* Four in a row on a phone, three on the narrowest one: a mode never gets a tile too narrow for its name. */
      grid-template-columns: repeat(auto-fill, minmax(78px, 1fr));
      gap: 8px;
    }
    .note,
    .footer {
      margin: 8px 4px 0;
      min-height: 20px;
    }
    .detail {
      display: block;
      min-height: 44px;
      margin: 12px 0 0;
      padding: 0 4px;
      border: 0;
      background: none;
      color: var(--hdk-accent, #0a84ff);
      font: inherit;
      font-size: 17px;
      line-height: 22px;
      cursor: pointer;
    }
    .detail:focus-visible {
      outline: 2px solid var(--hdk-accent, #0a84ff);
      outline-offset: -2px;
      border-radius: 8px;
    }
    .error {
      margin: 8px 4px 0;
      color: var(--hdk-error, #ff6961);
      font-size: 15px;
      line-height: 20px;
    }
  `];
let R = he;
K([
  b({ attribute: !1 })
], R.prototype, "hass");
K([
  b({ attribute: !1 })
], R.prototype, "i18n");
K([
  b({ attribute: !1 })
], R.prototype, "texts");
K([
  b()
], R.prototype, "system");
K([
  b({ attribute: !1 })
], R.prototype, "rooms");
K([
  b({ attribute: !1 })
], R.prototype, "selected");
K([
  b()
], R.prototype, "prefix");
K([
  b({ type: Number })
], R.prototype, "delayMs");
K([
  N()
], R.prototype, "draft");
K([
  N()
], R.prototype, "busy");
K([
  N()
], R.prototype, "error");
function ze(i, t) {
  const e = ee(`${i}-tile`);
  return ne`<${e}
    kind="action"
    ?centered=${t.centered ?? !1}
    .name=${t.name}
    .text=${t.text ?? ""}
    .state=${t.state}
    .disabled=${t.disabled ?? !1}
    .label=${t.label ?? ""}
    .pressed=${t.pressed}
    @hdk-press=${(n) => {
    n.stopPropagation(), t.onPress();
  }}
  ></${e}>`;
}
function Nt(i, t) {
  const e = ee(`${i}-segmented`);
  return ne`<${e}
    .label=${t.label}
    .options=${t.options}
    .value=${t.value}
    .disabled=${t.disabled ?? !1}
    ?wrap=${t.wrap ?? !1}
    @hdk-select=${(n) => {
    n.stopPropagation(), t.onSelect(n.detail.value);
  }}
  ></${e}>`;
}
function Un(i, t) {
  const e = ee(`${i}-slider`);
  return ne`<${e}
    .min=${t.min}
    .max=${t.max}
    .step=${t.step}
    .tickStep=${1}
    .value=${t.value}
    ?mixed=${t.mixed}
    .marks=${t.marks}
    .label=${t.label}
    .valueText=${t.valueText}
    .minLabel=${t.minLabel}
    .maxLabel=${t.maxLabel}
    .disabled=${t.disabled}
    @hdk-input=${(n) => n.stopPropagation()}
    @hdk-change=${(n) => {
    n.stopPropagation(), t.onChange(n.detail.value);
  }}
  ></${e}>`;
}
function Bn(i) {
  if (!customElements.get(`${i}-climate`)) {
    const t = class extends R {
      constructor() {
        super(), this.prefix = i;
      }
    };
    customElements.define(`${i}-climate`, t);
  }
}
var In = Object.defineProperty, ae = (i, t, e, n) => {
  for (var s = void 0, o = i.length - 1, a; o >= 0; o--)
    (a = i[o]) && (s = a(t, e, s) || s);
  return s && In(t, e, s), s;
};
let nt;
const ce = class ce extends I {
  constructor() {
    super(...arguments), this.label = "", this.text = "", this.open = !1, this.onKey = (t) => {
      this.open && t.key === "Escape" && (this.open = !1);
    };
  }
  connectedCallback() {
    super.connectedCallback(), document.addEventListener("keydown", this.onKey);
  }
  disconnectedCallback() {
    document.removeEventListener("keydown", this.onKey), nt === this && (nt = void 0), this.open = !1, super.disconnectedCallback();
  }
  /** Closes the bubble (the card can close it, e.g. when it switches a tab). */
  close() {
    this.open = !1;
  }
  updated(t) {
    t.has("open") && (this.open ? (nt && nt !== this && nt.close(), nt = this) : nt === this && (nt = void 0));
  }
  render() {
    return u`<button type="button" aria-label=${this.label} aria-expanded=${this.open ? "true" : "false"} @click=${() => {
      this.open = !this.open;
    }}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2"></circle><path d="M12 11v5.2"></path><circle cx="12" cy="7.6" r="0.7"></circle></svg>
      </button>${this.open ? u`<div class="note" role="note" @click=${() => {
      this.open = !1;
    }}>${this.text}</div>` : f}`;
  }
};
ce.styles = [
  Ht,
  W`
      :host {
        display: inline-flex;
        flex: none;
      }
      button {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
        margin: -13px -13px -13px 0;
        padding: 0;
        border: 0;
        border-radius: 22px;
        background: none;
        cursor: pointer;
      }
      button:focus-visible {
        outline: 2px solid var(--hdk-accent, #0a84ff);
        outline-offset: -6px;
      }
      svg {
        width: 18px;
        height: 18px;
        fill: none;
        stroke: var(--hdk-secondary, #98989f);
        stroke-width: 1.8;
        stroke-linecap: round;
      }
      svg circle:last-child {
        fill: var(--hdk-secondary, #98989f);
        stroke: none;
      }
      .note {
        position: absolute;
        z-index: 5;
        inset: 48px 12px auto;
        padding: 12px 14px;
        border-radius: 14px;
        background: var(--hdk-bubble, #3a3a3c);
        box-shadow: 0 8px 24px var(--hdk-pop-shadow, rgb(0 0 0 / 55%));
        color: var(--hdk-bubble-text, #ffffff);
        font-size: 13px;
        line-height: 19px;
        text-align: left;
        cursor: pointer;
      }
    `
];
let $t = ce;
ae([
  b()
], $t.prototype, "label");
ae([
  b()
], $t.prototype, "text");
ae([
  N()
], $t.prototype, "open");
var Hn = Object.defineProperty, xt = (i, t, e, n) => {
  for (var s = void 0, o = i.length - 1, a; o >= 0; o--)
    (a = i[o]) && (s = a(t, e, s) || s);
  return s && Hn(t, e, s), s;
};
const ue = class ue extends I {
  constructor() {
    super(...arguments), this.fraction = 0, this.size = 40, this.stroke = 6, this.num = "", this.unit = "", this.label = "";
  }
  render() {
    const { size: t, stroke: e } = this, n = (t - e) / 2, s = 2 * Math.PI * n, o = Math.min(1, Math.max(0, Number.isFinite(this.fraction) ? this.fraction : 0)), a = t / 2;
    return u`<div class="ring" style="width:${t}px;height:${t}px" role="img" aria-label=${this.label}>
      <svg viewBox="0 0 ${t} ${t}" aria-hidden="true">
        <circle class="track" cx=${a} cy=${a} r=${n} fill="none" stroke-width=${e}></circle>
        <circle
          class="fill"
          cx=${a}
          cy=${a}
          r=${n}
          fill="none"
          stroke-width=${e}
          stroke-linecap="round"
          stroke-dasharray="${(s * o).toFixed(1)} ${s.toFixed(1)}"
          transform="rotate(-90 ${a} ${a})"
        ></circle>
      </svg>
      ${this.num ? u`<span class="num ${this.unit ? "with-unit" : ""}" style="font-size:${Math.round(t * (t <= 44 ? 0.3 : 0.27))}px">${this.num}</span>${this.unit ? u`<span class="unit">${this.unit}</span>` : f}` : f}
    </div>`;
  }
};
ue.styles = W`
    :host {
      display: inline-block;
      position: relative;
      flex: none;
      line-height: 0;
    }
    .ring {
      position: relative;
    }
    svg {
      display: block;
      width: 100%;
      height: 100%;
    }
    .track {
      stroke: var(--hdk-ring-track, rgb(118 118 128 / 24%));
    }
    .fill {
      stroke: var(--hdk-ring-fill, var(--hdk-accent, #0a84ff));
    }
    .num,
    .unit {
      position: absolute;
      inset: 50% 0 auto;
      text-align: center;
    }
    .num {
      transform: translateY(-50%);
      color: var(--hdk-ring-text, currentColor);
      font-weight: 700;
      line-height: 1;
      font-variant-numeric: tabular-nums;
    }
    /* With a unit the number rises a little to make room for it under the number. */
    .num.with-unit {
      transform: translateY(-62%);
    }
    .unit {
      margin-top: 8px;
      color: var(--hdk-ring-sub, var(--hdk-secondary, #98989f));
      font-size: 10px;
      line-height: 1;
    }
  `;
let et = ue;
xt([
  b({ type: Number })
], et.prototype, "fraction");
xt([
  b({ type: Number })
], et.prototype, "size");
xt([
  b({ type: Number })
], et.prototype, "stroke");
xt([
  b()
], et.prototype, "num");
xt([
  b()
], et.prototype, "unit");
xt([
  b()
], et.prototype, "label");
class Wt {
  /** `times` is read at every press, so changed properties apply at once. */
  constructor(t) {
    this.times = t, this.pressing = !1, this.fired = !1;
  }
  /** A press began: `onHold` runs when it lasts `holdMs`. */
  start(t) {
    window.clearTimeout(this.timer), this.pressing = !0, this.fired = !1, this.timer = window.setTimeout(() => {
      this.fired = !0, this.last = void 0, t();
    }, this.times().holdMs);
  }
  /** The pointer was lifted or left: a hold that has not fired yet is cancelled. */
  release() {
    window.clearTimeout(this.timer);
  }
  /** The press was interrupted (pointercancel, leaving the control): nothing follows. */
  cancel() {
    window.clearTimeout(this.timer), this.pressing = !1, this.fired = !1;
  }
  /**
   * The press ended in a tap on `key` at `time` (ms, monotonic). "none": the press was a hold that
   * has fired already (or no press began); "double": the second tap of `key` within `doubleTapMs`;
   * "single": the first tap, remembered for a following second one.
   */
  tap(t, e) {
    window.clearTimeout(this.timer);
    const n = this.pressing, s = this.fired;
    return this.pressing = !1, this.fired = !1, !n || s ? "none" : this.last && this.last.key === t && e - this.last.time <= this.times().doubleTapMs ? (this.last = void 0, "double") : (this.last = { key: t, time: e }, "single");
  }
  /** Whether `key` was tapped once and no second tap has followed yet. */
  pending(t) {
    return this.last?.key === t;
  }
  /** Forget the remembered first tap (a hint was shown, the action was sent …). */
  forget() {
    this.last = void 0;
  }
  dispose() {
    window.clearTimeout(this.timer), this.pressing = !1, this.fired = !1, this.last = void 0;
  }
}
class re {
  constructor(t) {
    this.host = t, this.nudge = !1, this.hint = !1;
  }
  show(t) {
    this.nudge = !0, this.hint = !0, window.clearTimeout(this.nudgeTimer), window.clearTimeout(this.hintTimer), this.nudgeTimer = window.setTimeout(() => {
      this.nudge = !1, this.host.requestUpdate();
    }, 450), this.hintTimer = window.setTimeout(() => {
      this.hint = !1, this.host.requestUpdate();
    }, t * 1e3), this.host.requestUpdate();
  }
  hide() {
    window.clearTimeout(this.nudgeTimer), window.clearTimeout(this.hintTimer), this.nudge = !1, this.hint = !1, this.host.requestUpdate();
  }
  dispose() {
    window.clearTimeout(this.nudgeTimer), window.clearTimeout(this.hintTimer);
  }
}
const Vt = W`
  .hint {
    position: absolute;
    z-index: 6;
    right: 0;
    padding: 8px 12px;
    border-radius: 12px;
    background: var(--hdk-bubble, #3a3a3c);
    color: var(--hdk-bubble-text, #ffffff);
    box-shadow: 0 6px 20px rgb(0 0 0 / 55%);
    font-size: 13px;
    line-height: 18px;
    width: max-content;
    max-width: 240px;
    pointer-events: none;
    animation: hint-in 0.18s ease-out;
  }
  .hint.below {
    top: calc(100% + 10px);
  }
  .hint.above {
    bottom: calc(100% + 4px);
  }
  .hint.center {
    right: auto;
    left: 50%;
    transform: translateX(-50%);
    animation-name: hint-in-center;
  }
  .hint i {
    position: absolute;
    width: 10px;
    height: 10px;
    border-radius: 2px;
    background: var(--hdk-bubble, #3a3a3c);
    transform: rotate(45deg);
  }
  .hint.below i {
    top: -5px;
  }
  .hint.above i {
    bottom: -5px;
  }
  .hint.end i {
    right: var(--arrow, 25px);
  }
  .hint.center i {
    left: 50%;
    margin-left: -5px;
  }
  @keyframes hint-in {
    from {
      opacity: 0;
      transform: scale(0.96);
    }
    to {
      opacity: 1;
    }
  }
  @keyframes hint-in-center {
    from {
      opacity: 0;
      transform: translateX(-50%) scale(0.96);
    }
    to {
      opacity: 1;
      transform: translateX(-50%);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .hint {
      animation: none;
    }
  }
`;
var Wn = Object.defineProperty, U = (i, t, e, n) => {
  for (var s = void 0, o = i.length - 1, a; o >= 0; o--)
    (a = i[o]) && (s = a(t, e, s) || s);
  return s && Wn(t, e, s), s;
};
const pe = class pe extends I {
  constructor() {
    super(...arguments), this.options = [], this.value = "", this.label = "", this.disabled = !1, this.pending = !1, this.compact = !1, this.wrap = !1, this.guarded = !1, this.holdMs = 550, this.doubleTapMs = 400, this.hintSeconds = 3, this.hint = "Press and hold, drag, or tap twice.", this._dx = 0, this._dragging = !1, this.hints = new re(this), this.nudgeIndex = 0, this.gesture = new Wt(() => ({ holdMs: this.holdMs, doubleTapMs: this.doubleTapMs })), this.swallowClick = !1;
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.gesture.dispose(), this.hints.dispose();
  }
  render() {
    const t = this.options.findIndex((r) => r.value === this.value), e = this.options.filter((r) => !r.disabled), n = this.options[t]?.value ?? e[0]?.value, s = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, o = this.hints.nudge && !s ? Math.sign(this.nudgeIndex - t) * 14 : 0, a = this._dragging ? this._dx : o;
    return u`<div
        class="track ${this.compact ? "compact" : ""} ${this.guarded ? "guarded" : ""} ${this._dragging ? "dragging" : ""} ${this.options.some((r) => r.detail) ? "tall" : ""} ${this.wrap ? "wrap" : !this.compact && this.options.length >= 5 ? "many" : ""} ${this.disabled ? "off" : ""}"
        role="radiogroup"
        aria-busy=${this.pending ? "true" : f}
        aria-label=${this.label}
        style="--n:${Math.max(1, this.options.length)};--i:${Math.max(0, t)};--dx:${a}px"
        @keydown=${this.onKey}
        @pointerdown=${this.onDown}
        @pointermove=${this.onMove}
        @pointerup=${this.onUp}
        @pointercancel=${this.onCancel}
        @contextmenu=${(r) => this.guarded && r.preventDefault()}
      >
        <span class="thumb" aria-hidden="true" ?hidden=${t < 0}></span>
        ${this.options.map(
      (r, l) => u`<button
            type="button"
            role="radio"
            aria-checked=${r.value === this.value ? "true" : "false"}
            tabindex=${r.value === n ? 0 : -1}
            ?disabled=${this.disabled || r.disabled}
            data-value=${r.value}
            data-index=${l}
            @click=${(d) => this.onClick(d, r.value, l)}
          >
            <span>${r.label}</span>${r.detail ? u`<span class="detail">${r.detail}</span>` : null}
          </button>`
    )}
      </div>
      <span class="sr" aria-live="polite">${this.hints.hint ? this.hint : ""}</span>
      ${this.hints.hint ? u`<div class="hint above ${this.compact ? "end" : "center"}" aria-hidden="true"><i></i><span style="position: relative">${this.hint}</span></div>` : null}`;
  }
  select(t) {
    this.disabled || t === this.value || (this.gesture.release(), this.hints.hide(), this.dispatchEvent(new CustomEvent("hdk-select", { detail: { value: t }, bubbles: !0, composed: !0 })));
  }
  onClick(t, e, n) {
    if (this.disabled || e === this.value) return;
    if (!this.guarded) {
      this.select(e);
      return;
    }
    if (t.detail === 0) {
      this.gesture.cancel(), this.select(e);
      return;
    }
    const s = this.gesture.tap(String(n), t.timeStamp);
    if (this.swallowClick || s === "none") {
      this.swallowClick = !1;
      return;
    }
    s === "double" ? this.select(e) : (this.nudgeIndex = n, this.hints.show(this.hintSeconds));
  }
  onDown(t) {
    if (!this.guarded || this.disabled || t.button > 0) return;
    const e = t.currentTarget, n = this.options.findIndex((r) => r.value === this.value);
    this.swallowClick = !1, this.drag = { x: t.clientX, width: (e.getBoundingClientRect().width - 6) / Math.max(1, this.options.length), index: n, moved: !1, id: t.pointerId };
    const s = t.target.closest("button[data-index]"), o = s ? Number(s.dataset.index) : -1, a = o >= 0 && o !== n && !this.options[o]?.disabled;
    this.gesture.start(() => {
      a && (this.drag = void 0, this.select(this.options[o].value));
    });
  }
  onMove(t) {
    const e = this.drag;
    if (!e || e.id !== t.pointerId) return;
    const n = t.clientX - e.x;
    if (!e.moved && Math.abs(n) < 6) return;
    e.moved || (e.moved = !0, this.gesture.release(), this.hints.hide(), t.currentTarget.setPointerCapture?.(t.pointerId));
    const s = this.options.length - 1;
    this._dx = Math.max(-e.index * e.width, Math.min((s - e.index) * e.width, n)), this._dragging = !0;
  }
  onUp(t) {
    const e = this.drag;
    if (this.gesture.release(), !e || e.id !== t.pointerId || (this.drag = void 0, !e.moved)) return;
    this.swallowClick = !0;
    const n = Math.max(0, Math.min(this.options.length - 1, e.index + Math.round(this._dx / e.width)));
    this._dx = 0, this._dragging = !1;
    const s = this.options[n];
    s && !s.disabled && n !== e.index && this.select(s.value);
  }
  onCancel() {
    this.gesture.cancel(), this.drag = void 0, this._dx = 0, this._dragging = !1;
  }
  onKey(t) {
    if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(t.key)) return;
    const n = this.options.filter((r) => !r.disabled);
    if (!n.length) return;
    const s = n.findIndex((r) => r.value === this.value), o = t.key === "ArrowRight" || t.key === "ArrowDown" ? 1 : -1, a = n[(s + o + n.length) % n.length];
    t.preventDefault(), this.select(a.value), this.updateComplete.then(() => this.renderRoot.querySelector(`[data-value="${a.value}"]`)?.focus());
  }
};
pe.styles = [
  Vt,
  W`
      :host {
        position: relative;
        display: block;
      }
      .track {
        position: relative;
        display: grid;
        grid-template-columns: repeat(var(--n), minmax(0, 1fr));
        box-sizing: border-box;
        min-height: 48px;
        padding: 3px;
        border-radius: 999px;
        background: var(--hdk-track, #2c2c2e);
        user-select: none;
        -webkit-user-select: none;
      }
      .track.guarded {
        touch-action: pan-y;
      }
      .track.compact {
        min-height: 40px;
        background: var(--hdk-track-compact, #3a3a3c);
      }
      .track.tall {
        min-height: 66px;
      }
      .track.wrap button {
        padding: 0 4px;
        font-size: 13px;
        line-height: 16px;
        text-align: center;
      }
      /* Five and more options: a smaller text and a narrower padding, so neighbouring labels do not touch („Střední“, „Vysoká“). */
      .track.many button {
        padding: 0 4px;
        font-size: 15px;
        line-height: 20px;
      }
      /* A control that cannot be used now does not look chosen: the thumb fades with the labels. */
      .track.off .thumb {
        opacity: 0.5;
        box-shadow: none;
      }
      .thumb {
        position: absolute;
        top: 3px;
        bottom: 3px;
        left: 3px;
        width: calc((100% - 6px) / var(--n));
        box-sizing: border-box;
        border-radius: 999px;
        background: var(--hdk-seg-thumb, #fff);
        box-shadow: 0 2px 6px rgb(0 0 0 / 30%);
        transform: translateX(calc(var(--i) * 100% + var(--dx, 0px)));
        transition: transform 0.28s cubic-bezier(0.3, 1.2, 0.5, 1);
      }
      .track.dragging .thumb {
        transition: none;
      }
      :host([pending]) .thumb {
        animation: hdk-seg-pending 1.3s ease-in-out infinite alternate;
      }
      @keyframes hdk-seg-pending {
        to {
          opacity: 0.45;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        :host([pending]) .thumb {
          animation: none;
          outline: 1.5px dashed var(--hdk-accent, #0a84ff);
          outline-offset: -1.5px;
        }
      }
      .thumb[hidden] {
        display: none;
      }
      button {
        position: relative;
        z-index: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-width: 0;
        min-height: 44px;
        padding: 0 8px;
        border: 0;
        border-radius: 999px;
        background: transparent;
        color: var(--hdk-seg-text, #ebebf5);
        font: inherit;
        font-size: 17px;
        font-weight: 400;
        line-height: 22px;
        cursor: pointer;
        transition: color 0.2s;
        touch-action: manipulation;
        -webkit-touch-callout: none;
      }
      .track.compact button {
        min-height: 34px;
        padding: 0 2px;
        font-size: 14px;
        line-height: 20px;
      }
      .track.guarded button {
        touch-action: pan-y;
      }
      button .detail {
        font-size: 13px;
        line-height: 18px;
      }
      button[aria-checked="true"] {
        color: var(--hdk-seg-selected, #000);
        font-weight: 600;
      }
      button:focus-visible {
        outline: 2px solid var(--hdk-accent, #0a84ff);
        outline-offset: -3px;
      }
      button:disabled {
        cursor: default;
        opacity: 0.5;
      }
      .sr {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
      @media (prefers-reduced-motion: reduce) {
        .thumb,
        button {
          transition: none;
        }
      }
    `
];
let L = pe;
U([
  b({ attribute: !1 })
], L.prototype, "options");
U([
  b()
], L.prototype, "value");
U([
  b()
], L.prototype, "label");
U([
  b({ type: Boolean })
], L.prototype, "disabled");
U([
  b({ type: Boolean, reflect: !0 })
], L.prototype, "pending");
U([
  b({ type: Boolean })
], L.prototype, "compact");
U([
  b({ type: Boolean })
], L.prototype, "wrap");
U([
  b({ type: Boolean })
], L.prototype, "guarded");
U([
  b({ type: Number })
], L.prototype, "holdMs");
U([
  b({ type: Number })
], L.prototype, "doubleTapMs");
U([
  b({ type: Number })
], L.prototype, "hintSeconds");
U([
  b()
], L.prototype, "hint");
U([
  N()
], L.prototype, "_dx");
U([
  N()
], L.prototype, "_dragging");
var Vn = Object.defineProperty, pt = (i, t, e, n) => {
  for (var s = void 0, o = i.length - 1, a; o >= 0; o--)
    (a = i[o]) && (s = a(t, e, s) || s);
  return s && Vn(t, e, s), s;
};
const Yn = 100, Kn = 0.6, qn = 6, me = class me extends I {
  constructor() {
    super(...arguments), this.open = !1, this.heading = "", this.sub = "", this.closeLabel = "Close", this.wide = !1, this.dragY = 0, this.dragging = !1, this.touchOnSlider = !1, this.keydown = (t) => {
      if (t.key === "Escape") {
        t.stopPropagation(), this.close();
        return;
      }
      if (t.key !== "Tab") return;
      const e = this.focusable();
      if (!e.length) return;
      const n = t.composedPath(), s = e.findIndex((a) => n.includes(a)), o = t.shiftKey ? e[s <= 0 ? e.length - 1 : s - 1] : e[s === -1 || s === e.length - 1 ? 0 : s + 1];
      t.preventDefault(), o.focus();
    }, this.touchStart = (t) => {
      this.touchY = t.touches[0]?.clientY, this.touchOnSlider = t.composedPath().some((e) => e instanceof HTMLElement && (e.localName.endsWith("-slider") || "drag" in e.dataset || e instanceof HTMLInputElement && e.type === "range"));
    }, this.touchMove = (t) => {
      !this.touchOnSlider && t.cancelable && this.cannotScroll(t, (t.touches[0]?.clientY ?? 0) - (this.touchY ?? 0)) && t.preventDefault();
    }, this.wheel = (t) => {
      t.cancelable && !t.ctrlKey && this.cannotScroll(t, -t.deltaY) && t.preventDefault();
    }, this.dragStart = (t) => {
      t.button === 0 && (this.drag = { pointerId: t.pointerId, startY: t.clientY, startTime: performance.now() });
    }, this.dragMove = (t) => {
      const e = this.drag;
      if (!e || e.pointerId !== t.pointerId) return;
      const n = t.clientY - e.startY;
      if (!this.dragging) {
        if (n < qn) return;
        this.dragging = !0, t.currentTarget.setPointerCapture(t.pointerId);
      }
      this.dragY = Math.max(0, n);
    }, this.dragEnd = (t) => {
      const e = this.drag;
      if (this.drag = void 0, !e || !this.dragging) return;
      this.dragging = !1;
      const n = Math.max(0, t.clientY - e.startY), s = n / Math.max(1, performance.now() - e.startTime);
      t.type === "pointerup" && (n > Yn || s > Kn) ? this.close() : this.dragY = 0;
    };
  }
  willUpdate(t) {
    if (t.has("open") && this.open && !t.get("open")) {
      let e = document.activeElement;
      for (; e?.shadowRoot?.activeElement; ) e = e.shadowRoot.activeElement;
      this.returnFocus = e, this.dragY = 0;
    }
  }
  updated(t) {
    t.has("open") && (this.open ? this.renderRoot.querySelector(".panel")?.focus() : t.get("open") && (this.returnFocus?.focus?.(), this.returnFocus = void 0));
  }
  close() {
    this.dispatchEvent(new CustomEvent("hdk-close", { bubbles: !0, composed: !0 }));
  }
  /** The focusable elements of the sheet: its ✕ and the slotted content, inside shadow roots too (the controls of the kit). */
  focusable() {
    const t = 'button:not([disabled]):not([tabindex="-1"]), input:not([disabled]), [tabindex]:not([tabindex="-1"])', e = (s) => [...s.querySelectorAll("*")].flatMap((o) => [
      ...o.matches(t) ? [o] : [],
      ...o.shadowRoot ? e(o.shadowRoot) : []
    ]), n = this.renderRoot.querySelector(".close");
    return [...n ? [n] : [], ...e(this).filter((s) => s.getClientRects().length > 0)];
  }
  /** `movement` > 0 pulls the content down (towards its top), < 0 up. Outside the sheet nothing scrolls. */
  cannotScroll(t, e) {
    const n = this.renderRoot.querySelector(".panel");
    return !n || !t.composedPath().includes(n) ? !0 : !(n.scrollHeight > n.clientHeight + 1) || e > 0 && n.scrollTop <= 0 || e < 0 && n.scrollTop + n.clientHeight >= n.scrollHeight - 1;
  }
  render() {
    return this.open ? u`<div
      class="backdrop"
      part="backdrop"
      style=${`--backdrop-opacity: ${Math.max(0, 1 - this.dragY / 400).toFixed(2)}`}
      @click=${() => this.close()}
      @keydown=${this.keydown}
      @touchstart=${this.touchStart}
      @touchmove=${this.touchMove}
      @wheel=${this.wheel}
    >
      <div
        class="panel ${this.wide ? "wide" : ""} ${this.dragging ? "dragging" : ""}"
        part="sheet"
        style=${this.dragY > 0 ? `transform: translateY(${this.dragY}px)` : ""}
        role="dialog"
        aria-modal="true"
        aria-labelledby="title"
        tabindex="-1"
        @click=${(t) => t.stopPropagation()}
      >
        <div class="top" @pointerdown=${this.dragStart} @pointermove=${this.dragMove} @pointerup=${this.dragEnd} @pointercancel=${this.dragEnd}>
          <div class="grabber" aria-hidden="true"></div>
          <div class="head">
            <div>
              <h2 id="title">${this.heading}</h2>
              ${this.sub ? u`<div class="sub">${this.sub}</div>` : f}
            </div>
            <button type="button" class="close" aria-label=${this.closeLabel} @click=${() => this.close()}>
              <span aria-hidden="true"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M2 2l8 8M10 2l-8 8"></path></svg></span>
            </button>
          </div>
        </div>
        <slot></slot>
      </div>
    </div>` : f;
  }
};
me.styles = [Ht, W`
    :host {
      display: contents;
    }
    .backdrop {
      position: fixed;
      z-index: 9;
      inset: 0;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      background: rgb(0 0 0 / calc(var(--hdk-sheet-backdrop, 60%) * var(--backdrop-opacity, 1)));
      overscroll-behavior: contain;
      touch-action: none;
    }
    .panel {
      box-sizing: border-box;
      width: 100%;
      max-width: 460px;
      max-height: 90vh;
      overflow: auto;
      overscroll-behavior: contain;
      padding: 16px 16px max(16px, env(safe-area-inset-bottom));
      border: 1px solid var(--hdk-sheet-border, rgb(255 255 255 / 10%));
      border-bottom: 0;
      border-radius: 24px 24px 0 0;
      background: var(--hdk-sheet-bg, #1c1c1e);
      color: var(--hdk-sheet-text, #ffffff);
      animation: rise 220ms ease-out;
      transition: transform 220ms ease-out;
    }
    .panel:focus {
      outline: none;
    }
    .panel.dragging {
      transition: none;
    }
    .top {
      margin: -8px -16px 0;
      padding: 8px 16px 0;
      touch-action: none;
      cursor: grab;
    }
    .grabber {
      width: 36px;
      height: 5px;
      margin: 0 auto 10px;
      border-radius: 3px;
      background: var(--hdk-sheet-grabber, rgb(255 255 255 / 28%));
    }
    .head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 12px;
    }
    /* The type scale of DASHBOARD_UX_SYSTEM.md (Písmo): Title 2 22/28 and Subhead 15/20 (uživatel 13. 11. 2026: „Q209 ano“). */
    h2 {
      margin: 0;
      font-size: 22px;
      font-weight: 600;
      line-height: 28px;
    }
    .sub {
      color: var(--hdk-secondary, #9a9aa0);
      font-size: 15px;
      line-height: 20px;
    }
    .close {
      display: flex;
      align-items: center;
      justify-content: center;
      flex: 0 0 44px;
      width: 44px;
      height: 44px;
      margin: -8px -8px 0 0;
      padding: 0;
      border: 0;
      background: none;
      color: var(--hdk-secondary, #9a9aa0);
      cursor: pointer;
    }
    .close span {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: var(--hdk-sheet-button, rgb(118 118 128 / 24%));
    }
    .close svg {
      width: 12px;
      height: 12px;
    }
    .close:focus-visible {
      border-radius: 50%;
      outline: 2px solid var(--hdk-accent, #0a84ff);
      outline-offset: -2px;
    }
    @keyframes rise {
      from {
        transform: translateY(24px);
        opacity: 0;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .panel {
        animation: none;
        transition: none;
      }
    }
    @media (min-width: 600px) {
      .backdrop {
        align-items: center;
      }
      .panel {
        border-bottom: 1px solid var(--hdk-sheet-border, rgb(255 255 255 / 10%));
        border-radius: 24px;
      }
      .grabber {
        display: none;
      }
    }
    @media (orientation: landscape) and (max-height: 600px) {
      .panel.wide {
        max-width: min(960px, calc(100% - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px)));
        max-height: calc(100% - 16px);
      }
    }
  `];
let G = me;
pt([
  b({ type: Boolean, reflect: !0 })
], G.prototype, "open");
pt([
  b()
], G.prototype, "heading");
pt([
  b()
], G.prototype, "sub");
pt([
  b()
], G.prototype, "closeLabel");
pt([
  b({ type: Boolean })
], G.prototype, "wide");
pt([
  N()
], G.prototype, "dragY");
pt([
  N()
], G.prototype, "dragging");
var Gn = Object.defineProperty, B = (i, t, e, n) => {
  for (var s = void 0, o = i.length - 1, a; o >= 0; o--)
    (a = i[o]) && (s = a(t, e, s) || s);
  return s && Gn(t, e, s), s;
};
const fe = class fe extends I {
  constructor() {
    super(...arguments), this.min = 0, this.max = 100, this.step = 1, this.tickStep = 0, this.value = 0, this.label = "", this.valueText = "", this.minLabel = "", this.maxLabel = "", this.disabled = !1, this.mixed = !1, this.marks = [], this.track = "";
  }
  render() {
    const t = this._drag ?? this.value, e = this.max - this.min || 1, n = Math.max(0, Math.min(1, (t - this.min) / e)), s = this.mixed && this._drag === void 0 ? "0%" : `calc(19px + (100% - 38px) * ${n})`, o = this.mixed && this._drag === void 0 ? this.marks.map((d) => u`<i style="left:${(Math.max(0, Math.min(1, (d - this.min) / e)) * 100).toFixed(2)}%"></i>`) : [], a = this.tickStep || this.step || 1, r = Math.floor(e / a + 1e-9) + 1, l = r >= 2 && r <= 40 ? Array.from({ length: r }, (d, m) => u`<i style="left:${(m * a / e * 100).toFixed(2)}%"></i>`) : [];
    return u`<div class="wrap">
        <input
          type="range"
          min=${this.min}
          max=${this.max}
          step=${this.step}
          .value=${String(t)}
          aria-label=${this.label}
          aria-valuetext=${this.valueText || String(t)}
          ?disabled=${this.disabled}
          class=${this.track ? "painted" : ""}
          style="--fill: ${s}${this.track ? `; --track: ${this.track}` : ""}"
          @input=${this.onInput}
          @change=${this.onChange}
        />
        <div class="ticks" aria-hidden="true">${l}</div>
        ${o.length ? u`<div class="marks" aria-hidden="true">${o}</div>` : null}
      </div>
      ${this.minLabel || this.maxLabel ? u`<div class="ends" aria-hidden="true"><span>${this.minLabel}</span><span>${this.maxLabel}</span></div>` : null}`;
  }
  onInput(t) {
    this._drag = Number(t.target.value), this.dispatchEvent(new CustomEvent("hdk-input", { detail: { value: this._drag }, bubbles: !0, composed: !0 }));
  }
  onChange(t) {
    const e = Number(t.target.value);
    this._drag = void 0, this.dispatchEvent(new CustomEvent("hdk-change", { detail: { value: e }, bubbles: !0, composed: !0 }));
  }
};
fe.styles = W`
    :host {
      display: block;
    }
    .wrap {
      position: relative;
      height: 52px;
    }
    input {
      -webkit-appearance: none;
      appearance: none;
      display: block;
      box-sizing: border-box;
      width: 100%;
      height: 52px;
      margin: 0;
      padding: 0 14px;
      border-radius: 26px;
      background: var(--hdk-track, #2c2c2e);
      cursor: pointer;
      touch-action: pan-y;
    }
    input:disabled {
      cursor: default;
      opacity: 0.45;
    }
    input::-webkit-slider-runnable-track {
      height: 6px;
      border-radius: 3px;
      background: linear-gradient(to right, var(--hdk-accent, #0a84ff) 0%, var(--hdk-accent, #0a84ff) var(--fill), var(--hdk-bar, rgb(255 255 255 / 14%)) var(--fill), var(--hdk-bar, rgb(255 255 255 / 14%)) 100%);
    }
    input::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      box-sizing: border-box;
      width: 38px;
      height: 24px;
      margin-top: -9px;
      border: 0;
      border-radius: 12px;
      background: #fff;
      box-shadow: 0 2px 6px rgb(0 0 0 / 40%);
    }
    input::-moz-range-track {
      height: 6px;
      border-radius: 3px;
      background: var(--hdk-bar, rgb(255 255 255 / 14%));
    }
    input::-moz-range-progress {
      height: 6px;
      border-radius: 3px;
      background: var(--hdk-accent, #0a84ff);
    }
    input::-moz-range-thumb {
      box-sizing: border-box;
      width: 38px;
      height: 24px;
      border: 0;
      border-radius: 12px;
      background: #fff;
      box-shadow: 0 2px 6px rgb(0 0 0 / 40%);
    }
    /* A painted bar has a thin outline, so its light end stays visible on the light capsule. */
    input.painted::-webkit-slider-runnable-track {
      background: var(--track);
      box-shadow: inset 0 0 0 1px var(--hdk-track-outline, rgb(128 128 128 / 45%));
    }
    input.painted::-moz-range-track {
      background: var(--track);
      box-shadow: inset 0 0 0 1px var(--hdk-track-outline, rgb(128 128 128 / 45%));
    }
    input.painted::-moz-range-progress {
      background: transparent;
    }
    :host([mixed]) input::-webkit-slider-thumb {
      opacity: 0;
    }
    :host([mixed]) input::-moz-range-thumb {
      opacity: 0;
    }
    :host([mixed]) input::-moz-range-progress {
      background: transparent;
    }
    .marks {
      position: absolute;
      left: 33px;
      right: 33px;
      top: 16px;
      height: 20px;
      pointer-events: none;
    }
    .marks i {
      position: absolute;
      top: 0;
      margin-left: -1.5px;
      width: 3px;
      height: 20px;
      border-radius: 1.5px;
      background: var(--hdk-accent, #0a84ff);
    }
    input:focus-visible {
      outline: 2px solid var(--hdk-accent, #0a84ff);
      outline-offset: 2px;
    }
    /* Ticks at the steps, between the thumb centres at both ends. */
    .ticks {
      position: absolute;
      left: 33px;
      right: 33px;
      bottom: 7px;
      height: 5px;
      pointer-events: none;
    }
    .ticks i {
      position: absolute;
      top: 0;
      margin-left: -1px;
      width: 2px;
      height: 5px;
      border-radius: 1px;
      background: var(--hdk-tick, rgb(255 255 255 / 28%));
    }
    .ends {
      display: flex;
      justify-content: space-between;
      padding: 4px 14px 0;
      color: var(--hdk-secondary, #98989f);
      font-size: 13px;
      line-height: 18px;
    }
  `;
let D = fe;
B([
  b({ type: Number })
], D.prototype, "min");
B([
  b({ type: Number })
], D.prototype, "max");
B([
  b({ type: Number })
], D.prototype, "step");
B([
  b({ type: Number })
], D.prototype, "tickStep");
B([
  b({ type: Number })
], D.prototype, "value");
B([
  b()
], D.prototype, "label");
B([
  b()
], D.prototype, "valueText");
B([
  b()
], D.prototype, "minLabel");
B([
  b()
], D.prototype, "maxLabel");
B([
  b({ type: Boolean })
], D.prototype, "disabled");
B([
  b({ type: Boolean, reflect: !0 })
], D.prototype, "mixed");
B([
  b({ attribute: !1 })
], D.prototype, "marks");
B([
  b()
], D.prototype, "track");
B([
  N()
], D.prototype, "_drag");
var Zn = Object.defineProperty, Z = (i, t, e, n) => {
  for (var s = void 0, o = i.length - 1, a; o >= 0; o--)
    (a = i[o]) && (s = a(t, e, s) || s);
  return s && Zn(t, e, s), s;
};
const ge = class ge extends I {
  constructor() {
    super(...arguments), this.checked = !1, this.disabled = !1, this.pending = !1, this.label = "", this.guarded = !1, this.holdMs = 550, this.doubleTapMs = 400, this.hintSeconds = 3, this.hintPlacement = "above", this.hint = "Press and hold, or tap twice.", this.hints = new re(this), this.gesture = new Wt(() => ({ holdMs: this.holdMs, doubleTapMs: this.doubleTapMs })), this.release = () => {
      this.gesture.release();
    };
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.gesture.dispose(), this.hints.dispose();
  }
  render() {
    return u`<button
        type="button"
        role="switch"
        class=${this.hints.nudge ? "nudge" : ""}
        aria-checked=${this.checked ? "true" : "false"}
        aria-busy=${this.pending ? "true" : f}
        aria-label=${this.label}
        ?disabled=${this.disabled}
        @click=${this.onClick}
        @pointerdown=${this.onDown}
        @pointerup=${this.release}
        @pointerleave=${this.release}
        @pointercancel=${this.release}
        @contextmenu=${(t) => this.guarded && t.preventDefault()}
      ><span class="thumb"></span></button>
      <span class="sr" aria-live="polite">${this.hints.hint ? this.hint : ""}</span>
      ${this.hints.hint ? u`<div class="hint ${this.hintPlacement} end" aria-hidden="true"><i></i><span style="position: relative">${this.hint}</span></div>` : null}`;
  }
  emit() {
    this.hints.hide(), this.dispatchEvent(new CustomEvent("hdk-toggle", { detail: { checked: !this.checked }, bubbles: !0, composed: !0 }));
  }
  onDown(t) {
    !this.guarded || this.disabled || t.button > 0 || this.gesture.start(() => this.emit());
  }
  onClick(t) {
    if (this.disabled) return;
    if (!this.guarded) {
      this.emit();
      return;
    }
    if (t.detail === 0) {
      this.gesture.cancel(), this.emit();
      return;
    }
    const e = this.gesture.tap("switch", t.timeStamp);
    e === "double" ? this.emit() : e === "single" && this.hints.show(this.hintSeconds);
  }
};
ge.styles = [
  Vt,
  W`
      :host {
        position: relative;
        display: inline-block;
        flex: none;
      }
      button {
        position: relative;
        display: block;
        box-sizing: border-box;
        width: 60px;
        height: 32px;
        padding: 0;
        border: 0;
        border-radius: 16px;
        background: var(--hdk-switch-off, rgb(120 120 128 / 36%));
        cursor: pointer;
        transition: background 0.2s;
        touch-action: manipulation;
        -webkit-touch-callout: none;
        user-select: none;
        -webkit-user-select: none;
      }
      button[aria-checked="true"] {
        background: var(--hdk-accent, #0a84ff);
      }
      :host([pending]) button {
        animation: hdk-switch-pending 1.3s ease-in-out infinite alternate;
      }
      @keyframes hdk-switch-pending {
        to {
          opacity: 0.5;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        :host([pending]) button {
          animation: none;
          outline: 1.5px dashed var(--hdk-accent, #0a84ff);
          outline-offset: 2px;
        }
      }
      /* Invisible extension of the touch target to 44 px. */
      button::after {
        content: "";
        position: absolute;
        inset: -6px -4px;
      }
      .thumb {
        position: absolute;
        top: 3px;
        left: 3px;
        width: 40px;
        height: 26px;
        box-sizing: border-box;
        border-radius: 13px;
        background: #fff;
        box-shadow: 0 2px 6px rgb(0 0 0 / 40%);
        transition: left 0.25s cubic-bezier(0.3, 1.2, 0.5, 1);
      }
      button[aria-checked="true"] .thumb {
        left: 17px;
      }
      /* One tap on a protected switch: the thumb moves toward the new position and back. */
      button.nudge[aria-checked="false"] .thumb {
        left: 9px;
      }
      button.nudge[aria-checked="true"] .thumb {
        left: 11px;
      }
      button:disabled {
        cursor: default;
        opacity: 0.45;
      }
      button:focus-visible {
        outline: 2px solid var(--hdk-accent, #0a84ff);
        outline-offset: 3px;
      }
      .sr {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
      @media (prefers-reduced-motion: reduce) {
        button,
        .thumb {
          transition: none;
        }
        button.nudge[aria-checked="false"] .thumb {
          left: 3px;
        }
        button.nudge[aria-checked="true"] .thumb {
          left: 17px;
        }
      }
    `
];
let H = ge;
Z([
  b({ type: Boolean })
], H.prototype, "checked");
Z([
  b({ type: Boolean })
], H.prototype, "disabled");
Z([
  b({ type: Boolean, reflect: !0 })
], H.prototype, "pending");
Z([
  b()
], H.prototype, "label");
Z([
  b({ type: Boolean })
], H.prototype, "guarded");
Z([
  b({ type: Number })
], H.prototype, "holdMs");
Z([
  b({ type: Number })
], H.prototype, "doubleTapMs");
Z([
  b({ type: Number })
], H.prototype, "hintSeconds");
Z([
  b()
], H.prototype, "hintPlacement");
Z([
  b()
], H.prototype, "hint");
var Xn = Object.defineProperty, P = (i, t, e, n) => {
  for (var s = void 0, o = i.length - 1, a; o >= 0; o--)
    (a = i[o]) && (s = a(t, e, s) || s);
  return s && Xn(t, e, s), s;
};
const be = class be extends I {
  constructor() {
    super(...arguments), this.name = "", this.text = "", this.state = "idle", this.kind = "toggle", this.corner = "", this.centered = !1, this.disabled = !1, this.pending = !1, this.label = "", this.guarded = !1, this.holdMs = 550, this.doubleTapMs = 400, this.hintSeconds = 3, this.hint = "Press and hold, or tap twice.", this.hintAlign = "center", this.hints = new re(this), this.gesture = new Wt(() => ({ holdMs: this.holdMs, doubleTapMs: this.doubleTapMs })), this.release = () => {
      this.gesture.release();
    };
  }
  /** The state line is text from parts („WindFree · 24°“): it breaks only at the dot, and the dot goes (Text z částí). */
  updated() {
    jt(this.renderRoot, String(Math.round(this.getBoundingClientRect().width)));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.gesture.dispose(), this.hints.dispose();
  }
  render() {
    const t = this.kind === "toggle", e = this.count === void 0 ? null : u`<span class="count">${this.count}</span>`;
    return u`<button
        type="button"
        role=${t ? "switch" : "button"}
        class=${this.hints.nudge ? "nudge" : ""}
        aria-checked=${t ? this.state === "on" ? "true" : "false" : f}
        aria-pressed=${this.kind === "action" && this.pressed !== void 0 ? this.pressed ? "true" : "false" : f}
        aria-busy=${this.pending ? "true" : f}
        aria-haspopup=${this.kind === "open" ? "dialog" : f}
        aria-label=${this.label || f}
        ?disabled=${this.disabled}
        @click=${this.onClick}
        @pointerdown=${this.onDown}
        @pointerup=${this.release}
        @pointerleave=${this.release}
        @pointercancel=${this.release}
        @contextmenu=${(n) => this.protected && n.preventDefault()}
      ><span class="name"><span>${this.name}</span>${this.kind === "open" ? u`<span class="chevron" aria-hidden="true">›</span>` : null}</span>${this.centered ? e : u`<span class="text">${bt(this.text)}${e}${this.corner ? u`<span class="corner">${this.corner}</span>` : null}</span>`}</button>
      <span class="sr" aria-live="polite">${this.hints.hint ? this.hint : ""}</span>
      ${this.hints.hint ? u`<div class="hint above ${this.hintAlign}" aria-hidden="true"><i></i><span style="position: relative">${this.hint}</span></div>` : null}`;
  }
  /** Opening a popup changes nothing, so an `open` tile is never protected. */
  get protected() {
    return this.guarded && this.kind !== "open";
  }
  emit() {
    this.hints.hide();
    const [t, e] = this.kind === "toggle" ? ["hdk-toggle", { checked: this.state !== "on" }] : this.kind === "open" ? ["hdk-open", {}] : ["hdk-press", {}];
    this.dispatchEvent(new CustomEvent(t, { detail: e, bubbles: !0, composed: !0 }));
  }
  onDown(t) {
    !this.protected || this.disabled || t.button > 0 || this.gesture.start(() => this.emit());
  }
  onClick(t) {
    if (this.disabled) return;
    if (!this.protected) {
      this.emit();
      return;
    }
    if (t.detail === 0) {
      this.gesture.cancel(), this.emit();
      return;
    }
    const e = this.gesture.tap("tile", t.timeStamp);
    e === "double" ? this.emit() : e === "single" && this.hints.show(this.hintSeconds);
  }
};
be.styles = [
  Vt,
  se,
  W`
      :host {
        position: relative;
        display: block;
        min-width: 0;
        container-type: inline-size;
      }
      button {
        position: relative;
        /* The name starts at the top in every tile of a row, whatever the height of the tallest one. */
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        box-sizing: border-box;
        width: 100%;
        height: 100%;
        min-height: 60px;
        margin: 0;
        padding: 10px 12px;
        border: 0;
        border-radius: 12px;
        background: var(--hdk-tile, #1c1c1e);
        color: var(--hdk-tile-text, #fff);
        font: inherit;
        text-align: start;
        cursor: pointer;
        touch-action: manipulation;
        -webkit-touch-callout: none;
        user-select: none;
        -webkit-user-select: none;
      }
      :host([state="off"]) button {
        background: transparent;
        box-shadow: inset 0 0 0 1px var(--hdk-tile-border, rgb(84 84 88 / 65%));
      }
      :host([state="on"]) button {
        background: var(--hdk-tile-on, #0a6ed1);
        color: var(--hdk-tile-on-text, #fff);
        box-shadow: inset 0 0 0 1.5px var(--hdk-tile-on-border, transparent);
      }
      :host([state="mixed"]) button {
        background: var(--hdk-tile-mixed, #17395d);
      }
      /* Sent and on its way: the fill goes between its own and the accent until Home Assistant reports the result. */
      :host([pending]) button {
        animation: hdk-pending 1.3s ease-in-out infinite alternate;
      }
      @keyframes hdk-pending {
        to {
          background: var(--hdk-tile-on, #0a6ed1);
          color: var(--hdk-tile-on-text, #fff);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        :host([pending]) button {
          animation: none;
          background: var(--hdk-tile-mixed, #17395d);
          /* Not by colour alone: a dashed accent outline marks the command on its way. */
          outline: 1.5px dashed var(--hdk-tile-on, #0a6ed1);
          outline-offset: -1.5px;
        }
      }
      .name {
        display: flex;
        align-items: flex-start;
        gap: 6px;
        font-size: 15px;
        line-height: 20px;
        font-weight: 600;
        overflow-wrap: anywhere;
      }
      .name > span:first-child {
        flex: 1;
        min-width: 0;
      }
      .corner {
        float: right;
        margin-inline-start: 8px;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        color: var(--hdk-secondary, #98989f);
      }
      .chevron {
        flex: none;
        font-weight: 400;
        color: var(--hdk-secondary, #98989f);
      }
      .text {
        display: block;
        font-size: 13px;
        line-height: 18px;
        color: var(--hdk-secondary, #98989f);
      }
      :host([state="on"]) .text,
      :host([state="on"]) .corner,
      :host([state="on"]) .chevron {
        color: var(--hdk-tile-on-sub, #fff);
      }
      :host([centered]) button {
        flex-direction: row;
        align-items: center;
        justify-content: center;
        gap: 8px;
        min-height: 52px;
        text-align: center;
      }
      :host([centered]) .name {
        font-size: 17px;
        line-height: 22px;
      }
      :host([centered]) .name > span:first-child {
        flex: 0 1 auto;
      }
      /* A narrow centred tile (four modes in a row on a phone): a smaller name and less padding, so „Chlazení“ and „WindFree“ keep clear of the edges. */
      @container (max-width: 100px) {
        :host([centered]) button {
          padding: 10px 6px;
        }
        :host([centered]) .name {
          font-size: 15px;
          line-height: 20px;
        }
      }
      .count {
        flex: none;
        display: grid;
        place-items: center;
        min-width: 22px;
        height: 22px;
        box-sizing: border-box;
        padding: 0 6px;
        border-radius: 11px;
        background: var(--hdk-tile-badge, rgb(255 255 255 / 16%));
        font-size: 13px;
        line-height: 18px;
        font-weight: 600;
      }
      button:active:not(:disabled),
      button.nudge {
        filter: brightness(1.18);
      }
      button:disabled {
        cursor: default;
        opacity: 0.45;
      }
      button:focus-visible {
        outline: 2px solid var(--hdk-accent, #0a84ff);
        outline-offset: 2px;
      }
      .hint.start {
        right: auto;
        left: 0;
      }
      .hint.start i {
        left: 25px;
      }
      .sr {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `
];
let E = be;
P([
  b()
], E.prototype, "name");
P([
  b()
], E.prototype, "text");
P([
  b({ reflect: !0 })
], E.prototype, "state");
P([
  b()
], E.prototype, "kind");
P([
  b()
], E.prototype, "corner");
P([
  b({ type: Number })
], E.prototype, "count");
P([
  b({ type: Boolean, reflect: !0 })
], E.prototype, "centered");
P([
  b({ type: Boolean })
], E.prototype, "disabled");
P([
  b({ type: Boolean, reflect: !0 })
], E.prototype, "pending");
P([
  b({ type: Boolean })
], E.prototype, "pressed");
P([
  b()
], E.prototype, "label");
P([
  b({ type: Boolean })
], E.prototype, "guarded");
P([
  b({ type: Number })
], E.prototype, "holdMs");
P([
  b({ type: Number })
], E.prototype, "doubleTapMs");
P([
  b({ type: Number })
], E.prototype, "hintSeconds");
P([
  b()
], E.prototype, "hint");
P([
  b()
], E.prototype, "hintAlign");
function Jn(i) {
  const t = [
    [`${i}-switch`, H],
    [`${i}-segmented`, L],
    [`${i}-slider`, D],
    [`${i}-ring`, et],
    [`${i}-tile`, E],
    [`${i}-sheet`, G],
    [`${i}-info`, $t]
  ];
  for (const [e, n] of t)
    customElements.get(e) || customElements.define(e, n);
}
const Qn = ["cs", "en", "sv"];
class Ke extends Error {
}
function k(i) {
  throw new Ke(i);
}
function ts(i, t) {
  try {
    return t();
  } catch (e) {
    throw e instanceof Ke ? new Error(`${i}: ${e.message}`) : e;
  }
}
function V(i) {
  return typeof i == "object" && i !== null && !Array.isArray(i);
}
function lt(i, t) {
  return i == null ? {} : (V(i) || k(`"${t}" must be a mapping of keys.`), i);
}
function F(i, t, e) {
  for (const n of Object.keys(i))
    t.includes(n) || k(`${e}: unknown key "${n}" (allowed: ${t.join(", ")}).`);
}
function T(i, t, e = {}) {
  if (i == null)
    return;
  const n = typeof i == "string" ? i.trim() : "";
  return /^[a-z0-9_]+\.[a-z0-9_]+$/.test(n) || k(`${t} must be an entity ID such as ${e.example ?? `${e.domain ?? "sensor"}.example`}.`), e.domain && !n.startsWith(`${e.domain}.`) && k(`${t} must be a ${e.domain} entity (${e.domain}.…), not ${n}.`), n;
}
function es(i, t) {
  if (i != null)
    return (typeof i != "string" || !i.trim()) && k(`${t} must be a non-empty text.`), i.trim();
}
function st(i, t) {
  if (i != null) {
    if (typeof i == "string" && i.trim())
      return i.trim();
    if (V(i) && Object.keys(i).length > 0) {
      const e = Object.entries(i);
      if (e.every(([n, s]) => /^[a-z]{2}(-[A-Za-z]+)?$/.test(n) && typeof s == "string" && s.trim()))
        return Object.fromEntries(e.map(([n, s]) => [n, s.trim()]));
    }
    return k(`${t} must be a text or a mapping of the language to the text, like {cs: Vaření, en: Cooking}.`);
  }
}
function ns(i, t) {
  if (i === void 0 || typeof i == "string")
    return i;
  const e = t.toLowerCase();
  return i[e] ?? i[e.split("-")[0]] ?? i.en ?? Object.values(i)[0];
}
const Oe = ["auto", ...Qn];
function ss(i) {
  const t = i ?? "auto";
  return Oe.includes(t) || k(`language must be one of ${Oe.join(", ")}.`), t;
}
const is = /* @__PURE__ */ new Set(["unavailable", "unknown", ""]);
function Q(i) {
  return is.has(i);
}
function S(i, t) {
  return t ? i?.states?.[t] : void 0;
}
function O(i, t) {
  const e = S(i, t)?.state;
  return e === void 0 || Q(e) ? void 0 : e;
}
function At(i, t) {
  const e = O(i, t);
  if (e === void 0)
    return;
  const n = Number(e);
  return Number.isFinite(n) ? n : void 0;
}
function le(i) {
  if (i == null) return;
  if (typeof i == "number")
    return Number.isFinite(i) ? i < 1e11 ? i * 1e3 : i : void 0;
  const t = Date.parse(i);
  return Number.isNaN(t) ? void 0 : t;
}
async function qe(i, t, e, n, s = {}) {
  if (t.length === 0) return {};
  const o = s.attributes === !0;
  return await i.callWS({
    type: "history/history_during_period",
    start_time: new Date(e).toISOString(),
    end_time: new Date(n).toISOString(),
    entity_ids: t,
    include_start_time_state: !0,
    significant_changes_only: !1,
    // With attributes every row has them; the minimal response would leave them out of the rows in between.
    minimal_response: !o,
    no_attributes: !o
  }) ?? {};
}
function os(i, t) {
  const e = {};
  for (const [n, s] of Object.entries(i ?? {})) {
    if (!Array.isArray(s)) continue;
    const o = [];
    let a;
    s.forEach((r, l) => {
      const d = r.s ?? r.state, m = le(r.lu ?? r.last_updated ?? r.lc ?? r.last_changed) ?? (l === 0 ? t : void 0);
      a = r.a ?? r.attributes ?? a, !(d === void 0 || m === void 0) && o.push(a === void 0 ? { time: Math.max(m, t), state: d } : { time: Math.max(m, t), state: d, attributes: a });
    }), o.sort((r, l) => r.time - l.time), e[n] = o;
  }
  return e;
}
async function as(i, t, e, n, s = {}) {
  return os(await qe(i, t, e, n, s), e);
}
function Ge(i) {
  return (i?.locale?.language || i?.language || "").trim();
}
function de(i) {
  const t = i.toLowerCase().split(/[-_]/)[0];
  return t === "cs" ? "cs" : t === "sv" ? "sv" : "en";
}
function rs(i, t) {
  return i === "auto" ? de(Ge(t)) : i;
}
function ls() {
  return de(document.documentElement.lang || navigator.language || "");
}
function Le(i) {
  const t = Math.max(0, Math.floor(Number.isFinite(i) ? i : 0));
  if (t < 1) return "< 1 min";
  if (t < 60) return `${t} min`;
  if (t < 1440) {
    const [s, o] = [Math.floor(t / 60), t % 60];
    return o === 0 ? `${s} h` : `${s} h ${o} min`;
  }
  const [e, n] = [Math.floor(t / 1440), Math.floor(t % 1440 / 60)];
  return n === 0 ? `${e} d` : `${e} d ${n} h`;
}
const De = /* @__PURE__ */ new WeakMap(), ds = { cs: "cs-CZ", sv: "sv-SE", en: "en" }, hs = /* @__PURE__ */ new Set(["cs", "de", "fi", "fr", "sk", "sv"]), cs = {
  comma_decimal: ["en-US", "en"],
  decimal_comma: ["de", "es", "it"],
  space_comma: ["fr", "sv", "cs"],
  quote_decimal: ["de-CH"]
};
function qt(i, t) {
  const e = i?.locale?.[t];
  return typeof e == "string" && e !== "" ? e : "language";
}
function us(i, t, e) {
  const n = Ge(e).replace("_", "-"), s = n !== "" && de(n) === t ? n : ds[t], o = qt(e, "number_format"), a = qt(e, "time_format"), r = qt(e, "date_format"), l = [t, s, o, a, r].join("|");
  let d = De.get(i);
  d || (d = /* @__PURE__ */ new Map(), De.set(i, d));
  let m = d.get(l);
  return m || (m = fs(i[t], t, s, o, a, r), d.set(l, m)), m;
}
function ps(i) {
  try {
    return new Intl.NumberFormat(i), i;
  } catch {
    return "en";
  }
}
function ms(i, t) {
  if (i === "12")
    return !0;
  if (i === "24")
    return !1;
  const e = i === "system" ? void 0 : t;
  return (/* @__PURE__ */ new Date("January 1, 2023 22:00:00")).toLocaleString(e).includes("10");
}
function fs(i, t, e, n, s, o) {
  const a = ps(e), r = n === "system" ? void 0 : n === "none" ? "en-US" : cs[n] ?? a, l = n === "none" ? { useGrouping: !1 } : {}, d = new Intl.NumberFormat(r, { minimumFractionDigits: 1, maximumFractionDigits: 1, ...l }), m = new Intl.NumberFormat(r, { minimumFractionDigits: 2, maximumFractionDigits: 2, ...l }), h = new Intl.NumberFormat(r, { maximumFractionDigits: 1, ...l }), p = new Intl.NumberFormat(r, { maximumFractionDigits: 0, ...l }), c = ms(s, a), v = c ? "h12" : "h23", y = new Intl.DateTimeFormat(a, { hour: c ? "numeric" : "2-digit", minute: "2-digit", hourCycle: v }), w = new Intl.DateTimeFormat(a, c ? { hour: "numeric", hourCycle: v } : { hour: "2-digit", minute: "2-digit", hourCycle: v }), g = o === "system" ? void 0 : a, x = new Intl.DateTimeFormat(g, { day: "numeric", month: "numeric" }), A = (_) => {
    if (!["DMY", "MDY", "YMD"].includes(o))
      return x.format(_);
    const z = x.formatToParts(_), $ = z.find((kt) => kt.type === "literal")?.value ?? "/", C = z[z.length - 1], X = C?.type === "literal" ? C.value : "", at = z.find((kt) => kt.type === "day")?.value ?? "", wt = z.find((kt) => kt.type === "month")?.value ?? "";
    return o === "DMY" ? `${at}${$}${wt}${X}` : `${wt}${$}${at}${X}`;
  }, M = hs.has(a.toLowerCase().split("-")[0]) ? " " : "";
  return {
    language: t,
    locale: a,
    t: i,
    one: (_) => d.format(_),
    two: (_) => m.format(_),
    half: (_) => h.format(Math.round(_ * 2) / 2),
    tick: (_) => h.format(_),
    whole: (_) => p.format(_),
    percent: (_) => `${_}${M}%`,
    time: (_) => y.format(_),
    hour: (_) => w.format(_),
    day: A
  };
}
const gs = `
  --hdk-page: #000000;
  --hdk-card: #1c1c1e;
  --hdk-el: #2c2c2e;
  --hdk-sep: rgb(84 84 88 / 65%);
  --hdk-text: #ffffff;
  --hdk-secondary: #98989f;
  --hdk-nodata: #8e8e93;
  --hdk-blue: #0a84ff;
  --hdk-primary: #0a6ed1;
  --hdk-button: rgb(118 118 128 / 24%);
  --hdk-pop-shadow: rgb(0 0 0 / 55%);
  --hdk-accent: var(--hdk-blue);
  --hdk-switch-off: rgb(120 120 128 / 36%);
  --hdk-track: var(--hdk-el);
  --hdk-track-compact: #3a3a3c;
  --hdk-bar: rgb(255 255 255 / 14%);
  --hdk-tick: rgb(255 255 255 / 28%);
  --hdk-seg-thumb: #636366;
  --hdk-seg-text: #ebebf5;
  --hdk-seg-selected: #ffffff;
  --hdk-bubble: #3a3a3c;
  --hdk-bubble-text: #ffffff;
  --hdk-tile: var(--hdk-card);
  --hdk-tile-text: var(--hdk-text);
  --hdk-tile-border: var(--hdk-sep);
  --hdk-tile-on: var(--hdk-primary);
  --hdk-tile-on-text: #ffffff;
  --hdk-tile-on-sub: #ffffff;
  --hdk-tile-on-border: transparent;
  --hdk-tile-mixed: #17395d;
  --hdk-tile-badge: rgb(255 255 255 / 16%);
  --hdk-sheet-bg: var(--hdk-card);
  --hdk-sheet-text: var(--hdk-text);
  --hdk-sheet-border: rgb(255 255 255 / 10%);
  --hdk-sheet-grabber: rgb(255 255 255 / 28%);
  --hdk-sheet-backdrop: 60%;
  --hdk-sheet-button: var(--hdk-button);
  --hdk-ring-track: rgb(118 118 128 / 24%);
  --hdk-ring-text: var(--hdk-text);
  --hdk-ring-sub: var(--hdk-secondary);
`, bs = `
  --hdk-page: #f2f2f7;
  --hdk-card: #ffffff;
  --hdk-el: #f2f2f7;
  --hdk-sep: rgb(60 60 67 / 29%);
  --hdk-text: #000000;
  --hdk-secondary: #5f5f66;
  --hdk-nodata: #6e6e73;
  --hdk-blue: #0a6ed1;
  --hdk-button: rgb(118 118 128 / 12%);
  --hdk-pop-shadow: rgb(0 0 0 / 22%);
  --hdk-switch-off: rgb(120 120 128 / 32%);
  --hdk-track-compact: #e5e5ea;
  --hdk-bar: rgb(60 60 67 / 18%);
  --hdk-tick: rgb(60 60 67 / 30%);
  --hdk-seg-thumb: #ffffff;
  --hdk-seg-text: #000000;
  --hdk-seg-selected: #000000;
  --hdk-bubble: #1c1c1e;
  --hdk-tile-on: #d8e8f8;
  --hdk-tile-on-text: #000000;
  --hdk-tile-on-sub: #0a5cb0;
  --hdk-tile-on-border: #0a6ed1;
  --hdk-tile-mixed: #e6eff9;
  --hdk-tile-badge: rgb(60 60 67 / 14%);
  --hdk-sheet-border: rgb(0 0 0 / 8%);
  --hdk-sheet-grabber: rgb(60 60 67 / 30%);
  --hdk-sheet-backdrop: 35%;
`;
function vs(i) {
  const t = gt(`${i}-sheet`), e = gt(`${i}-climate`);
  return W`
    :host {
      ${gt(gs)}
    }
    :host(:where([data-light])) {
      ${gt(bs)}
    }
    ${t},
    ${e} {
      --hdk-tile: var(--hdk-el);
    }
    ${e} {
      --hdk-accent: var(--hdk-blue);
    }
  `;
}
class ys {
  constructor(t, e = () => {
  }) {
    this.host = t, this.changed = e, this.prefersDark = !0, this.onChange = (n) => {
      this.prefersDark = n.matches, this.changed();
    };
  }
  connect() {
    this.query = typeof window.matchMedia == "function" ? window.matchMedia("(prefers-color-scheme: dark)") : void 0, this.prefersDark = this.query?.matches ?? !0, this.query?.addEventListener?.("change", this.onChange);
  }
  disconnect() {
    this.query?.removeEventListener?.("change", this.onChange), this.query = void 0;
  }
  /** True in the light mode. */
  light(t) {
    const e = t?.themes?.darkMode;
    return !(typeof e == "boolean" ? e : this.prefersDark);
  }
  /** Sets `data-light` on the card; returns the light mode. */
  apply(t) {
    const e = this.light(t);
    return this.host.toggleAttribute("data-light", e), e;
  }
}
const $s = 168 * 36e5;
function xs(i) {
  let t;
  for (const e of i ?? []) {
    const n = e.s ?? e.state, s = le(e.lu ?? e.last_updated);
    n === void 0 || s === void 0 || n === "unavailable" || n === "unknown" || n === "" || (t === void 0 || t.state !== n) && (t = { state: n, start: s });
  }
  return t;
}
class ws {
  constructor(t, e = Date.now) {
    this.onChange = t, this.now = e, this.known = /* @__PURE__ */ new Map(), this.wanted = /* @__PURE__ */ new Map(), this.pending = /* @__PURE__ */ new Map(), this.scheduled = !1;
  }
  /** The moment (ms) the entity got its current state; undefined when the entity is missing or has no time. */
  of(t, e) {
    const n = S(t, e);
    if (!t || !e || !n) return;
    const s = le(n.last_changed), o = `${n.state}|${n.last_changed ?? ""}`, a = this.known.get(e);
    return a?.key === o ? a.start === void 0 ? s : Math.min(a.start, s ?? a.start) : (this.hass = t, this.wanted.get(e) !== o && this.pending.get(e) !== o && (this.wanted.set(e, o), this.schedule()), s);
  }
  schedule() {
    this.scheduled || (this.scheduled = !0, Promise.resolve().then(() => this.flush()));
  }
  async flush() {
    this.scheduled = !1;
    const t = this.hass, e = new Map(this.wanted);
    if (this.wanted.clear(), !t || !e.size) return;
    for (const [o, a] of e) this.pending.set(o, a);
    const n = this.now();
    let s;
    try {
      s = await qe(t, [...e.keys()], n - $s, n);
    } catch {
      s = void 0;
    }
    for (const [o, a] of e) {
      if (this.pending.get(o) === a && this.pending.delete(o), this.wanted.has(o)) continue;
      const r = xs(s?.[o]), l = S(this.hass, o)?.state;
      this.known.set(o, { key: a, start: r && r.state === l ? r.start : void 0 });
    }
    this.onChange();
  }
}
class ks {
  /** `changed` is called whenever a control starts or stops pulsing (the card re-renders). */
  constructor(t, e = 5e3) {
    this.changed = t, this.stallMs = e, this.watches = /* @__PURE__ */ new Map();
  }
  has(t) {
    return this.watches.has(t);
  }
  /** The command was sent. A state that is already there pulses not at all. */
  start(t, e, n) {
    if (this.stop(t, !1), e && n.done(e)) {
      this.changed();
      return;
    }
    const s = { ...n, signature: Pe(e, n.entities) };
    this.watches.set(t, s), this.arm(t, s), this.changed();
  }
  /** The call failed, or the card goes away. */
  stop(t, e = !0) {
    const n = this.watches.get(t);
    n && (clearTimeout(n.timer), this.watches.delete(t), e && this.changed());
  }
  /** On every update of Home Assistant: arrived ones stop, moving ones get the full stall time again. */
  check(t) {
    if (t)
      for (const [e, n] of [...this.watches]) {
        if (n.done(t)) {
          this.stop(e);
          continue;
        }
        const s = Pe(t, n.entities);
        s !== n.signature && (n.signature = s, this.arm(e, n));
      }
  }
  clear() {
    for (const t of [...this.watches.keys()]) this.stop(t, !1);
  }
  arm(t, e) {
    clearTimeout(e.timer), e.timer = setTimeout(() => this.stop(t), e.stallMs ?? this.stallMs);
  }
}
function Pe(i, t) {
  return t.map((e) => {
    const n = i?.states[e];
    return n ? `${n.state}|${JSON.stringify(n.attributes)}` : "";
  }).join("§");
}
const _s = [
  { name: { cs: "Den", en: "Day", sv: "Dag" }, position: 100, tilt: 100 },
  { name: { cs: "Stín", en: "Shade", sv: "Skugga" }, position: 0, tilt: 100 },
  { name: { cs: "Tma", en: "Dark", sv: "Mörker" }, position: 0, tilt: 0 }
];
function tt(i, t) {
  return i == null ? [] : (Array.isArray(i) || k(`"${t}" must be a list.`), i);
}
function J(i, t, e, n, s) {
  return i == null ? e : ((typeof i != "number" || !Number.isFinite(i) || i < n || i > s) && k(`${t} must be a number from ${n} to ${s}.`), i);
}
function q(i, t, e) {
  return tt(i, t).map((n, s) => {
    const o = `${t}[${s}]`;
    V(n) || k(`${o} must be a mapping with name and entity.`), F(n, ["name", "entity"], o);
    const a = st(n.name, `${o}.name`) ?? k(`${o}.name is missing.`), r = T(n.entity, `${o}.entity`, { example: `${e[0]}.example` }) ?? k(`${o}.entity is missing.`);
    return e.includes(r.split(".")[0]) || k(`${o}.entity must be one of ${e.join(", ")}, not ${r}.`), { name: a, entity: r };
  });
}
function As(i, t) {
  const e = T(i, t, { example: "binary_sensor.example_battery" }) ?? k(`${t} is missing.`);
  return ["binary_sensor", "sensor"].includes(e.split(".")[0]) || k(`${t} must be a binary_sensor or a sensor, not ${e}.`), e;
}
function Ss(i) {
  V(i) || k("the configuration must be a mapping of keys.");
  const t = lt(i.covers, "covers");
  F(t, ["script", "entities", "last_action", "presets", "tolerance"], "covers");
  const e = {}, n = tt(t.entities, "covers.entities").map((y, w) => {
    const g = `covers.entities[${w}]`;
    if (!V(y)) return T(y, g, { domain: "cover" }) ?? k(`${g} is missing.`);
    F(y, ["name", "entity"], g);
    const x = T(y.entity, `${g}.entity`, { domain: "cover" }) ?? k(`${g}.entity is missing.`), A = st(y.name, `${g}.name`);
    return A !== void 0 && (e[x] = A), x;
  }), s = lt(i.ventilation, "ventilation");
  F(s, ["mode", "fans"], "ventilation");
  const o = lt(i.heating, "heating");
  F(o, ["resume", "rooms"], "heating");
  const a = lt(i.cooling, "cooling");
  F(a, ["rooms"], "cooling");
  const r = lt(i.guard, "guard");
  F(r, ["hold_ms", "double_tap_ms", "hint_seconds"], "guard");
  const l = lt(i.house_modes, "house_modes");
  F(l, ["winter", "summer"], "house_modes");
  const d = tt(t.presets, "covers.presets").map((y, w) => {
    const g = `covers.presets[${w}]`;
    return V(y) || k(`${g} must be a mapping with name, position and tilt.`), F(y, ["name", "position", "tilt"], g), {
      name: st(y.name, `${g}.name`) ?? k(`${g}.name is missing.`),
      position: J(y.position, `${g}.position`, 0, 0, 100),
      tilt: J(y.tilt, `${g}.tilt`, 0, 0, 100)
    };
  }), m = tt(i.batteries, "batteries").map((y, w) => {
    const g = `batteries[${w}]`;
    return V(y) || k(`${g} must be a mapping with name and low.`), F(y, ["name", "low", "level", "type"], g), {
      name: st(y.name, `${g}.name`) ?? k(`${g}.name is missing.`),
      low: As(y.low, `${g}.low`),
      level: T(y.level, `${g}.level`, { domain: "sensor" }),
      type: T(y.type, `${g}.type`, { domain: "sensor" })
    };
  }), h = tt(i.filters, "filters").map((y, w) => {
    const g = `filters[${w}]`;
    return V(y) || k(`${g} must be a mapping with name, hours and threshold.`), F(y, ["name", "hours", "threshold"], g), {
      name: st(y.name, `${g}.name`) ?? k(`${g}.name is missing.`),
      hours: T(y.hours, `${g}.hours`, { domain: "input_number" }) ?? k(`${g}.hours is missing.`),
      threshold: T(y.threshold, `${g}.threshold`, { domain: "select" }) ?? k(`${g}.threshold is missing.`)
    };
  }), p = tt(i.maintenance, "maintenance").map((y, w) => {
    const g = `maintenance[${w}]`;
    return V(y) || k(`${g} must be a mapping with name, task, counter and every.`), F(y, ["name", "task", "counter", "every"], g), {
      name: st(y.name, `${g}.name`) ?? k(`${g}.name is missing.`),
      task: st(y.task, `${g}.task`) ?? k(`${g}.task is missing.`),
      counter: T(y.counter, `${g}.counter`, { domain: "counter" }) ?? k(`${g}.counter is missing.`),
      every: J(y.every, `${g}.every`, 30, 1, 1e3)
    };
  }), c = tt(i.devices, "devices").map((y, w) => {
    const g = `devices[${w}]`;
    return V(y) || k(`${g} must be a mapping with name and entities.`), F(y, ["name", "entities"], g), {
      name: st(y.name, `${g}.name`) ?? k(`${g}.name is missing.`),
      entities: tt(y.entities, `${g}.entities`).map((x, A) => {
        const M = `${g}.entities[${A}]`;
        V(x) || k(`${M} must be a mapping with name and entity.`), F(x, ["name", "entity", "startup_brightness", "map"], M);
        const [_] = q([{ name: x.name, entity: x.entity }], `${g}.entities`, ["light", "switch", "fan", "input_boolean", "vacuum"]), z = _.entity.split(".")[0];
        x.startup_brightness != null && z !== "light" && k(`${M}.startup_brightness is only for a light.`), x.map != null && z !== "vacuum" && k(`${M}.map is only for a vacuum.`);
        const $ = T(x.startup_brightness, `${M}.startup_brightness`, { domain: "input_number" }), C = T(x.map, `${M}.map`, { example: "camera.example" });
        return C && !["camera", "image"].includes(C.split(".")[0]) && k(`${M}.map must be a camera or an image, not ${C}.`), { ..._, ...$ ? { startupBrightness: $ } : {}, ...C ? { map: C } : {} };
      })
    };
  }), v = lt(i.health, "health");
  return F(v, ["battery_low", "batteries", "connections", "system", "updates"], "health"), v.updates !== void 0 && typeof v.updates != "boolean" && k("health.updates must be true or false."), {
    language: ss(i.language),
    houseMode: T(i.house_mode_entity, "house_mode_entity", { domain: "input_select" }),
    summer: es(l.summer, "house_modes.summer") ?? "Léto",
    failedActions: T(i.failed_actions, "failed_actions", { domain: "sensor" }),
    clearFailed: T(i.clear_failed_script, "clear_failed_script", { domain: "script" }),
    snoozed: T(i.snoozed, "snoozed", { domain: "sensor" }),
    snoozeScript: T(i.snooze_script, "snooze_script", { domain: "script" }),
    batteries: m,
    filters: h,
    laundry: q(i.laundry, "laundry", ["input_boolean"]),
    leaks: q(i.leaks, "leaks", ["binary_sensor"]),
    maintenance: p,
    running: q(i.running, "running", ["input_boolean", "binary_sensor", "switch", "vacuum"]),
    covers: {
      script: T(t.script, "covers.script", { domain: "script" }) ?? "script.zaluzie_posun",
      entities: n,
      names: e,
      lastAction: T(t.last_action, "covers.last_action", { domain: "sensor" }),
      presets: d.length ? d : _s,
      tolerance: J(t.tolerance, "covers.tolerance", 5, 0, 20)
    },
    ventilation: {
      mode: T(s.mode, "ventilation.mode", { domain: "input_boolean" }),
      fans: q(s.fans, "ventilation.fans", ["switch", "fan"])
    },
    heating: {
      resume: T(o.resume, "heating.resume", { domain: "button" }),
      rooms: q(o.rooms, "heating.rooms", ["climate"])
    },
    cooling: { rooms: q(a.rooms, "cooling.rooms", ["climate"]) },
    devices: c,
    health: {
      batteryLow: J(v.battery_low, "health.battery_low", 20, 1, 99),
      batteries: q(v.batteries, "health.batteries", ["sensor"]),
      connections: q(v.connections, "health.connections", ["binary_sensor"]),
      system: tt(v.system, "health.system").map((y, w) => {
        const g = `health.system[${w}]`;
        V(y) || k(`${g} must be a mapping with name and entity.`), F(y, ["name", "entity", "max"], g);
        const [x] = q([{ name: y.name, entity: y.entity }], g, ["sensor", "binary_sensor"]);
        return y.max !== void 0 && (typeof y.max != "number" || !Number.isFinite(y.max)) && k(`${g}.max must be a number.`), { ...x, max: y.max };
      }),
      updates: v.updates === !0
    },
    sendDelaySeconds: J(i.send_delay_seconds, "send_delay_seconds", 2, 0, 30),
    guard: {
      holdMs: J(r.hold_ms, "guard.hold_ms", 550, 200, 3e3),
      doubleTapMs: J(r.double_tap_ms, "guard.double_tap_ms", 400, 150, 1500),
      hintSeconds: J(r.hint_seconds, "guard.hint_seconds", 3, 1, 10)
    }
  };
}
function Ms(i) {
  return ts("Dům Dashboard", () => Ss(i));
}
const Cs = {
  cardDescription: "Řídicí centrum domu: co tě potřebuje a ovládání na jednom místě.",
  title: "Dům",
  needsYou: "Potřebuje tebe",
  nothingWaits: "Nic na tebe nečeká",
  retry: "Zkusit znovu",
  snooze: "Odložit",
  snoozeFor: { day: "O den", weekend: "Na víkend", week: "O týden", month: "O měsíc" },
  done: "Hotovo",
  battery: (i) => i ? `Baterie ${i}` : "Slabá baterie",
  batteryWord: { normal: "v pořádku", low: "slabá", critical: "kritická" },
  filter: (i, t) => `Vyčistit filtr · ${i} z ${t}`,
  laundry: (i) => i ? `Prádlo čeká · od ${i}` : "Prádlo čeká",
  /** A leak sensor reports water (the first row of „Potřebuje tebe“): "Únik vody · od 14:32". */
  leak: (i) => i ? `Únik vody · od ${i}` : "Únik vody",
  cycles: (i, t) => `${i} z ${t} cyklů`,
  running: "Teď běží",
  nothingRuns: "Nic neběží",
  covers: "Žaluzie",
  coversDetail: "Podrobnosti žaluzií",
  close: "Zavřít",
  log: "Co se stalo",
  logNew: (i, t) => `${i} ${i === 1 ? "nová událost" : i < 5 ? "nové události" : "nových událostí"} od ${t}`,
  logToday: (i) => `${i} ${i === 1 ? "událost" : i < 5 ? "události" : "událostí"} dnes`,
  logNothingNew: "Nic nového",
  logSince: "Od minulého otevření",
  logEarlier: "Dříve dnes",
  logEmpty: "Dnes se nic nestalo.",
  logFailed: "Deník se nepodařilo načíst.",
  rules: "Pravidla domu",
  rulesCount: (i) => `${i} ${i === 1 || i < 5 ? "automatizace" : "automatizací"}`,
  rulesLoading: "Načítám…",
  rulesFailed: "Pravidla se nepodařilo načíst.",
  health: "Zdraví",
  healthAttention: "Vyžaduje pozornost",
  healthBatteries: "Baterie čidel",
  healthLowest: (i) => `Nejslabší ${i}`,
  healthConnections: "Připojení",
  healthAllOnline: "Vše připojeno",
  healthOfflineCount: (i) => `${i} ${i === 1 ? "odpojeno" : "odpojeny"}`,
  healthOnline: "Připojeno",
  healthOffline: "Odpojeno",
  healthSystem: "Systém",
  healthOk: "V pořádku",
  healthProblem: "Problém",
  healthUpdates: "Aktualizace",
  healthUpdatesCount: (i) => `${i} ${i === 1 ? "dostupná" : i < 5 ? "dostupné" : "dostupných"}`,
  healthUpToDate: "Vše aktuální",
  logRuns: "Běží",
  logFinished: "Doběhla",
  logLaundryWaits: "Prádlo čeká",
  logLaundryOut: "Prádlo vyndáno",
  logLeak: "Únik vody",
  logLeakOver: "Sucho",
  climate: {
    rooms: "Místnosti",
    temperature: "Cílová teplota",
    mode: "Režim",
    modes: { plan: "Plán", manual: "Ručně", boost: "Boost", off: "Vypnuto", cool: "Chlazení", wind_free: "WindFree", heat: "Topení", fan_only: "Větrání", dry: "Sušení", auto: "Auto", sleep: "Spánek" },
    unavailable: "Nedostupné",
    now: (i) => `Teď ${i}`,
    heats: "topí",
    targets: (i) => `Cíl: ${i}`,
    mixedModes: (i) => `Různé režimy: ${i}`,
    firstChange: "První změna nastaví všechny vybrané stejně.",
    manualFor: "Ručně platí",
    offFor: "Vypnuto platí",
    manualForChoices: { next: "Do plánu", 30: "30 min", 60: "1 h", 180: "3 h", forever: "Trvale" },
    offAfter: "Vypnout za",
    offAfterChoices: { 0: "Nevypínat", 60: "1 h", 180: "3 h", 480: "8 h" },
    untilNextPlan: "Do další změny plánu, potom zpět na plán.",
    untilTime: (i) => `Do ${i}, potom zpět na plán.`,
    untilChanged: "Platí, dokud ho nezměníš.",
    offUntilNextPlan: "Vypnuto do další změny plánu, potom zpět na plán.",
    offUntilTime: (i) => `Vypnuto do ${i}, potom zpět na plán.`,
    offUntilChanged: "Vypnuto, dokud ho nezapneš.",
    runsUntilOff: "Běží, dokud ji nevypneš.",
    offAt: (i) => `Běží do ${i}, potom se vypne.`,
    fan: "Síla větru",
    swing: "Směr proudění",
    fanModes: { auto: "Auto", low: "Nízká", medium: "Střední", high: "Vysoká", turbo: "Turbo", quiet: "Tichá" },
    swingModes: { off: "Pevně", vertical: "Svisle", horizontal: "Vodorovně", both: "Vše" },
    detail: "Detail a historie",
    sending: "Odesílá se",
    failed: "Nepodařilo se"
  },
  who: { morning: "Ranní fáze", noon: "Polední fáze", evening: "Večerní fáze", night: "Noční fáze", vetrani: "Větrací režim", aplikace: "Aplikace", automatika: "Automatika", rucne: "Ručně" },
  notArrived: (i) => `Nedojela ${i}`,
  notArrivedTo: (i) => `Nedojela do ${i}`,
  ventilation: "Větrání",
  ventilationMode: "Větrací režim",
  heating: "Topení",
  cooling: "Klimatizace",
  off: "Vypnuto",
  on: "Zapnuto",
  runs: (i) => `Běží ${i}`,
  unavailable: "Nedostupné",
  schedule: "Plán",
  manual: "Ručně",
  manualCount: (i) => `${i} ručně`,
  resume: "Zpět na plán",
  allOff: "Vypnout vše",
  hint: "Podrž nebo klepni dvakrát",
  mode: { cool: "Chlazení", wind_free: "WindFree", heat: "Topení", fan_only: "Větrání", dry: "Sušení", auto: "Auto" },
  failed: "Nepodařilo se",
  device: {
    light: "Svítí",
    brightness: "Jas",
    lightMode: "Režim světla",
    white: "Bílá",
    coloured: "Barevná",
    colour: "Barva",
    temperature: "Teplota barvy",
    startup: "Jas po zapnutí",
    unchanged: "Neměnit",
    startupNote: "Platí pro zapnutí tlačítkem na lampě a z aplikace Xiaomi; odsud se lampa zapne rovnou tímto jasem.",
    map: "Mapa",
    noMap: "Mapa není dostupná",
    battery: "Baterie",
    lastClean: "Poslední úklid",
    clean: "Uklidit",
    pause: "Pozastavit",
    dock: "Do doku",
    suction: "Sací výkon",
    speeds: { Silent: "Tichý", Basic: "Standardní", Strong: "Silný", "Full Speed": "Maximum" }
  }
}, Ts = {
  cardDescription: "The control centre of the house: what needs you and the controls in one place.",
  title: "House",
  needsYou: "Needs you",
  nothingWaits: "Nothing is waiting for you",
  retry: "Try again",
  snooze: "Later",
  snoozeFor: { day: "A day", weekend: "To the weekend", week: "A week", month: "A month" },
  done: "Done",
  battery: (i) => i ? `Battery ${i}` : "Low battery",
  batteryWord: { normal: "OK", low: "low", critical: "critical" },
  filter: (i, t) => `Clean the filter · ${i} of ${t}`,
  laundry: (i) => i ? `Laundry waiting · since ${i}` : "Laundry waiting",
  /** A leak sensor reports water (the first row of „Potřebuje tebe“): "Únik vody · od 14:32". */
  leak: (i) => i ? `Water leak · since ${i}` : "Water leak",
  cycles: (i, t) => `${i} of ${t} cycles`,
  running: "Running now",
  nothingRuns: "Nothing is running",
  covers: "Blinds",
  coversDetail: "Blinds in detail",
  close: "Close",
  log: "What happened",
  logNew: (i, t) => `${i} new ${i === 1 ? "event" : "events"} since ${t}`,
  logToday: (i) => `${i} ${i === 1 ? "event" : "events"} today`,
  logNothingNew: "Nothing new",
  logSince: "Since you last looked",
  logEarlier: "Earlier today",
  logEmpty: "Nothing happened today.",
  logFailed: "The logbook could not be loaded.",
  rules: "House rules",
  rulesCount: (i) => `${i} ${i === 1 ? "automation" : "automations"}`,
  rulesLoading: "Loading…",
  rulesFailed: "The rules could not be loaded.",
  health: "Health",
  healthAttention: "Needs attention",
  healthBatteries: "Sensor batteries",
  healthLowest: (i) => `Lowest ${i}`,
  healthConnections: "Connections",
  healthAllOnline: "All connected",
  healthOfflineCount: (i) => `${i} offline`,
  healthOnline: "Connected",
  healthOffline: "Offline",
  healthSystem: "System",
  healthOk: "OK",
  healthProblem: "Problem",
  healthUpdates: "Updates",
  healthUpdatesCount: (i) => `${i} available`,
  healthUpToDate: "All up to date",
  logRuns: "Running",
  logFinished: "Finished",
  logLaundryWaits: "Laundry waiting",
  logLaundryOut: "Laundry taken out",
  logLeak: "Water leak",
  logLeakOver: "Dry",
  climate: {
    rooms: "Rooms",
    temperature: "Target temperature",
    mode: "Mode",
    modes: { plan: "Schedule", manual: "Manual", boost: "Boost", off: "Off", cool: "Cooling", wind_free: "WindFree", heat: "Heating", fan_only: "Fan", dry: "Drying", auto: "Auto", sleep: "Sleep" },
    unavailable: "Unavailable",
    now: (i) => `Now ${i}`,
    heats: "heating",
    targets: (i) => `Target: ${i}`,
    mixedModes: (i) => `Different modes: ${i}`,
    firstChange: "The first change sets all selected rooms the same.",
    manualFor: "Manual holds",
    offFor: "Off holds",
    manualForChoices: { next: "Until schedule", 30: "30 min", 60: "1 h", 180: "3 h", forever: "Always" },
    offAfter: "Turn off in",
    offAfterChoices: { 0: "Never", 60: "1 h", 180: "3 h", 480: "8 h" },
    untilNextPlan: "Until the next change of the schedule, then back to the schedule.",
    untilTime: (i) => `Until ${i}, then back to the schedule.`,
    untilChanged: "Holds until you change it.",
    offUntilNextPlan: "Off until the next change of the schedule, then back to the schedule.",
    offUntilTime: (i) => `Off until ${i}, then back to the schedule.`,
    offUntilChanged: "Off until you turn it on.",
    runsUntilOff: "Runs until you turn it off.",
    offAt: (i) => `Runs until ${i}, then turns off.`,
    fan: "Fan speed",
    swing: "Air direction",
    fanModes: { auto: "Auto", low: "Low", medium: "Medium", high: "High", turbo: "Turbo", quiet: "Quiet" },
    swingModes: { off: "Fixed", vertical: "Vertical", horizontal: "Horizontal", both: "Both" },
    detail: "Details and history",
    sending: "Sending",
    failed: "It did not work"
  },
  who: { morning: "Morning phase", noon: "Noon phase", evening: "Evening phase", night: "Night phase", vetrani: "Airing mode", aplikace: "App", automatika: "Automation", rucne: "By hand" },
  notArrived: (i) => `Did not arrive ${i}`,
  notArrivedTo: (i) => `Did not reach ${i}`,
  ventilation: "Ventilation",
  ventilationMode: "Airing mode",
  heating: "Heating",
  cooling: "Air conditioning",
  off: "Off",
  on: "On",
  runs: (i) => `Running ${i}`,
  unavailable: "Unavailable",
  schedule: "Schedule",
  manual: "Manual",
  manualCount: (i) => `${i} manual`,
  resume: "Back to schedule",
  allOff: "Turn all off",
  hint: "Hold or tap twice",
  mode: { cool: "Cooling", wind_free: "WindFree", heat: "Heating", fan_only: "Fan", dry: "Drying", auto: "Auto" },
  failed: "It did not work",
  device: {
    light: "On",
    brightness: "Brightness",
    lightMode: "Light mode",
    white: "White",
    coloured: "Colour",
    colour: "Colour",
    temperature: "Colour temperature",
    startup: "Brightness when switched on",
    unchanged: "Unchanged",
    startupNote: "Applies when switched on by its button or from the Xiaomi app; here it comes on at this brightness at once.",
    map: "Map",
    noMap: "Map not available",
    battery: "Battery",
    lastClean: "Last cleaning",
    clean: "Clean",
    pause: "Pause",
    dock: "Dock",
    suction: "Suction",
    speeds: { Silent: "Quiet", Basic: "Standard", Strong: "Strong", "Full Speed": "Max" }
  }
}, Es = {
  cardDescription: "Husets kontrollcenter: vad som behöver dig och styrningen på ett ställe.",
  title: "Hus",
  needsYou: "Behöver dig",
  nothingWaits: "Inget väntar på dig",
  retry: "Försök igen",
  snooze: "Senare",
  snoozeFor: { day: "En dag", weekend: "Till helgen", week: "En vecka", month: "En månad" },
  done: "Klart",
  battery: (i) => i ? `Batteri ${i}` : "Svagt batteri",
  batteryWord: { normal: "OK", low: "svagt", critical: "kritiskt" },
  filter: (i, t) => `Rengör filtret · ${i} av ${t}`,
  laundry: (i) => i ? `Tvätt väntar · sedan ${i}` : "Tvätt väntar",
  /** A leak sensor reports water (the first row of „Potřebuje tebe“): "Únik vody · od 14:32". */
  leak: (i) => i ? `Vattenläcka · sedan ${i}` : "Vattenläcka",
  cycles: (i, t) => `${i} av ${t} cykler`,
  running: "Körs nu",
  nothingRuns: "Inget körs",
  covers: "Persienner",
  coversDetail: "Persienner i detalj",
  close: "Stäng",
  log: "Vad hände",
  logNew: (i, t) => `${i} ${i === 1 ? "ny händelse" : "nya händelser"} sedan ${t}`,
  logToday: (i) => `${i} ${i === 1 ? "händelse" : "händelser"} i dag`,
  logNothingNew: "Inget nytt",
  logSince: "Sedan du tittade senast",
  logEarlier: "Tidigare i dag",
  logEmpty: "Inget har hänt i dag.",
  logFailed: "Loggboken kunde inte läsas in.",
  rules: "Husets regler",
  rulesCount: (i) => `${i} ${i === 1 ? "automation" : "automationer"}`,
  rulesLoading: "Läser in…",
  rulesFailed: "Reglerna kunde inte läsas in.",
  health: "Hälsa",
  healthAttention: "Kräver uppmärksamhet",
  healthBatteries: "Sensorbatterier",
  healthLowest: (i) => `Lägst ${i}`,
  healthConnections: "Anslutningar",
  healthAllOnline: "Allt anslutet",
  healthOfflineCount: (i) => `${i} frånkopplade`,
  healthOnline: "Ansluten",
  healthOffline: "Frånkopplad",
  healthSystem: "System",
  healthOk: "OK",
  healthProblem: "Problem",
  healthUpdates: "Uppdateringar",
  healthUpdatesCount: (i) => `${i} tillgängliga`,
  healthUpToDate: "Allt är uppdaterat",
  logRuns: "Kör",
  logFinished: "Klar",
  logLaundryWaits: "Tvätten väntar",
  logLaundryOut: "Tvätten urtagen",
  logLeak: "Vattenläcka",
  logLeakOver: "Torrt",
  climate: {
    rooms: "Rum",
    temperature: "Måltemperatur",
    mode: "Läge",
    modes: { plan: "Schema", manual: "Manuellt", boost: "Boost", off: "Av", cool: "Kylning", wind_free: "WindFree", heat: "Värme", fan_only: "Fläkt", dry: "Avfuktning", auto: "Auto", sleep: "Sömn" },
    unavailable: "Ej tillgänglig",
    now: (i) => `Nu ${i}`,
    heats: "värmer",
    targets: (i) => `Mål: ${i}`,
    mixedModes: (i) => `Olika lägen: ${i}`,
    firstChange: "Första ändringen ställer alla valda rum lika.",
    manualFor: "Manuellt gäller",
    offFor: "Av gäller",
    manualForChoices: { next: "Till schemat", 30: "30 min", 60: "1 h", 180: "3 h", forever: "Alltid" },
    offAfter: "Stäng av om",
    offAfterChoices: { 0: "Aldrig", 60: "1 h", 180: "3 h", 480: "8 h" },
    untilNextPlan: "Till nästa ändring i schemat, sedan tillbaka till schemat.",
    untilTime: (i) => `Till ${i}, sedan tillbaka till schemat.`,
    untilChanged: "Gäller tills du ändrar det.",
    offUntilNextPlan: "Av till nästa ändring i schemat, sedan tillbaka till schemat.",
    offUntilTime: (i) => `Av till ${i}, sedan tillbaka till schemat.`,
    offUntilChanged: "Av tills du slår på den.",
    runsUntilOff: "Går tills du stänger av den.",
    offAt: (i) => `Går till ${i}, stängs sedan av.`,
    fan: "Fläkthastighet",
    swing: "Luftriktning",
    fanModes: { auto: "Auto", low: "Låg", medium: "Medel", high: "Hög", turbo: "Turbo", quiet: "Tyst" },
    swingModes: { off: "Fast", vertical: "Vertikalt", horizontal: "Horisontellt", both: "Båda" },
    detail: "Detaljer och historik",
    sending: "Skickar",
    failed: "Det gick inte"
  },
  who: { morning: "Morgonfas", noon: "Middagsfas", evening: "Kvällsfas", night: "Nattfas", vetrani: "Vädringsläge", aplikace: "Appen", automatika: "Automatik", rucne: "För hand" },
  notArrived: (i) => `Kom inte fram ${i}`,
  notArrivedTo: (i) => `Nådde inte ${i}`,
  ventilation: "Ventilation",
  ventilationMode: "Vädringsläge",
  heating: "Värme",
  cooling: "Luftkonditionering",
  off: "Av",
  on: "På",
  runs: (i) => `Går ${i}`,
  unavailable: "Otillgänglig",
  schedule: "Schema",
  manual: "Manuellt",
  manualCount: (i) => `${i} manuellt`,
  resume: "Tillbaka till schemat",
  allOff: "Stäng av alla",
  hint: "Håll eller tryck två gånger",
  mode: { cool: "Kyla", wind_free: "WindFree", heat: "Värme", fan_only: "Fläkt", dry: "Torkning", auto: "Auto" },
  failed: "Det gick inte",
  device: {
    light: "Tänd",
    brightness: "Ljusstyrka",
    lightMode: "Ljusläge",
    white: "Vitt",
    coloured: "Färg",
    colour: "Färg",
    temperature: "Färgtemperatur",
    startup: "Ljusstyrka vid tändning",
    unchanged: "Oförändrad",
    startupNote: "Gäller när den tänds med knappen eller i Xiaomi-appen; här tänds den direkt med denna ljusstyrka.",
    map: "Karta",
    noMap: "Kartan är inte tillgänglig",
    battery: "Batteri",
    lastClean: "Senaste städning",
    clean: "Städa",
    pause: "Pausa",
    dock: "Till dockan",
    suction: "Sugkraft",
    speeds: { Silent: "Tyst", Basic: "Standard", Strong: "Stark", "Full Speed": "Max" }
  }
}, Ns = { cs: Cs, en: Ts, sv: Es };
function Ze(i, t) {
  return us(Ns, i, t);
}
const zs = [
  Ht,
  vs("dd"),
  W`
  :host {
    display: block;
    /* The shared surfaces and texts are the kit's (paletteStyles, CURRENT_SPEC.md kitu, Barvy); only what is the card's own is set here. */
    --dd-page: var(--hdk-page);
    --dd-card: var(--hdk-card);
    --dd-el: var(--hdk-el);
    --dd-text: var(--hdk-text);
    --dd-secondary: var(--hdk-secondary);
    --dd-sep: var(--hdk-sep);
    --dd-button: var(--hdk-button);
    --dd-menu: #2c2c2e;
    --dd-accent: var(--hdk-blue);
    --dd-warning: #ff9230;
    --dd-warning-bg: rgb(255 146 48 / 16%);
    --dd-alert: #ff6961;
    --dd-alert-bg: rgb(255 66 69 / 18%);
    color: var(--dd-text);
  }
  :host([data-light]) {
    --dd-button: rgb(118 118 128 / 16%);
    --dd-menu: #ffffff;
    --dd-warning: #8f4a12;
    --dd-warning-bg: rgb(168 82 0 / 12%);
    --dd-alert: #c4001a;
    --dd-alert-bg: rgb(196 0 26 / 10%);
  }
  ha-card {
    /* Never wider than the screen: whatever does not fit wraps inside (overflow-wrap) or is clipped, the page never scrolls sideways. */
    max-width: 100%;
    box-sizing: border-box;
    overflow-x: clip;
    padding: 4px 16px 20px;
    background: var(--dd-page);
    border: 0;
    box-shadow: none;
    color: inherit;
  }
  h2 {
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: relative;
    min-height: 44px;
    margin: 4px 4px 0;
    color: var(--dd-secondary);
    font-size: 13px;
    line-height: 18px;
    font-weight: 400;
    text-transform: uppercase;
  }
  .chevron {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    margin: 0 -10px 0 0;
    padding: 0;
    border: 0;
    border-radius: 22px;
    background: none;
    color: var(--dd-secondary);
    font: inherit;
    font-size: 24px;
    line-height: 1;
    cursor: pointer;
  }
  .chevron:focus-visible {
    outline: 2px solid var(--dd-accent);
    outline-offset: -2px;
  }
  /* „Co se stalo“ has no heading: the gap of a section heading keeps it apart from the tiles above. */
  .group[data-part="log"] {
    margin-top: 24px;
  }
  .link-row {
    width: 100%;
    border: 0;
    background: none;
    color: var(--dd-text);
    font: inherit;
    text-align: start;
    cursor: pointer;
  }
  .link-row:focus-visible {
    outline: 2px solid var(--dd-accent);
    outline-offset: -2px;
    border-radius: 12px;
  }
  .chevron-mark {
    flex: none;
    color: var(--dd-secondary);
    font-size: 24px;
  }
  /* Popup of a light or a vacuum (CURRENT_SPEC.md, Popupy zařízení): rows of settings, each a name and value over a slider. */
  .device-detail {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  .setting-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 44px;
    font-size: 17px;
    line-height: 22px;
  }
  .setting {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .setting-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    font-size: 17px;
    line-height: 22px;
  }
  .setting-value {
    color: var(--dd-secondary);
    font-variant-numeric: tabular-nums;
  }
  /* A setting that does not change the light now (Jas po zapnutí) stands apart from the live ones. */
  .setting.apart {
    padding-top: 16px;
    border-top: 0.5px solid var(--dd-sep);
  }
  .swatch {
    display: inline-block;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    box-shadow: inset 0 0 0 1.5px rgb(128 128 128 / 50%);
    vertical-align: middle;
  }
  .setting small {
    color: var(--dd-secondary);
    font-size: 13px;
    line-height: 18px;
  }
  .vacuum-map {
    display: block;
    width: 100%;
    max-height: 360px;
    margin: 0;
    object-fit: contain;
    border-radius: 12px;
    background: var(--dd-card);
  }
  .vacuum-map.empty {
    display: grid;
    place-items: center;
    min-height: 120px;
    color: var(--dd-secondary);
    font-size: 15px;
  }
  .vacuum-actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
  .detail h3 {
    margin: 16px 0 4px;
    color: var(--dd-secondary);
    font-size: 13px;
    font-weight: 400;
    line-height: 18px;
    text-transform: uppercase;
  }
  .log-row {
    display: flex;
    gap: 12px;
    padding: 8px 0;
    border-top: 0.5px solid var(--dd-sep);
  }
  .log-time {
    flex: none;
    width: 48px;
    color: var(--dd-secondary);
    font-size: 15px;
    line-height: 22px;
  }
  .log-row .main {
    flex: 1;
    min-width: 0;
    font-size: 17px;
    line-height: 22px;
  }
  .log-members {
    display: block;
    font-size: 15px;
    line-height: 20px;
    color: var(--dd-secondary);
  }
  .log-row small {
    display: block;
    color: var(--dd-secondary);
    font-size: 13px;
    line-height: 18px;
  }
  .log-empty {
    color: var(--dd-secondary);
    font-size: 15px;
  }
  .rule {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    min-height: 44px;
    padding: 8px 0;
    border: 0;
    border-top: 0.5px solid var(--dd-sep);
    background: none;
    color: var(--dd-text);
    font: inherit;
    font-size: 17px;
    line-height: 22px;
    text-align: start;
    cursor: pointer;
  }
  .rule .main {
    flex: 1;
    min-width: 0;
  }
  .rule:active,
  .link-row:active {
    background: var(--dd-sep);
  }
  .rule small {
    display: block;
    color: var(--dd-secondary);
    font-size: 15px;
    line-height: 20px;
  }
  .rule-off {
    color: var(--dd-secondary);
  }
  .rule:focus-visible {
    outline: 2px solid var(--dd-accent);
    outline-offset: -2px;
  }
  .health-row {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 44px;
    border-top: 0.5px solid var(--dd-sep);
    font-size: 17px;
    line-height: 22px;
  }
  .health-row.tap {
    cursor: pointer;
  }
  .health-row .main {
    flex: 1;
    min-width: 0;
  }
  .health-row .value {
    flex: none;
    color: var(--dd-secondary);
    font-size: 15px;
  }
  .health-row .value.warn {
    color: var(--dd-warning);
  }
  .cover-row {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 64px;
    padding: 8px 0;
    border-top: 0.5px solid var(--dd-sep);
  }
  .cover-row:first-child {
    border-top: 0;
  }
  .cover-row .main {
    flex: 1;
    min-width: 0;
    font-size: 17px;
    line-height: 22px;
  }
  .cover-row small {
    display: block;
    color: var(--dd-secondary);
    font-size: 13px;
    line-height: 18px;
  }
  .row small.warn,
  .cover-row small.warn {
    color: var(--dd-warning);
  }
  .presets {
    display: grid;
    grid-template-columns: repeat(3, 64px);
    gap: 6px;
    flex: none;
  }
  @media (max-width: 359px) {
    .presets {
      grid-template-columns: repeat(3, 52px);
      gap: 4px;
    }
  }
  .link {
    position: relative;
    min-height: 44px;
    margin: 0 -4px 0 0;
    padding: 0 4px;
    border: 0;
    background: none;
    color: var(--dd-accent);
    font: inherit;
    font-size: 15px;
    line-height: 20px;
    text-transform: none;
    cursor: pointer;
    touch-action: manipulation;
    -webkit-touch-callout: none;
    user-select: none;
    -webkit-user-select: none;
  }
  .link .count {
    color: var(--dd-secondary);
  }
  .link:focus-visible {
    outline: 2px solid var(--dd-accent);
    outline-offset: -2px;
    border-radius: 8px;
  }
  .group {
    border-radius: 12px;
    background: var(--dd-card);
  }
  .row {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 60px;
    box-sizing: border-box;
    padding: 8px 12px;
    border-top: 0.5px solid var(--dd-sep);
  }
  .row:first-child {
    border-top: 0;
  }
  .row .main {
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
    font-size: 17px;
    line-height: 22px;
  }
  /* A row with two buttons: they go under the text when the text would have less than about 160 px. */
  .row.two {
    flex-wrap: wrap;
    row-gap: 8px;
  }
  .row.two .main {
    flex: 1 1 160px;
  }
  /* The menu "Odložit" keeps to the right edge of the row, so it never leaves the card. */
  .actions {
    position: relative;
    display: flex;
    gap: 8px;
    margin-inline-start: auto;
  }
  .actions .snooze {
    position: static;
  }
  .row small {
    display: block;
    /* A long reason wraps, never pushes the card wider than the screen (iPhone). */
    overflow-wrap: anywhere;
    color: var(--dd-secondary);
    font-size: 13px;
    line-height: 18px;
  }
  .mark {
    display: grid;
    place-items: center;
    flex: none;
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: var(--dd-el);
    color: var(--dd-secondary);
    font-size: 17px;
    font-weight: 700;
  }
  .mark.warn {
    background: var(--dd-warning-bg);
    color: var(--dd-warning);
  }
  .mark.alert {
    background: var(--dd-alert-bg);
    color: var(--dd-alert);
  }
  .row small.alert {
    color: var(--dd-alert);
  }
  .mark svg {
    width: 24px;
    height: 24px;
  }
  .button {
    flex: none;
    min-height: 44px;
    padding: 0 16px;
    border: 0;
    border-radius: 22px;
    background: var(--dd-button);
    color: var(--dd-text);
    font: inherit;
    font-size: 17px;
    line-height: 22px;
    cursor: pointer;
    white-space: nowrap;
  }
  /* Sent and on its way (spec kitu, Odezva): like a tile, the fill (button) or the colour (link) goes between its
     own and the accent until Home Assistant reports the result; with reduced motion a dashed accent outline. */
  .button.pending {
    animation: dd-pending-fill 1.3s ease-in-out infinite alternate;
  }
  .button.primary.pending {
    animation-name: dd-pending-primary;
  }
  .link.pending {
    animation: dd-pending-text 1.3s ease-in-out infinite alternate;
  }
  @keyframes dd-pending-fill {
    to {
      background: var(--dd-accent);
      color: #fff;
    }
  }
  @keyframes dd-pending-primary {
    to {
      background: var(--dd-button);
      color: var(--dd-text);
    }
  }
  @keyframes dd-pending-text {
    to {
      color: var(--dd-secondary);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .button.pending,
    .link.pending {
      animation: none;
      outline: 1.5px dashed var(--dd-accent);
      outline-offset: 2px;
    }
  }
  /* The quiet button of a row (Zkusit znovu, „Q219 A“): grey and 15 px, still 44 px high. */
  .button.small {
    padding: 0 12px;
    font-size: 15px;
    line-height: 20px;
  }
  /* An icon button (Zkusit znovu): a 44 px circle. */
  .button.icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    padding: 0;
  }
  .button.icon svg {
    width: 22px;
    height: 22px;
  }
  .button.primary {
    background: #0a6ed1;
    color: #ffffff;
    font-weight: 600;
  }
  .button:focus-visible {
    outline: 2px solid var(--dd-accent);
    outline-offset: 2px;
  }
  .snooze {
    position: relative;
    flex: none;
  }
  .menu {
    position: absolute;
    z-index: 5;
    top: calc(100% + 6px);
    right: 0;
    width: 230px;
    border-radius: 14px;
    background: var(--dd-menu);
    box-shadow: 0 8px 30px rgb(0 0 0 / 45%);
    overflow: hidden;
  }
  .menu button {
    display: flex;
    justify-content: space-between;
    width: 100%;
    min-height: 44px;
    box-sizing: border-box;
    padding: 11px 16px;
    border: 0;
    border-top: 0.5px solid var(--dd-sep);
    background: none;
    color: var(--dd-text);
    font: inherit;
    font-size: 17px;
    line-height: 22px;
    text-align: start;
    cursor: pointer;
  }
  .menu button:first-child {
    border-top: 0;
  }
  .menu .until {
    color: var(--dd-secondary);
  }
  .menu button:focus-visible {
    outline: 2px solid var(--dd-accent);
    outline-offset: -2px;
  }
  .now {
    min-height: 52px;
    font-size: 15px;
    line-height: 20px;
  }
  .now.none {
    color: var(--dd-secondary);
  }
  .tiles {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
  .error {
    margin: 8px 4px 0;
    color: var(--dd-warning);
    font-size: 13px;
    line-height: 18px;
  }
`
], Os = ["unavailable", "unknown", ""], Ls = ["opening", "closing"], Ds = 6e4;
function Dt(i) {
  return typeof i.when == "number" ? i.when * 1e3 : Date.parse(i.when);
}
function Fe(i) {
  return i.context_name || i.context_entity_id_name || (i.context_user_id ? "app" : "");
}
function Ps(i, t) {
  const e = i.filter((a) => typeof a.entity_id == "string" && a.state !== void 0).sort((a, r) => Dt(a) - Dt(r)), n = /* @__PURE__ */ new Map(), s = [];
  for (const a of e) {
    const r = String(a.state);
    if (Ls.includes(r)) {
      const d = Fe(a);
      d && n.set(a.entity_id, d);
      continue;
    }
    const l = Fe(a) || n.get(a.entity_id) || "";
    n.delete(a.entity_id), !Os.includes(r) && s.push({ entry: a, time: Dt(a), state: r, reason: l, kind: t(a.entity_id) });
  }
  const o = [];
  for (const a of s) {
    const r = o.at(-1), l = a.reason === "app" && r?.some((d) => d.reason === "app");
    r && !l && a.time - r[r.length - 1].time <= Ds ? r.push(a) : o.push([a]);
  }
  return o.map((a) => {
    const r = /* @__PURE__ */ new Map();
    for (const h of a)
      r.delete(h.entry.entity_id), r.set(h.entry.entity_id, h);
    const l = [...r.values()].sort((h, p) => h.time - p.time), d = l.find((h) => h.reason === "app") ?? l[0], m = [];
    for (const h of l) {
      if (h === d) continue;
      const p = h.kind || h.entry.entity_id, c = m.find((v) => (v.kind || v.items[0].entry.entity_id) === p && v.state === h.state);
      c ? c.items.push(h) : m.push({ kind: h.kind, state: h.state, items: [h] });
    }
    return { time: d.time, head: d, groups: m };
  }).sort((a, r) => r.time - a.time);
}
function Fs(i) {
  const t = i.map((n) => n.split(" "));
  let e = 0;
  for (; t.every((n) => n.length > e + 1 && n[e] === t[0][e]); ) e += 1;
  return t.map((n) => {
    const s = n.slice(e).join(" ");
    return s.charAt(0).toLocaleUpperCase() + s.slice(1);
  });
}
var js = Object.defineProperty, Y = (i, t, e, n) => {
  for (var s = void 0, o = i.length - 1, a; o >= 0; o--)
    (a = i[o]) && (s = a(t, e, s) || s);
  return s && js(t, e, s), s;
};
function zt(i, t) {
  const e = At(i, t);
  if (e !== void 0) return { level: e };
  const n = O(i, t)?.toLowerCase();
  return n === "normal" || n === "low" || n === "critical" ? { word: n } : {};
}
const je = (i) => i === "low" || i === "critical", Xe = "dum-dashboard.log-seen";
function Rs() {
  try {
    return Number(localStorage.getItem(Xe)) || 0;
  } catch {
    return 0;
  }
}
function Us(i) {
  try {
    localStorage.setItem(Xe, String(i));
  } catch {
  }
}
const Bs = u`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="8" width="16" height="8" rx="2"></rect><path d="M21 11v2" stroke-linecap="round"></path><rect x="5" y="10" width="3" height="4" fill="currentColor" stroke="none"></rect></svg>`, Is = u`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.34-5.66"></path><path d="M20 4v5h-5"></path></svg>`, Ot = u`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>`, Hs = u`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"></circle><path d="M12 7.5V12l3 2"></path></svg>`, Ws = u`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2.5"></rect><path d="M8 8v8M12 8v8M16 8v8"></path></svg>`, Vs = u`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2.5"></rect><circle cx="12" cy="13" r="4.5"></circle><path d="M7.5 6.5h2" stroke-linecap="round"></path></svg>`, Ys = u`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3.5c3 4 5.5 7 5.5 10.2a5.5 5.5 0 0 1-11 0C6.5 10.5 9 7.5 12 3.5z" stroke-linejoin="round"></path></svg>`, Ks = u`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L4 17l3 3 5.2-5.2a4 4 0 0 0 5.3-5.3l-2.4 2.4-2.6-.6-.6-2.6z"></path></svg>`, ve = class ve extends I {
  constructor() {
    super(...arguments), this._error = "", this._now = Date.now(), this.coverHistory = {}, this._seen = Rs(), this.pending = new ks(() => this.requestUpdate()), this.appearance = new ys(this, () => this.appearance.apply(this.hass)), this._climateSelected = [], this._fit = "", this.starts = new ws(() => this.requestUpdate()), this.gesture = new Wt(() => ({
      holdMs: this._config?.guard.holdMs ?? 550,
      doubleTapMs: this._config?.guard.doubleTapMs ?? 400
    })), this.closeMenu = (t) => {
      this._menu && (t instanceof KeyboardEvent ? t.key === "Escape" : !t.composedPath().some((e) => e instanceof Element && e.classList.contains("snooze"))) && (this._menu = void 0);
    };
  }
  setConfig(t) {
    this._config = Ms(t);
  }
  getCardSize() {
    return 12;
  }
  connectedCallback() {
    super.connectedCallback(), this.appearance.connect(), this.timer = window.setInterval(() => this._now = Date.now(), 3e4), window.addEventListener("pointerdown", this.closeMenu), window.addEventListener("keydown", this.closeMenu), this.resize = new ResizeObserver(() => this._fit = `${Math.round(this.getBoundingClientRect().width)}|${this._fit.split("|")[1] ?? ""}`), this.resize.observe(this), document.fonts?.ready.then(() => this._fit = `${this._fit.split("|")[0] ?? ""}|${document.fonts.size}`), this.logTimer = window.setInterval(() => {
      this.loadLog();
    }, 5 * 6e4);
  }
  updated(t) {
    jt(this.renderRoot, this._fit), t.has("_detail") && this._detail && this.renderRoot.querySelector("dd-sheet")?.updateComplete?.then(() => jt(this.renderRoot, this._fit));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.appearance.disconnect(), window.clearInterval(this.timer), window.clearInterval(this.logTimer), this.pending.clear(), window.clearTimeout(this.hintTimer), window.removeEventListener("pointerdown", this.closeMenu), window.removeEventListener("keydown", this.closeMenu), this.resize?.disconnect(), this.gesture.dispose();
  }
  willUpdate(t) {
    t.has("hass") && (this.appearance.apply(this.hass), this._now = Date.now(), t.get("hass") || this.loadLog(), this.pending.check(this.hass));
  }
  get i18n() {
    return Ze(rs(this._config?.language ?? "auto", this.hass), this.hass);
  }
  name(t) {
    return ns(t, this.i18n.language) ?? "";
  }
  render() {
    const t = this._config;
    if (!t) return f;
    const e = this.i18n, s = t.houseMode !== void 0 && O(this.hass, t.houseMode) === t.summer ? [this.renderCooling(t, e), this.renderHeating(t, e)] : [this.renderHeating(t, e), this.renderCooling(t, e)];
    return u`<ha-card>
      ${this.renderQueue(t, e)} ${this.renderRunning(t, e)} ${this.renderCovers(t, e)}
      ${this.renderVentilation(t, e)} ${s} ${this.renderDevices(t, e)} ${this.renderHealth(t, e)} ${this.renderLogRow(t, e)}
      ${this._error ? u`<div class="error" role="alert">${this._error}</div>` : f}
    </ha-card>
    ${this.renderCoversDetail(t, e)} ${this.renderClimate(t, e)} ${this.renderLog(t, e)} ${this.renderHealthDetail(t, e)} ${this.renderRules(e)} ${this.renderDeviceDetail(t, e)}`;
  }
  /* ---------- Zdraví ---------- */
  /** A battery of the queue is low: its binary_sensor is on, or its sensor says Low or Critical. */
  batteryWeak(t) {
    return t.low.startsWith("binary_sensor.") ? O(this.hass, t.low) === "on" : je(zt(this.hass, t.low).word);
  }
  /** „45 %“ or the word of the device („slabá“); undefined without a reading. */
  batteryValue({ level: t, word: e }, n) {
    return t !== void 0 ? n.percent(Math.round(t)) : e !== void 0 ? n.t.batteryWord[e] : void 0;
  }
  /** The state of each part of Zdraví: what needs attention first, then one summary line per part. */
  healthState(t, e) {
    const n = e.t, s = t.health, o = ({ level: p, word: c }) => p ?? (c === "critical" ? -0.5 : c === "low" ? -0.25 : c === "normal" ? 1e3 : -1), a = s.batteries.map((p) => ({ item: p, ...zt(this.hass, p.entity) })).map((p) => ({ ...p, weak: p.level !== void 0 ? p.level < s.batteryLow : je(p.word) })).sort((p, c) => o(p) - o(c)), r = s.connections.map((p) => ({ item: p, state: O(this.hass, p.entity) })), l = s.system.map((p) => {
      const c = S(this.hass, p.entity), v = p.entity.startsWith("binary_sensor."), y = this.hass, w = !c || Q(c.state) ? n.unavailable : v ? c.state === "on" ? n.healthProblem : n.healthOk : y?.formatEntityState ? y.formatEntityState(c) : c.state, g = !v && p.entity.endsWith("_status") && c !== void 0 && !Q(c.state) && c.state !== "normal", x = p.max !== void 0 && c !== void 0 && Number.isFinite(Number(c.state)) && Number(c.state) > p.max;
      return { item: p, value: w, problem: v && c?.state === "on" || g || x };
    }), d = s.updates ? Object.entries(this.hass?.states ?? {}).filter(([p, c]) => p.startsWith("update.") && c.state === "on").map(([p, c]) => ({ id: p, name: typeof c.attributes.friendly_name == "string" ? c.attributes.friendly_name : p, version: String(c.attributes.latest_version ?? "") })).sort((p, c) => p.name.localeCompare(c.name)) : [], m = this.snoozed(t), h = [
      // A weak battery the queue „Potřebuje tebe“ already shows is not said twice (uživatel 14. 11. 2026: „Q224 A“).
      ...a.filter(({ item: p, weak: c }) => c && !t.batteries.some((v) => (v.level === p.entity || v.low === p.entity) && this.batteryWeak(v))).map((p) => ({ entity: p.item.entity, name: this.name(p.item.name), detail: n.battery(this.batteryValue(p, e)) })),
      ...r.filter(({ state: p }) => p !== "on").map(({ item: p }) => ({ entity: p.entity, name: this.name(p.name), detail: n.healthOffline })),
      ...l.filter(({ problem: p }) => p).map(({ item: p, value: c }) => ({ entity: p.entity, name: this.name(p.name), detail: c }))
    ].filter((p) => !m.has(`health:${p.entity}`));
    return { batteries: a, connections: r, system: l, updates: d, attention: h };
  }
  renderHealth(t, e) {
    const n = t.health;
    if (!n.batteries.length && !n.connections.length && !n.system.length && !n.updates) return f;
    const s = e.t, o = this.healthState(t, e), a = o.batteries.find(({ level: h, word: p }) => h !== void 0 || p !== void 0), r = o.connections.filter(({ state: h }) => h !== "on").length, l = o.system.filter(({ problem: h }) => h).length, d = (h) => o.attention.some((p) => h.some((c) => c.entity === p.entity)), m = (h, p, c, v = !1) => u`<button class="row link-row" type="button" aria-haspopup="dialog" data-health=${h} @click=${() => this._detail = `health:${h}`}>
      <span class="main">${p}<small class=${v ? "warn" : ""}>${c}</small></span>
      <span class="chevron-mark" aria-hidden="true">›</span>
    </button>`;
    return u`<h2><span>${s.health}</span></h2>
      <div class="group" data-part="health">
        ${o.attention.map(
      (h) => u`<div class="row" data-row="attention" data-entity=${h.entity}>
            <span class="mark warn" aria-hidden="true">!</span>
            <span class="main">${h.name}<small class="warn">${ft([s.healthAttention, h.detail])}</small></span>
            ${this.snoozeButton(t, `health:${h.entity}`, e, h.name)}
          </div>`
    )}
        ${n.batteries.length ? a ? m("batteries", s.healthBatteries, s.healthLowest(`${this.name(a.item.name)} ${this.batteryValue(a, e)}`), a.weak) : m("batteries", s.healthBatteries, s.unavailable, !0) : f}
        ${n.connections.length ? m("connections", s.healthConnections, r ? s.healthOfflineCount(r) : s.healthAllOnline, d(n.connections)) : f}
        ${n.system.length ? m("system", s.healthSystem, l ? s.healthProblem : s.healthOk, d(n.system)) : f}
        ${n.updates ? m("updates", s.healthUpdates, o.updates.length ? s.healthUpdatesCount(o.updates.length) : s.healthUpToDate) : f}
      </div>`;
  }
  renderHealthDetail(t, e) {
    const n = e.t, s = this._detail?.startsWith("health:") ? this._detail.slice(7) : void 0, o = { batteries: n.healthBatteries, connections: n.healthConnections, system: n.healthSystem, updates: n.healthUpdates }, a = s ? this.healthState(t, e) : void 0, r = (d, m, h, p) => u`<div class="health-row ${p ? "tap" : ""}" @click=${p ? () => this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: !0, composed: !0, detail: { entityId: p } })) : void 0}>
        <span class="main">${d}</span><span class="value ${h ? "warn" : ""}">${m}</span>
      </div>`, l = () => !a || !s ? f : s === "batteries" ? a.batteries.map((d) => {
      const m = this.batteryValue(d, e);
      return r(this.name(d.item.name), m ? m.charAt(0).toLocaleUpperCase(e.language) + m.slice(1) : n.unavailable, d.weak);
    }) : s === "connections" ? a.connections.map(({ item: d, state: m }) => r(this.name(d.name), m === "on" ? n.healthOnline : n.healthOffline, m !== "on")) : s === "system" ? a.system.map(({ item: d, value: m, problem: h }) => r(this.name(d.name), m, h)) : a.updates.length ? a.updates.map((d) => r(d.name, d.version, !1, d.id)) : u`<p class="log-empty">${n.healthUpToDate}</p>`;
    return u`<dd-sheet .open=${s !== void 0} .heading=${s ? o[s] : ""} .closeLabel=${n.close} @hdk-close=${() => this._detail = void 0}>
      ${s ? u`<div class="detail" data-part="health-detail">${l()}</div>` : f}
    </dd-sheet>`;
  }
  /* ---------- Co se stalo ---------- */
  /** The entities the card shows or switches: what happened to them today is the journal (uživatel 13. 11. 2026: „Q212 a“). */
  logEntities(t) {
    return [
      ...t.covers.entities,
      ...t.ventilation.mode ? [t.ventilation.mode] : [],
      ...t.ventilation.fans.map((e) => e.entity),
      ...t.heating.rooms.map((e) => e.entity),
      ...t.cooling.rooms.map((e) => e.entity),
      ...t.running.map((e) => e.entity),
      ...t.laundry.map((e) => e.entity),
      ...t.leaks.map((e) => e.entity),
      ...t.devices.flatMap((e) => e.entities.map((n) => n.entity))
    ];
  }
  async loadLog() {
    const t = this._config, e = this.hass;
    if (!t || !e?.callWS) return;
    const n = this.logEntities(t);
    if (!n.length) return;
    const s = /* @__PURE__ */ new Date();
    s.setHours(0, 0, 0, 0);
    try {
      const o = await e.callWS({ type: "logbook/get_events", start_time: s.toISOString(), entity_ids: n });
      await this.loadCoverHistory(t, s), this._log = Array.isArray(o) ? o : [];
    } catch {
    }
  }
  async loadCoverHistory(t, e) {
    if (!(!t.covers.entities.length || !this.hass))
      try {
        const n = await as(this.hass, t.covers.entities, e.getTime(), Date.now(), { attributes: !0 }), s = {};
        for (const [o, a] of Object.entries(n))
          s[o] = a.flatMap((r) => {
            const l = Number(r.attributes?.current_position), d = Number(r.attributes?.current_tilt_position);
            return !Number.isFinite(l) || !Number.isFinite(d) ? [] : [{ time: r.time, position: l, tilt: d }];
          });
        this.coverHistory = s;
      } catch {
      }
  }
  /** The preset a blind was in at `time` (from the recorder), or undefined. */
  presetAt(t, e, n) {
    const s = this.coverHistory[e] ?? [];
    let o;
    for (const a of s) a.time <= n + 6e4 && (o = a);
    if (o)
      return t.covers.presets.find((a) => Math.abs(o.position - a.position) <= t.covers.tolerance && Math.abs(o.tilt - a.tilt) <= t.covers.tolerance);
  }
  /** Which entities are one kind: one action on several of them is one row. */
  logKind(t) {
    const e = /* @__PURE__ */ new Map();
    return t.covers.entities.forEach((n) => e.set(n, "covers")), t.ventilation.fans.forEach((n) => e.set(n.entity, "ventilation")), t.heating.rooms.forEach((n) => e.set(n.entity, "heating")), t.cooling.rooms.forEach((n) => e.set(n.entity, "cooling")), t.devices.forEach((n, s) => n.entities.forEach((o) => e.set(o.entity, `devices-${s}`))), (n) => e.get(n) ?? "";
  }
  /** Pračka, sušička, myčka in words („Sušička · Doběhla“), not their helpers („Sušička běží · Vypnuto“). */
  logTitle(t, e, n, s) {
    const o = s.t, a = t.running.find((d) => d.entity === e.entity_id);
    if (a) return `${this.name(a.name)} · ${n === "on" ? o.logRuns : o.logFinished}`;
    const r = t.laundry.find((d) => d.entity === e.entity_id);
    if (r) return `${this.name(r.name)} · ${n === "on" ? o.logLaundryWaits : o.logLaundryOut}`;
    const l = t.leaks.find((d) => d.entity === e.entity_id);
    return l ? `${this.name(l.name)} · ${n === "on" ? o.logLeak : o.logLeakOver}` : `${this.logName(e)} · ${this.logState(e, n)}`;
  }
  /**
   * The reason of a blind when the logbook has none: the helper of the last action of each blind says who sent it
   * (the same source as the detail of the blinds), when its time is just before the entry.
   */
  coverReason(t, e, n) {
    if (e.reason || e.kind !== "covers") return e.reason === "app" ? n.t.who.aplikace : e.reason;
    const s = S(this.hass, t.covers.lastAction)?.attributes.polozky, o = s && typeof s == "object" ? s[e.entry.entity_id] : void 0, a = typeof o?.cas == "string" ? Date.parse(o.cas) : NaN;
    return !o || typeof o.kdo != "string" || !(a <= e.time && e.time - a <= 3 * 6e4) ? "" : n.t.who[o.kdo] ?? o.kdo;
  }
  /** „Sušička - konec cyklu“ under „Sušička · Doběhla“ says the name twice: the reason without it („Konec cyklu“). */
  withoutName(t, e, n) {
    const s = e.entry.entity_id, o = [...n.running, ...n.laundry, ...n.leaks].find((l) => l.entity === s), a = o ? this.name(o.name) : this.logName(e.entry);
    if (!t.toLocaleLowerCase().startsWith(a.toLocaleLowerCase())) return t;
    const r = t.slice(a.length).replace(/^[\s\-–—·:]+/, "");
    return r ? r.charAt(0).toLocaleUpperCase() + r.slice(1) : t;
  }
  /** Where an entity is in the configuration (its section and its place in it), for the order of lists. */
  configIndex(t, e) {
    const n = [
      t.covers.entities,
      [t.ventilation.mode ?? "", ...t.ventilation.fans.map((s) => s.entity)],
      t.heating.rooms.map((s) => s.entity),
      t.cooling.rooms.map((s) => s.entity),
      ...t.devices.map((s) => s.entities.map((o) => o.entity))
    ];
    for (const s of n) {
      const o = s.indexOf(e);
      if (o >= 0) return o;
    }
    return 999;
  }
  /** The name the card uses for an entity (Větrací režim, the room of a blind or a fan), else Home Assistant's. */
  shortName(t, e) {
    const n = e.entity_id;
    if (n === t.ventilation.mode) return this.i18n.t.ventilationMode;
    if (t.covers.names[n] !== void 0) return this.name(t.covers.names[n]);
    const s = [...t.ventilation.fans, ...t.heating.rooms, ...t.cooling.rooms, ...t.running, ...t.laundry, ...t.leaks, ...t.devices.flatMap((o) => o.entities)].find(
      (o) => o.entity === n
    );
    return s ? this.name(s.name) : void 0;
  }
  logName(t) {
    if (this._config && t.entity_id === this._config.ventilation.mode) return this.i18n.t.ventilationMode;
    const e = S(this.hass, t.entity_id);
    return t.name || (typeof e?.attributes.friendly_name == "string" ? e.attributes.friendly_name : t.entity_id);
  }
  logState(t, e) {
    const n = e.startsWith("preset:") ? this._config?.covers.presets[Number(e.slice(7))] : void 0;
    if (n) return this.name(n.name);
    const s = this.hass, o = S(this.hass, t.entity_id);
    return o && s?.formatEntityState ? s.formatEntityState(o, e) : e;
  }
  /** A blind in the journal says its preset („Žaluzie · Tma“, uživatel 13. 11. 2026: „Q220 zatím A“), else its state. */
  logRows(t) {
    const e = (this._log ?? []).map((n) => {
      if (!t.covers.entities.includes(n.entity_id) || ["opening", "closing"].includes(String(n.state))) return n;
      const s = this.presetAt(t, n.entity_id, Dt(n));
      return s ? { ...n, state: `preset:${t.covers.presets.indexOf(s)}` } : n;
    });
    return Ps(e, this.logKind(t));
  }
  renderLogRow(t, e) {
    if (!this.logEntities(t).length) return f;
    const n = e.t, s = this.logRows(t).filter((l) => l.time > this._seen).length, o = /* @__PURE__ */ new Date();
    o.setHours(0, 0, 0, 0);
    const a = this._seen < o.getTime(), r = this._log === void 0 ? "" : s ? a ? n.logToday(s) : n.logNew(s, e.time(this._seen)) : n.logNothingNew;
    return u`<div class="group" data-part="log">
      <button class="row link-row" type="button" aria-haspopup="dialog" @click=${() => this.openLog()}>
        <span class="main">${n.log}${r ? u`<small>${r}</small>` : f}</span>
        <span class="chevron-mark" aria-hidden="true">›</span>
      </button>
      ${this.isAdmin ? u`<button class="row link-row" type="button" aria-haspopup="dialog" data-row="rules" @click=${() => this.openRules()}>
            <span class="main">${n.rules}</span>
            <span class="chevron-mark" aria-hidden="true">›</span>
          </button>` : f}
    </div>`;
  }
  /* ---------- Kniha pravidel ---------- */
  /** Only an administrator sees the rules (uživatel 13. 11. 2026: „Q213a“: z popisů automatizací, jen pro správce). */
  get isAdmin() {
    return this.hass?.user?.is_admin === !0;
  }
  async openRules() {
    this._detail = "rules";
    const t = this.hass;
    if (!t?.callWS) return;
    const e = Object.entries(t.states).filter(([s]) => s.startsWith("automation."));
    this._rules = void 0;
    let n = 0;
    try {
      const s = await Promise.all(
        e.map(async ([o, a]) => {
          const r = await t.callWS({ type: "automation/config", entity_id: o }).catch(() => {
            n += 1;
          }), l = r?.config?.alias ?? (typeof a.attributes.friendly_name == "string" ? a.attributes.friendly_name : o);
          return { id: o, name: l, description: (r?.config?.description ?? "").trim(), on: a.state === "on" };
        })
      );
      this._rules = e.length && n === e.length ? "failed" : s.sort((o, a) => o.name.localeCompare(a.name, this.i18n.language));
    } catch {
      this._rules = "failed";
    }
  }
  renderRules(t) {
    if (!this.isAdmin) return f;
    const e = t.t, n = this._detail === "rules", s = this._rules;
    return u`<dd-sheet .open=${n} .heading=${e.rules} .sub=${Array.isArray(s) ? e.rulesCount(s.length) : ""} .closeLabel=${e.close} @hdk-close=${() => this._detail = void 0}>
      ${n ? u`<div class="detail" data-part="rules-detail">
            ${s === "failed" ? u`<p class="log-empty">${e.rulesFailed}</p>` : s === void 0 ? u`<p class="log-empty">${e.rulesLoading}</p>` : s.map(
      (o) => u`<button type="button" class="rule" @click=${() => this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: !0, composed: !0, detail: { entityId: o.id } }))}>
                      <span class="main">${o.name}${o.on ? f : u` <span class="rule-off">· ${e.off}</span>`}${o.description ? u`<small>${o.description}</small>` : f}</span>
                      <span class="chevron-mark" aria-hidden="true">›</span>
                    </button>`
    )}
          </div>` : f}
    </dd-sheet>`;
  }
  openLog() {
    this._detail = "log", this.loadLog();
  }
  closeLog() {
    this._detail = void 0, this._seen = Date.now(), Us(this._seen);
  }
  renderLog(t, e) {
    if (!this.logEntities(t).length) return f;
    const n = e.t, s = this._detail === "log", o = this.logRows(t), a = o.filter((m) => m.time > this._seen), r = o.filter((m) => m.time <= this._seen), l = {
      covers: n.covers,
      ventilation: n.ventilation,
      heating: n.heating,
      cooling: n.cooling,
      ...Object.fromEntries(t.devices.map((m, h) => [`devices-${h}`, this.name(m.name)]))
    }, d = (m) => m.map((h) => {
      const p = h.head, c = this.withoutName(this.coverReason(t, p, e), p, t), v = (x) => {
        const A = [...x].sort((_, z) => this.configIndex(t, _.entry.entity_id) - this.configIndex(t, z.entry.entity_id)), M = A.map((_) => this.shortName(t, _.entry));
        return (M.every((_) => _ !== void 0) ? M : Fs(A.map((_) => this.logName(_.entry)))).join(", ");
      }, y = p.kind ? h.groups.find((x) => x.kind === p.kind && x.state === p.state) : void 0, w = y ? `${l[p.kind] ?? ""} · ${this.logState(p.entry, p.state)}` : this.logTitle(t, p.entry, p.state, e), g = h.groups.map((x) => {
        if (x === y) return v([p, ...x.items]);
        const A = this.logState(x.items[0].entry, x.state);
        return x.kind ? `${l[x.kind] ?? ""} · ${A}: ${v(x.items)}` : `${this.logName(x.items[0].entry)} · ${A}`;
      });
      return u`<div class="log-row"><span class="log-time">${e.time(h.time)}</span><span class="main"
            >${w}${c ? u`<small>${c}</small>` : f}${g.map((x) => u`<span class="log-members">${x}</span>`)}</span
          ></div>`;
    });
    return u`<dd-sheet .open=${s} .heading=${n.log} .closeLabel=${n.close} @hdk-close=${() => this.closeLog()}>
      ${s ? u`<div class="detail" data-part="log-detail">
            ${this._log === void 0 ? u`<p class="log-empty">${n.logFailed}</p>` : o.length ? u`${a.length ? u`<h3>${n.logSince}</h3>${d(a)}` : f}${r.length ? u`<h3>${n.logEarlier}</h3>${d(r)}` : f}` : u`<p class="log-empty">${n.logEmpty}</p>`}
          </div>` : f}
    </dd-sheet>`;
  }
  /* ---------- Potřebuje tebe ---------- */
  failed(t) {
    const e = S(this.hass, t.failedActions)?.attributes.polozky;
    return Array.isArray(e) ? e.filter((n) => typeof n == "object" && n !== null && typeof n.entita == "string") : [];
  }
  renderQueue(t, e) {
    if (!t.failedActions && !t.batteries.length && !t.filters.length && !t.laundry.length && !t.maintenance.length && !t.leaks.length) return f;
    const n = e.t, s = this.failed(t), o = this.snoozed(t), a = t.batteries.filter((c) => this.batteryWeak(c) && !o.has(`battery:${c.low}`)), r = this.dirtyFilters(t).filter(({ filter: c }) => !o.has(`filter:${c.hours}`)), l = t.laundry.filter((c) => O(this.hass, c.entity) === "on"), d = t.maintenance.flatMap((c) => {
      const v = At(this.hass, c.counter);
      return v !== void 0 && v >= c.every && !o.has(`maintenance:${c.counter}`) ? [{ item: c, cycles: v }] : [];
    }), m = t.leaks.filter((c) => O(this.hass, c.entity) === "on"), h = m.length + s.length + a.length + r.length + l.length + d.length, p = [
      ...m.map((c) => {
        const v = this.starts.of(this.hass, c.entity), y = v !== void 0 && new Date(v).toDateString() === new Date(this._now).toDateString(), w = v === void 0 ? "" : y ? e.time(v) : `${e.day(v)} ${e.time(v)}`;
        return u`<div class="row" data-row="leak" role="alert">
          <span class="mark alert" aria-hidden="true">${Ys}</span>
          <span class="main">${this.name(c.name)}<small class="alert">${bt(n.leak(w))}</small></span>
        </div>`;
      }),
      ...s.map((c) => {
        const v = t.covers.names[c.entita], y = S(this.hass, c.entita)?.attributes.friendly_name, w = typeof y == "string" ? y : v !== void 0 ? this.name(v) : void 0, g = c.cas ? Date.parse(c.cas) : NaN, x = this.failedGoal(t, c), A = x ? n.notArrivedTo(this.name(x.name)) : c.duvod || c.akce, M = ft([A ? A.charAt(0).toLocaleUpperCase(e.language) + A.slice(1) : void 0, Number.isFinite(g) ? e.time(g) : void 0].filter(Boolean)), _ = this.retryOf(t, c), z = typeof w == "string" ? w : c.entita, $ = t.clearFailed ? this.iconButton(Ot, n.done, z, () => this.call("script", t.clearFailed.split(".")[1], { entita: c.entita })) : f;
        return u`<div class="row" data-row="failed">
          <span class="mark warn" aria-hidden="true">!</span>
          <span class="main">${z}<small>${M}</small></span>
          ${_ ? u`<span class="actions">
                <button class="button icon ${this.pending.has(`retry:${c.entita}`) ? "pending" : ""}" type="button" title=${n.retry} aria-label=${`${n.retry}: ${z}`} aria-busy=${this.pending.has(`retry:${c.entita}`) ? "true" : f} @click=${_}>${Is}</button>
                ${$}
              </span>` : $}
        </div>`;
      }),
      ...a.map((c) => {
        const v = zt(this.hass, c.level), y = this.batteryValue(v.level !== void 0 ? v : zt(this.hass, c.low), e), w = O(this.hass, c.type), g = ft([n.battery(y), w].filter(Boolean));
        return u`<div class="row" data-row="battery">
          <span class="mark">${Bs}</span>
          <span class="main">${this.name(c.name)}<small>${g}</small></span>
          ${this.snoozeButton(t, `battery:${c.low}`, e, this.name(c.name))}
        </div>`;
      }),
      ...r.map(({ filter: c, hours: v, threshold: y }) => {
        const w = (g) => `${e.whole(Math.floor(g))} h`;
        return u`<div class="row" data-row="filter">
          <span class="mark">${Ws}</span>
          <span class="main">${this.name(c.name)}<small>${bt(n.filter(w(v), w(y)))}</small></span>
          <span class="actions">
            ${this.snoozeButton(t, `filter:${c.hours}`, e, this.name(c.name))}
            ${this.iconButton(Ot, n.done, this.name(c.name), () => this.call("input_number", "set_value", { entity_id: c.hours, value: 0 }))}
          </span>
        </div>`;
      }),
      ...d.map(({ item: c, cycles: v }) => u`<div class="row" data-row="maintenance">
        <span class="mark">${Ks}</span>
        <span class="main">${this.name(c.name)}<small>${ft([this.name(c.task), n.cycles(v, c.every)])}</small></span>
        <span class="actions">
          ${this.snoozeButton(t, `maintenance:${c.counter}`, e, this.name(c.name))}
          ${this.iconButton(Ot, n.done, this.name(c.name), () => this.call("counter", "reset", { entity_id: c.counter }))}
        </span>
      </div>`),
      ...l.map((c) => {
        const v = this.starts.of(this.hass, c.entity), y = v !== void 0 && new Date(v).toDateString() === new Date(this._now).toDateString(), w = v === void 0 ? "" : y ? e.time(v) : e.day(v);
        return u`<div class="row" data-row="laundry">
          <span class="mark">${Vs}</span>
          <span class="main">${this.name(c.name)}<small>${bt(n.laundry(w))}</small></span>
          ${this.iconButton(Ot, n.done, this.name(c.name), () => this.call("input_boolean", "turn_off", { entity_id: c.entity }))}
        </div>`;
      })
    ];
    return u`<h2><span>${h ? `${n.needsYou} · ${h}` : n.needsYou}</span></h2>
      <div class="group" data-part="queue">
        ${p.length ? p : u`<div class="row"><span class="main">${n.nothingWaits}</span></div>`}
      </div>`;
  }
  /** Air conditioners that ran at least their threshold since the filter was cleaned; a missing value is no task. */
  dirtyFilters(t) {
    return t.filters.flatMap((e) => {
      const n = At(this.hass, e.hours), s = At(this.hass, e.threshold);
      return n !== void 0 && s !== void 0 && s > 0 && n >= s ? [{ filter: e, hours: n, threshold: s }] : [];
    });
  }
  /* ---------- Odložit ---------- */
  day(t) {
    return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
  }
  /** The keys of the items postponed to a later day than today. */
  snoozed(t) {
    const e = S(this.hass, t.snoozed)?.attributes.polozky, n = this.day(new Date(this._now)), s = /* @__PURE__ */ new Set();
    if (Array.isArray(e))
      for (const o of e)
        typeof o?.klic == "string" && typeof o.do == "string" && o.do > n && s.add(o.klic);
    return s;
  }
  /** "Odložit" with its menu (a day, to the weekend, a week, a month; without a time, it is no alarm). The menu only covers what is under it. */
  /**
   * A 44 px round button with an icon (uživatel 14. 11. 2026: „Hotovo i odložit udělej taky jako ikony. Vymysli jasne a
   * profi ikony“): its word is the tooltip and, with the name of the item, what a screen reader says.
   */
  iconButton(t, e, n, s, o = "") {
    return u`<button class="button icon ${o}" type="button" title=${e} aria-label=${`${e}: ${n}`} @click=${s}>${t}</button>`;
  }
  snoozeButton(t, e, n, s) {
    if (!t.snoozed || !t.snoozeScript) return f;
    const o = n.t, a = new Date(this._now), r = (c) => new Date(a.getFullYear(), a.getMonth(), a.getDate() + c), l = (6 - a.getDay() + 7) % 7 || 7, d = new Date(a.getFullYear(), a.getMonth() + 1, a.getDate()), m = [[o.snoozeFor.day, r(1)], [o.snoozeFor.weekend, r(l)], [o.snoozeFor.week, r(7)], [o.snoozeFor.month, d]], h = this._menu === e, p = (c) => {
      this._menu = void 0, this.call("script", t.snoozeScript.split(".")[1], { klic: e, do: this.day(c) });
    };
    return u`<span class="snooze">
      <button class="button icon" type="button" title=${o.snooze} aria-label=${`${o.snooze}: ${s}`} aria-haspopup="menu" aria-expanded=${h ? "true" : "false"} @click=${() => this._menu = h ? void 0 : e}>${Hs}</button>
      ${h ? u`<div class="menu" role="menu">
            ${m.map(([c, v]) => u`<button type="button" role="menuitem" @click=${() => p(v)}><span>${c}</span><span class="until">${n.day(v.getTime())}</span></button>`)}
          </div>` : f}
    </span>`;
  }
  /** The preset a blind did not arrive at (its target matches one), when it moved but stopped elsewhere. */
  failedGoal(t, e) {
    const n = e.cil;
    if (!(!e.entita.startsWith("cover.") || !/^(nedojela|nepohnula)/i.test(e.duvod ?? "")))
      return t.covers.presets.find((s) => Math.abs(Number(n?.pos) - s.position) <= t.covers.tolerance && Math.abs(Number(n?.tilt) - s.tilt) <= t.covers.tolerance);
  }
  /** A failed command of a blind can be sent again when the sensor kept its target. */
  retryOf(t, e) {
    const n = e.cil;
    if (!e.entita.startsWith("cover.") || !n || n.pos === void 0 || n.tilt === void 0) return;
    const s = Number(n.pos), o = Number(n.tilt);
    if (!Number.isFinite(s) || !Number.isFinite(o)) return;
    const a = { name: "", position: s, tilt: o };
    return () => this.send(
      `retry:${e.entita}`,
      { entities: [e.entita], done: () => this.coverDone(t, e.entita, a) },
      "script",
      t.covers.script.split(".")[1],
      { entity: e.entita, pos: s, tilt: o }
    );
  }
  /* ---------- Teď běží ---------- */
  duration(t) {
    const e = this.starts.of(this.hass, t);
    return e === void 0 ? "" : Le((this._now - e) / 6e4);
  }
  renderRunning(t, e) {
    if (!t.running.length) return f;
    const n = new Set(t.devices.flatMap((a) => a.entities.map((r) => r.entity))), s = t.running.filter((a) => !n.has(a.entity) && ["on", "cleaning", "returning"].includes(O(this.hass, a.entity) ?? "")), o = s.map((a) => `${this.name(a.name)} ${this.duration(a.entity)}`.trim());
    return u`<h2><span>${e.t.running}</span></h2>
      <div class="group" data-part="running"><div class="row now ${s.length ? "" : "none"}"><span class="main" style="font-size:inherit;line-height:inherit">${o.length ? ft(o) : e.t.nothingRuns}</span></div></div>`;
  }
  /* ---------- Žaluzie ---------- */
  /** Whether one blind is in the preset: undefined when it does not report its position. */
  coverIn(t, e, n) {
    const s = S(this.hass, e);
    if (!s || Q(s.state)) return;
    const o = Number(s.attributes.current_position), a = Number(s.attributes.current_tilt_position);
    if (!(!Number.isFinite(o) || !Number.isFinite(a)))
      return Math.abs(o - n.position) <= t.covers.tolerance && Math.abs(a - n.tilt) <= t.covers.tolerance;
  }
  /** How many blinds are in the preset, and how many report their position at all. */
  inPreset(t, e) {
    let n = 0, s = 0;
    for (const o of t.covers.entities) {
      const a = this.coverIn(t, o, e);
      a !== void 0 && (s += 1, a && (n += 1));
    }
    return { count: n, known: s };
  }
  renderCovers(t, e) {
    if (!t.covers.entities.length) return f;
    const n = t.covers.presets.length - 1;
    return u`<h2>
        <span>${e.t.covers}</span>
        <button class="chevron" type="button" data-open="covers" aria-haspopup="dialog" aria-label=${e.t.coversDetail} @click=${() => this._detail = "covers"}>
          <span aria-hidden="true">›</span>
        </button>
      </h2>
      <div class="tiles" data-part="covers">
        ${t.covers.presets.map((s, o) => {
      const { count: a, known: r } = this.inPreset(t, s), l = r === t.covers.entities.length && a === r, d = l ? "on" : a > 0 ? "mixed" : "idle";
      return u`<dd-tile
            kind="action"
            centered
            guarded
            .name=${this.name(s.name)}
            .state=${d}
            .count=${a > 0 && !l ? a : void 0}
            .hint=${e.t.hint}
            .hintAlign=${o === 0 ? "start" : o === n ? "end" : "center"}
            .holdMs=${t.guard.holdMs}
            .doubleTapMs=${t.guard.doubleTapMs}
            .hintSeconds=${t.guard.hintSeconds}
            .pending=${this.pending.has(`covers:${o}`)}
            @hdk-press=${() => this.setCovers(t, s, `covers:${o}`)}
          ></dd-tile>`;
    })}
      </div>`;
  }
  /** When something happened: the time today, else the day. */
  when(t, e) {
    return new Date(t).toDateString() === new Date(this._now).toDateString() ? e.time(t) : e.day(t);
  }
  /** The last action of one blind: a failed command first (warning), else who moved it and when. */
  coverAction(t, e, n) {
    const s = n.t, o = this.failed(t).find((d) => d.entita === e);
    if (o) {
      const d = o.cas ? Date.parse(o.cas) : NaN, m = this.failedGoal(t, o);
      return m ? { text: [s.notArrivedTo(this.name(m.name)), Number.isFinite(d) ? this.when(d, n) : ""].filter(Boolean).join(" "), warn: !0 } : { text: [Number.isFinite(d) ? s.notArrived(this.when(d, n)) : s.notArrived("").trim(), o.duvod].filter(Boolean).join(" · "), warn: !0 };
    }
    const a = S(this.hass, t.covers.lastAction)?.attributes.polozky, r = a && typeof a == "object" ? a[e] : void 0;
    if (!r || typeof r.kdo != "string") return;
    const l = typeof r.cas == "string" ? Date.parse(r.cas) : NaN;
    return { text: [s.who[r.kdo] ?? r.kdo, Number.isFinite(l) ? this.when(l, n) : ""].filter(Boolean).join(" "), warn: !1 };
  }
  /** Detail of the blinds: every room with its last action and the three presets just for it (one tap: the sheet was opened on purpose). */
  renderCoversDetail(t, e) {
    if (!t.covers.entities.length) return f;
    const n = e.t, s = this._detail === "covers";
    return u`<dd-sheet .open=${s} .heading=${n.covers} .closeLabel=${n.close} @hdk-close=${() => this._detail = void 0}>
      ${s ? u`<div class="detail" data-part="covers-detail">
            ${t.covers.entities.map((o) => {
      const a = S(this.hass, o), r = t.covers.names[o], l = a?.attributes.friendly_name, d = r !== void 0 ? this.name(r) : typeof l == "string" ? l : o, m = this.coverAction(t, o, e);
      return u`<div class="cover-row" data-cover=${o}>
                <span class="main">${d}${m ? u`<small class=${m.warn ? "warn" : ""}>${bt(m.text)}</small>` : f}</span>
                <span class="presets">
                  ${t.covers.presets.map(
        (h, p) => u`<dd-tile
                      kind="action"
                      centered
                      .name=${this.name(h.name)}
                      .label=${`${d}: ${this.name(h.name)}`}
                      .state=${this.coverIn(t, o, h) ? "on" : "idle"}
                      .pending=${this.pending.has(`cover:${o}:${p}`)}
                      @hdk-press=${() => this.send(`cover:${o}:${p}`, { entities: [o], done: () => this.coverDone(t, o, h) }, "script", t.covers.script.split(".")[1], {
          entity: o,
          pos: h.position,
          tilt: h.tilt
        })}
                    ></dd-tile>`
      )}
                </span>
              </div>`;
    })}
          </div>` : f}
    </dd-sheet>`;
  }
  setCovers(t, e, n) {
    const s = t.covers.script.split(".")[1];
    if (!this.pending.has(n)) {
      this.pending.start(n, this.hass, { entities: t.covers.entities, done: () => t.covers.entities.every((o) => this.coverDone(t, o, e)) });
      for (const o of t.covers.entities)
        this.call("script", s, { entity: o, pos: e.position, tilt: e.tilt }, n);
    }
  }
  /* ---------- Větrání ---------- */
  align(t) {
    return t % 3 === 0 ? "start" : t % 3 === 2 ? "end" : "center";
  }
  renderVentilation(t, e) {
    const n = e.t, s = [...t.ventilation.mode ? [{ name: n.ventilationMode, entity: t.ventilation.mode }] : [], ...t.ventilation.fans];
    return s.length ? u`<h2><span>${n.ventilation}</span></h2>
      <div class="tiles" data-part="ventilation">
        ${s.map((o, a) => {
      const r = S(this.hass, o.entity), l = !r || Q(r.state), d = r?.state === "on";
      return u`<dd-tile
            kind="toggle"
            guarded
            data-entity=${o.entity}
            .name=${this.name(o.name)}
            .text=${l ? n.unavailable : d ? n.runs(this.duration(o.entity)).trim() : n.off}
            .state=${d ? "on" : "off"}
            .disabled=${l}
            .hint=${n.hint}
            .hintAlign=${this.align(a)}
            .holdMs=${t.guard.holdMs}
            .doubleTapMs=${t.guard.doubleTapMs}
            .hintSeconds=${t.guard.hintSeconds}
            .pending=${this.pending.has(`toggle:${o.entity}`)}
            @hdk-toggle=${(m) => {
        const h = m.detail.checked ? "on" : "off";
        this.send(`toggle:${o.entity}`, { entities: [o.entity], done: () => O(this.hass, o.entity) === h }, "homeassistant", m.detail.checked ? "turn_on" : "turn_off", {
          entity_id: o.entity
        });
      }}
          ></dd-tile>`;
    })}
      </div>` : f;
  }
  /* ---------- Další zařízení (Světla, Zásuvky, Vysavače …) ---------- */
  /**
   * One section per kind from the configuration („Q218 zatím A“). A switch, a fan and a light that only switches are a
   * guarded toggle like a fan of Větrání; a vacuum and a light with brightness or colour open their popup.
   */
  renderDevices(t, e) {
    const n = e.t;
    return t.devices.filter((s) => s.entities.length).map(
      (s, o) => u`<h2><span>${this.name(s.name)}</span></h2>
          <div class="tiles" data-part=${`devices-${o}`}>
            ${s.entities.map((a, r) => {
        const l = S(this.hass, a.entity), d = !l || Q(l.state);
        if (a.entity.startsWith("vacuum.") || this.lightOptions(a, l) !== void 0) {
          const h = a.entity.startsWith("vacuum."), p = h ? l?.state === "cleaning" : l?.state === "on", c = d ? n.unavailable : h ? this.vacuumText(a, l, e) : this.lightText(l, e);
          return u`<dd-tile
                  kind="open"
                  data-entity=${a.entity}
                  .name=${this.name(a.name)}
                  .text=${c}
                  .label=${`${this.name(a.name)}. ${c}`}
                  .state=${p ? "on" : d ? "off" : h ? "idle" : "off"}
                  @hdk-open=${() => this._detail = `device:${a.entity}`}
                ></dd-tile>`;
        }
        const m = l?.state === "on";
        return u`<dd-tile
                kind="toggle"
                guarded
                data-entity=${a.entity}
                .name=${this.name(a.name)}
                .text=${d ? n.unavailable : m ? n.on : n.off}
                .state=${m ? "on" : "off"}
                .disabled=${d}
                .hint=${n.hint}
                .hintAlign=${this.align(r)}
                .holdMs=${t.guard.holdMs}
                .doubleTapMs=${t.guard.doubleTapMs}
                .hintSeconds=${t.guard.hintSeconds}
                .pending=${this.pending.has(`toggle:${a.entity}`)}
                @hdk-toggle=${(h) => {
          const p = h.detail.checked ? "on" : "off";
          this.send(`toggle:${a.entity}`, { entities: [a.entity], done: () => O(this.hass, a.entity) === p }, "homeassistant", h.detail.checked ? "turn_on" : "turn_off", {
            entity_id: a.entity
          });
        }}
              ></dd-tile>`;
      })}
          </div>`
    );
  }
  /* ---------- Popupy zařízení: světlo a vysavač ---------- */
  /** What a light can do besides on and off (its colour modes); undefined when it only switches and has no startup brightness. */
  lightOptions(t, e) {
    if (!t.entity.startsWith("light.")) return;
    const n = e?.attributes.supported_color_modes, s = Array.isArray(n) ? n.map(String) : [], o = s.some((l) => ["hs", "rgb", "rgbw", "rgbww", "xy"].includes(l)), a = s.includes("color_temp"), r = o || a || s.includes("brightness") || s.includes("white");
    if (!(!r && !t.startupBrightness))
      return { brightness: r, hue: o, temperature: a };
  }
  /** Brightness of a light in % (Home Assistant keeps 0–255). */
  lightPercent(t) {
    const e = Number(t?.attributes.brightness);
    return t?.state === "on" && Number.isFinite(e) ? Math.max(1, Math.round(e / 255 * 100)) : void 0;
  }
  lightText(t, e) {
    const n = this.lightPercent(t);
    return t.state !== "on" ? e.t.off : n === void 0 ? e.t.on : `${e.t.on} · ${e.percent(n)}`;
  }
  /** The vacuum in words as Home Assistant says it, with the time it cleans; the battery when it is not full and not cleaning. */
  vacuumText(t, e, n) {
    const s = this.hass, o = s?.formatEntityState ? s.formatEntityState(e) : e.state;
    return e.state === "cleaning" ? [o, this.duration(t.entity)].filter(Boolean).join(" · ") : o;
  }
  findDevice(t, e) {
    for (const n of t.devices) for (const s of n.entities) if (s.entity === e) return s;
  }
  /** The popup of a light or a vacuum (one tap everywhere in it: the popup was opened on purpose, „Q188“). */
  renderDeviceDetail(t, e) {
    const n = this._detail?.startsWith("device:") ? this._detail.slice(7) : void 0, s = n ? this.findDevice(t, n) : void 0, o = s ? S(this.hass, s.entity) : void 0, a = !o || Q(o.state), r = s ? a ? e.t.unavailable : s.entity.startsWith("vacuum.") ? this.vacuumText(s, o, e) : this.lightText(o, e) : "";
    return u`<dd-sheet .open=${s !== void 0} .heading=${s ? this.name(s.name) : ""} .sub=${r} .closeLabel=${e.t.close} @hdk-close=${() => this._detail = void 0}>
      ${s ? u`<div class="detail device-detail" data-part="device-detail" data-entity=${s.entity}>
            ${s.entity.startsWith("vacuum.") ? this.renderVacuum(s, o, a, e) : this.renderLight(s, o, a, e)}
          </div>` : f}
    </dd-sheet>`;
  }
  /** One setting of a popup: its name and value above, the slider of the kit under it. */
  setting(t, e, n, s, o = !1) {
    return u`<div class="setting ${o ? "apart" : ""}">
      <div class="setting-head"><span>${t}</span><span class="setting-value">${e}</span></div>
      ${n}
      ${s ? u`<small>${s}</small>` : f}
    </div>`;
  }
  /**
   * The light (uživatel 21. 11. 2026: „u lampy bedside nastavovat barvu a jas. Při spuštění potřebuji nastavit konkrétní
   * jas“): on and off, brightness, colour (a rainbow bar), colour temperature (warm to cold) and the brightness after
   * switching on, which an automation of Home Assistant applies (`startup_brightness`, 0 = unchanged).
   */
  renderLight(t, e, n, s) {
    const o = s.t, a = this.lightOptions(t, e) ?? { brightness: !1, hue: !1, temperature: !1 }, r = e?.state === "on", l = this.lightPercent(e), d = e?.attributes.hs_color, m = Array.isArray(d) && Number.isFinite(Number(d[0])) ? Math.round(Number(d[0])) : void 0, h = e?.attributes.color_temp_kelvin, p = typeof h == "number" && h > 0 ? h : NaN, c = Number(e?.attributes.min_color_temp_kelvin) || 2700, v = Number(e?.attributes.max_color_temp_kelvin) || 6500, y = String(e?.attributes.color_mode ?? ""), w = ($) => `${s.whole($)} K`, g = ($) => this.call("light", "turn_on", { entity_id: t.entity, ...$ }), x = t.startupBrightness ? At(this.hass, t.startupBrightness) : void 0, A = ["hs", "rgb", "rgbw", "rgbww", "xy"], M = a.hue && (A.includes(y) || !a.temperature) ? "colour" : "white", _ = a.hue && a.temperature, z = `light-mode:${t.entity}`;
    return u`<div class="setting-row">
        <span>${o.device.light}</span>
        <dd-switch
          .checked=${r}
          .disabled=${n}
          .label=${`${this.name(t.name)}: ${o.device.light}`}
          .pending=${this.pending.has(`toggle:${t.entity}`)}
          @hdk-toggle=${($) => {
      const C = $.detail.checked ? "on" : "off", X = $.detail.checked && x !== void 0 && x > 0 ? { brightness_pct: Math.round(x) } : {};
      this.send(`toggle:${t.entity}`, { entities: [t.entity], done: () => O(this.hass, t.entity) === C }, "light", $.detail.checked ? "turn_on" : "turn_off", { entity_id: t.entity, ...X });
    }}
        ></dd-switch>
      </div>
      ${a.brightness ? this.setting(
      o.device.brightness,
      l === void 0 ? o.off : s.percent(l),
      u`<dd-slider
              min="5"
              max="100"
              step="5"
              .value=${l ?? 5}
              .disabled=${n}
              .label=${o.device.brightness}
              .valueText=${l === void 0 ? o.off : s.percent(l)}
              .minLabel=${s.percent(5)}
              .maxLabel=${s.percent(100)}
              @hdk-change=${($) => g({ brightness_pct: $.detail.value })}
            ></dd-slider>`
    ) : f}
      ${_ ? u`<dd-segmented
            .label=${o.device.lightMode}
            .value=${M}
            .disabled=${n}
            .pending=${this.pending.has(z)}
            .options=${[
      { value: "white", label: o.device.white },
      { value: "colour", label: o.device.coloured }
    ]}
            @hdk-select=${($) => {
      const C = $.detail.value === "colour", X = () => {
        const wt = String(S(this.hass, t.entity)?.attributes.color_mode ?? "");
        return C ? A.includes(wt) : wt === "color_temp";
      }, at = C ? { hs_color: [m ?? 30, 100] } : { color_temp_kelvin: Number.isFinite(p) ? p : c };
      this.send(z, { entities: [t.entity], done: X }, "light", "turn_on", { entity_id: t.entity, ...at });
    }}
          ></dd-segmented>` : f}
      ${a.hue && M === "colour" ? this.setting(
      o.device.colour,
      // The colour as a dot of that colour, not a number of degrees (a number would mean nothing here).
      m === void 0 || !r ? "" : u`<span class="swatch" style=${`background: hsl(${m} 100% 50%)`}></span>`,
      u`<dd-slider
              min="0"
              max="360"
              step="5"
              .value=${m ?? 0}
              .disabled=${n}
              .label=${o.device.colour}
              .valueText=${m === void 0 ? "" : `${m}°`}
              .track=${"linear-gradient(to right, hsl(0 100% 50%), hsl(60 100% 50%), hsl(120 100% 50%), hsl(180 100% 50%), hsl(240 100% 50%), hsl(300 100% 50%), hsl(360 100% 50%))"}
              @hdk-change=${($) => g({ hs_color: [$.detail.value, 100] })}
            ></dd-slider>`
    ) : f}
      ${a.temperature && M === "white" ? this.setting(
      o.device.temperature,
      Number.isFinite(p) && r ? w(p) : "",
      u`<dd-slider
              min=${c}
              max=${v}
              step="100"
              .value=${Number.isFinite(p) ? p : c}
              .disabled=${n}
              .label=${o.device.temperature}
              .valueText=${Number.isFinite(p) ? w(p) : ""}
              .minLabel=${""}
              .maxLabel=${""}
              .track=${"linear-gradient(to right, #ff9f3a, #ffd9a8, #ffffff, #cddcff)"}
              @hdk-change=${($) => g({ color_temp_kelvin: $.detail.value })}
            ></dd-slider>`
    ) : f}
      ${t.startupBrightness ? this.setting(
      o.device.startup,
      x === void 0 ? o.unavailable : x > 0 ? s.percent(Math.round(x)) : o.device.unchanged,
      u`<dd-slider
              min="0"
              max="100"
              step="5"
              .value=${x ?? 0}
              .disabled=${x === void 0}
              .label=${o.device.startup}
              .valueText=${x === void 0 ? o.unavailable : x > 0 ? s.percent(Math.round(x)) : o.device.unchanged}
              .minLabel=${o.device.unchanged}
              .maxLabel=${s.percent(100)}
              @hdk-change=${($) => this.call("input_number", "set_value", { entity_id: t.startupBrightness, value: $.detail.value })}
            ></dd-slider>`,
      o.device.startupNote,
      !0
    ) : f}`;
  }
  /**
   * The vacuum (uživatel 21. 11. 2026: „u vysavačů potřebuji kartu vysavačů s mapou, baterii atd.“): its map (`map`, a camera
   * or an image entity), the state, the battery, the last cleaning, suction and the actions start or pause and dock.
   */
  renderVacuum(t, e, n, s) {
    const o = s.t, a = e?.attributes ?? {}, r = e?.state === "cleaning", l = t.map ? S(this.hass, t.map) : void 0, d = l && !Q(l.state) && typeof l.attributes.entity_picture == "string" ? l.attributes.entity_picture : void 0, m = Number(a.battery_level), h = Number(a.clean_area), p = Number(a.clean_time), c = Array.isArray(a.fan_speed_list) ? a.fan_speed_list.map(String) : [], v = typeof a.fan_speed == "string" ? a.fan_speed : "", y = [];
    y.push([o.device.battery, Number.isFinite(m) ? s.percent(Math.round(m)) : "––"]), !r && Number.isFinite(h) && Number.isFinite(p) && (h > 0 || p > 0) && y.push([o.device.lastClean, `${s.whole(h)} m² · ${Le(Math.round(p))}`]);
    const w = `vacuum:${t.entity}`, g = `vacuum-home:${t.entity}`;
    return u`${t.map ? d ? u`<img class="vacuum-map" src=${d} alt=${o.device.map} />` : u`<p class="vacuum-map empty">${o.device.noMap}</p>` : f}
      <div class="vacuum-actions">
        <dd-tile
          kind="action"
          centered
          .name=${r ? o.device.pause : o.device.clean}
          .disabled=${n}
          .pending=${this.pending.has(w)}
          @hdk-press=${() => r ? this.send(w, { entities: [t.entity], done: () => O(this.hass, t.entity) !== "cleaning" }, "vacuum", "pause", { entity_id: t.entity }) : this.send(w, { entities: [t.entity], done: () => O(this.hass, t.entity) === "cleaning" }, "vacuum", "start", { entity_id: t.entity })}
        ></dd-tile>
        <dd-tile
          kind="action"
          centered
          .name=${o.device.dock}
          .disabled=${n || e?.state === "docked"}
          .pending=${this.pending.has(g)}
          @hdk-press=${() => this.send(g, { entities: [t.entity], done: () => ["returning", "docked"].includes(O(this.hass, t.entity) ?? "") }, "vacuum", "return_to_base", { entity_id: t.entity })}
        ></dd-tile>
      </div>
      ${c.length ? u`<div class="setting">
            <div class="setting-head"><span>${o.device.suction}</span></div>
            <dd-segmented
              wrap
              .label=${o.device.suction}
              .value=${v}
              .disabled=${n}
              .pending=${this.pending.has(`speed:${t.entity}`)}
              .options=${c.map((x) => ({ value: x, label: o.device.speeds[x] ?? x }))}
              @hdk-select=${(x) => this.send(`speed:${t.entity}`, { entities: [t.entity], done: () => S(this.hass, t.entity)?.attributes.fan_speed === x.detail.value }, "vacuum", "set_fan_speed", { entity_id: t.entity, fan_speed: x.detail.value })}
            ></dd-segmented>
          </div>` : f}
      ${y.length ? u`<div class="group">${y.map(([x, A]) => u`<div class="health-row"><span class="main">${x}</span><span class="value">${A}</span></div>`)}</div>` : f}`;
  }
  /* ---------- Topení a Klimatizace ---------- */
  target(t, e, n) {
    const s = Number(S(this.hass, t)?.attributes.temperature);
    return Number.isFinite(s) ? `${n ? e.half(s) : e.whole(s)}°` : "";
  }
  renderHeating(t, e) {
    if (!t.heating.rooms.length) return f;
    const n = e.t, s = (r) => ht("heating", S(this.hass, r.entity)), o = (r) => ["manual", "boost"].includes(s(r) ?? ""), a = t.heating.rooms.filter(o).length;
    return u`<h2>
        <span>${n.heating}</span>
        ${a && t.heating.resume ? this.link(
      "resume",
      u`<span class="count">${n.manualCount(a)} · </span>${n.resume}`,
      () => this.send(
        "resume",
        { entities: t.heating.rooms.map((r) => r.entity), done: () => !t.heating.rooms.some(o) },
        "button",
        "press",
        { entity_id: t.heating.resume }
      )
    ) : f}
      </h2>
      <div class="tiles" data-part="heating">
        ${t.heating.rooms.map((r) => {
      const l = s(r), d = l === void 0 ? n.unavailable : l === "off" ? n.off : [l === "plan" ? n.schedule : n.manual, this.target(r.entity, e, !0)].filter(Boolean).join(" · "), m = l === void 0 || l === "off" ? "off" : l === "plan" ? "idle" : "on";
      return this.openTile("heating", r, d, m, l === void 0);
    })}
      </div>`;
  }
  renderCooling(t, e) {
    if (!t.cooling.rooms.length) return f;
    const n = e.t, s = t.cooling.rooms.filter((o) => !["off", void 0].includes(O(this.hass, o.entity)));
    return u`<h2>
        <span>${n.cooling}</span>
        ${s.length ? this.link(
      "alloff",
      n.allOff,
      () => this.send(
        "alloff",
        { entities: s.map((o) => o.entity), done: () => s.every((o) => ["off", void 0].includes(O(this.hass, o.entity))) },
        "climate",
        "turn_off",
        { entity_id: s.map((o) => o.entity) }
      )
    ) : f}
      </h2>
      <div class="tiles" data-part="cooling">
        ${t.cooling.rooms.map((o) => {
      const a = O(this.hass, o.entity), r = String(S(this.hass, o.entity)?.attributes.preset_mode ?? ""), l = a === "cool" && r === "wind_free" ? "wind_free" : a === "heat_cool" ? "auto" : a ?? "", d = a === void 0 ? n.unavailable : a === "off" ? n.off : [n.mode[l] ?? n.on, a === "fan_only" ? "" : this.target(o.entity, e, !1)].filter(Boolean).join(" · ");
      return this.openTile("cooling", o, d, a === void 0 || a === "off" ? "off" : "on", a === void 0);
    })}
      </div>`;
  }
  /** A tile that opens the popup Topení / Klimatizace with its room selected: one tap, it changes nothing by itself. */
  openTile(t, e, n, s, o) {
    return u`<dd-tile
      kind="open"
      data-entity=${e.entity}
      .name=${this.name(e.name)}
      .text=${n}
      .state=${s}
      .disabled=${o}
      @hdk-open=${() => {
      this._climateSelected = [e.entity], this._detail = t;
    }}
    ></dd-tile>`;
  }
  /** The shared popup of the kit for one system (spec of the kit: in the card Dům only one system, no switch). */
  renderClimate(t, e) {
    const n = this._detail === "heating" || this._detail === "cooling" ? this._detail : void 0, s = (n ?? "heating") === "heating" ? t.heating.rooms : t.cooling.rooms;
    if (!t.heating.rooms.length && !t.cooling.rooms.length) return f;
    const o = async () => {
      await this.renderRoot.querySelector("dd-climate")?.flush(), this._detail = void 0;
    };
    return u`<dd-sheet .open=${n !== void 0} .heading=${n === "cooling" ? e.t.cooling : e.t.heating} .closeLabel=${e.t.close} @hdk-close=${o}>
      ${n ? u`<dd-climate
            .hass=${this.hass}
            .i18n=${e}
            .texts=${e.t.climate}
            .system=${n}
            .rooms=${s.map((a) => ({ name: this.name(a.name), entity: a.entity }))}
            .selected=${this._climateSelected}
            .delayMs=${t.sendDelaySeconds * 1e3}
            @hdk-select-rooms=${(a) => this._climateSelected = a.detail.selected}
            @hdk-error=${(a) => this._error = a.detail.message}
            @hdk-more-info=${async (a) => {
      await o(), this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: a.detail.entityId }, bubbles: !0, composed: !0 }));
    }}
          ></dd-climate>` : f}
    </dd-sheet>`;
  }
  /* ---------- Chráněný odkaz v nadpisu oddílu ---------- */
  link(t, e, n) {
    const s = (r) => {
      if (r.detail === 0) {
        this.gesture.cancel(), n();
        return;
      }
      const l = this.gesture.tap(t, r.timeStamp);
      l === "double" ? (this._hint = void 0, n()) : l === "single" && (this._hint = t, window.clearTimeout(this.hintTimer), this.hintTimer = window.setTimeout(() => this._hint = void 0, (this._config?.guard.hintSeconds ?? 3) * 1e3));
    }, o = (r) => {
      r.button > 0 || this.gesture.start(() => {
        this._hint = void 0, n();
      });
    }, a = () => this.gesture.release();
    return u`<button class="link ${this.pending.has(t) ? "pending" : ""}" type="button" data-link=${t} aria-busy=${this.pending.has(t) ? "true" : f} @click=${s} @pointerdown=${o} @pointerup=${a} @pointerleave=${a} @pointercancel=${a} @contextmenu=${(r) => r.preventDefault()}>
      ${e}${this._hint === t ? u`<div class="hint above end" aria-hidden="true"><i></i><span style="position: relative">${this.i18n.t.hint}</span></div>` : f}
    </button>`;
  }
  /* ---------- Volání Home Assistantu ---------- */
  call(t, e, n, s) {
    this._error = "", this.hass?.callService(t, e, n).catch((o) => {
      s && this.pending.stop(s), this._error = `${this.i18n.t.failed}: ${o instanceof Error ? o.message : String(o)}`;
    });
  }
  /** Sends and pulses the control `key` until `command` is done (or nothing changes for a while, or the call fails). */
  send(t, e, n, s, o) {
    this.pending.has(t) || (this.pending.start(t, this.hass, e), this.call(n, s, o, t));
  }
  /** A blind in a preset and still (its way is over). */
  coverDone(t, e, n) {
    const s = S(this.hass, e)?.state;
    return s === void 0 || Q(s) || this.coverIn(t, e, n) === !0 && s !== "opening" && s !== "closing";
  }
};
ve.styles = [Vt, se, zs];
let j = ve;
Y([
  b({ attribute: !1 })
], j.prototype, "hass");
Y([
  N()
], j.prototype, "_config");
Y([
  N()
], j.prototype, "_error");
Y([
  N()
], j.prototype, "_hint");
Y([
  N()
], j.prototype, "_now");
Y([
  N()
], j.prototype, "_detail");
Y([
  N()
], j.prototype, "_rules");
Y([
  N()
], j.prototype, "_log");
Y([
  N()
], j.prototype, "_seen");
Y([
  N()
], j.prototype, "_climateSelected");
Y([
  N()
], j.prototype, "_menu");
Y([
  N()
], j.prototype, "_fit");
Jn("dd");
Bn("dd");
customElements.get("ha-dum-dashboard") || customElements.define("ha-dum-dashboard", j);
window.customCards = window.customCards ?? [];
window.customCards.some((i) => i.type === "ha-dum-dashboard") || window.customCards.push({
  type: "ha-dum-dashboard",
  name: "Dům Dashboard",
  description: Ze(ls()).t.cardDescription,
  preview: !1
});
console.info("%c DUM-DASHBOARD %c 0.27.0 · 2026-12-01 22:10 UTC · po cd9a5da ", "color:#fff;background:#0A6ED1;font-weight:700", "color:inherit");
