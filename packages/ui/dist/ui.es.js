import { jsx as p, Fragment as ge, jsxs as F } from "react/jsx-runtime";
import * as l from "react";
import M, { useState as Ie, useLayoutEffect as Tr, forwardRef as Ta, createElement as Yo, useRef as ke, useEffect as at, useCallback as we, useMemo as Ht, createContext as bh, useContext as wh } from "react";
import * as Qt from "react-dom";
import { createPortal as Ch } from "react-dom";
function Sh(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Po = { exports: {} };
var Gs;
function xh() {
  return Gs || (Gs = 1, (function(e) {
    (function() {
      var t = {}.hasOwnProperty;
      function n() {
        for (var a = "", s = 0; s < arguments.length; s++) {
          var i = arguments[s];
          i && (a = o(a, r(i)));
        }
        return a;
      }
      function r(a) {
        if (typeof a == "string" || typeof a == "number")
          return a;
        if (typeof a != "object")
          return "";
        if (Array.isArray(a))
          return n.apply(null, a);
        if (a.toString !== Object.prototype.toString && !a.toString.toString().includes("[native code]"))
          return a.toString();
        var s = "";
        for (var i in a)
          t.call(a, i) && a[i] && (s = o(s, i));
        return s;
      }
      function o(a, s) {
        return s ? a ? a + " " + s : a + s : a;
      }
      e.exports ? (n.default = n, e.exports = n) : window.classNames = n;
    })();
  })(Po)), Po.exports;
}
var Ph = xh();
const z = /* @__PURE__ */ Sh(Ph);
function Us(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
function Eh(...e) {
  return (t) => {
    let n = !1;
    const r = e.map((o) => {
      const a = Us(o, t);
      return !n && typeof a == "function" && (n = !0), a;
    });
    if (n)
      return () => {
        for (let o = 0; o < r.length; o++) {
          const a = r[o];
          typeof a == "function" ? a() : Us(e[o], null);
        }
      };
  };
}
function B(...e) {
  return l.useCallback(Eh(...e), e);
}
// @__NO_SIDE_EFFECTS__
function Rt(e) {
  const t = l.forwardRef((n, r) => {
    let { children: o, ...a } = n, s = null, i = !1;
    const c = [];
    zs(o) && typeof Hn == "function" && (o = Hn(o._payload)), l.Children.forEach(o, (h) => {
      if (Th(h)) {
        i = !0;
        const m = h;
        let g = "child" in m.props ? m.props.child : m.props.children;
        zs(g) && typeof Hn == "function" && (g = Hn(g._payload)), s = kh(m, g), c.push(s?.props?.children);
      } else
        c.push(h);
    }), s ? s = l.cloneElement(s, void 0, c) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !i && l.Children.count(o) === 1 && l.isValidElement(o) && (s = o)
    );
    const u = s ? _h(s) : void 0, d = B(r, u);
    if (!s) {
      if (o || o === 0)
        throw new Error(
          i ? Ah(e) : Oh(e)
        );
      return o;
    }
    const f = Rh(a, s.props ?? {});
    return s.type !== l.Fragment && (f.ref = r ? d : u), l.cloneElement(s, f);
  });
  return t.displayName = `${e}.Slot`, t;
}
var Zi = /* @__PURE__ */ Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function Mh(e) {
  const t = (n) => "child" in n ? n.children(n.child) : n.children;
  return t.displayName = `${e}.Slottable`, t.__radixId = Zi, t;
}
var kh = (e, t) => {
  if ("child" in e.props) {
    const n = e.props.child;
    return l.isValidElement(n) ? l.cloneElement(n, void 0, e.props.children(n.props.children)) : null;
  }
  return l.isValidElement(t) ? t : null;
};
function Rh(e, t) {
  const n = { ...t };
  for (const r in t) {
    const o = e[r], a = t[r];
    /^on[A-Z]/.test(r) ? o && a ? n[r] = (...i) => {
      const c = a(...i);
      return o(...i), c;
    } : o && (n[r] = o) : r === "style" ? n[r] = { ...o, ...a } : r === "className" && (n[r] = [o, a].filter(Boolean).join(" "));
  }
  return { ...e, ...n };
}
function _h(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
  return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
function Th(e) {
  return l.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Zi;
}
var Dh = /* @__PURE__ */ Symbol.for("react.lazy");
function zs(e) {
  return e != null && typeof e == "object" && "$$typeof" in e && e.$$typeof === Dh && "_payload" in e && Nh(e._payload);
}
function Nh(e) {
  return typeof e == "object" && e !== null && "then" in e;
}
var Oh = (e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, Ah = (e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, Hn = l[" use ".trim().toString()], Ih = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], A = Ih.reduce((e, t) => {
  const n = /* @__PURE__ */ Rt(`Primitive.${t}`), r = l.forwardRef((o, a) => {
    const { asChild: s, ...i } = o, c = s ? n : t;
    return typeof window < "u" && (window[/* @__PURE__ */ Symbol.for("radix-ui")] = !0), /* @__PURE__ */ p(c, { ...i, ref: a });
  });
  return r.displayName = `Primitive.${t}`, { ...e, [t]: r };
}, {});
function Da(e, t) {
  e && Qt.flushSync(() => e.dispatchEvent(t));
}
var Qi = Object.freeze({
  // See: https://github.com/twbs/bootstrap/blob/main/scss/mixins/_visually-hidden.scss
  position: "absolute",
  border: 0,
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  wordWrap: "normal"
}), Fh = "VisuallyHidden", Dr = l.forwardRef(
  (e, t) => /* @__PURE__ */ p(
    A.span,
    {
      ...e,
      ref: t,
      style: { ...Qi, ...e.style }
    }
  )
);
Dr.displayName = Fh;
var Lh = Dr;
function ae(e, t = []) {
  let n = [];
  function r(a, s) {
    const i = l.createContext(s);
    i.displayName = a + "Context";
    const c = n.length;
    n = [...n, s];
    const u = (f) => {
      const { scope: h, children: m, ...g } = f, v = h?.[e]?.[c] || i, y = l.useMemo(() => g, Object.values(g));
      return /* @__PURE__ */ p(v.Provider, { value: y, children: m });
    };
    u.displayName = a + "Provider";
    function d(f, h) {
      const m = h?.[e]?.[c] || i, g = l.useContext(m);
      if (g) return g;
      if (s !== void 0) return s;
      throw new Error(`\`${f}\` must be used within \`${a}\``);
    }
    return [u, d];
  }
  const o = () => {
    const a = n.map((s) => l.createContext(s));
    return function(i) {
      const c = i?.[e] || a;
      return l.useMemo(
        () => ({ [`__scope${e}`]: { ...i, [e]: c } }),
        [i, c]
      );
    };
  };
  return o.scopeName = e, [r, $h(o, ...t)];
}
function $h(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const n = () => {
    const r = e.map((o) => ({
      useScope: o(),
      scopeName: o.scopeName
    }));
    return function(a) {
      const s = r.reduce((i, { useScope: c, scopeName: u }) => {
        const f = c(a)[`__scope${u}`];
        return { ...i, ...f };
      }, {});
      return l.useMemo(() => ({ [`__scope${t.scopeName}`]: s }), [s]);
    };
  };
  return n.scopeName = t.scopeName, n;
}
function Jt(e) {
  const t = e + "CollectionProvider", [n, r] = ae(t), [o, a] = n(
    t,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), s = (v) => {
    const { scope: y, children: w } = v, b = l.useRef(null), C = l.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ p(o, { scope: y, itemMap: C, collectionRef: b, children: w });
  };
  s.displayName = t;
  const i = e + "CollectionSlot", c = /* @__PURE__ */ Rt(i), u = l.forwardRef(
    (v, y) => {
      const { scope: w, children: b } = v, C = a(i, w), S = B(y, C.collectionRef);
      return /* @__PURE__ */ p(c, { ref: S, children: b });
    }
  );
  u.displayName = i;
  const d = e + "CollectionItemSlot", f = "data-radix-collection-item", h = /* @__PURE__ */ Rt(d), m = l.forwardRef(
    (v, y) => {
      const { scope: w, children: b, ...C } = v, S = l.useRef(null), x = B(y, S), P = a(d, w);
      return l.useEffect(() => (P.itemMap.set(S, { ref: S, ...C }), () => {
        P.itemMap.delete(S);
      })), /* @__PURE__ */ p(h, { [f]: "", ref: x, children: b });
    }
  );
  m.displayName = d;
  function g(v) {
    const y = a(e + "CollectionConsumer", v);
    return l.useCallback(() => {
      const b = y.collectionRef.current;
      if (!b) return [];
      const C = Array.from(b.querySelectorAll(`[${f}]`));
      return Array.from(y.itemMap.values()).sort(
        (P, E) => C.indexOf(P.ref.current) - C.indexOf(E.ref.current)
      );
    }, [y.collectionRef, y.itemMap]);
  }
  return [
    { Provider: s, Slot: u, ItemSlot: m },
    g,
    r
  ];
}
function k(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return function(o) {
    if (e?.(o), n === !1 || !o.defaultPrevented)
      return t?.(o);
  };
}
var ue = globalThis?.document ? l.useLayoutEffect : () => {
}, Ks = l[" useEffectEvent ".trim().toString()], js = l[" useInsertionEffect ".trim().toString()];
function Wh(e) {
  if (typeof Ks == "function")
    return Ks(e);
  const t = l.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof js == "function" ? js(() => {
    t.current = e;
  }) : ue(() => {
    t.current = e;
  }), l.useMemo(() => ((...n) => t.current?.(...n)), []);
}
var Vh = l[" useInsertionEffect ".trim().toString()] || ue;
function pe({
  prop: e,
  defaultProp: t,
  onChange: n = () => {
  },
  caller: r
}) {
  const [o, a, s] = Bh({
    defaultProp: t,
    onChange: n
  }), i = e !== void 0, c = i ? e : o;
  {
    const d = l.useRef(e !== void 0);
    l.useEffect(() => {
      const f = d.current;
      f !== i && console.warn(
        `${r} is changing from ${f ? "controlled" : "uncontrolled"} to ${i ? "controlled" : "uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`
      ), d.current = i;
    }, [i, r]);
  }
  const u = l.useCallback(
    (d) => {
      if (i) {
        const f = Hh(d) ? d(e) : d;
        f !== e && s.current?.(f);
      } else
        a(d);
    },
    [i, e, a, s]
  );
  return [c, u];
}
function Bh({
  defaultProp: e,
  onChange: t
}) {
  const [n, r] = l.useState(e), o = l.useRef(n), a = l.useRef(t);
  return Vh(() => {
    a.current = t;
  }, [t]), l.useEffect(() => {
    o.current !== n && (a.current?.(n), o.current = n);
  }, [n, o]), [n, r, a];
}
function Hh(e) {
  return typeof e == "function";
}
function Yh(e, t) {
  return l.useReducer((n, r) => t[n][r] ?? n, e);
}
var ie = (e) => {
  const { present: t, children: n } = e, r = Gh(t), o = typeof n == "function" ? n({ present: r.isPresent }) : l.Children.only(n), a = Uh(r.ref, zh(o));
  return typeof n == "function" || r.isPresent ? l.cloneElement(o, { ref: a }) : null;
};
ie.displayName = "Presence";
function Gh(e) {
  const [t, n] = l.useState(), r = l.useRef(null), o = l.useRef(e), a = l.useRef("none"), s = e ? "mounted" : "unmounted", [i, c] = Yh(s, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: {
      MOUNT: "mounted"
    }
  });
  return l.useEffect(() => {
    const u = Yn(r.current);
    a.current = i === "mounted" ? u : "none";
  }, [i]), ue(() => {
    const u = r.current, d = o.current;
    if (d !== e) {
      const h = a.current, m = Yn(u);
      e ? c("MOUNT") : m === "none" || u?.display === "none" ? c("UNMOUNT") : c(d && h !== m ? "ANIMATION_OUT" : "UNMOUNT"), o.current = e;
    }
  }, [e, c]), ue(() => {
    if (t) {
      let u;
      const d = t.ownerDocument.defaultView ?? window, f = (m) => {
        const v = Yn(r.current).includes(CSS.escape(m.animationName));
        if (m.target === t && v && (c("ANIMATION_END"), !o.current)) {
          const y = t.style.animationFillMode;
          t.style.animationFillMode = "forwards", u = d.setTimeout(() => {
            t.style.animationFillMode === "forwards" && (t.style.animationFillMode = y);
          });
        }
      }, h = (m) => {
        m.target === t && (a.current = Yn(r.current));
      };
      return t.addEventListener("animationstart", h), t.addEventListener("animationcancel", f), t.addEventListener("animationend", f), () => {
        d.clearTimeout(u), t.removeEventListener("animationstart", h), t.removeEventListener("animationcancel", f), t.removeEventListener("animationend", f);
      };
    } else
      c("ANIMATION_END");
  }, [t, c]), {
    isPresent: ["mounted", "unmountSuspended"].includes(i),
    ref: l.useCallback((u) => {
      r.current = u ? getComputedStyle(u) : null, n(u);
    }, [])
  };
}
function qs(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
function Uh(...e) {
  const t = l.useRef(e);
  return t.current = e, l.useCallback((n) => {
    const r = t.current;
    let o = !1;
    const a = r.map((s) => {
      const i = qs(s, n);
      return !o && typeof i == "function" && (o = !0), i;
    });
    if (o)
      return () => {
        for (let s = 0; s < a.length; s++) {
          const i = a[s];
          typeof i == "function" ? i() : qs(r[s], null);
        }
      };
  }, []);
}
function Yn(e) {
  return e?.animationName || "none";
}
function zh(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
  return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
var Kh = l[" useId ".trim().toString()] || (() => {
}), jh = 0;
function Re(e) {
  const [t, n] = l.useState(Kh());
  return ue(() => {
    n((r) => r ?? String(jh++));
  }, [e]), t ? `radix-${t}` : "";
}
var Nr = "Collapsible", [qh, Ji] = ae(Nr), [Xh, Na] = qh(Nr), ec = l.forwardRef(
  (e, t) => {
    const {
      __scopeCollapsible: n,
      open: r,
      defaultOpen: o,
      disabled: a,
      onOpenChange: s,
      ...i
    } = e, [c, u] = pe({
      prop: r,
      defaultProp: o ?? !1,
      onChange: s,
      caller: Nr
    });
    return /* @__PURE__ */ p(
      Xh,
      {
        scope: n,
        disabled: a,
        contentId: Re(),
        open: c,
        onOpenToggle: l.useCallback(() => u((d) => !d), [u]),
        children: /* @__PURE__ */ p(
          A.div,
          {
            "data-state": Aa(c),
            "data-disabled": a ? "" : void 0,
            ...i,
            ref: t
          }
        )
      }
    );
  }
);
ec.displayName = Nr;
var tc = "CollapsibleTrigger", nc = l.forwardRef(
  (e, t) => {
    const { __scopeCollapsible: n, ...r } = e, o = Na(tc, n);
    return /* @__PURE__ */ p(
      A.button,
      {
        type: "button",
        "aria-controls": o.open ? o.contentId : void 0,
        "aria-expanded": o.open || !1,
        "data-state": Aa(o.open),
        "data-disabled": o.disabled ? "" : void 0,
        disabled: o.disabled,
        ...r,
        ref: t,
        onClick: k(e.onClick, o.onOpenToggle)
      }
    );
  }
);
nc.displayName = tc;
var Oa = "CollapsibleContent", rc = l.forwardRef(
  (e, t) => {
    const { forceMount: n, ...r } = e, o = Na(Oa, e.__scopeCollapsible);
    return /* @__PURE__ */ p(ie, { present: n || o.open, children: ({ present: a }) => /* @__PURE__ */ p(Zh, { ...r, ref: t, present: a }) });
  }
);
rc.displayName = Oa;
var Zh = l.forwardRef((e, t) => {
  const { __scopeCollapsible: n, present: r, children: o, ...a } = e, s = Na(Oa, n), [i, c] = l.useState(r), u = l.useRef(null), d = B(t, u), f = l.useRef(0), h = f.current, m = l.useRef(0), g = m.current, v = s.open || i, y = l.useRef(v), w = l.useRef(void 0);
  return l.useEffect(() => {
    const b = requestAnimationFrame(() => y.current = !1);
    return () => cancelAnimationFrame(b);
  }, []), ue(() => {
    const b = u.current;
    if (b) {
      w.current = w.current || {
        transitionDuration: b.style.transitionDuration,
        animationName: b.style.animationName
      }, b.style.transitionDuration = "0s", b.style.animationName = "none";
      const C = b.getBoundingClientRect();
      f.current = C.height, m.current = C.width, y.current || (b.style.transitionDuration = w.current.transitionDuration, b.style.animationName = w.current.animationName), c(r);
    }
  }, [s.open, r]), /* @__PURE__ */ p(
    A.div,
    {
      "data-state": Aa(s.open),
      "data-disabled": s.disabled ? "" : void 0,
      id: s.contentId,
      hidden: !v,
      ...a,
      ref: d,
      style: {
        "--radix-collapsible-content-height": h ? `${h}px` : void 0,
        "--radix-collapsible-content-width": g ? `${g}px` : void 0,
        ...e.style
      },
      children: v && o
    }
  );
});
function Aa(e) {
  return e ? "open" : "closed";
}
var oc = ec, ac = nc, sc = rc, Qh = l.createContext(void 0);
function ct(e) {
  const t = l.useContext(Qh);
  return e || t || "ltr";
}
var Ge = "Accordion", Jh = ["Home", "End", "ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"], [Ia, em, tm] = Jt(Ge), [Or] = ae(Ge, [
  tm,
  Ji
]), Fa = Ji(), ic = l.forwardRef(
  (e, t) => {
    const { type: n, ...r } = e, o = r, a = r;
    return /* @__PURE__ */ p(Ia.Provider, { scope: e.__scopeAccordion, children: n === "multiple" ? /* @__PURE__ */ p(am, { ...a, ref: t }) : /* @__PURE__ */ p(om, { ...o, ref: t }) });
  }
);
ic.displayName = Ge;
var [cc, nm] = Or(Ge), [lc, rm] = Or(
  Ge,
  { collapsible: !1 }
), om = l.forwardRef(
  (e, t) => {
    const {
      value: n,
      defaultValue: r,
      onValueChange: o = () => {
      },
      collapsible: a = !1,
      ...s
    } = e, [i, c] = pe({
      prop: n,
      defaultProp: r ?? "",
      onChange: o,
      caller: Ge
    });
    return /* @__PURE__ */ p(
      cc,
      {
        scope: e.__scopeAccordion,
        value: l.useMemo(() => i ? [i] : [], [i]),
        onItemOpen: c,
        onItemClose: l.useCallback(() => a && c(""), [a, c]),
        children: /* @__PURE__ */ p(lc, { scope: e.__scopeAccordion, collapsible: a, children: /* @__PURE__ */ p(uc, { ...s, ref: t }) })
      }
    );
  }
), am = l.forwardRef((e, t) => {
  const {
    value: n,
    defaultValue: r,
    onValueChange: o = () => {
    },
    ...a
  } = e, [s, i] = pe({
    prop: n,
    defaultProp: r ?? [],
    onChange: o,
    caller: Ge
  }), c = l.useCallback(
    (d) => i((f = []) => [...f, d]),
    [i]
  ), u = l.useCallback(
    (d) => i((f = []) => f.filter((h) => h !== d)),
    [i]
  );
  return /* @__PURE__ */ p(
    cc,
    {
      scope: e.__scopeAccordion,
      value: s,
      onItemOpen: c,
      onItemClose: u,
      children: /* @__PURE__ */ p(lc, { scope: e.__scopeAccordion, collapsible: !0, children: /* @__PURE__ */ p(uc, { ...a, ref: t }) })
    }
  );
}), [sm, Ar] = Or(Ge), uc = l.forwardRef(
  (e, t) => {
    const { __scopeAccordion: n, disabled: r, dir: o, orientation: a = "vertical", ...s } = e, i = l.useRef(null), c = B(i, t), u = em(n), f = ct(o) === "ltr", h = k(e.onKeyDown, (m) => {
      if (!Jh.includes(m.key)) return;
      const g = m.target, v = u().filter((T) => !T.ref.current?.disabled), y = v.findIndex((T) => T.ref.current === g), w = v.length;
      if (y === -1) return;
      m.preventDefault();
      let b = y;
      const C = 0, S = w - 1, x = () => {
        b = y + 1, b > S && (b = C);
      }, P = () => {
        b = y - 1, b < C && (b = S);
      };
      switch (m.key) {
        case "Home":
          b = C;
          break;
        case "End":
          b = S;
          break;
        case "ArrowRight":
          a === "horizontal" && (f ? x() : P());
          break;
        case "ArrowDown":
          a === "vertical" && x();
          break;
        case "ArrowLeft":
          a === "horizontal" && (f ? P() : x());
          break;
        case "ArrowUp":
          a === "vertical" && P();
          break;
      }
      const E = b % w;
      v[E].ref.current?.focus();
    });
    return /* @__PURE__ */ p(
      sm,
      {
        scope: n,
        disabled: r,
        direction: o,
        orientation: a,
        children: /* @__PURE__ */ p(Ia.Slot, { scope: n, children: /* @__PURE__ */ p(
          A.div,
          {
            ...s,
            "data-orientation": a,
            ref: c,
            onKeyDown: r ? void 0 : h
          }
        ) })
      }
    );
  }
), or = "AccordionItem", [im, La] = Or(or), dc = l.forwardRef(
  (e, t) => {
    const { __scopeAccordion: n, value: r, ...o } = e, a = Ar(or, n), s = nm(or, n), i = Fa(n), c = Re(), u = r && s.value.includes(r) || !1, d = a.disabled || e.disabled;
    return /* @__PURE__ */ p(
      im,
      {
        scope: n,
        open: u,
        disabled: d,
        triggerId: c,
        children: /* @__PURE__ */ p(
          oc,
          {
            "data-orientation": a.orientation,
            "data-state": gc(u),
            ...i,
            ...o,
            ref: t,
            disabled: d,
            open: u,
            onOpenChange: (f) => {
              f ? s.onItemOpen(r) : s.onItemClose(r);
            }
          }
        )
      }
    );
  }
);
dc.displayName = or;
var fc = "AccordionHeader", pc = l.forwardRef(
  (e, t) => {
    const { __scopeAccordion: n, ...r } = e, o = Ar(Ge, n), a = La(fc, n);
    return /* @__PURE__ */ p(
      A.h3,
      {
        "data-orientation": o.orientation,
        "data-state": gc(a.open),
        "data-disabled": a.disabled ? "" : void 0,
        ...r,
        ref: t
      }
    );
  }
);
pc.displayName = fc;
var Go = "AccordionTrigger", hc = l.forwardRef(
  (e, t) => {
    const { __scopeAccordion: n, ...r } = e, o = Ar(Ge, n), a = La(Go, n), s = rm(Go, n), i = Fa(n);
    return /* @__PURE__ */ p(Ia.ItemSlot, { scope: n, children: /* @__PURE__ */ p(
      ac,
      {
        "aria-disabled": a.open && !s.collapsible || void 0,
        "data-orientation": o.orientation,
        id: a.triggerId,
        ...i,
        ...r,
        ref: t
      }
    ) });
  }
);
hc.displayName = Go;
var mc = "AccordionContent", vc = l.forwardRef(
  (e, t) => {
    const { __scopeAccordion: n, ...r } = e, o = Ar(Ge, n), a = La(mc, n), s = Fa(n);
    return /* @__PURE__ */ p(
      sc,
      {
        role: "region",
        "aria-labelledby": a.triggerId,
        "data-orientation": o.orientation,
        ...s,
        ...r,
        ref: t,
        style: {
          "--radix-accordion-content-height": "var(--radix-collapsible-content-height)",
          "--radix-accordion-content-width": "var(--radix-collapsible-content-width)",
          ...e.style
        }
      }
    );
  }
);
vc.displayName = mc;
function gc(e) {
  return e ? "open" : "closed";
}
var Xs = ic, cm = dc, lm = pc, um = hc, dm = vc;
function le(e) {
  const t = l.useRef(e);
  return l.useEffect(() => {
    t.current = e;
  }), l.useMemo(() => ((...n) => t.current?.(...n)), []);
}
var fm = "DismissableLayer", Uo = "dismissableLayer.update", pm = "dismissableLayer.pointerDownOutside", hm = "dismissableLayer.focusOutside", Zs, $a = l.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), yt = l.forwardRef(
  (e, t) => {
    const {
      disableOutsidePointerEvents: n = !1,
      deferPointerDownOutside: r = !1,
      onEscapeKeyDown: o,
      onPointerDownOutside: a,
      onFocusOutside: s,
      onInteractOutside: i,
      onDismiss: c,
      ...u
    } = e, d = l.useContext($a), [f, h] = l.useState(null), m = f?.ownerDocument ?? globalThis?.document, [, g] = l.useState({}), v = B(t, h), y = Array.from(d.layers), [w] = [...d.layersWithOutsidePointerEventsDisabled].slice(-1), b = y.indexOf(w), C = f ? y.indexOf(f) : -1, S = d.layersWithOutsidePointerEventsDisabled.size > 0, x = C >= b, P = l.useRef(!1), E = gm(
      (R) => {
        const I = R.target;
        if (!(I instanceof Node))
          return;
        const L = [...d.branches].some(
          (_) => _.contains(I)
        );
        !x || L || (a?.(R), i?.(R), R.defaultPrevented || c?.());
      },
      {
        ownerDocument: m,
        deferPointerDownOutside: r,
        isDeferredPointerDownOutsideRef: P,
        dismissableSurfaces: d.dismissableSurfaces
      }
    ), T = ym((R) => {
      if (r && P.current)
        return;
      const I = R.target;
      [...d.branches].some((_) => _.contains(I)) || (s?.(R), i?.(R), R.defaultPrevented || c?.());
    }, m), D = f ? C === y.length - 1 : !1, O = Wh((R) => {
      R.key === "Escape" && (o?.(R), !R.defaultPrevented && c && (R.preventDefault(), c()));
    });
    return l.useEffect(() => {
      if (D)
        return m.addEventListener("keydown", O, { capture: !0 }), () => m.removeEventListener("keydown", O, { capture: !0 });
    }, [m, D]), l.useEffect(() => {
      if (f)
        return n && (d.layersWithOutsidePointerEventsDisabled.size === 0 && (Zs = m.body.style.pointerEvents, m.body.style.pointerEvents = "none"), d.layersWithOutsidePointerEventsDisabled.add(f)), d.layers.add(f), Qs(), () => {
          n && (d.layersWithOutsidePointerEventsDisabled.delete(f), d.layersWithOutsidePointerEventsDisabled.size === 0 && (m.body.style.pointerEvents = Zs));
        };
    }, [f, m, n, d]), l.useEffect(() => () => {
      f && (d.layers.delete(f), d.layersWithOutsidePointerEventsDisabled.delete(f), Qs());
    }, [f, d]), l.useEffect(() => {
      const R = () => g({});
      return document.addEventListener(Uo, R), () => document.removeEventListener(Uo, R);
    }, []), /* @__PURE__ */ p(
      A.div,
      {
        ...u,
        ref: v,
        style: {
          pointerEvents: S ? x ? "auto" : "none" : void 0,
          ...e.style
        },
        onFocusCapture: k(e.onFocusCapture, T.onFocusCapture),
        onBlurCapture: k(e.onBlurCapture, T.onBlurCapture),
        onPointerDownCapture: k(
          e.onPointerDownCapture,
          E.onPointerDownCapture
        )
      }
    );
  }
);
yt.displayName = fm;
var mm = "DismissableLayerBranch", yc = l.forwardRef((e, t) => {
  const n = l.useContext($a), r = l.useRef(null), o = B(t, r);
  return l.useEffect(() => {
    const a = r.current;
    if (a)
      return n.branches.add(a), () => {
        n.branches.delete(a);
      };
  }, [n.branches]), /* @__PURE__ */ p(A.div, { ...e, ref: o });
});
yc.displayName = mm;
function vm() {
  const e = l.useContext($a), [t, n] = l.useState(null);
  return l.useEffect(() => {
    if (t)
      return e.dismissableSurfaces.add(t), () => {
        e.dismissableSurfaces.delete(t);
      };
  }, [t, e.dismissableSurfaces]), n;
}
function gm(e, t) {
  const {
    ownerDocument: n = globalThis?.document,
    deferPointerDownOutside: r = !1,
    isDeferredPointerDownOutsideRef: o,
    dismissableSurfaces: a
  } = t, s = le(e), i = l.useRef(!1), c = l.useRef(!1), u = l.useRef(/* @__PURE__ */ new Map()), d = l.useRef(() => {
  });
  return l.useEffect(() => {
    function f() {
      c.current = !1, o.current = !1, u.current.clear();
    }
    function h() {
      return Array.from(u.current.values()).some(Boolean);
    }
    function m(b) {
      if (!c.current)
        return;
      const C = b.target;
      C instanceof Node && [...a].some((x) => x.contains(C)) || u.current.set(b.type, !0), b.type === "click" && window.setTimeout(() => {
        c.current && d.current();
      }, 0);
    }
    function g(b) {
      c.current && u.current.set(b.type, !1);
    }
    const v = (b) => {
      if (b.target && !i.current) {
        let C = function() {
          n.removeEventListener("click", d.current);
          const x = h();
          f(), x || bc(
            pm,
            s,
            S,
            { discrete: !0 }
          );
        };
        const S = { originalEvent: b };
        c.current = !0, o.current = r && b.button === 0, u.current.clear(), !r || b.button !== 0 ? C() : (n.removeEventListener("click", d.current), d.current = C, n.addEventListener("click", d.current, { once: !0 }));
      } else
        n.removeEventListener("click", d.current), f();
      i.current = !1;
    }, y = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const b of y)
      n.addEventListener(b, m, !0), n.addEventListener(b, g);
    const w = window.setTimeout(() => {
      n.addEventListener("pointerdown", v);
    }, 0);
    return () => {
      window.clearTimeout(w), n.removeEventListener("pointerdown", v), n.removeEventListener("click", d.current);
      for (const b of y)
        n.removeEventListener(b, m, !0), n.removeEventListener(b, g);
    };
  }, [
    n,
    s,
    r,
    o,
    a
  ]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: () => i.current = !0
  };
}
function ym(e, t = globalThis?.document) {
  const n = le(e), r = l.useRef(!1);
  return l.useEffect(() => {
    const o = (a) => {
      a.target && !r.current && bc(hm, n, { originalEvent: a }, {
        discrete: !1
      });
    };
    return t.addEventListener("focusin", o), () => t.removeEventListener("focusin", o);
  }, [t, n]), {
    onFocusCapture: () => r.current = !0,
    onBlurCapture: () => r.current = !1
  };
}
function Qs() {
  const e = new CustomEvent(Uo);
  document.dispatchEvent(e);
}
function bc(e, t, n, { discrete: r }) {
  const o = n.originalEvent.target, a = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: n });
  t && o.addEventListener(e, t, { once: !0 }), r ? Da(o, a) : o.dispatchEvent(a);
}
var bm = yt, wm = yc, Eo = "focusScope.autoFocusOnMount", Mo = "focusScope.autoFocusOnUnmount", Js = { bubbles: !1, cancelable: !0 }, Cm = "FocusScope", Pn = l.forwardRef((e, t) => {
  const {
    loop: n = !1,
    trapped: r = !1,
    onMountAutoFocus: o,
    onUnmountAutoFocus: a,
    ...s
  } = e, [i, c] = l.useState(null), u = le(o), d = le(a), f = l.useRef(null), h = B(t, c), m = l.useRef({
    paused: !1,
    pause() {
      this.paused = !0;
    },
    resume() {
      this.paused = !1;
    }
  }).current;
  l.useEffect(() => {
    if (r) {
      let v = function(C) {
        if (m.paused || !i) return;
        const S = C.target;
        i.contains(S) ? f.current = S : ft(f.current, { select: !0 });
      }, y = function(C) {
        if (m.paused || !i) return;
        const S = C.relatedTarget;
        S !== null && (i.contains(S) || ft(f.current, { select: !0 }));
      }, w = function(C) {
        if (document.activeElement === document.body)
          for (const x of C)
            x.removedNodes.length > 0 && ft(i);
      };
      document.addEventListener("focusin", v), document.addEventListener("focusout", y);
      const b = new MutationObserver(w);
      return i && b.observe(i, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", v), document.removeEventListener("focusout", y), b.disconnect();
      };
    }
  }, [r, i, m.paused]), l.useEffect(() => {
    if (i) {
      ti.add(m);
      const v = document.activeElement;
      if (!i.contains(v)) {
        const w = new CustomEvent(Eo, Js);
        i.addEventListener(Eo, u), i.dispatchEvent(w), w.defaultPrevented || (Sm(km(wc(i)), { select: !0 }), document.activeElement === v && ft(i));
      }
      return () => {
        i.removeEventListener(Eo, u), setTimeout(() => {
          const w = new CustomEvent(Mo, Js);
          i.addEventListener(Mo, d), i.dispatchEvent(w), w.defaultPrevented || ft(v ?? document.body, { select: !0 }), i.removeEventListener(Mo, d), ti.remove(m);
        }, 0);
      };
    }
  }, [i, u, d, m]);
  const g = l.useCallback(
    (v) => {
      if (!n && !r || m.paused) return;
      const y = v.key === "Tab" && !v.altKey && !v.ctrlKey && !v.metaKey, w = document.activeElement;
      if (y && w) {
        const b = v.currentTarget, [C, S] = xm(b);
        C && S ? !v.shiftKey && w === S ? (v.preventDefault(), n && ft(C, { select: !0 })) : v.shiftKey && w === C && (v.preventDefault(), n && ft(S, { select: !0 })) : w === b && v.preventDefault();
      }
    },
    [n, r, m.paused]
  );
  return /* @__PURE__ */ p(A.div, { tabIndex: -1, ...s, ref: h, onKeyDown: g });
});
Pn.displayName = Cm;
function Sm(e, { select: t = !1 } = {}) {
  const n = document.activeElement;
  for (const r of e)
    if (ft(r, { select: t }), document.activeElement !== n) return;
}
function xm(e) {
  const t = wc(e), n = ei(t, e), r = ei(t.reverse(), e);
  return [n, r];
}
function wc(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (r) => {
      const o = r.tagName === "INPUT" && r.type === "hidden";
      return r.disabled || r.hidden || o ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return t;
}
function ei(e, t) {
  for (const n of e)
    if (!Pm(n, { upTo: t })) return n;
}
function Pm(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
function Em(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function ft(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const n = document.activeElement;
    e.focus({ preventScroll: !0 }), e !== n && Em(e) && t && e.select();
  }
}
var ti = Mm();
function Mm() {
  let e = [];
  return {
    add(t) {
      const n = e[0];
      t !== n && n?.pause(), e = ni(e, t), e.unshift(t);
    },
    remove(t) {
      e = ni(e, t), e[0]?.resume();
    }
  };
}
function ni(e, t) {
  const n = [...e], r = n.indexOf(t);
  return r !== -1 && n.splice(r, 1), n;
}
function km(e) {
  return e.filter((t) => t.tagName !== "A");
}
var Rm = "Portal", bt = l.forwardRef((e, t) => {
  const { container: n, ...r } = e, [o, a] = l.useState(!1);
  ue(() => a(!0), []);
  const s = n || o && globalThis?.document?.body;
  return s ? Qt.createPortal(/* @__PURE__ */ p(A.div, { ...r, ref: t }), s) : null;
});
bt.displayName = Rm;
var Gn = 0, It = null;
function Ir() {
  l.useEffect(() => {
    It || (It = { start: ri(), end: ri() });
    const { start: e, end: t } = It;
    return document.body.firstElementChild !== e && document.body.insertAdjacentElement("afterbegin", e), document.body.lastElementChild !== t && document.body.insertAdjacentElement("beforeend", t), Gn++, () => {
      Gn === 1 && (It?.start.remove(), It?.end.remove(), It = null), Gn = Math.max(0, Gn - 1);
    };
  }, []);
}
function ri() {
  const e = document.createElement("span");
  return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
var Ke = function() {
  return Ke = Object.assign || function(t) {
    for (var n, r = 1, o = arguments.length; r < o; r++) {
      n = arguments[r];
      for (var a in n) Object.prototype.hasOwnProperty.call(n, a) && (t[a] = n[a]);
    }
    return t;
  }, Ke.apply(this, arguments);
};
function Cc(e, t) {
  var n = {};
  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, r = Object.getOwnPropertySymbols(e); o < r.length; o++)
      t.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]]);
  return n;
}
function _m(e, t, n) {
  if (n || arguments.length === 2) for (var r = 0, o = t.length, a; r < o; r++)
    (a || !(r in t)) && (a || (a = Array.prototype.slice.call(t, 0, r)), a[r] = t[r]);
  return e.concat(a || Array.prototype.slice.call(t));
}
var Jn = "right-scroll-bar-position", er = "width-before-scroll-bar", Tm = "with-scroll-bars-hidden", Dm = "--removed-body-scroll-bar-size";
function ko(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function Nm(e, t) {
  var n = Ie(function() {
    return {
      // value
      value: e,
      // last callback
      callback: t,
      // "memoized" public interface
      facade: {
        get current() {
          return n.value;
        },
        set current(r) {
          var o = n.value;
          o !== r && (n.value = r, n.callback(r, o));
        }
      }
    };
  })[0];
  return n.callback = t, n.facade;
}
var Om = typeof window < "u" ? l.useLayoutEffect : l.useEffect, oi = /* @__PURE__ */ new WeakMap();
function Am(e, t) {
  var n = Nm(null, function(r) {
    return e.forEach(function(o) {
      return ko(o, r);
    });
  });
  return Om(function() {
    var r = oi.get(n);
    if (r) {
      var o = new Set(r), a = new Set(e), s = n.current;
      o.forEach(function(i) {
        a.has(i) || ko(i, null);
      }), a.forEach(function(i) {
        o.has(i) || ko(i, s);
      });
    }
    oi.set(n, e);
  }, [e]), n;
}
function Im(e) {
  return e;
}
function Fm(e, t) {
  t === void 0 && (t = Im);
  var n = [], r = !1, o = {
    read: function() {
      if (r)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return n.length ? n[n.length - 1] : e;
    },
    useMedium: function(a) {
      var s = t(a, r);
      return n.push(s), function() {
        n = n.filter(function(i) {
          return i !== s;
        });
      };
    },
    assignSyncMedium: function(a) {
      for (r = !0; n.length; ) {
        var s = n;
        n = [], s.forEach(a);
      }
      n = {
        push: function(i) {
          return a(i);
        },
        filter: function() {
          return n;
        }
      };
    },
    assignMedium: function(a) {
      r = !0;
      var s = [];
      if (n.length) {
        var i = n;
        n = [], i.forEach(a), s = n;
      }
      var c = function() {
        var d = s;
        s = [], d.forEach(a);
      }, u = function() {
        return Promise.resolve().then(c);
      };
      u(), n = {
        push: function(d) {
          s.push(d), u();
        },
        filter: function(d) {
          return s = s.filter(d), n;
        }
      };
    }
  };
  return o;
}
function Lm(e) {
  e === void 0 && (e = {});
  var t = Fm(null);
  return t.options = Ke({ async: !0, ssr: !1 }, e), t;
}
var Sc = function(e) {
  var t = e.sideCar, n = Cc(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var r = t.read();
  if (!r)
    throw new Error("Sidecar medium not found");
  return l.createElement(r, Ke({}, n));
};
Sc.isSideCarExport = !0;
function $m(e, t) {
  return e.useMedium(t), Sc;
}
var xc = Lm(), Ro = function() {
}, Fr = l.forwardRef(function(e, t) {
  var n = l.useRef(null), r = l.useState({
    onScrollCapture: Ro,
    onWheelCapture: Ro,
    onTouchMoveCapture: Ro
  }), o = r[0], a = r[1], s = e.forwardProps, i = e.children, c = e.className, u = e.removeScrollBar, d = e.enabled, f = e.shards, h = e.sideCar, m = e.noRelative, g = e.noIsolation, v = e.inert, y = e.allowPinchZoom, w = e.as, b = w === void 0 ? "div" : w, C = e.gapMode, S = Cc(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), x = h, P = Am([n, t]), E = Ke(Ke({}, S), o);
  return l.createElement(
    l.Fragment,
    null,
    d && l.createElement(x, { sideCar: xc, removeScrollBar: u, shards: f, noRelative: m, noIsolation: g, inert: v, setCallbacks: a, allowPinchZoom: !!y, lockRef: n, gapMode: C }),
    s ? l.cloneElement(l.Children.only(i), Ke(Ke({}, E), { ref: P })) : l.createElement(b, Ke({}, E, { className: c, ref: P }), i)
  );
});
Fr.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Fr.classNames = {
  fullWidth: er,
  zeroRight: Jn
};
var Wm = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function Vm() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = Wm();
  return t && e.setAttribute("nonce", t), e;
}
function Bm(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function Hm(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var Ym = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = Vm()) && (Bm(t, n), Hm(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, Gm = function() {
  var e = Ym();
  return function(t, n) {
    l.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, Pc = function() {
  var e = Gm(), t = function(n) {
    var r = n.styles, o = n.dynamic;
    return e(r, o), null;
  };
  return t;
}, Um = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, _o = function(e) {
  return parseInt(e || "", 10) || 0;
}, zm = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], r = t[e === "padding" ? "paddingTop" : "marginTop"], o = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [_o(n), _o(r), _o(o)];
}, Km = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return Um;
  var t = zm(e), n = document.documentElement.clientWidth, r = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, r - n + t[2] - t[0])
  };
}, jm = Pc(), Yt = "data-scroll-locked", qm = function(e, t, n, r) {
  var o = e.left, a = e.top, s = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(Tm, ` {
   overflow: hidden `).concat(r, `;
   padding-right: `).concat(i, "px ").concat(r, `;
  }
  body[`).concat(Yt, `] {
    overflow: hidden `).concat(r, `;
    overscroll-behavior: contain;
    `).concat([
    t && "position: relative ".concat(r, ";"),
    n === "margin" && `
    padding-left: `.concat(o, `px;
    padding-top: `).concat(a, `px;
    padding-right: `).concat(s, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(i, "px ").concat(r, `;
    `),
    n === "padding" && "padding-right: ".concat(i, "px ").concat(r, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(Jn, ` {
    right: `).concat(i, "px ").concat(r, `;
  }
  
  .`).concat(er, ` {
    margin-right: `).concat(i, "px ").concat(r, `;
  }
  
  .`).concat(Jn, " .").concat(Jn, ` {
    right: 0 `).concat(r, `;
  }
  
  .`).concat(er, " .").concat(er, ` {
    margin-right: 0 `).concat(r, `;
  }
  
  body[`).concat(Yt, `] {
    `).concat(Dm, ": ").concat(i, `px;
  }
`);
}, ai = function() {
  var e = parseInt(document.body.getAttribute(Yt) || "0", 10);
  return isFinite(e) ? e : 0;
}, Xm = function() {
  l.useEffect(function() {
    return document.body.setAttribute(Yt, (ai() + 1).toString()), function() {
      var e = ai() - 1;
      e <= 0 ? document.body.removeAttribute(Yt) : document.body.setAttribute(Yt, e.toString());
    };
  }, []);
}, Zm = function(e) {
  var t = e.noRelative, n = e.noImportant, r = e.gapMode, o = r === void 0 ? "margin" : r;
  Xm();
  var a = l.useMemo(function() {
    return Km(o);
  }, [o]);
  return l.createElement(jm, { styles: qm(a, !t, o, n ? "" : "!important") });
}, zo = !1;
if (typeof window < "u")
  try {
    var Un = Object.defineProperty({}, "passive", {
      get: function() {
        return zo = !0, !0;
      }
    });
    window.addEventListener("test", Un, Un), window.removeEventListener("test", Un, Un);
  } catch {
    zo = !1;
  }
var Ft = zo ? { passive: !1 } : !1, Qm = function(e) {
  return e.tagName === "TEXTAREA";
}, Ec = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !Qm(e) && n[t] === "visible")
  );
}, Jm = function(e) {
  return Ec(e, "overflowY");
}, ev = function(e) {
  return Ec(e, "overflowX");
}, si = function(e, t) {
  var n = t.ownerDocument, r = t;
  do {
    typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host);
    var o = Mc(e, r);
    if (o) {
      var a = kc(e, r), s = a[1], i = a[2];
      if (s > i)
        return !0;
    }
    r = r.parentNode;
  } while (r && r !== n.body);
  return !1;
}, tv = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, r = e.clientHeight;
  return [
    t,
    n,
    r
  ];
}, nv = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, r = e.clientWidth;
  return [
    t,
    n,
    r
  ];
}, Mc = function(e, t) {
  return e === "v" ? Jm(t) : ev(t);
}, kc = function(e, t) {
  return e === "v" ? tv(t) : nv(t);
}, rv = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, ov = function(e, t, n, r, o) {
  var a = rv(e, window.getComputedStyle(t).direction), s = a * r, i = n.target, c = t.contains(i), u = !1, d = s > 0, f = 0, h = 0;
  do {
    if (!i)
      break;
    var m = kc(e, i), g = m[0], v = m[1], y = m[2], w = v - y - a * g;
    (g || w) && Mc(e, i) && (f += w, h += g);
    var b = i.parentNode;
    i = b && b.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? b.host : b;
  } while (
    // portaled content
    !c && i !== document.body || // self content
    c && (t.contains(i) || t === i)
  );
  return (d && Math.abs(f) < 1 || !d && Math.abs(h) < 1) && (u = !0), u;
}, zn = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, ii = function(e) {
  return [e.deltaX, e.deltaY];
}, ci = function(e) {
  return e && "current" in e ? e.current : e;
}, av = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, sv = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, iv = 0, Lt = [];
function cv(e) {
  var t = l.useRef([]), n = l.useRef([0, 0]), r = l.useRef(), o = l.useState(iv++)[0], a = l.useState(Pc)[0], s = l.useRef(e);
  l.useEffect(function() {
    s.current = e;
  }, [e]), l.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(o));
      var v = _m([e.lockRef.current], (e.shards || []).map(ci), !0).filter(Boolean);
      return v.forEach(function(y) {
        return y.classList.add("allow-interactivity-".concat(o));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(o)), v.forEach(function(y) {
          return y.classList.remove("allow-interactivity-".concat(o));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var i = l.useCallback(function(v, y) {
    if ("touches" in v && v.touches.length === 2 || v.type === "wheel" && v.ctrlKey)
      return !s.current.allowPinchZoom;
    var w = zn(v), b = n.current, C = "deltaX" in v ? v.deltaX : b[0] - w[0], S = "deltaY" in v ? v.deltaY : b[1] - w[1], x, P = v.target, E = Math.abs(C) > Math.abs(S) ? "h" : "v";
    if ("touches" in v && E === "h" && P.type === "range")
      return !1;
    var T = window.getSelection(), D = T && T.anchorNode, O = D ? D === P || D.contains(P) : !1;
    if (O)
      return !1;
    var R = si(E, P);
    if (!R)
      return !0;
    if (R ? x = E : (x = E === "v" ? "h" : "v", R = si(E, P)), !R)
      return !1;
    if (!r.current && "changedTouches" in v && (C || S) && (r.current = x), !x)
      return !0;
    var I = r.current || x;
    return ov(I, y, v, I === "h" ? C : S);
  }, []), c = l.useCallback(function(v) {
    var y = v;
    if (!(!Lt.length || Lt[Lt.length - 1] !== a)) {
      var w = "deltaY" in y ? ii(y) : zn(y), b = t.current.filter(function(x) {
        return x.name === y.type && (x.target === y.target || y.target === x.shadowParent) && av(x.delta, w);
      })[0];
      if (b && b.should) {
        y.cancelable && y.preventDefault();
        return;
      }
      if (!b) {
        var C = (s.current.shards || []).map(ci).filter(Boolean).filter(function(x) {
          return x.contains(y.target);
        }), S = C.length > 0 ? i(y, C[0]) : !s.current.noIsolation;
        S && y.cancelable && y.preventDefault();
      }
    }
  }, []), u = l.useCallback(function(v, y, w, b) {
    var C = { name: v, delta: y, target: w, should: b, shadowParent: lv(w) };
    t.current.push(C), setTimeout(function() {
      t.current = t.current.filter(function(S) {
        return S !== C;
      });
    }, 1);
  }, []), d = l.useCallback(function(v) {
    n.current = zn(v), r.current = void 0;
  }, []), f = l.useCallback(function(v) {
    u(v.type, ii(v), v.target, i(v, e.lockRef.current));
  }, []), h = l.useCallback(function(v) {
    u(v.type, zn(v), v.target, i(v, e.lockRef.current));
  }, []);
  l.useEffect(function() {
    return Lt.push(a), e.setCallbacks({
      onScrollCapture: f,
      onWheelCapture: f,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", c, Ft), document.addEventListener("touchmove", c, Ft), document.addEventListener("touchstart", d, Ft), function() {
      Lt = Lt.filter(function(v) {
        return v !== a;
      }), document.removeEventListener("wheel", c, Ft), document.removeEventListener("touchmove", c, Ft), document.removeEventListener("touchstart", d, Ft);
    };
  }, []);
  var m = e.removeScrollBar, g = e.inert;
  return l.createElement(
    l.Fragment,
    null,
    g ? l.createElement(a, { styles: sv(o) }) : null,
    m ? l.createElement(Zm, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function lv(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const uv = $m(xc, cv);
var En = l.forwardRef(function(e, t) {
  return l.createElement(Fr, Ke({}, e, { ref: t, sideCar: uv }));
});
En.classNames = Fr.classNames;
var dv = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, $t = /* @__PURE__ */ new WeakMap(), Kn = /* @__PURE__ */ new WeakMap(), jn = {}, To = 0, Rc = function(e) {
  return e && (e.host || Rc(e.parentNode));
}, fv = function(e, t) {
  return t.map(function(n) {
    if (e.contains(n))
      return n;
    var r = Rc(n);
    return r && e.contains(r) ? r : (console.error("aria-hidden", n, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(n) {
    return !!n;
  });
}, pv = function(e, t, n, r) {
  var o = fv(t, Array.isArray(e) ? e : [e]);
  jn[n] || (jn[n] = /* @__PURE__ */ new WeakMap());
  var a = jn[n], s = [], i = /* @__PURE__ */ new Set(), c = new Set(o), u = function(f) {
    !f || i.has(f) || (i.add(f), u(f.parentNode));
  };
  o.forEach(u);
  var d = function(f) {
    !f || c.has(f) || Array.prototype.forEach.call(f.children, function(h) {
      if (i.has(h))
        d(h);
      else
        try {
          var m = h.getAttribute(r), g = m !== null && m !== "false", v = ($t.get(h) || 0) + 1, y = (a.get(h) || 0) + 1;
          $t.set(h, v), a.set(h, y), s.push(h), v === 1 && g && Kn.set(h, !0), y === 1 && h.setAttribute(n, "true"), g || h.setAttribute(r, "true");
        } catch (w) {
          console.error("aria-hidden: cannot operate on ", h, w);
        }
    });
  };
  return d(t), i.clear(), To++, function() {
    s.forEach(function(f) {
      var h = $t.get(f) - 1, m = a.get(f) - 1;
      $t.set(f, h), a.set(f, m), h || (Kn.has(f) || f.removeAttribute(r), Kn.delete(f)), m || f.removeAttribute(n);
    }), To--, To || ($t = /* @__PURE__ */ new WeakMap(), $t = /* @__PURE__ */ new WeakMap(), Kn = /* @__PURE__ */ new WeakMap(), jn = {});
  };
}, Lr = function(e, t, n) {
  n === void 0 && (n = "data-aria-hidden");
  var r = Array.from(Array.isArray(e) ? e : [e]), o = dv(e);
  return o ? (r.push.apply(r, Array.from(o.querySelectorAll("[aria-live], script"))), pv(r, o, n, "aria-hidden")) : function() {
    return null;
  };
}, $r = "Dialog", [_c, Wa] = ae($r), [hv, Ue] = _c($r), ar = (e) => {
  const {
    __scopeDialog: t,
    children: n,
    open: r,
    defaultOpen: o,
    onOpenChange: a,
    modal: s = !0
  } = e, i = l.useRef(null), c = l.useRef(null), [u, d] = pe({
    prop: r,
    defaultProp: o ?? !1,
    onChange: a,
    caller: $r
  });
  return /* @__PURE__ */ p(
    hv,
    {
      scope: t,
      triggerRef: i,
      contentRef: c,
      contentId: Re(),
      titleId: Re(),
      descriptionId: Re(),
      open: u,
      onOpenChange: d,
      onOpenToggle: l.useCallback(() => d((f) => !f), [d]),
      modal: s,
      children: n
    }
  );
};
ar.displayName = $r;
var Tc = "DialogTrigger", sr = l.forwardRef(
  (e, t) => {
    const { __scopeDialog: n, ...r } = e, o = Ue(Tc, n), a = B(t, o.triggerRef);
    return /* @__PURE__ */ p(
      A.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": o.open,
        "aria-controls": o.open ? o.contentId : void 0,
        "data-state": Ba(o.open),
        ...r,
        ref: a,
        onClick: k(e.onClick, o.onOpenToggle)
      }
    );
  }
);
sr.displayName = Tc;
var Va = "DialogPortal", [mv, Dc] = _c(Va, {
  forceMount: void 0
}), ir = (e) => {
  const { __scopeDialog: t, forceMount: n, children: r, container: o } = e, a = Ue(Va, t);
  return /* @__PURE__ */ p(mv, { scope: t, forceMount: n, children: l.Children.map(r, (s) => /* @__PURE__ */ p(ie, { present: n || a.open, children: /* @__PURE__ */ p(bt, { asChild: !0, container: o, children: s }) })) });
};
ir.displayName = Va;
var cr = "DialogOverlay", lr = l.forwardRef(
  (e, t) => {
    const n = Dc(cr, e.__scopeDialog), { forceMount: r = n.forceMount, ...o } = e, a = Ue(cr, e.__scopeDialog);
    return a.modal ? /* @__PURE__ */ p(ie, { present: r || a.open, children: /* @__PURE__ */ p(gv, { ...o, ref: t }) }) : null;
  }
);
lr.displayName = cr;
var vv = /* @__PURE__ */ Rt("DialogOverlay.RemoveScroll"), gv = l.forwardRef(
  (e, t) => {
    const { __scopeDialog: n, ...r } = e, o = Ue(cr, n), a = vm(), s = B(t, a);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside `RemoveScroll`
      // ie. when `Overlay` and `Content` are siblings
      /* @__PURE__ */ p(En, { as: vv, allowPinchZoom: !0, shards: [o.contentRef], children: /* @__PURE__ */ p(
        A.div,
        {
          "data-state": Ba(o.open),
          ...r,
          ref: s,
          style: { pointerEvents: "auto", ...r.style }
        }
      ) })
    );
  }
), Ut = "DialogContent", ur = l.forwardRef(
  (e, t) => {
    const n = Dc(Ut, e.__scopeDialog), { forceMount: r = n.forceMount, ...o } = e, a = Ue(Ut, e.__scopeDialog);
    return /* @__PURE__ */ p(ie, { present: r || a.open, children: a.modal ? /* @__PURE__ */ p(yv, { ...o, ref: t }) : /* @__PURE__ */ p(bv, { ...o, ref: t }) });
  }
);
ur.displayName = Ut;
var yv = l.forwardRef(
  (e, t) => {
    const n = Ue(Ut, e.__scopeDialog), r = l.useRef(null), o = B(t, n.contentRef, r);
    return l.useEffect(() => {
      const a = r.current;
      if (a) return Lr(a);
    }, []), /* @__PURE__ */ p(
      Nc,
      {
        ...e,
        ref: o,
        trapFocus: n.open,
        disableOutsidePointerEvents: n.open,
        onCloseAutoFocus: k(e.onCloseAutoFocus, (a) => {
          a.preventDefault(), n.triggerRef.current?.focus();
        }),
        onPointerDownOutside: k(e.onPointerDownOutside, (a) => {
          const s = a.detail.originalEvent, i = s.button === 0 && s.ctrlKey === !0;
          (s.button === 2 || i) && a.preventDefault();
        }),
        onFocusOutside: k(
          e.onFocusOutside,
          (a) => a.preventDefault()
        )
      }
    );
  }
), bv = l.forwardRef(
  (e, t) => {
    const n = Ue(Ut, e.__scopeDialog), r = l.useRef(!1), o = l.useRef(!1);
    return /* @__PURE__ */ p(
      Nc,
      {
        ...e,
        ref: t,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (a) => {
          e.onCloseAutoFocus?.(a), a.defaultPrevented || (r.current || n.triggerRef.current?.focus(), a.preventDefault()), r.current = !1, o.current = !1;
        },
        onInteractOutside: (a) => {
          e.onInteractOutside?.(a), a.defaultPrevented || (r.current = !0, a.detail.originalEvent.type === "pointerdown" && (o.current = !0));
          const s = a.target;
          n.triggerRef.current?.contains(s) && a.preventDefault(), a.detail.originalEvent.type === "focusin" && o.current && a.preventDefault();
        }
      }
    );
  }
), Nc = l.forwardRef(
  (e, t) => {
    const { __scopeDialog: n, trapFocus: r, onOpenAutoFocus: o, onCloseAutoFocus: a, ...s } = e, i = Ue(Ut, n);
    return Ir(), /* @__PURE__ */ p(ge, { children: /* @__PURE__ */ p(
      Pn,
      {
        asChild: !0,
        loop: !0,
        trapped: r,
        onMountAutoFocus: o,
        onUnmountAutoFocus: a,
        children: /* @__PURE__ */ p(
          yt,
          {
            role: "dialog",
            id: i.contentId,
            "aria-describedby": i.descriptionId,
            "aria-labelledby": i.titleId,
            "data-state": Ba(i.open),
            ...s,
            ref: t,
            deferPointerDownOutside: !0,
            onDismiss: () => i.onOpenChange(!1)
          }
        )
      }
    ) });
  }
), Oc = "DialogTitle", dr = l.forwardRef(
  (e, t) => {
    const { __scopeDialog: n, ...r } = e, o = Ue(Oc, n);
    return /* @__PURE__ */ p(A.h2, { id: o.titleId, ...r, ref: t });
  }
);
dr.displayName = Oc;
var Ac = "DialogDescription", fr = l.forwardRef(
  (e, t) => {
    const { __scopeDialog: n, ...r } = e, o = Ue(Ac, n);
    return /* @__PURE__ */ p(A.p, { id: o.descriptionId, ...r, ref: t });
  }
);
fr.displayName = Ac;
var Ic = "DialogClose", vn = l.forwardRef(
  (e, t) => {
    const { __scopeDialog: n, ...r } = e, o = Ue(Ic, n);
    return /* @__PURE__ */ p(
      A.button,
      {
        type: "button",
        ...r,
        ref: t,
        onClick: k(e.onClick, () => o.onOpenChange(!1))
      }
    );
  }
);
vn.displayName = Ic;
function Ba(e) {
  return e ? "open" : "closed";
}
const Fc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Close: vn,
  Content: ur,
  Description: fr,
  Dialog: ar,
  DialogClose: vn,
  DialogContent: ur,
  DialogDescription: fr,
  DialogOverlay: lr,
  DialogPortal: ir,
  DialogTitle: dr,
  DialogTrigger: sr,
  Overlay: lr,
  Portal: ir,
  Root: ar,
  Title: dr,
  Trigger: sr,
  createDialogScope: Wa
}, Symbol.toStringTag, { value: "Module" }));
var Lc = "AlertDialog", [wv] = ae(Lc, [
  Wa
]), lt = Wa(), $c = (e) => {
  const { __scopeAlertDialog: t, ...n } = e, r = lt(t);
  return /* @__PURE__ */ p(ar, { ...r, ...n, modal: !0 });
};
$c.displayName = Lc;
var Cv = "AlertDialogTrigger", Wc = l.forwardRef(
  (e, t) => {
    const { __scopeAlertDialog: n, ...r } = e, o = lt(n);
    return /* @__PURE__ */ p(sr, { ...o, ...r, ref: t });
  }
);
Wc.displayName = Cv;
var Sv = "AlertDialogPortal", Vc = (e) => {
  const { __scopeAlertDialog: t, ...n } = e, r = lt(t);
  return /* @__PURE__ */ p(ir, { ...r, ...n });
};
Vc.displayName = Sv;
var xv = "AlertDialogOverlay", Bc = l.forwardRef(
  (e, t) => {
    const { __scopeAlertDialog: n, ...r } = e, o = lt(n);
    return /* @__PURE__ */ p(lr, { ...o, ...r, ref: t });
  }
);
Bc.displayName = xv;
var Hc = "AlertDialogContent", [Pv, Ev] = wv(Hc), Yc = l.forwardRef(
  (e, t) => {
    const { __scopeAlertDialog: n, children: r, ...o } = e, a = lt(n), s = l.useRef(null), i = B(t, s), c = l.useRef(null);
    return /* @__PURE__ */ p(Pv, { scope: n, cancelRef: c, children: /* @__PURE__ */ p(
      ur,
      {
        role: "alertdialog",
        ...a,
        ...o,
        ref: i,
        onOpenAutoFocus: k(o.onOpenAutoFocus, (u) => {
          u.preventDefault(), c.current?.focus({ preventScroll: !0 });
        }),
        onPointerDownOutside: (u) => u.preventDefault(),
        onInteractOutside: (u) => u.preventDefault(),
        children: r
      }
    ) });
  }
);
Yc.displayName = Hc;
var Mv = "AlertDialogTitle", Gc = l.forwardRef(
  (e, t) => {
    const { __scopeAlertDialog: n, ...r } = e, o = lt(n);
    return /* @__PURE__ */ p(dr, { ...o, ...r, ref: t });
  }
);
Gc.displayName = Mv;
var kv = "AlertDialogDescription", Uc = l.forwardRef((e, t) => {
  const { __scopeAlertDialog: n, ...r } = e, o = lt(n);
  return /* @__PURE__ */ p(fr, { ...o, ...r, ref: t });
});
Uc.displayName = kv;
var Rv = "AlertDialogAction", zc = l.forwardRef(
  (e, t) => {
    const { __scopeAlertDialog: n, ...r } = e, o = lt(n);
    return /* @__PURE__ */ p(vn, { ...o, ...r, ref: t });
  }
);
zc.displayName = Rv;
var Kc = "AlertDialogCancel", jc = l.forwardRef(
  (e, t) => {
    const { __scopeAlertDialog: n, ...r } = e, { cancelRef: o } = Ev(Kc, n), a = lt(n), s = B(t, o);
    return /* @__PURE__ */ p(vn, { ...a, ...r, ref: s });
  }
);
jc.displayName = Kc;
var _v = $c, Tv = Wc, Dv = Vc, Nv = Bc, Ov = Yc, Av = zc, Iv = jc, Fv = Gc, Lv = Uc, Ha = "Avatar", [$v] = ae(Ha), Wv = [
  0,
  () => {
  }
], [Vv, qc] = $v(Ha), Xc = l.forwardRef(
  (e, t) => {
    const { __scopeAvatar: n, ...r } = e, [o, a] = l.useState("idle"), [s, i] = Hv();
    return /* @__PURE__ */ p(
      Vv,
      {
        scope: n,
        imageLoadingStatus: o,
        setImageLoadingStatus: a,
        imageCount: s,
        setImageCount: i,
        children: /* @__PURE__ */ p(A.span, { ...r, ref: t })
      }
    );
  }
);
Xc.displayName = Ha;
var Zc = "AvatarImage", Qc = l.forwardRef(
  (e, t) => {
    const { __scopeAvatar: n, src: r, onLoadingStatusChange: o, ...a } = e, s = qc(Zc, n);
    Yv(s.setImageCount);
    const i = Bv(r, {
      referrerPolicy: a.referrerPolicy,
      crossOrigin: a.crossOrigin,
      loadingStatus: s.imageLoadingStatus,
      setLoadingStatus: s.setImageLoadingStatus
    }), c = le((d) => {
      o?.(d);
    }), u = l.useRef(i);
    return ue(() => {
      const d = u.current;
      u.current = i, i !== d && c(i);
    }, [i, c]), i === "loaded" ? /* @__PURE__ */ p(A.img, { ...a, ref: t, src: r }) : null;
  }
);
Qc.displayName = Zc;
var Jc = "AvatarFallback", el = l.forwardRef(
  (e, t) => {
    const { __scopeAvatar: n, delayMs: r, ...o } = e, a = qc(Jc, n), [s, i] = l.useState(r === void 0);
    return l.useEffect(() => {
      if (r !== void 0) {
        const c = window.setTimeout(() => i(!0), r);
        return () => window.clearTimeout(c);
      }
    }, [r]), s && a.imageLoadingStatus !== "loaded" ? /* @__PURE__ */ p(A.span, { ...o, ref: t }) : null;
  }
);
el.displayName = Jc;
function Bv(e, {
  loadingStatus: t,
  setLoadingStatus: n,
  referrerPolicy: r,
  crossOrigin: o
}) {
  return ue(() => {
    if (!e) {
      n("error");
      return;
    }
    const a = new window.Image(), s = (c) => {
      const u = c.currentTarget;
      n(li(u));
    }, i = () => n("error");
    return a.addEventListener("load", s), a.addEventListener("error", i), r && (a.referrerPolicy = r), a.crossOrigin = o ?? null, a.src = e, n(li(a)), () => {
      a.removeEventListener("load", s), a.removeEventListener("error", i), n("idle");
    };
  }, [e, o, r, n]), t;
}
function li(e) {
  return e.complete ? e.naturalWidth > 0 ? "loaded" : "error" : "loading";
}
function Hv() {
  let e = Wv;
  {
    e = l.useState(0);
    const [t] = e, n = l.useRef(!1);
    l.useEffect(() => {
      t > 1 && !n.current && (n.current = !0, console.warn(
        "Avatar: Only one `Avatar.Image` component should be rendered per `Avatar.Root`, but multiple were detected. This will lead to unexpected behavior."
      ));
    }, [t]);
  }
  return e;
}
function Yv(e) {
  l.useEffect(() => (e((t) => t + 1), () => {
    e((t) => t - 1);
  }), [e]);
}
function Mn(e) {
  const t = l.useRef({ value: e, previous: e });
  return l.useMemo(() => (t.current.value !== e && (t.current.previous = t.current.value, t.current.value = e), t.current.previous), [e]);
}
function kn(e) {
  const [t, n] = l.useState(void 0);
  return ue(() => {
    if (e) {
      n({ width: e.offsetWidth, height: e.offsetHeight });
      const r = new ResizeObserver((o) => {
        if (!Array.isArray(o) || !o.length)
          return;
        const a = o[0];
        let s, i;
        if ("borderBoxSize" in a) {
          const c = a.borderBoxSize, u = Array.isArray(c) ? c[0] : c;
          s = u.inlineSize, i = u.blockSize;
        } else
          s = e.offsetWidth, i = e.offsetHeight;
        n({ width: s, height: i });
      });
      return r.observe(e, { box: "border-box" }), () => r.unobserve(e);
    } else
      n(void 0);
  }, [e]), t;
}
var Wr = "Checkbox", [Gv] = ae(Wr), [Uv, Ya] = Gv(Wr);
function zv(e) {
  const {
    __scopeCheckbox: t,
    checked: n,
    children: r,
    defaultChecked: o,
    disabled: a,
    form: s,
    name: i,
    onCheckedChange: c,
    required: u,
    value: d = "on",
    // @ts-expect-error
    internal_do_not_use_render: f
  } = e, [h, m] = pe({
    prop: n,
    defaultProp: o ?? !1,
    onChange: c,
    caller: Wr
  }), [g, v] = l.useState(null), [y, w] = l.useState(null), b = l.useRef(!1), C = g ? !!s || !!g.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    !0
  ), S = {
    checked: h,
    disabled: a,
    setChecked: m,
    control: g,
    setControl: v,
    name: i,
    form: s,
    value: d,
    hasConsumerStoppedPropagationRef: b,
    required: u,
    defaultChecked: ht(o) ? !1 : o,
    isFormControl: C,
    bubbleInput: y,
    setBubbleInput: w
  };
  return /* @__PURE__ */ p(
    Uv,
    {
      scope: t,
      ...S,
      children: Kv(f) ? f(S) : r
    }
  );
}
var tl = "CheckboxTrigger", nl = l.forwardRef(
  ({ __scopeCheckbox: e, onKeyDown: t, onClick: n, ...r }, o) => {
    const {
      control: a,
      value: s,
      disabled: i,
      checked: c,
      required: u,
      setControl: d,
      setChecked: f,
      hasConsumerStoppedPropagationRef: h,
      isFormControl: m,
      bubbleInput: g
    } = Ya(tl, e), v = B(o, d), y = l.useRef(c);
    return l.useEffect(() => {
      const w = a?.form;
      if (w) {
        const b = () => f(y.current);
        return w.addEventListener("reset", b), () => w.removeEventListener("reset", b);
      }
    }, [a, f]), /* @__PURE__ */ p(
      A.button,
      {
        type: "button",
        role: "checkbox",
        "aria-checked": ht(c) ? "mixed" : c,
        "aria-required": u,
        "data-state": cl(c),
        "data-disabled": i ? "" : void 0,
        disabled: i,
        value: s,
        ...r,
        ref: v,
        onKeyDown: k(t, (w) => {
          w.key === "Enter" && w.preventDefault();
        }),
        onClick: k(n, (w) => {
          f((b) => ht(b) ? !0 : !b), g && m && (h.current = w.isPropagationStopped(), h.current || w.stopPropagation());
        })
      }
    );
  }
);
nl.displayName = tl;
var rl = l.forwardRef(
  (e, t) => {
    const {
      __scopeCheckbox: n,
      name: r,
      checked: o,
      defaultChecked: a,
      required: s,
      disabled: i,
      value: c,
      onCheckedChange: u,
      form: d,
      ...f
    } = e;
    return /* @__PURE__ */ p(
      zv,
      {
        __scopeCheckbox: n,
        checked: o,
        defaultChecked: a,
        disabled: i,
        required: s,
        onCheckedChange: u,
        name: r,
        form: d,
        value: c,
        internal_do_not_use_render: ({ isFormControl: h }) => /* @__PURE__ */ F(ge, { children: [
          /* @__PURE__ */ p(
            nl,
            {
              ...f,
              ref: t,
              __scopeCheckbox: n
            }
          ),
          h && /* @__PURE__ */ p(
            il,
            {
              __scopeCheckbox: n
            }
          )
        ] })
      }
    );
  }
);
rl.displayName = Wr;
var ol = "CheckboxIndicator", al = l.forwardRef(
  (e, t) => {
    const { __scopeCheckbox: n, forceMount: r, ...o } = e, a = Ya(ol, n);
    return /* @__PURE__ */ p(
      ie,
      {
        present: r || ht(a.checked) || a.checked === !0,
        children: /* @__PURE__ */ p(
          A.span,
          {
            "data-state": cl(a.checked),
            "data-disabled": a.disabled ? "" : void 0,
            ...o,
            ref: t,
            style: { pointerEvents: "none", ...e.style }
          }
        )
      }
    );
  }
);
al.displayName = ol;
var sl = "CheckboxBubbleInput", il = l.forwardRef(
  ({ __scopeCheckbox: e, ...t }, n) => {
    const {
      control: r,
      hasConsumerStoppedPropagationRef: o,
      checked: a,
      defaultChecked: s,
      required: i,
      disabled: c,
      name: u,
      value: d,
      form: f,
      bubbleInput: h,
      setBubbleInput: m
    } = Ya(sl, e), g = B(n, m), v = Mn(a), y = kn(r);
    l.useEffect(() => {
      const b = h;
      if (!b) return;
      const C = window.HTMLInputElement.prototype, x = Object.getOwnPropertyDescriptor(
        C,
        "checked"
      ).set, P = !o.current;
      if (v !== a && x) {
        const E = new Event("click", { bubbles: P });
        b.indeterminate = ht(a), x.call(b, ht(a) ? !1 : a), b.dispatchEvent(E);
      }
    }, [h, v, a, o]);
    const w = l.useRef(ht(a) ? !1 : a);
    return /* @__PURE__ */ p(
      A.input,
      {
        type: "checkbox",
        "aria-hidden": !0,
        defaultChecked: s ?? w.current,
        required: i,
        disabled: c,
        name: u,
        value: d,
        form: f,
        ...t,
        tabIndex: -1,
        ref: g,
        style: {
          ...t.style,
          ...y,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0,
          // We transform because the input is absolutely positioned but we have
          // rendered it **after** the button. This pulls it back to sit on top
          // of the button.
          transform: "translateX(-100%)"
        }
      }
    );
  }
);
il.displayName = sl;
function Kv(e) {
  return typeof e == "function";
}
function ht(e) {
  return e === "indeterminate";
}
function cl(e) {
  return ht(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
const jv = ["top", "right", "bottom", "left"], mt = Math.min, De = Math.max, pr = Math.round, qn = Math.floor, Xe = (e) => ({
  x: e,
  y: e
}), qv = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Ko(e, t, n) {
  return De(e, mt(t, n));
}
function st(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function it(e) {
  return e.split("-")[0];
}
function en(e) {
  return e.split("-")[1];
}
function Ga(e) {
  return e === "x" ? "y" : "x";
}
function Ua(e) {
  return e === "y" ? "height" : "width";
}
function je(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function za(e) {
  return Ga(je(e));
}
function Xv(e, t, n) {
  n === void 0 && (n = !1);
  const r = en(e), o = za(e), a = Ua(o);
  let s = o === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
  return t.reference[a] > t.floating[a] && (s = hr(s)), [s, hr(s)];
}
function Zv(e) {
  const t = hr(e);
  return [jo(e), t, jo(t)];
}
function jo(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const ui = ["left", "right"], di = ["right", "left"], Qv = ["top", "bottom"], Jv = ["bottom", "top"];
function eg(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? di : ui : t ? ui : di;
    case "left":
    case "right":
      return t ? Qv : Jv;
    default:
      return [];
  }
}
function tg(e, t, n, r) {
  const o = en(e);
  let a = eg(it(e), n === "start", r);
  return o && (a = a.map((s) => s + "-" + o), t && (a = a.concat(a.map(jo)))), a;
}
function hr(e) {
  const t = it(e);
  return qv[t] + e.slice(t.length);
}
function ng(e) {
  return {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    ...e
  };
}
function ll(e) {
  return typeof e != "number" ? ng(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function mr(e) {
  const {
    x: t,
    y: n,
    width: r,
    height: o
  } = e;
  return {
    width: r,
    height: o,
    top: n,
    left: t,
    right: t + r,
    bottom: n + o,
    x: t,
    y: n
  };
}
function fi(e, t, n) {
  let {
    reference: r,
    floating: o
  } = e;
  const a = je(t), s = za(t), i = Ua(s), c = it(t), u = a === "y", d = r.x + r.width / 2 - o.width / 2, f = r.y + r.height / 2 - o.height / 2, h = r[i] / 2 - o[i] / 2;
  let m;
  switch (c) {
    case "top":
      m = {
        x: d,
        y: r.y - o.height
      };
      break;
    case "bottom":
      m = {
        x: d,
        y: r.y + r.height
      };
      break;
    case "right":
      m = {
        x: r.x + r.width,
        y: f
      };
      break;
    case "left":
      m = {
        x: r.x - o.width,
        y: f
      };
      break;
    default:
      m = {
        x: r.x,
        y: r.y
      };
  }
  switch (en(t)) {
    case "start":
      m[s] -= h * (n && u ? -1 : 1);
      break;
    case "end":
      m[s] += h * (n && u ? -1 : 1);
      break;
  }
  return m;
}
async function rg(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: r,
    y: o,
    platform: a,
    rects: s,
    elements: i,
    strategy: c
  } = e, {
    boundary: u = "clippingAncestors",
    rootBoundary: d = "viewport",
    elementContext: f = "floating",
    altBoundary: h = !1,
    padding: m = 0
  } = st(t, e), g = ll(m), y = i[h ? f === "floating" ? "reference" : "floating" : f], w = mr(await a.getClippingRect({
    element: (n = await (a.isElement == null ? void 0 : a.isElement(y))) == null || n ? y : y.contextElement || await (a.getDocumentElement == null ? void 0 : a.getDocumentElement(i.floating)),
    boundary: u,
    rootBoundary: d,
    strategy: c
  })), b = f === "floating" ? {
    x: r,
    y: o,
    width: s.floating.width,
    height: s.floating.height
  } : s.reference, C = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(i.floating)), S = await (a.isElement == null ? void 0 : a.isElement(C)) ? await (a.getScale == null ? void 0 : a.getScale(C)) || {
    x: 1,
    y: 1
  } : {
    x: 1,
    y: 1
  }, x = mr(a.convertOffsetParentRelativeRectToViewportRelativeRect ? await a.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: i,
    rect: b,
    offsetParent: C,
    strategy: c
  }) : b);
  return {
    top: (w.top - x.top + g.top) / S.y,
    bottom: (x.bottom - w.bottom + g.bottom) / S.y,
    left: (w.left - x.left + g.left) / S.x,
    right: (x.right - w.right + g.right) / S.x
  };
}
const og = 50, ag = async (e, t, n) => {
  const {
    placement: r = "bottom",
    strategy: o = "absolute",
    middleware: a = [],
    platform: s
  } = n, i = s.detectOverflow ? s : {
    ...s,
    detectOverflow: rg
  }, c = await (s.isRTL == null ? void 0 : s.isRTL(t));
  let u = await s.getElementRects({
    reference: e,
    floating: t,
    strategy: o
  }), {
    x: d,
    y: f
  } = fi(u, r, c), h = r, m = 0;
  const g = {};
  for (let v = 0; v < a.length; v++) {
    const y = a[v];
    if (!y)
      continue;
    const {
      name: w,
      fn: b
    } = y, {
      x: C,
      y: S,
      data: x,
      reset: P
    } = await b({
      x: d,
      y: f,
      initialPlacement: r,
      placement: h,
      strategy: o,
      middlewareData: g,
      rects: u,
      platform: i,
      elements: {
        reference: e,
        floating: t
      }
    });
    d = C ?? d, f = S ?? f, g[w] = {
      ...g[w],
      ...x
    }, P && m < og && (m++, typeof P == "object" && (P.placement && (h = P.placement), P.rects && (u = P.rects === !0 ? await s.getElementRects({
      reference: e,
      floating: t,
      strategy: o
    }) : P.rects), {
      x: d,
      y: f
    } = fi(u, h, c)), v = -1);
  }
  return {
    x: d,
    y: f,
    placement: h,
    strategy: o,
    middlewareData: g
  };
}, sg = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      x: n,
      y: r,
      placement: o,
      rects: a,
      platform: s,
      elements: i,
      middlewareData: c
    } = t, {
      element: u,
      padding: d = 0
    } = st(e, t) || {};
    if (u == null)
      return {};
    const f = ll(d), h = {
      x: n,
      y: r
    }, m = za(o), g = Ua(m), v = await s.getDimensions(u), y = m === "y", w = y ? "top" : "left", b = y ? "bottom" : "right", C = y ? "clientHeight" : "clientWidth", S = a.reference[g] + a.reference[m] - h[m] - a.floating[g], x = h[m] - a.reference[m], P = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(u));
    let E = P ? P[C] : 0;
    (!E || !await (s.isElement == null ? void 0 : s.isElement(P))) && (E = i.floating[C] || a.floating[g]);
    const T = S / 2 - x / 2, D = E / 2 - v[g] / 2 - 1, O = mt(f[w], D), R = mt(f[b], D), I = O, L = E - v[g] - R, _ = E / 2 - v[g] / 2 + T, Y = Ko(I, _, L), W = !c.arrow && en(o) != null && _ !== Y && a.reference[g] / 2 - (_ < I ? O : R) - v[g] / 2 < 0, G = W ? _ < I ? _ - I : _ - L : 0;
    return {
      [m]: h[m] + G,
      data: {
        [m]: Y,
        centerOffset: _ - Y - G,
        ...W && {
          alignmentOffset: G
        }
      },
      reset: W
    };
  }
}), ig = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var n, r;
      const {
        placement: o,
        middlewareData: a,
        rects: s,
        initialPlacement: i,
        platform: c,
        elements: u
      } = t, {
        mainAxis: d = !0,
        crossAxis: f = !0,
        fallbackPlacements: h,
        fallbackStrategy: m = "bestFit",
        fallbackAxisSideDirection: g = "none",
        flipAlignment: v = !0,
        ...y
      } = st(e, t);
      if ((n = a.arrow) != null && n.alignmentOffset)
        return {};
      const w = it(o), b = je(i), C = it(i) === i, S = await (c.isRTL == null ? void 0 : c.isRTL(u.floating)), x = h || (C || !v ? [hr(i)] : Zv(i)), P = g !== "none";
      !h && P && x.push(...tg(i, v, g, S));
      const E = [i, ...x], T = await c.detectOverflow(t, y), D = [];
      let O = ((r = a.flip) == null ? void 0 : r.overflows) || [];
      if (d && D.push(T[w]), f) {
        const _ = Xv(o, s, S);
        D.push(T[_[0]], T[_[1]]);
      }
      if (O = [...O, {
        placement: o,
        overflows: D
      }], !D.every((_) => _ <= 0)) {
        var R, I;
        const _ = (((R = a.flip) == null ? void 0 : R.index) || 0) + 1, Y = E[_];
        if (Y && (!(f === "alignment" ? b !== je(Y) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        O.every(($) => je($.placement) === b ? $.overflows[0] > 0 : !0)))
          return {
            data: {
              index: _,
              overflows: O
            },
            reset: {
              placement: Y
            }
          };
        let W = (I = O.filter((G) => G.overflows[0] <= 0).sort((G, $) => G.overflows[1] - $.overflows[1])[0]) == null ? void 0 : I.placement;
        if (!W)
          switch (m) {
            case "bestFit": {
              var L;
              const G = (L = O.filter(($) => {
                if (P) {
                  const N = je($.placement);
                  return N === b || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  N === "y";
                }
                return !0;
              }).map(($) => [$.placement, $.overflows.filter((N) => N > 0).reduce((N, K) => N + K, 0)]).sort(($, N) => $[1] - N[1])[0]) == null ? void 0 : L[0];
              G && (W = G);
              break;
            }
            case "initialPlacement":
              W = i;
              break;
          }
        if (o !== W)
          return {
            reset: {
              placement: W
            }
          };
      }
      return {};
    }
  };
};
function pi(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function hi(e) {
  return jv.some((t) => e[t] >= 0);
}
const cg = function(e) {
  return e === void 0 && (e = {}), {
    name: "hide",
    options: e,
    async fn(t) {
      const {
        rects: n,
        platform: r
      } = t, {
        strategy: o = "referenceHidden",
        ...a
      } = st(e, t);
      switch (o) {
        case "referenceHidden": {
          const s = await r.detectOverflow(t, {
            ...a,
            elementContext: "reference"
          }), i = pi(s, n.reference);
          return {
            data: {
              referenceHiddenOffsets: i,
              referenceHidden: hi(i)
            }
          };
        }
        case "escaped": {
          const s = await r.detectOverflow(t, {
            ...a,
            altBoundary: !0
          }), i = pi(s, n.floating);
          return {
            data: {
              escapedOffsets: i,
              escaped: hi(i)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, ul = /* @__PURE__ */ new Set(["left", "top"]);
async function lg(e, t) {
  const {
    placement: n,
    platform: r,
    elements: o
  } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(o.floating)), s = it(n), i = en(n), c = je(n) === "y", u = ul.has(s) ? -1 : 1, d = a && c ? -1 : 1, f = st(t, e);
  let {
    mainAxis: h,
    crossAxis: m,
    alignmentAxis: g
  } = typeof f == "number" ? {
    mainAxis: f,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: f.mainAxis || 0,
    crossAxis: f.crossAxis || 0,
    alignmentAxis: f.alignmentAxis
  };
  return i && typeof g == "number" && (m = i === "end" ? g * -1 : g), c ? {
    x: m * d,
    y: h * u
  } : {
    x: h * u,
    y: m * d
  };
}
const ug = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var n, r;
      const {
        x: o,
        y: a,
        placement: s,
        middlewareData: i
      } = t, c = await lg(t, e);
      return s === ((n = i.offset) == null ? void 0 : n.placement) && (r = i.arrow) != null && r.alignmentOffset ? {} : {
        x: o + c.x,
        y: a + c.y,
        data: {
          ...c,
          placement: s
        }
      };
    }
  };
}, dg = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(t) {
      const {
        x: n,
        y: r,
        placement: o,
        platform: a
      } = t, {
        mainAxis: s = !0,
        crossAxis: i = !1,
        limiter: c = {
          fn: (w) => {
            let {
              x: b,
              y: C
            } = w;
            return {
              x: b,
              y: C
            };
          }
        },
        ...u
      } = st(e, t), d = {
        x: n,
        y: r
      }, f = await a.detectOverflow(t, u), h = je(it(o)), m = Ga(h);
      let g = d[m], v = d[h];
      if (s) {
        const w = m === "y" ? "top" : "left", b = m === "y" ? "bottom" : "right", C = g + f[w], S = g - f[b];
        g = Ko(C, g, S);
      }
      if (i) {
        const w = h === "y" ? "top" : "left", b = h === "y" ? "bottom" : "right", C = v + f[w], S = v - f[b];
        v = Ko(C, v, S);
      }
      const y = c.fn({
        ...t,
        [m]: g,
        [h]: v
      });
      return {
        ...y,
        data: {
          x: y.x - n,
          y: y.y - r,
          enabled: {
            [m]: s,
            [h]: i
          }
        }
      };
    }
  };
}, fg = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      const {
        x: n,
        y: r,
        placement: o,
        rects: a,
        middlewareData: s
      } = t, {
        offset: i = 0,
        mainAxis: c = !0,
        crossAxis: u = !0
      } = st(e, t), d = {
        x: n,
        y: r
      }, f = je(o), h = Ga(f);
      let m = d[h], g = d[f];
      const v = st(i, t), y = typeof v == "number" ? {
        mainAxis: v,
        crossAxis: 0
      } : {
        mainAxis: 0,
        crossAxis: 0,
        ...v
      };
      if (c) {
        const C = h === "y" ? "height" : "width", S = a.reference[h] - a.floating[C] + y.mainAxis, x = a.reference[h] + a.reference[C] - y.mainAxis;
        m < S ? m = S : m > x && (m = x);
      }
      if (u) {
        var w, b;
        const C = h === "y" ? "width" : "height", S = ul.has(it(o)), x = a.reference[f] - a.floating[C] + (S && ((w = s.offset) == null ? void 0 : w[f]) || 0) + (S ? 0 : y.crossAxis), P = a.reference[f] + a.reference[C] + (S ? 0 : ((b = s.offset) == null ? void 0 : b[f]) || 0) - (S ? y.crossAxis : 0);
        g < x ? g = x : g > P && (g = P);
      }
      return {
        [h]: m,
        [f]: g
      };
    }
  };
}, pg = function(e) {
  return e === void 0 && (e = {}), {
    name: "size",
    options: e,
    async fn(t) {
      var n, r;
      const {
        placement: o,
        rects: a,
        platform: s,
        elements: i
      } = t, {
        apply: c = () => {
        },
        ...u
      } = st(e, t), d = await s.detectOverflow(t, u), f = it(o), h = en(o), m = je(o) === "y", {
        width: g,
        height: v
      } = a.floating;
      let y, w;
      f === "top" || f === "bottom" ? (y = f, w = h === (await (s.isRTL == null ? void 0 : s.isRTL(i.floating)) ? "start" : "end") ? "left" : "right") : (w = f, y = h === "end" ? "top" : "bottom");
      const b = v - d.top - d.bottom, C = g - d.left - d.right, S = mt(v - d[y], b), x = mt(g - d[w], C), P = !t.middlewareData.shift;
      let E = S, T = x;
      if ((n = t.middlewareData.shift) != null && n.enabled.x && (T = C), (r = t.middlewareData.shift) != null && r.enabled.y && (E = b), P && !h) {
        const O = De(d.left, 0), R = De(d.right, 0), I = De(d.top, 0), L = De(d.bottom, 0);
        m ? T = g - 2 * (O !== 0 || R !== 0 ? O + R : De(d.left, d.right)) : E = v - 2 * (I !== 0 || L !== 0 ? I + L : De(d.top, d.bottom));
      }
      await c({
        ...t,
        availableWidth: T,
        availableHeight: E
      });
      const D = await s.getDimensions(i.floating);
      return g !== D.width || v !== D.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Vr() {
  return typeof window < "u";
}
function tn(e) {
  return dl(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Ne(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Qe(e) {
  var t;
  return (t = (dl(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function dl(e) {
  return Vr() ? e instanceof Node || e instanceof Ne(e).Node : !1;
}
function He(e) {
  return Vr() ? e instanceof Element || e instanceof Ne(e).Element : !1;
}
function ut(e) {
  return Vr() ? e instanceof HTMLElement || e instanceof Ne(e).HTMLElement : !1;
}
function mi(e) {
  return !Vr() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Ne(e).ShadowRoot;
}
function Rn(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: r,
    display: o
  } = Ye(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && o !== "inline" && o !== "contents";
}
function hg(e) {
  return /^(table|td|th)$/.test(tn(e));
}
function Br(e) {
  try {
    if (e.matches(":popover-open"))
      return !0;
  } catch {
  }
  try {
    return e.matches(":modal");
  } catch {
    return !1;
  }
}
const mg = /transform|translate|scale|rotate|perspective|filter/, vg = /paint|layout|strict|content/, Mt = (e) => !!e && e !== "none";
let Do;
function Ka(e) {
  const t = He(e) ? Ye(e) : e;
  return Mt(t.transform) || Mt(t.translate) || Mt(t.scale) || Mt(t.rotate) || Mt(t.perspective) || !ja() && (Mt(t.backdropFilter) || Mt(t.filter)) || mg.test(t.willChange || "") || vg.test(t.contain || "");
}
function gg(e) {
  let t = vt(e);
  for (; ut(t) && !zt(t); ) {
    if (Ka(t))
      return t;
    if (Br(t))
      return null;
    t = vt(t);
  }
  return null;
}
function ja() {
  return Do == null && (Do = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Do;
}
function zt(e) {
  return /^(html|body|#document)$/.test(tn(e));
}
function Ye(e) {
  return Ne(e).getComputedStyle(e);
}
function Hr(e) {
  return He(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function vt(e) {
  if (tn(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    mi(e) && e.host || // Fallback.
    Qe(e)
  );
  return mi(t) ? t.host : t;
}
function fl(e) {
  const t = vt(e);
  return zt(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : ut(t) && Rn(t) ? t : fl(t);
}
function gn(e, t, n) {
  var r;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const o = fl(e), a = o === ((r = e.ownerDocument) == null ? void 0 : r.body), s = Ne(o);
  if (a) {
    const i = qo(s);
    return t.concat(s, s.visualViewport || [], Rn(o) ? o : [], i && n ? gn(i) : []);
  } else
    return t.concat(o, gn(o, [], n));
}
function qo(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function pl(e) {
  const t = Ye(e);
  let n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0;
  const o = ut(e), a = o ? e.offsetWidth : n, s = o ? e.offsetHeight : r, i = pr(n) !== a || pr(r) !== s;
  return i && (n = a, r = s), {
    width: n,
    height: r,
    $: i
  };
}
function qa(e) {
  return He(e) ? e : e.contextElement;
}
function Gt(e) {
  const t = qa(e);
  if (!ut(t))
    return Xe(1);
  const n = t.getBoundingClientRect(), {
    width: r,
    height: o,
    $: a
  } = pl(t);
  let s = (a ? pr(n.width) : n.width) / r, i = (a ? pr(n.height) : n.height) / o;
  return (!s || !Number.isFinite(s)) && (s = 1), (!i || !Number.isFinite(i)) && (i = 1), {
    x: s,
    y: i
  };
}
const yg = /* @__PURE__ */ Xe(0);
function hl(e) {
  const t = Ne(e);
  return !ja() || !t.visualViewport ? yg : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function bg(e, t, n) {
  return t === void 0 && (t = !1), !n || t && n !== Ne(e) ? !1 : t;
}
function _t(e, t, n, r) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const o = e.getBoundingClientRect(), a = qa(e);
  let s = Xe(1);
  t && (r ? He(r) && (s = Gt(r)) : s = Gt(e));
  const i = bg(a, n, r) ? hl(a) : Xe(0);
  let c = (o.left + i.x) / s.x, u = (o.top + i.y) / s.y, d = o.width / s.x, f = o.height / s.y;
  if (a) {
    const h = Ne(a), m = r && He(r) ? Ne(r) : r;
    let g = h, v = qo(g);
    for (; v && r && m !== g; ) {
      const y = Gt(v), w = v.getBoundingClientRect(), b = Ye(v), C = w.left + (v.clientLeft + parseFloat(b.paddingLeft)) * y.x, S = w.top + (v.clientTop + parseFloat(b.paddingTop)) * y.y;
      c *= y.x, u *= y.y, d *= y.x, f *= y.y, c += C, u += S, g = Ne(v), v = qo(g);
    }
  }
  return mr({
    width: d,
    height: f,
    x: c,
    y: u
  });
}
function Yr(e, t) {
  const n = Hr(e).scrollLeft;
  return t ? t.left + n : _t(Qe(e)).left + n;
}
function ml(e, t) {
  const n = e.getBoundingClientRect(), r = n.left + t.scrollLeft - Yr(e, n), o = n.top + t.scrollTop;
  return {
    x: r,
    y: o
  };
}
function wg(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: r,
    strategy: o
  } = e;
  const a = o === "fixed", s = Qe(r), i = t ? Br(t.floating) : !1;
  if (r === s || i && a)
    return n;
  let c = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = Xe(1);
  const d = Xe(0), f = ut(r);
  if ((f || !f && !a) && ((tn(r) !== "body" || Rn(s)) && (c = Hr(r)), f)) {
    const m = _t(r);
    u = Gt(r), d.x = m.x + r.clientLeft, d.y = m.y + r.clientTop;
  }
  const h = s && !f && !a ? ml(s, c) : Xe(0);
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - c.scrollLeft * u.x + d.x + h.x,
    y: n.y * u.y - c.scrollTop * u.y + d.y + h.y
  };
}
function Cg(e) {
  return Array.from(e.getClientRects());
}
function Sg(e) {
  const t = Qe(e), n = Hr(e), r = e.ownerDocument.body, o = De(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth), a = De(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
  let s = -n.scrollLeft + Yr(e);
  const i = -n.scrollTop;
  return Ye(r).direction === "rtl" && (s += De(t.clientWidth, r.clientWidth) - o), {
    width: o,
    height: a,
    x: s,
    y: i
  };
}
const vi = 25;
function xg(e, t) {
  const n = Ne(e), r = Qe(e), o = n.visualViewport;
  let a = r.clientWidth, s = r.clientHeight, i = 0, c = 0;
  if (o) {
    a = o.width, s = o.height;
    const d = ja();
    (!d || d && t === "fixed") && (i = o.offsetLeft, c = o.offsetTop);
  }
  const u = Yr(r);
  if (u <= 0) {
    const d = r.ownerDocument, f = d.body, h = getComputedStyle(f), m = d.compatMode === "CSS1Compat" && parseFloat(h.marginLeft) + parseFloat(h.marginRight) || 0, g = Math.abs(r.clientWidth - f.clientWidth - m);
    g <= vi && (a -= g);
  } else u <= vi && (a += u);
  return {
    width: a,
    height: s,
    x: i,
    y: c
  };
}
function Pg(e, t) {
  const n = _t(e, !0, t === "fixed"), r = n.top + e.clientTop, o = n.left + e.clientLeft, a = ut(e) ? Gt(e) : Xe(1), s = e.clientWidth * a.x, i = e.clientHeight * a.y, c = o * a.x, u = r * a.y;
  return {
    width: s,
    height: i,
    x: c,
    y: u
  };
}
function gi(e, t, n) {
  let r;
  if (t === "viewport")
    r = xg(e, n);
  else if (t === "document")
    r = Sg(Qe(e));
  else if (He(t))
    r = Pg(t, n);
  else {
    const o = hl(e);
    r = {
      x: t.x - o.x,
      y: t.y - o.y,
      width: t.width,
      height: t.height
    };
  }
  return mr(r);
}
function vl(e, t) {
  const n = vt(e);
  return n === t || !He(n) || zt(n) ? !1 : Ye(n).position === "fixed" || vl(n, t);
}
function Eg(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let r = gn(e, [], !1).filter((i) => He(i) && tn(i) !== "body"), o = null;
  const a = Ye(e).position === "fixed";
  let s = a ? vt(e) : e;
  for (; He(s) && !zt(s); ) {
    const i = Ye(s), c = Ka(s);
    !c && i.position === "fixed" && (o = null), (a ? !c && !o : !c && i.position === "static" && !!o && (o.position === "absolute" || o.position === "fixed") || Rn(s) && !c && vl(e, s)) ? r = r.filter((d) => d !== s) : o = i, s = vt(s);
  }
  return t.set(e, r), r;
}
function Mg(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: r,
    strategy: o
  } = e;
  const s = [...n === "clippingAncestors" ? Br(t) ? [] : Eg(t, this._c) : [].concat(n), r], i = gi(t, s[0], o);
  let c = i.top, u = i.right, d = i.bottom, f = i.left;
  for (let h = 1; h < s.length; h++) {
    const m = gi(t, s[h], o);
    c = De(m.top, c), u = mt(m.right, u), d = mt(m.bottom, d), f = De(m.left, f);
  }
  return {
    width: u - f,
    height: d - c,
    x: f,
    y: c
  };
}
function kg(e) {
  const {
    width: t,
    height: n
  } = pl(e);
  return {
    width: t,
    height: n
  };
}
function Rg(e, t, n) {
  const r = ut(t), o = Qe(t), a = n === "fixed", s = _t(e, !0, a, t);
  let i = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const c = Xe(0);
  function u() {
    c.x = Yr(o);
  }
  if (r || !r && !a)
    if ((tn(t) !== "body" || Rn(o)) && (i = Hr(t)), r) {
      const m = _t(t, !0, a, t);
      c.x = m.x + t.clientLeft, c.y = m.y + t.clientTop;
    } else o && u();
  a && !r && o && u();
  const d = o && !r && !a ? ml(o, i) : Xe(0), f = s.left + i.scrollLeft - c.x - d.x, h = s.top + i.scrollTop - c.y - d.y;
  return {
    x: f,
    y: h,
    width: s.width,
    height: s.height
  };
}
function No(e) {
  return Ye(e).position === "static";
}
function yi(e, t) {
  if (!ut(e) || Ye(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return Qe(e) === n && (n = n.ownerDocument.body), n;
}
function gl(e, t) {
  const n = Ne(e);
  if (Br(e))
    return n;
  if (!ut(e)) {
    let o = vt(e);
    for (; o && !zt(o); ) {
      if (He(o) && !No(o))
        return o;
      o = vt(o);
    }
    return n;
  }
  let r = yi(e, t);
  for (; r && hg(r) && No(r); )
    r = yi(r, t);
  return r && zt(r) && No(r) && !Ka(r) ? n : r || gg(e) || n;
}
const _g = async function(e) {
  const t = this.getOffsetParent || gl, n = this.getDimensions, r = await n(e.floating);
  return {
    reference: Rg(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: r.width,
      height: r.height
    }
  };
};
function Tg(e) {
  return Ye(e).direction === "rtl";
}
const Dg = {
  convertOffsetParentRelativeRectToViewportRelativeRect: wg,
  getDocumentElement: Qe,
  getClippingRect: Mg,
  getOffsetParent: gl,
  getElementRects: _g,
  getClientRects: Cg,
  getDimensions: kg,
  getScale: Gt,
  isElement: He,
  isRTL: Tg
};
function yl(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Ng(e, t) {
  let n = null, r;
  const o = Qe(e);
  function a() {
    var i;
    clearTimeout(r), (i = n) == null || i.disconnect(), n = null;
  }
  function s(i, c) {
    i === void 0 && (i = !1), c === void 0 && (c = 1), a();
    const u = e.getBoundingClientRect(), {
      left: d,
      top: f,
      width: h,
      height: m
    } = u;
    if (i || t(), !h || !m)
      return;
    const g = qn(f), v = qn(o.clientWidth - (d + h)), y = qn(o.clientHeight - (f + m)), w = qn(d), C = {
      rootMargin: -g + "px " + -v + "px " + -y + "px " + -w + "px",
      threshold: De(0, mt(1, c)) || 1
    };
    let S = !0;
    function x(P) {
      const E = P[0].intersectionRatio;
      if (E !== c) {
        if (!S)
          return s();
        E ? s(!1, E) : r = setTimeout(() => {
          s(!1, 1e-7);
        }, 1e3);
      }
      E === 1 && !yl(u, e.getBoundingClientRect()) && s(), S = !1;
    }
    try {
      n = new IntersectionObserver(x, {
        ...C,
        // Handle <iframe>s
        root: o.ownerDocument
      });
    } catch {
      n = new IntersectionObserver(x, C);
    }
    n.observe(e);
  }
  return s(!0), a;
}
function Og(e, t, n, r) {
  r === void 0 && (r = {});
  const {
    ancestorScroll: o = !0,
    ancestorResize: a = !0,
    elementResize: s = typeof ResizeObserver == "function",
    layoutShift: i = typeof IntersectionObserver == "function",
    animationFrame: c = !1
  } = r, u = qa(e), d = o || a ? [...u ? gn(u) : [], ...t ? gn(t) : []] : [];
  d.forEach((w) => {
    o && w.addEventListener("scroll", n, {
      passive: !0
    }), a && w.addEventListener("resize", n);
  });
  const f = u && i ? Ng(u, n) : null;
  let h = -1, m = null;
  s && (m = new ResizeObserver((w) => {
    let [b] = w;
    b && b.target === u && m && t && (m.unobserve(t), cancelAnimationFrame(h), h = requestAnimationFrame(() => {
      var C;
      (C = m) == null || C.observe(t);
    })), n();
  }), u && !c && m.observe(u), t && m.observe(t));
  let g, v = c ? _t(e) : null;
  c && y();
  function y() {
    const w = _t(e);
    v && !yl(v, w) && n(), v = w, g = requestAnimationFrame(y);
  }
  return n(), () => {
    var w;
    d.forEach((b) => {
      o && b.removeEventListener("scroll", n), a && b.removeEventListener("resize", n);
    }), f?.(), (w = m) == null || w.disconnect(), m = null, c && cancelAnimationFrame(g);
  };
}
const Ag = ug, Ig = dg, Fg = ig, Lg = pg, $g = cg, bi = sg, Wg = fg, Vg = (e, t, n) => {
  const r = /* @__PURE__ */ new Map(), o = {
    platform: Dg,
    ...n
  }, a = {
    ...o.platform,
    _c: r
  };
  return ag(e, t, {
    ...o,
    platform: a
  });
};
var Bg = typeof document < "u", Hg = function() {
}, tr = Bg ? Tr : Hg;
function vr(e, t) {
  if (e === t)
    return !0;
  if (typeof e != typeof t)
    return !1;
  if (typeof e == "function" && e.toString() === t.toString())
    return !0;
  let n, r, o;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (n = e.length, n !== t.length) return !1;
      for (r = n; r-- !== 0; )
        if (!vr(e[r], t[r]))
          return !1;
      return !0;
    }
    if (o = Object.keys(e), n = o.length, n !== Object.keys(t).length)
      return !1;
    for (r = n; r-- !== 0; )
      if (!{}.hasOwnProperty.call(t, o[r]))
        return !1;
    for (r = n; r-- !== 0; ) {
      const a = o[r];
      if (!(a === "_owner" && e.$$typeof) && !vr(e[a], t[a]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function bl(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function wi(e, t) {
  const n = bl(e);
  return Math.round(t * n) / n;
}
function Oo(e) {
  const t = l.useRef(e);
  return tr(() => {
    t.current = e;
  }), t;
}
function Yg(e) {
  e === void 0 && (e = {});
  const {
    placement: t = "bottom",
    strategy: n = "absolute",
    middleware: r = [],
    platform: o,
    elements: {
      reference: a,
      floating: s
    } = {},
    transform: i = !0,
    whileElementsMounted: c,
    open: u
  } = e, [d, f] = l.useState({
    x: 0,
    y: 0,
    strategy: n,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [h, m] = l.useState(r);
  vr(h, r) || m(r);
  const [g, v] = l.useState(null), [y, w] = l.useState(null), b = l.useCallback(($) => {
    $ !== P.current && (P.current = $, v($));
  }, []), C = l.useCallback(($) => {
    $ !== E.current && (E.current = $, w($));
  }, []), S = a || g, x = s || y, P = l.useRef(null), E = l.useRef(null), T = l.useRef(d), D = c != null, O = Oo(c), R = Oo(o), I = Oo(u), L = l.useCallback(() => {
    if (!P.current || !E.current)
      return;
    const $ = {
      placement: t,
      strategy: n,
      middleware: h
    };
    R.current && ($.platform = R.current), Vg(P.current, E.current, $).then((N) => {
      const K = {
        ...N,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: I.current !== !1
      };
      _.current && !vr(T.current, K) && (T.current = K, Qt.flushSync(() => {
        f(K);
      }));
    });
  }, [h, t, n, R, I]);
  tr(() => {
    u === !1 && T.current.isPositioned && (T.current.isPositioned = !1, f(($) => ({
      ...$,
      isPositioned: !1
    })));
  }, [u]);
  const _ = l.useRef(!1);
  tr(() => (_.current = !0, () => {
    _.current = !1;
  }), []), tr(() => {
    if (S && (P.current = S), x && (E.current = x), S && x) {
      if (O.current)
        return O.current(S, x, L);
      L();
    }
  }, [S, x, L, O, D]);
  const Y = l.useMemo(() => ({
    reference: P,
    floating: E,
    setReference: b,
    setFloating: C
  }), [b, C]), W = l.useMemo(() => ({
    reference: S,
    floating: x
  }), [S, x]), G = l.useMemo(() => {
    const $ = {
      position: n,
      left: 0,
      top: 0
    };
    if (!W.floating)
      return $;
    const N = wi(W.floating, d.x), K = wi(W.floating, d.y);
    return i ? {
      ...$,
      transform: "translate(" + N + "px, " + K + "px)",
      ...bl(W.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: n,
      left: N,
      top: K
    };
  }, [n, i, W.floating, d.x, d.y]);
  return l.useMemo(() => ({
    ...d,
    update: L,
    refs: Y,
    elements: W,
    floatingStyles: G
  }), [d, L, Y, W, G]);
}
const Gg = (e) => {
  function t(n) {
    return {}.hasOwnProperty.call(n, "current");
  }
  return {
    name: "arrow",
    options: e,
    fn(n) {
      const {
        element: r,
        padding: o
      } = typeof e == "function" ? e(n) : e;
      return r && t(r) ? r.current != null ? bi({
        element: r.current,
        padding: o
      }).fn(n) : {} : r ? bi({
        element: r,
        padding: o
      }).fn(n) : {};
    }
  };
}, Ug = (e, t) => {
  const n = Ag(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, zg = (e, t) => {
  const n = Ig(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Kg = (e, t) => ({
  fn: Wg(e).fn,
  options: [e, t]
}), jg = (e, t) => {
  const n = Fg(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, qg = (e, t) => {
  const n = Lg(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Xg = (e, t) => {
  const n = $g(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Zg = (e, t) => {
  const n = Gg(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
};
var Qg = "Arrow", wl = l.forwardRef((e, t) => {
  const { children: n, width: r = 10, height: o = 5, ...a } = e;
  return /* @__PURE__ */ p(
    A.svg,
    {
      ...a,
      ref: t,
      width: r,
      height: o,
      viewBox: "0 0 30 10",
      preserveAspectRatio: "none",
      children: e.asChild ? n : /* @__PURE__ */ p("polygon", { points: "0,0 30,0 15,10" })
    }
  );
});
wl.displayName = Qg;
var Jg = wl, Xa = "Popper", [Cl, Je] = ae(Xa), [ey, Sl] = Cl(Xa), xl = (e) => {
  const { __scopePopper: t, children: n } = e, [r, o] = l.useState(null), [a, s] = l.useState(void 0);
  return /* @__PURE__ */ p(
    ey,
    {
      scope: t,
      anchor: r,
      onAnchorChange: o,
      placementState: a,
      setPlacementState: s,
      children: n
    }
  );
};
xl.displayName = Xa;
var Pl = "PopperAnchor", El = l.forwardRef(
  (e, t) => {
    const { __scopePopper: n, virtualRef: r, ...o } = e, a = Sl(Pl, n), s = l.useRef(null), i = a.onAnchorChange, c = l.useCallback(
      (g) => {
        s.current = g, g && i(g);
      },
      [i]
    ), u = B(t, c), d = l.useRef(null);
    l.useEffect(() => {
      if (!r)
        return;
      const g = d.current;
      d.current = r.current, g !== d.current && i(d.current);
    });
    const f = a.placementState && Qa(a.placementState), h = f?.[0], m = f?.[1];
    return r ? null : /* @__PURE__ */ p(
      A.div,
      {
        "data-radix-popper-side": h,
        "data-radix-popper-align": m,
        ...o,
        ref: u
      }
    );
  }
);
El.displayName = Pl;
var Za = "PopperContent", [ty, ny] = Cl(Za), Ml = l.forwardRef(
  (e, t) => {
    const {
      __scopePopper: n,
      side: r = "bottom",
      sideOffset: o = 0,
      align: a = "center",
      alignOffset: s = 0,
      arrowPadding: i = 0,
      avoidCollisions: c = !0,
      collisionBoundary: u = [],
      collisionPadding: d = 0,
      sticky: f = "partial",
      hideWhenDetached: h = !1,
      updatePositionStrategy: m = "optimized",
      onPlaced: g,
      ...v
    } = e, y = Sl(Za, n), [w, b] = l.useState(null), C = B(t, b), [S, x] = l.useState(null), P = kn(S), E = P?.width ?? 0, T = P?.height ?? 0, D = r + (a !== "center" ? "-" + a : ""), O = typeof d == "number" ? d : { top: 0, right: 0, bottom: 0, left: 0, ...d }, R = Array.isArray(u) ? u : [u], I = R.length > 0, L = {
      padding: O,
      boundary: R.filter(oy),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: I
    }, { refs: _, floatingStyles: Y, placement: W, isPositioned: G, middlewareData: $ } = Yg({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: D,
      whileElementsMounted: (...te) => Og(...te, {
        animationFrame: m === "always"
      }),
      elements: {
        reference: y.anchor
      },
      middleware: [
        Ug({ mainAxis: o + T, alignmentAxis: s }),
        c && zg({
          mainAxis: !0,
          crossAxis: !1,
          limiter: f === "partial" ? Kg() : void 0,
          ...L
        }),
        c && jg({ ...L }),
        qg({
          ...L,
          apply: ({ elements: te, rects: ve, availableWidth: Q, availableHeight: oe }) => {
            const { width: de, height: $e } = ve.reference, Me = te.floating.style;
            Me.setProperty("--radix-popper-available-width", `${Q}px`), Me.setProperty("--radix-popper-available-height", `${oe}px`), Me.setProperty("--radix-popper-anchor-width", `${de}px`), Me.setProperty("--radix-popper-anchor-height", `${$e}px`);
          }
        }),
        S && Zg({ element: S, padding: i }),
        ay({ arrowWidth: E, arrowHeight: T }),
        h && Xg({
          strategy: "referenceHidden",
          ...L,
          // `hide` detects whether the anchor (reference) is clipped, so when
          // no explicit `collisionBoundary` is set we fall back to Floating
          // UI's default clipping ancestors (e.g. a scrollable menu). This
          // lets an occluded submenu hide once its anchor scrolls out of view
          // (#3237). The collision/size middlewares deliberately keep the
          // viewport-based default to avoid clamping content rendered inside
          // transformed or overflow-clipping portal containers.
          boundary: I ? L.boundary : void 0
        })
      ]
    }), N = y.setPlacementState;
    ue(() => (N(W), () => {
      N(void 0);
    }), [W, N]);
    const [K, X] = Qa(W), se = le(g);
    ue(() => {
      G && se?.();
    }, [G, se]);
    const fe = $.arrow?.x, me = $.arrow?.y, Ee = $.arrow?.centerOffset !== 0, [Ce, V] = l.useState();
    return ue(() => {
      w && V(window.getComputedStyle(w).zIndex);
    }, [w]), /* @__PURE__ */ p(
      "div",
      {
        ref: _.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...Y,
          transform: G ? Y.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: Ce,
          "--radix-popper-transform-origin": [
            $.transformOrigin?.x,
            $.transformOrigin?.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...$.hide?.referenceHidden && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: e.dir,
        children: /* @__PURE__ */ p(
          ty,
          {
            scope: n,
            placedSide: K,
            placedAlign: X,
            onArrowChange: x,
            arrowX: fe,
            arrowY: me,
            shouldHideArrow: Ee,
            children: /* @__PURE__ */ p(
              A.div,
              {
                "data-side": K,
                "data-align": X,
                ...v,
                ref: C,
                style: {
                  ...v.style,
                  // if the PopperContent hasn't been placed yet (not all measurements done)
                  // we prevent animations so that users's animation don't kick in too early referring wrong sides
                  animation: G ? void 0 : "none"
                }
              }
            )
          }
        )
      }
    );
  }
);
Ml.displayName = Za;
var kl = "PopperArrow", ry = {
  top: "bottom",
  right: "left",
  bottom: "top",
  left: "right"
}, Rl = l.forwardRef(function(t, n) {
  const { __scopePopper: r, ...o } = t, a = ny(kl, r), s = ry[a.placedSide];
  return (
    // we have to use an extra wrapper because `ResizeObserver` (used by `useSize`)
    // doesn't report size as we'd expect on SVG elements.
    // it reports their bounding box which is effectively the largest path inside the SVG.
    /* @__PURE__ */ p(
      "span",
      {
        ref: a.onArrowChange,
        style: {
          position: "absolute",
          left: a.arrowX,
          top: a.arrowY,
          [s]: 0,
          transformOrigin: {
            top: "",
            right: "0 0",
            bottom: "center 0",
            left: "100% 0"
          }[a.placedSide],
          transform: {
            top: "translateY(100%)",
            right: "translateY(50%) rotate(90deg) translateX(-50%)",
            bottom: "rotate(180deg)",
            left: "translateY(50%) rotate(-90deg) translateX(50%)"
          }[a.placedSide],
          visibility: a.shouldHideArrow ? "hidden" : void 0
        },
        children: /* @__PURE__ */ p(
          Jg,
          {
            ...o,
            ref: n,
            style: {
              ...o.style,
              // ensures the element can be measured correctly (mostly for if SVG)
              display: "block"
            }
          }
        )
      }
    )
  );
});
Rl.displayName = kl;
function oy(e) {
  return e !== null;
}
var ay = (e) => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    const { placement: n, rects: r, middlewareData: o } = t, s = o.arrow?.centerOffset !== 0, i = s ? 0 : e.arrowWidth, c = s ? 0 : e.arrowHeight, [u, d] = Qa(n), f = { start: "0%", center: "50%", end: "100%" }[d], h = (o.arrow?.x ?? 0) + i / 2, m = (o.arrow?.y ?? 0) + c / 2;
    let g = "", v = "";
    return u === "bottom" ? (g = s ? f : `${h}px`, v = `${-c}px`) : u === "top" ? (g = s ? f : `${h}px`, v = `${r.floating.height + c}px`) : u === "right" ? (g = `${-c}px`, v = s ? f : `${m}px`) : u === "left" && (g = `${r.floating.width + c}px`, v = s ? f : `${m}px`), { data: { x: g, y: v } };
  }
});
function Qa(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
var _n = xl, nn = El, Tn = Ml, Dn = Rl, Ao = "rovingFocusGroup.onEntryFocus", sy = { bubbles: !1, cancelable: !0 }, Nn = "RovingFocusGroup", [Xo, _l, iy] = Jt(Nn), [cy, wt] = ae(
  Nn,
  [iy]
), [ly, uy] = cy(Nn), Tl = l.forwardRef(
  (e, t) => /* @__PURE__ */ p(Xo.Provider, { scope: e.__scopeRovingFocusGroup, children: /* @__PURE__ */ p(Xo.Slot, { scope: e.__scopeRovingFocusGroup, children: /* @__PURE__ */ p(dy, { ...e, ref: t }) }) })
);
Tl.displayName = Nn;
var dy = l.forwardRef((e, t) => {
  const {
    __scopeRovingFocusGroup: n,
    orientation: r,
    loop: o = !1,
    dir: a,
    currentTabStopId: s,
    defaultCurrentTabStopId: i,
    onCurrentTabStopIdChange: c,
    onEntryFocus: u,
    preventScrollOnEntryFocus: d = !1,
    ...f
  } = e, h = l.useRef(null), m = B(t, h), g = ct(a), [v, y] = pe({
    prop: s,
    defaultProp: i ?? null,
    onChange: c,
    caller: Nn
  }), [w, b] = l.useState(!1), C = le(u), S = _l(n), x = l.useRef(!1), [P, E] = l.useState(0);
  return l.useEffect(() => {
    const T = h.current;
    if (T)
      return T.addEventListener(Ao, C), () => T.removeEventListener(Ao, C);
  }, [C]), /* @__PURE__ */ p(
    ly,
    {
      scope: n,
      orientation: r,
      dir: g,
      loop: o,
      currentTabStopId: v,
      onItemFocus: l.useCallback(
        (T) => y(T),
        [y]
      ),
      onItemShiftTab: l.useCallback(() => b(!0), []),
      onFocusableItemAdd: l.useCallback(
        () => E((T) => T + 1),
        []
      ),
      onFocusableItemRemove: l.useCallback(
        () => E((T) => T - 1),
        []
      ),
      children: /* @__PURE__ */ p(
        A.div,
        {
          tabIndex: w || P === 0 ? -1 : 0,
          "data-orientation": r,
          ...f,
          ref: m,
          style: { outline: "none", ...e.style },
          onMouseDown: k(e.onMouseDown, () => {
            x.current = !0;
          }),
          onFocus: k(e.onFocus, (T) => {
            const D = !x.current;
            if (T.target === T.currentTarget && D && !w) {
              const O = new CustomEvent(Ao, sy);
              if (T.currentTarget.dispatchEvent(O), !O.defaultPrevented) {
                const R = S().filter((W) => W.focusable), I = R.find((W) => W.active), L = R.find((W) => W.id === v), Y = [I, L, ...R].filter(
                  Boolean
                ).map((W) => W.ref.current);
                Ol(Y, d);
              }
            }
            x.current = !1;
          }),
          onBlur: k(e.onBlur, () => b(!1))
        }
      )
    }
  );
}), Dl = "RovingFocusGroupItem", Nl = l.forwardRef(
  (e, t) => {
    const {
      __scopeRovingFocusGroup: n,
      focusable: r = !0,
      active: o = !1,
      tabStopId: a,
      children: s,
      ...i
    } = e, c = Re(), u = a || c, d = uy(Dl, n), f = d.currentTabStopId === u, h = _l(n), { onFocusableItemAdd: m, onFocusableItemRemove: g, currentTabStopId: v } = d;
    return l.useEffect(() => {
      if (r)
        return m(), () => g();
    }, [r, m, g]), /* @__PURE__ */ p(
      Xo.ItemSlot,
      {
        scope: n,
        id: u,
        focusable: r,
        active: o,
        children: /* @__PURE__ */ p(
          A.span,
          {
            tabIndex: f ? 0 : -1,
            "data-orientation": d.orientation,
            ...i,
            ref: t,
            onMouseDown: k(e.onMouseDown, (y) => {
              r ? d.onItemFocus(u) : y.preventDefault();
            }),
            onFocus: k(e.onFocus, () => d.onItemFocus(u)),
            onKeyDown: k(e.onKeyDown, (y) => {
              if (y.key === "Tab" && y.shiftKey) {
                d.onItemShiftTab();
                return;
              }
              if (y.target !== y.currentTarget) return;
              const w = hy(y, d.orientation, d.dir);
              if (w !== void 0) {
                if (y.metaKey || y.ctrlKey || y.altKey || y.shiftKey) return;
                y.preventDefault();
                let C = h().filter((S) => S.focusable).map((S) => S.ref.current);
                if (w === "last") C.reverse();
                else if (w === "prev" || w === "next") {
                  w === "prev" && C.reverse();
                  const S = C.indexOf(y.currentTarget);
                  C = d.loop ? my(C, S + 1) : C.slice(S + 1);
                }
                setTimeout(() => Ol(C));
              }
            }),
            children: typeof s == "function" ? s({ isCurrentTabStop: f, hasTabStop: v != null }) : s
          }
        )
      }
    );
  }
);
Nl.displayName = Dl;
var fy = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function py(e, t) {
  return t !== "rtl" ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
function hy(e, t, n) {
  const r = py(e.key, n);
  if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(r)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(r)))
    return fy[r];
}
function Ol(e, t = !1) {
  const n = document.activeElement;
  for (const r of e)
    if (r === n || (r.focus({ preventScroll: t }), document.activeElement !== n)) return;
}
function my(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
var Gr = Tl, Ur = Nl, Zo = ["Enter", " "], vy = ["ArrowDown", "PageUp", "Home"], Al = ["ArrowUp", "PageDown", "End"], gy = [...vy, ...Al], yy = {
  ltr: [...Zo, "ArrowRight"],
  rtl: [...Zo, "ArrowLeft"]
}, by = {
  ltr: ["ArrowLeft"],
  rtl: ["ArrowRight"]
}, On = "Menu", [yn, wy, Cy] = Jt(On), [Dt, zr] = ae(On, [
  Cy,
  Je,
  wt
]), Kr = Je(), Il = wt(), [Sy, Nt] = Dt(On), [xy, An] = Dt(On), Fl = (e) => {
  const { __scopeMenu: t, open: n = !1, children: r, dir: o, onOpenChange: a, modal: s = !0 } = e, i = Kr(t), [c, u] = l.useState(null), d = l.useRef(!1), f = le(a), h = ct(o);
  return l.useEffect(() => {
    const m = () => {
      d.current = !0, document.addEventListener("pointerdown", g, { capture: !0, once: !0 }), document.addEventListener("pointermove", g, { capture: !0, once: !0 });
    }, g = () => d.current = !1;
    return document.addEventListener("keydown", m, { capture: !0 }), () => {
      document.removeEventListener("keydown", m, { capture: !0 }), document.removeEventListener("pointerdown", g, { capture: !0 }), document.removeEventListener("pointermove", g, { capture: !0 });
    };
  }, []), l.useEffect(() => {
    if (!n)
      return;
    const m = () => f(!1);
    return window.addEventListener("blur", m), () => window.removeEventListener("blur", m);
  }, [n, f]), /* @__PURE__ */ p(_n, { ...i, children: /* @__PURE__ */ p(
    Sy,
    {
      scope: t,
      open: n,
      onOpenChange: f,
      content: c,
      onContentChange: u,
      children: /* @__PURE__ */ p(
        xy,
        {
          scope: t,
          onClose: l.useCallback(() => f(!1), [f]),
          isUsingKeyboardRef: d,
          dir: h,
          modal: s,
          children: r
        }
      )
    }
  ) });
};
Fl.displayName = On;
var Py = "MenuAnchor", Ja = l.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, ...r } = e, o = Kr(n);
    return /* @__PURE__ */ p(nn, { ...o, ...r, ref: t });
  }
);
Ja.displayName = Py;
var es = "MenuPortal", [Ey, Ll] = Dt(es, {
  forceMount: void 0
}), $l = (e) => {
  const { __scopeMenu: t, forceMount: n, children: r, container: o } = e, a = Nt(es, t);
  return /* @__PURE__ */ p(Ey, { scope: t, forceMount: n, children: /* @__PURE__ */ p(ie, { present: n || a.open, children: /* @__PURE__ */ p(bt, { asChild: !0, container: o, children: r }) }) });
};
$l.displayName = es;
var Fe = "MenuContent", [My, ts] = Dt(Fe), Wl = l.forwardRef(
  (e, t) => {
    const n = Ll(Fe, e.__scopeMenu), { forceMount: r = n.forceMount, ...o } = e, a = Nt(Fe, e.__scopeMenu), s = An(Fe, e.__scopeMenu);
    return /* @__PURE__ */ p(yn.Provider, { scope: e.__scopeMenu, children: /* @__PURE__ */ p(ie, { present: r || a.open, children: /* @__PURE__ */ p(yn.Slot, { scope: e.__scopeMenu, children: s.modal ? /* @__PURE__ */ p(ky, { ...o, ref: t }) : /* @__PURE__ */ p(Ry, { ...o, ref: t }) }) }) });
  }
), ky = l.forwardRef(
  (e, t) => {
    const n = Nt(Fe, e.__scopeMenu), r = l.useRef(null), o = B(t, r);
    return l.useEffect(() => {
      const a = r.current;
      if (a) return Lr(a);
    }, []), /* @__PURE__ */ p(
      ns,
      {
        ...e,
        ref: o,
        trapFocus: n.open,
        disableOutsidePointerEvents: n.open,
        disableOutsideScroll: !0,
        onFocusOutside: k(
          e.onFocusOutside,
          (a) => a.preventDefault(),
          { checkForDefaultPrevented: !1 }
        ),
        onDismiss: () => n.onOpenChange(!1)
      }
    );
  }
), Ry = l.forwardRef((e, t) => {
  const n = Nt(Fe, e.__scopeMenu);
  return /* @__PURE__ */ p(
    ns,
    {
      ...e,
      ref: t,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      disableOutsideScroll: !1,
      onDismiss: () => n.onOpenChange(!1)
    }
  );
}), _y = /* @__PURE__ */ Rt("MenuContent.ScrollLock"), ns = l.forwardRef(
  (e, t) => {
    const {
      __scopeMenu: n,
      loop: r = !1,
      trapFocus: o,
      onOpenAutoFocus: a,
      onCloseAutoFocus: s,
      disableOutsidePointerEvents: i,
      onEntryFocus: c,
      onEscapeKeyDown: u,
      onPointerDownOutside: d,
      onFocusOutside: f,
      onInteractOutside: h,
      onDismiss: m,
      disableOutsideScroll: g,
      ...v
    } = e, y = Nt(Fe, n), w = An(Fe, n), b = Kr(n), C = Il(n), S = wy(n), [x, P] = l.useState(null), E = l.useRef(null), T = B(t, E, y.onContentChange), D = l.useRef(0), O = l.useRef(""), R = l.useRef(0), I = l.useRef(null), L = l.useRef("right"), _ = l.useRef(0), Y = g ? En : l.Fragment, W = g ? { as: _y, allowPinchZoom: !0 } : void 0, G = (N) => {
      const K = O.current + N, X = S().filter((V) => !V.disabled), se = document.activeElement, fe = X.find((V) => V.ref.current === se)?.textValue, me = X.map((V) => V.textValue), Ee = By(me, K, fe), Ce = X.find((V) => V.textValue === Ee)?.ref.current;
      (function V(te) {
        O.current = te, window.clearTimeout(D.current), te !== "" && (D.current = window.setTimeout(() => V(""), 1e3));
      })(K), Ce && setTimeout(() => Ce.focus());
    };
    l.useEffect(() => () => window.clearTimeout(D.current), []), Ir();
    const $ = l.useCallback((N) => L.current === I.current?.side && Yy(N, I.current?.area), []);
    return /* @__PURE__ */ p(
      My,
      {
        scope: n,
        searchRef: O,
        onItemEnter: l.useCallback(
          (N) => {
            $(N) && N.preventDefault();
          },
          [$]
        ),
        onItemLeave: l.useCallback(
          (N) => {
            $(N) || (E.current?.focus(), P(null));
          },
          [$]
        ),
        onTriggerLeave: l.useCallback(
          (N) => {
            $(N) && N.preventDefault();
          },
          [$]
        ),
        pointerGraceTimerRef: R,
        onPointerGraceIntentChange: l.useCallback((N) => {
          I.current = N;
        }, []),
        children: /* @__PURE__ */ p(Y, { ...W, children: /* @__PURE__ */ p(
          Pn,
          {
            asChild: !0,
            trapped: o,
            onMountAutoFocus: k(a, (N) => {
              N.preventDefault(), E.current?.focus({ preventScroll: !0 });
            }),
            onUnmountAutoFocus: s,
            children: /* @__PURE__ */ p(
              yt,
              {
                asChild: !0,
                disableOutsidePointerEvents: i,
                onEscapeKeyDown: u,
                onPointerDownOutside: d,
                onFocusOutside: f,
                onInteractOutside: h,
                onDismiss: m,
                children: /* @__PURE__ */ p(
                  Gr,
                  {
                    asChild: !0,
                    ...C,
                    dir: w.dir,
                    orientation: "vertical",
                    loop: r,
                    currentTabStopId: x,
                    onCurrentTabStopIdChange: P,
                    onEntryFocus: k(c, (N) => {
                      w.isUsingKeyboardRef.current || N.preventDefault();
                    }),
                    preventScrollOnEntryFocus: !0,
                    children: /* @__PURE__ */ p(
                      Tn,
                      {
                        role: "menu",
                        "aria-orientation": "vertical",
                        "data-state": tu(y.open),
                        "data-radix-menu-content": "",
                        dir: w.dir,
                        ...b,
                        ...v,
                        ref: T,
                        style: { outline: "none", ...v.style },
                        onKeyDown: k(v.onKeyDown, (N) => {
                          const X = N.target.closest("[data-radix-menu-content]") === N.currentTarget, se = N.ctrlKey || N.altKey || N.metaKey, fe = N.key.length === 1;
                          X && (N.key === "Tab" && N.preventDefault(), !se && fe && G(N.key));
                          const me = E.current;
                          if (N.target !== me || !gy.includes(N.key)) return;
                          N.preventDefault();
                          const Ce = S().filter((V) => !V.disabled).map((V) => V.ref.current);
                          Al.includes(N.key) && Ce.reverse(), Wy(Ce);
                        }),
                        onBlur: k(e.onBlur, (N) => {
                          N.currentTarget.contains(N.target) || (window.clearTimeout(D.current), O.current = "");
                        }),
                        onPointerMove: k(
                          e.onPointerMove,
                          bn((N) => {
                            const K = N.target, X = _.current !== N.clientX;
                            if (N.currentTarget.contains(K) && X) {
                              const se = N.clientX > _.current ? "right" : "left";
                              L.current = se, _.current = N.clientX;
                            }
                          })
                        )
                      }
                    )
                  }
                )
              }
            )
          }
        ) })
      }
    );
  }
);
Wl.displayName = Fe;
var Ty = "MenuGroup", rs = l.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, ...r } = e;
    return /* @__PURE__ */ p(A.div, { role: "group", ...r, ref: t });
  }
);
rs.displayName = Ty;
var Dy = "MenuLabel", Vl = l.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, ...r } = e;
    return /* @__PURE__ */ p(A.div, { ...r, ref: t });
  }
);
Vl.displayName = Dy;
var gr = "MenuItem", Ci = "menu.itemSelect", jr = l.forwardRef(
  (e, t) => {
    const { disabled: n = !1, onSelect: r, ...o } = e, a = l.useRef(null), s = An(gr, e.__scopeMenu), i = ts(gr, e.__scopeMenu), c = B(t, a), u = l.useRef(!1), d = () => {
      const f = a.current;
      if (!n && f) {
        const h = new CustomEvent(Ci, { bubbles: !0, cancelable: !0 });
        f.addEventListener(Ci, (m) => r?.(m), { once: !0 }), Da(f, h), h.defaultPrevented ? u.current = !1 : s.onClose();
      }
    };
    return /* @__PURE__ */ p(
      Bl,
      {
        ...o,
        ref: c,
        disabled: n,
        onClick: k(e.onClick, d),
        onPointerDown: (f) => {
          e.onPointerDown?.(f), u.current = !0;
        },
        onPointerUp: k(e.onPointerUp, (f) => {
          u.current || f.currentTarget?.click();
        }),
        onKeyDown: k(e.onKeyDown, (f) => {
          const h = i.searchRef.current !== "";
          n || h && f.key === " " || Zo.includes(f.key) && (f.currentTarget.click(), f.preventDefault());
        })
      }
    );
  }
);
jr.displayName = gr;
var Bl = l.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, disabled: r = !1, textValue: o, ...a } = e, s = ts(gr, n), i = Il(n), c = l.useRef(null), u = B(t, c), [d, f] = l.useState(!1), [h, m] = l.useState("");
    return l.useEffect(() => {
      const g = c.current;
      g && m((g.textContent ?? "").trim());
    }, [a.children]), /* @__PURE__ */ p(
      yn.ItemSlot,
      {
        scope: n,
        disabled: r,
        textValue: o ?? h,
        children: /* @__PURE__ */ p(Ur, { asChild: !0, ...i, focusable: !r, children: /* @__PURE__ */ p(
          A.div,
          {
            role: "menuitem",
            "data-highlighted": d ? "" : void 0,
            "aria-disabled": r || void 0,
            "data-disabled": r ? "" : void 0,
            ...a,
            ref: u,
            onPointerMove: k(
              e.onPointerMove,
              bn((g) => {
                r ? s.onItemLeave(g) : (s.onItemEnter(g), g.defaultPrevented || g.currentTarget.focus({ preventScroll: !0 }));
              })
            ),
            onPointerLeave: k(
              e.onPointerLeave,
              bn((g) => s.onItemLeave(g))
            ),
            onFocus: k(e.onFocus, () => f(!0)),
            onBlur: k(e.onBlur, () => f(!1))
          }
        ) })
      }
    );
  }
), Ny = "MenuCheckboxItem", Hl = l.forwardRef(
  (e, t) => {
    const { checked: n = !1, onCheckedChange: r, ...o } = e;
    return /* @__PURE__ */ p(Kl, { scope: e.__scopeMenu, checked: n, children: /* @__PURE__ */ p(
      jr,
      {
        role: "menuitemcheckbox",
        "aria-checked": yr(n) ? "mixed" : n,
        ...o,
        ref: t,
        "data-state": as(n),
        onSelect: k(
          o.onSelect,
          () => r?.(yr(n) ? !0 : !n),
          { checkForDefaultPrevented: !1 }
        )
      }
    ) });
  }
);
Hl.displayName = Ny;
var Yl = "MenuRadioGroup", [Oy, Ay] = Dt(
  Yl,
  { value: void 0, onValueChange: () => {
  } }
), Gl = l.forwardRef(
  (e, t) => {
    const { value: n, onValueChange: r, ...o } = e, a = le(r);
    return /* @__PURE__ */ p(Oy, { scope: e.__scopeMenu, value: n, onValueChange: a, children: /* @__PURE__ */ p(rs, { ...o, ref: t }) });
  }
);
Gl.displayName = Yl;
var Ul = "MenuRadioItem", zl = l.forwardRef(
  (e, t) => {
    const { value: n, ...r } = e, o = Ay(Ul, e.__scopeMenu), a = n === o.value;
    return /* @__PURE__ */ p(Kl, { scope: e.__scopeMenu, checked: a, children: /* @__PURE__ */ p(
      jr,
      {
        role: "menuitemradio",
        "aria-checked": a,
        ...r,
        ref: t,
        "data-state": as(a),
        onSelect: k(
          r.onSelect,
          () => o.onValueChange?.(n),
          { checkForDefaultPrevented: !1 }
        )
      }
    ) });
  }
);
zl.displayName = Ul;
var os = "MenuItemIndicator", [Kl, Iy] = Dt(
  os,
  { checked: !1 }
), jl = l.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, forceMount: r, ...o } = e, a = Iy(os, n);
    return /* @__PURE__ */ p(
      ie,
      {
        present: r || yr(a.checked) || a.checked === !0,
        children: /* @__PURE__ */ p(
          A.span,
          {
            ...o,
            ref: t,
            "data-state": as(a.checked)
          }
        )
      }
    );
  }
);
jl.displayName = os;
var Fy = "MenuSeparator", ql = l.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, ...r } = e;
    return /* @__PURE__ */ p(
      A.div,
      {
        role: "separator",
        "aria-orientation": "horizontal",
        ...r,
        ref: t
      }
    );
  }
);
ql.displayName = Fy;
var Ly = "MenuArrow", Xl = l.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, ...r } = e, o = Kr(n);
    return /* @__PURE__ */ p(Dn, { ...o, ...r, ref: t });
  }
);
Xl.displayName = Ly;
var $y = "MenuSub", [zM, Zl] = Dt($y), un = "MenuSubTrigger", Ql = l.forwardRef(
  (e, t) => {
    const n = Nt(un, e.__scopeMenu), r = An(un, e.__scopeMenu), o = Zl(un, e.__scopeMenu), a = ts(un, e.__scopeMenu), s = l.useRef(null), { pointerGraceTimerRef: i, onPointerGraceIntentChange: c } = a, u = { __scopeMenu: e.__scopeMenu }, d = l.useCallback(() => {
      s.current && window.clearTimeout(s.current), s.current = null;
    }, []);
    l.useEffect(() => d, [d]), l.useEffect(() => {
      const h = i.current;
      return () => {
        window.clearTimeout(h), c(null);
      };
    }, [i, c]);
    const f = B(t, o.onTriggerChange);
    return /* @__PURE__ */ p(Ja, { asChild: !0, ...u, children: /* @__PURE__ */ p(
      Bl,
      {
        id: o.triggerId,
        "aria-haspopup": "menu",
        "aria-expanded": n.open,
        "aria-controls": n.open ? o.contentId : void 0,
        "data-state": tu(n.open),
        ...e,
        ref: f,
        onClick: (h) => {
          e.onClick?.(h), !(e.disabled || h.defaultPrevented) && (h.currentTarget.focus(), n.open || n.onOpenChange(!0));
        },
        onPointerMove: k(
          e.onPointerMove,
          bn((h) => {
            a.onItemEnter(h), !h.defaultPrevented && !e.disabled && !n.open && !s.current && (a.onPointerGraceIntentChange(null), s.current = window.setTimeout(() => {
              n.onOpenChange(!0), d();
            }, 100));
          })
        ),
        onPointerLeave: k(
          e.onPointerLeave,
          bn((h) => {
            d();
            const m = n.content?.getBoundingClientRect();
            if (m) {
              const g = n.content?.dataset.side, v = g === "right", y = v ? -5 : 5, w = m[v ? "left" : "right"], b = m[v ? "right" : "left"];
              a.onPointerGraceIntentChange({
                area: [
                  // Apply a bleed on clientX to ensure that our exit point is
                  // consistently within polygon bounds
                  { x: h.clientX + y, y: h.clientY },
                  { x: w, y: m.top },
                  { x: b, y: m.top },
                  { x: b, y: m.bottom },
                  { x: w, y: m.bottom }
                ],
                side: g
              }), window.clearTimeout(i.current), i.current = window.setTimeout(
                () => a.onPointerGraceIntentChange(null),
                300
              );
            } else {
              if (a.onTriggerLeave(h), h.defaultPrevented) return;
              a.onPointerGraceIntentChange(null);
            }
          })
        ),
        onKeyDown: k(e.onKeyDown, (h) => {
          const m = a.searchRef.current !== "";
          e.disabled || m && h.key === " " || yy[r.dir].includes(h.key) && (n.onOpenChange(!0), n.content?.focus(), h.preventDefault());
        })
      }
    ) });
  }
);
Ql.displayName = un;
var Jl = "MenuSubContent", eu = l.forwardRef(
  (e, t) => {
    const n = Ll(Fe, e.__scopeMenu), { forceMount: r = n.forceMount, align: o = "start", ...a } = e, s = Nt(Fe, e.__scopeMenu), i = An(Fe, e.__scopeMenu), c = Zl(Jl, e.__scopeMenu), u = l.useRef(null), d = B(t, u);
    return /* @__PURE__ */ p(yn.Provider, { scope: e.__scopeMenu, children: /* @__PURE__ */ p(ie, { present: r || s.open, children: /* @__PURE__ */ p(yn.Slot, { scope: e.__scopeMenu, children: /* @__PURE__ */ p(
      ns,
      {
        id: c.contentId,
        "aria-labelledby": c.triggerId,
        ...a,
        ref: d,
        align: o,
        side: i.dir === "rtl" ? "left" : "right",
        disableOutsidePointerEvents: !1,
        disableOutsideScroll: !1,
        trapFocus: !1,
        onOpenAutoFocus: (f) => {
          i.isUsingKeyboardRef.current && u.current?.focus(), f.preventDefault();
        },
        onCloseAutoFocus: (f) => f.preventDefault(),
        onFocusOutside: k(e.onFocusOutside, (f) => {
          f.target !== c.trigger && s.onOpenChange(!1);
        }),
        onEscapeKeyDown: k(e.onEscapeKeyDown, (f) => {
          i.onClose(), f.preventDefault();
        }),
        onKeyDown: k(e.onKeyDown, (f) => {
          const h = f.currentTarget.contains(f.target), m = by[i.dir].includes(f.key);
          h && m && (s.onOpenChange(!1), c.trigger?.focus(), f.preventDefault());
        })
      }
    ) }) }) });
  }
);
eu.displayName = Jl;
function tu(e) {
  return e ? "open" : "closed";
}
function yr(e) {
  return e === "indeterminate";
}
function as(e) {
  return yr(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function Wy(e) {
  const t = document.activeElement;
  for (const n of e)
    if (n === t || (n.focus(), document.activeElement !== t)) return;
}
function Vy(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
function By(e, t, n) {
  const o = t.length > 1 && Array.from(t).every((u) => u === t[0]) ? t[0] : t, a = n ? e.indexOf(n) : -1;
  let s = Vy(e, Math.max(a, 0));
  o.length === 1 && (s = s.filter((u) => u !== n));
  const c = s.find(
    (u) => u.toLowerCase().startsWith(o.toLowerCase())
  );
  return c !== n ? c : void 0;
}
function Hy(e, t) {
  const { x: n, y: r } = e;
  let o = !1;
  for (let a = 0, s = t.length - 1; a < t.length; s = a++) {
    const i = t[a], c = t[s], u = i.x, d = i.y, f = c.x, h = c.y;
    d > r != h > r && n < (f - u) * (r - d) / (h - d) + u && (o = !o);
  }
  return o;
}
function Yy(e, t) {
  if (!t) return !1;
  const n = { x: e.clientX, y: e.clientY };
  return Hy(n, t);
}
function bn(e) {
  return (t) => t.pointerType === "mouse" ? e(t) : void 0;
}
var nu = Fl, ru = Ja, ou = $l, au = Wl, su = rs, iu = Vl, cu = jr, lu = Hl, uu = Gl, du = zl, fu = jl, pu = ql, hu = Xl, mu = Ql, vu = eu, qr = "ContextMenu", [Gy] = ae(qr, [
  zr
]), xe = zr(), [Uy, gu] = Gy(qr), yu = (e) => {
  const { __scopeContextMenu: t, children: n, onOpenChange: r, open: o, dir: a, modal: s = !0 } = e, i = l.useRef(!1);
  {
    const f = l.useRef(!1);
    l.useEffect(() => {
      o === !0 && !i.current && !f.current && (f.current = !0, console.warn(
        "ContextMenu: The `open` prop has been set to `true` before the user has interacted with the trigger, so its position is indeterminate. This is likely unintended and will result in the menu being anchored to the top-left corner of the viewport."
      ));
    }, [o]);
  }
  const [c, u] = pe({
    prop: o,
    defaultProp: !1,
    onChange: r,
    caller: qr
  }), d = xe(t);
  return /* @__PURE__ */ p(
    Uy,
    {
      scope: t,
      open: c,
      onOpenChange: u,
      modal: s,
      hasInteractedRef: i,
      children: /* @__PURE__ */ p(nu, { ...d, dir: a, open: c, onOpenChange: u, modal: s, children: n })
    }
  );
};
yu.displayName = qr;
var bu = "ContextMenuTrigger", wu = l.forwardRef(
  (e, t) => {
    const { __scopeContextMenu: n, disabled: r = !1, ...o } = e, a = gu(bu, n), s = xe(n), i = l.useRef({ x: 0, y: 0 }), c = l.useRef({
      getBoundingClientRect: () => DOMRect.fromRect({ width: 0, height: 0, ...i.current })
    }), u = l.useRef(0), d = l.useCallback(
      () => window.clearTimeout(u.current),
      []
    ), f = (h) => {
      a.hasInteractedRef.current = !0, i.current = { x: h.clientX, y: h.clientY }, a.onOpenChange(!0);
    };
    return l.useEffect(() => d, [d]), l.useEffect(() => {
      r && d();
    }, [r, d]), /* @__PURE__ */ F(ge, { children: [
      /* @__PURE__ */ p(ru, { ...s, virtualRef: c }),
      /* @__PURE__ */ p(
        A.span,
        {
          "data-state": a.open ? "open" : "closed",
          "data-disabled": r ? "" : void 0,
          ...o,
          ref: t,
          style: { WebkitTouchCallout: "none", ...e.style },
          onContextMenu: r ? e.onContextMenu : k(e.onContextMenu, (h) => {
            d(), f(h), h.preventDefault();
          }),
          onPointerDown: r ? e.onPointerDown : k(
            e.onPointerDown,
            Xn((h) => {
              d(), a.open && a.onOpenChange(!1), u.current = window.setTimeout(() => f(h), 700);
            })
          ),
          onPointerMove: r ? e.onPointerMove : k(e.onPointerMove, Xn(d)),
          onPointerCancel: r ? e.onPointerCancel : k(e.onPointerCancel, Xn(d)),
          onPointerUp: r ? e.onPointerUp : k(e.onPointerUp, Xn(d))
        }
      )
    ] });
  }
);
wu.displayName = bu;
var zy = "ContextMenuPortal", Cu = (e) => {
  const { __scopeContextMenu: t, ...n } = e, r = xe(t);
  return /* @__PURE__ */ p(ou, { ...r, ...n });
};
Cu.displayName = zy;
var Su = "ContextMenuContent", xu = l.forwardRef(
  (e, t) => {
    const { __scopeContextMenu: n, ...r } = e, o = gu(Su, n), a = xe(n), s = l.useRef(!1);
    return /* @__PURE__ */ p(
      au,
      {
        ...a,
        ...r,
        ref: t,
        side: "right",
        sideOffset: 2,
        align: "start",
        onCloseAutoFocus: (i) => {
          e.onCloseAutoFocus?.(i), !i.defaultPrevented && s.current && i.preventDefault(), s.current = !1;
        },
        onInteractOutside: (i) => {
          e.onInteractOutside?.(i), !i.defaultPrevented && !o.modal && (s.current = !0);
        },
        style: {
          ...e.style,
          "--radix-context-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
          "--radix-context-menu-content-available-width": "var(--radix-popper-available-width)",
          "--radix-context-menu-content-available-height": "var(--radix-popper-available-height)",
          "--radix-context-menu-trigger-width": "var(--radix-popper-anchor-width)",
          "--radix-context-menu-trigger-height": "var(--radix-popper-anchor-height)"
        }
      }
    );
  }
);
xu.displayName = Su;
var Ky = "ContextMenuGroup", jy = l.forwardRef(
  (e, t) => {
    const { __scopeContextMenu: n, ...r } = e, o = xe(n);
    return /* @__PURE__ */ p(su, { ...o, ...r, ref: t });
  }
);
jy.displayName = Ky;
var qy = "ContextMenuLabel", Pu = l.forwardRef(
  (e, t) => {
    const { __scopeContextMenu: n, ...r } = e, o = xe(n);
    return /* @__PURE__ */ p(iu, { ...o, ...r, ref: t });
  }
);
Pu.displayName = qy;
var Xy = "ContextMenuItem", Eu = l.forwardRef(
  (e, t) => {
    const { __scopeContextMenu: n, ...r } = e, o = xe(n);
    return /* @__PURE__ */ p(cu, { ...o, ...r, ref: t });
  }
);
Eu.displayName = Xy;
var Zy = "ContextMenuCheckboxItem", Qy = l.forwardRef((e, t) => {
  const { __scopeContextMenu: n, ...r } = e, o = xe(n);
  return /* @__PURE__ */ p(lu, { ...o, ...r, ref: t });
});
Qy.displayName = Zy;
var Jy = "ContextMenuRadioGroup", eb = l.forwardRef((e, t) => {
  const { __scopeContextMenu: n, ...r } = e, o = xe(n);
  return /* @__PURE__ */ p(uu, { ...o, ...r, ref: t });
});
eb.displayName = Jy;
var tb = "ContextMenuRadioItem", nb = l.forwardRef((e, t) => {
  const { __scopeContextMenu: n, ...r } = e, o = xe(n);
  return /* @__PURE__ */ p(du, { ...o, ...r, ref: t });
});
nb.displayName = tb;
var rb = "ContextMenuItemIndicator", ob = l.forwardRef((e, t) => {
  const { __scopeContextMenu: n, ...r } = e, o = xe(n);
  return /* @__PURE__ */ p(fu, { ...o, ...r, ref: t });
});
ob.displayName = rb;
var ab = "ContextMenuSeparator", Mu = l.forwardRef((e, t) => {
  const { __scopeContextMenu: n, ...r } = e, o = xe(n);
  return /* @__PURE__ */ p(pu, { ...o, ...r, ref: t });
});
Mu.displayName = ab;
var sb = "ContextMenuArrow", ib = l.forwardRef(
  (e, t) => {
    const { __scopeContextMenu: n, ...r } = e, o = xe(n);
    return /* @__PURE__ */ p(hu, { ...o, ...r, ref: t });
  }
);
ib.displayName = sb;
var cb = "ContextMenuSubTrigger", lb = l.forwardRef((e, t) => {
  const { __scopeContextMenu: n, ...r } = e, o = xe(n);
  return /* @__PURE__ */ p(mu, { ...o, ...r, ref: t });
});
lb.displayName = cb;
var ub = "ContextMenuSubContent", db = l.forwardRef((e, t) => {
  const { __scopeContextMenu: n, ...r } = e, o = xe(n);
  return /* @__PURE__ */ p(
    vu,
    {
      ...o,
      ...r,
      ref: t,
      style: {
        ...e.style,
        "--radix-context-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-context-menu-content-available-width": "var(--radix-popper-available-width)",
        "--radix-context-menu-content-available-height": "var(--radix-popper-available-height)",
        "--radix-context-menu-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-context-menu-trigger-height": "var(--radix-popper-anchor-height)"
      }
    }
  );
});
db.displayName = ub;
function Xn(e) {
  return (t) => t.pointerType !== "mouse" ? e(t) : void 0;
}
var fb = yu, pb = wu, hb = Cu, mb = xu, vb = Pu, gb = Eu, yb = Mu, Xr = "DropdownMenu", [bb] = ae(
  Xr,
  [zr]
), Pe = zr(), [wb, ku] = bb(Xr), Ru = (e) => {
  const {
    __scopeDropdownMenu: t,
    children: n,
    dir: r,
    open: o,
    defaultOpen: a,
    onOpenChange: s,
    modal: i = !0
  } = e, c = Pe(t), u = l.useRef(null), [d, f] = pe({
    prop: o,
    defaultProp: a ?? !1,
    onChange: s,
    caller: Xr
  });
  return /* @__PURE__ */ p(
    wb,
    {
      scope: t,
      triggerId: Re(),
      triggerRef: u,
      contentId: Re(),
      open: d,
      onOpenChange: f,
      onOpenToggle: l.useCallback(() => f((h) => !h), [f]),
      modal: i,
      children: /* @__PURE__ */ p(nu, { ...c, open: d, onOpenChange: f, dir: r, modal: i, children: n })
    }
  );
};
Ru.displayName = Xr;
var _u = "DropdownMenuTrigger", Tu = l.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, disabled: r = !1, ...o } = e, a = ku(_u, n), s = Pe(n), i = B(t, a.triggerRef);
    return /* @__PURE__ */ p(ru, { asChild: !0, ...s, children: /* @__PURE__ */ p(
      A.button,
      {
        type: "button",
        id: a.triggerId,
        "aria-haspopup": "menu",
        "aria-expanded": a.open,
        "aria-controls": a.open ? a.contentId : void 0,
        "data-state": a.open ? "open" : "closed",
        "data-disabled": r ? "" : void 0,
        disabled: r,
        ...o,
        ref: i,
        onPointerDown: k(e.onPointerDown, (c) => {
          !r && c.button === 0 && c.ctrlKey === !1 && (a.onOpenToggle(), a.open || c.preventDefault());
        }),
        onKeyDown: k(e.onKeyDown, (c) => {
          r || (["Enter", " "].includes(c.key) && a.onOpenToggle(), c.key === "ArrowDown" && a.onOpenChange(!0), ["Enter", " ", "ArrowDown"].includes(c.key) && c.preventDefault());
        })
      }
    ) });
  }
);
Tu.displayName = _u;
var Cb = "DropdownMenuPortal", Du = (e) => {
  const { __scopeDropdownMenu: t, ...n } = e, r = Pe(t);
  return /* @__PURE__ */ p(ou, { ...r, ...n });
};
Du.displayName = Cb;
var Nu = "DropdownMenuContent", Ou = l.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, ...r } = e, o = ku(Nu, n), a = Pe(n), s = l.useRef(!1);
    return /* @__PURE__ */ p(
      au,
      {
        id: o.contentId,
        "aria-labelledby": o.triggerId,
        ...a,
        ...r,
        ref: t,
        onCloseAutoFocus: k(e.onCloseAutoFocus, (i) => {
          s.current || o.triggerRef.current?.focus(), s.current = !1, i.preventDefault();
        }),
        onInteractOutside: k(e.onInteractOutside, (i) => {
          const c = i.detail.originalEvent, u = c.button === 0 && c.ctrlKey === !0, d = c.button === 2 || u;
          (!o.modal || d) && (s.current = !0);
        }),
        style: {
          ...e.style,
          "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
          "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
          "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
          "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
          "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
        }
      }
    );
  }
);
Ou.displayName = Nu;
var Sb = "DropdownMenuGroup", xb = l.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, ...r } = e, o = Pe(n);
    return /* @__PURE__ */ p(su, { ...o, ...r, ref: t });
  }
);
xb.displayName = Sb;
var Pb = "DropdownMenuLabel", Eb = l.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, ...r } = e, o = Pe(n);
    return /* @__PURE__ */ p(iu, { ...o, ...r, ref: t });
  }
);
Eb.displayName = Pb;
var Mb = "DropdownMenuItem", Au = l.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, ...r } = e, o = Pe(n);
    return /* @__PURE__ */ p(cu, { ...o, ...r, ref: t });
  }
);
Au.displayName = Mb;
var kb = "DropdownMenuCheckboxItem", Rb = l.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...r } = e, o = Pe(n);
  return /* @__PURE__ */ p(lu, { ...o, ...r, ref: t });
});
Rb.displayName = kb;
var _b = "DropdownMenuRadioGroup", Tb = l.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...r } = e, o = Pe(n);
  return /* @__PURE__ */ p(uu, { ...o, ...r, ref: t });
});
Tb.displayName = _b;
var Db = "DropdownMenuRadioItem", Nb = l.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...r } = e, o = Pe(n);
  return /* @__PURE__ */ p(du, { ...o, ...r, ref: t });
});
Nb.displayName = Db;
var Ob = "DropdownMenuItemIndicator", Ab = l.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...r } = e, o = Pe(n);
  return /* @__PURE__ */ p(fu, { ...o, ...r, ref: t });
});
Ab.displayName = Ob;
var Ib = "DropdownMenuSeparator", Iu = l.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...r } = e, o = Pe(n);
  return /* @__PURE__ */ p(pu, { ...o, ...r, ref: t });
});
Iu.displayName = Ib;
var Fb = "DropdownMenuArrow", Lb = l.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, ...r } = e, o = Pe(n);
    return /* @__PURE__ */ p(hu, { ...o, ...r, ref: t });
  }
);
Lb.displayName = Fb;
var $b = "DropdownMenuSubTrigger", Wb = l.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...r } = e, o = Pe(n);
  return /* @__PURE__ */ p(mu, { ...o, ...r, ref: t });
});
Wb.displayName = $b;
var Vb = "DropdownMenuSubContent", Bb = l.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...r } = e, o = Pe(n);
  return /* @__PURE__ */ p(
    vu,
    {
      ...o,
      ...r,
      ref: t,
      style: {
        ...e.style,
        "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
        "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
        "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
      }
    }
  );
});
Bb.displayName = Vb;
var Hb = Ru, Yb = Tu, Gb = Du, Ub = Ou, zb = Au, Kb = Iu, Io, Zr = "HoverCard", [Fu] = ae(Zr, [
  Je
]), Qr = Je(), [jb, Jr] = Fu(Zr), Lu = (e) => {
  const {
    __scopeHoverCard: t,
    children: n,
    open: r,
    defaultOpen: o,
    onOpenChange: a,
    openDelay: s = 700,
    closeDelay: i = 300
  } = e, c = Qr(t), u = l.useRef(0), d = l.useRef(0), f = l.useRef(!1), h = l.useRef(!1), [m, g] = pe({
    prop: r,
    defaultProp: o ?? !1,
    onChange: a,
    caller: Zr
  }), v = l.useCallback(() => {
    clearTimeout(d.current), u.current = window.setTimeout(() => g(!0), s);
  }, [s, g]), y = l.useCallback(() => {
    clearTimeout(u.current), !f.current && !h.current && (d.current = window.setTimeout(() => g(!1), i));
  }, [i, g]), w = l.useCallback(() => g(!1), [g]);
  return l.useEffect(() => () => {
    clearTimeout(u.current), clearTimeout(d.current);
  }, []), /* @__PURE__ */ p(
    jb,
    {
      scope: t,
      open: m,
      onOpenChange: g,
      onOpen: v,
      onClose: y,
      onDismiss: w,
      hasSelectionRef: f,
      isPointerDownOnContentRef: h,
      children: /* @__PURE__ */ p(_n, { ...c, children: n })
    }
  );
};
Lu.displayName = Zr;
var $u = "HoverCardTrigger", Wu = l.forwardRef(
  (e, t) => {
    const { __scopeHoverCard: n, ...r } = e, o = Jr($u, n), a = Qr(n);
    return /* @__PURE__ */ p(nn, { asChild: !0, ...a, children: /* @__PURE__ */ p(
      A.a,
      {
        "data-state": o.open ? "open" : "closed",
        ...r,
        ref: t,
        onPointerEnter: k(e.onPointerEnter, wr(o.onOpen)),
        onPointerLeave: k(e.onPointerLeave, wr(o.onClose)),
        onFocus: k(e.onFocus, o.onOpen),
        onBlur: k(e.onBlur, o.onClose),
        onTouchStart: k(e.onTouchStart, (s) => s.preventDefault())
      }
    ) });
  }
);
Wu.displayName = $u;
var ss = "HoverCardPortal", [qb, Xb] = Fu(ss, {
  forceMount: void 0
}), Vu = (e) => {
  const { __scopeHoverCard: t, forceMount: n, children: r, container: o } = e, a = Jr(ss, t);
  return /* @__PURE__ */ p(qb, { scope: t, forceMount: n, children: /* @__PURE__ */ p(ie, { present: n || a.open, children: /* @__PURE__ */ p(bt, { asChild: !0, container: o, children: r }) }) });
};
Vu.displayName = ss;
var br = "HoverCardContent", Bu = l.forwardRef(
  (e, t) => {
    const n = Xb(br, e.__scopeHoverCard), { forceMount: r = n.forceMount, ...o } = e, a = Jr(br, e.__scopeHoverCard);
    return /* @__PURE__ */ p(ie, { present: r || a.open, children: /* @__PURE__ */ p(
      Zb,
      {
        "data-state": a.open ? "open" : "closed",
        ...o,
        onPointerEnter: k(e.onPointerEnter, wr(a.onOpen)),
        onPointerLeave: k(e.onPointerLeave, wr(a.onClose)),
        ref: t
      }
    ) });
  }
);
Bu.displayName = br;
var Zb = l.forwardRef((e, t) => {
  const {
    __scopeHoverCard: n,
    onEscapeKeyDown: r,
    onPointerDownOutside: o,
    onFocusOutside: a,
    onInteractOutside: s,
    ...i
  } = e, c = Jr(br, n), u = Qr(n), d = l.useRef(null), f = B(t, d), [h, m] = l.useState(!1);
  return l.useEffect(() => {
    if (h) {
      const g = document.body;
      return Io = g.style.userSelect || g.style.webkitUserSelect, g.style.userSelect = "none", g.style.webkitUserSelect = "none", () => {
        g.style.userSelect = Io, g.style.webkitUserSelect = Io;
      };
    }
  }, [h]), l.useEffect(() => {
    if (d.current) {
      const g = () => {
        m(!1), c.isPointerDownOnContentRef.current = !1, setTimeout(() => {
          document.getSelection()?.toString() !== "" && (c.hasSelectionRef.current = !0);
        });
      };
      return document.addEventListener("pointerup", g), () => {
        document.removeEventListener("pointerup", g), c.hasSelectionRef.current = !1, c.isPointerDownOnContentRef.current = !1;
      };
    }
  }, [c.isPointerDownOnContentRef, c.hasSelectionRef]), l.useEffect(() => {
    d.current && ew(d.current).forEach((v) => v.setAttribute("tabindex", "-1"));
  }), /* @__PURE__ */ p(
    yt,
    {
      asChild: !0,
      disableOutsidePointerEvents: !1,
      onInteractOutside: s,
      onEscapeKeyDown: r,
      onPointerDownOutside: o,
      onFocusOutside: k(a, (g) => {
        g.preventDefault();
      }),
      onDismiss: c.onDismiss,
      children: /* @__PURE__ */ p(
        Tn,
        {
          ...u,
          ...i,
          onPointerDown: k(i.onPointerDown, (g) => {
            g.currentTarget.contains(g.target) && m(!0), c.hasSelectionRef.current = !1, c.isPointerDownOnContentRef.current = !0;
          }),
          ref: f,
          style: {
            ...i.style,
            userSelect: h ? "text" : void 0,
            // Safari requires prefix
            WebkitUserSelect: h ? "text" : void 0,
            "--radix-hover-card-content-transform-origin": "var(--radix-popper-transform-origin)",
            "--radix-hover-card-content-available-width": "var(--radix-popper-available-width)",
            "--radix-hover-card-content-available-height": "var(--radix-popper-available-height)",
            "--radix-hover-card-trigger-width": "var(--radix-popper-anchor-width)",
            "--radix-hover-card-trigger-height": "var(--radix-popper-anchor-height)"
          }
        }
      )
    }
  );
}), Qb = "HoverCardArrow", Jb = l.forwardRef(
  (e, t) => {
    const { __scopeHoverCard: n, ...r } = e, o = Qr(n);
    return /* @__PURE__ */ p(Dn, { ...o, ...r, ref: t });
  }
);
Jb.displayName = Qb;
function wr(e) {
  return (t) => t.pointerType === "touch" ? void 0 : e();
}
function ew(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (r) => r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
  });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return t;
}
var tw = Lu, nw = Wu, rw = Vu, ow = Bu;
function wn(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
var eo = "Popover", [Hu] = ae(eo, [
  Je
]), In = Je(), [aw, Ct] = Hu(eo), Yu = (e) => {
  const {
    __scopePopover: t,
    children: n,
    open: r,
    defaultOpen: o,
    onOpenChange: a,
    modal: s = !1
  } = e, i = In(t), c = l.useRef(null), [u, d] = l.useState(!1), [f, h] = pe({
    prop: r,
    defaultProp: o ?? !1,
    onChange: a,
    caller: eo
  });
  return /* @__PURE__ */ p(_n, { ...i, children: /* @__PURE__ */ p(
    aw,
    {
      scope: t,
      contentId: Re(),
      triggerRef: c,
      open: f,
      onOpenChange: h,
      onOpenToggle: l.useCallback(() => h((m) => !m), [h]),
      hasCustomAnchor: u,
      onCustomAnchorAdd: l.useCallback(() => d(!0), []),
      onCustomAnchorRemove: l.useCallback(() => d(!1), []),
      modal: s,
      children: n
    }
  ) });
};
Yu.displayName = eo;
var Gu = "PopoverAnchor", sw = l.forwardRef(
  (e, t) => {
    const { __scopePopover: n, ...r } = e, o = Ct(Gu, n), a = In(n), { onCustomAnchorAdd: s, onCustomAnchorRemove: i } = o;
    return l.useEffect(() => (s(), () => i()), [s, i]), /* @__PURE__ */ p(nn, { ...a, ...r, ref: t });
  }
);
sw.displayName = Gu;
var Uu = "PopoverTrigger", zu = l.forwardRef(
  (e, t) => {
    const { __scopePopover: n, ...r } = e, o = Ct(Uu, n), a = In(n), s = B(t, o.triggerRef), i = /* @__PURE__ */ p(
      A.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": o.open,
        "aria-controls": o.open ? o.contentId : void 0,
        "data-state": Zu(o.open),
        ...r,
        ref: s,
        onClick: k(e.onClick, o.onOpenToggle)
      }
    );
    return o.hasCustomAnchor ? i : /* @__PURE__ */ p(nn, { asChild: !0, ...a, children: i });
  }
);
zu.displayName = Uu;
var is = "PopoverPortal", [iw, cw] = Hu(is, {
  forceMount: void 0
}), Ku = (e) => {
  const { __scopePopover: t, forceMount: n, children: r, container: o } = e, a = Ct(is, t);
  return /* @__PURE__ */ p(iw, { scope: t, forceMount: n, children: /* @__PURE__ */ p(ie, { present: n || a.open, children: /* @__PURE__ */ p(bt, { asChild: !0, container: o, children: r }) }) });
};
Ku.displayName = is;
var Kt = "PopoverContent", ju = l.forwardRef(
  (e, t) => {
    const n = cw(Kt, e.__scopePopover), { forceMount: r = n.forceMount, ...o } = e, a = Ct(Kt, e.__scopePopover);
    return /* @__PURE__ */ p(ie, { present: r || a.open, children: a.modal ? /* @__PURE__ */ p(uw, { ...o, ref: t }) : /* @__PURE__ */ p(dw, { ...o, ref: t }) });
  }
);
ju.displayName = Kt;
var lw = /* @__PURE__ */ Rt("PopoverContent.RemoveScroll"), uw = l.forwardRef(
  (e, t) => {
    const n = Ct(Kt, e.__scopePopover), r = l.useRef(null), o = B(t, r), a = l.useRef(!1);
    return l.useEffect(() => {
      const s = r.current;
      if (s) return Lr(s);
    }, []), /* @__PURE__ */ p(En, { as: lw, allowPinchZoom: !0, children: /* @__PURE__ */ p(
      qu,
      {
        ...e,
        ref: o,
        trapFocus: n.open,
        disableOutsidePointerEvents: !0,
        onCloseAutoFocus: k(e.onCloseAutoFocus, (s) => {
          s.preventDefault(), a.current || n.triggerRef.current?.focus();
        }),
        onPointerDownOutside: k(
          e.onPointerDownOutside,
          (s) => {
            const i = s.detail.originalEvent, c = i.button === 0 && i.ctrlKey === !0, u = i.button === 2 || c;
            a.current = u;
          },
          { checkForDefaultPrevented: !1 }
        ),
        onFocusOutside: k(
          e.onFocusOutside,
          (s) => s.preventDefault(),
          { checkForDefaultPrevented: !1 }
        )
      }
    ) });
  }
), dw = l.forwardRef(
  (e, t) => {
    const n = Ct(Kt, e.__scopePopover), r = l.useRef(!1), o = l.useRef(!1);
    return /* @__PURE__ */ p(
      qu,
      {
        ...e,
        ref: t,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (a) => {
          e.onCloseAutoFocus?.(a), a.defaultPrevented || (r.current || n.triggerRef.current?.focus(), a.preventDefault()), r.current = !1, o.current = !1;
        },
        onInteractOutside: (a) => {
          e.onInteractOutside?.(a), a.defaultPrevented || (r.current = !0, a.detail.originalEvent.type === "pointerdown" && (o.current = !0));
          const s = a.target;
          n.triggerRef.current?.contains(s) && a.preventDefault(), a.detail.originalEvent.type === "focusin" && o.current && a.preventDefault();
        }
      }
    );
  }
), qu = l.forwardRef(
  (e, t) => {
    const {
      __scopePopover: n,
      trapFocus: r,
      onOpenAutoFocus: o,
      onCloseAutoFocus: a,
      disableOutsidePointerEvents: s,
      onEscapeKeyDown: i,
      onPointerDownOutside: c,
      onFocusOutside: u,
      onInteractOutside: d,
      ...f
    } = e, h = Ct(Kt, n), m = In(n);
    return Ir(), /* @__PURE__ */ p(
      Pn,
      {
        asChild: !0,
        loop: !0,
        trapped: r,
        onMountAutoFocus: o,
        onUnmountAutoFocus: a,
        children: /* @__PURE__ */ p(
          yt,
          {
            asChild: !0,
            disableOutsidePointerEvents: s,
            onInteractOutside: d,
            onEscapeKeyDown: i,
            onPointerDownOutside: c,
            onFocusOutside: u,
            onDismiss: () => h.onOpenChange(!1),
            deferPointerDownOutside: !0,
            children: /* @__PURE__ */ p(
              Tn,
              {
                "data-state": Zu(h.open),
                role: "dialog",
                id: h.contentId,
                ...m,
                ...f,
                ref: t,
                style: {
                  ...f.style,
                  "--radix-popover-content-transform-origin": "var(--radix-popper-transform-origin)",
                  "--radix-popover-content-available-width": "var(--radix-popper-available-width)",
                  "--radix-popover-content-available-height": "var(--radix-popper-available-height)",
                  "--radix-popover-trigger-width": "var(--radix-popper-anchor-width)",
                  "--radix-popover-trigger-height": "var(--radix-popper-anchor-height)"
                }
              }
            )
          }
        )
      }
    );
  }
), Xu = "PopoverClose", fw = l.forwardRef(
  (e, t) => {
    const { __scopePopover: n, ...r } = e, o = Ct(Xu, n);
    return /* @__PURE__ */ p(
      A.button,
      {
        type: "button",
        ...r,
        ref: t,
        onClick: k(e.onClick, () => o.onOpenChange(!1))
      }
    );
  }
);
fw.displayName = Xu;
var pw = "PopoverArrow", hw = l.forwardRef(
  (e, t) => {
    const { __scopePopover: n, ...r } = e, o = In(n);
    return /* @__PURE__ */ p(Dn, { ...o, ...r, ref: t });
  }
);
hw.displayName = pw;
function Zu(e) {
  return e ? "open" : "closed";
}
var mw = Yu, vw = zu, gw = Ku, yw = ju, cs = "Progress", ls = 100, [bw] = ae(cs), [ww, Cw] = bw(cs), Qu = l.forwardRef(
  (e, t) => {
    const {
      __scopeProgress: n,
      value: r = null,
      max: o,
      getValueLabel: a = Sw,
      ...s
    } = e;
    (o || o === 0) && !Si(o) && console.error(xw(`${o}`, "Progress"));
    const i = Si(o) ? o : ls;
    r !== null && !xi(r, i) && console.error(Pw(`${r}`, "Progress"));
    const c = xi(r, i) ? r : null, u = Cr(c) ? a(c, i) : void 0;
    return /* @__PURE__ */ p(ww, { scope: n, value: c, max: i, children: /* @__PURE__ */ p(
      A.div,
      {
        "aria-valuemax": i,
        "aria-valuemin": 0,
        "aria-valuenow": Cr(c) ? c : void 0,
        "aria-valuetext": u,
        role: "progressbar",
        "data-state": td(c, i),
        "data-value": c ?? void 0,
        "data-max": i,
        ...s,
        ref: t
      }
    ) });
  }
);
Qu.displayName = cs;
var Ju = "ProgressIndicator", ed = l.forwardRef(
  (e, t) => {
    const { __scopeProgress: n, ...r } = e, o = Cw(Ju, n);
    return /* @__PURE__ */ p(
      A.div,
      {
        "data-state": td(o.value, o.max),
        "data-value": o.value ?? void 0,
        "data-max": o.max,
        ...r,
        ref: t
      }
    );
  }
);
ed.displayName = Ju;
function Sw(e, t) {
  return `${Math.round(e / t * 100)}%`;
}
function td(e, t) {
  return e == null ? "indeterminate" : e === t ? "complete" : "loading";
}
function Cr(e) {
  return typeof e == "number";
}
function Si(e) {
  return Cr(e) && !isNaN(e) && e > 0;
}
function xi(e, t) {
  return Cr(e) && !isNaN(e) && e <= t && e >= 0;
}
function xw(e, t) {
  return `Invalid prop \`max\` of value \`${e}\` supplied to \`${t}\`. Only numbers greater than 0 are valid max values. Defaulting to \`${ls}\`.`;
}
function Pw(e, t) {
  return `Invalid prop \`value\` of value \`${e}\` supplied to \`${t}\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${ls} if no \`max\` prop is set)
  - \`null\` or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`;
}
var Ew = Qu, Mw = ed, us = "Radio", [kw, nd] = ae(us), [Rw, to] = kw(us);
function rd(e) {
  const {
    __scopeRadio: t,
    checked: n = !1,
    children: r,
    disabled: o,
    form: a,
    name: s,
    onCheck: i,
    required: c,
    value: u = "on",
    // @ts-expect-error
    internal_do_not_use_render: d
  } = e, [f, h] = l.useState(null), [m, g] = l.useState(null), v = l.useRef(!1), y = f ? !!a || !!f.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    !0
  ), w = {
    checked: n,
    disabled: o,
    required: c,
    name: s,
    form: a,
    value: u,
    control: f,
    setControl: h,
    hasConsumerStoppedPropagationRef: v,
    isFormControl: y,
    bubbleInput: m,
    setBubbleInput: g,
    onCheck: () => i?.()
  };
  return /* @__PURE__ */ p(Rw, { scope: t, ...w, children: Tw(d) ? d(w) : r });
}
var od = "RadioTrigger", ds = l.forwardRef(
  ({ __scopeRadio: e, onClick: t, ...n }, r) => {
    const {
      checked: o,
      disabled: a,
      value: s,
      setControl: i,
      onCheck: c,
      hasConsumerStoppedPropagationRef: u,
      isFormControl: d,
      bubbleInput: f
    } = to(od, e), h = B(r, i);
    return /* @__PURE__ */ p(
      A.button,
      {
        type: "button",
        role: "radio",
        "aria-checked": o,
        "data-state": cd(o),
        "data-disabled": a ? "" : void 0,
        disabled: a,
        value: s,
        ...n,
        ref: h,
        onClick: k(t, (m) => {
          o || c(), f && d && (u.current = m.isPropagationStopped(), u.current || m.stopPropagation());
        })
      }
    );
  }
);
ds.displayName = od;
var _w = l.forwardRef(
  (e, t) => {
    const { __scopeRadio: n, name: r, checked: o, required: a, disabled: s, value: i, onCheck: c, form: u, ...d } = e;
    return /* @__PURE__ */ p(
      rd,
      {
        __scopeRadio: n,
        checked: o,
        disabled: s,
        required: a,
        onCheck: c,
        name: r,
        form: u,
        value: i,
        internal_do_not_use_render: ({ isFormControl: f }) => /* @__PURE__ */ F(ge, { children: [
          /* @__PURE__ */ p(
            ds,
            {
              ...d,
              ref: t,
              __scopeRadio: n
            }
          ),
          f && /* @__PURE__ */ p(
            fs,
            {
              __scopeRadio: n
            }
          )
        ] })
      }
    );
  }
);
_w.displayName = us;
var ad = "RadioIndicator", sd = l.forwardRef(
  (e, t) => {
    const { __scopeRadio: n, forceMount: r, ...o } = e, a = to(ad, n);
    return /* @__PURE__ */ p(ie, { present: r || a.checked, children: /* @__PURE__ */ p(
      A.span,
      {
        "data-state": cd(a.checked),
        "data-disabled": a.disabled ? "" : void 0,
        ...o,
        ref: t
      }
    ) });
  }
);
sd.displayName = ad;
var id = "RadioBubbleInput", fs = l.forwardRef(
  ({ __scopeRadio: e, ...t }, n) => {
    const {
      control: r,
      checked: o,
      required: a,
      disabled: s,
      name: i,
      value: c,
      form: u,
      bubbleInput: d,
      setBubbleInput: f,
      hasConsumerStoppedPropagationRef: h
    } = to(id, e), m = B(n, f), g = Mn(o), v = kn(r);
    l.useEffect(() => {
      const w = d;
      if (!w) return;
      const b = window.HTMLInputElement.prototype, S = Object.getOwnPropertyDescriptor(
        b,
        "checked"
      ).set, x = !h.current;
      if (g !== o && S) {
        const P = new Event("click", { bubbles: x });
        S.call(w, o), w.dispatchEvent(P);
      }
    }, [d, g, o, h]);
    const y = l.useRef(o);
    return /* @__PURE__ */ p(
      A.input,
      {
        type: "radio",
        "aria-hidden": !0,
        defaultChecked: y.current,
        required: a,
        disabled: s,
        name: i,
        value: c,
        form: u,
        ...t,
        tabIndex: -1,
        ref: m,
        style: {
          ...t.style,
          ...v,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0,
          // We transform because the input is absolutely positioned but we have
          // rendered it **after** the button. This pulls it back to sit on top
          // of the button.
          transform: "translateX(-100%)"
        }
      }
    );
  }
);
fs.displayName = id;
function Tw(e) {
  return typeof e == "function";
}
function cd(e) {
  return e ? "checked" : "unchecked";
}
var Dw = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"], no = "RadioGroup", [Nw] = ae(no, [
  wt,
  nd
]), ld = wt(), ro = nd(), [Ow, Aw] = Nw(no), ps = l.forwardRef(
  (e, t) => {
    const {
      __scopeRadioGroup: n,
      name: r,
      defaultValue: o,
      value: a,
      required: s = !1,
      disabled: i = !1,
      orientation: c,
      dir: u,
      loop: d = !0,
      onValueChange: f,
      ...h
    } = e, m = ld(n), g = ct(u), [v, y] = pe({
      prop: a,
      defaultProp: o ?? null,
      onChange: f,
      caller: no
    });
    return /* @__PURE__ */ p(
      Ow,
      {
        scope: n,
        name: r,
        required: s,
        disabled: i,
        value: v,
        onValueChange: y,
        children: /* @__PURE__ */ p(
          Gr,
          {
            asChild: !0,
            ...m,
            orientation: c,
            dir: g,
            loop: d,
            children: /* @__PURE__ */ p(
              A.div,
              {
                role: "radiogroup",
                "aria-required": s,
                "aria-orientation": c,
                "data-disabled": i ? "" : void 0,
                dir: g,
                ...h,
                ref: t
              }
            )
          }
        )
      }
    );
  }
);
ps.displayName = no;
var Iw = "RadioGroupItem", Fw = "RadioGroupItemProvider", ud = "RadioGroupItemTrigger", Lw = "RadioGroupItemBubbleInput";
function $w(e) {
  const {
    __scopeRadioGroup: t,
    value: n,
    disabled: r,
    children: o,
    // @ts-expect-error
    internal_do_not_use_render: a
  } = e, s = Aw(Fw, t), i = ro(t), c = s.disabled || r;
  return /* @__PURE__ */ p(
    rd,
    {
      ...i,
      checked: s.value === n,
      disabled: c,
      required: s.required,
      name: s.name,
      value: n,
      onCheck: () => s.onValueChange(n),
      internal_do_not_use_render: a,
      children: o
    }
  );
}
var dd = l.forwardRef((e, t) => {
  const { __scopeRadioGroup: n, ...r } = e, o = ld(n), a = ro(n), { checked: s, disabled: i } = to(ud, a.__scopeRadio), c = l.useRef(null), u = B(t, c), d = l.useRef(!1);
  return l.useEffect(() => {
    const f = (m) => {
      Dw.includes(m.key) && (d.current = !0);
    }, h = () => d.current = !1;
    return document.addEventListener("keydown", f), document.addEventListener("keyup", h), () => {
      document.removeEventListener("keydown", f), document.removeEventListener("keyup", h);
    };
  }, []), /* @__PURE__ */ p(
    Ur,
    {
      asChild: !0,
      ...o,
      focusable: !i,
      active: s,
      children: /* @__PURE__ */ p(
        ds,
        {
          ...a,
          ...r,
          ref: u,
          onKeyDown: k(r.onKeyDown, (f) => {
            f.key === "Enter" && f.preventDefault();
          }),
          onFocus: k(r.onFocus, () => {
            d.current && c.current?.click();
          })
        }
      )
    }
  );
});
dd.displayName = ud;
var fd = l.forwardRef(
  (e, t) => {
    const { __scopeRadioGroup: n, value: r, disabled: o, ...a } = e;
    return /* @__PURE__ */ p(
      $w,
      {
        __scopeRadioGroup: n,
        value: r,
        disabled: o,
        internal_do_not_use_render: ({ isFormControl: s }) => /* @__PURE__ */ F(ge, { children: [
          /* @__PURE__ */ p(
            dd,
            {
              ...a,
              ref: t,
              __scopeRadioGroup: n
            }
          ),
          s && /* @__PURE__ */ p(
            pd,
            {
              __scopeRadioGroup: n
            }
          )
        ] })
      }
    );
  }
);
fd.displayName = Iw;
var pd = l.forwardRef((e, t) => {
  const { __scopeRadioGroup: n, ...r } = e, o = ro(n);
  return /* @__PURE__ */ p(fs, { ...o, ...r, ref: t });
});
pd.displayName = Lw;
var Ww = "RadioGroupIndicator", hd = l.forwardRef(
  (e, t) => {
    const { __scopeRadioGroup: n, ...r } = e, o = ro(n);
    return /* @__PURE__ */ p(sd, { ...o, ...r, ref: t });
  }
);
hd.displayName = Ww;
function Vw(e, t) {
  return l.useReducer((n, r) => t[n][r] ?? n, e);
}
var hs = "ScrollArea", [md] = ae(hs), [Bw, Le] = md(hs), vd = l.forwardRef(
  (e, t) => {
    const {
      __scopeScrollArea: n,
      type: r = "hover",
      dir: o,
      scrollHideDelay: a = 600,
      ...s
    } = e, [i, c] = l.useState(null), [u, d] = l.useState(null), [f, h] = l.useState(null), [m, g] = l.useState(null), [v, y] = l.useState(null), [w, b] = l.useState(0), [C, S] = l.useState(0), [x, P] = l.useState(!1), [E, T] = l.useState(!1), D = B(t, c), O = ct(o);
    return /* @__PURE__ */ p(
      Bw,
      {
        scope: n,
        type: r,
        dir: O,
        scrollHideDelay: a,
        scrollArea: i,
        viewport: u,
        onViewportChange: d,
        content: f,
        onContentChange: h,
        scrollbarX: m,
        onScrollbarXChange: g,
        scrollbarXEnabled: x,
        onScrollbarXEnabledChange: P,
        scrollbarY: v,
        onScrollbarYChange: y,
        scrollbarYEnabled: E,
        onScrollbarYEnabledChange: T,
        onCornerWidthChange: b,
        onCornerHeightChange: S,
        children: /* @__PURE__ */ p(
          A.div,
          {
            dir: O,
            ...s,
            ref: D,
            style: {
              position: "relative",
              // Pass corner sizes as CSS vars to reduce re-renders of context consumers
              "--radix-scroll-area-corner-width": w + "px",
              "--radix-scroll-area-corner-height": C + "px",
              ...e.style
            }
          }
        )
      }
    );
  }
);
vd.displayName = hs;
var gd = "ScrollAreaViewport", yd = l.forwardRef(
  (e, t) => {
    const { __scopeScrollArea: n, children: r, nonce: o, ...a } = e, s = Le(gd, n), i = l.useRef(null), c = B(t, i, s.onViewportChange);
    return /* @__PURE__ */ F(ge, { children: [
      /* @__PURE__ */ p(Hw, { nonce: o }),
      /* @__PURE__ */ p(
        A.div,
        {
          "data-radix-scroll-area-viewport": "",
          ...a,
          ref: c,
          style: {
            /**
             * We don't support `visible` because the intention is to have at least one scrollbar
             * if this component is used and `visible` will behave like `auto` in that case
             * https://developer.mozilla.org/en-US/docs/Web/CSS/overflow#description
             *
             * We don't handle `auto` because the intention is for the native implementation
             * to be hidden if using this component. We just want to ensure the node is scrollable
             * so could have used either `scroll` or `auto` here. We picked `scroll` to prevent
             * the browser from having to work out whether to render native scrollbars or not,
             * we tell it to with the intention of hiding them in CSS.
             */
            overflowX: s.scrollbarXEnabled ? "scroll" : "hidden",
            overflowY: s.scrollbarYEnabled ? "scroll" : "hidden",
            ...e.style
          },
          children: /* @__PURE__ */ p("div", { ref: s.onContentChange, style: { minWidth: "100%", display: "table" }, children: r })
        }
      )
    ] });
  }
);
yd.displayName = gd;
var Hw = l.memo(
  ({ nonce: e }) => /* @__PURE__ */ p(
    "style",
    {
      dangerouslySetInnerHTML: {
        __html: "[data-radix-scroll-area-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-scroll-area-viewport]::-webkit-scrollbar{display:none}"
      },
      nonce: e
    }
  ),
  (e, t) => e.nonce === t.nonce
), et = "ScrollAreaScrollbar", bd = l.forwardRef(
  (e, t) => {
    const { forceMount: n, ...r } = e, o = Le(et, e.__scopeScrollArea), { onScrollbarXEnabledChange: a, onScrollbarYEnabledChange: s } = o, i = e.orientation === "horizontal";
    return l.useEffect(() => (i ? a(!0) : s(!0), () => {
      i ? a(!1) : s(!1);
    }), [i, a, s]), o.type === "hover" ? /* @__PURE__ */ p(Yw, { ...r, ref: t, forceMount: n }) : o.type === "scroll" ? /* @__PURE__ */ p(Gw, { ...r, ref: t, forceMount: n }) : o.type === "auto" ? /* @__PURE__ */ p(wd, { ...r, ref: t, forceMount: n }) : o.type === "always" ? /* @__PURE__ */ p(ms, { ...r, ref: t, "data-state": "visible" }) : null;
  }
);
bd.displayName = et;
var Yw = l.forwardRef((e, t) => {
  const { forceMount: n, ...r } = e, o = Le(et, e.__scopeScrollArea), [a, s] = l.useState(!1);
  return l.useEffect(() => {
    const i = o.scrollArea;
    let c = 0;
    if (i) {
      const u = () => {
        window.clearTimeout(c), s(!0);
      }, d = () => {
        c = window.setTimeout(() => s(!1), o.scrollHideDelay);
      };
      return i.addEventListener("pointerenter", u), i.addEventListener("pointerleave", d), () => {
        window.clearTimeout(c), i.removeEventListener("pointerenter", u), i.removeEventListener("pointerleave", d);
      };
    }
  }, [o.scrollArea, o.scrollHideDelay]), /* @__PURE__ */ p(ie, { present: n || a, children: /* @__PURE__ */ p(
    wd,
    {
      "data-state": a ? "visible" : "hidden",
      ...r,
      ref: t
    }
  ) });
}), Gw = l.forwardRef((e, t) => {
  const { forceMount: n, ...r } = e, o = Le(et, e.__scopeScrollArea), a = e.orientation === "horizontal", s = ao(() => c("SCROLL_END"), 100), [i, c] = Vw("hidden", {
    hidden: {
      SCROLL: "scrolling"
    },
    scrolling: {
      SCROLL_END: "idle",
      POINTER_ENTER: "interacting"
    },
    interacting: {
      SCROLL: "interacting",
      POINTER_LEAVE: "idle"
    },
    idle: {
      HIDE: "hidden",
      SCROLL: "scrolling",
      POINTER_ENTER: "interacting"
    }
  });
  return l.useEffect(() => {
    if (i === "idle") {
      const u = window.setTimeout(() => c("HIDE"), o.scrollHideDelay);
      return () => window.clearTimeout(u);
    }
  }, [i, o.scrollHideDelay, c]), l.useEffect(() => {
    const u = o.viewport, d = a ? "scrollLeft" : "scrollTop";
    if (u) {
      let f = u[d];
      const h = () => {
        const m = u[d];
        f !== m && (c("SCROLL"), s()), f = m;
      };
      return u.addEventListener("scroll", h), () => u.removeEventListener("scroll", h);
    }
  }, [o.viewport, a, c, s]), /* @__PURE__ */ p(ie, { present: n || i !== "hidden", children: /* @__PURE__ */ p(
    ms,
    {
      "data-state": i === "hidden" ? "hidden" : "visible",
      ...r,
      ref: t,
      onPointerEnter: k(e.onPointerEnter, () => c("POINTER_ENTER")),
      onPointerLeave: k(e.onPointerLeave, () => c("POINTER_LEAVE"))
    }
  ) });
}), wd = l.forwardRef((e, t) => {
  const n = Le(et, e.__scopeScrollArea), { forceMount: r, ...o } = e, [a, s] = l.useState(!1), i = e.orientation === "horizontal", c = ao(() => {
    if (n.viewport) {
      const u = n.viewport.offsetWidth < n.viewport.scrollWidth, d = n.viewport.offsetHeight < n.viewport.scrollHeight;
      s(i ? u : d);
    }
  }, 10);
  return jt(n.viewport, c), jt(n.content, c), /* @__PURE__ */ p(ie, { present: r || a, children: /* @__PURE__ */ p(
    ms,
    {
      "data-state": a ? "visible" : "hidden",
      ...o,
      ref: t
    }
  ) });
}), ms = l.forwardRef((e, t) => {
  const { orientation: n = "vertical", ...r } = e, o = Le(et, e.__scopeScrollArea), a = l.useRef(null), s = l.useRef(0), [i, c] = l.useState({
    content: 0,
    viewport: 0,
    scrollbar: { size: 0, paddingStart: 0, paddingEnd: 0 }
  }), u = Ed(i.viewport, i.content), d = {
    ...r,
    sizes: i,
    onSizesChange: c,
    hasThumb: u > 0 && u < 1,
    onThumbChange: (h) => a.current = h,
    onThumbPointerUp: () => s.current = 0,
    onThumbPointerDown: (h) => s.current = h
  };
  function f(h, m) {
    return Xw(h, s.current, i, m);
  }
  return n === "horizontal" ? /* @__PURE__ */ p(
    Uw,
    {
      ...d,
      ref: t,
      onThumbPositionChange: () => {
        if (o.viewport && a.current) {
          const h = o.viewport.scrollLeft, m = Pi(h, i, o.dir);
          a.current.style.transform = `translate3d(${m}px, 0, 0)`;
        }
      },
      onWheelScroll: (h) => {
        o.viewport && (o.viewport.scrollLeft = h);
      },
      onDragScroll: (h) => {
        o.viewport && (o.viewport.scrollLeft = f(h, o.dir));
      }
    }
  ) : n === "vertical" ? /* @__PURE__ */ p(
    zw,
    {
      ...d,
      ref: t,
      onThumbPositionChange: () => {
        if (o.viewport && a.current) {
          const h = o.viewport.scrollTop, m = Pi(h, i);
          a.current.style.transform = `translate3d(0, ${m}px, 0)`;
        }
      },
      onWheelScroll: (h) => {
        o.viewport && (o.viewport.scrollTop = h);
      },
      onDragScroll: (h) => {
        o.viewport && (o.viewport.scrollTop = f(h));
      }
    }
  ) : null;
}), Uw = l.forwardRef((e, t) => {
  const { sizes: n, onSizesChange: r, ...o } = e, a = Le(et, e.__scopeScrollArea), [s, i] = l.useState(), c = l.useRef(null), u = B(t, c, a.onScrollbarXChange);
  return l.useEffect(() => {
    c.current && i(getComputedStyle(c.current));
  }, [c]), /* @__PURE__ */ p(
    Sd,
    {
      "data-orientation": "horizontal",
      ...o,
      ref: u,
      sizes: n,
      style: {
        bottom: 0,
        left: a.dir === "rtl" ? "var(--radix-scroll-area-corner-width)" : 0,
        right: a.dir === "ltr" ? "var(--radix-scroll-area-corner-width)" : 0,
        "--radix-scroll-area-thumb-width": oo(n) + "px",
        ...e.style
      },
      onThumbPointerDown: (d) => e.onThumbPointerDown(d.x),
      onDragScroll: (d) => e.onDragScroll(d.x),
      onWheelScroll: (d, f) => {
        if (a.viewport) {
          const h = a.viewport.scrollLeft + d.deltaX;
          e.onWheelScroll(h), kd(h, f) && d.preventDefault();
        }
      },
      onResize: () => {
        c.current && a.viewport && s && r({
          content: a.viewport.scrollWidth,
          viewport: a.viewport.offsetWidth,
          scrollbar: {
            size: c.current.clientWidth,
            paddingStart: xr(s.paddingLeft),
            paddingEnd: xr(s.paddingRight)
          }
        });
      }
    }
  );
}), zw = l.forwardRef((e, t) => {
  const { sizes: n, onSizesChange: r, ...o } = e, a = Le(et, e.__scopeScrollArea), [s, i] = l.useState(), c = l.useRef(null), u = B(t, c, a.onScrollbarYChange);
  return l.useEffect(() => {
    c.current && i(getComputedStyle(c.current));
  }, [c]), /* @__PURE__ */ p(
    Sd,
    {
      "data-orientation": "vertical",
      ...o,
      ref: u,
      sizes: n,
      style: {
        top: 0,
        right: a.dir === "ltr" ? 0 : void 0,
        left: a.dir === "rtl" ? 0 : void 0,
        bottom: "var(--radix-scroll-area-corner-height)",
        "--radix-scroll-area-thumb-height": oo(n) + "px",
        ...e.style
      },
      onThumbPointerDown: (d) => e.onThumbPointerDown(d.y),
      onDragScroll: (d) => e.onDragScroll(d.y),
      onWheelScroll: (d, f) => {
        if (a.viewport) {
          const h = a.viewport.scrollTop + d.deltaY;
          e.onWheelScroll(h), kd(h, f) && d.preventDefault();
        }
      },
      onResize: () => {
        c.current && a.viewport && s && r({
          content: a.viewport.scrollHeight,
          viewport: a.viewport.offsetHeight,
          scrollbar: {
            size: c.current.clientHeight,
            paddingStart: xr(s.paddingTop),
            paddingEnd: xr(s.paddingBottom)
          }
        });
      }
    }
  );
}), [Kw, Cd] = md(et), Sd = l.forwardRef((e, t) => {
  const {
    __scopeScrollArea: n,
    sizes: r,
    hasThumb: o,
    onThumbChange: a,
    onThumbPointerUp: s,
    onThumbPointerDown: i,
    onThumbPositionChange: c,
    onDragScroll: u,
    onWheelScroll: d,
    onResize: f,
    ...h
  } = e, m = Le(et, n), [g, v] = l.useState(null), y = B(t, v), w = l.useRef(null), b = l.useRef(""), C = m.viewport, S = r.content - r.viewport, x = le(d), P = le(c), E = ao(f, 10);
  function T(D) {
    if (w.current) {
      const O = D.clientX - w.current.left, R = D.clientY - w.current.top;
      u({ x: O, y: R });
    }
  }
  return l.useEffect(() => {
    const D = (O) => {
      const R = O.target;
      g?.contains(R) && x(O, S);
    };
    return document.addEventListener("wheel", D, { passive: !1 }), () => document.removeEventListener("wheel", D, { passive: !1 });
  }, [C, g, S, x]), l.useEffect(P, [r, P]), jt(g, E), jt(m.content, E), /* @__PURE__ */ p(
    Kw,
    {
      scope: n,
      scrollbar: g,
      hasThumb: o,
      onThumbChange: le(a),
      onThumbPointerUp: le(s),
      onThumbPositionChange: P,
      onThumbPointerDown: le(i),
      children: /* @__PURE__ */ p(
        A.div,
        {
          ...h,
          ref: y,
          style: { position: "absolute", ...h.style },
          onPointerDown: k(e.onPointerDown, (D) => {
            D.button === 0 && (D.target.setPointerCapture(D.pointerId), w.current = g.getBoundingClientRect(), b.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", m.viewport && (m.viewport.style.scrollBehavior = "auto"), T(D));
          }),
          onPointerMove: k(e.onPointerMove, T),
          onPointerUp: k(e.onPointerUp, (D) => {
            const O = D.target;
            O.hasPointerCapture(D.pointerId) && O.releasePointerCapture(D.pointerId), document.body.style.webkitUserSelect = b.current, m.viewport && (m.viewport.style.scrollBehavior = ""), w.current = null;
          })
        }
      )
    }
  );
}), Sr = "ScrollAreaThumb", xd = l.forwardRef(
  (e, t) => {
    const { forceMount: n, ...r } = e, o = Cd(Sr, e.__scopeScrollArea);
    return /* @__PURE__ */ p(ie, { present: n || o.hasThumb, children: /* @__PURE__ */ p(jw, { ref: t, ...r }) });
  }
), jw = l.forwardRef(
  (e, t) => {
    const { __scopeScrollArea: n, style: r, ...o } = e, a = Le(Sr, n), s = Cd(Sr, n), { onThumbPositionChange: i } = s, c = B(t, s.onThumbChange), u = l.useRef(void 0), d = ao(() => {
      u.current && (u.current(), u.current = void 0);
    }, 100);
    return l.useEffect(() => {
      const f = a.viewport;
      if (f) {
        const h = () => {
          if (d(), !u.current) {
            const m = Zw(f, i);
            u.current = m, i();
          }
        };
        return i(), f.addEventListener("scroll", h), () => f.removeEventListener("scroll", h);
      }
    }, [a.viewport, d, i]), /* @__PURE__ */ p(
      A.div,
      {
        "data-state": s.hasThumb ? "visible" : "hidden",
        ...o,
        ref: c,
        style: {
          width: "var(--radix-scroll-area-thumb-width)",
          height: "var(--radix-scroll-area-thumb-height)",
          ...r
        },
        onPointerDownCapture: k(e.onPointerDownCapture, (f) => {
          const m = f.target.getBoundingClientRect(), g = f.clientX - m.left, v = f.clientY - m.top;
          s.onThumbPointerDown({ x: g, y: v });
        }),
        onPointerUp: k(e.onPointerUp, s.onThumbPointerUp)
      }
    );
  }
);
xd.displayName = Sr;
var vs = "ScrollAreaCorner", Pd = l.forwardRef(
  (e, t) => {
    const n = Le(vs, e.__scopeScrollArea), r = !!(n.scrollbarX && n.scrollbarY);
    return n.type !== "scroll" && r ? /* @__PURE__ */ p(qw, { ...e, ref: t }) : null;
  }
);
Pd.displayName = vs;
var qw = l.forwardRef((e, t) => {
  const { __scopeScrollArea: n, ...r } = e, o = Le(vs, n), [a, s] = l.useState(0), [i, c] = l.useState(0), u = !!(a && i);
  return jt(o.scrollbarX, () => {
    const d = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(d), c(d);
  }), jt(o.scrollbarY, () => {
    const d = o.scrollbarY?.offsetWidth || 0;
    o.onCornerWidthChange(d), s(d);
  }), u ? /* @__PURE__ */ p(
    A.div,
    {
      ...r,
      ref: t,
      style: {
        width: a,
        height: i,
        position: "absolute",
        right: o.dir === "ltr" ? 0 : void 0,
        left: o.dir === "rtl" ? 0 : void 0,
        bottom: 0,
        ...e.style
      }
    }
  ) : null;
});
function xr(e) {
  return e ? parseInt(e, 10) : 0;
}
function Ed(e, t) {
  const n = e / t;
  return isNaN(n) ? 0 : n;
}
function oo(e) {
  const t = Ed(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, r = (e.scrollbar.size - n) * t;
  return Math.max(r, 18);
}
function Xw(e, t, n, r = "ltr") {
  const o = oo(n), a = o / 2, s = t || a, i = o - s, c = n.scrollbar.paddingStart + s, u = n.scrollbar.size - n.scrollbar.paddingEnd - i, d = n.content - n.viewport, f = r === "ltr" ? [0, d] : [d * -1, 0];
  return Md([c, u], f)(e);
}
function Pi(e, t, n = "ltr") {
  const r = oo(t), o = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, a = t.scrollbar.size - o, s = t.content - t.viewport, i = a - r, c = n === "ltr" ? [0, s] : [s * -1, 0], u = wn(e, c);
  return Md([0, s], [0, i])(u);
}
function Md(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const r = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + r * (n - e[0]);
  };
}
function kd(e, t) {
  return e > 0 && e < t;
}
var Zw = (e, t = () => {
}) => {
  let n = { left: e.scrollLeft, top: e.scrollTop }, r = 0;
  return (function o() {
    const a = { left: e.scrollLeft, top: e.scrollTop }, s = n.left !== a.left, i = n.top !== a.top;
    (s || i) && t(), n = a, r = window.requestAnimationFrame(o);
  })(), () => window.cancelAnimationFrame(r);
};
function ao(e, t) {
  const n = le(e), r = l.useRef(0);
  return l.useEffect(() => () => window.clearTimeout(r.current), []), l.useCallback(() => {
    window.clearTimeout(r.current), r.current = window.setTimeout(n, t);
  }, [n, t]);
}
function jt(e, t) {
  const n = le(t);
  ue(() => {
    let r = 0;
    if (e) {
      const o = new ResizeObserver(() => {
        cancelAnimationFrame(r), r = window.requestAnimationFrame(n);
      });
      return o.observe(e), () => {
        window.cancelAnimationFrame(r), o.unobserve(e);
      };
    }
  }, [e, n]);
}
var Rd = vd, _d = yd, Qo = bd, Jo = xd, Qw = Pd, Jw = [" ", "Enter", "ArrowUp", "ArrowDown"], e0 = [" ", "Enter"], Tt = "Select", [so, io, t0] = Jt(Tt), [Ot] = ae(Tt, [
  t0,
  Je
]), co = Je(), [n0, St] = Ot(Tt), [r0, o0] = Ot(Tt), a0 = "SelectProvider";
function Pr(e) {
  const {
    __scopeSelect: t,
    children: n,
    open: r,
    defaultOpen: o,
    onOpenChange: a,
    value: s,
    defaultValue: i,
    onValueChange: c,
    dir: u,
    name: d,
    autoComplete: f,
    disabled: h,
    required: m,
    form: g,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: v
  } = e, y = co(t), [w, b] = l.useState(null), [C, S] = l.useState(null), [x, P] = l.useState(!1), E = ct(u), [T, D] = pe({
    prop: r,
    defaultProp: o ?? !1,
    onChange: a,
    caller: Tt
  }), [O, R] = pe({
    prop: s,
    defaultProp: i,
    onChange: c,
    caller: Tt
  }), I = l.useRef(null), L = w ? !!g || !!w.closest("form") : !0, [_, Y] = l.useState(/* @__PURE__ */ new Set()), W = Re(), G = Array.from(_).map((X) => X.props.value).join(";"), $ = l.useCallback((X) => {
    Y((se) => new Set(se).add(X));
  }, []), N = l.useCallback((X) => {
    Y((se) => {
      const fe = new Set(se);
      return fe.delete(X), fe;
    });
  }, []), K = {
    required: m,
    trigger: w,
    onTriggerChange: b,
    valueNode: C,
    onValueNodeChange: S,
    valueNodeHasChildren: x,
    onValueNodeHasChildrenChange: P,
    contentId: W,
    value: O,
    onValueChange: R,
    open: T,
    onOpenChange: D,
    dir: E,
    triggerPointerDownPosRef: I,
    disabled: h,
    name: d,
    autoComplete: f,
    form: g,
    nativeOptions: _,
    nativeSelectKey: G,
    isFormControl: L
  };
  return /* @__PURE__ */ p(_n, { ...y, children: /* @__PURE__ */ p(n0, { scope: t, ...K, children: /* @__PURE__ */ p(so.Provider, { scope: t, children: /* @__PURE__ */ p(
    r0,
    {
      scope: t,
      onNativeOptionAdd: $,
      onNativeOptionRemove: N,
      children: y0(v) ? v(K) : n
    }
  ) }) }) });
}
Pr.displayName = a0;
var ea = (e) => {
  const { __scopeSelect: t, children: n, ...r } = e;
  return /* @__PURE__ */ p(
    Pr,
    {
      __scopeSelect: t,
      ...r,
      internal_do_not_use_render: ({ isFormControl: o }) => /* @__PURE__ */ F(ge, { children: [
        n,
        o ? /* @__PURE__ */ p(
          Mr,
          {
            __scopeSelect: t
          }
        ) : null
      ] })
    }
  );
};
ea.displayName = Tt;
var Td = "SelectTrigger", ta = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: n, disabled: r = !1, ...o } = e, a = co(n), s = St(Td, n), i = s.disabled || r, c = B(t, s.onTriggerChange), u = io(n), d = l.useRef("touch"), [f, h, m] = Gd((v) => {
      const y = u().filter((C) => !C.disabled), w = y.find((C) => C.value === s.value), b = Ud(y, v, w);
      b !== void 0 && s.onValueChange(b.value);
    }), g = (v) => {
      i || (s.onOpenChange(!0), m()), v && (s.triggerPointerDownPosRef.current = {
        x: Math.round(v.pageX),
        y: Math.round(v.pageY)
      });
    };
    return /* @__PURE__ */ p(nn, { asChild: !0, ...a, children: /* @__PURE__ */ p(
      A.button,
      {
        type: "button",
        role: "combobox",
        "aria-controls": s.open ? s.contentId : void 0,
        "aria-expanded": s.open,
        "aria-required": s.required,
        "aria-autocomplete": "none",
        dir: s.dir,
        "data-state": s.open ? "open" : "closed",
        disabled: i,
        "data-disabled": i ? "" : void 0,
        "data-placeholder": lo(s.value) ? "" : void 0,
        ...o,
        ref: c,
        onClick: k(o.onClick, (v) => {
          v.currentTarget.focus(), d.current !== "mouse" && g(v);
        }),
        onPointerDown: k(o.onPointerDown, (v) => {
          d.current = v.pointerType;
          const y = v.target;
          y.hasPointerCapture(v.pointerId) && y.releasePointerCapture(v.pointerId), v.button === 0 && v.ctrlKey === !1 && v.pointerType === "mouse" && (g(v), v.preventDefault());
        }),
        onKeyDown: k(o.onKeyDown, (v) => {
          const y = f.current !== "";
          !(v.ctrlKey || v.altKey || v.metaKey) && v.key.length === 1 && h(v.key), !(y && v.key === " ") && Jw.includes(v.key) && (g(), v.preventDefault());
        })
      }
    ) });
  }
);
ta.displayName = Td;
var Dd = "SelectValue", na = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: n, className: r, style: o, children: a, placeholder: s = "", ...i } = e, c = St(Dd, n), { onValueNodeHasChildrenChange: u } = c, d = a !== void 0, f = B(t, c.onValueNodeChange);
    ue(() => {
      u(d);
    }, [u, d]);
    const h = lo(c.value);
    return /* @__PURE__ */ p(
      A.span,
      {
        ...i,
        asChild: h ? !1 : i.asChild,
        ref: f,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ p(l.Fragment, { children: h ? s : a }, h ? "placeholder" : "value")
      }
    );
  }
);
na.displayName = Dd;
var s0 = "SelectIcon", ra = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: n, children: r, ...o } = e;
    return /* @__PURE__ */ p(A.span, { "aria-hidden": !0, ...o, ref: t, children: r || "▼" });
  }
);
ra.displayName = s0;
var Nd = "SelectPortal", [i0, c0] = Ot(Nd, {
  forceMount: void 0
}), oa = (e) => {
  const { __scopeSelect: t, forceMount: n, ...r } = e;
  return /* @__PURE__ */ p(i0, { scope: e.__scopeSelect, forceMount: n, children: /* @__PURE__ */ p(bt, { asChild: !0, ...r }) });
};
oa.displayName = Nd;
var gt = "SelectContent", aa = l.forwardRef(
  (e, t) => {
    const n = c0(gt, e.__scopeSelect), { forceMount: r = n.forceMount, ...o } = e, a = St(gt, e.__scopeSelect), [s, i] = l.useState();
    return ue(() => {
      i(new DocumentFragment());
    }, []), /* @__PURE__ */ p(ie, { present: r || a.open, children: ({ present: c }) => c ? /* @__PURE__ */ p(Id, { ...o, ref: t }) : /* @__PURE__ */ p(Od, { ...o, fragment: s }) });
  }
);
aa.displayName = gt;
var Od = l.forwardRef((e, t) => {
  const { __scopeSelect: n, children: r, fragment: o } = e;
  return o ? Qt.createPortal(
    /* @__PURE__ */ p(Ad, { scope: n, children: /* @__PURE__ */ p(so.Slot, { scope: n, children: /* @__PURE__ */ p("div", { ref: t, children: r }) }) }),
    o
  ) : null;
});
Od.displayName = "SelectContentFragment";
var Ve = 10, [Ad, xt] = Ot(gt), l0 = "SelectContentImpl", u0 = /* @__PURE__ */ Rt("SelectContent.RemoveScroll"), Id = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: n } = e, {
      position: r = "item-aligned",
      onCloseAutoFocus: o,
      onEscapeKeyDown: a,
      onPointerDownOutside: s,
      //
      // PopperContent props
      side: i,
      sideOffset: c,
      align: u,
      alignOffset: d,
      arrowPadding: f,
      collisionBoundary: h,
      collisionPadding: m,
      sticky: g,
      hideWhenDetached: v,
      avoidCollisions: y,
      //
      ...w
    } = e, b = St(gt, n), [C, S] = l.useState(null), [x, P] = l.useState(null), E = B(t, S), [T, D] = l.useState(null), [O, R] = l.useState(
      null
    ), I = io(n), [L, _] = l.useState(!1), Y = l.useRef(!1);
    l.useEffect(() => {
      if (C) return Lr(C);
    }, [C]), Ir();
    const W = l.useCallback(
      (V) => {
        const [te, ...ve] = I().map((de) => de.ref.current), [Q] = ve.slice(-1), oe = document.activeElement;
        for (const de of V)
          if (de === oe || (de?.scrollIntoView({ block: "nearest" }), de === te && x && (x.scrollTop = 0), de === Q && x && (x.scrollTop = x.scrollHeight), de?.focus(), document.activeElement !== oe)) return;
      },
      [I, x]
    ), G = l.useCallback(
      () => W([T, C]),
      [W, T, C]
    );
    l.useEffect(() => {
      L && G();
    }, [L, G]);
    const { onOpenChange: $, triggerPointerDownPosRef: N } = b;
    l.useEffect(() => {
      if (C) {
        let V = { x: 0, y: 0 };
        const te = (Q) => {
          V = {
            x: Math.abs(Math.round(Q.pageX) - (N.current?.x ?? 0)),
            y: Math.abs(Math.round(Q.pageY) - (N.current?.y ?? 0))
          };
        }, ve = (Q) => {
          V.x <= 10 && V.y <= 10 ? Q.preventDefault() : Q.composedPath().includes(C) || $(!1), document.removeEventListener("pointermove", te), N.current = null;
        };
        return N.current !== null && (document.addEventListener("pointermove", te), document.addEventListener("pointerup", ve, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", te), document.removeEventListener("pointerup", ve, { capture: !0 });
        };
      }
    }, [C, $, N]), l.useEffect(() => {
      const V = () => $(!1);
      return window.addEventListener("blur", V), window.addEventListener("resize", V), () => {
        window.removeEventListener("blur", V), window.removeEventListener("resize", V);
      };
    }, [$]);
    const [K, X] = Gd((V) => {
      const te = I().filter((oe) => !oe.disabled), ve = te.find((oe) => oe.ref.current === document.activeElement), Q = Ud(te, V, ve);
      Q && setTimeout(() => Q.ref.current?.focus());
    }), se = l.useCallback(
      (V, te, ve) => {
        const Q = !Y.current && !ve;
        (b.value !== void 0 && b.value === te || Q) && (D(V), Q && (Y.current = !0));
      },
      [b.value]
    ), fe = l.useCallback(() => C?.focus(), [C]), me = l.useCallback(
      (V, te, ve) => {
        const Q = !Y.current && !ve;
        (b.value !== void 0 && b.value === te || Q) && R(V);
      },
      [b.value]
    ), Ee = r === "popper" ? sa : Fd, Ce = Ee === sa ? {
      side: i,
      sideOffset: c,
      align: u,
      alignOffset: d,
      arrowPadding: f,
      collisionBoundary: h,
      collisionPadding: m,
      sticky: g,
      hideWhenDetached: v,
      avoidCollisions: y
    } : {};
    return /* @__PURE__ */ p(
      Ad,
      {
        scope: n,
        content: C,
        viewport: x,
        onViewportChange: P,
        itemRefCallback: se,
        selectedItem: T,
        onItemLeave: fe,
        itemTextRefCallback: me,
        focusSelectedItem: G,
        selectedItemText: O,
        position: r,
        isPositioned: L,
        searchRef: K,
        children: /* @__PURE__ */ p(En, { as: u0, allowPinchZoom: !0, children: /* @__PURE__ */ p(
          Pn,
          {
            asChild: !0,
            trapped: b.open,
            onMountAutoFocus: (V) => {
              V.preventDefault();
            },
            onUnmountAutoFocus: k(o, (V) => {
              b.trigger?.focus({ preventScroll: !0 }), V.preventDefault();
            }),
            children: /* @__PURE__ */ p(
              yt,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: a,
                onPointerDownOutside: s,
                onFocusOutside: (V) => V.preventDefault(),
                onDismiss: () => b.onOpenChange(!1),
                children: /* @__PURE__ */ p(
                  Ee,
                  {
                    role: "listbox",
                    id: b.contentId,
                    "data-state": b.open ? "open" : "closed",
                    dir: b.dir,
                    onContextMenu: (V) => V.preventDefault(),
                    ...w,
                    ...Ce,
                    onPlaced: () => _(!0),
                    ref: E,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...w.style
                    },
                    onKeyDown: k(w.onKeyDown, (V) => {
                      const te = V.ctrlKey || V.altKey || V.metaKey;
                      if (V.key === "Tab" && V.preventDefault(), !te && V.key.length === 1 && X(V.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(V.key)) {
                        let Q = I().filter((oe) => !oe.disabled).map((oe) => oe.ref.current);
                        if (["ArrowUp", "End"].includes(V.key) && (Q = Q.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(V.key)) {
                          const oe = V.target, de = Q.indexOf(oe);
                          Q = Q.slice(de + 1);
                        }
                        setTimeout(() => W(Q)), V.preventDefault();
                      }
                    })
                  }
                )
              }
            )
          }
        ) })
      }
    );
  }
);
Id.displayName = l0;
var d0 = "SelectItemAlignedPosition", Fd = l.forwardRef((e, t) => {
  const { __scopeSelect: n, onPlaced: r, ...o } = e, a = St(gt, n), s = xt(gt, n), [i, c] = l.useState(null), [u, d] = l.useState(null), f = B(t, d), h = io(n), m = l.useRef(!1), g = l.useRef(!0), { viewport: v, selectedItem: y, selectedItemText: w, focusSelectedItem: b } = s, C = l.useCallback(() => {
    if (a.trigger && a.valueNode && i && u && v && y && w) {
      const E = a.trigger.getBoundingClientRect(), T = u.getBoundingClientRect(), D = a.valueNode.getBoundingClientRect(), O = w.getBoundingClientRect();
      if (a.dir !== "rtl") {
        const oe = O.left - T.left, de = D.left - oe, $e = E.left - de, Me = E.width + $e, At = Math.max(Me, T.width), an = window.innerWidth - Ve, sn = wn(de, [
          Ve,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(Ve, an - At)
        ]);
        i.style.minWidth = Me + "px", i.style.left = sn + "px";
      } else {
        const oe = T.right - O.right, de = window.innerWidth - D.right - oe, $e = window.innerWidth - E.right - de, Me = E.width + $e, At = Math.max(Me, T.width), an = window.innerWidth - Ve, sn = wn(de, [
          Ve,
          Math.max(Ve, an - At)
        ]);
        i.style.minWidth = Me + "px", i.style.right = sn + "px";
      }
      const R = h(), I = window.innerHeight - Ve * 2, L = v.scrollHeight, _ = window.getComputedStyle(u), Y = parseInt(_.borderTopWidth, 10), W = parseInt(_.paddingTop, 10), G = parseInt(_.borderBottomWidth, 10), $ = parseInt(_.paddingBottom, 10), N = Y + W + L + $ + G, K = Math.min(y.offsetHeight * 5, N), X = window.getComputedStyle(v), se = parseInt(X.paddingTop, 10), fe = parseInt(X.paddingBottom, 10), me = E.top + E.height / 2 - Ve, Ee = I - me, Ce = y.offsetHeight / 2, V = y.offsetTop + Ce, te = Y + W + V, ve = N - te;
      if (te <= me) {
        const oe = R.length > 0 && y === R[R.length - 1].ref.current;
        i.style.bottom = "0px";
        const de = u.clientHeight - v.offsetTop - v.offsetHeight, $e = Math.max(
          Ee,
          Ce + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (oe ? fe : 0) + de + G
        ), Me = te + $e;
        i.style.height = Me + "px";
      } else {
        const oe = R.length > 0 && y === R[0].ref.current;
        i.style.top = "0px";
        const $e = Math.max(
          me,
          Y + v.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (oe ? se : 0) + Ce
        ) + ve;
        i.style.height = $e + "px", v.scrollTop = te - me + v.offsetTop;
      }
      i.style.margin = `${Ve}px 0`, i.style.minHeight = K + "px", i.style.maxHeight = I + "px", r?.(), requestAnimationFrame(() => m.current = !0);
    }
  }, [
    h,
    a.trigger,
    a.valueNode,
    i,
    u,
    v,
    y,
    w,
    a.dir,
    r
  ]);
  ue(() => C(), [C]);
  const [S, x] = l.useState();
  ue(() => {
    u && x(window.getComputedStyle(u).zIndex);
  }, [u]);
  const P = l.useCallback(
    (E) => {
      E && g.current === !0 && (C(), b?.(), g.current = !1);
    },
    [C, b]
  );
  return /* @__PURE__ */ p(
    p0,
    {
      scope: n,
      contentWrapper: i,
      shouldExpandOnScrollRef: m,
      onScrollButtonChange: P,
      children: /* @__PURE__ */ p(
        "div",
        {
          ref: c,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: S
          },
          children: /* @__PURE__ */ p(
            A.div,
            {
              ...o,
              ref: f,
              style: {
                // When we get the height of the content, it includes borders. If we were to set
                // the height without having `boxSizing: 'border-box'` it would be too big.
                boxSizing: "border-box",
                // We need to ensure the content doesn't get taller than the wrapper
                maxHeight: "100%",
                ...o.style
              }
            }
          )
        }
      )
    }
  );
});
Fd.displayName = d0;
var f0 = "SelectPopperPosition", sa = l.forwardRef((e, t) => {
  const {
    __scopeSelect: n,
    align: r = "start",
    collisionPadding: o = Ve,
    ...a
  } = e, s = co(n);
  return /* @__PURE__ */ p(
    Tn,
    {
      ...s,
      ...a,
      ref: t,
      align: r,
      collisionPadding: o,
      style: {
        // Ensure border-box for floating-ui calculations
        boxSizing: "border-box",
        ...a.style,
        "--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-select-content-available-width": "var(--radix-popper-available-width)",
        "--radix-select-content-available-height": "var(--radix-popper-available-height)",
        "--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
      }
    }
  );
});
sa.displayName = f0;
var [p0, gs] = Ot(gt, {}), ia = "SelectViewport", ca = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: n, nonce: r, ...o } = e, a = xt(ia, n), s = gs(ia, n), i = B(t, a.onViewportChange), c = l.useRef(0);
    return /* @__PURE__ */ F(ge, { children: [
      /* @__PURE__ */ p(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: r
        }
      ),
      /* @__PURE__ */ p(so.Slot, { scope: n, children: /* @__PURE__ */ p(
        A.div,
        {
          "data-radix-select-viewport": "",
          role: "presentation",
          ...o,
          ref: i,
          style: {
            // we use position: 'relative' here on the `viewport` so that when we call
            // `selectedItem.offsetTop` in calculations, the offset is relative to the viewport
            // (independent of the scrollUpButton).
            position: "relative",
            flex: 1,
            // Viewport should only be scrollable in the vertical direction.
            // This won't work in vertical writing modes, so we'll need to
            // revisit this if/when that is supported
            // https://developer.chrome.com/blog/vertical-form-controls
            overflow: "hidden auto",
            ...o.style
          },
          onScroll: k(o.onScroll, (u) => {
            const d = u.currentTarget, { contentWrapper: f, shouldExpandOnScrollRef: h } = s;
            if (h?.current && f) {
              const m = Math.abs(c.current - d.scrollTop);
              if (m > 0) {
                const g = window.innerHeight - Ve * 2, v = parseFloat(f.style.minHeight), y = parseFloat(f.style.height), w = Math.max(v, y);
                if (w < g) {
                  const b = w + m, C = Math.min(g, b), S = b - C;
                  f.style.height = C + "px", f.style.bottom === "0px" && (d.scrollTop = S > 0 ? S : 0, f.style.justifyContent = "flex-end");
                }
              }
            }
            c.current = d.scrollTop;
          })
        }
      ) })
    ] });
  }
);
ca.displayName = ia;
var Ld = "SelectGroup", [h0, m0] = Ot(Ld), la = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: n, ...r } = e, o = Re();
    return /* @__PURE__ */ p(h0, { scope: n, id: o, children: /* @__PURE__ */ p(A.div, { role: "group", "aria-labelledby": o, ...r, ref: t }) });
  }
);
la.displayName = Ld;
var $d = "SelectLabel", ua = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: n, ...r } = e, o = m0($d, n);
    return /* @__PURE__ */ p(A.div, { id: o.id, ...r, ref: t });
  }
);
ua.displayName = $d;
var Er = "SelectItem", [v0, Wd] = Ot(Er), da = l.forwardRef(
  (e, t) => {
    const {
      __scopeSelect: n,
      value: r,
      disabled: o = !1,
      textValue: a,
      ...s
    } = e, i = St(Er, n), c = xt(Er, n), u = i.value === r, [d, f] = l.useState(a ?? ""), [h, m] = l.useState(!1), g = le(
      (C) => c.itemRefCallback?.(C, r, o)
    ), v = B(t, g), y = Re(), w = l.useRef("touch"), b = () => {
      o || (i.onValueChange(r), i.onOpenChange(!1));
    };
    return /* @__PURE__ */ p(
      v0,
      {
        scope: n,
        value: r,
        disabled: o,
        textId: y,
        isSelected: u,
        onItemTextChange: l.useCallback((C) => {
          f((S) => S || (C?.textContent ?? "").trim());
        }, []),
        children: /* @__PURE__ */ p(
          so.ItemSlot,
          {
            scope: n,
            value: r,
            disabled: o,
            textValue: d,
            children: /* @__PURE__ */ p(
              A.div,
              {
                role: "option",
                "aria-labelledby": y,
                "data-highlighted": h ? "" : void 0,
                "aria-selected": u && h,
                "data-state": u ? "checked" : "unchecked",
                "aria-disabled": o || void 0,
                "data-disabled": o ? "" : void 0,
                tabIndex: o ? void 0 : -1,
                ...s,
                ref: v,
                onFocus: k(s.onFocus, () => m(!0)),
                onBlur: k(s.onBlur, () => m(!1)),
                onClick: k(s.onClick, () => {
                  w.current !== "mouse" && b();
                }),
                onPointerUp: k(s.onPointerUp, () => {
                  w.current === "mouse" && b();
                }),
                onPointerDown: k(s.onPointerDown, (C) => {
                  w.current = C.pointerType;
                }),
                onPointerMove: k(s.onPointerMove, (C) => {
                  w.current = C.pointerType, o ? c.onItemLeave?.() : w.current === "mouse" && C.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: k(s.onPointerLeave, (C) => {
                  C.currentTarget === document.activeElement && c.onItemLeave?.();
                }),
                onKeyDown: k(s.onKeyDown, (C) => {
                  c.searchRef?.current !== "" && C.key === " " || (e0.includes(C.key) && b(), C.key === " " && C.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }
);
da.displayName = Er;
var dn = "SelectItemText", fa = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: n, className: r, style: o, ...a } = e, s = St(dn, n), i = xt(dn, n), c = Wd(dn, n), u = o0(dn, n), [d, f] = l.useState(null), h = le(
      (b) => i.itemTextRefCallback?.(b, c.value, c.disabled)
    ), m = B(
      t,
      f,
      c.onItemTextChange,
      h
    ), g = d?.textContent, v = l.useMemo(
      () => /* @__PURE__ */ p("option", { value: c.value, disabled: c.disabled, children: g }, c.value),
      [c.disabled, c.value, g]
    ), { onNativeOptionAdd: y, onNativeOptionRemove: w } = u;
    return ue(() => (y(v), () => w(v)), [y, w, v]), /* @__PURE__ */ F(ge, { children: [
      /* @__PURE__ */ p(A.span, { id: c.textId, ...a, ref: m }),
      c.isSelected && s.valueNode && !s.valueNodeHasChildren && !lo(s.value) ? Qt.createPortal(a.children, s.valueNode) : null
    ] });
  }
);
fa.displayName = dn;
var Vd = "SelectItemIndicator", pa = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: n, ...r } = e;
    return Wd(Vd, n).isSelected ? /* @__PURE__ */ p(A.span, { "aria-hidden": !0, ...r, ref: t }) : null;
  }
);
pa.displayName = Vd;
var ha = "SelectScrollUpButton", ma = l.forwardRef((e, t) => {
  const n = xt(ha, e.__scopeSelect), r = gs(ha, e.__scopeSelect), [o, a] = l.useState(!1), s = B(t, r.onScrollButtonChange);
  return ue(() => {
    if (n.viewport && n.isPositioned) {
      let i = function() {
        const u = c.scrollTop > 0;
        a(u);
      };
      const c = n.viewport;
      return i(), c.addEventListener("scroll", i), () => c.removeEventListener("scroll", i);
    }
  }, [n.viewport, n.isPositioned]), o ? /* @__PURE__ */ p(
    Bd,
    {
      ...e,
      ref: s,
      onAutoScroll: () => {
        const { viewport: i, selectedItem: c } = n;
        i && c && (i.scrollTop = i.scrollTop - c.offsetHeight);
      }
    }
  ) : null;
});
ma.displayName = ha;
var va = "SelectScrollDownButton", ga = l.forwardRef((e, t) => {
  const n = xt(va, e.__scopeSelect), r = gs(va, e.__scopeSelect), [o, a] = l.useState(!1), s = B(t, r.onScrollButtonChange);
  return ue(() => {
    if (n.viewport && n.isPositioned) {
      let i = function() {
        const u = c.scrollHeight - c.clientHeight, d = Math.ceil(c.scrollTop) < u;
        a(d);
      };
      const c = n.viewport;
      return i(), c.addEventListener("scroll", i), () => c.removeEventListener("scroll", i);
    }
  }, [n.viewport, n.isPositioned]), o ? /* @__PURE__ */ p(
    Bd,
    {
      ...e,
      ref: s,
      onAutoScroll: () => {
        const { viewport: i, selectedItem: c } = n;
        i && c && (i.scrollTop = i.scrollTop + c.offsetHeight);
      }
    }
  ) : null;
});
ga.displayName = va;
var Bd = l.forwardRef((e, t) => {
  const { __scopeSelect: n, onAutoScroll: r, ...o } = e, a = xt("SelectScrollButton", n), s = l.useRef(null), i = io(n), c = l.useCallback(() => {
    s.current !== null && (window.clearInterval(s.current), s.current = null);
  }, []);
  return l.useEffect(() => () => c(), [c]), ue(() => {
    i().find((d) => d.ref.current === document.activeElement)?.ref.current?.scrollIntoView({ block: "nearest" });
  }, [i]), /* @__PURE__ */ p(
    A.div,
    {
      "aria-hidden": !0,
      ...o,
      ref: t,
      style: { flexShrink: 0, ...o.style },
      onPointerDown: k(o.onPointerDown, () => {
        s.current === null && (s.current = window.setInterval(r, 50));
      }),
      onPointerMove: k(o.onPointerMove, () => {
        a.onItemLeave?.(), s.current === null && (s.current = window.setInterval(r, 50));
      }),
      onPointerLeave: k(o.onPointerLeave, () => {
        c();
      })
    }
  );
}), g0 = "SelectSeparator", ya = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: n, ...r } = e;
    return /* @__PURE__ */ p(A.div, { "aria-hidden": !0, ...r, ref: t });
  }
);
ya.displayName = g0;
var Hd = "SelectArrow", ba = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: n, ...r } = e, o = co(n);
    return xt(Hd, n).position === "popper" ? /* @__PURE__ */ p(Dn, { ...o, ...r, ref: t }) : null;
  }
);
ba.displayName = Hd;
var Yd = "SelectBubbleInput", Mr = l.forwardRef(
  ({ __scopeSelect: e, ...t }, n) => {
    const r = St(Yd, e), { value: o, onValueChange: a, required: s, disabled: i, name: c, autoComplete: u, form: d } = r, { nativeOptions: f, nativeSelectKey: h } = r, m = l.useRef(null), g = B(n, m), v = o ?? "", y = Mn(v), w = Array.from(f).some(
      (b) => (b.props.value ?? "") === ""
    );
    return l.useEffect(() => {
      const b = m.current;
      if (!b) return;
      const C = window.HTMLSelectElement.prototype, x = Object.getOwnPropertyDescriptor(
        C,
        "value"
      ).set;
      if (y !== v && x) {
        const P = new Event("change", { bubbles: !0 });
        x.call(b, v), b.dispatchEvent(P);
      }
    }, [y, v]), /* @__PURE__ */ F(
      A.select,
      {
        "aria-hidden": !0,
        required: s,
        tabIndex: -1,
        name: c,
        autoComplete: u,
        disabled: i,
        form: d,
        onChange: (b) => a(b.target.value),
        ...t,
        style: { ...Qi, ...t.style },
        ref: g,
        defaultValue: v,
        children: [
          lo(o) && !w ? /* @__PURE__ */ p("option", { value: "" }) : null,
          Array.from(f)
        ]
      },
      h
    );
  }
);
Mr.displayName = Yd;
function y0(e) {
  return typeof e == "function";
}
function lo(e) {
  return e === "" || e === void 0;
}
function Gd(e) {
  const t = le(e), n = l.useRef(""), r = l.useRef(0), o = l.useCallback(
    (s) => {
      const i = n.current + s;
      t(i), (function c(u) {
        n.current = u, window.clearTimeout(r.current), u !== "" && (r.current = window.setTimeout(() => c(""), 1e3));
      })(i);
    },
    [t]
  ), a = l.useCallback(() => {
    n.current = "", window.clearTimeout(r.current);
  }, []);
  return l.useEffect(() => () => window.clearTimeout(r.current), []), [n, o, a];
}
function Ud(e, t, n) {
  const o = t.length > 1 && Array.from(t).every((u) => u === t[0]) ? t[0] : t, a = n ? e.indexOf(n) : -1;
  let s = b0(e, Math.max(a, 0));
  o.length === 1 && (s = s.filter((u) => u !== n));
  const c = s.find(
    (u) => u.textValue.toLowerCase().startsWith(o.toLowerCase())
  );
  return c !== n ? c : void 0;
}
function b0(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
const w0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Arrow: ba,
  Content: aa,
  Group: la,
  Icon: ra,
  Item: da,
  ItemIndicator: pa,
  ItemText: fa,
  Label: ua,
  Portal: oa,
  Root: ea,
  ScrollDownButton: ga,
  ScrollUpButton: ma,
  Select: ea,
  SelectArrow: ba,
  SelectContent: aa,
  SelectGroup: la,
  SelectIcon: ra,
  SelectItem: da,
  SelectItemIndicator: pa,
  SelectItemText: fa,
  SelectLabel: ua,
  SelectPortal: oa,
  SelectScrollDownButton: ga,
  SelectScrollUpButton: ma,
  SelectSeparator: ya,
  SelectTrigger: ta,
  SelectValue: na,
  SelectViewport: ca,
  Separator: ya,
  Trigger: ta,
  Value: na,
  Viewport: ca,
  unstable_BubbleInput: Mr,
  unstable_Provider: Pr,
  unstable_SelectBubbleInput: Mr,
  unstable_SelectProvider: Pr
}, Symbol.toStringTag, { value: "Module" }));
var zd = ["PageUp", "PageDown"], Kd = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"], jd = {
  "from-left": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
  "from-right": ["Home", "PageDown", "ArrowDown", "ArrowRight"],
  "from-bottom": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
  "from-top": ["Home", "PageDown", "ArrowUp", "ArrowLeft"]
}, rn = "Slider", [wa, C0, S0] = Jt(rn), [ys] = ae(rn, [
  S0
]), [x0, Fn] = ys(rn), qd = l.forwardRef(
  (e, t) => {
    const {
      name: n,
      min: r = 0,
      max: o = 100,
      step: a = 1,
      orientation: s = "horizontal",
      disabled: i = !1,
      minStepsBetweenThumbs: c = 0,
      defaultValue: u = [r],
      value: d,
      onValueChange: f = () => {
      },
      onValueCommit: h = () => {
      },
      inverted: m = !1,
      form: g,
      ...v
    } = e, y = l.useRef(/* @__PURE__ */ new Set()), w = l.useRef(0), b = l.useRef(!1), S = s === "horizontal" ? P0 : E0, [x = [], P] = pe({
      prop: d,
      defaultProp: u,
      onChange: (I) => {
        [...y.current][w.current]?.focus({
          preventScroll: !0,
          focusVisible: b.current
        }), b.current = !1, f(I);
      }
    }), E = l.useRef(x);
    function T(I) {
      const L = _0(x, I);
      R(I, L);
    }
    function D(I) {
      R(I, w.current);
    }
    function O() {
      const I = E.current[w.current];
      x[w.current] !== I && h(x);
    }
    function R(I, L, { commit: _ } = { commit: !1 }) {
      const Y = O0(a), W = A0(Math.round((I - r) / a) * a + r, Y), G = wn(W, [r, o]);
      P(($ = []) => {
        const N = k0($, G, L);
        if (N0(N, c * a)) {
          w.current = N.indexOf(G);
          const K = String(N) !== String($);
          return K && _ && h(N), K ? N : $;
        } else
          return $;
      });
    }
    return /* @__PURE__ */ p(
      x0,
      {
        scope: e.__scopeSlider,
        name: n,
        disabled: i,
        min: r,
        max: o,
        valueIndexToChangeRef: w,
        thumbs: y.current,
        values: x,
        orientation: s,
        form: g,
        children: /* @__PURE__ */ p(wa.Provider, { scope: e.__scopeSlider, children: /* @__PURE__ */ p(wa.Slot, { scope: e.__scopeSlider, children: /* @__PURE__ */ p(
          S,
          {
            "aria-disabled": i,
            "data-disabled": i ? "" : void 0,
            ...v,
            ref: t,
            onPointerDown: k(v.onPointerDown, () => {
              i || (E.current = x, b.current = !1);
            }),
            min: r,
            max: o,
            inverted: m,
            onSlideStart: i ? void 0 : T,
            onSlideMove: i ? void 0 : D,
            onSlideEnd: i ? void 0 : O,
            onHomeKeyDown: () => {
              i || (b.current = !0, R(r, 0, { commit: !0 }));
            },
            onEndKeyDown: () => {
              i || (b.current = !0, R(o, x.length - 1, { commit: !0 }));
            },
            onStepKeyDown: ({ event: I, direction: L }) => {
              if (!i) {
                b.current = !0;
                const W = zd.includes(I.key) || I.shiftKey && Kd.includes(I.key) ? 10 : 1, G = w.current, $ = x[G], N = a * W * L;
                R($ + N, G, { commit: !0 });
              }
            }
          }
        ) }) })
      }
    );
  }
);
qd.displayName = rn;
var [Xd, Zd] = ys(rn, {
  startEdge: "left",
  endEdge: "right",
  size: "width",
  direction: 1
}), P0 = l.forwardRef(
  (e, t) => {
    const {
      min: n,
      max: r,
      dir: o,
      inverted: a,
      onSlideStart: s,
      onSlideMove: i,
      onSlideEnd: c,
      onStepKeyDown: u,
      ...d
    } = e, [f, h] = l.useState(null), m = B(t, h), g = l.useRef(void 0), v = ct(o), y = v === "ltr", w = y && !a || !y && a;
    function b(C) {
      const S = g.current || f.getBoundingClientRect(), x = [0, S.width], E = bs(x, w ? [n, r] : [r, n]);
      return g.current = S, E(C - S.left);
    }
    return /* @__PURE__ */ p(
      Xd,
      {
        scope: e.__scopeSlider,
        startEdge: w ? "left" : "right",
        endEdge: w ? "right" : "left",
        direction: w ? 1 : -1,
        size: "width",
        children: /* @__PURE__ */ p(
          Qd,
          {
            dir: v,
            "data-orientation": "horizontal",
            ...d,
            ref: m,
            style: {
              ...d.style,
              "--radix-slider-thumb-transform": "translateX(-50%)"
            },
            onSlideStart: (C) => {
              const S = b(C.clientX);
              s?.(S);
            },
            onSlideMove: (C) => {
              const S = b(C.clientX);
              i?.(S);
            },
            onSlideEnd: () => {
              g.current = void 0, c?.();
            },
            onStepKeyDown: (C) => {
              const x = jd[w ? "from-left" : "from-right"].includes(C.key);
              u?.({ event: C, direction: x ? -1 : 1 });
            }
          }
        )
      }
    );
  }
), E0 = l.forwardRef(
  (e, t) => {
    const {
      min: n,
      max: r,
      inverted: o,
      onSlideStart: a,
      onSlideMove: s,
      onSlideEnd: i,
      onStepKeyDown: c,
      ...u
    } = e, d = l.useRef(null), f = B(t, d), h = l.useRef(void 0), m = !o;
    function g(v) {
      const y = h.current || d.current.getBoundingClientRect(), w = [0, y.height], C = bs(w, m ? [r, n] : [n, r]);
      return h.current = y, C(v - y.top);
    }
    return /* @__PURE__ */ p(
      Xd,
      {
        scope: e.__scopeSlider,
        startEdge: m ? "bottom" : "top",
        endEdge: m ? "top" : "bottom",
        size: "height",
        direction: m ? 1 : -1,
        children: /* @__PURE__ */ p(
          Qd,
          {
            "data-orientation": "vertical",
            ...u,
            ref: f,
            style: {
              ...u.style,
              "--radix-slider-thumb-transform": "translateY(50%)"
            },
            onSlideStart: (v) => {
              const y = g(v.clientY);
              a?.(y);
            },
            onSlideMove: (v) => {
              const y = g(v.clientY);
              s?.(y);
            },
            onSlideEnd: () => {
              h.current = void 0, i?.();
            },
            onStepKeyDown: (v) => {
              const w = jd[m ? "from-bottom" : "from-top"].includes(v.key);
              c?.({ event: v, direction: w ? -1 : 1 });
            }
          }
        )
      }
    );
  }
), Qd = l.forwardRef(
  (e, t) => {
    const {
      __scopeSlider: n,
      onSlideStart: r,
      onSlideMove: o,
      onSlideEnd: a,
      onHomeKeyDown: s,
      onEndKeyDown: i,
      onStepKeyDown: c,
      ...u
    } = e, d = Fn(rn, n);
    return /* @__PURE__ */ p(
      A.span,
      {
        ...u,
        ref: t,
        onKeyDown: k(e.onKeyDown, (f) => {
          f.key === "Home" ? (s(f), f.preventDefault()) : f.key === "End" ? (i(f), f.preventDefault()) : zd.concat(Kd).includes(f.key) && (c(f), f.preventDefault());
        }),
        onPointerDown: k(e.onPointerDown, (f) => {
          const h = f.target;
          h.setPointerCapture(f.pointerId), f.preventDefault(), d.thumbs.has(h) ? h.focus({ preventScroll: !0, focusVisible: !1 }) : r(f);
        }),
        onPointerMove: k(e.onPointerMove, (f) => {
          f.target.hasPointerCapture(f.pointerId) && o(f);
        }),
        onPointerUp: k(e.onPointerUp, (f) => {
          const h = f.target;
          h.hasPointerCapture(f.pointerId) && (h.releasePointerCapture(f.pointerId), a(f));
        })
      }
    );
  }
), Jd = "SliderTrack", ef = l.forwardRef(
  (e, t) => {
    const { __scopeSlider: n, ...r } = e, o = Fn(Jd, n);
    return /* @__PURE__ */ p(
      A.span,
      {
        "data-disabled": o.disabled ? "" : void 0,
        "data-orientation": o.orientation,
        ...r,
        ref: t
      }
    );
  }
);
ef.displayName = Jd;
var Ca = "SliderRange", tf = l.forwardRef(
  (e, t) => {
    const { __scopeSlider: n, ...r } = e, o = Fn(Ca, n), a = Zd(Ca, n), s = l.useRef(null), i = B(t, s), c = o.values.length, u = o.values.map(
      (h) => df(h, o.min, o.max)
    ), d = c > 1 ? Math.min(...u) : 0, f = 100 - Math.max(...u);
    return /* @__PURE__ */ p(
      A.span,
      {
        "data-orientation": o.orientation,
        "data-disabled": o.disabled ? "" : void 0,
        ...r,
        ref: i,
        style: {
          ...e.style,
          [a.startEdge]: d + "%",
          [a.endEdge]: f + "%"
        }
      }
    );
  }
);
tf.displayName = Ca;
var nf = "SliderThumb", [M0, rf] = ys(nf), of = "SliderThumbProvider";
function af(e) {
  const {
    __scopeSlider: t,
    name: n,
    children: r,
    // @ts-expect-error internal render prop
    internal_do_not_use_render: o
  } = e, a = Fn(of, t), s = C0(t), [i, c] = l.useState(null), u = l.useMemo(
    () => i ? s().findIndex((y) => y.ref.current === i) : -1,
    [s, i]
  ), d = kn(i), f = i ? !!a.form || !!i.closest("form") : !0, h = a.values[u], m = n ?? (a.name ? a.name + (a.values.length > 1 ? "[]" : "") : void 0), g = h === void 0 ? 0 : df(h, a.min, a.max);
  l.useEffect(() => {
    if (i)
      return a.thumbs.add(i), () => {
        a.thumbs.delete(i);
      };
  }, [i, a.thumbs]);
  const v = {
    value: h,
    name: m,
    form: a.form,
    isFormControl: f,
    index: u,
    thumb: i,
    onThumbChange: c,
    percent: g,
    size: d
  };
  return /* @__PURE__ */ p(M0, { scope: t, ...v, children: I0(o) ? o(v) : r });
}
af.displayName = of;
var nr = "SliderThumbTrigger", sf = l.forwardRef(
  (e, t) => {
    const { __scopeSlider: n, ...r } = e, o = Fn(nr, n), a = Zd(nr, n), { index: s, value: i, percent: c, size: u, onThumbChange: d } = rf(
      nr,
      n
    ), f = B(t, d), h = R0(s, o.values.length), m = u?.[a.size], g = m ? T0(m, c, a.direction) : 0;
    return /* @__PURE__ */ p(
      "span",
      {
        style: {
          transform: "var(--radix-slider-thumb-transform)",
          position: "absolute",
          [a.startEdge]: `calc(${c}% + ${g}px)`
        },
        children: /* @__PURE__ */ p(wa.ItemSlot, { scope: n, children: /* @__PURE__ */ p(
          A.span,
          {
            role: "slider",
            "aria-label": e["aria-label"] || h,
            "aria-valuemin": o.min,
            "aria-valuenow": i,
            "aria-valuemax": o.max,
            "aria-orientation": o.orientation,
            "data-orientation": o.orientation,
            "data-disabled": o.disabled ? "" : void 0,
            tabIndex: o.disabled ? void 0 : 0,
            ...r,
            ref: f,
            style: i === void 0 ? { display: "none" } : e.style,
            onFocus: k(e.onFocus, () => {
              o.valueIndexToChangeRef.current = s;
            })
          }
        ) })
      }
    );
  }
);
sf.displayName = nr;
var cf = l.forwardRef(
  (e, t) => {
    const { __scopeSlider: n, name: r, ...o } = e;
    return /* @__PURE__ */ p(
      af,
      {
        __scopeSlider: n,
        name: r,
        internal_do_not_use_render: ({ index: a, isFormControl: s }) => /* @__PURE__ */ F(ge, { children: [
          /* @__PURE__ */ p(
            sf,
            {
              ...o,
              ref: t,
              __scopeSlider: n
            }
          ),
          s ? /* @__PURE__ */ p(
            uf,
            {
              __scopeSlider: n
            },
            a
          ) : null
        ] })
      }
    );
  }
);
cf.displayName = nf;
var lf = "SliderBubbleInput", uf = l.forwardRef(
  ({ __scopeSlider: e, ...t }, n) => {
    const { value: r, name: o, form: a } = rf(lf, e), s = l.useRef(null), i = B(s, n), c = Mn(r);
    return l.useEffect(() => {
      const u = s.current;
      if (!u) return;
      const d = window.HTMLInputElement.prototype, h = Object.getOwnPropertyDescriptor(d, "value").set;
      if (c !== r && h) {
        const m = new Event("input", { bubbles: !0 });
        h.call(u, r), u.dispatchEvent(m);
      }
    }, [c, r]), /* @__PURE__ */ p(
      A.input,
      {
        style: { display: "none" },
        name: o,
        form: a,
        ...t,
        ref: i,
        defaultValue: r
      }
    );
  }
);
uf.displayName = lf;
function k0(e = [], t, n) {
  const r = [...e];
  return r[n] = t, r.sort((o, a) => o - a);
}
function df(e, t, n) {
  const a = 100 / (n - t) * (e - t);
  return wn(a, [0, 100]);
}
function R0(e, t) {
  return t > 2 ? `Value ${e + 1} of ${t}` : t === 2 ? ["Minimum", "Maximum"][e] : void 0;
}
function _0(e, t) {
  if (e.length === 1) return 0;
  const n = e.map((o) => Math.abs(o - t)), r = Math.min(...n);
  return n.indexOf(r);
}
function T0(e, t, n) {
  const r = e / 2, a = bs([0, 50], [0, r]);
  return (r - a(t) * n) * n;
}
function D0(e) {
  return e.slice(0, -1).map((t, n) => e[n + 1] - t);
}
function N0(e, t) {
  if (t > 0) {
    const n = D0(e);
    return Math.min(...n) >= t;
  }
  return !0;
}
function bs(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const r = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + r * (n - e[0]);
  };
}
function O0(e) {
  if (!Number.isFinite(e)) return 0;
  const t = e.toString();
  if (t.includes("e")) {
    const [r, o] = t.split("e"), a = r.split(".")[1] || "", s = Number(o);
    return Math.max(0, a.length - s);
  }
  const n = t.split(".")[1];
  return n ? n.length : 0;
}
function A0(e, t) {
  const n = Math.pow(10, t);
  return Math.round(e * n) / n;
}
function I0(e) {
  return typeof e == "function";
}
var uo = "Switch", [F0] = ae(uo), [L0, ws] = F0(uo);
function $0(e) {
  const {
    __scopeSwitch: t,
    checked: n,
    children: r,
    defaultChecked: o,
    disabled: a,
    form: s,
    name: i,
    onCheckedChange: c,
    required: u,
    value: d = "on",
    // @ts-expect-error
    internal_do_not_use_render: f
  } = e, [h, m] = pe({
    prop: n,
    defaultProp: o ?? !1,
    onChange: c,
    caller: uo
  }), [g, v] = l.useState(null), [y, w] = l.useState(null), b = l.useRef(!1), C = g ? !!s || !!g.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    !0
  ), S = {
    checked: h,
    setChecked: m,
    disabled: a,
    control: g,
    setControl: v,
    name: i,
    form: s,
    value: d,
    hasConsumerStoppedPropagationRef: b,
    required: u,
    defaultChecked: o,
    isFormControl: C,
    bubbleInput: y,
    setBubbleInput: w
  };
  return /* @__PURE__ */ p(L0, { scope: t, ...S, children: W0(f) ? f(S) : r });
}
var ff = "SwitchTrigger", pf = l.forwardRef(
  ({ __scopeSwitch: e, onClick: t, ...n }, r) => {
    const {
      value: o,
      disabled: a,
      checked: s,
      required: i,
      setControl: c,
      setChecked: u,
      hasConsumerStoppedPropagationRef: d,
      isFormControl: f,
      bubbleInput: h
    } = ws(ff, e), m = B(r, c);
    return /* @__PURE__ */ p(
      A.button,
      {
        type: "button",
        role: "switch",
        "aria-checked": s,
        "aria-required": i,
        "data-state": bf(s),
        "data-disabled": a ? "" : void 0,
        disabled: a,
        value: o,
        ...n,
        ref: m,
        onClick: k(t, (g) => {
          u((v) => !v), h && f && (d.current = g.isPropagationStopped(), d.current || g.stopPropagation());
        })
      }
    );
  }
);
pf.displayName = ff;
var hf = l.forwardRef(
  (e, t) => {
    const {
      __scopeSwitch: n,
      name: r,
      checked: o,
      defaultChecked: a,
      required: s,
      disabled: i,
      value: c,
      onCheckedChange: u,
      form: d,
      ...f
    } = e;
    return /* @__PURE__ */ p(
      $0,
      {
        __scopeSwitch: n,
        checked: o,
        defaultChecked: a,
        disabled: i,
        required: s,
        onCheckedChange: u,
        name: r,
        form: d,
        value: c,
        internal_do_not_use_render: ({ isFormControl: h }) => /* @__PURE__ */ F(ge, { children: [
          /* @__PURE__ */ p(
            pf,
            {
              ...f,
              ref: t,
              __scopeSwitch: n
            }
          ),
          h && /* @__PURE__ */ p(
            yf,
            {
              __scopeSwitch: n
            }
          )
        ] })
      }
    );
  }
);
hf.displayName = uo;
var mf = "SwitchThumb", vf = l.forwardRef(
  (e, t) => {
    const { __scopeSwitch: n, ...r } = e, o = ws(mf, n);
    return /* @__PURE__ */ p(
      A.span,
      {
        "data-state": bf(o.checked),
        "data-disabled": o.disabled ? "" : void 0,
        ...r,
        ref: t
      }
    );
  }
);
vf.displayName = mf;
var gf = "SwitchBubbleInput", yf = l.forwardRef(
  ({ __scopeSwitch: e, ...t }, n) => {
    const {
      control: r,
      hasConsumerStoppedPropagationRef: o,
      checked: a,
      defaultChecked: s,
      required: i,
      disabled: c,
      name: u,
      value: d,
      form: f,
      bubbleInput: h,
      setBubbleInput: m
    } = ws(gf, e), g = B(n, m), v = Mn(a), y = kn(r);
    l.useEffect(() => {
      const b = h;
      if (!b) return;
      const C = window.HTMLInputElement.prototype, x = Object.getOwnPropertyDescriptor(
        C,
        "checked"
      ).set, P = !o.current;
      if (v !== a && x) {
        const E = new Event("click", { bubbles: P });
        x.call(b, a), b.dispatchEvent(E);
      }
    }, [h, v, a, o]);
    const w = l.useRef(a);
    return /* @__PURE__ */ p(
      A.input,
      {
        type: "checkbox",
        "aria-hidden": !0,
        defaultChecked: s ?? w.current,
        required: i,
        disabled: c,
        name: u,
        value: d,
        form: f,
        ...t,
        tabIndex: -1,
        ref: g,
        style: {
          ...t.style,
          ...y,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0,
          // We transform because the input is absolutely positioned but we have
          // rendered it **after** the button. This pulls it back to sit on top
          // of the button.
          transform: "translateX(-100%)"
        }
      }
    );
  }
);
yf.displayName = gf;
function W0(e) {
  return typeof e == "function";
}
function bf(e) {
  return e ? "checked" : "unchecked";
}
var fo = "Tabs", [V0] = ae(fo, [
  wt
]), wf = wt(), [B0, Cs] = V0(fo), Cf = l.forwardRef(
  (e, t) => {
    const {
      __scopeTabs: n,
      value: r,
      onValueChange: o,
      defaultValue: a,
      orientation: s = "horizontal",
      dir: i,
      activationMode: c = "automatic",
      ...u
    } = e, d = ct(i), [f, h] = pe({
      prop: r,
      onChange: o,
      defaultProp: a ?? "",
      caller: fo
    });
    return /* @__PURE__ */ p(
      B0,
      {
        scope: n,
        baseId: Re(),
        value: f,
        onValueChange: h,
        orientation: s,
        dir: d,
        activationMode: c,
        children: /* @__PURE__ */ p(
          A.div,
          {
            dir: d,
            "data-orientation": s,
            ...u,
            ref: t
          }
        )
      }
    );
  }
);
Cf.displayName = fo;
var Sf = "TabsList", xf = l.forwardRef(
  (e, t) => {
    const { __scopeTabs: n, loop: r = !0, ...o } = e, a = Cs(Sf, n), s = wf(n);
    return /* @__PURE__ */ p(
      Gr,
      {
        asChild: !0,
        ...s,
        orientation: a.orientation,
        dir: a.dir,
        loop: r,
        children: /* @__PURE__ */ p(
          A.div,
          {
            role: "tablist",
            "aria-orientation": a.orientation,
            ...o,
            ref: t
          }
        )
      }
    );
  }
);
xf.displayName = Sf;
var Pf = "TabsTrigger", Ef = l.forwardRef(
  (e, t) => {
    const { __scopeTabs: n, value: r, disabled: o = !1, ...a } = e, s = Cs(Pf, n), i = wf(n), c = Rf(s.baseId, r), u = _f(s.baseId, r), d = r === s.value;
    return /* @__PURE__ */ p(
      Ur,
      {
        asChild: !0,
        ...i,
        focusable: !o,
        active: d,
        children: /* @__PURE__ */ p(
          A.button,
          {
            type: "button",
            role: "tab",
            "aria-selected": d,
            "aria-controls": u,
            "data-state": d ? "active" : "inactive",
            "data-disabled": o ? "" : void 0,
            disabled: o,
            id: c,
            ...a,
            ref: t,
            onMouseDown: k(e.onMouseDown, (f) => {
              !o && f.button === 0 && f.ctrlKey === !1 ? s.onValueChange(r) : f.preventDefault();
            }),
            onKeyDown: k(e.onKeyDown, (f) => {
              [" ", "Enter"].includes(f.key) && s.onValueChange(r);
            }),
            onFocus: k(e.onFocus, () => {
              const f = s.activationMode !== "manual";
              !d && !o && f && s.onValueChange(r);
            })
          }
        )
      }
    );
  }
);
Ef.displayName = Pf;
var Mf = "TabsContent", kf = l.forwardRef(
  (e, t) => {
    const { __scopeTabs: n, value: r, forceMount: o, children: a, ...s } = e, i = Cs(Mf, n), c = Rf(i.baseId, r), u = _f(i.baseId, r), d = r === i.value, f = l.useRef(d);
    return l.useEffect(() => {
      const h = requestAnimationFrame(() => f.current = !1);
      return () => cancelAnimationFrame(h);
    }, []), /* @__PURE__ */ p(ie, { present: o || d, children: ({ present: h }) => /* @__PURE__ */ p(
      A.div,
      {
        "data-state": d ? "active" : "inactive",
        "data-orientation": i.orientation,
        role: "tabpanel",
        "aria-labelledby": c,
        hidden: !h,
        id: u,
        tabIndex: 0,
        ...s,
        ref: t,
        style: {
          ...e.style,
          animationDuration: f.current ? "0s" : void 0
        },
        children: h && a
      }
    ) });
  }
);
kf.displayName = Mf;
function Rf(e, t) {
  return `${e}-trigger-${t}`;
}
function _f(e, t) {
  return `${e}-content-${t}`;
}
var H0 = Cf, Y0 = xf, G0 = Ef, U0 = kf, Ss = "ToastProvider", [xs, z0, K0] = Jt("Toast"), [Tf] = ae("Toast", [K0]), [j0, po] = Tf(Ss), Df = (e) => {
  const {
    __scopeToast: t,
    label: n = "Notification",
    duration: r = 5e3,
    swipeDirection: o = "right",
    swipeThreshold: a = 50,
    announcerContainer: s,
    children: i
  } = e, [c, u] = l.useState(null), [d, f] = l.useState(0), h = l.useRef(!1), m = l.useRef(!1);
  return n.trim() || console.error(
    `Invalid prop \`label\` supplied to \`${Ss}\`. Expected non-empty \`string\`.`
  ), /* @__PURE__ */ p(xs.Provider, { scope: t, children: /* @__PURE__ */ p(
    j0,
    {
      scope: t,
      label: n,
      duration: r,
      swipeDirection: o,
      swipeThreshold: a,
      toastCount: d,
      viewport: c,
      onViewportChange: u,
      onToastAdd: l.useCallback(() => f((g) => g + 1), []),
      onToastRemove: l.useCallback(() => f((g) => g - 1), []),
      isFocusedToastEscapeKeyDownRef: h,
      isClosePausedRef: m,
      announcerContainer: s,
      children: i
    }
  ) });
};
Df.displayName = Ss;
var Nf = "ToastViewport", q0 = ["F8"], Sa = "toast.viewportPause", xa = "toast.viewportResume", Of = l.forwardRef(
  (e, t) => {
    const {
      __scopeToast: n,
      hotkey: r = q0,
      label: o = "Notifications ({hotkey})",
      ...a
    } = e, s = po(Nf, n), i = z0(n), c = l.useRef(null), u = l.useRef(null), d = l.useRef(null), f = l.useRef(null), h = B(t, f, s.onViewportChange), m = r.join("+").replace(/Key/g, "").replace(/Digit/g, ""), g = s.toastCount > 0;
    l.useEffect(() => {
      const y = (w) => {
        r.length !== 0 && r.every((C) => w[C] || w.code === C) && f.current?.focus();
      };
      return document.addEventListener("keydown", y), () => document.removeEventListener("keydown", y);
    }, [r]), l.useEffect(() => {
      const y = c.current, w = f.current;
      if (g && y && w) {
        const b = () => {
          if (!s.isClosePausedRef.current) {
            const P = new CustomEvent(Sa);
            w.dispatchEvent(P), s.isClosePausedRef.current = !0;
          }
        }, C = () => {
          if (s.isClosePausedRef.current) {
            const P = new CustomEvent(xa);
            w.dispatchEvent(P), s.isClosePausedRef.current = !1;
          }
        }, S = (P) => {
          !y.contains(P.relatedTarget) && C();
        }, x = () => {
          y.contains(document.activeElement) || C();
        };
        return y.addEventListener("focusin", b), y.addEventListener("focusout", S), y.addEventListener("pointermove", b), y.addEventListener("pointerleave", x), window.addEventListener("blur", b), window.addEventListener("focus", C), () => {
          y.removeEventListener("focusin", b), y.removeEventListener("focusout", S), y.removeEventListener("pointermove", b), y.removeEventListener("pointerleave", x), window.removeEventListener("blur", b), window.removeEventListener("focus", C);
        };
      }
    }, [g, s.isClosePausedRef]);
    const v = l.useCallback(
      ({ tabbingDirection: y }) => {
        const b = i().map((C) => {
          const S = C.ref.current, x = [S, ...cC(S)];
          return y === "forwards" ? x : x.reverse();
        });
        return (y === "forwards" ? b.reverse() : b).flat();
      },
      [i]
    );
    return l.useEffect(() => {
      const y = f.current;
      if (y) {
        const w = (b) => {
          const C = b.altKey || b.ctrlKey || b.metaKey;
          if (b.key === "Tab" && !C) {
            const x = document.activeElement, P = b.shiftKey;
            if (b.target === y && P) {
              u.current?.focus();
              return;
            }
            const D = v({ tabbingDirection: P ? "backwards" : "forwards" }), O = D.findIndex((R) => R === x);
            Fo(D.slice(O + 1)) ? b.preventDefault() : P ? u.current?.focus() : d.current?.focus();
          }
        };
        return y.addEventListener("keydown", w), () => y.removeEventListener("keydown", w);
      }
    }, [i, v]), /* @__PURE__ */ F(
      wm,
      {
        ref: c,
        role: "region",
        "aria-label": o.replace("{hotkey}", m),
        tabIndex: -1,
        style: { pointerEvents: g ? void 0 : "none" },
        children: [
          g && /* @__PURE__ */ p(
            Pa,
            {
              ref: u,
              onFocusFromOutsideViewport: () => {
                const y = v({
                  tabbingDirection: "forwards"
                });
                Fo(y);
              }
            }
          ),
          /* @__PURE__ */ p(xs.Slot, { scope: n, children: /* @__PURE__ */ p(A.ol, { tabIndex: -1, ...a, ref: h }) }),
          g && /* @__PURE__ */ p(
            Pa,
            {
              ref: d,
              onFocusFromOutsideViewport: () => {
                const y = v({
                  tabbingDirection: "backwards"
                });
                Fo(y);
              }
            }
          )
        ]
      }
    );
  }
);
Of.displayName = Nf;
var Af = "ToastFocusProxy", Pa = l.forwardRef(
  (e, t) => {
    const { __scopeToast: n, onFocusFromOutsideViewport: r, ...o } = e, a = po(Af, n);
    return /* @__PURE__ */ p(
      Dr,
      {
        tabIndex: 0,
        ...o,
        ref: t,
        style: { position: "fixed" },
        onFocus: (s) => {
          const i = s.relatedTarget;
          !a.viewport?.contains(i) && r();
        }
      }
    );
  }
);
Pa.displayName = Af;
var Ln = "Toast", X0 = "toast.swipeStart", Z0 = "toast.swipeMove", Q0 = "toast.swipeCancel", J0 = "toast.swipeEnd", If = l.forwardRef(
  (e, t) => {
    const { forceMount: n, open: r, defaultOpen: o, onOpenChange: a, ...s } = e, [i, c] = pe({
      prop: r,
      defaultProp: o ?? !0,
      onChange: a,
      caller: Ln
    });
    return /* @__PURE__ */ p(ie, { present: n || i, children: /* @__PURE__ */ p(
      nC,
      {
        open: i,
        ...s,
        ref: t,
        onClose: () => c(!1),
        onPause: le(e.onPause),
        onResume: le(e.onResume),
        onSwipeStart: k(e.onSwipeStart, (u) => {
          u.currentTarget.setAttribute("data-swipe", "start");
        }),
        onSwipeMove: k(e.onSwipeMove, (u) => {
          const { x: d, y: f } = u.detail.delta;
          u.currentTarget.setAttribute("data-swipe", "move"), u.currentTarget.style.setProperty("--radix-toast-swipe-move-x", `${d}px`), u.currentTarget.style.setProperty("--radix-toast-swipe-move-y", `${f}px`);
        }),
        onSwipeCancel: k(e.onSwipeCancel, (u) => {
          u.currentTarget.setAttribute("data-swipe", "cancel"), u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"), u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"), u.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"), u.currentTarget.style.removeProperty("--radix-toast-swipe-end-y");
        }),
        onSwipeEnd: k(e.onSwipeEnd, (u) => {
          const { x: d, y: f } = u.detail.delta;
          u.currentTarget.setAttribute("data-swipe", "end"), u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"), u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"), u.currentTarget.style.setProperty("--radix-toast-swipe-end-x", `${d}px`), u.currentTarget.style.setProperty("--radix-toast-swipe-end-y", `${f}px`), c(!1);
        })
      }
    ) });
  }
);
If.displayName = Ln;
var [eC, tC] = Tf(Ln, {
  onClose() {
  }
}), nC = l.forwardRef(
  (e, t) => {
    const {
      __scopeToast: n,
      type: r = "foreground",
      duration: o,
      open: a,
      onClose: s,
      onEscapeKeyDown: i,
      onPause: c,
      onResume: u,
      onSwipeStart: d,
      onSwipeMove: f,
      onSwipeCancel: h,
      onSwipeEnd: m,
      ...g
    } = e, v = po(Ln, n), [y, w] = l.useState(null), b = B(t, w), C = l.useRef(null), S = l.useRef(null), x = o || v.duration, P = l.useRef(0), E = l.useRef(x), T = l.useRef(0), { onToastAdd: D, onToastRemove: O } = v, R = le(() => {
      y?.contains(document.activeElement) && v.viewport?.focus(), s();
    }), I = l.useCallback(
      (_) => {
        !_ || _ === 1 / 0 || (window.clearTimeout(T.current), P.current = (/* @__PURE__ */ new Date()).getTime(), T.current = window.setTimeout(R, _));
      },
      [R]
    );
    l.useEffect(() => {
      const _ = v.viewport;
      if (_) {
        const Y = () => {
          I(E.current), u?.();
        }, W = () => {
          const G = (/* @__PURE__ */ new Date()).getTime() - P.current;
          E.current = E.current - G, window.clearTimeout(T.current), c?.();
        };
        return _.addEventListener(Sa, W), _.addEventListener(xa, Y), () => {
          _.removeEventListener(Sa, W), _.removeEventListener(xa, Y);
        };
      }
    }, [v.viewport, x, c, u, I]), l.useEffect(() => {
      a && !v.isClosePausedRef.current && I(x);
    }, [a, x, v.isClosePausedRef, I]), l.useEffect(() => () => {
      window.clearTimeout(T.current);
    }, []), l.useEffect(() => (D(), () => O()), [D, O]);
    const L = l.useMemo(() => y ? Hf(y) : null, [y]);
    return v.viewport ? /* @__PURE__ */ F(ge, { children: [
      L && /* @__PURE__ */ p(
        rC,
        {
          __scopeToast: n,
          role: "status",
          "aria-live": r === "foreground" ? "assertive" : "polite",
          children: L
        }
      ),
      /* @__PURE__ */ p(eC, { scope: n, onClose: R, children: Qt.createPortal(
        /* @__PURE__ */ p(xs.ItemSlot, { scope: n, children: /* @__PURE__ */ p(
          bm,
          {
            asChild: !0,
            onEscapeKeyDown: k(i, () => {
              v.isFocusedToastEscapeKeyDownRef.current || R(), v.isFocusedToastEscapeKeyDownRef.current = !1;
            }),
            children: /* @__PURE__ */ p(
              A.li,
              {
                tabIndex: 0,
                "data-state": a ? "open" : "closed",
                "data-swipe-direction": v.swipeDirection,
                ...g,
                ref: b,
                style: { userSelect: "none", touchAction: "none", ...e.style },
                onKeyDown: k(e.onKeyDown, (_) => {
                  _.key === "Escape" && (i?.(_.nativeEvent), _.nativeEvent.defaultPrevented || (v.isFocusedToastEscapeKeyDownRef.current = !0, R()));
                }),
                onPointerDown: k(e.onPointerDown, (_) => {
                  _.button === 0 && (C.current = { x: _.clientX, y: _.clientY });
                }),
                onPointerMove: k(e.onPointerMove, (_) => {
                  if (!C.current) return;
                  const Y = _.clientX - C.current.x, W = _.clientY - C.current.y, G = !!S.current, $ = ["left", "right"].includes(v.swipeDirection), N = ["left", "up"].includes(v.swipeDirection) ? Math.min : Math.max, K = $ ? N(0, Y) : 0, X = $ ? 0 : N(0, W), se = _.pointerType === "touch" ? 10 : 2, fe = { x: K, y: X }, me = { originalEvent: _, delta: fe };
                  G ? (S.current = fe, Zn(Z0, f, me, {
                    discrete: !1
                  })) : Ei(fe, v.swipeDirection, se) ? (S.current = fe, Zn(X0, d, me, {
                    discrete: !1
                  }), _.target.setPointerCapture(_.pointerId)) : (Math.abs(Y) > se || Math.abs(W) > se) && (C.current = null);
                }),
                onPointerUp: k(e.onPointerUp, (_) => {
                  const Y = S.current, W = _.target;
                  if (W.hasPointerCapture(_.pointerId) && W.releasePointerCapture(_.pointerId), S.current = null, C.current = null, Y) {
                    const G = _.currentTarget, $ = { originalEvent: _, delta: Y };
                    Ei(Y, v.swipeDirection, v.swipeThreshold) ? Zn(J0, m, $, {
                      discrete: !0
                    }) : Zn(
                      Q0,
                      h,
                      $,
                      {
                        discrete: !0
                      }
                    ), G.addEventListener("click", (N) => N.preventDefault(), {
                      once: !0
                    });
                  }
                })
              }
            )
          }
        ) }),
        v.viewport
      ) })
    ] }) : null;
  }
), rC = (e) => {
  const { __scopeToast: t, children: n, ...r } = e, o = po(Ln, t), [a, s] = l.useState(!1), [i, c] = l.useState(!1);
  return sC(() => s(!0)), l.useEffect(() => {
    const u = window.setTimeout(() => c(!0), 1e3);
    return () => window.clearTimeout(u);
  }, []), i ? null : /* @__PURE__ */ p(bt, { asChild: !0, container: o.announcerContainer || void 0, children: /* @__PURE__ */ p(Dr, { ...r, children: a && /* @__PURE__ */ F(ge, { children: [
    o.label,
    " ",
    n
  ] }) }) });
}, oC = "ToastTitle", Ff = l.forwardRef(
  (e, t) => {
    const { __scopeToast: n, ...r } = e;
    return /* @__PURE__ */ p(A.div, { ...r, ref: t });
  }
);
Ff.displayName = oC;
var aC = "ToastDescription", Lf = l.forwardRef(
  (e, t) => {
    const { __scopeToast: n, ...r } = e;
    return /* @__PURE__ */ p(A.div, { ...r, ref: t });
  }
);
Lf.displayName = aC;
var $f = "ToastAction", Wf = l.forwardRef(
  (e, t) => {
    const { altText: n, ...r } = e;
    return n.trim() ? /* @__PURE__ */ p(Bf, { altText: n, asChild: !0, children: /* @__PURE__ */ p(Ps, { ...r, ref: t }) }) : (console.error(
      `Invalid prop \`altText\` supplied to \`${$f}\`. Expected non-empty \`string\`.`
    ), null);
  }
);
Wf.displayName = $f;
var Vf = "ToastClose", Ps = l.forwardRef(
  (e, t) => {
    const { __scopeToast: n, ...r } = e, o = tC(Vf, n);
    return /* @__PURE__ */ p(Bf, { asChild: !0, children: /* @__PURE__ */ p(
      A.button,
      {
        type: "button",
        ...r,
        ref: t,
        onClick: k(e.onClick, o.onClose)
      }
    ) });
  }
);
Ps.displayName = Vf;
var Bf = l.forwardRef((e, t) => {
  const { __scopeToast: n, altText: r, ...o } = e;
  return /* @__PURE__ */ p(
    A.div,
    {
      "data-radix-toast-announce-exclude": "",
      "data-radix-toast-announce-alt": r || void 0,
      ...o,
      ref: t
    }
  );
});
function Hf(e) {
  const t = [];
  return Array.from(e.childNodes).forEach((r) => {
    if (r.nodeType === r.TEXT_NODE && r.textContent && t.push(r.textContent), iC(r)) {
      const o = r.ariaHidden || r.hidden || r.style.display === "none", a = r.dataset.radixToastAnnounceExclude === "";
      if (!o)
        if (a) {
          const s = r.dataset.radixToastAnnounceAlt;
          s && t.push(s);
        } else
          t.push(...Hf(r));
    }
  }), t;
}
function Zn(e, t, n, { discrete: r }) {
  const o = n.originalEvent.currentTarget, a = new CustomEvent(e, { bubbles: !0, cancelable: !0, detail: n });
  t && o.addEventListener(e, t, { once: !0 }), r ? Da(o, a) : o.dispatchEvent(a);
}
var Ei = (e, t, n = 0) => {
  const r = Math.abs(e.x), o = Math.abs(e.y), a = r > o;
  return t === "left" || t === "right" ? a && r > n : !a && o > n;
};
function sC(e = () => {
}) {
  const t = le(e);
  ue(() => {
    let n = 0, r = 0;
    return n = window.requestAnimationFrame(() => r = window.requestAnimationFrame(t)), () => {
      window.cancelAnimationFrame(n), window.cancelAnimationFrame(r);
    };
  }, [t]);
}
function iC(e) {
  return e.nodeType === e.ELEMENT_NODE;
}
function cC(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (r) => {
      const o = r.tagName === "INPUT" && r.type === "hidden";
      return r.disabled || r.hidden || o ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return t;
}
function Fo(e) {
  const t = document.activeElement;
  return e.some((n) => n === t ? !0 : (n.focus(), document.activeElement !== t));
}
var lC = Df, uC = Of, dC = If, fC = Ff, pC = Lf, hC = Wf, mC = Ps, Yf = "Toggle", Es = l.forwardRef((e, t) => {
  const { pressed: n, defaultPressed: r, onPressedChange: o, ...a } = e, [s, i] = pe({
    prop: n,
    onChange: o,
    defaultProp: r ?? !1,
    caller: Yf
  });
  return /* @__PURE__ */ p(
    A.button,
    {
      type: "button",
      "aria-pressed": s,
      "data-state": s ? "on" : "off",
      "data-disabled": e.disabled ? "" : void 0,
      ...a,
      ref: t,
      onClick: k(e.onClick, () => {
        e.disabled || i(!s);
      })
    }
  );
});
Es.displayName = Yf;
var vC = Es, Pt = "ToggleGroup", [Gf] = ae(Pt, [
  wt
]), Uf = wt(), kr = l.forwardRef((e, t) => {
  const { type: n, ...r } = e;
  if (n === "single")
    return /* @__PURE__ */ p(gC, { role: "radiogroup", ...r, ref: t });
  if (n === "multiple")
    return /* @__PURE__ */ p(yC, { role: "toolbar", ...r, ref: t });
  throw new Error(`Missing prop \`type\` expected on \`${Pt}\``);
});
kr.displayName = Pt;
var [zf, Kf] = Gf(Pt), gC = l.forwardRef((e, t) => {
  const {
    value: n,
    defaultValue: r,
    onValueChange: o = () => {
    },
    ...a
  } = e, [s, i] = pe({
    prop: n,
    defaultProp: r ?? "",
    onChange: o,
    caller: Pt
  });
  return /* @__PURE__ */ p(
    zf,
    {
      scope: e.__scopeToggleGroup,
      type: "single",
      value: l.useMemo(() => s ? [s] : [], [s]),
      onItemActivate: i,
      onItemDeactivate: l.useCallback(() => i(""), [i]),
      children: /* @__PURE__ */ p(jf, { ...a, ref: t })
    }
  );
}), yC = l.forwardRef((e, t) => {
  const {
    value: n,
    defaultValue: r,
    onValueChange: o = () => {
    },
    ...a
  } = e, [s, i] = pe({
    prop: n,
    defaultProp: r ?? [],
    onChange: o,
    caller: Pt
  }), c = l.useCallback(
    (d) => i((f = []) => [...f, d]),
    [i]
  ), u = l.useCallback(
    (d) => i((f = []) => f.filter((h) => h !== d)),
    [i]
  );
  return /* @__PURE__ */ p(
    zf,
    {
      scope: e.__scopeToggleGroup,
      type: "multiple",
      value: s,
      onItemActivate: c,
      onItemDeactivate: u,
      children: /* @__PURE__ */ p(jf, { ...a, ref: t })
    }
  );
});
kr.displayName = Pt;
var [bC, wC] = Gf(Pt), jf = l.forwardRef(
  (e, t) => {
    const {
      __scopeToggleGroup: n,
      disabled: r = !1,
      rovingFocus: o = !0,
      orientation: a,
      dir: s,
      loop: i = !0,
      ...c
    } = e, u = Uf(n), d = ct(s), f = { dir: d, ...c };
    return /* @__PURE__ */ p(bC, { scope: n, rovingFocus: o, disabled: r, children: o ? /* @__PURE__ */ p(
      Gr,
      {
        asChild: !0,
        ...u,
        orientation: a,
        dir: d,
        loop: i,
        children: /* @__PURE__ */ p(A.div, { ...f, ref: t })
      }
    ) : /* @__PURE__ */ p(A.div, { ...f, ref: t }) });
  }
), Rr = "ToggleGroupItem", qf = l.forwardRef(
  (e, t) => {
    const n = Kf(Rr, e.__scopeToggleGroup), r = wC(Rr, e.__scopeToggleGroup), o = Uf(e.__scopeToggleGroup), a = n.value.includes(e.value), s = r.disabled || e.disabled, i = { ...e, pressed: a, disabled: s }, c = l.useRef(null);
    return r.rovingFocus ? /* @__PURE__ */ p(
      Ur,
      {
        asChild: !0,
        ...o,
        focusable: !s,
        active: a,
        ref: c,
        children: /* @__PURE__ */ p(Mi, { ...i, ref: t })
      }
    ) : /* @__PURE__ */ p(Mi, { ...i, ref: t });
  }
);
qf.displayName = Rr;
var Mi = l.forwardRef(
  (e, t) => {
    const { __scopeToggleGroup: n, value: r, ...o } = e, a = Kf(Rr, n), s = { role: "radio", "aria-checked": e.pressed, "aria-pressed": void 0 }, i = a.type === "single" ? s : void 0;
    return /* @__PURE__ */ p(
      Es,
      {
        ...i,
        ...o,
        ref: t,
        onPressedChange: (c) => {
          c ? a.onItemActivate(r) : a.onItemDeactivate(r);
        }
      }
    );
  }
), [ho] = ae("Tooltip", [
  Je
]), mo = Je(), Xf = "TooltipProvider", CC = 700, Ea = "tooltip.open", [SC, Ms] = ho(Xf), Zf = (e) => {
  const {
    __scopeTooltip: t,
    delayDuration: n = CC,
    skipDelayDuration: r = 300,
    disableHoverableContent: o = !1,
    children: a
  } = e, s = l.useRef(!0), i = l.useRef(!1), c = l.useRef(0);
  return l.useEffect(() => {
    const u = c.current;
    return () => window.clearTimeout(u);
  }, []), /* @__PURE__ */ p(
    SC,
    {
      scope: t,
      isOpenDelayedRef: s,
      delayDuration: n,
      onOpen: l.useCallback(() => {
        r <= 0 || (window.clearTimeout(c.current), s.current = !1);
      }, [r]),
      onClose: l.useCallback(() => {
        r <= 0 || (window.clearTimeout(c.current), c.current = window.setTimeout(
          () => s.current = !0,
          r
        ));
      }, [r]),
      isPointerInTransitRef: i,
      onPointerInTransitChange: l.useCallback((u) => {
        i.current = u;
      }, []),
      disableHoverableContent: o,
      children: a
    }
  );
};
Zf.displayName = Xf;
var Cn = "Tooltip", [xC, $n] = ho(Cn), Qf = (e) => {
  const {
    __scopeTooltip: t,
    children: n,
    open: r,
    defaultOpen: o,
    onOpenChange: a,
    disableHoverableContent: s,
    delayDuration: i
  } = e, c = Ms(Cn, e.__scopeTooltip), u = mo(t), [d, f] = l.useState(null), h = Re(), m = l.useRef(0), g = s ?? c.disableHoverableContent, v = i ?? c.delayDuration, y = l.useRef(!1), [w, b] = pe({
    prop: r,
    defaultProp: o ?? !1,
    onChange: (E) => {
      E ? (c.onOpen(), document.dispatchEvent(new CustomEvent(Ea))) : c.onClose(), a?.(E);
    },
    caller: Cn
  }), C = l.useMemo(() => w ? y.current ? "delayed-open" : "instant-open" : "closed", [w]), S = l.useCallback(() => {
    window.clearTimeout(m.current), m.current = 0, y.current = !1, b(!0);
  }, [b]), x = l.useCallback(() => {
    window.clearTimeout(m.current), m.current = 0, b(!1);
  }, [b]), P = l.useCallback(() => {
    window.clearTimeout(m.current), m.current = window.setTimeout(() => {
      y.current = !0, b(!0), m.current = 0;
    }, v);
  }, [v, b]);
  return l.useEffect(() => () => {
    m.current && (window.clearTimeout(m.current), m.current = 0);
  }, []), /* @__PURE__ */ p(_n, { ...u, children: /* @__PURE__ */ p(
    xC,
    {
      scope: t,
      contentId: h,
      open: w,
      stateAttribute: C,
      trigger: d,
      onTriggerChange: f,
      onTriggerEnter: l.useCallback(() => {
        c.isOpenDelayedRef.current ? P() : S();
      }, [c.isOpenDelayedRef, P, S]),
      onTriggerLeave: l.useCallback(() => {
        g ? x() : (window.clearTimeout(m.current), m.current = 0);
      }, [x, g]),
      onOpen: S,
      onClose: x,
      disableHoverableContent: g,
      children: n
    }
  ) });
};
Qf.displayName = Cn;
var Ma = "TooltipTrigger", Jf = l.forwardRef(
  (e, t) => {
    const { __scopeTooltip: n, ...r } = e, o = $n(Ma, n), a = Ms(Ma, n), s = mo(n), i = l.useRef(null), c = B(t, i, o.onTriggerChange), u = l.useRef(!1), d = l.useRef(!1), f = l.useCallback(() => u.current = !1, []);
    return l.useEffect(() => () => document.removeEventListener("pointerup", f), [f]), /* @__PURE__ */ p(nn, { asChild: !0, ...s, children: /* @__PURE__ */ p(
      A.button,
      {
        "aria-describedby": o.open ? o.contentId : void 0,
        "data-state": o.stateAttribute,
        ...r,
        ref: c,
        onPointerMove: k(e.onPointerMove, (h) => {
          h.pointerType !== "touch" && !d.current && !a.isPointerInTransitRef.current && (o.onTriggerEnter(), d.current = !0);
        }),
        onPointerLeave: k(e.onPointerLeave, () => {
          o.onTriggerLeave(), d.current = !1;
        }),
        onPointerDown: k(e.onPointerDown, () => {
          o.open && o.onClose(), u.current = !0, document.addEventListener("pointerup", f, { once: !0 });
        }),
        onFocus: k(e.onFocus, () => {
          u.current || o.onOpen();
        }),
        onBlur: k(e.onBlur, o.onClose),
        onClick: k(e.onClick, o.onClose)
      }
    ) });
  }
);
Jf.displayName = Ma;
var ks = "TooltipPortal", [PC, EC] = ho(ks, {
  forceMount: void 0
}), ep = (e) => {
  const { __scopeTooltip: t, forceMount: n, children: r, container: o } = e, a = $n(ks, t);
  return /* @__PURE__ */ p(PC, { scope: t, forceMount: n, children: /* @__PURE__ */ p(ie, { present: n || a.open, children: /* @__PURE__ */ p(bt, { asChild: !0, container: o, children: r }) }) });
};
ep.displayName = ks;
var qt = "TooltipContent", tp = l.forwardRef(
  (e, t) => {
    const n = EC(qt, e.__scopeTooltip), { forceMount: r = n.forceMount, side: o = "top", ...a } = e, s = $n(qt, e.__scopeTooltip);
    return /* @__PURE__ */ p(ie, { present: r || s.open, children: s.disableHoverableContent ? /* @__PURE__ */ p(np, { side: o, ...a, ref: t }) : /* @__PURE__ */ p(MC, { side: o, ...a, ref: t }) });
  }
), MC = l.forwardRef((e, t) => {
  const n = $n(qt, e.__scopeTooltip), r = Ms(qt, e.__scopeTooltip), o = l.useRef(null), a = B(t, o), [s, i] = l.useState(null), { trigger: c, onClose: u } = n, d = o.current, { onPointerInTransitChange: f } = r, h = l.useCallback(() => {
    i(null), f(!1);
  }, [f]), m = l.useCallback(
    (g, v) => {
      const y = g.currentTarget, w = { x: g.clientX, y: g.clientY }, b = TC(w, y.getBoundingClientRect()), C = DC(w, b), S = NC(v.getBoundingClientRect()), x = AC([...C, ...S]);
      i(x), f(!0);
    },
    [f]
  );
  return l.useEffect(() => () => h(), [h]), l.useEffect(() => {
    if (c && d) {
      const g = (y) => m(y, d), v = (y) => m(y, c);
      return c.addEventListener("pointerleave", g), d.addEventListener("pointerleave", v), () => {
        c.removeEventListener("pointerleave", g), d.removeEventListener("pointerleave", v);
      };
    }
  }, [c, d, m, h]), l.useEffect(() => {
    if (s) {
      const g = (v) => {
        const y = v.target, w = { x: v.clientX, y: v.clientY }, b = c?.contains(y) || d?.contains(y), C = !OC(w, s);
        b ? h() : C && (h(), u());
      };
      return document.addEventListener("pointermove", g), () => document.removeEventListener("pointermove", g);
    }
  }, [c, d, s, u, h]), /* @__PURE__ */ p(np, { ...e, ref: a });
}), [kC, RC] = ho(Cn, { isInside: !1 }), _C = /* @__PURE__ */ Mh("TooltipContent"), np = l.forwardRef(
  (e, t) => {
    const {
      __scopeTooltip: n,
      children: r,
      "aria-label": o,
      onEscapeKeyDown: a,
      onPointerDownOutside: s,
      ...i
    } = e, c = $n(qt, n), u = mo(n), { onClose: d } = c;
    return l.useEffect(() => (document.addEventListener(Ea, d), () => document.removeEventListener(Ea, d)), [d]), l.useEffect(() => {
      if (c.trigger) {
        const f = (h) => {
          h.target instanceof Node && h.target.contains(c.trigger) && d();
        };
        return window.addEventListener("scroll", f, { capture: !0 }), () => window.removeEventListener("scroll", f, { capture: !0 });
      }
    }, [c.trigger, d]), /* @__PURE__ */ p(
      yt,
      {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: a,
        onPointerDownOutside: s,
        onFocusOutside: (f) => f.preventDefault(),
        onDismiss: d,
        children: /* @__PURE__ */ F(
          Tn,
          {
            "data-state": c.stateAttribute,
            ...u,
            ...i,
            ref: t,
            style: {
              ...i.style,
              "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
              "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
              "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
              "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
              "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
            },
            children: [
              /* @__PURE__ */ p(_C, { children: r }),
              /* @__PURE__ */ p(kC, { scope: n, isInside: !0, children: /* @__PURE__ */ p(Lh, { id: c.contentId, role: "tooltip", children: o || r }) })
            ]
          }
        )
      }
    );
  }
);
tp.displayName = qt;
var rp = "TooltipArrow", op = l.forwardRef(
  (e, t) => {
    const { __scopeTooltip: n, ...r } = e, o = mo(n);
    return RC(
      rp,
      n
    ).isInside ? null : /* @__PURE__ */ p(Dn, { ...o, ...r, ref: t });
  }
);
op.displayName = rp;
function TC(e, t) {
  const n = Math.abs(t.top - e.y), r = Math.abs(t.bottom - e.y), o = Math.abs(t.right - e.x), a = Math.abs(t.left - e.x);
  switch (Math.min(n, r, o, a)) {
    case a:
      return "left";
    case o:
      return "right";
    case n:
      return "top";
    case r:
      return "bottom";
    default:
      throw new Error("unreachable");
  }
}
function DC(e, t, n = 5) {
  const r = [];
  switch (t) {
    case "top":
      r.push(
        { x: e.x - n, y: e.y + n },
        { x: e.x + n, y: e.y + n }
      );
      break;
    case "bottom":
      r.push(
        { x: e.x - n, y: e.y - n },
        { x: e.x + n, y: e.y - n }
      );
      break;
    case "left":
      r.push(
        { x: e.x + n, y: e.y - n },
        { x: e.x + n, y: e.y + n }
      );
      break;
    case "right":
      r.push(
        { x: e.x - n, y: e.y - n },
        { x: e.x - n, y: e.y + n }
      );
      break;
  }
  return r;
}
function NC(e) {
  const { top: t, right: n, bottom: r, left: o } = e;
  return [
    { x: o, y: t },
    { x: n, y: t },
    { x: n, y: r },
    { x: o, y: r }
  ];
}
function OC(e, t) {
  const { x: n, y: r } = e;
  let o = !1;
  for (let a = 0, s = t.length - 1; a < t.length; s = a++) {
    const i = t[a], c = t[s], u = i.x, d = i.y, f = c.x, h = c.y;
    d > r != h > r && n < (f - u) * (r - d) / (h - d) + u && (o = !o);
  }
  return o;
}
function AC(e) {
  const t = e.slice();
  return t.sort((n, r) => n.x < r.x ? -1 : n.x > r.x ? 1 : n.y < r.y ? -1 : n.y > r.y ? 1 : 0), IC(t);
}
function IC(e) {
  if (e.length <= 1) return e.slice();
  const t = [];
  for (let r = 0; r < e.length; r++) {
    const o = e[r];
    for (; t.length >= 2; ) {
      const a = t[t.length - 1], s = t[t.length - 2];
      if ((a.x - s.x) * (o.y - s.y) >= (a.y - s.y) * (o.x - s.x)) t.pop();
      else break;
    }
    t.push(o);
  }
  t.pop();
  const n = [];
  for (let r = e.length - 1; r >= 0; r--) {
    const o = e[r];
    for (; n.length >= 2; ) {
      const a = n[n.length - 1], s = n[n.length - 2];
      if ((a.x - s.x) * (o.y - s.y) >= (a.y - s.y) * (o.x - s.x)) n.pop();
      else break;
    }
    n.push(o);
  }
  return n.pop(), t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n);
}
var FC = Zf, LC = Qf, $C = Jf, WC = ep, VC = tp, BC = op;
const HC = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), YC = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, n, r) => r ? r.toUpperCase() : n.toLowerCase()
), ki = (e) => {
  const t = YC(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, ap = (...e) => e.filter((t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n).join(" ").trim(), GC = (e) => {
  for (const t in e)
    if (t.startsWith("aria-") || t === "role" || t === "title")
      return !0;
};
var UC = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
const zC = Ta(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: n = 2,
    absoluteStrokeWidth: r,
    className: o = "",
    children: a,
    iconNode: s,
    ...i
  }, c) => Yo(
    "svg",
    {
      ref: c,
      ...UC,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: r ? Number(n) * 24 / Number(t) : n,
      className: ap("lucide", o),
      ...!a && !GC(i) && { "aria-hidden": "true" },
      ...i
    },
    [
      ...s.map(([u, d]) => Yo(u, d)),
      ...Array.isArray(a) ? a : [a]
    ]
  )
);
const re = (e, t) => {
  const n = Ta(
    ({ className: r, ...o }, a) => Yo(zC, {
      ref: a,
      iconNode: t,
      className: ap(
        `lucide-${HC(ki(e))}`,
        `lucide-${e}`,
        r
      ),
      ...o
    })
  );
  return n.displayName = ki(e), n;
};
const KC = [
  [
    "path",
    {
      d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
      key: "3c2336"
    }
  ],
  ["path", { d: "M8 8h8", key: "1bis0t" }],
  ["path", { d: "M8 12h8", key: "1wcyev" }],
  ["path", { d: "m13 17-5-1h1a4 4 0 0 0 0-8", key: "nu2bwa" }]
], jC = re("badge-indian-rupee", KC);
const qC = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
], XC = re("calendar-days", qC);
const ZC = [
  ["path", { d: "M12 16v5", key: "zza2cw" }],
  ["path", { d: "M16 14v7", key: "1g90b9" }],
  ["path", { d: "M20 10v11", key: "1iqoj0" }],
  [
    "path",
    { d: "m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15", key: "1fw8x9" }
  ],
  ["path", { d: "M4 18v3", key: "1yp0dc" }],
  ["path", { d: "M8 14v7", key: "n3cwzv" }]
], QC = re("chart-no-axes-combined", ZC);
const JC = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], eS = re("check", JC);
const tS = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], nS = re("chevron-down", tS);
const rS = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]], oS = re("chevron-left", rS);
const aS = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], sS = re("chevron-right", aS);
const iS = [
  ["path", { d: "m11 17-5-5 5-5", key: "13zhaf" }],
  ["path", { d: "m18 17-5-5 5-5", key: "h8a8et" }]
], cS = re("chevrons-left", iS);
const lS = [
  ["path", { d: "m6 17 5-5-5-5", key: "xnjwq" }],
  ["path", { d: "m13 17 5-5-5-5", key: "17xmmf" }]
], uS = re("chevrons-right", lS);
const dS = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], fS = re("circle-check", dS);
const pS = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
], hS = re("circle-x", pS);
const mS = [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt"
    }
  ]
], vS = re("house", mS);
const gS = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m8 11 4 4 4-4", key: "1dohi6" }],
  [
    "path",
    {
      d: "M8 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4",
      key: "1ywtjm"
    }
  ]
], yS = re("import", gS);
const bS = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
], wS = re("info", bS);
const CS = [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
], SS = re("layout-grid", CS);
const xS = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
], PS = re("log-out", xS);
const ES = [["path", { d: "M5 12h14", key: "1ays0h" }]], MS = re("minus", ES);
const kS = [
  ["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z", key: "a7tn18" }]
], RS = re("moon", kS);
const _S = [
  ["polygon", { points: "3 11 22 2 13 21 11 13 3 11", key: "1ltx0t" }]
], TS = re("navigation", _S);
const DS = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], NS = re("plus", DS);
const OS = [
  [
    "path",
    {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], AS = re("settings", OS);
const IS = [
  ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
  [
    "path",
    {
      d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",
      key: "ohrbg2"
    }
  ]
], FS = re("square-pen", IS);
const LS = [
  [
    "path",
    {
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
], $S = re("tag", LS);
const WS = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], VS = re("trash-2", WS);
const BS = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], HS = re("triangle-alert", BS);
const YS = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
], GS = re("user", YS);
const US = [
  ["path", { d: "M18 21a8 8 0 0 0-16 0", key: "3ypg7q" }],
  ["circle", { cx: "10", cy: "8", r: "5", key: "o932ke" }],
  ["path", { d: "M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3", key: "10s06x" }]
], zS = re("users-round", US);
const KS = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], jS = re("x", KS), qS = {
  badgeIndianRupee: jC,
  calendar: XC,
  check: eS,
  chevronDown: nS,
  circleCheck: fS,
  circleX: hS,
  info: wS,
  minus: MS,
  warning: HS,
  chevronLeft: oS,
  chevronRight: sS,
  chevronsLeft: cS,
  chevronsRight: uS,
  edit: FS,
  home: vS,
  import: yS,
  layoutGrid: SS,
  logOut: PS,
  moon: RS,
  navigation: TS,
  plus: NS,
  profiles: zS,
  report: QC,
  settings: AS,
  tag: $S,
  trash: VS,
  user: GS,
  x: jS
}, XS = {
  XS: 12,
  S: 16,
  M: 20,
  L: 24,
  XL: 32,
  "2XL": 40
}, be = l.forwardRef(
  ({ name: e, size: t = "S", color: n = "var(--text-primary)", className: r, strokeWidth: o = 1.75 }, a) => {
    const s = qS[e];
    if (!s)
      return process.env.NODE_ENV !== "production" && console.warn(`[Icon]: Unknown icon name "${e}"`), null;
    const i = typeof t == "number" ? t : XS[t];
    return /* @__PURE__ */ p(
      s,
      {
        className: z("ui-icon", r),
        ref: a,
        size: i,
        color: n,
        strokeWidth: o,
        "aria-hidden": !0
      }
    );
  }
);
be.displayName = "Icon";
const sp = {
  XS: 12,
  S: 18,
  M: 24,
  L: 32,
  XL: 48
};
function ZS({ size: e = "M", className: t }) {
  const n = sp[e];
  return /* @__PURE__ */ p(
    "span",
    {
      role: "status",
      "aria-live": "polite",
      "aria-label": "Loading",
      className: z("ui-spinner", t),
      style: {
        width: n,
        height: n
      }
    }
  );
}
const Ri = Object.keys(sp);
function QS(e) {
  const t = Ri.indexOf(e);
  return t > 0 ? Ri[t - 1] : e;
}
const JS = {
  primary: "var(--gray-50)",
  secondary: "var(--gray-200)",
  negative: "var(--on-accent-danger)",
  accent: "var(--on-accent-primary)",
  link: "var(--blue-700)",
  quite: "var(--gray-800)"
};
function Ze({
  size: e = "S",
  variant: t = "primary",
  className: n,
  label: r,
  ariaLabel: o,
  quite: a,
  outline: s,
  icon: i,
  iconOnly: c,
  iconColor: u,
  loading: d,
  disabled: f,
  children: h,
  ...m
}) {
  const g = d ? /* @__PURE__ */ p(ZS, { size: QS(e) }) : /* @__PURE__ */ F(ge, { children: [
    i && /* @__PURE__ */ p(
      be,
      {
        className: "btn-icon",
        name: i,
        strokeWidth: 1.5,
        size: e,
        color: u || JS[a ? "quite" : t]
      }
    ),
    !c && h || r
  ] });
  return /* @__PURE__ */ p(
    "button",
    {
      "aria-label": o,
      "aria-busy": d || void 0,
      disabled: f || d,
      className: z(
        "btn-container",
        `btn-container-size--${e}`,
        t,
        { quite: a, outline: s, "icon-only": c },
        n
      ),
      ...m,
      children: g
    }
  );
}
const ip = M.createContext(null);
function KM() {
  const e = M.useContext(ip);
  if (!e)
    throw new Error("useToast must be used inside <UIProvider> or <ToastProvider>");
  return e;
}
const ex = {
  info: "info",
  success: "circleCheck",
  warning: "warning",
  error: "circleX"
};
function tx({ children: e, duration: t = 5e3 }) {
  const [n, r] = M.useState([]), o = M.useRef(0), a = M.useMemo(
    () => ({
      toast: (s) => {
        o.current += 1;
        const i = `toast-${o.current}`;
        return r((c) => [...c, { ...s, id: i }]), i;
      },
      dismiss: (s) => r((i) => i.filter((c) => c.id !== s))
    }),
    []
  );
  return /* @__PURE__ */ p(ip.Provider, { value: a, children: /* @__PURE__ */ F(lC, { duration: t, children: [
    e,
    n.map(({ id: s, title: i, description: c, action: u, variant: d = "info", ...f }) => /* @__PURE__ */ F(
      dC,
      {
        className: z("ui-toast", `ui-toast--${d}`),
        type: d === "error" ? "foreground" : "background",
        duration: f.duration,
        onOpenChange: (h) => {
          h || a.dismiss(s);
        },
        children: [
          /* @__PURE__ */ p(
            be,
            {
              className: "ui-toast-icon",
              name: ex[d],
              color: "currentColor"
            }
          ),
          /* @__PURE__ */ F("div", { className: "ui-toast-body", children: [
            /* @__PURE__ */ p(fC, { className: "ui-toast-title", children: i }),
            c && /* @__PURE__ */ p(pC, { className: "ui-toast-description", children: c })
          ] }),
          u && /* @__PURE__ */ p(hC, { asChild: !0, altText: u.altText ?? u.label, children: /* @__PURE__ */ p(Ze, { outline: !0, label: u.label, onClick: u.onClick }) }),
          /* @__PURE__ */ p(mC, { asChild: !0, children: /* @__PURE__ */ p(Ze, { quite: !0, iconOnly: !0, icon: "x", size: "XS", ariaLabel: "Dismiss" }) })
        ]
      },
      s
    )),
    /* @__PURE__ */ p(uC, { className: "ui-toast-viewport" })
  ] }) });
}
const cp = Ta(
  ({ theme: e = "light", classname: t = "", children: n, root: r = !1 }, o) => {
    const a = /* @__PURE__ */ p(
      "div",
      {
        ref: o,
        className: z(
          "ui-provider",
          {
            "ui-light": e === "light",
            "ui-dark": e === "dark"
          },
          t
        ),
        children: n
      }
    );
    return r && typeof document < "u" ? Ch(a, document.body) : a;
  }
);
cp.displayName = "StyleProvider";
const lp = M.createContext(null);
function Rs() {
  const e = M.useContext(lp);
  if (!e)
    throw new Error("Dialog components must be used inside <DialogContainer>");
  return e;
}
function nx({
  title: e,
  description: t,
  content: n,
  ctaList: r,
  onAction: o,
  showDismiss: a,
  stopDimissOnCta: s
}) {
  const { closeDialog: i } = Rs(), { Title: c, Description: u, Close: d } = Fc, [f, h] = r ?? [], m = (v) => {
    o?.(v), s || i();
  }, g = ({ actionId: v, onClick: y, ...w }, b) => /* @__PURE__ */ p(
    Ze,
    {
      ...w,
      ...b,
      onClick: (C) => {
        y?.(C), m(v);
      }
    }
  );
  return /* @__PURE__ */ F(ge, { children: [
    /* @__PURE__ */ p(c, { asChild: !0, children: /* @__PURE__ */ p("h2", { className: "dialog-heading", children: e }) }),
    /* @__PURE__ */ p(u, { asChild: !0, children: /* @__PURE__ */ p("p", { className: "dialog-description", children: t }) }),
    n,
    /* @__PURE__ */ F("div", { className: "dialog-footer", children: [
      f && g(f),
      h && g(h, { variant: "primary", outline: !0 })
    ] }),
    a && /* @__PURE__ */ p(d, { asChild: !0, children: /* @__PURE__ */ p(
      Ze,
      {
        variant: "primary",
        className: "close-btn",
        ariaLabel: "Close",
        onClick: () => i(),
        quite: !0,
        children: /* @__PURE__ */ p(be, { name: "x", size: 15 })
      }
    ) })
  ] });
}
const up = M.createContext(void 0);
function rx() {
  return M.useContext(up);
}
function Et(e) {
  const t = rx(), [n, r] = Ie(void 0);
  return Tr(() => {
    if (typeof document > "u") return;
    if (t) {
      r(t);
      return;
    }
    const o = document.querySelector(".ui-provider");
    if (o) {
      r(o);
      return;
    }
    r(document.body);
  }, [e, t]), n;
}
function ox({ dialog: e }) {
  const { Root: t, Portal: n, Overlay: r, Content: o } = Fc, a = Et(), [s, i] = M.useState(
    void 0
  ), { closeDialog: c, isOpen: u } = Rs(), { dialog: d, onOpenChange: f, closeOnBackdropClick: h } = e;
  return /* @__PURE__ */ p(up.Provider, { value: s, children: /* @__PURE__ */ p(t, { open: u, onOpenChange: f, children: /* @__PURE__ */ F(n, { container: a, children: [
    /* @__PURE__ */ p(
      r,
      {
        className: "overlay",
        onPointerDown: () => {
          h && c();
        }
      }
    ),
    /* @__PURE__ */ p(
      o,
      {
        ref: (m) => i(m ?? void 0),
        className: "dialog-container",
        children: d
      }
    )
  ] }) }) });
}
function dp({ children: e }) {
  const [t, n] = M.useState(null), r = M.useMemo(
    () => ({
      addDialog: (o) => n(o),
      closeDialog: () => n(null),
      isOpen: !!t
    }),
    [t]
  );
  return /* @__PURE__ */ p(ge, { children: /* @__PURE__ */ F(lp.Provider, { value: r, children: [
    t !== null && /* @__PURE__ */ p(ox, { dialog: t }),
    e
  ] }) });
}
const jM = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Dialog: nx,
  DialogContainer: dp,
  useDialogContext: Rs
}, Symbol.toStringTag, { value: "Module" }));
function qM({ theme: e, children: t, classname: n, root: r }) {
  const o = ke(null);
  return /* @__PURE__ */ p(ge, { children: /* @__PURE__ */ p(cp, { classname: n, ref: o, theme: e, root: r, children: /* @__PURE__ */ p(tx, { children: /* @__PURE__ */ p(dp, { children: t }) }) }) });
}
const XM = ({ src: e, alt: t, fallback: { color: n, bgColor: r, text: o } = {}, size: a = "M" }) => /* @__PURE__ */ p(ge, { children: /* @__PURE__ */ F(
  Xc,
  {
    className: z("avatar", { [`avatar-size--${a}`]: a }),
    style: { color: n, backgroundColor: r },
    children: [
      /* @__PURE__ */ p(Qc, { className: "avatar-image", src: e, alt: t }),
      /* @__PURE__ */ p(el, { className: "avatar-fallback", children: o })
    ]
  }
) }), _i = {
  XS: 10,
  S: 12,
  M: 14,
  L: 18,
  XL: 22
};
function ZM({
  id: e,
  name: t,
  label: n,
  ariaLabel: r,
  className: o,
  value: a,
  defaultValue: s,
  disabled: i,
  required: c,
  size: u = "M",
  onChange: d
}) {
  const f = M.useId(), h = e ?? f;
  return /* @__PURE__ */ F(
    "div",
    {
      className: z("ui-checkbox", `ui-checkbox-size--${u}`, o, {
        "ui-checkbox-disabled": i
      }),
      children: [
        /* @__PURE__ */ p(
          rl,
          {
            id: h,
            className: "ui-checkbox-root",
            name: t,
            "aria-label": r,
            checked: a,
            defaultChecked: s,
            disabled: i,
            required: c,
            onCheckedChange: (m) => d?.(m === !0),
            children: /* @__PURE__ */ F(al, { className: "ui-checkbox-indicator", children: [
              /* @__PURE__ */ p(
                be,
                {
                  className: "ui-checkbox-icon ui-checkbox-icon--checked",
                  size: _i[u],
                  strokeWidth: 4,
                  name: "check",
                  color: "var(--on-accent-primary)"
                }
              ),
              /* @__PURE__ */ p(
                be,
                {
                  className: "ui-checkbox-icon ui-checkbox-icon--indeterminate",
                  size: _i[u],
                  strokeWidth: 4,
                  name: "minus",
                  color: "var(--on-accent-primary)"
                }
              )
            ] })
          }
        ),
        n ? /* @__PURE__ */ p("label", { className: "ui-checkbox-label", htmlFor: h, children: n }) : null
      ]
    }
  );
}
function vo() {
  return (vo = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
    }
    return e;
  }).apply(this, arguments);
}
function fp(e, t) {
  if (e == null) return {};
  var n, r, o = {}, a = Object.keys(e);
  for (r = 0; r < a.length; r++) t.indexOf(n = a[r]) >= 0 || (o[n] = e[n]);
  return o;
}
function pn(e) {
  var t = ke(e), n = ke(function(r) {
    t.current && t.current(r);
  });
  return t.current = e, n.current;
}
var Xt = function(e, t, n) {
  return t === void 0 && (t = 0), n === void 0 && (n = 1), e > n ? n : e < t ? t : e;
}, hn = function(e) {
  return "touches" in e;
}, ka = function(e) {
  return e && e.ownerDocument.defaultView || self;
}, Ti = function(e, t, n) {
  var r = e.getBoundingClientRect(), o = hn(t) ? (function(a, s) {
    for (var i = 0; i < a.length; i++) if (a[i].identifier === s) return a[i];
    return a[0];
  })(t.touches, n) : t;
  return { left: Xt((o.pageX - (r.left + ka(e).pageXOffset)) / r.width), top: Xt((o.pageY - (r.top + ka(e).pageYOffset)) / r.height) };
}, Di = function(e) {
  !hn(e) && e.preventDefault();
}, _s = M.memo(function(e) {
  var t = e.onMove, n = e.onKey, r = e.onEnd, o = fp(e, ["onMove", "onKey", "onEnd"]), a = ke(null), s = pn(t), i = pn(n), c = pn(r), u = ke(null), d = ke(!1), f = Ht(function() {
    var y = function(C) {
      Di(C), (hn(C) ? C.touches.length > 0 : C.buttons > 0) && a.current ? s(Ti(a.current, C, u.current)) : (b(!1), c());
    }, w = function() {
      b(!1), c();
    };
    function b(C) {
      var S = d.current, x = ka(a.current), P = C ? x.addEventListener : x.removeEventListener;
      P(S ? "touchmove" : "mousemove", y), P(S ? "touchend" : "mouseup", w);
    }
    return [function(C) {
      var S = C.nativeEvent, x = a.current;
      if (x && (Di(S), !(function(E, T) {
        return T && !hn(E);
      })(S, d.current) && x)) {
        if (hn(S)) {
          d.current = !0;
          var P = S.changedTouches || [];
          P.length && (u.current = P[0].identifier);
        }
        x.focus(), s(Ti(x, S, u.current)), b(!0);
      }
    }, function(C) {
      var S = C.which || C.keyCode;
      S < 37 || S > 40 || (C.preventDefault(), i({ left: S === 39 ? 0.05 : S === 37 ? -0.05 : 0, top: S === 40 ? 0.05 : S === 38 ? -0.05 : 0 }));
    }, function(C) {
      var S = C.which || C.keyCode;
      S >= 37 && S <= 40 && c();
    }, b];
  }, [i, s, c]), h = f[0], m = f[1], g = f[2], v = f[3];
  return at(function() {
    return v;
  }, [v]), M.createElement("div", vo({}, o, { onTouchStart: h, onMouseDown: h, className: "react-colorful__interactive", ref: a, onKeyDown: m, onKeyUp: g, tabIndex: 0, role: "slider" }));
}), go = function(e) {
  return e.filter(Boolean).join(" ");
}, Ts = function(e) {
  var t = e.color, n = e.left, r = e.top, o = r === void 0 ? 0.5 : r, a = go(["react-colorful__pointer", e.className]);
  return M.createElement("div", { className: a, style: { top: 100 * o + "%", left: 100 * n + "%" } }, M.createElement("div", { className: "react-colorful__pointer-fill", style: { backgroundColor: t } }));
}, ye = function(e, t, n) {
  return t === void 0 && (t = 0), n === void 0 && (n = Math.pow(10, t)), Math.round(n * e) / n;
}, ax = function(e) {
  return lx(Ra(e));
}, Ra = function(e) {
  return e[0] === "#" && (e = e.substring(1)), e.length < 6 ? { r: parseInt(e[0] + e[0], 16), g: parseInt(e[1] + e[1], 16), b: parseInt(e[2] + e[2], 16), a: e.length === 4 ? ye(parseInt(e[3] + e[3], 16) / 255, 2) : 1 } : { r: parseInt(e.substring(0, 2), 16), g: parseInt(e.substring(2, 4), 16), b: parseInt(e.substring(4, 6), 16), a: e.length === 8 ? ye(parseInt(e.substring(6, 8), 16) / 255, 2) : 1 };
}, sx = function(e) {
  return cx(ix(e));
}, pp = function(e) {
  var t = e.s, n = e.v, r = e.a, o = (200 - t) * n / 100;
  return { h: ye(e.h), s: ye(o > 0 && o < 200 ? t * n / 100 / (o <= 100 ? o : 200 - o) * 100 : 0), l: ye(o / 2), a: ye(r, 2) };
}, _a = function(e) {
  var t = pp(e);
  return "hsl(" + t.h + ", " + t.s + "%, " + t.l + "%)";
}, Lo = function(e) {
  var t = pp(e);
  return "hsla(" + t.h + ", " + t.s + "%, " + t.l + "%, " + t.a + ")";
}, ix = function(e) {
  var t = e.h, n = e.s, r = e.v, o = e.a;
  t = t / 360 * 6, n /= 100, r /= 100;
  var a = Math.floor(t), s = r * (1 - n), i = r * (1 - (t - a) * n), c = r * (1 - (1 - t + a) * n), u = a % 6;
  return { r: ye(255 * [r, i, s, s, c, r][u]), g: ye(255 * [c, r, r, i, s, s][u]), b: ye(255 * [s, s, c, r, r, i][u]), a: ye(o, 2) };
}, Qn = function(e) {
  var t = e.toString(16);
  return t.length < 2 ? "0" + t : t;
}, cx = function(e) {
  var t = e.r, n = e.g, r = e.b, o = e.a, a = o < 1 ? Qn(ye(255 * o)) : "";
  return "#" + Qn(t) + Qn(n) + Qn(r) + a;
}, lx = function(e) {
  var t = e.r, n = e.g, r = e.b, o = e.a, a = Math.max(t, n, r), s = a - Math.min(t, n, r), i = s ? a === t ? (n - r) / s : a === n ? 2 + (r - t) / s : 4 + (t - n) / s : 0;
  return { h: ye(60 * (i < 0 ? i + 6 : i)), s: ye(a ? s / a * 100 : 0), v: ye(a / 255 * 100), a: o };
}, ux = M.memo(function(e) {
  var t = e.hue, n = e.onChange, r = e.onChangeEnd, o = go(["react-colorful__hue", e.className]);
  return M.createElement("div", { className: o }, M.createElement(_s, { onMove: function(a) {
    n({ h: 360 * a.left });
  }, onKey: function(a) {
    n({ h: Xt(t + 360 * a.left, 0, 360) });
  }, onEnd: r, "aria-label": "Hue", "aria-valuenow": ye(t), "aria-valuemax": "360", "aria-valuemin": "0" }, M.createElement(Ts, { className: "react-colorful__hue-pointer", left: t / 360, color: _a({ h: t, s: 100, v: 100, a: 1 }) })));
}), dx = M.memo(function(e) {
  var t = e.hsva, n = e.onChange, r = e.onChangeEnd, o = { backgroundColor: _a({ h: t.h, s: 100, v: 100, a: 1 }) };
  return M.createElement("div", { className: "react-colorful__saturation", style: o }, M.createElement(_s, { onMove: function(a) {
    n({ s: 100 * a.left, v: 100 - 100 * a.top });
  }, onKey: function(a) {
    n({ s: Xt(t.s + 100 * a.left, 0, 100), v: Xt(t.v - 100 * a.top, 0, 100) });
  }, onEnd: r, "aria-label": "Color", "aria-valuetext": "Saturation " + ye(t.s) + "%, Brightness " + ye(t.v) + "%" }, M.createElement(Ts, { className: "react-colorful__saturation-pointer", top: 1 - t.v / 100, left: t.s / 100, color: _a(t) })));
}), hp = function(e, t) {
  if (e === t) return !0;
  for (var n in e) if (e[n] !== t[n]) return !1;
  return !0;
}, fx = function(e, t) {
  return e.toLowerCase() === t.toLowerCase() || hp(Ra(e), Ra(t));
};
function px(e, t, n, r) {
  var o = pn(n), a = pn(r), s = Ie(function() {
    return e.toHsva(t);
  }), i = s[0], c = s[1], u = ke({ color: t, hsva: i }), d = ke(!1);
  at(function() {
    if (!e.equal(t, u.current.color)) {
      var m = e.toHsva(t);
      u.current = { hsva: m, color: t }, c(m), d.current = !1;
    }
  }, [t, e]), at(function() {
    var m;
    hp(i, u.current.hsva) || e.equal(m = e.fromHsva(i), u.current.color) || (u.current = { hsva: i, color: m }, o(m), d.current = !0);
  }, [i, e, o]);
  var f = we(function(m) {
    c(function(g) {
      return Object.assign({}, g, m);
    });
  }, []), h = we(function() {
    d.current && (d.current = !1, a(u.current.color));
  }, [a]);
  return [i, f, h];
}
var hx = typeof window < "u" ? Tr : at, mx = function() {
  return typeof __webpack_nonce__ < "u" ? __webpack_nonce__ : void 0;
}, Ni = /* @__PURE__ */ new Map(), vx = function(e) {
  hx(function() {
    var t = e.current ? e.current.ownerDocument : document;
    if (t !== void 0 && !Ni.has(t)) {
      var n = t.createElement("style");
      n.innerHTML = `.react-colorful{position:relative;display:flex;flex-direction:column;width:200px;height:200px;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;cursor:default}.react-colorful__saturation{position:relative;flex-grow:1;border-color:transparent;border-bottom:12px solid #000;border-radius:8px 8px 0 0;background-image:linear-gradient(0deg,#000,transparent),linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.react-colorful__alpha-gradient,.react-colorful__pointer-fill{content:"";position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;border-radius:inherit}.react-colorful__alpha-gradient,.react-colorful__saturation{box-shadow:inset 0 0 0 1px rgba(0,0,0,.05)}.react-colorful__alpha,.react-colorful__hue{position:relative;height:24px}.react-colorful__hue{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.react-colorful__last-control{border-radius:0 0 8px 8px}.react-colorful__interactive{position:absolute;left:0;top:0;right:0;bottom:0;border-radius:inherit;outline:none;touch-action:none}.react-colorful__pointer{position:absolute;z-index:1;box-sizing:border-box;width:28px;height:28px;transform:translate(-50%,-50%);background-color:#fff;border:2px solid #fff;border-radius:50%;box-shadow:0 2px 4px rgba(0,0,0,.2)}.react-colorful__interactive:focus .react-colorful__pointer{transform:translate(-50%,-50%) scale(1.1)}.react-colorful__alpha,.react-colorful__alpha-pointer{background-color:#fff;background-image:url('data:image/svg+xml;charset=utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill-opacity=".05"><path d="M8 0h8v8H8zM0 8h8v8H0z"/></svg>')}.react-colorful__saturation-pointer{z-index:3}.react-colorful__hue-pointer{z-index:2}`, Ni.set(t, n);
      var r = mx();
      r && n.setAttribute("nonce", r), t.head.appendChild(n);
    }
  }, []);
}, gx = function(e) {
  var t = e.className, n = e.hsva, r = e.onChange, o = e.onChangeEnd, a = { backgroundImage: "linear-gradient(90deg, " + Lo(Object.assign({}, n, { a: 0 })) + ", " + Lo(Object.assign({}, n, { a: 1 })) + ")" }, s = go(["react-colorful__alpha", t]), i = ye(100 * n.a);
  return M.createElement("div", { className: s }, M.createElement("div", { className: "react-colorful__alpha-gradient", style: a }), M.createElement(_s, { onMove: function(c) {
    r({ a: c.left });
  }, onKey: function(c) {
    r({ a: Xt(n.a + c.left) });
  }, onEnd: o, "aria-label": "Alpha", "aria-valuetext": i + "%", "aria-valuenow": i, "aria-valuemin": "0", "aria-valuemax": "100" }, M.createElement(Ts, { className: "react-colorful__alpha-pointer", left: n.a, color: Lo(n) })));
}, yx = function(e) {
  var t = e.className, n = e.colorModel, r = e.color, o = r === void 0 ? n.defaultColor : r, a = e.onChange, s = e.onChangeEnd, i = fp(e, ["className", "colorModel", "color", "onChange", "onChangeEnd"]), c = ke(null);
  vx(c);
  var u = px(n, o, a, s), d = u[0], f = u[1], h = u[2], m = go(["react-colorful", t]);
  return M.createElement("div", vo({}, i, { ref: c, className: m }), M.createElement(dx, { hsva: d, onChange: f, onChangeEnd: h }), M.createElement(ux, { hue: d.h, onChange: f, onChangeEnd: h }), M.createElement(gx, { hsva: d, onChange: f, onChangeEnd: h, className: "react-colorful__last-control" }));
}, bx = { defaultColor: "0001", toHsva: ax, fromHsva: sx, equal: fx }, wx = function(e) {
  return M.createElement(yx, vo({}, e, { colorModel: bx }));
};
function Ds({ children: e, onClose: t, open: n, defaultOpen: r, onOpenChange: o }) {
  return /* @__PURE__ */ p(
    mw,
    {
      open: n,
      defaultOpen: r,
      onOpenChange: (a) => {
        o?.(a), a || t?.("");
      },
      children: e
    }
  );
}
function Ns({ children: e }) {
  return /* @__PURE__ */ p(vw, { asChild: !0, className: "popover-trigger", children: e });
}
function Os({
  children: e,
  className: t,
  side: n = "bottom",
  align: r = "start",
  sideOffset: o = 4,
  alignOffset: a = 4,
  collisionPadding: s = 12,
  ariaLabel: i,
  onOpenAutoFocus: c,
  onCloseAutoFocus: u
}) {
  const d = Et(), f = M.isValidElement(e) ? e.props.className : void 0;
  return /* @__PURE__ */ p(gw, { container: d, children: /* @__PURE__ */ p(
    yw,
    {
      className: t ?? z("popover-content", f),
      side: n,
      align: r,
      sideOffset: o,
      alignOffset: a,
      collisionPadding: s,
      "aria-label": i,
      onOpenAutoFocus: c,
      onCloseAutoFocus: u,
      children: e
    }
  ) });
}
const QM = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Content: Os,
  Popover: Ds,
  Trigger: Ns
}, Symbol.toStringTag, { value: "Module" }));
function mp({
  className: e = "",
  label: t,
  size: n = "M",
  value: r,
  disabled: o,
  accentColor: a
}) {
  return /* @__PURE__ */ F(
    "label",
    {
      className: z("ui-radio", `ui-radio-size--${n}`, e, {
        "ui-radio-disabled": o
      }),
      style: a ? {
        "--ui-radio-accent-color": a
      } : void 0,
      children: [
        /* @__PURE__ */ p(fd, { className: "ui-radio-root", value: r, disabled: o, children: /* @__PURE__ */ p(hd, { className: "ui-radio-indicator" }) }),
        t ? /* @__PURE__ */ p("span", { className: "ui-radio-label", children: t }) : null
      ]
    }
  );
}
function JM({
  className: e = "",
  label: t,
  size: n = "M",
  value: r,
  checked: o = !1,
  disabled: a,
  name: s,
  accentColor: i,
  onChange: c
}) {
  return /* @__PURE__ */ p(
    ps,
    {
      className: "ui-radio-group",
      name: s,
      value: o ? r : "",
      onValueChange: (d) => c?.(d === r, d),
      children: /* @__PURE__ */ p(
        mp,
        {
          className: e,
          label: t,
          value: r,
          disabled: a,
          accentColor: i,
          size: n
        }
      )
    }
  );
}
function Cx({
  className: e,
  name: t,
  size: n = "M",
  value: r,
  defaultValue: o,
  items: a,
  ariaLabel: s,
  disabled: i,
  onChange: c
}) {
  return /* @__PURE__ */ p(
    ps,
    {
      className: z("ui-radio-group", e),
      name: t,
      "aria-label": s,
      value: r,
      defaultValue: o,
      disabled: i,
      onValueChange: c,
      children: a.map((u) => /* @__PURE__ */ p(
        mp,
        {
          label: u.label,
          value: u.value,
          disabled: i || u.disabled,
          accentColor: u.accentColor,
          size: n
        },
        u.value
      ))
    }
  );
}
function Sx(e) {
  const {
    tabs: t,
    value: n,
    defaultValue: r,
    size: o = "M",
    orientation: a = "horizontal",
    ariaLabel: s = "Tabs",
    className: i,
    onSelect: c
  } = e, u = Object.prototype.hasOwnProperty.call(e, "value"), d = t.filter((w) => !w.disabled), h = (d.find((w) => w.value === r) ?? d[0])?.value ?? "", [m, g] = M.useState(n ?? h), v = u ? n ?? h : m;
  at(() => {
    if (u)
      return;
    t.some((b) => b.value === m && !b.disabled) || g(h);
  }, [h, m, u, t]);
  const y = (w) => {
    u || g(w), c?.(w);
  };
  return /* @__PURE__ */ F(
    H0,
    {
      className: z("ui-tabs", `ui-tabs-size--${o}`, i),
      orientation: a,
      value: v,
      onValueChange: y,
      children: [
        /* @__PURE__ */ p(Y0, { className: "ui-tabs-list", "aria-label": s, children: t.map((w) => /* @__PURE__ */ F(
          G0,
          {
            className: "ui-tabs-trigger",
            value: w.value,
            disabled: w.disabled,
            children: [
              w.icon && /* @__PURE__ */ p(be, { name: w.icon, size: "XS", color: "currentColor" }),
              w.key
            ]
          },
          w.value
        )) }),
        t.map(
          (w) => w.content === void 0 ? null : /* @__PURE__ */ p(
            U0,
            {
              className: "ui-tabs-content",
              value: w.value,
              children: w.content
            },
            w.value
          )
        )
      ]
    }
  );
}
function xx({
  id: e,
  name: t,
  label: n,
  ariaLabel: r,
  placeholder: o,
  autoComplete: a,
  type: s = "text",
  className: i,
  value: c,
  defaultValue: u,
  isRequired: d,
  errorMessage: f,
  disabled: h,
  ref: m,
  onChange: g,
  onBlur: v
}) {
  const y = M.useId(), w = e ?? y, b = `${w}-error`, [C, S] = M.useState(!1), x = f || (C ? "Required field is empty" : void 0);
  return /* @__PURE__ */ F("div", { className: z("textfield-container", i, { disabled: h }), children: [
    n && /* @__PURE__ */ F("label", { className: "textfield-label", htmlFor: w, children: [
      n,
      d && /* @__PURE__ */ p("span", { className: "required-astrik", "aria-hidden": !0, children: "*" })
    ] }),
    /* @__PURE__ */ p(
      "input",
      {
        ref: m,
        id: w,
        className: "input",
        name: t,
        type: s,
        placeholder: o,
        autoComplete: a,
        disabled: h,
        "aria-label": r,
        "aria-required": d || void 0,
        "aria-invalid": x ? !0 : void 0,
        "aria-describedby": x ? b : void 0,
        defaultValue: u,
        value: c,
        onBlur: (P) => {
          const E = P.target.value;
          S(!!d && !E), v?.(E);
        },
        onChange: (P) => {
          const E = P.target.value;
          E && S(!1), g?.(E);
        }
      }
    ),
    x && /* @__PURE__ */ p("span", { className: "error", id: b, role: "alert", children: x })
  ] });
}
const vp = {
  "gray-0": {
    key: "gray-0",
    label: "Gray 0",
    cssVar: "--gray-0",
    value: {
      light: "#ffffff",
      dark: "#0b0f19"
    }
  },
  "gray-50": {
    key: "gray-50",
    label: "Gray 50",
    cssVar: "--gray-50",
    value: {
      light: "#f9fafb",
      dark: "#111827"
    }
  },
  "gray-100": {
    key: "gray-100",
    label: "Gray 100",
    cssVar: "--gray-100",
    value: {
      light: "#f3f4f6",
      dark: "#1f2937"
    }
  },
  "gray-200": {
    key: "gray-200",
    label: "Gray 200",
    cssVar: "--gray-200",
    value: {
      light: "#e5e7eb",
      dark: "#273244"
    }
  },
  "gray-300": {
    key: "gray-300",
    label: "Gray 300",
    cssVar: "--gray-300",
    value: {
      light: "#d1d5db",
      dark: "#334155"
    }
  },
  "gray-400": {
    key: "gray-400",
    label: "Gray 400",
    cssVar: "--gray-400",
    value: {
      light: "#9ca3af",
      dark: "#475569"
    }
  },
  "gray-500": {
    key: "gray-500",
    label: "Gray 500",
    cssVar: "--gray-500",
    value: {
      light: "#6b7280",
      dark: "#94a3b8"
    }
  },
  "gray-600": {
    key: "gray-600",
    label: "Gray 600",
    cssVar: "--gray-600",
    value: {
      light: "#4b5563",
      dark: "#cbd5e1"
    }
  },
  "gray-700": {
    key: "gray-700",
    label: "Gray 700",
    cssVar: "--gray-700",
    value: {
      light: "#374151",
      dark: "#e2e8f0"
    }
  },
  "gray-800": {
    key: "gray-800",
    label: "Gray 800",
    cssVar: "--gray-800",
    value: {
      light: "#1f2933",
      dark: "#f1f5f9"
    }
  },
  "gray-900": {
    key: "gray-900",
    label: "Gray 900",
    cssVar: "--gray-900",
    value: {
      light: "#111827",
      dark: "#f8fafc"
    }
  },
  "gray-950": {
    key: "gray-950",
    label: "Gray 950",
    cssVar: "--gray-950",
    value: {
      light: "#0b0f19",
      dark: "#ffffff"
    }
  },
  "blue-50": {
    key: "blue-50",
    label: "Blue 50",
    cssVar: "--blue-50",
    value: {
      light: "#eff6ff",
      dark: "#0b1e3a"
    }
  },
  "blue-100": {
    key: "blue-100",
    label: "Blue 100",
    cssVar: "--blue-100",
    value: {
      light: "#dbeafe",
      dark: "#133a6f"
    }
  },
  "blue-300": {
    key: "blue-300",
    label: "Blue 300",
    cssVar: "--blue-300",
    value: {
      light: "#93c5fd",
      dark: "#60a5fa"
    }
  },
  "blue-500": {
    key: "blue-500",
    label: "Blue 500",
    cssVar: "--blue-500",
    value: {
      light: "#2563eb",
      dark: "#93c5fd"
    }
  },
  "blue-700": {
    key: "blue-700",
    label: "Blue 700",
    cssVar: "--blue-700",
    value: {
      light: "#1e40af",
      dark: "#bfdbfe"
    }
  },
  "purple-50": {
    key: "purple-50",
    label: "Purple 50",
    cssVar: "--purple-50",
    value: {
      light: "#f5f3ff",
      dark: "#1e1033"
    }
  },
  "purple-100": {
    key: "purple-100",
    label: "Purple 100",
    cssVar: "--purple-100",
    value: {
      light: "#ede9fe",
      dark: "#3b1d6a"
    }
  },
  "purple-300": {
    key: "purple-300",
    label: "Purple 300",
    cssVar: "--purple-300",
    value: {
      light: "#c4b5fd",
      dark: "#a78bfa"
    }
  },
  "purple-500": {
    key: "purple-500",
    label: "Purple 500",
    cssVar: "--purple-500",
    value: {
      light: "#7c3aed",
      dark: "#c4b5fd"
    }
  },
  "purple-700": {
    key: "purple-700",
    label: "Purple 700",
    cssVar: "--purple-700",
    value: {
      light: "#5b21b6",
      dark: "#e9d5ff"
    }
  },
  "red-50": {
    key: "red-50",
    label: "Red 50",
    cssVar: "--red-50",
    value: {
      light: "#fef2f2",
      dark: "#2a0c0c"
    }
  },
  "red-100": {
    key: "red-100",
    label: "Red 100",
    cssVar: "--red-100",
    value: {
      light: "#fee2e2",
      dark: "#3f1212"
    }
  },
  "red-300": {
    key: "red-300",
    label: "Red 300",
    cssVar: "--red-300",
    value: {
      light: "#fca5a5",
      dark: "#f87171"
    }
  },
  "red-500": {
    key: "red-500",
    label: "Red 500",
    cssVar: "--red-500",
    value: {
      light: "#dc2626",
      dark: "#fca5a5"
    }
  },
  "red-700": {
    key: "red-700",
    label: "Red 700",
    cssVar: "--red-700",
    value: {
      light: "#7f1d1d",
      dark: "#fecaca"
    }
  },
  "green-50": {
    key: "green-50",
    label: "Green 50",
    cssVar: "--green-50",
    value: {
      light: "#ecfdf5",
      dark: "#022c22"
    }
  },
  "green-100": {
    key: "green-100",
    label: "Green 100",
    cssVar: "--green-100",
    value: {
      light: "#d1fae5",
      dark: "#064e3b"
    }
  },
  "green-300": {
    key: "green-300",
    label: "Green 300",
    cssVar: "--green-300",
    value: {
      light: "#6ee7b7",
      dark: "#34d399"
    }
  },
  "green-500": {
    key: "green-500",
    label: "Green 500",
    cssVar: "--green-500",
    value: {
      light: "#16a34a",
      dark: "#6ee7b7"
    }
  },
  "green-700": {
    key: "green-700",
    label: "Green 700",
    cssVar: "--green-700",
    value: {
      light: "#14532d",
      dark: "#a7f3d0"
    }
  },
  "yellow-50": {
    key: "yellow-50",
    label: "Yellow 50",
    cssVar: "--yellow-50",
    value: {
      light: "#fffbeb",
      dark: "#2e1a00"
    }
  },
  "yellow-100": {
    key: "yellow-100",
    label: "Yellow 100",
    cssVar: "--yellow-100",
    value: {
      light: "#fef3c7",
      dark: "#422006"
    }
  },
  "yellow-300": {
    key: "yellow-300",
    label: "Yellow 300",
    cssVar: "--yellow-300",
    value: {
      light: "#fcd34d",
      dark: "#fbbf24"
    }
  },
  "yellow-500": {
    key: "yellow-500",
    label: "Yellow 500",
    cssVar: "--yellow-500",
    value: {
      light: "#d97706",
      dark: "#fde68a"
    }
  },
  "yellow-700": {
    key: "yellow-700",
    label: "Yellow 700",
    cssVar: "--yellow-700",
    value: {
      light: "#92400e",
      dark: "#fef3c7"
    }
  },
  "orange-50": {
    key: "orange-50",
    label: "Orange 50",
    cssVar: "--orange-50",
    value: {
      light: "#fff7ed",
      dark: "#2a1405"
    }
  },
  "orange-100": {
    key: "orange-100",
    label: "Orange 100",
    cssVar: "--orange-100",
    value: {
      light: "#ffedd5",
      dark: "#3f1d0a"
    }
  },
  "orange-300": {
    key: "orange-300",
    label: "Orange 300",
    cssVar: "--orange-300",
    value: {
      light: "#fdba74",
      dark: "#fb923c"
    }
  },
  "orange-500": {
    key: "orange-500",
    label: "Orange 500",
    cssVar: "--orange-500",
    value: {
      light: "#ea580c",
      dark: "#fdba74"
    }
  },
  "orange-700": {
    key: "orange-700",
    label: "Orange 700",
    cssVar: "--orange-700",
    value: {
      light: "#9a3412",
      dark: "#ffedd5"
    }
  },
  "teal-50": {
    key: "teal-50",
    label: "Teal 50",
    cssVar: "--teal-50",
    value: {
      light: "#f0fdfa",
      dark: "#042f2e"
    }
  },
  "teal-100": {
    key: "teal-100",
    label: "Teal 100",
    cssVar: "--teal-100",
    value: {
      light: "#ccfbf1",
      dark: "#064e4b"
    }
  },
  "teal-300": {
    key: "teal-300",
    label: "Teal 300",
    cssVar: "--teal-300",
    value: {
      light: "#5eead4",
      dark: "#2dd4bf"
    }
  },
  "teal-500": {
    key: "teal-500",
    label: "Teal 500",
    cssVar: "--teal-500",
    value: {
      light: "#0d9488",
      dark: "#5eead4"
    }
  },
  "teal-700": {
    key: "teal-700",
    label: "Teal 700",
    cssVar: "--teal-700",
    value: {
      light: "#115e59",
      dark: "#ccfbf1"
    }
  },
  "cyan-50": {
    key: "cyan-50",
    label: "Cyan 50",
    cssVar: "--cyan-50",
    value: {
      light: "#ecfeff",
      dark: "#042f2e"
    }
  },
  "cyan-100": {
    key: "cyan-100",
    label: "Cyan 100",
    cssVar: "--cyan-100",
    value: {
      light: "#cffafe",
      dark: "#064e4b"
    }
  },
  "cyan-300": {
    key: "cyan-300",
    label: "Cyan 300",
    cssVar: "--cyan-300",
    value: {
      light: "#67e8f9",
      dark: "#22d3ee"
    }
  },
  "cyan-500": {
    key: "cyan-500",
    label: "Cyan 500",
    cssVar: "--cyan-500",
    value: {
      light: "#0891b2",
      dark: "#67e8f9"
    }
  },
  "cyan-700": {
    key: "cyan-700",
    label: "Cyan 700",
    cssVar: "--cyan-700",
    value: {
      light: "#164e63",
      dark: "#cffafe"
    }
  },
  "bg-primary": {
    key: "bg-primary",
    label: "Bg Primary",
    cssVar: "--bg-primary",
    value: {
      light: "var(--gray-50)",
      dark: "var(--gray-0)"
    }
  },
  "bg-secondary": {
    key: "bg-secondary",
    label: "Bg Secondary",
    cssVar: "--bg-secondary",
    value: {
      light: "var(--gray-200)",
      dark: "var(--gray-50)"
    }
  },
  "bg-elevated": {
    key: "bg-elevated",
    label: "Bg Elevated",
    cssVar: "--bg-elevated",
    value: {
      light: "var(--gray-0)",
      dark: "var(--gray-100)"
    }
  },
  "text-primary": {
    key: "text-primary",
    label: "Text Primary",
    cssVar: "--text-primary",
    value: {
      light: "var(--gray-800)",
      dark: "var(--gray-900)"
    }
  },
  "text-secondary": {
    key: "text-secondary",
    label: "Text Secondary",
    cssVar: "--text-secondary",
    value: {
      light: "var(--gray-600)",
      dark: "var(--gray-600)"
    }
  },
  "text-muted": {
    key: "text-muted",
    label: "Text Muted",
    cssVar: "--text-muted",
    value: {
      light: "var(--gray-500)",
      dark: "var(--gray-500)"
    }
  },
  "border-default": {
    key: "border-default",
    label: "Border Default",
    cssVar: "--border-default",
    value: {
      light: "var(--gray-200)",
      dark: "var(--gray-200)"
    }
  },
  "border-subtle": {
    key: "border-subtle",
    label: "Border Subtle",
    cssVar: "--border-subtle",
    value: {
      light: "var(--gray-100)",
      dark: "var(--gray-100)"
    }
  },
  "semantic-success-bg": {
    key: "semantic-success-bg",
    label: "Semantic Success Bg",
    cssVar: "--semantic-success-bg",
    value: {
      light: "var(--green-50)",
      dark: "var(--green-50)"
    }
  },
  "semantic-success-fg": {
    key: "semantic-success-fg",
    label: "Semantic Success Fg",
    cssVar: "--semantic-success-fg",
    value: {
      light: "var(--green-700)",
      dark: "var(--green-700)"
    }
  },
  "semantic-success-border": {
    key: "semantic-success-border",
    label: "Semantic Success Border",
    cssVar: "--semantic-success-border",
    value: {
      light: "var(--green-300)",
      dark: "var(--green-300)"
    }
  },
  "semantic-warning-bg": {
    key: "semantic-warning-bg",
    label: "Semantic Warning Bg",
    cssVar: "--semantic-warning-bg",
    value: {
      light: "var(--yellow-50)",
      dark: "var(--yellow-50)"
    }
  },
  "semantic-warning-fg": {
    key: "semantic-warning-fg",
    label: "Semantic Warning Fg",
    cssVar: "--semantic-warning-fg",
    value: {
      light: "var(--yellow-700)",
      dark: "var(--yellow-700)"
    }
  },
  "semantic-warning-border": {
    key: "semantic-warning-border",
    label: "Semantic Warning Border",
    cssVar: "--semantic-warning-border",
    value: {
      light: "var(--yellow-300)",
      dark: "var(--yellow-300)"
    }
  },
  "semantic-error-bg": {
    key: "semantic-error-bg",
    label: "Semantic Error Bg",
    cssVar: "--semantic-error-bg",
    value: {
      light: "var(--red-50)",
      dark: "var(--red-50)"
    }
  },
  "semantic-error-fg": {
    key: "semantic-error-fg",
    label: "Semantic Error Fg",
    cssVar: "--semantic-error-fg",
    value: {
      light: "var(--red-700)",
      dark: "var(--red-700)"
    }
  },
  "semantic-error-border": {
    key: "semantic-error-border",
    label: "Semantic Error Border",
    cssVar: "--semantic-error-border",
    value: {
      light: "var(--red-300)",
      dark: "var(--red-300)"
    }
  },
  "semantic-info-bg": {
    key: "semantic-info-bg",
    label: "Semantic Info Bg",
    cssVar: "--semantic-info-bg",
    value: {
      light: "var(--blue-50)",
      dark: "var(--blue-50)"
    }
  },
  "semantic-info-fg": {
    key: "semantic-info-fg",
    label: "Semantic Info Fg",
    cssVar: "--semantic-info-fg",
    value: {
      light: "var(--blue-700)",
      dark: "var(--blue-700)"
    }
  },
  "semantic-info-border": {
    key: "semantic-info-border",
    label: "Semantic Info Border",
    cssVar: "--semantic-info-border",
    value: {
      light: "var(--blue-300)",
      dark: "var(--blue-300)"
    }
  },
  "accent-primary": {
    key: "accent-primary",
    label: "Accent Primary",
    cssVar: "--accent-primary",
    value: {
      light: "var(--blue-500)",
      dark: "var(--blue-500)"
    }
  },
  "accent-primary-hover": {
    key: "accent-primary-hover",
    label: "Accent Primary Hover",
    cssVar: "--accent-primary-hover",
    value: {
      light: "var(--blue-700)",
      dark: "var(--blue-700)"
    }
  },
  "accent-secondary": {
    key: "accent-secondary",
    label: "Accent Secondary",
    cssVar: "--accent-secondary",
    value: {
      light: "var(--purple-500)",
      dark: "var(--purple-500)"
    }
  },
  "accent-secondary-hover": {
    key: "accent-secondary-hover",
    label: "Accent Secondary Hover",
    cssVar: "--accent-secondary-hover",
    value: {
      light: "var(--purple-700)",
      dark: "var(--purple-700)"
    }
  },
  "accent-teal": {
    key: "accent-teal",
    label: "Accent Teal",
    cssVar: "--accent-teal",
    value: {
      light: "var(--teal-500)",
      dark: "var(--teal-500)"
    }
  },
  "accent-teal-hover": {
    key: "accent-teal-hover",
    label: "Accent Teal Hover",
    cssVar: "--accent-teal-hover",
    value: {
      light: "var(--teal-700)",
      dark: "var(--teal-700)"
    }
  },
  "accent-success": {
    key: "accent-success",
    label: "Accent Success",
    cssVar: "--accent-success",
    value: {
      light: "var(--green-500)",
      dark: "var(--green-500)"
    }
  },
  "accent-warning": {
    key: "accent-warning",
    label: "Accent Warning",
    cssVar: "--accent-warning",
    value: {
      light: "var(--yellow-500)",
      dark: "var(--yellow-500)"
    }
  },
  "accent-danger": {
    key: "accent-danger",
    label: "Accent Danger",
    cssVar: "--accent-danger",
    value: {
      light: "var(--red-500)",
      dark: "var(--red-500)"
    }
  },
  "accent-info": {
    key: "accent-info",
    label: "Accent Info",
    cssVar: "--accent-info",
    value: {
      light: "var(--cyan-500)",
      dark: "var(--cyan-500)"
    }
  },
  "on-accent-primary": {
    key: "on-accent-primary",
    label: "On Accent Primary",
    cssVar: "--on-accent-primary",
    value: {
      light: "#ffffff",
      dark: "#0b0f19"
    }
  },
  "on-accent-secondary": {
    key: "on-accent-secondary",
    label: "On Accent Secondary",
    cssVar: "--on-accent-secondary",
    value: {
      light: "#ffffff",
      dark: "#0b0f19"
    }
  },
  "on-accent-teal": {
    key: "on-accent-teal",
    label: "On Accent Teal",
    cssVar: "--on-accent-teal",
    value: {
      light: "#ffffff",
      dark: "#0b0f19"
    }
  },
  "on-accent-success": {
    key: "on-accent-success",
    label: "On Accent Success",
    cssVar: "--on-accent-success",
    value: {
      light: "#ffffff",
      dark: "#0b0f19"
    }
  },
  "on-accent-warning": {
    key: "on-accent-warning",
    label: "On Accent Warning",
    cssVar: "--on-accent-warning",
    value: {
      light: "#1f2933",
      dark: "#0b0f19"
    }
  },
  "on-accent-danger": {
    key: "on-accent-danger",
    label: "On Accent Danger",
    cssVar: "--on-accent-danger",
    value: {
      light: "#ffffff",
      dark: "#0b0f19"
    }
  },
  "on-accent-info": {
    key: "on-accent-info",
    label: "On Accent Info",
    cssVar: "--on-accent-info",
    value: {
      light: "#ffffff",
      dark: "#0b0f19"
    }
  }
}, rr = "#ffffff";
function Oi(e) {
  return e?.trim().toLowerCase() || "";
}
function mn(e) {
  return e?.trim().toLowerCase().replace(/^var\(--/, "").replace(/^--/, "").replace(/\)$/, "");
}
function Px(e, t) {
  const n = mn(e), r = t.find((o) => o.key === n);
  return r ? `var(${r.cssVar})` : e || rr;
}
function Ex(e, t) {
  const n = mn(e), r = t.find((o) => o.key === n);
  return r ? r.label : e || "Custom Hex Color";
}
function Mx({
  value: e,
  displayValue: t,
  setValue: n
}) {
  const [r, o] = Ie(!1);
  return r ? /* @__PURE__ */ p(
    xx,
    {
      className: "color-textfield",
      value: e,
      onChange: n,
      onBlur: () => o(!1)
    }
  ) : /* @__PURE__ */ p("div", { className: "custom-color-input", onClick: () => o(!0), children: t || e || "Custom Hex Color" });
}
function ek({ value: e, onColorSelect: t }) {
  const [n, r] = Ie(e || rr), [o, a] = Ie(!1), s = ke(!0), [i, c] = Ie(
    () => mn(e) || e === void 0 ? "theme" : "custom"
  );
  at(() => {
    r(e || rr), e !== void 0 && c(mn(e) ? "theme" : "custom");
  }, [e]), at(() => {
    o && (s.current = !0);
  }, [o]);
  const u = typeof document > "u" ? [] : (() => {
    const v = document.querySelector(
      ".ui-provider.ui-light, .ui-provider.ui-dark"
    ) ?? document.body, y = window.getComputedStyle(v);
    return Object.values(vp).map((w) => ({
      ...w,
      resolvedValue: y.getPropertyValue(w.cssVar).trim() || rr
    }));
  })(), d = Oi(n), f = mn(n), h = u.find(
    (v) => v.key === f || Oi(v.resolvedValue) === d
  ), m = Px(n, u), g = Ex(n, u);
  return /* @__PURE__ */ p("div", { className: "color-picker", children: /* @__PURE__ */ F(
    Ds,
    {
      open: o,
      onOpenChange: a,
      onClose: () => {
        s.current && t(n);
      },
      children: [
        /* @__PURE__ */ p(Ns, { children: /* @__PURE__ */ p("div", { className: z("color-picker-trigger"), children: /* @__PURE__ */ F("div", { className: "color-swatch", children: [
          /* @__PURE__ */ p(
            "div",
            {
              className: "color-tile",
              style: { backgroundColor: m }
            }
          ),
          /* @__PURE__ */ p("span", { children: g })
        ] }) }) }),
        /* @__PURE__ */ p(Os, { align: "start", alignOffset: 4, children: /* @__PURE__ */ F("div", { className: "color-picker-content", children: [
          /* @__PURE__ */ F("div", { className: "selected-color", children: [
            /* @__PURE__ */ p(
              "div",
              {
                className: "color-preview",
                style: { backgroundColor: m }
              }
            ),
            /* @__PURE__ */ p(
              Mx,
              {
                value: n,
                displayValue: g,
                setValue: r
              }
            )
          ] }),
          /* @__PURE__ */ p(
            Sx,
            {
              className: "color-picker-tabs",
              size: "S",
              value: i,
              onSelect: c,
              tabs: [
                { key: "Theme", value: "theme" },
                { key: "Custom", value: "custom" }
              ]
            }
          ),
          i === "theme" ? /* @__PURE__ */ p(
            Cx,
            {
              className: "theme-color-grid",
              size: "S",
              value: h?.key,
              onChange: (v) => {
                const y = u.find(
                  (w) => w.key === v
                );
                if (y) {
                  const w = y.key;
                  s.current = !1, c("theme"), r(w), t(w), a(!1);
                }
              },
              items: u.map((v) => ({
                value: v.key,
                label: /* @__PURE__ */ F("span", { className: "theme-color-option-label", children: [
                  /* @__PURE__ */ p("span", { className: "theme-color-option-name", children: v.label }),
                  /* @__PURE__ */ p("span", { className: "theme-color-option-swatch-wrap", children: /* @__PURE__ */ p(
                    "span",
                    {
                      className: "theme-color-option-swatch",
                      style: {
                        backgroundColor: `var(${v.cssVar})`
                      }
                    }
                  ) })
                ] })
              }))
            }
          ) : /* @__PURE__ */ p(
            wx,
            {
              className: "custom-color-picker",
              color: m,
              onChange: (v) => {
                c("custom"), r(v);
              }
            }
          )
        ] }) })
      ]
    }
  ) });
}
const tk = M.forwardRef(
  ({ children: e, className: t = "", ...n }, r) => /* @__PURE__ */ p(
    "div",
    {
      className: z("ui-container", {
        [t]: t
      }),
      ref: r,
      ...n,
      children: e
    }
  )
);
function kx(e, t, n = "long") {
  return new Intl.DateTimeFormat("en-US", {
    // Enforces engine to render the time. Without the option JavaScriptCore omits it.
    hour: "numeric",
    timeZone: e,
    timeZoneName: n
  }).format(t).split(/\s/g).slice(2).join(" ");
}
const Rx = {}, fn = {};
function nt(e, t) {
  try {
    const r = (Rx[e] ||= new Intl.DateTimeFormat("en-US", {
      timeZone: e,
      timeZoneName: "longOffset"
    }).format)(t).split("GMT")[1];
    return r in fn ? fn[r] : Ai(r, r.split(":"));
  } catch {
    if (e in fn) return fn[e];
    const n = e?.match(_x);
    return n ? Ai(e, n.slice(1)) : NaN;
  }
}
const _x = /([+-]\d\d):?(\d\d)?/;
function Ai(e, t) {
  const n = +(t[0] || 0), r = +(t[1] || 0), o = +(t[2] || 0) / 60;
  return fn[e] = n * 60 + r > 0 ? n * 60 + r + o : n * 60 - r - o;
}
class qe extends Date {
  //#region static
  constructor(...t) {
    super(), t.length > 1 && typeof t[t.length - 1] == "string" && (this.timeZone = t.pop()), this.internal = /* @__PURE__ */ new Date(), isNaN(nt(this.timeZone, this)) ? this.setTime(NaN) : t.length ? typeof t[0] == "number" && (t.length === 1 || t.length === 2 && typeof t[1] != "number") ? this.setTime(t[0]) : typeof t[0] == "string" ? this.setTime(+new Date(t[0])) : t[0] instanceof Date ? this.setTime(+t[0]) : (this.setTime(+new Date(...t)), gp(this, t)) : this.setTime(Date.now());
  }
  static tz(t, ...n) {
    return n.length ? new qe(...n, t) : new qe(Date.now(), t);
  }
  //#endregion
  //#region time zone
  withTimeZone(t) {
    return new qe(+this, t);
  }
  getTimezoneOffset() {
    const t = -nt(this.timeZone, this);
    return t > 0 ? Math.floor(t) : Math.ceil(t);
  }
  //#endregion
  //#region time
  setTime(t) {
    return Date.prototype.setTime.apply(this, arguments), _r(this), +this;
  }
  //#endregion
  //#region date-fns integration
  [/* @__PURE__ */ Symbol.for("constructDateFrom")](t) {
    return new qe(+new Date(t), this.timeZone);
  }
  //#endregion
}
const Ii = /^(get|set)(?!UTC)/;
Object.getOwnPropertyNames(Date.prototype).forEach((e) => {
  if (!Ii.test(e)) return;
  const t = e.replace(Ii, "$1UTC");
  qe.prototype[t] && (e.startsWith("get") ? qe.prototype[e] = function() {
    return this.internal[t]();
  } : (qe.prototype[e] = function() {
    return Date.prototype[t].apply(this.internal, arguments), Tx(this), +this;
  }, qe.prototype[t] = function() {
    return Date.prototype[t].apply(this, arguments), _r(this), +this;
  }));
});
function _r(e) {
  e.internal.setTime(+e), e.internal.setUTCSeconds(e.internal.getUTCSeconds() - // Round after converting minutes to seconds to avoid fractional offset
  // precision errors from historical offsets.
  Math.round(-nt(e.timeZone, e) * 60));
}
function Tx(e) {
  Date.prototype.setFullYear.call(e, e.internal.getUTCFullYear(), e.internal.getUTCMonth(), e.internal.getUTCDate()), Date.prototype.setHours.call(e, e.internal.getUTCHours(), e.internal.getUTCMinutes(), e.internal.getUTCSeconds(), e.internal.getUTCMilliseconds()), gp(e);
}
function gp(e, t) {
  const n = Array.isArray(t) ? Dx(t) : +e.internal, r = nt(e.timeZone, e), o = r > 0 ? Math.floor(r) : Math.ceil(r), a = /* @__PURE__ */ new Date(+e);
  a.setUTCHours(a.getUTCHours() - 1);
  const s = -(/* @__PURE__ */ new Date(+e)).getTimezoneOffset(), i = -(/* @__PURE__ */ new Date(+a)).getTimezoneOffset(), c = s - i;
  let u = s;
  if (c && s !== o) {
    const D = Date.prototype.getHours.apply(e), O = Array.isArray(t) ? t[3] || 0 : e.internal.getUTCHours();
    if (D !== O) {
      const R = /* @__PURE__ */ new Date(+e), I = s - o;
      I && R.setUTCMinutes(R.getUTCMinutes() + I);
      const L = nt(e.timeZone, R);
      (L > 0 ? Math.floor(L) : Math.ceil(L)) === o && (u = i);
    }
  }
  const d = u - o;
  d && Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + d);
  const f = /* @__PURE__ */ new Date(+e);
  f.setUTCSeconds(0);
  const h = s > 0 ? f.getSeconds() : (f.getSeconds() - 60) % 60, m = Math.round(-(nt(e.timeZone, e) * 60)) % 60;
  (m || h) && Date.prototype.setUTCSeconds.call(e, Date.prototype.getUTCSeconds.call(e) + m + h);
  const g = nt(e.timeZone, e), v = g > 0 ? Math.floor(g) : Math.ceil(g), w = -(/* @__PURE__ */ new Date(+e)).getTimezoneOffset() - v, b = v !== o, C = w - d, S = v - o, x = n - v * 60 * 1e3, P = S > 0 && Fi(e) - n === S * 60 * 1e3 && Fi(e, x) !== n;
  if (b && C && !P) {
    Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + C);
    const D = nt(e.timeZone, e), O = D > 0 ? Math.floor(D) : Math.ceil(D), R = v - O;
    R && C < 0 && Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + R);
  }
  _r(e);
  const T = (t ? n : n + m * 1e3) - +e.internal;
  T && Math.abs(T) < 1800 * 1e3 && (Date.prototype.setTime.call(e, +e + T), _r(e));
}
function Dx(e) {
  return Date.UTC(e[0], e.length > 1 ? e[1] : 0, e.length > 2 ? e[2] : 1, ...e.slice(3));
}
function Fi(e, t) {
  const n = new Date(t ?? +e);
  return n.setUTCSeconds(n.getUTCSeconds() - Math.round(-nt(e.timeZone, n) * 60)), +n;
}
class Se extends qe {
  //#region static
  static tz(t, ...n) {
    return n.length ? new Se(...n, t) : new Se(Date.now(), t);
  }
  //#endregion
  //#region representation
  toISOString() {
    const [t, n, r] = this.tzComponents(), o = `${t}${n}:${r}`;
    return this.internal.toISOString().slice(0, -1) + o;
  }
  toString() {
    return `${this.toDateString()} ${this.toTimeString()}`;
  }
  toDateString() {
    const [t, n, r, o] = this.internal.toUTCString().split(" ");
    return `${t?.slice(0, -1)} ${r} ${n} ${o}`;
  }
  toTimeString() {
    const t = this.internal.toUTCString().split(" ")[4], [n, r, o] = this.tzComponents();
    return `${t} GMT${n}${r}${o} (${kx(this.timeZone, this)})`;
  }
  toLocaleString(t, n) {
    return Date.prototype.toLocaleString.call(this, t, {
      ...n,
      timeZone: n?.timeZone || this.timeZone
    });
  }
  toLocaleDateString(t, n) {
    return Date.prototype.toLocaleDateString.call(this, t, {
      ...n,
      timeZone: n?.timeZone || this.timeZone
    });
  }
  toLocaleTimeString(t, n) {
    return Date.prototype.toLocaleTimeString.call(this, t, {
      ...n,
      timeZone: n?.timeZone || this.timeZone
    });
  }
  //#endregion
  //#region private
  tzComponents() {
    const t = this.getTimezoneOffset(), n = t > 0 ? "-" : "+", r = String(Math.floor(Math.abs(t) / 60)).padStart(2, "0"), o = String(Math.abs(t) % 60).padStart(2, "0");
    return [n, r, o];
  }
  //#endregion
  withTimeZone(t) {
    return new Se(+this, t);
  }
  //#region date-fns integration
  [/* @__PURE__ */ Symbol.for("constructDateFrom")](t) {
    return new Se(+new Date(t), this.timeZone);
  }
  //#endregion
}
const yp = 6048e5, Nx = 864e5, Li = /* @__PURE__ */ Symbol.for("constructDateFrom");
function he(e, t) {
  return typeof e == "function" ? e(t) : e && typeof e == "object" && Li in e ? e[Li](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
function ne(e, t) {
  return he(t || e, e);
}
function bp(e, t, n) {
  const r = ne(e, n?.in);
  return isNaN(t) ? he(e, NaN) : (t && r.setDate(r.getDate() + t), r);
}
function wp(e, t, n) {
  const r = ne(e, n?.in);
  if (isNaN(t)) return he(e, NaN);
  if (!t)
    return r;
  const o = r.getDate(), a = he(e, r.getTime());
  a.setMonth(r.getMonth() + t + 1, 0);
  const s = a.getDate();
  return o >= s ? a : (r.setFullYear(
    a.getFullYear(),
    a.getMonth(),
    o
  ), r);
}
let Ox = {};
function Wn() {
  return Ox;
}
function Zt(e, t) {
  const n = Wn(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, o = ne(e, t?.in), a = o.getDay(), s = (a < r ? 7 : 0) + a - r;
  return o.setDate(o.getDate() - s), o.setHours(0, 0, 0, 0), o;
}
function Sn(e, t) {
  return Zt(e, { ...t, weekStartsOn: 1 });
}
function Cp(e, t) {
  const n = ne(e, t?.in), r = n.getFullYear(), o = he(n, 0);
  o.setFullYear(r + 1, 0, 4), o.setHours(0, 0, 0, 0);
  const a = Sn(o), s = he(n, 0);
  s.setFullYear(r, 0, 4), s.setHours(0, 0, 0, 0);
  const i = Sn(s);
  return n.getTime() >= a.getTime() ? r + 1 : n.getTime() >= i.getTime() ? r : r - 1;
}
function $i(e) {
  const t = ne(e), n = new Date(
    Date.UTC(
      t.getFullYear(),
      t.getMonth(),
      t.getDate(),
      t.getHours(),
      t.getMinutes(),
      t.getSeconds(),
      t.getMilliseconds()
    )
  );
  return n.setUTCFullYear(t.getFullYear()), +e - +n;
}
function on(e, ...t) {
  const n = he.bind(
    null,
    t.find((r) => typeof r == "object")
  );
  return t.map(n);
}
function xn(e, t) {
  const n = ne(e, t?.in);
  return n.setHours(0, 0, 0, 0), n;
}
function As(e, t, n) {
  const [r, o] = on(
    n?.in,
    e,
    t
  ), a = xn(r), s = xn(o), i = +a - $i(a), c = +s - $i(s);
  return Math.round((i - c) / Nx);
}
function Ax(e, t) {
  const n = Cp(e, t), r = he(e, 0);
  return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), Sn(r);
}
function Ix(e, t, n) {
  return bp(e, t * 7, n);
}
function Fx(e, t, n) {
  return wp(e, t * 12, n);
}
function Lx(e, t) {
  let n, r = t?.in;
  return e.forEach((o) => {
    !r && typeof o == "object" && (r = he.bind(null, o));
    const a = ne(o, r);
    (!n || n < a || isNaN(+a)) && (n = a);
  }), he(r, n || NaN);
}
function $x(e, t) {
  let n, r = t?.in;
  return e.forEach((o) => {
    !r && typeof o == "object" && (r = he.bind(null, o));
    const a = ne(o, r);
    (!n || n > a || isNaN(+a)) && (n = a);
  }), he(r, n || NaN);
}
function Wx(e, t, n) {
  const [r, o] = on(
    n?.in,
    e,
    t
  );
  return +xn(r) == +xn(o);
}
function Sp(e) {
  return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]";
}
function Vx(e) {
  return !(!Sp(e) && typeof e != "number" || isNaN(+ne(e)));
}
function xp(e, t, n) {
  const [r, o] = on(
    n?.in,
    e,
    t
  ), a = r.getFullYear() - o.getFullYear(), s = r.getMonth() - o.getMonth();
  return a * 12 + s;
}
function Bx(e, t) {
  const n = ne(e, t?.in), r = n.getMonth();
  return n.setFullYear(n.getFullYear(), r + 1, 0), n.setHours(23, 59, 59, 999), n;
}
function Pp(e, t) {
  const [n, r] = on(e, t.start, t.end);
  return { start: n, end: r };
}
function Hx(e, t) {
  const { start: n, end: r } = Pp(t?.in, e);
  let o = +n > +r;
  const a = o ? +n : +r, s = o ? r : n;
  s.setHours(0, 0, 0, 0), s.setDate(1);
  let i = 1;
  const c = [];
  for (; +s <= a; )
    c.push(he(n, s)), s.setMonth(s.getMonth() + i);
  return o ? c.reverse() : c;
}
function Yx(e, t) {
  const n = ne(e, t?.in);
  return n.setDate(1), n.setHours(0, 0, 0, 0), n;
}
function Gx(e, t) {
  const n = ne(e, t?.in), r = n.getFullYear();
  return n.setFullYear(r + 1, 0, 0), n.setHours(23, 59, 59, 999), n;
}
function Ep(e, t) {
  const n = ne(e, t?.in);
  return n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
function Ux(e, t) {
  const { start: n, end: r } = Pp(t?.in, e);
  let o = +n > +r;
  const a = o ? +n : +r, s = o ? r : n;
  s.setHours(0, 0, 0, 0), s.setMonth(0, 1);
  let i = 1;
  const c = [];
  for (; +s <= a; )
    c.push(he(n, s)), s.setFullYear(s.getFullYear() + i);
  return o ? c.reverse() : c;
}
function Mp(e, t) {
  const n = Wn(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, o = ne(e, t?.in), a = o.getDay(), s = (a < r ? -7 : 0) + 6 - (a - r);
  return o.setDate(o.getDate() + s), o.setHours(23, 59, 59, 999), o;
}
function zx(e, t) {
  return Mp(e, { ...t, weekStartsOn: 1 });
}
const Kx = {
  lessThanXSeconds: {
    one: "less than a second",
    other: "less than {{count}} seconds"
  },
  xSeconds: {
    one: "1 second",
    other: "{{count}} seconds"
  },
  halfAMinute: "half a minute",
  lessThanXMinutes: {
    one: "less than a minute",
    other: "less than {{count}} minutes"
  },
  xMinutes: {
    one: "1 minute",
    other: "{{count}} minutes"
  },
  aboutXHours: {
    one: "about 1 hour",
    other: "about {{count}} hours"
  },
  xHours: {
    one: "1 hour",
    other: "{{count}} hours"
  },
  xDays: {
    one: "1 day",
    other: "{{count}} days"
  },
  aboutXWeeks: {
    one: "about 1 week",
    other: "about {{count}} weeks"
  },
  xWeeks: {
    one: "1 week",
    other: "{{count}} weeks"
  },
  aboutXMonths: {
    one: "about 1 month",
    other: "about {{count}} months"
  },
  xMonths: {
    one: "1 month",
    other: "{{count}} months"
  },
  aboutXYears: {
    one: "about 1 year",
    other: "about {{count}} years"
  },
  xYears: {
    one: "1 year",
    other: "{{count}} years"
  },
  overXYears: {
    one: "over 1 year",
    other: "over {{count}} years"
  },
  almostXYears: {
    one: "almost 1 year",
    other: "almost {{count}} years"
  }
}, jx = (e, t, n) => {
  let r;
  const o = Kx[e];
  return typeof o == "string" ? r = o : t === 1 ? r = o.one : r = o.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
function $o(e) {
  return (t = {}) => {
    const n = t.width ? String(t.width) : e.defaultWidth;
    return e.formats[n] || e.formats[e.defaultWidth];
  };
}
const qx = {
  full: "EEEE, MMMM do, y",
  long: "MMMM do, y",
  medium: "MMM d, y",
  short: "MM/dd/yyyy"
}, Xx = {
  full: "h:mm:ss a zzzz",
  long: "h:mm:ss a z",
  medium: "h:mm:ss a",
  short: "h:mm a"
}, Zx = {
  full: "{{date}} 'at' {{time}}",
  long: "{{date}} 'at' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, Qx = {
  date: $o({
    formats: qx,
    defaultWidth: "full"
  }),
  time: $o({
    formats: Xx,
    defaultWidth: "full"
  }),
  dateTime: $o({
    formats: Zx,
    defaultWidth: "full"
  })
}, Jx = {
  lastWeek: "'last' eeee 'at' p",
  yesterday: "'yesterday at' p",
  today: "'today at' p",
  tomorrow: "'tomorrow at' p",
  nextWeek: "eeee 'at' p",
  other: "P"
}, eP = (e, t, n, r) => Jx[e];
function cn(e) {
  return (t, n) => {
    const r = n?.context ? String(n.context) : "standalone";
    let o;
    if (r === "formatting" && e.formattingValues) {
      const s = e.defaultFormattingWidth || e.defaultWidth, i = n?.width ? String(n.width) : s;
      o = e.formattingValues[i] || e.formattingValues[s];
    } else {
      const s = e.defaultWidth, i = n?.width ? String(n.width) : e.defaultWidth;
      o = e.values[i] || e.values[s];
    }
    const a = e.argumentCallback ? e.argumentCallback(t) : t;
    return o[a];
  };
}
const tP = {
  narrow: ["B", "A"],
  abbreviated: ["BC", "AD"],
  wide: ["Before Christ", "Anno Domini"]
}, nP = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["Q1", "Q2", "Q3", "Q4"],
  wide: ["1st quarter", "2nd quarter", "3rd quarter", "4th quarter"]
}, rP = {
  narrow: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
  abbreviated: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ],
  wide: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ]
}, oP = {
  narrow: ["S", "M", "T", "W", "T", "F", "S"],
  short: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
  abbreviated: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  wide: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ]
}, aP = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mi",
    noon: "n",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "midnight",
    noon: "noon",
    morning: "morning",
    afternoon: "afternoon",
    evening: "evening",
    night: "night"
  }
}, sP = {
  narrow: {
    am: "a",
    pm: "p",
    midnight: "mi",
    noon: "n",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  },
  abbreviated: {
    am: "AM",
    pm: "PM",
    midnight: "midnight",
    noon: "noon",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  },
  wide: {
    am: "a.m.",
    pm: "p.m.",
    midnight: "midnight",
    noon: "noon",
    morning: "in the morning",
    afternoon: "in the afternoon",
    evening: "in the evening",
    night: "at night"
  }
}, iP = (e, t) => {
  const n = Number(e), r = n % 100;
  if (r > 20 || r < 10)
    switch (r % 10) {
      case 1:
        return n + "st";
      case 2:
        return n + "nd";
      case 3:
        return n + "rd";
    }
  return n + "th";
}, cP = {
  ordinalNumber: iP,
  era: cn({
    values: tP,
    defaultWidth: "wide"
  }),
  quarter: cn({
    values: nP,
    defaultWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: cn({
    values: rP,
    defaultWidth: "wide"
  }),
  day: cn({
    values: oP,
    defaultWidth: "wide"
  }),
  dayPeriod: cn({
    values: aP,
    defaultWidth: "wide",
    formattingValues: sP,
    defaultFormattingWidth: "wide"
  })
};
function ln(e) {
  return (t, n = {}) => {
    const r = n.width, o = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], a = t.match(o);
    if (!a)
      return null;
    const s = a[0], i = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], c = Array.isArray(i) ? uP(i, (f) => f.test(s)) : (
      // [TODO] -- I challenge you to fix the type
      lP(i, (f) => f.test(s))
    );
    let u;
    u = e.valueCallback ? e.valueCallback(c) : c, u = n.valueCallback ? (
      // [TODO] -- I challenge you to fix the type
      n.valueCallback(u)
    ) : u;
    const d = t.slice(s.length);
    return { value: u, rest: d };
  };
}
function lP(e, t) {
  for (const n in e)
    if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n]))
      return n;
}
function uP(e, t) {
  for (let n = 0; n < e.length; n++)
    if (t(e[n]))
      return n;
}
function dP(e) {
  return (t, n = {}) => {
    const r = t.match(e.matchPattern);
    if (!r) return null;
    const o = r[0], a = t.match(e.parsePattern);
    if (!a) return null;
    let s = e.valueCallback ? e.valueCallback(a[0]) : a[0];
    s = n.valueCallback ? n.valueCallback(s) : s;
    const i = t.slice(o.length);
    return { value: s, rest: i };
  };
}
const fP = /^(\d+)(th|st|nd|rd)?/i, pP = /\d+/i, hP = {
  narrow: /^(b|a)/i,
  abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
  wide: /^(before christ|before common era|anno domini|common era)/i
}, mP = {
  any: [/^b/i, /^(a|c)/i]
}, vP = {
  narrow: /^[1234]/i,
  abbreviated: /^q[1234]/i,
  wide: /^[1234](th|st|nd|rd)? quarter/i
}, gP = {
  any: [/1/i, /2/i, /3/i, /4/i]
}, yP = {
  narrow: /^[jfmasond]/i,
  abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
  wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
}, bP = {
  narrow: [
    /^j/i,
    /^f/i,
    /^m/i,
    /^a/i,
    /^m/i,
    /^j/i,
    /^j/i,
    /^a/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ],
  any: [
    /^ja/i,
    /^f/i,
    /^mar/i,
    /^ap/i,
    /^may/i,
    /^jun/i,
    /^jul/i,
    /^au/i,
    /^s/i,
    /^o/i,
    /^n/i,
    /^d/i
  ]
}, wP = {
  narrow: /^[smtwf]/i,
  short: /^(su|mo|tu|we|th|fr|sa)/i,
  abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
  wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
}, CP = {
  narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
  any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i]
}, SP = {
  narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
  any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
}, xP = {
  any: {
    am: /^a/i,
    pm: /^p/i,
    midnight: /^mi/i,
    noon: /^no/i,
    morning: /morning/i,
    afternoon: /afternoon/i,
    evening: /evening/i,
    night: /night/i
  }
}, PP = {
  ordinalNumber: dP({
    matchPattern: fP,
    parsePattern: pP,
    valueCallback: (e) => parseInt(e, 10)
  }),
  era: ln({
    matchPatterns: hP,
    defaultMatchWidth: "wide",
    parsePatterns: mP,
    defaultParseWidth: "any"
  }),
  quarter: ln({
    matchPatterns: vP,
    defaultMatchWidth: "wide",
    parsePatterns: gP,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: ln({
    matchPatterns: yP,
    defaultMatchWidth: "wide",
    parsePatterns: bP,
    defaultParseWidth: "any"
  }),
  day: ln({
    matchPatterns: wP,
    defaultMatchWidth: "wide",
    parsePatterns: CP,
    defaultParseWidth: "any"
  }),
  dayPeriod: ln({
    matchPatterns: SP,
    defaultMatchWidth: "any",
    parsePatterns: xP,
    defaultParseWidth: "any"
  })
}, Bt = {
  code: "en-US",
  formatDistance: jx,
  formatLong: Qx,
  formatRelative: eP,
  localize: cP,
  match: PP,
  options: {
    weekStartsOn: 0,
    firstWeekContainsDate: 1
  }
};
function EP(e, t) {
  const n = ne(e, t?.in);
  return As(n, Ep(n)) + 1;
}
function Is(e, t) {
  const n = ne(e, t?.in), r = +Sn(n) - +Ax(n);
  return Math.round(r / yp) + 1;
}
function kp(e, t) {
  const n = ne(e, t?.in), r = n.getFullYear(), o = Wn(), a = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? o.firstWeekContainsDate ?? o.locale?.options?.firstWeekContainsDate ?? 1, s = he(t?.in || e, 0);
  s.setFullYear(r + 1, 0, a), s.setHours(0, 0, 0, 0);
  const i = Zt(s, t), c = he(t?.in || e, 0);
  c.setFullYear(r, 0, a), c.setHours(0, 0, 0, 0);
  const u = Zt(c, t);
  return +n >= +i ? r + 1 : +n >= +u ? r : r - 1;
}
function MP(e, t) {
  const n = Wn(), r = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? n.firstWeekContainsDate ?? n.locale?.options?.firstWeekContainsDate ?? 1, o = kp(e, t), a = he(t?.in || e, 0);
  return a.setFullYear(o, 0, r), a.setHours(0, 0, 0, 0), Zt(a, t);
}
function Fs(e, t) {
  const n = ne(e, t?.in), r = +Zt(n, t) - +MP(n, t);
  return Math.round(r / yp) + 1;
}
function ee(e, t) {
  const n = e < 0 ? "-" : "", r = Math.abs(e).toString().padStart(t, "0");
  return n + r;
}
const dt = {
  // Year
  y(e, t) {
    const n = e.getFullYear(), r = n > 0 ? n : 1 - n;
    return ee(t === "yy" ? r % 100 : r, t.length);
  },
  // Month
  M(e, t) {
    const n = e.getMonth();
    return t === "M" ? String(n + 1) : ee(n + 1, 2);
  },
  // Day of the month
  d(e, t) {
    return ee(e.getDate(), t.length);
  },
  // AM or PM
  a(e, t) {
    const n = e.getHours() / 12 >= 1 ? "pm" : "am";
    switch (t) {
      case "a":
      case "aa":
        return n.toUpperCase();
      case "aaa":
        return n;
      case "aaaaa":
        return n[0];
      default:
        return n === "am" ? "a.m." : "p.m.";
    }
  },
  // Hour [1-12]
  h(e, t) {
    return ee(e.getHours() % 12 || 12, t.length);
  },
  // Hour [0-23]
  H(e, t) {
    return ee(e.getHours(), t.length);
  },
  // Minute
  m(e, t) {
    return ee(e.getMinutes(), t.length);
  },
  // Second
  s(e, t) {
    return ee(e.getSeconds(), t.length);
  },
  // Fraction of second
  S(e, t) {
    const n = t.length, r = e.getMilliseconds(), o = Math.trunc(
      r * Math.pow(10, n - 3)
    );
    return ee(o, t.length);
  }
}, Wt = {
  midnight: "midnight",
  noon: "noon",
  morning: "morning",
  afternoon: "afternoon",
  evening: "evening",
  night: "night"
}, Wi = {
  // Era
  G: function(e, t, n) {
    const r = e.getFullYear() > 0 ? 1 : 0;
    switch (t) {
      // AD, BC
      case "G":
      case "GG":
      case "GGG":
        return n.era(r, { width: "abbreviated" });
      // A, B
      case "GGGGG":
        return n.era(r, { width: "narrow" });
      default:
        return n.era(r, { width: "wide" });
    }
  },
  // Year
  y: function(e, t, n) {
    if (t === "yo") {
      const r = e.getFullYear(), o = r > 0 ? r : 1 - r;
      return n.ordinalNumber(o, { unit: "year" });
    }
    return dt.y(e, t);
  },
  // Local week-numbering year
  Y: function(e, t, n, r) {
    const o = kp(e, r), a = o > 0 ? o : 1 - o;
    if (t === "YY") {
      const s = a % 100;
      return ee(s, 2);
    }
    return t === "Yo" ? n.ordinalNumber(a, { unit: "year" }) : ee(a, t.length);
  },
  // ISO week-numbering year
  R: function(e, t) {
    const n = Cp(e);
    return ee(n, t.length);
  },
  // Extended year. This is a single number designating the year of this calendar system.
  // The main difference between `y` and `u` localizers are B.C. years:
  // | Year | `y` | `u` |
  // |------|-----|-----|
  // | AC 1 |   1 |   1 |
  // | BC 1 |   1 |   0 |
  // | BC 2 |   2 |  -1 |
  // Also `yy` always returns the last two digits of a year,
  // while `uu` pads single digit years to 2 characters and returns other years unchanged.
  u: function(e, t) {
    const n = e.getFullYear();
    return ee(n, t.length);
  },
  // Quarter
  Q: function(e, t, n) {
    const r = Math.ceil((e.getMonth() + 1) / 3);
    switch (t) {
      // 1, 2, 3, 4
      case "Q":
        return String(r);
      // 01, 02, 03, 04
      case "QQ":
        return ee(r, 2);
      // 1st, 2nd, 3rd, 4th
      case "Qo":
        return n.ordinalNumber(r, { unit: "quarter" });
      // Q1, Q2, Q3, Q4
      case "QQQ":
        return n.quarter(r, {
          width: "abbreviated",
          context: "formatting"
        });
      // 1, 2, 3, 4 (narrow quarter; could be not numerical)
      case "QQQQQ":
        return n.quarter(r, {
          width: "narrow",
          context: "formatting"
        });
      default:
        return n.quarter(r, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Stand-alone quarter
  q: function(e, t, n) {
    const r = Math.ceil((e.getMonth() + 1) / 3);
    switch (t) {
      // 1, 2, 3, 4
      case "q":
        return String(r);
      // 01, 02, 03, 04
      case "qq":
        return ee(r, 2);
      // 1st, 2nd, 3rd, 4th
      case "qo":
        return n.ordinalNumber(r, { unit: "quarter" });
      // Q1, Q2, Q3, Q4
      case "qqq":
        return n.quarter(r, {
          width: "abbreviated",
          context: "standalone"
        });
      // 1, 2, 3, 4 (narrow quarter; could be not numerical)
      case "qqqqq":
        return n.quarter(r, {
          width: "narrow",
          context: "standalone"
        });
      default:
        return n.quarter(r, {
          width: "wide",
          context: "standalone"
        });
    }
  },
  // Month
  M: function(e, t, n) {
    const r = e.getMonth();
    switch (t) {
      case "M":
      case "MM":
        return dt.M(e, t);
      // 1st, 2nd, ..., 12th
      case "Mo":
        return n.ordinalNumber(r + 1, { unit: "month" });
      // Jan, Feb, ..., Dec
      case "MMM":
        return n.month(r, {
          width: "abbreviated",
          context: "formatting"
        });
      // J, F, ..., D
      case "MMMMM":
        return n.month(r, {
          width: "narrow",
          context: "formatting"
        });
      default:
        return n.month(r, { width: "wide", context: "formatting" });
    }
  },
  // Stand-alone month
  L: function(e, t, n) {
    const r = e.getMonth();
    switch (t) {
      // 1, 2, ..., 12
      case "L":
        return String(r + 1);
      // 01, 02, ..., 12
      case "LL":
        return ee(r + 1, 2);
      // 1st, 2nd, ..., 12th
      case "Lo":
        return n.ordinalNumber(r + 1, { unit: "month" });
      // Jan, Feb, ..., Dec
      case "LLL":
        return n.month(r, {
          width: "abbreviated",
          context: "standalone"
        });
      // J, F, ..., D
      case "LLLLL":
        return n.month(r, {
          width: "narrow",
          context: "standalone"
        });
      default:
        return n.month(r, { width: "wide", context: "standalone" });
    }
  },
  // Local week of year
  w: function(e, t, n, r) {
    const o = Fs(e, r);
    return t === "wo" ? n.ordinalNumber(o, { unit: "week" }) : ee(o, t.length);
  },
  // ISO week of year
  I: function(e, t, n) {
    const r = Is(e);
    return t === "Io" ? n.ordinalNumber(r, { unit: "week" }) : ee(r, t.length);
  },
  // Day of the month
  d: function(e, t, n) {
    return t === "do" ? n.ordinalNumber(e.getDate(), { unit: "date" }) : dt.d(e, t);
  },
  // Day of year
  D: function(e, t, n) {
    const r = EP(e);
    return t === "Do" ? n.ordinalNumber(r, { unit: "dayOfYear" }) : ee(r, t.length);
  },
  // Day of week
  E: function(e, t, n) {
    const r = e.getDay();
    switch (t) {
      // Tue
      case "E":
      case "EE":
      case "EEE":
        return n.day(r, {
          width: "abbreviated",
          context: "formatting"
        });
      // T
      case "EEEEE":
        return n.day(r, {
          width: "narrow",
          context: "formatting"
        });
      // Tu
      case "EEEEEE":
        return n.day(r, {
          width: "short",
          context: "formatting"
        });
      default:
        return n.day(r, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Local day of week
  e: function(e, t, n, r) {
    const o = e.getDay(), a = (o - r.weekStartsOn + 8) % 7 || 7;
    switch (t) {
      // Numerical value (Nth day of week with current locale or weekStartsOn)
      case "e":
        return String(a);
      // Padded numerical value
      case "ee":
        return ee(a, 2);
      // 1st, 2nd, ..., 7th
      case "eo":
        return n.ordinalNumber(a, { unit: "day" });
      case "eee":
        return n.day(o, {
          width: "abbreviated",
          context: "formatting"
        });
      // T
      case "eeeee":
        return n.day(o, {
          width: "narrow",
          context: "formatting"
        });
      // Tu
      case "eeeeee":
        return n.day(o, {
          width: "short",
          context: "formatting"
        });
      default:
        return n.day(o, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Stand-alone local day of week
  c: function(e, t, n, r) {
    const o = e.getDay(), a = (o - r.weekStartsOn + 8) % 7 || 7;
    switch (t) {
      // Numerical value (same as in `e`)
      case "c":
        return String(a);
      // Padded numerical value
      case "cc":
        return ee(a, t.length);
      // 1st, 2nd, ..., 7th
      case "co":
        return n.ordinalNumber(a, { unit: "day" });
      case "ccc":
        return n.day(o, {
          width: "abbreviated",
          context: "standalone"
        });
      // T
      case "ccccc":
        return n.day(o, {
          width: "narrow",
          context: "standalone"
        });
      // Tu
      case "cccccc":
        return n.day(o, {
          width: "short",
          context: "standalone"
        });
      default:
        return n.day(o, {
          width: "wide",
          context: "standalone"
        });
    }
  },
  // ISO day of week
  i: function(e, t, n) {
    const r = e.getDay(), o = r === 0 ? 7 : r;
    switch (t) {
      // 2
      case "i":
        return String(o);
      // 02
      case "ii":
        return ee(o, t.length);
      // 2nd
      case "io":
        return n.ordinalNumber(o, { unit: "day" });
      // Tue
      case "iii":
        return n.day(r, {
          width: "abbreviated",
          context: "formatting"
        });
      // T
      case "iiiii":
        return n.day(r, {
          width: "narrow",
          context: "formatting"
        });
      // Tu
      case "iiiiii":
        return n.day(r, {
          width: "short",
          context: "formatting"
        });
      default:
        return n.day(r, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // AM or PM
  a: function(e, t, n) {
    const o = e.getHours() / 12 >= 1 ? "pm" : "am";
    switch (t) {
      case "a":
      case "aa":
        return n.dayPeriod(o, {
          width: "abbreviated",
          context: "formatting"
        });
      case "aaa":
        return n.dayPeriod(o, {
          width: "abbreviated",
          context: "formatting"
        }).toLowerCase();
      case "aaaaa":
        return n.dayPeriod(o, {
          width: "narrow",
          context: "formatting"
        });
      default:
        return n.dayPeriod(o, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // AM, PM, midnight, noon
  b: function(e, t, n) {
    const r = e.getHours();
    let o;
    switch (r === 12 ? o = Wt.noon : r === 0 ? o = Wt.midnight : o = r / 12 >= 1 ? "pm" : "am", t) {
      case "b":
      case "bb":
        return n.dayPeriod(o, {
          width: "abbreviated",
          context: "formatting"
        });
      case "bbb":
        return n.dayPeriod(o, {
          width: "abbreviated",
          context: "formatting"
        }).toLowerCase();
      case "bbbbb":
        return n.dayPeriod(o, {
          width: "narrow",
          context: "formatting"
        });
      default:
        return n.dayPeriod(o, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // in the morning, in the afternoon, in the evening, at night
  B: function(e, t, n) {
    const r = e.getHours();
    let o;
    switch (r >= 17 ? o = Wt.evening : r >= 12 ? o = Wt.afternoon : r >= 4 ? o = Wt.morning : o = Wt.night, t) {
      case "B":
      case "BB":
      case "BBB":
        return n.dayPeriod(o, {
          width: "abbreviated",
          context: "formatting"
        });
      case "BBBBB":
        return n.dayPeriod(o, {
          width: "narrow",
          context: "formatting"
        });
      default:
        return n.dayPeriod(o, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Hour [1-12]
  h: function(e, t, n) {
    if (t === "ho") {
      let r = e.getHours() % 12;
      return r === 0 && (r = 12), n.ordinalNumber(r, { unit: "hour" });
    }
    return dt.h(e, t);
  },
  // Hour [0-23]
  H: function(e, t, n) {
    return t === "Ho" ? n.ordinalNumber(e.getHours(), { unit: "hour" }) : dt.H(e, t);
  },
  // Hour [0-11]
  K: function(e, t, n) {
    const r = e.getHours() % 12;
    return t === "Ko" ? n.ordinalNumber(r, { unit: "hour" }) : ee(r, t.length);
  },
  // Hour [1-24]
  k: function(e, t, n) {
    let r = e.getHours();
    return r === 0 && (r = 24), t === "ko" ? n.ordinalNumber(r, { unit: "hour" }) : ee(r, t.length);
  },
  // Minute
  m: function(e, t, n) {
    return t === "mo" ? n.ordinalNumber(e.getMinutes(), { unit: "minute" }) : dt.m(e, t);
  },
  // Second
  s: function(e, t, n) {
    return t === "so" ? n.ordinalNumber(e.getSeconds(), { unit: "second" }) : dt.s(e, t);
  },
  // Fraction of second
  S: function(e, t) {
    return dt.S(e, t);
  },
  // Timezone (ISO-8601. If offset is 0, output is always `'Z'`)
  X: function(e, t, n) {
    const r = e.getTimezoneOffset();
    if (r === 0)
      return "Z";
    switch (t) {
      // Hours and optional minutes
      case "X":
        return Bi(r);
      // Hours, minutes and optional seconds without `:` delimiter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `XX`
      case "XXXX":
      case "XX":
        return kt(r);
      // Hours and minutes with `:` delimiter
      default:
        return kt(r, ":");
    }
  },
  // Timezone (ISO-8601. If offset is 0, output is `'+00:00'` or equivalent)
  x: function(e, t, n) {
    const r = e.getTimezoneOffset();
    switch (t) {
      // Hours and optional minutes
      case "x":
        return Bi(r);
      // Hours, minutes and optional seconds without `:` delimiter
      // Note: neither ISO-8601 nor JavaScript supports seconds in timezone offsets
      // so this token always has the same output as `xx`
      case "xxxx":
      case "xx":
        return kt(r);
      // Hours and minutes with `:` delimiter
      default:
        return kt(r, ":");
    }
  },
  // Timezone (GMT)
  O: function(e, t, n) {
    const r = e.getTimezoneOffset();
    switch (t) {
      // Short
      case "O":
      case "OO":
      case "OOO":
        return "GMT" + Vi(r, ":");
      default:
        return "GMT" + kt(r, ":");
    }
  },
  // Timezone (specific non-location)
  z: function(e, t, n) {
    const r = e.getTimezoneOffset();
    switch (t) {
      // Short
      case "z":
      case "zz":
      case "zzz":
        return "GMT" + Vi(r, ":");
      default:
        return "GMT" + kt(r, ":");
    }
  },
  // Seconds timestamp
  t: function(e, t, n) {
    const r = Math.trunc(+e / 1e3);
    return ee(r, t.length);
  },
  // Milliseconds timestamp
  T: function(e, t, n) {
    return ee(+e, t.length);
  }
};
function Vi(e, t = "") {
  const n = e > 0 ? "-" : "+", r = Math.abs(e), o = Math.trunc(r / 60), a = r % 60;
  return a === 0 ? n + String(o) : n + String(o) + t + ee(a, 2);
}
function Bi(e, t) {
  return e % 60 === 0 ? (e > 0 ? "-" : "+") + ee(Math.abs(e) / 60, 2) : kt(e, t);
}
function kt(e, t = "") {
  const n = e > 0 ? "-" : "+", r = Math.abs(e), o = ee(Math.trunc(r / 60), 2), a = ee(r % 60, 2);
  return n + o + t + a;
}
const Hi = (e, t) => {
  switch (e) {
    case "P":
      return t.date({ width: "short" });
    case "PP":
      return t.date({ width: "medium" });
    case "PPP":
      return t.date({ width: "long" });
    default:
      return t.date({ width: "full" });
  }
}, Rp = (e, t) => {
  switch (e) {
    case "p":
      return t.time({ width: "short" });
    case "pp":
      return t.time({ width: "medium" });
    case "ppp":
      return t.time({ width: "long" });
    default:
      return t.time({ width: "full" });
  }
}, kP = (e, t) => {
  const n = e.match(/(P+)(p+)?/) || [], r = n[1], o = n[2];
  if (!o)
    return Hi(e, t);
  let a;
  switch (r) {
    case "P":
      a = t.dateTime({ width: "short" });
      break;
    case "PP":
      a = t.dateTime({ width: "medium" });
      break;
    case "PPP":
      a = t.dateTime({ width: "long" });
      break;
    default:
      a = t.dateTime({ width: "full" });
      break;
  }
  return a.replace("{{date}}", Hi(r, t)).replace("{{time}}", Rp(o, t));
}, RP = {
  p: Rp,
  P: kP
}, _P = /^D+$/, TP = /^Y+$/, DP = ["D", "DD", "YY", "YYYY"];
function NP(e) {
  return _P.test(e);
}
function OP(e) {
  return TP.test(e);
}
function AP(e, t, n) {
  const r = IP(e, t, n);
  if (console.warn(r), DP.includes(e)) throw new RangeError(r);
}
function IP(e, t, n) {
  const r = e[0] === "Y" ? "years" : "days of the month";
  return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
const FP = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, LP = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, $P = /^'([^]*?)'?$/, WP = /''/g, VP = /[a-zA-Z]/;
function pt(e, t, n) {
  const r = Wn(), o = n?.locale ?? r.locale ?? Bt, a = n?.firstWeekContainsDate ?? n?.locale?.options?.firstWeekContainsDate ?? r.firstWeekContainsDate ?? r.locale?.options?.firstWeekContainsDate ?? 1, s = n?.weekStartsOn ?? n?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0, i = ne(e, n?.in);
  if (!Vx(i))
    throw new RangeError("Invalid time value");
  let c = t.match(LP).map((d) => {
    const f = d[0];
    if (f === "p" || f === "P") {
      const h = RP[f];
      return h(d, o.formatLong);
    }
    return d;
  }).join("").match(FP).map((d) => {
    if (d === "''")
      return { isToken: !1, value: "'" };
    const f = d[0];
    if (f === "'")
      return { isToken: !1, value: BP(d) };
    if (Wi[f])
      return { isToken: !0, value: d };
    if (f.match(VP))
      throw new RangeError(
        "Format string contains an unescaped latin alphabet character `" + f + "`"
      );
    return { isToken: !1, value: d };
  });
  o.localize.preprocessor && (c = o.localize.preprocessor(i, c));
  const u = {
    firstWeekContainsDate: a,
    weekStartsOn: s,
    locale: o
  };
  return c.map((d) => {
    if (!d.isToken) return d.value;
    const f = d.value;
    (!n?.useAdditionalWeekYearTokens && OP(f) || !n?.useAdditionalDayOfYearTokens && NP(f)) && AP(f, t, String(e));
    const h = Wi[f[0]];
    return h(i, f, o.localize, u);
  }).join("");
}
function BP(e) {
  const t = e.match($P);
  return t ? t[1].replace(WP, "'") : e;
}
function HP(e, t) {
  const n = ne(e, t?.in), r = n.getFullYear(), o = n.getMonth(), a = he(n, 0);
  return a.setFullYear(r, o + 1, 0), a.setHours(0, 0, 0, 0), a.getDate();
}
function YP(e, t) {
  return ne(e, t?.in).getMonth();
}
function GP(e, t) {
  return ne(e, t?.in).getFullYear();
}
function UP(e, t) {
  return +ne(e) > +ne(t);
}
function zP(e, t) {
  return +ne(e) < +ne(t);
}
function KP(e, t, n) {
  const [r, o] = on(
    n?.in,
    e,
    t
  );
  return r.getFullYear() === o.getFullYear() && r.getMonth() === o.getMonth();
}
function jP(e, t, n) {
  const [r, o] = on(
    n?.in,
    e,
    t
  );
  return r.getFullYear() === o.getFullYear();
}
function qP(e, t, n) {
  const r = ne(e, n?.in), o = r.getFullYear(), a = r.getDate(), s = he(e, 0);
  s.setFullYear(o, t, 15), s.setHours(0, 0, 0, 0);
  const i = HP(s);
  return r.setMonth(t, Math.min(a, i)), r;
}
function XP(e, t, n) {
  const r = ne(e, n?.in);
  return isNaN(+r) ? he(e, NaN) : (r.setFullYear(t), r);
}
const Yi = 5, ZP = 4;
function QP(e, t) {
  const n = t.startOfMonth(e), r = n.getDay() > 0 ? n.getDay() : 7, o = t.addDays(e, -r + 1), a = t.addDays(o, Yi * 7 - 1);
  return t.getMonth(e) === t.getMonth(a) ? Yi : ZP;
}
function _p(e, t) {
  const n = t.startOfMonth(e), r = n.getDay();
  return r === 1 ? n : r === 0 ? t.addDays(n, -6) : t.addDays(n, -1 * (r - 1));
}
function JP(e, t) {
  const n = _p(e, t), r = QP(e, t);
  return t.addDays(n, r * 7 - 1);
}
const Tp = {
  ...Bt,
  labels: {
    labelDayButton: (e, t, n, r) => {
      let o;
      r && typeof r.format == "function" ? o = r.format.bind(r) : o = (s, i) => pt(s, i, { locale: Bt, ...n });
      let a = o(e, "PPPP");
      return t.today && (a = `Today, ${a}`), t.selected && (a = `${a}, selected`), a;
    },
    labelMonthDropdown: "Choose the Month",
    labelNext: "Go to the Next Month",
    labelPrevious: "Go to the Previous Month",
    labelWeekNumber: (e) => `Week ${e}`,
    labelYearDropdown: "Choose the Year",
    labelGrid: (e, t, n) => {
      let r;
      return n && typeof n.format == "function" ? r = n.format.bind(n) : r = (o, a) => pt(o, a, { locale: Bt, ...t }), r(e, "LLLL yyyy");
    },
    labelGridcell: (e, t, n, r) => {
      let o;
      r && typeof r.format == "function" ? o = r.format.bind(r) : o = (s, i) => pt(s, i, { locale: Bt, ...n });
      let a = o(e, "PPPP");
      return t?.today && (a = `Today, ${a}`), a;
    },
    labelNav: "Navigation bar",
    labelWeekNumberHeader: "Week Number",
    labelWeekday: (e, t, n) => {
      let r;
      return n && typeof n.format == "function" ? r = n.format.bind(n) : r = (o, a) => pt(o, a, { locale: Bt, ...t }), r(e, "cccc");
    }
  }
};
class Oe {
  /**
   * Creates an instance of `DateLib`.
   *
   * @param options Configuration options for the date library.
   * @param overrides Custom overrides for the date library functions.
   */
  constructor(t, n) {
    this.Date = Date, this.today = () => this.overrides?.today ? this.overrides.today() : this.options.timeZone ? Se.tz(this.options.timeZone) : new this.Date(), this.newDate = (r, o, a) => this.overrides?.newDate ? this.overrides.newDate(r, o, a) : this.options.timeZone ? new Se(r, o, a, this.options.timeZone) : new Date(r, o, a), this.addDays = (r, o) => this.overrides?.addDays ? this.overrides.addDays(r, o) : bp(r, o), this.addMonths = (r, o) => this.overrides?.addMonths ? this.overrides.addMonths(r, o) : wp(r, o), this.addWeeks = (r, o) => this.overrides?.addWeeks ? this.overrides.addWeeks(r, o) : Ix(r, o), this.addYears = (r, o) => this.overrides?.addYears ? this.overrides.addYears(r, o) : Fx(r, o), this.differenceInCalendarDays = (r, o) => this.overrides?.differenceInCalendarDays ? this.overrides.differenceInCalendarDays(r, o) : As(r, o), this.differenceInCalendarMonths = (r, o) => this.overrides?.differenceInCalendarMonths ? this.overrides.differenceInCalendarMonths(r, o) : xp(r, o), this.eachMonthOfInterval = (r) => this.overrides?.eachMonthOfInterval ? this.overrides.eachMonthOfInterval(r) : Hx(r), this.eachYearOfInterval = (r) => {
      const o = this.overrides?.eachYearOfInterval ? this.overrides.eachYearOfInterval(r) : Ux(r), a = new Set(o.map((i) => this.getYear(i)));
      if (a.size === o.length)
        return o;
      const s = [];
      return a.forEach((i) => {
        s.push(new Date(i, 0, 1));
      }), s;
    }, this.endOfBroadcastWeek = (r) => this.overrides?.endOfBroadcastWeek ? this.overrides.endOfBroadcastWeek(r) : JP(r, this), this.endOfISOWeek = (r) => this.overrides?.endOfISOWeek ? this.overrides.endOfISOWeek(r) : zx(r), this.endOfMonth = (r) => this.overrides?.endOfMonth ? this.overrides.endOfMonth(r) : Bx(r), this.endOfWeek = (r, o) => this.overrides?.endOfWeek ? this.overrides.endOfWeek(r, o) : Mp(r, this.options), this.endOfYear = (r) => this.overrides?.endOfYear ? this.overrides.endOfYear(r) : Gx(r), this.format = (r, o, a) => {
      const s = this.overrides?.format ? this.overrides.format(r, o, this.options) : pt(r, o, this.options);
      return this.options.numerals && this.options.numerals !== "latn" ? this.replaceDigits(s) : s;
    }, this.getISOWeek = (r) => this.overrides?.getISOWeek ? this.overrides.getISOWeek(r) : Is(r), this.getMonth = (r, o) => this.overrides?.getMonth ? this.overrides.getMonth(r, this.options) : YP(r, this.options), this.getYear = (r, o) => this.overrides?.getYear ? this.overrides.getYear(r, this.options) : GP(r, this.options), this.getWeek = (r, o) => this.overrides?.getWeek ? this.overrides.getWeek(r, this.options) : Fs(r, this.options), this.isAfter = (r, o) => this.overrides?.isAfter ? this.overrides.isAfter(r, o) : UP(r, o), this.isBefore = (r, o) => this.overrides?.isBefore ? this.overrides.isBefore(r, o) : zP(r, o), this.isDate = (r) => this.overrides?.isDate ? this.overrides.isDate(r) : Sp(r), this.isSameDay = (r, o) => this.overrides?.isSameDay ? this.overrides.isSameDay(r, o) : Wx(r, o), this.isSameMonth = (r, o) => this.overrides?.isSameMonth ? this.overrides.isSameMonth(r, o) : KP(r, o), this.isSameYear = (r, o) => this.overrides?.isSameYear ? this.overrides.isSameYear(r, o) : jP(r, o), this.max = (r) => this.overrides?.max ? this.overrides.max(r) : Lx(r), this.min = (r) => this.overrides?.min ? this.overrides.min(r) : $x(r), this.setMonth = (r, o) => this.overrides?.setMonth ? this.overrides.setMonth(r, o) : qP(r, o), this.setYear = (r, o) => this.overrides?.setYear ? this.overrides.setYear(r, o) : XP(r, o), this.startOfBroadcastWeek = (r, o) => this.overrides?.startOfBroadcastWeek ? this.overrides.startOfBroadcastWeek(r, this) : _p(r, this), this.startOfDay = (r) => this.overrides?.startOfDay ? this.overrides.startOfDay(r) : xn(r), this.startOfISOWeek = (r) => this.overrides?.startOfISOWeek ? this.overrides.startOfISOWeek(r) : Sn(r), this.startOfMonth = (r) => this.overrides?.startOfMonth ? this.overrides.startOfMonth(r) : Yx(r), this.startOfWeek = (r, o) => this.overrides?.startOfWeek ? this.overrides.startOfWeek(r, this.options) : Zt(r, this.options), this.startOfYear = (r) => this.overrides?.startOfYear ? this.overrides.startOfYear(r) : Ep(r), this.options = { locale: Tp, ...t }, this.overrides = n;
  }
  /**
   * Generates a mapping of Arabic digits (0-9) to the target numbering system
   * digits.
   *
   * @since 9.5.0
   * @returns A record mapping Arabic digits to the target numerals.
   */
  getDigitMap() {
    const { numerals: t = "latn" } = this.options, n = new Intl.NumberFormat("en-US", {
      numberingSystem: t
    }), r = {};
    for (let o = 0; o < 10; o++)
      r[o.toString()] = n.format(o);
    return r;
  }
  /**
   * Replaces Arabic digits in a string with the target numbering system digits.
   *
   * @since 9.5.0
   * @param input The string containing Arabic digits.
   * @returns The string with digits replaced.
   */
  replaceDigits(t) {
    const n = this.getDigitMap();
    return t.replace(/\d/g, (r) => n[r] || r);
  }
  /**
   * Formats a number using the configured numbering system.
   *
   * @since 9.5.0
   * @param value The number to format.
   * @returns The formatted number as a string.
   */
  formatNumber(t) {
    return this.replaceDigits(t.toString());
  }
  /**
   * Returns the preferred ordering for month and year labels for the current
   * locale.
   */
  getMonthYearOrder() {
    const t = this.options.locale?.code;
    return t && Oe.yearFirstLocales.has(t) ? "year-first" : "month-first";
  }
  /**
   * Formats the month/year pair respecting locale conventions.
   *
   * @since 9.11.0
   */
  formatMonthYear(t) {
    const { locale: n, timeZone: r, numerals: o } = this.options, a = n?.code;
    if (a && Oe.yearFirstLocales.has(a))
      try {
        return new Intl.DateTimeFormat(a, {
          month: "long",
          year: "numeric",
          timeZone: r,
          numberingSystem: o
        }).format(t);
      } catch {
      }
    const s = this.getMonthYearOrder() === "year-first" ? "y LLLL" : "LLLL y";
    return this.format(t, s);
  }
}
Oe.yearFirstLocales = /* @__PURE__ */ new Set([
  "eu",
  "hu",
  "ja",
  "ja-Hira",
  "ja-JP",
  "ko",
  "ko-KR",
  "lt",
  "lt-LT",
  "lv",
  "lv-LV",
  "mn",
  "mn-MN",
  "zh",
  "zh-CN",
  "zh-HK",
  "zh-TW"
]);
const tt = new Oe();
class Dp {
  constructor(t, n, r = tt) {
    this.date = t, this.displayMonth = n, this.outside = !!(n && !r.isSameMonth(t, n)), this.dateLib = r, this.isoDate = r.format(t, "yyyy-MM-dd"), this.displayMonthId = r.format(n, "yyyy-MM"), this.dateMonthId = r.format(t, "yyyy-MM");
  }
  /**
   * Checks if this day is equal to another `CalendarDay`, considering both the
   * date and the displayed month.
   *
   * @param day The `CalendarDay` to compare with.
   * @returns `true` if the days are equal, otherwise `false`.
   */
  isEqualTo(t) {
    return this.dateLib.isSameDay(t.date, this.date) && this.dateLib.isSameMonth(t.displayMonth, this.displayMonth);
  }
}
class eE {
  constructor(t, n) {
    this.date = t, this.weeks = n;
  }
}
class tE {
  constructor(t, n) {
    this.days = n, this.weekNumber = t;
  }
}
function nE(e) {
  return M.createElement("button", { ...e });
}
function rE(e) {
  return M.createElement("span", { ...e });
}
function oE(e) {
  const { size: t = 24, orientation: n = "left", className: r } = e;
  return (
    // biome-ignore lint/a11y/noSvgWithoutTitle: handled by the parent component
    M.createElement(
      "svg",
      { className: r, width: t, height: t, viewBox: "0 0 24 24" },
      n === "up" && M.createElement("polygon", { points: "6.77 17 12.5 11.43 18.24 17 20 15.28 12.5 8 5 15.28" }),
      n === "down" && M.createElement("polygon", { points: "6.77 8 12.5 13.57 18.24 8 20 9.72 12.5 17 5 9.72" }),
      n === "left" && M.createElement("polygon", { points: "16 18.112 9.81111111 12 16 5.87733333 14.0888889 4 6 12 14.0888889 20" }),
      n === "right" && M.createElement("polygon", { points: "8 18.112 14.18888889 12 8 5.87733333 9.91111111 4 18 12 9.91111111 20" })
    )
  );
}
function aE(e) {
  const { day: t, modifiers: n, ...r } = e;
  return M.createElement("td", { ...r });
}
function sE(e) {
  const { day: t, modifiers: n, ...r } = e, o = M.useRef(null);
  return M.useEffect(() => {
    n.focused && o.current?.focus();
  }, [n.focused]), M.createElement("button", { ref: o, ...r });
}
var H;
(function(e) {
  e.Root = "root", e.Chevron = "chevron", e.Day = "day", e.DayButton = "day_button", e.CaptionLabel = "caption_label", e.Dropdowns = "dropdowns", e.Dropdown = "dropdown", e.DropdownRoot = "dropdown_root", e.Footer = "footer", e.MonthGrid = "month_grid", e.MonthCaption = "month_caption", e.MonthsDropdown = "months_dropdown", e.Month = "month", e.Months = "months", e.Nav = "nav", e.NextMonthButton = "button_next", e.PreviousMonthButton = "button_previous", e.Week = "week", e.Weeks = "weeks", e.Weekday = "weekday", e.Weekdays = "weekdays", e.WeekNumber = "week_number", e.WeekNumberHeader = "week_number_header", e.YearsDropdown = "years_dropdown";
})(H || (H = {}));
var ce;
(function(e) {
  e.disabled = "disabled", e.hidden = "hidden", e.outside = "outside", e.focused = "focused", e.today = "today";
})(ce || (ce = {}));
var Be;
(function(e) {
  e.range_end = "range_end", e.range_middle = "range_middle", e.range_start = "range_start", e.selected = "selected";
})(Be || (Be = {}));
var Te;
(function(e) {
  e.weeks_before_enter = "weeks_before_enter", e.weeks_before_exit = "weeks_before_exit", e.weeks_after_enter = "weeks_after_enter", e.weeks_after_exit = "weeks_after_exit", e.caption_after_enter = "caption_after_enter", e.caption_after_exit = "caption_after_exit", e.caption_before_enter = "caption_before_enter", e.caption_before_exit = "caption_before_exit";
})(Te || (Te = {}));
function iE(e) {
  const { options: t, className: n, components: r, classNames: o, ...a } = e, s = [o[H.Dropdown], n].join(" "), i = t?.find(({ value: c }) => c === a.value);
  return M.createElement(
    "span",
    { "data-disabled": a.disabled, className: o[H.DropdownRoot] },
    M.createElement(r.Select, { className: s, ...a }, t?.map(({ value: c, label: u, disabled: d }) => M.createElement(r.Option, { key: c, value: c, disabled: d }, u))),
    M.createElement(
      "span",
      { className: o[H.CaptionLabel], "aria-hidden": !0 },
      i?.label,
      M.createElement(r.Chevron, { orientation: "down", size: 18, className: o[H.Chevron] })
    )
  );
}
function cE(e) {
  return M.createElement("div", { ...e });
}
function lE(e) {
  return M.createElement("div", { ...e });
}
function uE(e) {
  const { calendarMonth: t, displayIndex: n, ...r } = e;
  return M.createElement("div", { ...r }, e.children);
}
function dE(e) {
  const { calendarMonth: t, displayIndex: n, ...r } = e;
  return M.createElement("div", { ...r });
}
function fE(e) {
  return M.createElement("table", { ...e });
}
function pE(e) {
  return M.createElement("div", { ...e });
}
const Np = bh(void 0);
function Vn() {
  const e = wh(Np);
  if (e === void 0)
    throw new Error("useDayPicker() must be used within a custom component.");
  return e;
}
function hE(e) {
  const { components: t } = Vn();
  return M.createElement(t.Dropdown, { ...e });
}
function mE(e) {
  const { onPreviousClick: t, onNextClick: n, previousMonth: r, nextMonth: o, ...a } = e, { components: s, classNames: i, labels: { labelPrevious: c, labelNext: u } } = Vn(), d = we((h) => {
    o && n?.(h);
  }, [o, n]), f = we((h) => {
    r && t?.(h);
  }, [r, t]);
  return M.createElement(
    "nav",
    { ...a },
    M.createElement(
      s.PreviousMonthButton,
      { type: "button", className: i[H.PreviousMonthButton], tabIndex: r ? void 0 : -1, "aria-disabled": r ? void 0 : !0, "aria-label": c(r), onClick: f },
      M.createElement(s.Chevron, { disabled: r ? void 0 : !0, className: i[H.Chevron], orientation: "left" })
    ),
    M.createElement(
      s.NextMonthButton,
      { type: "button", className: i[H.NextMonthButton], tabIndex: o ? void 0 : -1, "aria-disabled": o ? void 0 : !0, "aria-label": u(o), onClick: d },
      M.createElement(s.Chevron, { disabled: o ? void 0 : !0, orientation: "right", className: i[H.Chevron] })
    )
  );
}
function vE(e) {
  const { components: t } = Vn();
  return M.createElement(t.Button, { ...e });
}
function gE(e) {
  return M.createElement("option", { ...e });
}
function yE(e) {
  const { components: t } = Vn();
  return M.createElement(t.Button, { ...e });
}
function bE(e) {
  const { rootRef: t, ...n } = e;
  return M.createElement("div", { ...n, ref: t });
}
function wE(e) {
  return M.createElement("select", { ...e });
}
function CE(e) {
  const { week: t, ...n } = e;
  return M.createElement("tr", { ...n });
}
function SE(e) {
  return M.createElement("th", { ...e });
}
function xE(e) {
  return M.createElement(
    "thead",
    { "aria-hidden": !0 },
    M.createElement("tr", { ...e })
  );
}
function PE(e) {
  const { week: t, ...n } = e;
  return M.createElement("th", { ...n });
}
function EE(e) {
  return M.createElement("th", { ...e });
}
function ME(e) {
  return M.createElement("tbody", { ...e });
}
function kE(e) {
  const { components: t } = Vn();
  return M.createElement(t.Dropdown, { ...e });
}
const RE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Button: nE,
  CaptionLabel: rE,
  Chevron: oE,
  Day: aE,
  DayButton: sE,
  Dropdown: iE,
  DropdownNav: cE,
  Footer: lE,
  Month: uE,
  MonthCaption: dE,
  MonthGrid: fE,
  Months: pE,
  MonthsDropdown: hE,
  Nav: mE,
  NextMonthButton: vE,
  Option: gE,
  PreviousMonthButton: yE,
  Root: bE,
  Select: wE,
  Week: CE,
  WeekNumber: PE,
  WeekNumberHeader: EE,
  Weekday: SE,
  Weekdays: xE,
  Weeks: ME,
  YearsDropdown: kE
}, Symbol.toStringTag, { value: "Module" }));
function rt(e, t, n = !1, r = tt) {
  let { from: o, to: a } = e;
  const { differenceInCalendarDays: s, isSameDay: i } = r;
  return o && a ? (s(a, o) < 0 && ([o, a] = [a, o]), s(t, o) >= (n ? 1 : 0) && s(a, t) >= (n ? 1 : 0)) : !n && a ? i(a, t) : !n && o ? i(o, t) : !1;
}
function Ls(e) {
  return !!(e && typeof e == "object" && "before" in e && "after" in e);
}
function yo(e) {
  return !!(e && typeof e == "object" && "from" in e);
}
function $s(e) {
  return !!(e && typeof e == "object" && "after" in e);
}
function Ws(e) {
  return !!(e && typeof e == "object" && "before" in e);
}
function Op(e) {
  return !!(e && typeof e == "object" && "dayOfWeek" in e);
}
function Ap(e, t) {
  return Array.isArray(e) && e.every(t.isDate);
}
function ot(e, t, n = tt) {
  const r = Array.isArray(t) ? t : [t], { isSameDay: o, differenceInCalendarDays: a, isAfter: s } = n;
  return r.some((i) => {
    if (typeof i == "boolean")
      return i;
    if (n.isDate(i))
      return o(e, i);
    if (Ap(i, n))
      return i.some((c) => o(e, c));
    if (yo(i))
      return rt(i, e, !1, n);
    if (Op(i))
      return Array.isArray(i.dayOfWeek) ? i.dayOfWeek.includes(e.getDay()) : i.dayOfWeek === e.getDay();
    if (Ls(i)) {
      const c = a(i.before, e), u = a(i.after, e), d = c > 0, f = u < 0;
      return s(i.before, i.after) ? f && d : d || f;
    }
    return $s(i) ? a(e, i.after) > 0 : Ws(i) ? a(i.before, e) > 0 : typeof i == "function" ? i(e) : !1;
  });
}
function _E(e, t, n, r, o) {
  const { disabled: a, hidden: s, modifiers: i, showOutsideDays: c, broadcastCalendar: u, today: d = o.today() } = t, { isSameDay: f, isSameMonth: h, startOfMonth: m, isBefore: g, endOfMonth: v, isAfter: y } = o, w = n && m(n), b = r && v(r), C = {
    [ce.focused]: [],
    [ce.outside]: [],
    [ce.disabled]: [],
    [ce.hidden]: [],
    [ce.today]: []
  }, S = {};
  for (const x of e) {
    const { date: P, displayMonth: E } = x, T = !!(E && !h(P, E)), D = !!(w && g(P, w)), O = !!(b && y(P, b)), R = !!(a && ot(P, a, o)), I = !!(s && ot(P, s, o)) || D || O || // Broadcast calendar will show outside days as default
    !u && !c && T || u && c === !1 && T, L = f(P, d);
    T && C.outside.push(x), R && C.disabled.push(x), I && C.hidden.push(x), L && C.today.push(x), i && Object.keys(i).forEach((_) => {
      const Y = i?.[_];
      Y && ot(P, Y, o) && (S[_] ? S[_].push(x) : S[_] = [x]);
    });
  }
  return (x) => {
    const P = {
      [ce.focused]: !1,
      [ce.disabled]: !1,
      [ce.hidden]: !1,
      [ce.outside]: !1,
      [ce.today]: !1
    }, E = {};
    for (const T in C) {
      const D = C[T];
      P[T] = D.some((O) => O === x);
    }
    for (const T in S)
      E[T] = S[T].some((D) => D === x);
    return {
      ...P,
      // custom modifiers should override all the previous ones
      ...E
    };
  };
}
function TE(e, t, n = {}) {
  return Object.entries(e).filter(([, o]) => o === !0).reduce((o, [a]) => (n[a] ? o.push(n[a]) : t[ce[a]] ? o.push(t[ce[a]]) : t[Be[a]] && o.push(t[Be[a]]), o), [t[H.Day]]);
}
function DE(e) {
  return {
    ...RE,
    ...e
  };
}
function NE(e) {
  const t = {
    "data-mode": e.mode ?? void 0,
    "data-required": "required" in e ? e.required : void 0,
    "data-multiple-months": e.numberOfMonths && e.numberOfMonths > 1 || void 0,
    "data-week-numbers": e.showWeekNumber || void 0,
    "data-broadcast-calendar": e.broadcastCalendar || void 0,
    "data-nav-layout": e.navLayout || void 0
  };
  return Object.entries(e).forEach(([n, r]) => {
    n.startsWith("data-") && (t[n] = r);
  }), t;
}
function OE() {
  const e = {};
  for (const t in H)
    e[H[t]] = `rdp-${H[t]}`;
  for (const t in ce)
    e[ce[t]] = `rdp-${ce[t]}`;
  for (const t in Be)
    e[Be[t]] = `rdp-${Be[t]}`;
  for (const t in Te)
    e[Te[t]] = `rdp-${Te[t]}`;
  return e;
}
function Ip(e, t, n) {
  return (n ?? new Oe(t)).formatMonthYear(e);
}
const AE = Ip;
function IE(e, t, n) {
  return (n ?? new Oe(t)).format(e, "d");
}
function FE(e, t = tt) {
  return t.format(e, "LLLL");
}
function LE(e, t, n) {
  return (n ?? new Oe(t)).format(e, "cccccc");
}
function $E(e, t = tt) {
  return e < 10 ? t.formatNumber(`0${e.toLocaleString()}`) : t.formatNumber(`${e.toLocaleString()}`);
}
function WE() {
  return "";
}
function Fp(e, t = tt) {
  return t.format(e, "yyyy");
}
const VE = Fp, BE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  formatCaption: Ip,
  formatDay: IE,
  formatMonthCaption: AE,
  formatMonthDropdown: FE,
  formatWeekNumber: $E,
  formatWeekNumberHeader: WE,
  formatWeekdayName: LE,
  formatYearCaption: VE,
  formatYearDropdown: Fp
}, Symbol.toStringTag, { value: "Module" }));
function HE(e) {
  return e?.formatMonthCaption && !e.formatCaption && (e.formatCaption = e.formatMonthCaption), e?.formatYearCaption && !e.formatYearDropdown && (e.formatYearDropdown = e.formatYearCaption), {
    ...BE,
    ...e
  };
}
function Vs(e, t, n, r) {
  let o = (r ?? new Oe(n)).format(e, "PPPP");
  return t.today && (o = `Today, ${o}`), t.selected && (o = `${o}, selected`), o;
}
const YE = Vs;
function Bs(e, t, n) {
  return (n ?? new Oe(t)).formatMonthYear(e);
}
const GE = Bs;
function Lp(e, t, n, r) {
  let o = (r ?? new Oe(n)).format(e, "PPPP");
  return t?.today && (o = `Today, ${o}`), o;
}
function $p(e) {
  return "Choose the Month";
}
function Wp() {
  return "";
}
const UE = "Go to the Next Month";
function Vp(e, t) {
  return UE;
}
function Bp(e) {
  return "Go to the Previous Month";
}
function Hp(e, t, n) {
  return (n ?? new Oe(t)).format(e, "cccc");
}
function Yp(e, t) {
  return `Week ${e}`;
}
function Gp(e) {
  return "Week Number";
}
function Up(e) {
  return "Choose the Year";
}
const zE = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  labelCaption: GE,
  labelDay: YE,
  labelDayButton: Vs,
  labelGrid: Bs,
  labelGridcell: Lp,
  labelMonthDropdown: $p,
  labelNav: Wp,
  labelNext: Vp,
  labelPrevious: Bp,
  labelWeekNumber: Yp,
  labelWeekNumberHeader: Gp,
  labelWeekday: Hp,
  labelYearDropdown: Up
}, Symbol.toStringTag, { value: "Module" })), We = (e, t, n) => t || (n ? typeof n == "function" ? n : (...r) => n : e);
function KE(e, t) {
  const n = t.locale?.labels ?? {};
  return {
    ...zE,
    ...e ?? {},
    labelDayButton: We(Vs, e?.labelDayButton, n.labelDayButton),
    labelMonthDropdown: We($p, e?.labelMonthDropdown, n.labelMonthDropdown),
    labelNext: We(Vp, e?.labelNext, n.labelNext),
    labelPrevious: We(Bp, e?.labelPrevious, n.labelPrevious),
    labelWeekNumber: We(Yp, e?.labelWeekNumber, n.labelWeekNumber),
    labelYearDropdown: We(Up, e?.labelYearDropdown, n.labelYearDropdown),
    labelGrid: We(Bs, e?.labelGrid, n.labelGrid),
    labelGridcell: We(Lp, e?.labelGridcell, n.labelGridcell),
    labelNav: We(Wp, e?.labelNav, n.labelNav),
    labelWeekNumberHeader: We(Gp, e?.labelWeekNumberHeader, n.labelWeekNumberHeader),
    labelWeekday: We(Hp, e?.labelWeekday, n.labelWeekday)
  };
}
function jE(e, t, n, r, o) {
  const { startOfMonth: a, startOfYear: s, endOfYear: i, eachMonthOfInterval: c, getMonth: u } = o;
  return c({
    start: s(e),
    end: i(e)
  }).map((h) => {
    const m = r.formatMonthDropdown(h, o), g = u(h), v = t && h < a(t) || n && h > a(n) || !1;
    return { value: g, label: m, disabled: v };
  });
}
function qE(e, t = {}, n = {}) {
  let r = { ...t?.[H.Day] };
  return Object.entries(e).filter(([, o]) => o === !0).forEach(([o]) => {
    r = {
      ...r,
      ...n?.[o]
    };
  }), r;
}
function XE(e, t, n, r) {
  const o = r ?? e.today(), a = n ? e.startOfBroadcastWeek(o, e) : t ? e.startOfISOWeek(o) : e.startOfWeek(o), s = [];
  for (let i = 0; i < 7; i++) {
    const c = e.addDays(a, i);
    s.push(c);
  }
  return s;
}
function ZE(e, t, n, r, o = !1) {
  if (!e || !t)
    return;
  const { startOfYear: a, endOfYear: s, eachYearOfInterval: i, getYear: c } = r, u = a(e), d = s(t), f = i({ start: u, end: d });
  return o && f.reverse(), f.map((h) => {
    const m = n.formatYearDropdown(h, r);
    return {
      value: c(h),
      label: m,
      disabled: !1
    };
  });
}
function QE(e, t = {}) {
  const { weekStartsOn: n, locale: r } = t, o = n ?? r?.options?.weekStartsOn ?? 0, a = (i) => {
    const c = typeof i == "number" || typeof i == "string" ? new Date(i) : i;
    return new Se(c.getFullYear(), c.getMonth(), c.getDate(), 12, 0, 0, e);
  }, s = (i) => {
    const c = a(i);
    return new Date(c.getFullYear(), c.getMonth(), c.getDate(), 0, 0, 0, 0);
  };
  return {
    today: () => a(Se.tz(e)),
    newDate: (i, c, u) => new Se(i, c, u, 12, 0, 0, e),
    startOfDay: (i) => a(i),
    startOfWeek: (i, c) => {
      const u = a(i), d = c?.weekStartsOn ?? o, f = (u.getDay() - d + 7) % 7;
      return u.setDate(u.getDate() - f), u;
    },
    startOfISOWeek: (i) => {
      const c = a(i), u = (c.getDay() - 1 + 7) % 7;
      return c.setDate(c.getDate() - u), c;
    },
    startOfMonth: (i) => {
      const c = a(i);
      return c.setDate(1), c;
    },
    startOfYear: (i) => {
      const c = a(i);
      return c.setMonth(0, 1), c;
    },
    endOfWeek: (i, c) => {
      const u = a(i), h = (((c?.weekStartsOn ?? o) + 6) % 7 - u.getDay() + 7) % 7;
      return u.setDate(u.getDate() + h), u;
    },
    endOfISOWeek: (i) => {
      const c = a(i), u = (7 - c.getDay()) % 7;
      return c.setDate(c.getDate() + u), c;
    },
    endOfMonth: (i) => {
      const c = a(i);
      return c.setMonth(c.getMonth() + 1, 0), c;
    },
    endOfYear: (i) => {
      const c = a(i);
      return c.setMonth(11, 31), c;
    },
    eachMonthOfInterval: (i) => {
      const c = a(i.start), u = a(i.end), d = [], f = new Se(c.getFullYear(), c.getMonth(), 1, 12, 0, 0, e), h = u.getFullYear() * 12 + u.getMonth();
      for (; f.getFullYear() * 12 + f.getMonth() <= h; )
        d.push(new Se(f, e)), f.setMonth(f.getMonth() + 1, 1);
      return d;
    },
    // Normalize to noon once before arithmetic (avoid DST/midnight edge cases),
    // mutate the same TZDate, and return it.
    addDays: (i, c) => {
      const u = a(i);
      return u.setDate(u.getDate() + c), u;
    },
    addWeeks: (i, c) => {
      const u = a(i);
      return u.setDate(u.getDate() + c * 7), u;
    },
    addMonths: (i, c) => {
      const u = a(i);
      return u.setMonth(u.getMonth() + c), u;
    },
    addYears: (i, c) => {
      const u = a(i);
      return u.setFullYear(u.getFullYear() + c), u;
    },
    eachYearOfInterval: (i) => {
      const c = a(i.start), u = a(i.end), d = [], f = new Se(c.getFullYear(), 0, 1, 12, 0, 0, e);
      for (; f.getFullYear() <= u.getFullYear(); )
        d.push(new Se(f, e)), f.setFullYear(f.getFullYear() + 1, 0, 1);
      return d;
    },
    getWeek: (i, c) => {
      const u = s(i);
      return Fs(u, {
        weekStartsOn: c?.weekStartsOn ?? o,
        firstWeekContainsDate: c?.firstWeekContainsDate ?? r?.options?.firstWeekContainsDate ?? 1
      });
    },
    getISOWeek: (i) => {
      const c = s(i);
      return Is(c);
    },
    differenceInCalendarDays: (i, c) => {
      const u = s(i), d = s(c);
      return As(u, d);
    },
    differenceInCalendarMonths: (i, c) => {
      const u = s(i), d = s(c);
      return xp(u, d);
    }
  };
}
const Bn = (e) => e instanceof HTMLElement ? e : null, Wo = (e) => [
  ...e.querySelectorAll("[data-animated-month]") ?? []
], JE = (e) => Bn(e.querySelector("[data-animated-month]")), Vo = (e) => Bn(e.querySelector("[data-animated-caption]")), Bo = (e) => Bn(e.querySelector("[data-animated-weeks]")), eM = (e) => Bn(e.querySelector("[data-animated-nav]")), tM = (e) => Bn(e.querySelector("[data-animated-weekdays]"));
function nM(e, t, { classNames: n, months: r, focused: o, dateLib: a }) {
  const s = ke(null), i = ke(r), c = ke(!1);
  Tr(() => {
    const u = i.current;
    if (i.current = r, !t || !e.current || // safety check because the ref can be set to anything by consumers
    !(e.current instanceof HTMLElement) || // validation required for the animation to work as expected
    r.length === 0 || u.length === 0 || r.length !== u.length)
      return;
    const d = a.isSameMonth(r[0].date, u[0].date), f = a.isAfter(r[0].date, u[0].date), h = f ? n[Te.caption_after_enter] : n[Te.caption_before_enter], m = f ? n[Te.weeks_after_enter] : n[Te.weeks_before_enter], g = s.current, v = e.current.cloneNode(!0);
    if (v instanceof HTMLElement ? (Wo(v).forEach((C) => {
      if (!(C instanceof HTMLElement))
        return;
      const S = JE(C);
      S && C.contains(S) && C.removeChild(S);
      const x = Vo(C);
      x && x.classList.remove(h);
      const P = Bo(C);
      P && P.classList.remove(m);
    }), s.current = v) : s.current = null, c.current || d || // skip animation if a day is focused because it can cause issues to the animation and is better for a11y
    o)
      return;
    const y = g instanceof HTMLElement ? Wo(g) : [], w = Wo(e.current);
    if (w?.every((b) => b instanceof HTMLElement) && y && y.every((b) => b instanceof HTMLElement)) {
      c.current = !0, e.current.style.isolation = "isolate";
      const b = eM(e.current);
      b && (b.style.zIndex = "1"), w.forEach((C, S) => {
        const x = y[S];
        if (!x)
          return;
        C.style.position = "relative", C.style.overflow = "hidden";
        const P = Vo(C);
        P && P.classList.add(h);
        const E = Bo(C);
        E && E.classList.add(m);
        const T = () => {
          c.current = !1, e.current && (e.current.style.isolation = ""), b && (b.style.zIndex = ""), P && P.classList.remove(h), E && E.classList.remove(m), C.style.position = "", C.style.overflow = "", C.contains(x) && C.removeChild(x);
        };
        x.style.pointerEvents = "none", x.style.position = "absolute", x.style.overflow = "hidden", x.setAttribute("aria-hidden", "true");
        const D = tM(x);
        D && (D.style.opacity = "0");
        const O = Vo(x);
        O && (O.classList.add(f ? n[Te.caption_before_exit] : n[Te.caption_after_exit]), O.addEventListener("animationend", T));
        const R = Bo(x);
        R && R.classList.add(f ? n[Te.weeks_before_exit] : n[Te.weeks_after_exit]), C.insertBefore(x, C.firstChild);
      });
    }
  });
}
function rM(e, t, n, r) {
  const o = e[0], a = e[e.length - 1], { ISOWeek: s, fixedWeeks: i, broadcastCalendar: c } = n ?? {}, { addDays: u, differenceInCalendarDays: d, differenceInCalendarMonths: f, endOfBroadcastWeek: h, endOfISOWeek: m, endOfMonth: g, endOfWeek: v, isAfter: y, startOfBroadcastWeek: w, startOfISOWeek: b, startOfWeek: C } = r, S = c ? w(o, r) : s ? b(o) : C(o), x = c ? h(a) : s ? m(g(a)) : v(g(a)), P = t && (c ? h(t) : s ? m(t) : v(t)), E = P && y(x, P) ? P : x, T = d(E, S), D = f(a, o) + 1, O = [];
  for (let L = 0; L <= T; L++) {
    const _ = u(S, L);
    O.push(_);
  }
  const I = (c ? 35 : 42) * D;
  if (i && O.length < I) {
    const L = I - O.length;
    for (let _ = 0; _ < L; _++) {
      const Y = u(O[O.length - 1], 1);
      O.push(Y);
    }
  }
  return O;
}
function oM(e) {
  const t = [];
  return e.reduce((n, r) => {
    const o = r.weeks.reduce((a, s) => a.concat(s.days.slice()), t.slice());
    return n.concat(o.slice());
  }, t.slice());
}
function aM(e, t, n, r) {
  const { numberOfMonths: o = 1 } = n, a = [];
  for (let s = 0; s < o; s++) {
    const i = r.addMonths(e, s);
    if (t && i > t)
      break;
    a.push(i);
  }
  return a;
}
function Gi(e, t, n, r) {
  const { month: o, defaultMonth: a, today: s = r.today(), numberOfMonths: i = 1 } = e;
  let c = o || a || s;
  const { differenceInCalendarMonths: u, addMonths: d, startOfMonth: f } = r;
  if (n && u(n, c) < i - 1) {
    const h = -1 * (i - 1);
    c = d(n, h);
  }
  return t && u(c, t) < 0 && (c = t), f(c);
}
function sM(e, t, n, r) {
  const { addDays: o, endOfBroadcastWeek: a, endOfISOWeek: s, endOfMonth: i, endOfWeek: c, getISOWeek: u, getWeek: d, startOfBroadcastWeek: f, startOfISOWeek: h, startOfWeek: m } = r, g = e.reduce((v, y) => {
    const w = n.broadcastCalendar ? f(y, r) : n.ISOWeek ? h(y) : m(y), b = n.broadcastCalendar ? a(y) : n.ISOWeek ? s(i(y)) : c(i(y)), C = t.filter((E) => E >= w && E <= b), S = n.broadcastCalendar ? 35 : 42;
    if (n.fixedWeeks && C.length < S) {
      const E = t.filter((T) => {
        const D = S - C.length;
        return T > b && T <= o(b, D);
      });
      C.push(...E);
    }
    const x = C.reduce((E, T) => {
      const D = n.ISOWeek ? u(T) : d(T), O = E.find((I) => I.weekNumber === D), R = new Dp(T, y, r);
      return O ? O.days.push(R) : E.push(new tE(D, [R])), E;
    }, []), P = new eE(y, x);
    return v.push(P), v;
  }, []);
  return n.reverseMonths ? g.reverse() : g;
}
function iM(e, t) {
  let { startMonth: n, endMonth: r } = e;
  const { startOfYear: o, startOfDay: a, startOfMonth: s, endOfMonth: i, addYears: c, endOfYear: u, newDate: d, today: f } = t, { fromYear: h, toYear: m, fromMonth: g, toMonth: v } = e;
  !n && g && (n = g), !n && h && (n = t.newDate(h, 0, 1)), !r && v && (r = v), !r && m && (r = d(m, 11, 31));
  const y = e.captionLayout === "dropdown" || e.captionLayout === "dropdown-years";
  return n ? n = s(n) : h ? n = d(h, 0, 1) : !n && y && (n = o(c(e.today ?? f(), -100))), r ? r = i(r) : m ? r = d(m, 11, 31) : !r && y && (r = u(e.today ?? f())), [
    n && a(n),
    r && a(r)
  ];
}
function cM(e, t, n, r) {
  if (n.disableNavigation)
    return;
  const { pagedNavigation: o, numberOfMonths: a = 1 } = n, { startOfMonth: s, addMonths: i, differenceInCalendarMonths: c } = r, u = o ? a : 1, d = s(e);
  if (!t)
    return i(d, u);
  if (!(c(t, e) < a))
    return i(d, u);
}
function lM(e, t, n, r) {
  if (n.disableNavigation)
    return;
  const { pagedNavigation: o, numberOfMonths: a } = n, { startOfMonth: s, addMonths: i, differenceInCalendarMonths: c } = r, u = o ? a ?? 1 : 1, d = s(e);
  if (!t)
    return i(d, -u);
  if (!(c(d, t) <= 0))
    return i(d, -u);
}
function uM(e) {
  const t = [];
  return e.reduce((n, r) => n.concat(r.weeks.slice()), t.slice());
}
function bo(e, t) {
  const [n, r] = Ie(e);
  return [t === void 0 ? n : t, r];
}
function dM(e, t) {
  const [n, r] = iM(e, t), { startOfMonth: o, endOfMonth: a } = t, s = Gi(e, n, r, t), [i, c] = bo(
    s,
    // initialMonth is always computed from props.month if provided
    e.month ? s : void 0
  );
  at(() => {
    const S = Gi(e, n, r, t);
    c(S);
  }, [e.timeZone]);
  const { months: u, weeks: d, days: f, previousMonth: h, nextMonth: m } = Ht(() => {
    const S = aM(i, r, { numberOfMonths: e.numberOfMonths }, t), x = rM(S, e.endMonth ? a(e.endMonth) : void 0, {
      ISOWeek: e.ISOWeek,
      fixedWeeks: e.fixedWeeks,
      broadcastCalendar: e.broadcastCalendar
    }, t), P = sM(S, x, {
      broadcastCalendar: e.broadcastCalendar,
      fixedWeeks: e.fixedWeeks,
      ISOWeek: e.ISOWeek,
      reverseMonths: e.reverseMonths
    }, t), E = uM(P), T = oM(P), D = lM(i, n, e, t), O = cM(i, r, e, t);
    return {
      months: P,
      weeks: E,
      days: T,
      previousMonth: D,
      nextMonth: O
    };
  }, [
    t,
    i.getTime(),
    r?.getTime(),
    n?.getTime(),
    e.disableNavigation,
    e.broadcastCalendar,
    e.endMonth?.getTime(),
    e.fixedWeeks,
    e.ISOWeek,
    e.numberOfMonths,
    e.pagedNavigation,
    e.reverseMonths
  ]), { disableNavigation: g, onMonthChange: v } = e, y = (S) => d.some((x) => x.days.some((P) => P.isEqualTo(S))), w = (S) => {
    if (g)
      return;
    let x = o(S);
    n && x < o(n) && (x = o(n)), r && x > o(r) && (x = o(r)), c(x), v?.(x);
  };
  return {
    months: u,
    weeks: d,
    days: f,
    navStart: n,
    navEnd: r,
    previousMonth: h,
    nextMonth: m,
    goToMonth: w,
    goToDay: (S) => {
      y(S) || w(S.date);
    }
  };
}
var ze;
(function(e) {
  e[e.Today = 0] = "Today", e[e.Selected = 1] = "Selected", e[e.LastFocused = 2] = "LastFocused", e[e.FocusedModifier = 3] = "FocusedModifier";
})(ze || (ze = {}));
function Ui(e) {
  return !e[ce.disabled] && !e[ce.hidden] && !e[ce.outside];
}
function fM(e, t, n, r) {
  let o, a = -1;
  for (const s of e) {
    const i = t(s);
    Ui(i) && (i[ce.focused] && a < ze.FocusedModifier ? (o = s, a = ze.FocusedModifier) : r?.isEqualTo(s) && a < ze.LastFocused ? (o = s, a = ze.LastFocused) : n(s.date) && a < ze.Selected ? (o = s, a = ze.Selected) : i[ce.today] && a < ze.Today && (o = s, a = ze.Today));
  }
  return o || (o = e.find((s) => Ui(t(s)))), o;
}
function pM(e, t, n, r, o, a, s) {
  const { ISOWeek: i, broadcastCalendar: c } = a, { addDays: u, addMonths: d, addWeeks: f, addYears: h, endOfBroadcastWeek: m, endOfISOWeek: g, endOfWeek: v, max: y, min: w, startOfBroadcastWeek: b, startOfISOWeek: C, startOfWeek: S } = s;
  let P = {
    day: u,
    week: f,
    month: d,
    year: h,
    startOfWeek: (E) => c ? b(E, s) : i ? C(E) : S(E),
    endOfWeek: (E) => c ? m(E) : i ? g(E) : v(E)
  }[e](n, t === "after" ? 1 : -1);
  return t === "before" && r ? P = y([r, P]) : t === "after" && o && (P = w([o, P])), P;
}
function zp(e, t, n, r, o, a, s, i = 0) {
  if (i > 365)
    return;
  const c = pM(e, t, n.date, r, o, a, s), u = !!(a.disabled && ot(c, a.disabled, s)), d = !!(a.hidden && ot(c, a.hidden, s)), f = c, h = new Dp(c, f, s);
  return !u && !d ? h : zp(e, t, h, r, o, a, s, i + 1);
}
function hM(e, t, n, r, o) {
  const { autoFocus: a } = e, [s, i] = Ie(), c = fM(t.days, n, r || (() => !1), s), [u, d] = Ie(a ? c : void 0);
  return {
    isFocusTarget: (v) => !!c?.isEqualTo(v),
    setFocused: d,
    focused: u,
    blur: () => {
      i(u), d(void 0);
    },
    moveFocus: (v, y) => {
      if (!u)
        return;
      const w = zp(v, y, u, t.navStart, t.navEnd, e, o);
      w && (e.disableNavigation && !t.days.some((C) => C.isEqualTo(w)) || (t.goToDay(w), d(w)));
    }
  };
}
function mM(e, t) {
  const { selected: n, required: r, onSelect: o } = e, [a, s] = bo(n, o ? n : void 0), i = o ? n : a, { isSameDay: c } = t, u = (m) => i?.some((g) => c(g, m)) ?? !1, { min: d, max: f } = e;
  return {
    selected: i,
    select: (m, g, v) => {
      let y = [...i ?? []];
      if (u(m)) {
        if (i?.length === d || r && i?.length === 1)
          return;
        y = i?.filter((w) => !c(w, m));
      } else
        i?.length === f ? y = [m] : y = [...y, m];
      return o || s(y), o?.(y, m, g, v), y;
    },
    isSelected: u
  };
}
function vM(e, t, n = 0, r = 0, o = !1, a = tt) {
  const { from: s, to: i } = t || {}, { isSameDay: c, isAfter: u, isBefore: d } = a;
  let f;
  if (!s && !i)
    f = { from: e, to: n > 0 ? void 0 : e };
  else if (s && !i)
    c(s, e) ? n === 0 ? f = { from: s, to: e } : o ? f = { from: s, to: void 0 } : f = void 0 : d(e, s) ? f = { from: e, to: s } : f = { from: s, to: e };
  else if (s && i)
    if (c(s, e) && c(i, e))
      o ? f = { from: s, to: i } : f = void 0;
    else if (c(s, e))
      f = { from: s, to: n > 0 ? void 0 : e };
    else if (c(i, e))
      f = { from: e, to: n > 0 ? void 0 : e };
    else if (d(e, s))
      f = { from: e, to: i };
    else if (u(e, s))
      f = { from: s, to: e };
    else if (u(e, i))
      f = { from: s, to: e };
    else
      throw new Error("Invalid range");
  if (f?.from && f?.to) {
    const h = a.differenceInCalendarDays(f.to, f.from);
    r > 0 && h > r ? f = { from: e, to: void 0 } : n > 1 && h < n && (f = { from: e, to: void 0 });
  }
  return f;
}
function gM(e, t, n = tt) {
  const r = Array.isArray(t) ? t : [t];
  let o = e.from;
  const a = n.differenceInCalendarDays(e.to, e.from), s = Math.min(a, 6);
  for (let i = 0; i <= s; i++) {
    if (r.includes(o.getDay()))
      return !0;
    o = n.addDays(o, 1);
  }
  return !1;
}
function zi(e, t, n = tt) {
  return rt(e, t.from, !1, n) || rt(e, t.to, !1, n) || rt(t, e.from, !1, n) || rt(t, e.to, !1, n);
}
function yM(e, t, n = tt) {
  const r = Array.isArray(t) ? t : [t];
  if (r.filter((i) => typeof i != "function").some((i) => typeof i == "boolean" ? i : n.isDate(i) ? rt(e, i, !1, n) : Ap(i, n) ? i.some((c) => rt(e, c, !1, n)) : yo(i) ? i.from && i.to ? zi(e, { from: i.from, to: i.to }, n) : !1 : Op(i) ? gM(e, i.dayOfWeek, n) : Ls(i) ? n.isAfter(i.before, i.after) ? zi(e, {
    from: n.addDays(i.after, 1),
    to: n.addDays(i.before, -1)
  }, n) : ot(e.from, i, n) || ot(e.to, i, n) : $s(i) || Ws(i) ? ot(e.from, i, n) || ot(e.to, i, n) : !1))
    return !0;
  const s = r.filter((i) => typeof i == "function");
  if (s.length) {
    let i = e.from;
    const c = n.differenceInCalendarDays(e.to, e.from);
    for (let u = 0; u <= c; u++) {
      if (s.some((d) => d(i)))
        return !0;
      i = n.addDays(i, 1);
    }
  }
  return !1;
}
function bM(e, t) {
  const { disabled: n, excludeDisabled: r, resetOnSelect: o, selected: a, required: s, onSelect: i } = e, [c, u] = bo(a, i ? a : void 0), d = i ? a : c;
  return {
    selected: d,
    select: (m, g, v) => {
      const { min: y, max: w } = e;
      let b;
      if (m) {
        const C = d?.from, S = d?.to, x = !!C && !!S, P = !!C && !!S && t.isSameDay(C, S) && t.isSameDay(m, C);
        o && (x || !d?.from) ? !s && P ? b = void 0 : b = { from: m, to: void 0 } : b = vM(m, d, y, w, s, t);
      }
      return r && n && b?.from && b.to && yM({ from: b.from, to: b.to }, n, t) && (b.from = m, b.to = void 0), i || u(b), i?.(b, m, g, v), b;
    },
    isSelected: (m) => d && rt(d, m, !1, t)
  };
}
function wM(e, t) {
  const { selected: n, required: r, onSelect: o } = e, [a, s] = bo(n, o ? n : void 0), i = o ? n : a, { isSameDay: c } = t;
  return {
    selected: i,
    select: (f, h, m) => {
      let g = f;
      return !r && i && i && c(f, i) && (g = void 0), o || s(g), o?.(g, f, h, m), g;
    },
    isSelected: (f) => i ? c(i, f) : !1
  };
}
function CM(e, t) {
  const n = wM(e, t), r = mM(e, t), o = bM(e, t);
  switch (e.mode) {
    case "single":
      return n;
    case "multiple":
      return r;
    case "range":
      return o;
    default:
      return;
  }
}
function Ae(e, t) {
  return e instanceof Se && e.timeZone === t ? e : new Se(e, t);
}
function Vt(e, t, n) {
  return Ae(e, t);
}
function Ki(e, t, n) {
  return typeof e == "boolean" || typeof e == "function" ? e : e instanceof Date ? Vt(e, t) : Array.isArray(e) ? e.map((r) => r instanceof Date ? Vt(r, t) : r) : yo(e) ? {
    ...e,
    from: e.from ? Ae(e.from, t) : e.from,
    to: e.to ? Ae(e.to, t) : e.to
  } : Ls(e) ? {
    before: Vt(e.before, t),
    after: Vt(e.after, t)
  } : $s(e) ? {
    after: Vt(e.after, t)
  } : Ws(e) ? {
    before: Vt(e.before, t)
  } : e;
}
function Ho(e, t, n) {
  return e && (Array.isArray(e) ? e.map((r) => Ki(r, t)) : Ki(e, t));
}
function Kp(e) {
  let t = e;
  const n = t.timeZone;
  if (n && (t = {
    ...e,
    timeZone: n
  }, t.today && (t.today = Ae(t.today, n)), t.month && (t.month = Ae(t.month, n)), t.defaultMonth && (t.defaultMonth = Ae(t.defaultMonth, n)), t.startMonth && (t.startMonth = Ae(t.startMonth, n)), t.endMonth && (t.endMonth = Ae(t.endMonth, n)), t.mode === "single" && t.selected ? t.selected = Ae(t.selected, n) : t.mode === "multiple" && t.selected ? t.selected = t.selected?.map((j) => Ae(j, n)) : t.mode === "range" && t.selected && (t.selected = {
    from: t.selected.from ? Ae(t.selected.from, n) : t.selected.from,
    to: t.selected.to ? Ae(t.selected.to, n) : t.selected.to
  }), t.disabled !== void 0 && (t.disabled = Ho(t.disabled, n)), t.hidden !== void 0 && (t.hidden = Ho(t.hidden, n)), t.modifiers)) {
    const j = {};
    Object.keys(t.modifiers).forEach((J) => {
      j[J] = Ho(t.modifiers?.[J], n);
    }), t.modifiers = j;
  }
  const { components: r, formatters: o, labels: a, dateLib: s, locale: i, classNames: c } = Ht(() => {
    const j = { ...Tp, ...t.locale }, J = t.broadcastCalendar ? 1 : t.weekStartsOn, U = t.noonSafe && t.timeZone ? QE(t.timeZone, {
      weekStartsOn: J,
      locale: j
    }) : void 0, Z = t.dateLib && U ? { ...U, ...t.dateLib } : t.dateLib ?? U, _e = new Oe({
      locale: j,
      weekStartsOn: J,
      firstWeekContainsDate: t.firstWeekContainsDate,
      useAdditionalWeekYearTokens: t.useAdditionalWeekYearTokens,
      useAdditionalDayOfYearTokens: t.useAdditionalDayOfYearTokens,
      timeZone: t.timeZone,
      numerals: t.numerals
    }, Z);
    return {
      dateLib: _e,
      components: DE(t.components),
      formatters: HE(t.formatters),
      labels: KE(t.labels, _e.options),
      locale: j,
      classNames: { ...OE(), ...t.classNames }
    };
  }, [
    t.locale,
    t.broadcastCalendar,
    t.weekStartsOn,
    t.firstWeekContainsDate,
    t.useAdditionalWeekYearTokens,
    t.useAdditionalDayOfYearTokens,
    t.timeZone,
    t.numerals,
    t.dateLib,
    t.noonSafe,
    t.components,
    t.formatters,
    t.labels,
    t.classNames
  ]);
  t.today || (t = { ...t, today: s.today() });
  const { captionLayout: u, mode: d, navLayout: f, numberOfMonths: h = 1, onDayBlur: m, onDayClick: g, onDayFocus: v, onDayKeyDown: y, onDayMouseEnter: w, onDayMouseLeave: b, onNextClick: C, onPrevClick: S, showWeekNumber: x, styles: P } = t, { formatCaption: E, formatDay: T, formatMonthDropdown: D, formatWeekNumber: O, formatWeekNumberHeader: R, formatWeekdayName: I, formatYearDropdown: L } = o, _ = dM(t, s), { days: Y, months: W, navStart: G, navEnd: $, previousMonth: N, nextMonth: K, goToMonth: X } = _, se = _E(Y, t, G, $, s), { isSelected: fe, select: me, selected: Ee } = CM(t, s) ?? {}, { blur: Ce, focused: V, isFocusTarget: te, moveFocus: ve, setFocused: Q } = hM(t, _, se, fe ?? (() => !1), s), { labelDayButton: oe, labelGridcell: de, labelGrid: $e, labelMonthDropdown: Me, labelNav: At, labelPrevious: an, labelNext: sn, labelWeekday: Jp, labelWeekNumber: eh, labelWeekNumberHeader: th, labelYearDropdown: nh } = a, rh = Ht(() => XE(s, t.ISOWeek, t.broadcastCalendar, t.today), [s, t.ISOWeek, t.broadcastCalendar, t.today]), Hs = d !== void 0 || g !== void 0, wo = we(() => {
    N && (X(N), S?.(N));
  }, [N, X, S]), Co = we(() => {
    K && (X(K), C?.(K));
  }, [X, K, C]), oh = we((j, J) => (U) => {
    U.preventDefault(), U.stopPropagation(), Q(j), !J.disabled && (me?.(j.date, J, U), g?.(j.date, J, U));
  }, [me, g, Q]), ah = we((j, J) => (U) => {
    Q(j), v?.(j.date, J, U);
  }, [v, Q]), sh = we((j, J) => (U) => {
    Ce(), m?.(j.date, J, U);
  }, [Ce, m]), ih = we((j, J) => (U) => {
    const Z = {
      ArrowLeft: [
        U.shiftKey ? "month" : "day",
        t.dir === "rtl" ? "after" : "before"
      ],
      ArrowRight: [
        U.shiftKey ? "month" : "day",
        t.dir === "rtl" ? "before" : "after"
      ],
      ArrowDown: [U.shiftKey ? "year" : "week", "after"],
      ArrowUp: [U.shiftKey ? "year" : "week", "before"],
      PageUp: [U.shiftKey ? "year" : "month", "before"],
      PageDown: [U.shiftKey ? "year" : "month", "after"],
      Home: ["startOfWeek", "before"],
      End: ["endOfWeek", "after"]
    };
    if (Z[U.key]) {
      U.preventDefault(), U.stopPropagation();
      const [_e, q] = Z[U.key];
      ve(_e, q);
    }
    y?.(j.date, J, U);
  }, [ve, y, t.dir]), ch = we((j, J) => (U) => {
    w?.(j.date, J, U);
  }, [w]), lh = we((j, J) => (U) => {
    b?.(j.date, J, U);
  }, [b]), uh = we((j) => (J) => {
    const U = Number(J.target.value), Z = s.setMonth(s.startOfMonth(j), U);
    X(Z);
  }, [s, X]), dh = we((j) => (J) => {
    const U = Number(J.target.value), Z = s.setYear(s.startOfMonth(j), U);
    X(Z);
  }, [s, X]), { className: fh, style: ph } = Ht(() => ({
    className: [c[H.Root], t.className].filter(Boolean).join(" "),
    style: { ...P?.[H.Root], ...t.style }
  }), [c, t.className, t.style, P]), hh = NE(t), Ys = ke(null);
  nM(Ys, !!t.animate, {
    classNames: c,
    months: W,
    focused: V,
    dateLib: s
  });
  const mh = {
    dayPickerProps: t,
    selected: Ee,
    select: me,
    isSelected: fe,
    months: W,
    nextMonth: K,
    previousMonth: N,
    goToMonth: X,
    getModifiers: se,
    components: r,
    classNames: c,
    styles: P,
    labels: a,
    formatters: o
  };
  return M.createElement(
    Np.Provider,
    { value: mh },
    M.createElement(
      r.Root,
      { rootRef: t.animate ? Ys : void 0, className: fh, style: ph, dir: t.dir, id: t.id, lang: t.lang ?? i.code, nonce: t.nonce, title: t.title, role: t.role, "aria-label": t["aria-label"], "aria-labelledby": t["aria-labelledby"], ...hh },
      M.createElement(
        r.Months,
        { className: c[H.Months], style: P?.[H.Months] },
        !t.hideNavigation && !f && M.createElement(r.Nav, { "data-animated-nav": t.animate ? "true" : void 0, className: c[H.Nav], style: P?.[H.Nav], "aria-label": At(), onPreviousClick: wo, onNextClick: Co, previousMonth: N, nextMonth: K }),
        W.map((j, J) => M.createElement(
          r.Month,
          {
            "data-animated-month": t.animate ? "true" : void 0,
            className: c[H.Month],
            style: P?.[H.Month],
            // biome-ignore lint/suspicious/noArrayIndexKey: breaks animation
            key: J,
            displayIndex: J,
            calendarMonth: j
          },
          f === "around" && !t.hideNavigation && J === 0 && M.createElement(
            r.PreviousMonthButton,
            { type: "button", className: c[H.PreviousMonthButton], tabIndex: N ? void 0 : -1, "aria-disabled": N ? void 0 : !0, "aria-label": an(N), onClick: wo, "data-animated-button": t.animate ? "true" : void 0 },
            M.createElement(r.Chevron, { disabled: N ? void 0 : !0, className: c[H.Chevron], orientation: t.dir === "rtl" ? "right" : "left" })
          ),
          M.createElement(r.MonthCaption, { "data-animated-caption": t.animate ? "true" : void 0, className: c[H.MonthCaption], style: P?.[H.MonthCaption], calendarMonth: j, displayIndex: J }, u?.startsWith("dropdown") ? M.createElement(
            r.DropdownNav,
            { className: c[H.Dropdowns], style: P?.[H.Dropdowns] },
            (() => {
              const U = u === "dropdown" || u === "dropdown-months" ? M.createElement(r.MonthsDropdown, { key: "month", className: c[H.MonthsDropdown], "aria-label": Me(), classNames: c, components: r, disabled: !!t.disableNavigation, onChange: uh(j.date), options: jE(j.date, G, $, o, s), style: P?.[H.Dropdown], value: s.getMonth(j.date) }) : M.createElement("span", { key: "month" }, D(j.date, s)), Z = u === "dropdown" || u === "dropdown-years" ? M.createElement(r.YearsDropdown, { key: "year", className: c[H.YearsDropdown], "aria-label": nh(s.options), classNames: c, components: r, disabled: !!t.disableNavigation, onChange: dh(j.date), options: ZE(G, $, o, s, !!t.reverseYears), style: P?.[H.Dropdown], value: s.getYear(j.date) }) : M.createElement("span", { key: "year" }, L(j.date, s));
              return s.getMonthYearOrder() === "year-first" ? [Z, U] : [U, Z];
            })(),
            M.createElement("span", { role: "status", "aria-live": "polite", style: {
              border: 0,
              clip: "rect(0 0 0 0)",
              height: "1px",
              margin: "-1px",
              overflow: "hidden",
              padding: 0,
              position: "absolute",
              width: "1px",
              whiteSpace: "nowrap",
              wordWrap: "normal"
            } }, E(j.date, s.options, s))
          ) : M.createElement(r.CaptionLabel, { className: c[H.CaptionLabel], role: "status", "aria-live": "polite" }, E(j.date, s.options, s))),
          f === "around" && !t.hideNavigation && J === h - 1 && M.createElement(
            r.NextMonthButton,
            { type: "button", className: c[H.NextMonthButton], tabIndex: K ? void 0 : -1, "aria-disabled": K ? void 0 : !0, "aria-label": sn(K), onClick: Co, "data-animated-button": t.animate ? "true" : void 0 },
            M.createElement(r.Chevron, { disabled: K ? void 0 : !0, className: c[H.Chevron], orientation: t.dir === "rtl" ? "left" : "right" })
          ),
          J === h - 1 && f === "after" && !t.hideNavigation && M.createElement(r.Nav, { "data-animated-nav": t.animate ? "true" : void 0, className: c[H.Nav], style: P?.[H.Nav], "aria-label": At(), onPreviousClick: wo, onNextClick: Co, previousMonth: N, nextMonth: K }),
          M.createElement(
            r.MonthGrid,
            { role: "grid", "aria-multiselectable": d === "multiple" || d === "range", "aria-label": $e(j.date, s.options, s) || void 0, className: c[H.MonthGrid], style: P?.[H.MonthGrid] },
            !t.hideWeekdays && M.createElement(
              r.Weekdays,
              { "data-animated-weekdays": t.animate ? "true" : void 0, className: c[H.Weekdays], style: P?.[H.Weekdays] },
              x && M.createElement(r.WeekNumberHeader, { "aria-label": th(s.options), className: c[H.WeekNumberHeader], style: P?.[H.WeekNumberHeader], scope: "col" }, R()),
              rh.map((U) => M.createElement(r.Weekday, { "aria-label": Jp(U, s.options, s), className: c[H.Weekday], key: String(U), style: P?.[H.Weekday], scope: "col" }, I(U, s.options, s)))
            ),
            M.createElement(r.Weeks, { "data-animated-weeks": t.animate ? "true" : void 0, className: c[H.Weeks], style: P?.[H.Weeks] }, j.weeks.map((U) => M.createElement(
              r.Week,
              { className: c[H.Week], key: U.weekNumber, style: P?.[H.Week], week: U },
              x && M.createElement(r.WeekNumber, { week: U, style: P?.[H.WeekNumber], "aria-label": eh(U.weekNumber, {
                locale: i
              }), className: c[H.WeekNumber], scope: "row", role: "rowheader" }, O(U.weekNumber, s)),
              U.days.map((Z) => {
                const { date: _e } = Z, q = se(Z);
                if (q[ce.focused] = !q.hidden && !!V?.isEqualTo(Z), q[Be.selected] = fe?.(_e) || q.selected, yo(Ee)) {
                  const { from: So, to: xo } = Ee;
                  q[Be.range_start] = !!(So && xo && s.isSameDay(_e, So)), q[Be.range_end] = !!(So && xo && s.isSameDay(_e, xo)), q[Be.range_middle] = rt(Ee, _e, !0, s);
                }
                const vh = qE(q, P, t.modifiersStyles), gh = TE(q, c, t.modifiersClassNames), yh = !Hs && !q.hidden ? de(_e, q, s.options, s) : void 0;
                return M.createElement(r.Day, { key: `${Z.isoDate}_${Z.displayMonthId}`, day: Z, modifiers: q, className: gh.join(" "), style: vh, role: "gridcell", "aria-selected": q.selected || void 0, "aria-label": yh, "data-day": Z.isoDate, "data-month": Z.outside ? Z.dateMonthId : void 0, "data-selected": q.selected || void 0, "data-disabled": q.disabled || void 0, "data-hidden": q.hidden || void 0, "data-outside": Z.outside || void 0, "data-focused": q.focused || void 0, "data-today": q.today || void 0 }, !q.hidden && Hs ? M.createElement(r.DayButton, { className: c[H.DayButton], style: P?.[H.DayButton], type: "button", day: Z, modifiers: q, disabled: !q.focused && q.disabled || void 0, "aria-disabled": q.focused && q.disabled || void 0, tabIndex: te(Z) ? 0 : -1, "aria-label": oe(_e, q, s.options, s), onClick: oh(Z, q), onBlur: sh(Z, q), onFocus: ah(Z, q), onKeyDown: ih(Z, q), onMouseEnter: ch(Z, q), onMouseLeave: lh(Z, q) }, T(_e, s.options, s)) : !q.hidden && T(Z.date, s.options, s));
              })
            )))
          )
        ))
      ),
      t.footer && M.createElement(r.Footer, { className: c[H.Footer], style: P?.[H.Footer], role: "status", "aria-live": "polite" }, t.footer)
    )
  );
}
function ji(e, t, n, r = e !== void 0) {
  const [o, a] = Ie(t), s = r ? e : o, i = we(
    (c) => {
      r || a(c), n?.(c);
    },
    [r, n]
  );
  return [s, i];
}
function SM({
  value: e,
  setSelected: t,
  setOpen: n,
  required: r,
  ...o
}) {
  return /* @__PURE__ */ p(
    Kp,
    {
      mode: "single",
      className: "rdp",
      selected: e,
      onSelect: (a) => {
        t(a), n(!1);
      },
      required: r,
      ...o
    }
  );
}
function xM({
  draftRange: e,
  setDraftRange: t,
  setSelected: n,
  setOpen: r,
  required: o,
  disabled: a,
  ...s
}) {
  return /* @__PURE__ */ p(
    Kp,
    {
      mode: "range",
      className: "rdp",
      selected: e,
      onSelect: (i, c) => {
        const u = c, d = e?.from;
        if (e?.to || !d) {
          t({ from: u, to: void 0 });
          return;
        }
        if (u.getTime() < d.getTime()) {
          t({ from: u, to: void 0 });
          return;
        }
        const h = { from: d, to: u };
        t(h), n(h), r(!1);
      },
      required: o,
      excludeDisabled: !!a,
      ...s
    }
  );
}
function nk(e) {
  const {
    mode: t = "single",
    captionLayout: n = "label",
    placeholder: r,
    disabled: o,
    required: a,
    disabledPicker: s,
    clearable: i = !1,
    clearLabel: c = "Clear date"
  } = e, [u, d] = M.useState(!1), f = t === "range", h = Object.prototype.hasOwnProperty.call(e, "value"), m = e, g = e, [v, y] = f ? ji(
    m.value,
    m.defaultValue,
    m.onChange,
    h
  ) : ji(
    g.value,
    g.defaultValue,
    g.onChange,
    h
  );
  let w = r;
  w || (t === "single" ? w = "dd/mm/yyyy" : w = "dd/mm/yyyy - dd/mm/yyyy");
  const b = f ? v : void 0, C = f ? void 0 : v, [S, x] = M.useState(b);
  M.useEffect(() => {
    f && !u && x(b);
  }, [f, u, b]);
  const P = f ? b?.from && b?.to ? `${pt(b.from, "dd/MM/yyyy")} – ${pt(b.to, "dd/MM/yyyy")}` : w : C ? pt(C, "dd/MM/yyyy") : w;
  let E;
  if (f) {
    const D = {
      navLayout: "around",
      disabled: o,
      setOpen: d,
      setSelected: y,
      required: a,
      captionLayout: n,
      defaultMonth: b?.from ? new Date(b.from) : Date.now()
    };
    E = /* @__PURE__ */ p(
      xM,
      {
        value: b,
        draftRange: S,
        setDraftRange: x,
        ...D
      }
    );
  } else {
    const D = {
      navLayout: "around",
      disabled: o,
      setOpen: d,
      setSelected: y,
      required: a,
      captionLayout: n,
      defaultMonth: C ? new Date(C) : Date.now()
    };
    E = /* @__PURE__ */ p(SM, { value: C, ...D });
  }
  const T = f ? !!(b?.from || b?.to) : !!C;
  return /* @__PURE__ */ F(Ds, { open: u, onOpenChange: d, children: [
    /* @__PURE__ */ p(Ns, { children: /* @__PURE__ */ F("div", { className: "ui-date-control", children: [
      /* @__PURE__ */ F("div", { className: z("ui-date-trigger", { disabled: s }), children: [
        /* @__PURE__ */ p("input", { name: "date-input", readOnly: !0, className: "ui-date-input", value: P }),
        /* @__PURE__ */ p("div", { className: "icon", children: /* @__PURE__ */ p(be, { name: "calendar", strokeWidth: 1.25, size: 17 }) })
      ] }),
      i && T ? /* @__PURE__ */ p(
        Ze,
        {
          className: "date-clear-button",
          ariaLabel: c,
          quite: !0,
          icon: "x",
          iconOnly: !0,
          size: "S",
          onClick: (D) => {
            D?.preventDefault(), D?.stopPropagation(), f && x(void 0), y(void 0), d(!1);
          },
          children: c
        }
      ) : null
    ] }) }),
    /* @__PURE__ */ p(Os, { className: "ui-date-popover", align: "start", children: E })
  ] });
}
function rk({ className: e, currentPage: t, totalPages: n, onPageChange: r }) {
  const o = (a) => {
    a >= 1 && a <= n && r(a);
  };
  return /* @__PURE__ */ F("nav", { className: `pagination ${e || ""}`, "aria-label": "Pagination", children: [
    t === 1 ? null : /* @__PURE__ */ p(
      Ze,
      {
        icon: "chevronLeft",
        ariaLabel: "Previous page",
        quite: !0,
        onClick: () => o(t - 1)
      }
    ),
    /* @__PURE__ */ F("span", { children: [
      "Page ",
      t,
      " of ",
      n
    ] }),
    t === n ? null : /* @__PURE__ */ p(
      Ze,
      {
        icon: "chevronRight",
        ariaLabel: "Next page",
        quite: !0,
        onClick: () => o(t + 1)
      }
    )
  ] });
}
function jp() {
  const [e, t] = Ie(!1), n = we((o) => {
    t(o);
  }, []), r = we(() => {
    t((o) => o && !1);
  }, []);
  return {
    suppressInitialHighlight: e,
    handleOpenChange: n,
    releaseInitialHighlight: r
  };
}
const {
  Root: PM,
  Portal: EM,
  Trigger: MM,
  Value: kM,
  Icon: RM,
  Content: _M,
  Group: TM,
  Item: DM,
  Label: NM,
  Separator: qi,
  ItemText: OM,
  ItemIndicator: AM,
  Viewport: IM
} = w0, Xi = M.forwardRef(({ children: e, className: t, ...n }, r) => /* @__PURE__ */ F(DM, { className: z("select-item", t), ...n, ref: r, children: [
  /* @__PURE__ */ p(OM, { children: e }),
  /* @__PURE__ */ p(AM, { className: "select-item-indicator", children: /* @__PURE__ */ p(be, { name: "check", size: "S" }) })
] }));
function ok(e) {
  const {
    items: t,
    label: n,
    placeholder: r = "Select...",
    className: o = "",
    value: a,
    defaultValue: s,
    position: i,
    disabled: c,
    clearable: u = !1,
    clearLabel: d = "Clear selection",
    onOpenChange: f,
    onSelect: h
  } = e, m = "", g = M.useId(), [v, y] = M.useState(s), w = Et(), { suppressInitialHighlight: b, handleOpenChange: C, releaseInitialHighlight: S } = jp(), x = Object.prototype.hasOwnProperty.call(e, "value"), P = x ? a ?? m : v ?? m, E = Ht(() => {
    const R = [];
    let I = [];
    return Array.isArray(t) ? Array.isArray(t[0]) ? I = t : I = [t] : Object.entries(t).forEach(([L, _]) => {
      R.push(L), I.push(_);
    }), { menuItems: I, groups: R };
  }, [t]), T = (R) => {
    x || y(R), h?.(R === m ? void 0 : R);
  }, D = (R) => {
    R.preventDefault(), R.stopPropagation(), x || y(m), h?.(void 0);
  }, O = () => {
    const R = E.menuItems.map((I, L) => E.groups[L] ? /* @__PURE__ */ F(M.Fragment, { children: [
      /* @__PURE__ */ F(TM, { children: [
        /* @__PURE__ */ p(NM, { className: "select-label", children: E.groups[L] }),
        I.map((_) => /* @__PURE__ */ p(
          Xi,
          {
            value: _.value,
            disabled: _.disabled,
            children: /* @__PURE__ */ F("div", { className: "item-content", children: [
              _.icon && /* @__PURE__ */ p(be, { name: _.icon, size: "XS" }),
              /* @__PURE__ */ p("span", { children: _.key })
            ] })
          },
          _.value
        ))
      ] }),
      L < E.groups.length - 1 && /* @__PURE__ */ p(qi, { className: "select-separator" })
    ] }, `group-${E.groups[L]}`) : /* @__PURE__ */ F(M.Fragment, { children: [
      I.map((_) => /* @__PURE__ */ p(Xi, { value: _.value, disabled: _.disabled, children: /* @__PURE__ */ F("div", { className: "item-content", children: [
        _.icon && /* @__PURE__ */ p(be, { name: _.icon, size: "XS" }),
        /* @__PURE__ */ p("span", { children: _.key })
      ] }) }, _.value)),
      L < E.menuItems.length - 1 && /* @__PURE__ */ p(qi, { className: "select-separator" })
    ] }, `group-${L}`));
    return /* @__PURE__ */ p(ge, { children: R });
  };
  return /* @__PURE__ */ F("div", { className: z("ui-select", { [o]: o }), children: [
    n && /* @__PURE__ */ p("label", { className: "select-field-label", htmlFor: g, children: n }),
    /* @__PURE__ */ F(
      PM,
      {
        value: P,
        disabled: c,
        onOpenChange: (R) => {
          C(R), f?.(R);
        },
        onValueChange: T,
        children: [
          /* @__PURE__ */ F("div", { className: "select-control", children: [
            /* @__PURE__ */ F(MM, { id: g, className: "select-trigger", children: [
              /* @__PURE__ */ p(kM, { placeholder: r }),
              /* @__PURE__ */ p(RM, { className: "select-icon", children: /* @__PURE__ */ p(be, { name: "chevronDown", size: 15, color: "currentColor" }) })
            ] }),
            u && P ? /* @__PURE__ */ p(
              Ze,
              {
                className: "select-clear-button",
                ariaLabel: d,
                quite: !0,
                icon: "x",
                iconOnly: !0,
                size: "S",
                onClick: D
              }
            ) : null
          ] }),
          /* @__PURE__ */ p(EM, { container: w, children: /* @__PURE__ */ p(
            _M,
            {
              side: i,
              className: z("select-content", {
                "suppress-initial-highlight": b
              }),
              position: "popper",
              sideOffset: 4,
              onPointerMove: S,
              onKeyDown: S,
              children: /* @__PURE__ */ F(Rd, { className: "ScrollAreaRoot", type: "auto", children: [
                /* @__PURE__ */ p(IM, { asChild: !0, children: /* @__PURE__ */ p(_d, { className: "select-viewport", children: E.menuItems.length > 0 ? O() : null }) }),
                /* @__PURE__ */ p(
                  Qo,
                  {
                    className: "ScrollAreaScrollbar",
                    orientation: "vertical",
                    children: /* @__PURE__ */ p(Jo, { className: "ScrollAreaThumb" })
                  }
                )
              ] })
            }
          ) })
        ]
      }
    )
  ] });
}
function ak({ className: e = "", width: t = "100%" }) {
  return /* @__PURE__ */ p(
    "div",
    {
      className: z("ui-separator", { [e]: e }),
      style: { width: t }
    }
  );
}
function sk({
  id: e,
  name: t,
  label: n,
  ariaLabel: r,
  className: o,
  size: a = "M",
  value: s,
  defaultValue: i,
  disabled: c,
  onChange: u
}) {
  const d = M.useId(), f = e ?? d;
  return /* @__PURE__ */ F(
    "div",
    {
      className: z("ui-switch", `ui-switch-size--${a}`, o, {
        "ui-switch-disabled": c
      }),
      children: [
        /* @__PURE__ */ p(
          hf,
          {
            id: f,
            className: "ui-switch-root",
            name: t,
            "aria-label": r,
            checked: s,
            defaultChecked: i,
            disabled: c,
            onCheckedChange: u,
            children: /* @__PURE__ */ p(vf, { className: "ui-switch-thumb" })
          }
        ),
        n ? /* @__PURE__ */ p("label", { className: "ui-switch-label", htmlFor: f, children: n }) : null
      ]
    }
  );
}
function ik({
  data: e,
  columns: t,
  className: n,
  multiSelect: r,
  allowSelection: o = !1,
  render: a,
  onSelect: s
}) {
  const [i, c] = M.useState(/* @__PURE__ */ new Set());
  at(() => {
    c(/* @__PURE__ */ new Set());
  }, [e.length]);
  const u = (d, f) => {
    if (f || !o) return;
    const h = i;
    let m = new Set(h);
    r ? m.has(d) ? m.delete(d) : m.add(d) : m = h.has(d) ? /* @__PURE__ */ new Set() : /* @__PURE__ */ new Set([d]), c(m), s && s(Array.from(m).map((g) => e[g]));
  };
  return /* @__PURE__ */ p(
    "div",
    {
      className: z("ui-table-wrapper", n, {
        " disable-select": !o
      }),
      children: /* @__PURE__ */ F("table", { className: "ui-table", children: [
        /* @__PURE__ */ p("thead", { children: /* @__PURE__ */ p("tr", { children: t.map((d, f) => /* @__PURE__ */ p("th", { style: { width: d.width || "100%" }, children: /* @__PURE__ */ p("div", { children: d.header }) }, f)) }) }),
        /* @__PURE__ */ p("tbody", { children: e.map((d, f) => /* @__PURE__ */ p(
          "tr",
          {
            className: z({
              disabled: d.disabled,
              selected: i.has(f)
            }),
            tabIndex: o && !d.disabled ? 0 : void 0,
            "aria-selected": o ? i.has(f) : void 0,
            "aria-disabled": d.disabled || void 0,
            onClick: () => u(f, d.disabled),
            onKeyDown: (h) => {
              const m = h.target === h.currentTarget;
              !o || !m || (h.key === "Enter" || h.key === " ") && (h.preventDefault(), u(f, d.disabled));
            },
            children: t.map((h, m) => /* @__PURE__ */ p("td", { children: /* @__PURE__ */ p("div", { children: a ? a(h.key, d) : String(d[h.key]) }) }, m))
          },
          f
        )) })
      ] })
    }
  );
}
function ck({ icon: e, label: t, color: n, size: r = "M", className: o }) {
  return /* @__PURE__ */ F(
    "div",
    {
      className: z("ui-tag", {
        [`ui-tag-size--${r}`]: r,
        [o]: o
      }),
      style: {
        backgroundColor: n || "var(--gray-600)"
      },
      children: [
        e && /* @__PURE__ */ p(
          be,
          {
            className: z("btn-icon"),
            name: e,
            strokeWidth: 1.5,
            size: r,
            color: "#fff"
          }
        ),
        t
      ]
    }
  );
}
function lk({ text: e, size: t = "M", children: n, className: r = "" }) {
  return /* @__PURE__ */ p(
    "span",
    {
      className: z("ui-text", {
        [r]: r,
        [`ui-text-size--${t}`]: t
      }),
      children: n || e
    }
  );
}
function uk(e) {
  const { items: t, size: n = "M", disabled: r, className: o } = e, a = z("ui-accordion", `ui-accordion-size--${n}`, o), s = t.map((i) => /* @__PURE__ */ F(
    cm,
    {
      className: "ui-accordion-item",
      value: i.value,
      disabled: i.disabled,
      children: [
        /* @__PURE__ */ p(lm, { className: "ui-accordion-header", children: /* @__PURE__ */ F(um, { className: "ui-accordion-trigger", children: [
          i.title,
          /* @__PURE__ */ p(
            be,
            {
              className: "ui-accordion-chevron",
              name: "chevronDown",
              color: "currentColor"
            }
          )
        ] }) }),
        /* @__PURE__ */ p(dm, { className: "ui-accordion-content", children: /* @__PURE__ */ p("div", { className: "ui-accordion-body", children: i.content }) })
      ]
    },
    i.value
  ));
  return e.multiple ? /* @__PURE__ */ p(
    Xs,
    {
      type: "multiple",
      className: a,
      value: e.value,
      defaultValue: e.defaultValue,
      disabled: r,
      onValueChange: e.onChange,
      children: s
    }
  ) : /* @__PURE__ */ p(
    Xs,
    {
      type: "single",
      collapsible: !0,
      className: a,
      value: e.value,
      defaultValue: e.defaultValue,
      disabled: r,
      onValueChange: e.onChange,
      children: s
    }
  );
}
function dk({
  title: e,
  description: t,
  trigger: n,
  confirmLabel: r = "Confirm",
  cancelLabel: o = "Cancel",
  destructive: a,
  open: s,
  defaultOpen: i,
  className: c,
  onOpenChange: u,
  onConfirm: d,
  onCancel: f
}) {
  const h = Et();
  return /* @__PURE__ */ F(_v, { open: s, defaultOpen: i, onOpenChange: u, children: [
    n && /* @__PURE__ */ p(Tv, { asChild: !0, children: n }),
    /* @__PURE__ */ F(Dv, { container: h, children: [
      /* @__PURE__ */ p(Nv, { className: "ui-alert-dialog-overlay" }),
      /* @__PURE__ */ F(Ov, { className: z("ui-alert-dialog", c), children: [
        /* @__PURE__ */ p(Fv, { className: "ui-alert-dialog-title", children: e }),
        /* @__PURE__ */ p(Lv, { className: "ui-alert-dialog-description", children: t }),
        /* @__PURE__ */ F("div", { className: "ui-alert-dialog-footer", children: [
          /* @__PURE__ */ p(Iv, { asChild: !0, children: /* @__PURE__ */ p(Ze, { outline: !0, label: o, onClick: f }) }),
          /* @__PURE__ */ p(Av, { asChild: !0, children: /* @__PURE__ */ p(
            Ze,
            {
              variant: a ? "negative" : "accent",
              label: r,
              onClick: d
            }
          ) })
        ] })
      ] })
    ] })
  ] });
}
function fk({
  title: e,
  children: t,
  open: n,
  defaultOpen: r,
  disabled: o,
  className: a,
  onOpenChange: s
}) {
  return /* @__PURE__ */ F(
    oc,
    {
      className: z("ui-collapsible", a),
      open: n,
      defaultOpen: r,
      disabled: o,
      onOpenChange: s,
      children: [
        /* @__PURE__ */ F(ac, { className: "ui-collapsible-trigger", children: [
          /* @__PURE__ */ p(be, { className: "ui-collapsible-chevron", name: "chevronRight", color: "currentColor" }),
          e
        ] }),
        /* @__PURE__ */ p(sc, { className: "ui-collapsible-content", children: t })
      ]
    }
  );
}
function pk({ items: e, children: t, className: n, onSelect: r, onOpenChange: o }) {
  const a = Et();
  return /* @__PURE__ */ F(fb, { onOpenChange: o, children: [
    /* @__PURE__ */ p(pb, { asChild: !0, children: t }),
    /* @__PURE__ */ p(hb, { container: a, children: /* @__PURE__ */ p(
      mb,
      {
        className: z("ui-context-menu", "ui-floating", n),
        collisionPadding: 12,
        children: e.map((s, i) => s.type === "separator" ? /* @__PURE__ */ p(
          yb,
          {
            className: "ui-context-menu-separator"
          },
          i
        ) : s.type === "label" ? /* @__PURE__ */ p(
          vb,
          {
            className: "ui-context-menu-label",
            children: s.label
          },
          i
        ) : /* @__PURE__ */ F(
          gb,
          {
            className: z("ui-context-menu-item", {
              "ui-context-menu-item--destructive": s.destructive
            }),
            disabled: s.disabled,
            onSelect: () => r?.(s.value),
            children: [
              s.icon && /* @__PURE__ */ p(be, { name: s.icon, size: "XS", color: "currentColor" }),
              s.label
            ]
          },
          s.value
        ))
      }
    ) })
  ] });
}
function hk({
  content: e,
  children: t,
  side: n = "bottom",
  align: r = "center",
  openDelay: o = 400,
  closeDelay: a = 200,
  open: s,
  className: i,
  onOpenChange: c
}) {
  const u = Et();
  return /* @__PURE__ */ F(
    tw,
    {
      open: s,
      openDelay: o,
      closeDelay: a,
      onOpenChange: c,
      children: [
        /* @__PURE__ */ p(nw, { asChild: !0, children: t }),
        /* @__PURE__ */ p(rw, { container: u, children: /* @__PURE__ */ p(
          ow,
          {
            className: z("ui-hover-card", "ui-floating", i),
            side: n,
            align: r,
            sideOffset: 6,
            collisionPadding: 12,
            children: e
          }
        ) })
      ]
    }
  );
}
function mk({
  value: e,
  max: t = 100,
  label: n,
  ariaLabel: r,
  showValue: o,
  size: a = "M",
  variant: s = "info",
  className: i
}) {
  const c = t > 0 ? t : 100, u = t > 0 ? t : 0, d = e === void 0 ? null : Math.min(Math.max(e, 0), u), f = d === null ? null : Math.round(d / c * 100);
  return /* @__PURE__ */ F(
    "div",
    {
      className: z(
        "ui-progress",
        `ui-progress-size--${a}`,
        `ui-progress--${s}`,
        i
      ),
      children: [
        (n || o) && /* @__PURE__ */ F("div", { className: "ui-progress-header", children: [
          /* @__PURE__ */ p("span", { children: n }),
          o && f !== null && /* @__PURE__ */ F("span", { children: [
            f,
            "%"
          ] })
        ] }),
        /* @__PURE__ */ p(
          Ew,
          {
            className: "ui-progress-root",
            value: d,
            max: c,
            "aria-label": r ?? n ?? "Progress",
            children: /* @__PURE__ */ p(
              Mw,
              {
                className: "ui-progress-indicator",
                style: f === null ? void 0 : { width: `${f}%` }
              }
            )
          }
        )
      ]
    }
  );
}
function vk({
  children: e,
  height: t,
  maxHeight: n,
  horizontal: r,
  ariaLabel: o,
  className: a
}) {
  return /* @__PURE__ */ F(Rd, { className: z("ui-scroll-area", a), type: "auto", children: [
    /* @__PURE__ */ p(
      _d,
      {
        className: "ui-scroll-area-viewport",
        style: { height: t, maxHeight: n },
        tabIndex: 0,
        role: o ? "region" : void 0,
        "aria-label": o,
        children: e
      }
    ),
    /* @__PURE__ */ p(Qo, { className: "ui-scroll-area-bar", orientation: "vertical", children: /* @__PURE__ */ p(Jo, { className: "ui-scroll-area-thumb" }) }),
    r && /* @__PURE__ */ p(Qo, { className: "ui-scroll-area-bar", orientation: "horizontal", children: /* @__PURE__ */ p(Jo, { className: "ui-scroll-area-thumb" }) }),
    /* @__PURE__ */ p(Qw, {})
  ] });
}
function gk({
  value: e,
  defaultValue: t,
  min: n = 0,
  max: r = 100,
  step: o = 1,
  label: a,
  thumbLabels: s,
  showValue: i,
  formatValue: c = String,
  size: u = "M",
  orientation: d = "horizontal",
  disabled: f,
  name: h,
  className: m,
  onChange: g,
  onChangeEnd: v
}) {
  const [y, w] = M.useState(t ?? [n]), b = e ?? y;
  return /* @__PURE__ */ F(
    "div",
    {
      className: z("ui-slider", `ui-slider-size--${u}`, m, {
        "ui-slider-disabled": f,
        "ui-slider-vertical": d === "vertical"
      }),
      children: [
        (a || i) && /* @__PURE__ */ F("div", { className: "ui-slider-header", children: [
          /* @__PURE__ */ p("span", { children: a }),
          i && /* @__PURE__ */ p("span", { children: b.map(c).join(" – ") })
        ] }),
        /* @__PURE__ */ F(
          qd,
          {
            className: "ui-slider-root",
            value: b,
            min: n,
            max: r,
            step: o,
            orientation: d,
            disabled: f,
            name: h,
            onValueChange: (C) => {
              w(C), g?.(C);
            },
            onValueCommit: v,
            children: [
              /* @__PURE__ */ p(ef, { className: "ui-slider-track", children: /* @__PURE__ */ p(tf, { className: "ui-slider-range" }) }),
              b.map((C, S) => /* @__PURE__ */ p(
                cf,
                {
                  className: "ui-slider-thumb",
                  "aria-label": s?.[S] ?? a ?? "Value"
                },
                S
              ))
            ]
          }
        )
      ]
    }
  );
}
function yk({
  pressed: e,
  defaultPressed: t,
  label: n,
  ariaLabel: r,
  icon: o,
  size: a = "M",
  disabled: s,
  className: i,
  onChange: c
}) {
  return /* @__PURE__ */ F(
    vC,
    {
      className: z("ui-toggle", `ui-toggle-size--${a}`, i),
      pressed: e,
      defaultPressed: t,
      "aria-label": r,
      disabled: s,
      onPressedChange: c,
      children: [
        o && /* @__PURE__ */ p(be, { name: o, size: a, color: "currentColor" }),
        n
      ]
    }
  );
}
function bk(e) {
  const { items: t, size: n = "M", orientation: r = "horizontal", ariaLabel: o, disabled: a, className: s } = e, i = {
    className: z("ui-toggle-group", s),
    orientation: r,
    disabled: a,
    "aria-label": o
  }, c = t.map((u) => /* @__PURE__ */ F(
    qf,
    {
      className: z("ui-toggle", `ui-toggle-size--${n}`),
      value: u.value,
      "aria-label": u.ariaLabel,
      disabled: u.disabled,
      children: [
        u.icon && /* @__PURE__ */ p(be, { name: u.icon, size: n, color: "currentColor" }),
        u.label
      ]
    },
    u.value
  ));
  return e.multiple ? /* @__PURE__ */ p(
    kr,
    {
      type: "multiple",
      value: e.value,
      defaultValue: e.defaultValue,
      onValueChange: e.onChange,
      ...i,
      children: c
    }
  ) : /* @__PURE__ */ p(
    kr,
    {
      type: "single",
      value: e.value,
      defaultValue: e.defaultValue,
      onValueChange: e.onChange,
      ...i,
      children: c
    }
  );
}
function wk({
  content: e,
  children: t,
  side: n = "top",
  align: r = "center",
  delay: o = 300,
  open: a,
  defaultOpen: s,
  className: i,
  onOpenChange: c,
  ...u
}) {
  const d = Et();
  return /* @__PURE__ */ p(FC, { delayDuration: o, children: /* @__PURE__ */ F(LC, { open: a, defaultOpen: s, onOpenChange: c, children: [
    /* @__PURE__ */ p($C, { asChild: !0, ...u, children: t }),
    /* @__PURE__ */ p(WC, { container: d, children: /* @__PURE__ */ F(
      VC,
      {
        className: z("ui-tooltip", "ui-floating", i),
        side: n,
        align: r,
        sideOffset: 6,
        collisionPadding: 8,
        children: [
          e,
          /* @__PURE__ */ p(BC, { className: "ui-tooltip-arrow" })
        ]
      }
    ) })
  ] }) });
}
const FM = M.forwardRef(
  ({ children: e, className: t = "", ...n }, r) => {
    if (!e)
      return console.warn("Card component should have children"), null;
    Array.isArray(e) || (console.warn("Card component should have multiple children"), e = [e]);
    const o = e.find(
      (s) => M.isValidElement(s) && s.type.displayName === "CardHeader"
    ), a = e.find(
      (s) => M.isValidElement(s) && s.type.displayName === "CardContent"
    );
    return o || console.warn("Card component should have a CardHeader component as its child"), /* @__PURE__ */ F(
      "div",
      {
        className: z("ui-card", {
          [t]: t
        }),
        ref: r,
        ...n,
        children: [
          o,
          a
        ]
      }
    );
  }
);
function qp({ children: e }) {
  return /* @__PURE__ */ p("div", { className: "ui-card-header", children: e });
}
qp.displayName = "CardHeader";
function Xp({ children: e }) {
  return /* @__PURE__ */ p("div", { className: "ui-card-content", children: e });
}
Xp.displayName = "CardContent";
const Ck = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Card: FM,
  Content: Xp,
  Header: qp
}, Symbol.toStringTag, { value: "Module" })), Zp = M.createContext(null);
function Qp() {
  const e = M.useContext(Zp);
  if (!e)
    throw new Error("Dropdown components must be used inside <Dropdown>");
  return e;
}
function LM({ open: e, onOpenChange: t, onSelect: n, children: r }) {
  const { suppressInitialHighlight: o, handleOpenChange: a, releaseInitialHighlight: s } = jp(), i = M.useMemo(
    () => ({ onSelect: n, suppressInitialHighlight: o, releaseInitialHighlight: s }),
    [n, s, o]
  );
  return /* @__PURE__ */ p(Zp.Provider, { value: i, children: /* @__PURE__ */ p(
    Hb,
    {
      open: e,
      onOpenChange: (c) => {
        a(c), t?.(c);
      },
      children: r
    }
  ) });
}
function $M({ children: e }) {
  return /* @__PURE__ */ p(Yb, { asChild: !0, className: "dropdown-trigger", children: e });
}
function WM({
  children: e,
  className: t,
  side: n = "bottom",
  align: r,
  sideOffset: o = 4
}) {
  const a = Et(), { suppressInitialHighlight: s, releaseInitialHighlight: i } = Qp();
  return /* @__PURE__ */ p(Gb, { container: a, children: /* @__PURE__ */ p(
    Ub,
    {
      className: z("dropdown-content", t, {
        "suppress-initial-highlight": s
      }),
      side: n,
      align: r,
      sideOffset: o,
      collisionPadding: 12,
      onPointerMove: i,
      onKeyDown: i,
      children: e
    }
  ) });
}
function VM({ value: e, className: t, onSelect: n, ...r }) {
  const { onSelect: o } = Qp();
  return /* @__PURE__ */ p(
    zb,
    {
      ...r,
      className: z("dropdown-item", t),
      onSelect: (a) => {
        n?.(a), o?.(e);
      }
    }
  );
}
function BM({ className: e }) {
  return /* @__PURE__ */ p(Kb, { className: z("dropdown-separator", e) });
}
const Sk = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Content: WM,
  Dropdown: LM,
  Item: VM,
  Separator: BM,
  Trigger: $M
}, Symbol.toStringTag, { value: "Module" })), xk = M.forwardRef(
  ({ children: e, className: t, rowSpan: n, colSpan: r, style: o }, a) => /* @__PURE__ */ p(
    "div",
    {
      ref: a,
      className: z("ui-grid-item", t || ""),
      style: {
        ...o,
        gridColumn: r ? `span ${r}` : void 0,
        gridRow: n ? `span ${n}` : void 0
      },
      children: e
    }
  )
), Pk = ({
  children: e,
  className: t = "",
  type: n = "default",
  rGap: r,
  cGap: o
}) => /* @__PURE__ */ p(
  "div",
  {
    className: z("ui-grid", { [t]: !!t }),
    style: { gridRowGap: r, gridColumnGap: o },
    children: e
  }
);
function HM(e, t) {
  return vp[e]?.value?.[t] || e;
}
const Ek = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getColorFromUITheme: HM
}, Symbol.toStringTag, { value: "Module" }));
export {
  uk as Accordion,
  dk as AlertDialog,
  XM as Avatar,
  Ze as Button,
  Ck as Card,
  Xp as CardContent,
  qp as CardHeader,
  FM as CardRoot,
  ZM as Checkbox,
  fk as Collapsible,
  ek as ColorPicker,
  Ek as ColorUtils,
  tk as Container,
  pk as ContextMenu,
  nk as DatePicker,
  jM as Dialog,
  dp as DialogContainer,
  nx as DialogRoot,
  Sk as Dropdown,
  WM as DropdownContent,
  VM as DropdownItem,
  LM as DropdownRoot,
  BM as DropdownSeparator,
  $M as DropdownTrigger,
  Pk as Grid,
  xk as GridItem,
  hk as HoverCard,
  be as Icon,
  ZS as Loader,
  rk as Pagination,
  QM as Popover,
  Os as PopoverContent,
  Ds as PopoverRoot,
  Ns as PopoverTrigger,
  mk as Progress,
  JM as Radio,
  Cx as RadioGroup,
  vk as ScrollArea,
  ok as Select,
  ak as Separator,
  gk as Slider,
  sk as Switch,
  ik as Table,
  Sx as Tabs,
  ck as Tag,
  lk as Text,
  xx as TextField,
  tx as ToastProvider,
  yk as Toggle,
  bk as ToggleGroup,
  wk as Tooltip,
  qM as UIProvider,
  Rs as useDialogContext,
  KM as useToast
};
