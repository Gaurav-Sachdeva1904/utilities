import { jsx as f, Fragment as ve, jsxs as A } from "react/jsx-runtime";
import * as l from "react";
import M, { useState as De, useLayoutEffect as Tr, forwardRef as Na, createElement as Go, useRef as ke, useEffect as at, useCallback as we, useMemo as Ht, createContext as wh, useContext as Ch } from "react";
import * as Qt from "react-dom";
import { createPortal as Sh } from "react-dom";
function xh(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Eo = { exports: {} };
var Us;
function Eh() {
  return Us || (Us = 1, (function(e) {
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
  })(Eo)), Eo.exports;
}
var Ph = Eh();
const Y = /* @__PURE__ */ xh(Ph);
function zs(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
function Mh(...e) {
  return (t) => {
    let n = !1;
    const r = e.map((o) => {
      const a = zs(o, t);
      return !n && typeof a == "function" && (n = !0), a;
    });
    if (n)
      return () => {
        for (let o = 0; o < r.length; o++) {
          const a = r[o];
          typeof a == "function" ? a() : zs(e[o], null);
        }
      };
  };
}
function B(...e) {
  return l.useCallback(Mh(...e), e);
}
// @__NO_SIDE_EFFECTS__
function Rt(e) {
  const t = l.forwardRef((n, r) => {
    let { children: o, ...a } = n, s = null, i = !1;
    const c = [];
    Ks(o) && typeof Hn == "function" && (o = Hn(o._payload)), l.Children.forEach(o, (h) => {
      if (Nh(h)) {
        i = !0;
        const m = h;
        let g = "child" in m.props ? m.props.child : m.props.children;
        Ks(g) && typeof Hn == "function" && (g = Hn(g._payload)), s = Rh(m, g), c.push(s?.props?.children);
      } else
        c.push(h);
    }), s ? s = l.cloneElement(s, void 0, c) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !i && l.Children.count(o) === 1 && l.isValidElement(o) && (s = o)
    );
    const u = s ? Th(s) : void 0, d = B(r, u);
    if (!s) {
      if (o || o === 0)
        throw new Error(
          i ? Ih(e) : Ah(e)
        );
      return o;
    }
    const p = _h(a, s.props ?? {});
    return s.type !== l.Fragment && (p.ref = r ? d : u), l.cloneElement(s, p);
  });
  return t.displayName = `${e}.Slot`, t;
}
var Qi = /* @__PURE__ */ Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function kh(e) {
  const t = (n) => "child" in n ? n.children(n.child) : n.children;
  return t.displayName = `${e}.Slottable`, t.__radixId = Qi, t;
}
var Rh = (e, t) => {
  if ("child" in e.props) {
    const n = e.props.child;
    return l.isValidElement(n) ? l.cloneElement(n, void 0, e.props.children(n.props.children)) : null;
  }
  return l.isValidElement(t) ? t : null;
};
function _h(e, t) {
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
function Th(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
  return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
function Nh(e) {
  return l.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Qi;
}
var Dh = /* @__PURE__ */ Symbol.for("react.lazy");
function Ks(e) {
  return e != null && typeof e == "object" && "$$typeof" in e && e.$$typeof === Dh && "_payload" in e && Oh(e._payload);
}
function Oh(e) {
  return typeof e == "object" && e !== null && "then" in e;
}
var Ah = (e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, Ih = (e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, Hn = l[" use ".trim().toString()], Fh = [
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
], I = Fh.reduce((e, t) => {
  const n = /* @__PURE__ */ Rt(`Primitive.${t}`), r = l.forwardRef((o, a) => {
    const { asChild: s, ...i } = o, c = s ? n : t;
    return typeof window < "u" && (window[/* @__PURE__ */ Symbol.for("radix-ui")] = !0), /* @__PURE__ */ f(c, { ...i, ref: a });
  });
  return r.displayName = `Primitive.${t}`, { ...e, [t]: r };
}, {});
function Da(e, t) {
  e && Qt.flushSync(() => e.dispatchEvent(t));
}
var Ji = Object.freeze({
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
}), Lh = "VisuallyHidden", Nr = l.forwardRef(
  (e, t) => /* @__PURE__ */ f(
    I.span,
    {
      ...e,
      ref: t,
      style: { ...Ji, ...e.style }
    }
  )
);
Nr.displayName = Lh;
var $h = Nr;
function ae(e, t = []) {
  let n = [];
  function r(a, s) {
    const i = l.createContext(s);
    i.displayName = a + "Context";
    const c = n.length;
    n = [...n, s];
    const u = (p) => {
      const { scope: h, children: m, ...g } = p, v = h?.[e]?.[c] || i, y = l.useMemo(() => g, Object.values(g));
      return /* @__PURE__ */ f(v.Provider, { value: y, children: m });
    };
    u.displayName = a + "Provider";
    function d(p, h) {
      const m = h?.[e]?.[c] || i, g = l.useContext(m);
      if (g) return g;
      if (s !== void 0) return s;
      throw new Error(`\`${p}\` must be used within \`${a}\``);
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
  return o.scopeName = e, [r, Wh(o, ...t)];
}
function Wh(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const n = () => {
    const r = e.map((o) => ({
      useScope: o(),
      scopeName: o.scopeName
    }));
    return function(a) {
      const s = r.reduce((i, { useScope: c, scopeName: u }) => {
        const p = c(a)[`__scope${u}`];
        return { ...i, ...p };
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
    return /* @__PURE__ */ f(o, { scope: y, itemMap: C, collectionRef: b, children: w });
  };
  s.displayName = t;
  const i = e + "CollectionSlot", c = /* @__PURE__ */ Rt(i), u = l.forwardRef(
    (v, y) => {
      const { scope: w, children: b } = v, C = a(i, w), S = B(y, C.collectionRef);
      return /* @__PURE__ */ f(c, { ref: S, children: b });
    }
  );
  u.displayName = i;
  const d = e + "CollectionItemSlot", p = "data-radix-collection-item", h = /* @__PURE__ */ Rt(d), m = l.forwardRef(
    (v, y) => {
      const { scope: w, children: b, ...C } = v, S = l.useRef(null), x = B(y, S), E = a(d, w);
      return l.useEffect(() => (E.itemMap.set(S, { ref: S, ...C }), () => {
        E.itemMap.delete(S);
      })), /* @__PURE__ */ f(h, { [p]: "", ref: x, children: b });
    }
  );
  m.displayName = d;
  function g(v) {
    const y = a(e + "CollectionConsumer", v);
    return l.useCallback(() => {
      const b = y.collectionRef.current;
      if (!b) return [];
      const C = Array.from(b.querySelectorAll(`[${p}]`));
      return Array.from(y.itemMap.values()).sort(
        (E, P) => C.indexOf(E.ref.current) - C.indexOf(P.ref.current)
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
}, js = l[" useEffectEvent ".trim().toString()], qs = l[" useInsertionEffect ".trim().toString()];
function Vh(e) {
  if (typeof js == "function")
    return js(e);
  const t = l.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof qs == "function" ? qs(() => {
    t.current = e;
  }) : ue(() => {
    t.current = e;
  }), l.useMemo(() => ((...n) => t.current?.(...n)), []);
}
var Bh = l[" useInsertionEffect ".trim().toString()] || ue;
function pe({
  prop: e,
  defaultProp: t,
  onChange: n = () => {
  },
  caller: r
}) {
  const [o, a, s] = Hh({
    defaultProp: t,
    onChange: n
  }), i = e !== void 0, c = i ? e : o;
  {
    const d = l.useRef(e !== void 0);
    l.useEffect(() => {
      const p = d.current;
      p !== i && console.warn(
        `${r} is changing from ${p ? "controlled" : "uncontrolled"} to ${i ? "controlled" : "uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`
      ), d.current = i;
    }, [i, r]);
  }
  const u = l.useCallback(
    (d) => {
      if (i) {
        const p = Yh(d) ? d(e) : d;
        p !== e && s.current?.(p);
      } else
        a(d);
    },
    [i, e, a, s]
  );
  return [c, u];
}
function Hh({
  defaultProp: e,
  onChange: t
}) {
  const [n, r] = l.useState(e), o = l.useRef(n), a = l.useRef(t);
  return Bh(() => {
    a.current = t;
  }, [t]), l.useEffect(() => {
    o.current !== n && (a.current?.(n), o.current = n);
  }, [n, o]), [n, r, a];
}
function Yh(e) {
  return typeof e == "function";
}
function Gh(e, t) {
  return l.useReducer((n, r) => t[n][r] ?? n, e);
}
var ie = (e) => {
  const { present: t, children: n } = e, r = Uh(t), o = typeof n == "function" ? n({ present: r.isPresent }) : l.Children.only(n), a = zh(r.ref, Kh(o));
  return typeof n == "function" || r.isPresent ? l.cloneElement(o, { ref: a }) : null;
};
ie.displayName = "Presence";
function Uh(e) {
  const [t, n] = l.useState(), r = l.useRef(null), o = l.useRef(e), a = l.useRef("none"), s = e ? "mounted" : "unmounted", [i, c] = Gh(s, {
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
      const d = t.ownerDocument.defaultView ?? window, p = (m) => {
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
      return t.addEventListener("animationstart", h), t.addEventListener("animationcancel", p), t.addEventListener("animationend", p), () => {
        d.clearTimeout(u), t.removeEventListener("animationstart", h), t.removeEventListener("animationcancel", p), t.removeEventListener("animationend", p);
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
function Xs(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
function zh(...e) {
  const t = l.useRef(e);
  return t.current = e, l.useCallback((n) => {
    const r = t.current;
    let o = !1;
    const a = r.map((s) => {
      const i = Xs(s, n);
      return !o && typeof i == "function" && (o = !0), i;
    });
    if (o)
      return () => {
        for (let s = 0; s < a.length; s++) {
          const i = a[s];
          typeof i == "function" ? i() : Xs(r[s], null);
        }
      };
  }, []);
}
function Yn(e) {
  return e?.animationName || "none";
}
function Kh(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
  return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
var jh = l[" useId ".trim().toString()] || (() => {
}), qh = 0;
function Re(e) {
  const [t, n] = l.useState(jh());
  return ue(() => {
    n((r) => r ?? String(qh++));
  }, [e]), t ? `radix-${t}` : "";
}
var Dr = "Collapsible", [Xh, ec] = ae(Dr), [Zh, Oa] = Xh(Dr), tc = l.forwardRef(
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
      caller: Dr
    });
    return /* @__PURE__ */ f(
      Zh,
      {
        scope: n,
        disabled: a,
        contentId: Re(),
        open: c,
        onOpenToggle: l.useCallback(() => u((d) => !d), [u]),
        children: /* @__PURE__ */ f(
          I.div,
          {
            "data-state": Ia(c),
            "data-disabled": a ? "" : void 0,
            ...i,
            ref: t
          }
        )
      }
    );
  }
);
tc.displayName = Dr;
var nc = "CollapsibleTrigger", rc = l.forwardRef(
  (e, t) => {
    const { __scopeCollapsible: n, ...r } = e, o = Oa(nc, n);
    return /* @__PURE__ */ f(
      I.button,
      {
        type: "button",
        "aria-controls": o.open ? o.contentId : void 0,
        "aria-expanded": o.open || !1,
        "data-state": Ia(o.open),
        "data-disabled": o.disabled ? "" : void 0,
        disabled: o.disabled,
        ...r,
        ref: t,
        onClick: k(e.onClick, o.onOpenToggle)
      }
    );
  }
);
rc.displayName = nc;
var Aa = "CollapsibleContent", oc = l.forwardRef(
  (e, t) => {
    const { forceMount: n, ...r } = e, o = Oa(Aa, e.__scopeCollapsible);
    return /* @__PURE__ */ f(ie, { present: n || o.open, children: ({ present: a }) => /* @__PURE__ */ f(Qh, { ...r, ref: t, present: a }) });
  }
);
oc.displayName = Aa;
var Qh = l.forwardRef((e, t) => {
  const { __scopeCollapsible: n, present: r, children: o, ...a } = e, s = Oa(Aa, n), [i, c] = l.useState(r), u = l.useRef(null), d = B(t, u), p = l.useRef(0), h = p.current, m = l.useRef(0), g = m.current, v = s.open || i, y = l.useRef(v), w = l.useRef(void 0);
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
      p.current = C.height, m.current = C.width, y.current || (b.style.transitionDuration = w.current.transitionDuration, b.style.animationName = w.current.animationName), c(r);
    }
  }, [s.open, r]), /* @__PURE__ */ f(
    I.div,
    {
      "data-state": Ia(s.open),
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
function Ia(e) {
  return e ? "open" : "closed";
}
var ac = tc, sc = rc, ic = oc, Jh = l.createContext(void 0);
function ct(e) {
  const t = l.useContext(Jh);
  return e || t || "ltr";
}
var Ue = "Accordion", em = ["Home", "End", "ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"], [Fa, tm, nm] = Jt(Ue), [Or] = ae(Ue, [
  nm,
  ec
]), La = ec(), cc = l.forwardRef(
  (e, t) => {
    const { type: n, ...r } = e, o = r, a = r;
    return /* @__PURE__ */ f(Fa.Provider, { scope: e.__scopeAccordion, children: n === "multiple" ? /* @__PURE__ */ f(sm, { ...a, ref: t }) : /* @__PURE__ */ f(am, { ...o, ref: t }) });
  }
);
cc.displayName = Ue;
var [lc, rm] = Or(Ue), [uc, om] = Or(
  Ue,
  { collapsible: !1 }
), am = l.forwardRef(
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
      caller: Ue
    });
    return /* @__PURE__ */ f(
      lc,
      {
        scope: e.__scopeAccordion,
        value: l.useMemo(() => i ? [i] : [], [i]),
        onItemOpen: c,
        onItemClose: l.useCallback(() => a && c(""), [a, c]),
        children: /* @__PURE__ */ f(uc, { scope: e.__scopeAccordion, collapsible: a, children: /* @__PURE__ */ f(dc, { ...s, ref: t }) })
      }
    );
  }
), sm = l.forwardRef((e, t) => {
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
    caller: Ue
  }), c = l.useCallback(
    (d) => i((p = []) => [...p, d]),
    [i]
  ), u = l.useCallback(
    (d) => i((p = []) => p.filter((h) => h !== d)),
    [i]
  );
  return /* @__PURE__ */ f(
    lc,
    {
      scope: e.__scopeAccordion,
      value: s,
      onItemOpen: c,
      onItemClose: u,
      children: /* @__PURE__ */ f(uc, { scope: e.__scopeAccordion, collapsible: !0, children: /* @__PURE__ */ f(dc, { ...a, ref: t }) })
    }
  );
}), [im, Ar] = Or(Ue), dc = l.forwardRef(
  (e, t) => {
    const { __scopeAccordion: n, disabled: r, dir: o, orientation: a = "vertical", ...s } = e, i = l.useRef(null), c = B(i, t), u = tm(n), p = ct(o) === "ltr", h = k(e.onKeyDown, (m) => {
      if (!em.includes(m.key)) return;
      const g = m.target, v = u().filter((T) => !T.ref.current?.disabled), y = v.findIndex((T) => T.ref.current === g), w = v.length;
      if (y === -1) return;
      m.preventDefault();
      let b = y;
      const C = 0, S = w - 1, x = () => {
        b = y + 1, b > S && (b = C);
      }, E = () => {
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
          a === "horizontal" && (p ? x() : E());
          break;
        case "ArrowDown":
          a === "vertical" && x();
          break;
        case "ArrowLeft":
          a === "horizontal" && (p ? E() : x());
          break;
        case "ArrowUp":
          a === "vertical" && E();
          break;
      }
      const P = b % w;
      v[P].ref.current?.focus();
    });
    return /* @__PURE__ */ f(
      im,
      {
        scope: n,
        disabled: r,
        direction: o,
        orientation: a,
        children: /* @__PURE__ */ f(Fa.Slot, { scope: n, children: /* @__PURE__ */ f(
          I.div,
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
), or = "AccordionItem", [cm, $a] = Or(or), fc = l.forwardRef(
  (e, t) => {
    const { __scopeAccordion: n, value: r, ...o } = e, a = Ar(or, n), s = rm(or, n), i = La(n), c = Re(), u = r && s.value.includes(r) || !1, d = a.disabled || e.disabled;
    return /* @__PURE__ */ f(
      cm,
      {
        scope: n,
        open: u,
        disabled: d,
        triggerId: c,
        children: /* @__PURE__ */ f(
          ac,
          {
            "data-orientation": a.orientation,
            "data-state": yc(u),
            ...i,
            ...o,
            ref: t,
            disabled: d,
            open: u,
            onOpenChange: (p) => {
              p ? s.onItemOpen(r) : s.onItemClose(r);
            }
          }
        )
      }
    );
  }
);
fc.displayName = or;
var pc = "AccordionHeader", hc = l.forwardRef(
  (e, t) => {
    const { __scopeAccordion: n, ...r } = e, o = Ar(Ue, n), a = $a(pc, n);
    return /* @__PURE__ */ f(
      I.h3,
      {
        "data-orientation": o.orientation,
        "data-state": yc(a.open),
        "data-disabled": a.disabled ? "" : void 0,
        ...r,
        ref: t
      }
    );
  }
);
hc.displayName = pc;
var Uo = "AccordionTrigger", mc = l.forwardRef(
  (e, t) => {
    const { __scopeAccordion: n, ...r } = e, o = Ar(Ue, n), a = $a(Uo, n), s = om(Uo, n), i = La(n);
    return /* @__PURE__ */ f(Fa.ItemSlot, { scope: n, children: /* @__PURE__ */ f(
      sc,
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
mc.displayName = Uo;
var vc = "AccordionContent", gc = l.forwardRef(
  (e, t) => {
    const { __scopeAccordion: n, ...r } = e, o = Ar(Ue, n), a = $a(vc, n), s = La(n);
    return /* @__PURE__ */ f(
      ic,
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
gc.displayName = vc;
function yc(e) {
  return e ? "open" : "closed";
}
var Zs = cc, lm = fc, um = hc, dm = mc, fm = gc;
function le(e) {
  const t = l.useRef(e);
  return l.useEffect(() => {
    t.current = e;
  }), l.useMemo(() => ((...n) => t.current?.(...n)), []);
}
var pm = "DismissableLayer", zo = "dismissableLayer.update", hm = "dismissableLayer.pointerDownOutside", mm = "dismissableLayer.focusOutside", Qs, Wa = l.createContext({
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
    } = e, d = l.useContext(Wa), [p, h] = l.useState(null), m = p?.ownerDocument ?? globalThis?.document, [, g] = l.useState({}), v = B(t, h), y = Array.from(d.layers), [w] = [...d.layersWithOutsidePointerEventsDisabled].slice(-1), b = y.indexOf(w), C = p ? y.indexOf(p) : -1, S = d.layersWithOutsidePointerEventsDisabled.size > 0, x = C >= b, E = l.useRef(!1), P = ym(
      (R) => {
        const F = R.target;
        if (!(F instanceof Node))
          return;
        const L = [...d.branches].some(
          (_) => _.contains(F)
        );
        !x || L || (a?.(R), i?.(R), R.defaultPrevented || c?.());
      },
      {
        ownerDocument: m,
        deferPointerDownOutside: r,
        isDeferredPointerDownOutsideRef: E,
        dismissableSurfaces: d.dismissableSurfaces
      }
    ), T = bm((R) => {
      if (r && E.current)
        return;
      const F = R.target;
      [...d.branches].some((_) => _.contains(F)) || (s?.(R), i?.(R), R.defaultPrevented || c?.());
    }, m), N = p ? C === y.length - 1 : !1, O = Vh((R) => {
      R.key === "Escape" && (o?.(R), !R.defaultPrevented && c && (R.preventDefault(), c()));
    });
    return l.useEffect(() => {
      if (N)
        return m.addEventListener("keydown", O, { capture: !0 }), () => m.removeEventListener("keydown", O, { capture: !0 });
    }, [m, N]), l.useEffect(() => {
      if (p)
        return n && (d.layersWithOutsidePointerEventsDisabled.size === 0 && (Qs = m.body.style.pointerEvents, m.body.style.pointerEvents = "none"), d.layersWithOutsidePointerEventsDisabled.add(p)), d.layers.add(p), Js(), () => {
          n && (d.layersWithOutsidePointerEventsDisabled.delete(p), d.layersWithOutsidePointerEventsDisabled.size === 0 && (m.body.style.pointerEvents = Qs));
        };
    }, [p, m, n, d]), l.useEffect(() => () => {
      p && (d.layers.delete(p), d.layersWithOutsidePointerEventsDisabled.delete(p), Js());
    }, [p, d]), l.useEffect(() => {
      const R = () => g({});
      return document.addEventListener(zo, R), () => document.removeEventListener(zo, R);
    }, []), /* @__PURE__ */ f(
      I.div,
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
          P.onPointerDownCapture
        )
      }
    );
  }
);
yt.displayName = pm;
var vm = "DismissableLayerBranch", bc = l.forwardRef((e, t) => {
  const n = l.useContext(Wa), r = l.useRef(null), o = B(t, r);
  return l.useEffect(() => {
    const a = r.current;
    if (a)
      return n.branches.add(a), () => {
        n.branches.delete(a);
      };
  }, [n.branches]), /* @__PURE__ */ f(I.div, { ...e, ref: o });
});
bc.displayName = vm;
function gm() {
  const e = l.useContext(Wa), [t, n] = l.useState(null);
  return l.useEffect(() => {
    if (t)
      return e.dismissableSurfaces.add(t), () => {
        e.dismissableSurfaces.delete(t);
      };
  }, [t, e.dismissableSurfaces]), n;
}
function ym(e, t) {
  const {
    ownerDocument: n = globalThis?.document,
    deferPointerDownOutside: r = !1,
    isDeferredPointerDownOutsideRef: o,
    dismissableSurfaces: a
  } = t, s = le(e), i = l.useRef(!1), c = l.useRef(!1), u = l.useRef(/* @__PURE__ */ new Map()), d = l.useRef(() => {
  });
  return l.useEffect(() => {
    function p() {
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
          p(), x || wc(
            hm,
            s,
            S,
            { discrete: !0 }
          );
        };
        const S = { originalEvent: b };
        c.current = !0, o.current = r && b.button === 0, u.current.clear(), !r || b.button !== 0 ? C() : (n.removeEventListener("click", d.current), d.current = C, n.addEventListener("click", d.current, { once: !0 }));
      } else
        n.removeEventListener("click", d.current), p();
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
function bm(e, t = globalThis?.document) {
  const n = le(e), r = l.useRef(!1);
  return l.useEffect(() => {
    const o = (a) => {
      a.target && !r.current && wc(mm, n, { originalEvent: a }, {
        discrete: !1
      });
    };
    return t.addEventListener("focusin", o), () => t.removeEventListener("focusin", o);
  }, [t, n]), {
    onFocusCapture: () => r.current = !0,
    onBlurCapture: () => r.current = !1
  };
}
function Js() {
  const e = new CustomEvent(zo);
  document.dispatchEvent(e);
}
function wc(e, t, n, { discrete: r }) {
  const o = n.originalEvent.target, a = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: n });
  t && o.addEventListener(e, t, { once: !0 }), r ? Da(o, a) : o.dispatchEvent(a);
}
var wm = yt, Cm = bc, Po = "focusScope.autoFocusOnMount", Mo = "focusScope.autoFocusOnUnmount", ei = { bubbles: !1, cancelable: !0 }, Sm = "FocusScope", En = l.forwardRef((e, t) => {
  const {
    loop: n = !1,
    trapped: r = !1,
    onMountAutoFocus: o,
    onUnmountAutoFocus: a,
    ...s
  } = e, [i, c] = l.useState(null), u = le(o), d = le(a), p = l.useRef(null), h = B(t, c), m = l.useRef({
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
        i.contains(S) ? p.current = S : ft(p.current, { select: !0 });
      }, y = function(C) {
        if (m.paused || !i) return;
        const S = C.relatedTarget;
        S !== null && (i.contains(S) || ft(p.current, { select: !0 }));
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
      ni.add(m);
      const v = document.activeElement;
      if (!i.contains(v)) {
        const w = new CustomEvent(Po, ei);
        i.addEventListener(Po, u), i.dispatchEvent(w), w.defaultPrevented || (xm(Rm(Cc(i)), { select: !0 }), document.activeElement === v && ft(i));
      }
      return () => {
        i.removeEventListener(Po, u), setTimeout(() => {
          const w = new CustomEvent(Mo, ei);
          i.addEventListener(Mo, d), i.dispatchEvent(w), w.defaultPrevented || ft(v ?? document.body, { select: !0 }), i.removeEventListener(Mo, d), ni.remove(m);
        }, 0);
      };
    }
  }, [i, u, d, m]);
  const g = l.useCallback(
    (v) => {
      if (!n && !r || m.paused) return;
      const y = v.key === "Tab" && !v.altKey && !v.ctrlKey && !v.metaKey, w = document.activeElement;
      if (y && w) {
        const b = v.currentTarget, [C, S] = Em(b);
        C && S ? !v.shiftKey && w === S ? (v.preventDefault(), n && ft(C, { select: !0 })) : v.shiftKey && w === C && (v.preventDefault(), n && ft(S, { select: !0 })) : w === b && v.preventDefault();
      }
    },
    [n, r, m.paused]
  );
  return /* @__PURE__ */ f(I.div, { tabIndex: -1, ...s, ref: h, onKeyDown: g });
});
En.displayName = Sm;
function xm(e, { select: t = !1 } = {}) {
  const n = document.activeElement;
  for (const r of e)
    if (ft(r, { select: t }), document.activeElement !== n) return;
}
function Em(e) {
  const t = Cc(e), n = ti(t, e), r = ti(t.reverse(), e);
  return [n, r];
}
function Cc(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (r) => {
      const o = r.tagName === "INPUT" && r.type === "hidden";
      return r.disabled || r.hidden || o ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return t;
}
function ti(e, t) {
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
function Mm(e) {
  return e instanceof HTMLInputElement && "select" in e;
}
function ft(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const n = document.activeElement;
    e.focus({ preventScroll: !0 }), e !== n && Mm(e) && t && e.select();
  }
}
var ni = km();
function km() {
  let e = [];
  return {
    add(t) {
      const n = e[0];
      t !== n && n?.pause(), e = ri(e, t), e.unshift(t);
    },
    remove(t) {
      e = ri(e, t), e[0]?.resume();
    }
  };
}
function ri(e, t) {
  const n = [...e], r = n.indexOf(t);
  return r !== -1 && n.splice(r, 1), n;
}
function Rm(e) {
  return e.filter((t) => t.tagName !== "A");
}
var _m = "Portal", bt = l.forwardRef((e, t) => {
  const { container: n, ...r } = e, [o, a] = l.useState(!1);
  ue(() => a(!0), []);
  const s = n || o && globalThis?.document?.body;
  return s ? Qt.createPortal(/* @__PURE__ */ f(I.div, { ...r, ref: t }), s) : null;
});
bt.displayName = _m;
var Gn = 0, It = null;
function Ir() {
  l.useEffect(() => {
    It || (It = { start: oi(), end: oi() });
    const { start: e, end: t } = It;
    return document.body.firstElementChild !== e && document.body.insertAdjacentElement("afterbegin", e), document.body.lastElementChild !== t && document.body.insertAdjacentElement("beforeend", t), Gn++, () => {
      Gn === 1 && (It?.start.remove(), It?.end.remove(), It = null), Gn = Math.max(0, Gn - 1);
    };
  }, []);
}
function oi() {
  const e = document.createElement("span");
  return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
var je = function() {
  return je = Object.assign || function(t) {
    for (var n, r = 1, o = arguments.length; r < o; r++) {
      n = arguments[r];
      for (var a in n) Object.prototype.hasOwnProperty.call(n, a) && (t[a] = n[a]);
    }
    return t;
  }, je.apply(this, arguments);
};
function Sc(e, t) {
  var n = {};
  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, r = Object.getOwnPropertySymbols(e); o < r.length; o++)
      t.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]]);
  return n;
}
function Tm(e, t, n) {
  if (n || arguments.length === 2) for (var r = 0, o = t.length, a; r < o; r++)
    (a || !(r in t)) && (a || (a = Array.prototype.slice.call(t, 0, r)), a[r] = t[r]);
  return e.concat(a || Array.prototype.slice.call(t));
}
var Jn = "right-scroll-bar-position", er = "width-before-scroll-bar", Nm = "with-scroll-bars-hidden", Dm = "--removed-body-scroll-bar-size";
function ko(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function Om(e, t) {
  var n = De(function() {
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
var Am = typeof window < "u" ? l.useLayoutEffect : l.useEffect, ai = /* @__PURE__ */ new WeakMap();
function Im(e, t) {
  var n = Om(null, function(r) {
    return e.forEach(function(o) {
      return ko(o, r);
    });
  });
  return Am(function() {
    var r = ai.get(n);
    if (r) {
      var o = new Set(r), a = new Set(e), s = n.current;
      o.forEach(function(i) {
        a.has(i) || ko(i, null);
      }), a.forEach(function(i) {
        o.has(i) || ko(i, s);
      });
    }
    ai.set(n, e);
  }, [e]), n;
}
function Fm(e) {
  return e;
}
function Lm(e, t) {
  t === void 0 && (t = Fm);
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
function $m(e) {
  e === void 0 && (e = {});
  var t = Lm(null);
  return t.options = je({ async: !0, ssr: !1 }, e), t;
}
var xc = function(e) {
  var t = e.sideCar, n = Sc(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var r = t.read();
  if (!r)
    throw new Error("Sidecar medium not found");
  return l.createElement(r, je({}, n));
};
xc.isSideCarExport = !0;
function Wm(e, t) {
  return e.useMedium(t), xc;
}
var Ec = $m(), Ro = function() {
}, Fr = l.forwardRef(function(e, t) {
  var n = l.useRef(null), r = l.useState({
    onScrollCapture: Ro,
    onWheelCapture: Ro,
    onTouchMoveCapture: Ro
  }), o = r[0], a = r[1], s = e.forwardProps, i = e.children, c = e.className, u = e.removeScrollBar, d = e.enabled, p = e.shards, h = e.sideCar, m = e.noRelative, g = e.noIsolation, v = e.inert, y = e.allowPinchZoom, w = e.as, b = w === void 0 ? "div" : w, C = e.gapMode, S = Sc(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), x = h, E = Im([n, t]), P = je(je({}, S), o);
  return l.createElement(
    l.Fragment,
    null,
    d && l.createElement(x, { sideCar: Ec, removeScrollBar: u, shards: p, noRelative: m, noIsolation: g, inert: v, setCallbacks: a, allowPinchZoom: !!y, lockRef: n, gapMode: C }),
    s ? l.cloneElement(l.Children.only(i), je(je({}, P), { ref: E })) : l.createElement(b, je({}, P, { className: c, ref: E }), i)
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
var Vm = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function Bm() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = Vm();
  return t && e.setAttribute("nonce", t), e;
}
function Hm(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function Ym(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var Gm = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = Bm()) && (Hm(t, n), Ym(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, Um = function() {
  var e = Gm();
  return function(t, n) {
    l.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, Pc = function() {
  var e = Um(), t = function(n) {
    var r = n.styles, o = n.dynamic;
    return e(r, o), null;
  };
  return t;
}, zm = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, _o = function(e) {
  return parseInt(e || "", 10) || 0;
}, Km = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], r = t[e === "padding" ? "paddingTop" : "marginTop"], o = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [_o(n), _o(r), _o(o)];
}, jm = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return zm;
  var t = Km(e), n = document.documentElement.clientWidth, r = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, r - n + t[2] - t[0])
  };
}, qm = Pc(), Yt = "data-scroll-locked", Xm = function(e, t, n, r) {
  var o = e.left, a = e.top, s = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(Nm, ` {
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
}, si = function() {
  var e = parseInt(document.body.getAttribute(Yt) || "0", 10);
  return isFinite(e) ? e : 0;
}, Zm = function() {
  l.useEffect(function() {
    return document.body.setAttribute(Yt, (si() + 1).toString()), function() {
      var e = si() - 1;
      e <= 0 ? document.body.removeAttribute(Yt) : document.body.setAttribute(Yt, e.toString());
    };
  }, []);
}, Qm = function(e) {
  var t = e.noRelative, n = e.noImportant, r = e.gapMode, o = r === void 0 ? "margin" : r;
  Zm();
  var a = l.useMemo(function() {
    return jm(o);
  }, [o]);
  return l.createElement(qm, { styles: Xm(a, !t, o, n ? "" : "!important") });
}, Ko = !1;
if (typeof window < "u")
  try {
    var Un = Object.defineProperty({}, "passive", {
      get: function() {
        return Ko = !0, !0;
      }
    });
    window.addEventListener("test", Un, Un), window.removeEventListener("test", Un, Un);
  } catch {
    Ko = !1;
  }
var Ft = Ko ? { passive: !1 } : !1, Jm = function(e) {
  return e.tagName === "TEXTAREA";
}, Mc = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !Jm(e) && n[t] === "visible")
  );
}, ev = function(e) {
  return Mc(e, "overflowY");
}, tv = function(e) {
  return Mc(e, "overflowX");
}, ii = function(e, t) {
  var n = t.ownerDocument, r = t;
  do {
    typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host);
    var o = kc(e, r);
    if (o) {
      var a = Rc(e, r), s = a[1], i = a[2];
      if (s > i)
        return !0;
    }
    r = r.parentNode;
  } while (r && r !== n.body);
  return !1;
}, nv = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, r = e.clientHeight;
  return [
    t,
    n,
    r
  ];
}, rv = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, r = e.clientWidth;
  return [
    t,
    n,
    r
  ];
}, kc = function(e, t) {
  return e === "v" ? ev(t) : tv(t);
}, Rc = function(e, t) {
  return e === "v" ? nv(t) : rv(t);
}, ov = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, av = function(e, t, n, r, o) {
  var a = ov(e, window.getComputedStyle(t).direction), s = a * r, i = n.target, c = t.contains(i), u = !1, d = s > 0, p = 0, h = 0;
  do {
    if (!i)
      break;
    var m = Rc(e, i), g = m[0], v = m[1], y = m[2], w = v - y - a * g;
    (g || w) && kc(e, i) && (p += w, h += g);
    var b = i.parentNode;
    i = b && b.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? b.host : b;
  } while (
    // portaled content
    !c && i !== document.body || // self content
    c && (t.contains(i) || t === i)
  );
  return (d && Math.abs(p) < 1 || !d && Math.abs(h) < 1) && (u = !0), u;
}, zn = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, ci = function(e) {
  return [e.deltaX, e.deltaY];
}, li = function(e) {
  return e && "current" in e ? e.current : e;
}, sv = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, iv = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, cv = 0, Lt = [];
function lv(e) {
  var t = l.useRef([]), n = l.useRef([0, 0]), r = l.useRef(), o = l.useState(cv++)[0], a = l.useState(Pc)[0], s = l.useRef(e);
  l.useEffect(function() {
    s.current = e;
  }, [e]), l.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(o));
      var v = Tm([e.lockRef.current], (e.shards || []).map(li), !0).filter(Boolean);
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
    var w = zn(v), b = n.current, C = "deltaX" in v ? v.deltaX : b[0] - w[0], S = "deltaY" in v ? v.deltaY : b[1] - w[1], x, E = v.target, P = Math.abs(C) > Math.abs(S) ? "h" : "v";
    if ("touches" in v && P === "h" && E.type === "range")
      return !1;
    var T = window.getSelection(), N = T && T.anchorNode, O = N ? N === E || N.contains(E) : !1;
    if (O)
      return !1;
    var R = ii(P, E);
    if (!R)
      return !0;
    if (R ? x = P : (x = P === "v" ? "h" : "v", R = ii(P, E)), !R)
      return !1;
    if (!r.current && "changedTouches" in v && (C || S) && (r.current = x), !x)
      return !0;
    var F = r.current || x;
    return av(F, y, v, F === "h" ? C : S);
  }, []), c = l.useCallback(function(v) {
    var y = v;
    if (!(!Lt.length || Lt[Lt.length - 1] !== a)) {
      var w = "deltaY" in y ? ci(y) : zn(y), b = t.current.filter(function(x) {
        return x.name === y.type && (x.target === y.target || y.target === x.shadowParent) && sv(x.delta, w);
      })[0];
      if (b && b.should) {
        y.cancelable && y.preventDefault();
        return;
      }
      if (!b) {
        var C = (s.current.shards || []).map(li).filter(Boolean).filter(function(x) {
          return x.contains(y.target);
        }), S = C.length > 0 ? i(y, C[0]) : !s.current.noIsolation;
        S && y.cancelable && y.preventDefault();
      }
    }
  }, []), u = l.useCallback(function(v, y, w, b) {
    var C = { name: v, delta: y, target: w, should: b, shadowParent: uv(w) };
    t.current.push(C), setTimeout(function() {
      t.current = t.current.filter(function(S) {
        return S !== C;
      });
    }, 1);
  }, []), d = l.useCallback(function(v) {
    n.current = zn(v), r.current = void 0;
  }, []), p = l.useCallback(function(v) {
    u(v.type, ci(v), v.target, i(v, e.lockRef.current));
  }, []), h = l.useCallback(function(v) {
    u(v.type, zn(v), v.target, i(v, e.lockRef.current));
  }, []);
  l.useEffect(function() {
    return Lt.push(a), e.setCallbacks({
      onScrollCapture: p,
      onWheelCapture: p,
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
    g ? l.createElement(a, { styles: iv(o) }) : null,
    m ? l.createElement(Qm, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function uv(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const dv = Wm(Ec, lv);
var Pn = l.forwardRef(function(e, t) {
  return l.createElement(Fr, je({}, e, { ref: t, sideCar: dv }));
});
Pn.classNames = Fr.classNames;
var fv = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, $t = /* @__PURE__ */ new WeakMap(), Kn = /* @__PURE__ */ new WeakMap(), jn = {}, To = 0, _c = function(e) {
  return e && (e.host || _c(e.parentNode));
}, pv = function(e, t) {
  return t.map(function(n) {
    if (e.contains(n))
      return n;
    var r = _c(n);
    return r && e.contains(r) ? r : (console.error("aria-hidden", n, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(n) {
    return !!n;
  });
}, hv = function(e, t, n, r) {
  var o = pv(t, Array.isArray(e) ? e : [e]);
  jn[n] || (jn[n] = /* @__PURE__ */ new WeakMap());
  var a = jn[n], s = [], i = /* @__PURE__ */ new Set(), c = new Set(o), u = function(p) {
    !p || i.has(p) || (i.add(p), u(p.parentNode));
  };
  o.forEach(u);
  var d = function(p) {
    !p || c.has(p) || Array.prototype.forEach.call(p.children, function(h) {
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
    s.forEach(function(p) {
      var h = $t.get(p) - 1, m = a.get(p) - 1;
      $t.set(p, h), a.set(p, m), h || (Kn.has(p) || p.removeAttribute(r), Kn.delete(p)), m || p.removeAttribute(n);
    }), To--, To || ($t = /* @__PURE__ */ new WeakMap(), $t = /* @__PURE__ */ new WeakMap(), Kn = /* @__PURE__ */ new WeakMap(), jn = {});
  };
}, Lr = function(e, t, n) {
  n === void 0 && (n = "data-aria-hidden");
  var r = Array.from(Array.isArray(e) ? e : [e]), o = fv(e);
  return o ? (r.push.apply(r, Array.from(o.querySelectorAll("[aria-live], script"))), hv(r, o, n, "aria-hidden")) : function() {
    return null;
  };
}, $r = "Dialog", [Tc, Va] = ae($r), [mv, ze] = Tc($r), ar = (e) => {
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
  return /* @__PURE__ */ f(
    mv,
    {
      scope: t,
      triggerRef: i,
      contentRef: c,
      contentId: Re(),
      titleId: Re(),
      descriptionId: Re(),
      open: u,
      onOpenChange: d,
      onOpenToggle: l.useCallback(() => d((p) => !p), [d]),
      modal: s,
      children: n
    }
  );
};
ar.displayName = $r;
var Nc = "DialogTrigger", sr = l.forwardRef(
  (e, t) => {
    const { __scopeDialog: n, ...r } = e, o = ze(Nc, n), a = B(t, o.triggerRef);
    return /* @__PURE__ */ f(
      I.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": o.open,
        "aria-controls": o.open ? o.contentId : void 0,
        "data-state": Ha(o.open),
        ...r,
        ref: a,
        onClick: k(e.onClick, o.onOpenToggle)
      }
    );
  }
);
sr.displayName = Nc;
var Ba = "DialogPortal", [vv, Dc] = Tc(Ba, {
  forceMount: void 0
}), ir = (e) => {
  const { __scopeDialog: t, forceMount: n, children: r, container: o } = e, a = ze(Ba, t);
  return /* @__PURE__ */ f(vv, { scope: t, forceMount: n, children: l.Children.map(r, (s) => /* @__PURE__ */ f(ie, { present: n || a.open, children: /* @__PURE__ */ f(bt, { asChild: !0, container: o, children: s }) })) });
};
ir.displayName = Ba;
var cr = "DialogOverlay", lr = l.forwardRef(
  (e, t) => {
    const n = Dc(cr, e.__scopeDialog), { forceMount: r = n.forceMount, ...o } = e, a = ze(cr, e.__scopeDialog);
    return a.modal ? /* @__PURE__ */ f(ie, { present: r || a.open, children: /* @__PURE__ */ f(yv, { ...o, ref: t }) }) : null;
  }
);
lr.displayName = cr;
var gv = /* @__PURE__ */ Rt("DialogOverlay.RemoveScroll"), yv = l.forwardRef(
  (e, t) => {
    const { __scopeDialog: n, ...r } = e, o = ze(cr, n), a = gm(), s = B(t, a);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside `RemoveScroll`
      // ie. when `Overlay` and `Content` are siblings
      /* @__PURE__ */ f(Pn, { as: gv, allowPinchZoom: !0, shards: [o.contentRef], children: /* @__PURE__ */ f(
        I.div,
        {
          "data-state": Ha(o.open),
          ...r,
          ref: s,
          style: { pointerEvents: "auto", ...r.style }
        }
      ) })
    );
  }
), Ut = "DialogContent", ur = l.forwardRef(
  (e, t) => {
    const n = Dc(Ut, e.__scopeDialog), { forceMount: r = n.forceMount, ...o } = e, a = ze(Ut, e.__scopeDialog);
    return /* @__PURE__ */ f(ie, { present: r || a.open, children: a.modal ? /* @__PURE__ */ f(bv, { ...o, ref: t }) : /* @__PURE__ */ f(wv, { ...o, ref: t }) });
  }
);
ur.displayName = Ut;
var bv = l.forwardRef(
  (e, t) => {
    const n = ze(Ut, e.__scopeDialog), r = l.useRef(null), o = B(t, n.contentRef, r);
    return l.useEffect(() => {
      const a = r.current;
      if (a) return Lr(a);
    }, []), /* @__PURE__ */ f(
      Oc,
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
), wv = l.forwardRef(
  (e, t) => {
    const n = ze(Ut, e.__scopeDialog), r = l.useRef(!1), o = l.useRef(!1);
    return /* @__PURE__ */ f(
      Oc,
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
), Oc = l.forwardRef(
  (e, t) => {
    const { __scopeDialog: n, trapFocus: r, onOpenAutoFocus: o, onCloseAutoFocus: a, ...s } = e, i = ze(Ut, n);
    return Ir(), /* @__PURE__ */ f(ve, { children: /* @__PURE__ */ f(
      En,
      {
        asChild: !0,
        loop: !0,
        trapped: r,
        onMountAutoFocus: o,
        onUnmountAutoFocus: a,
        children: /* @__PURE__ */ f(
          yt,
          {
            role: "dialog",
            id: i.contentId,
            "aria-describedby": i.descriptionId,
            "aria-labelledby": i.titleId,
            "data-state": Ha(i.open),
            ...s,
            ref: t,
            deferPointerDownOutside: !0,
            onDismiss: () => i.onOpenChange(!1)
          }
        )
      }
    ) });
  }
), Ac = "DialogTitle", dr = l.forwardRef(
  (e, t) => {
    const { __scopeDialog: n, ...r } = e, o = ze(Ac, n);
    return /* @__PURE__ */ f(I.h2, { id: o.titleId, ...r, ref: t });
  }
);
dr.displayName = Ac;
var Ic = "DialogDescription", fr = l.forwardRef(
  (e, t) => {
    const { __scopeDialog: n, ...r } = e, o = ze(Ic, n);
    return /* @__PURE__ */ f(I.p, { id: o.descriptionId, ...r, ref: t });
  }
);
fr.displayName = Ic;
var Fc = "DialogClose", vn = l.forwardRef(
  (e, t) => {
    const { __scopeDialog: n, ...r } = e, o = ze(Fc, n);
    return /* @__PURE__ */ f(
      I.button,
      {
        type: "button",
        ...r,
        ref: t,
        onClick: k(e.onClick, () => o.onOpenChange(!1))
      }
    );
  }
);
vn.displayName = Fc;
function Ha(e) {
  return e ? "open" : "closed";
}
const Lc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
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
  createDialogScope: Va
}, Symbol.toStringTag, { value: "Module" }));
var $c = "AlertDialog", [Cv] = ae($c, [
  Va
]), lt = Va(), Wc = (e) => {
  const { __scopeAlertDialog: t, ...n } = e, r = lt(t);
  return /* @__PURE__ */ f(ar, { ...r, ...n, modal: !0 });
};
Wc.displayName = $c;
var Sv = "AlertDialogTrigger", Vc = l.forwardRef(
  (e, t) => {
    const { __scopeAlertDialog: n, ...r } = e, o = lt(n);
    return /* @__PURE__ */ f(sr, { ...o, ...r, ref: t });
  }
);
Vc.displayName = Sv;
var xv = "AlertDialogPortal", Bc = (e) => {
  const { __scopeAlertDialog: t, ...n } = e, r = lt(t);
  return /* @__PURE__ */ f(ir, { ...r, ...n });
};
Bc.displayName = xv;
var Ev = "AlertDialogOverlay", Hc = l.forwardRef(
  (e, t) => {
    const { __scopeAlertDialog: n, ...r } = e, o = lt(n);
    return /* @__PURE__ */ f(lr, { ...o, ...r, ref: t });
  }
);
Hc.displayName = Ev;
var Yc = "AlertDialogContent", [Pv, Mv] = Cv(Yc), Gc = l.forwardRef(
  (e, t) => {
    const { __scopeAlertDialog: n, children: r, ...o } = e, a = lt(n), s = l.useRef(null), i = B(t, s), c = l.useRef(null);
    return /* @__PURE__ */ f(Pv, { scope: n, cancelRef: c, children: /* @__PURE__ */ f(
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
Gc.displayName = Yc;
var kv = "AlertDialogTitle", Uc = l.forwardRef(
  (e, t) => {
    const { __scopeAlertDialog: n, ...r } = e, o = lt(n);
    return /* @__PURE__ */ f(dr, { ...o, ...r, ref: t });
  }
);
Uc.displayName = kv;
var Rv = "AlertDialogDescription", zc = l.forwardRef((e, t) => {
  const { __scopeAlertDialog: n, ...r } = e, o = lt(n);
  return /* @__PURE__ */ f(fr, { ...o, ...r, ref: t });
});
zc.displayName = Rv;
var _v = "AlertDialogAction", Kc = l.forwardRef(
  (e, t) => {
    const { __scopeAlertDialog: n, ...r } = e, o = lt(n);
    return /* @__PURE__ */ f(vn, { ...o, ...r, ref: t });
  }
);
Kc.displayName = _v;
var jc = "AlertDialogCancel", qc = l.forwardRef(
  (e, t) => {
    const { __scopeAlertDialog: n, ...r } = e, { cancelRef: o } = Mv(jc, n), a = lt(n), s = B(t, o);
    return /* @__PURE__ */ f(vn, { ...a, ...r, ref: s });
  }
);
qc.displayName = jc;
var Tv = Wc, Nv = Vc, Dv = Bc, Ov = Hc, Av = Gc, Iv = Kc, Fv = qc, Lv = Uc, $v = zc, Ya = "Avatar", [Wv] = ae(Ya), Vv = [
  0,
  () => {
  }
], [Bv, Xc] = Wv(Ya), Zc = l.forwardRef(
  (e, t) => {
    const { __scopeAvatar: n, ...r } = e, [o, a] = l.useState("idle"), [s, i] = Yv();
    return /* @__PURE__ */ f(
      Bv,
      {
        scope: n,
        imageLoadingStatus: o,
        setImageLoadingStatus: a,
        imageCount: s,
        setImageCount: i,
        children: /* @__PURE__ */ f(I.span, { ...r, ref: t })
      }
    );
  }
);
Zc.displayName = Ya;
var Qc = "AvatarImage", Jc = l.forwardRef(
  (e, t) => {
    const { __scopeAvatar: n, src: r, onLoadingStatusChange: o, ...a } = e, s = Xc(Qc, n);
    Gv(s.setImageCount);
    const i = Hv(r, {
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
    }, [i, c]), i === "loaded" ? /* @__PURE__ */ f(I.img, { ...a, ref: t, src: r }) : null;
  }
);
Jc.displayName = Qc;
var el = "AvatarFallback", tl = l.forwardRef(
  (e, t) => {
    const { __scopeAvatar: n, delayMs: r, ...o } = e, a = Xc(el, n), [s, i] = l.useState(r === void 0);
    return l.useEffect(() => {
      if (r !== void 0) {
        const c = window.setTimeout(() => i(!0), r);
        return () => window.clearTimeout(c);
      }
    }, [r]), s && a.imageLoadingStatus !== "loaded" ? /* @__PURE__ */ f(I.span, { ...o, ref: t }) : null;
  }
);
tl.displayName = el;
function Hv(e, {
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
      n(ui(u));
    }, i = () => n("error");
    return a.addEventListener("load", s), a.addEventListener("error", i), r && (a.referrerPolicy = r), a.crossOrigin = o ?? null, a.src = e, n(ui(a)), () => {
      a.removeEventListener("load", s), a.removeEventListener("error", i), n("idle");
    };
  }, [e, o, r, n]), t;
}
function ui(e) {
  return e.complete ? e.naturalWidth > 0 ? "loaded" : "error" : "loading";
}
function Yv() {
  let e = Vv;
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
function Gv(e) {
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
var Wr = "Checkbox", [Uv] = ae(Wr), [zv, Ga] = Uv(Wr);
function Kv(e) {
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
    internal_do_not_use_render: p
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
  return /* @__PURE__ */ f(
    zv,
    {
      scope: t,
      ...S,
      children: jv(p) ? p(S) : r
    }
  );
}
var nl = "CheckboxTrigger", rl = l.forwardRef(
  ({ __scopeCheckbox: e, onKeyDown: t, onClick: n, ...r }, o) => {
    const {
      control: a,
      value: s,
      disabled: i,
      checked: c,
      required: u,
      setControl: d,
      setChecked: p,
      hasConsumerStoppedPropagationRef: h,
      isFormControl: m,
      bubbleInput: g
    } = Ga(nl, e), v = B(o, d), y = l.useRef(c);
    return l.useEffect(() => {
      const w = a?.form;
      if (w) {
        const b = () => p(y.current);
        return w.addEventListener("reset", b), () => w.removeEventListener("reset", b);
      }
    }, [a, p]), /* @__PURE__ */ f(
      I.button,
      {
        type: "button",
        role: "checkbox",
        "aria-checked": ht(c) ? "mixed" : c,
        "aria-required": u,
        "data-state": ll(c),
        "data-disabled": i ? "" : void 0,
        disabled: i,
        value: s,
        ...r,
        ref: v,
        onKeyDown: k(t, (w) => {
          w.key === "Enter" && w.preventDefault();
        }),
        onClick: k(n, (w) => {
          p((b) => ht(b) ? !0 : !b), g && m && (h.current = w.isPropagationStopped(), h.current || w.stopPropagation());
        })
      }
    );
  }
);
rl.displayName = nl;
var ol = l.forwardRef(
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
      ...p
    } = e;
    return /* @__PURE__ */ f(
      Kv,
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
        internal_do_not_use_render: ({ isFormControl: h }) => /* @__PURE__ */ A(ve, { children: [
          /* @__PURE__ */ f(
            rl,
            {
              ...p,
              ref: t,
              __scopeCheckbox: n
            }
          ),
          h && /* @__PURE__ */ f(
            cl,
            {
              __scopeCheckbox: n
            }
          )
        ] })
      }
    );
  }
);
ol.displayName = Wr;
var al = "CheckboxIndicator", sl = l.forwardRef(
  (e, t) => {
    const { __scopeCheckbox: n, forceMount: r, ...o } = e, a = Ga(al, n);
    return /* @__PURE__ */ f(
      ie,
      {
        present: r || ht(a.checked) || a.checked === !0,
        children: /* @__PURE__ */ f(
          I.span,
          {
            "data-state": ll(a.checked),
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
sl.displayName = al;
var il = "CheckboxBubbleInput", cl = l.forwardRef(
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
      form: p,
      bubbleInput: h,
      setBubbleInput: m
    } = Ga(il, e), g = B(n, m), v = Mn(a), y = kn(r);
    l.useEffect(() => {
      const b = h;
      if (!b) return;
      const C = window.HTMLInputElement.prototype, x = Object.getOwnPropertyDescriptor(
        C,
        "checked"
      ).set, E = !o.current;
      if (v !== a && x) {
        const P = new Event("click", { bubbles: E });
        b.indeterminate = ht(a), x.call(b, ht(a) ? !1 : a), b.dispatchEvent(P);
      }
    }, [h, v, a, o]);
    const w = l.useRef(ht(a) ? !1 : a);
    return /* @__PURE__ */ f(
      I.input,
      {
        type: "checkbox",
        "aria-hidden": !0,
        defaultChecked: s ?? w.current,
        required: i,
        disabled: c,
        name: u,
        value: d,
        form: p,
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
cl.displayName = il;
function jv(e) {
  return typeof e == "function";
}
function ht(e) {
  return e === "indeterminate";
}
function ll(e) {
  return ht(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
const qv = ["top", "right", "bottom", "left"], mt = Math.min, Ne = Math.max, pr = Math.round, qn = Math.floor, Ze = (e) => ({
  x: e,
  y: e
}), Xv = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function jo(e, t, n) {
  return Ne(e, mt(t, n));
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
function Ua(e) {
  return e === "x" ? "y" : "x";
}
function za(e) {
  return e === "y" ? "height" : "width";
}
function qe(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function Ka(e) {
  return Ua(qe(e));
}
function Zv(e, t, n) {
  n === void 0 && (n = !1);
  const r = en(e), o = Ka(e), a = za(o);
  let s = o === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
  return t.reference[a] > t.floating[a] && (s = hr(s)), [s, hr(s)];
}
function Qv(e) {
  const t = hr(e);
  return [qo(e), t, qo(t)];
}
function qo(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const di = ["left", "right"], fi = ["right", "left"], Jv = ["top", "bottom"], eg = ["bottom", "top"];
function tg(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? fi : di : t ? di : fi;
    case "left":
    case "right":
      return t ? Jv : eg;
    default:
      return [];
  }
}
function ng(e, t, n, r) {
  const o = en(e);
  let a = tg(it(e), n === "start", r);
  return o && (a = a.map((s) => s + "-" + o), t && (a = a.concat(a.map(qo)))), a;
}
function hr(e) {
  const t = it(e);
  return Xv[t] + e.slice(t.length);
}
function rg(e) {
  return {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    ...e
  };
}
function ul(e) {
  return typeof e != "number" ? rg(e) : {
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
function pi(e, t, n) {
  let {
    reference: r,
    floating: o
  } = e;
  const a = qe(t), s = Ka(t), i = za(s), c = it(t), u = a === "y", d = r.x + r.width / 2 - o.width / 2, p = r.y + r.height / 2 - o.height / 2, h = r[i] / 2 - o[i] / 2;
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
        y: p
      };
      break;
    case "left":
      m = {
        x: r.x - o.width,
        y: p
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
async function og(e, t) {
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
    elementContext: p = "floating",
    altBoundary: h = !1,
    padding: m = 0
  } = st(t, e), g = ul(m), y = i[h ? p === "floating" ? "reference" : "floating" : p], w = mr(await a.getClippingRect({
    element: (n = await (a.isElement == null ? void 0 : a.isElement(y))) == null || n ? y : y.contextElement || await (a.getDocumentElement == null ? void 0 : a.getDocumentElement(i.floating)),
    boundary: u,
    rootBoundary: d,
    strategy: c
  })), b = p === "floating" ? {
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
const ag = 50, sg = async (e, t, n) => {
  const {
    placement: r = "bottom",
    strategy: o = "absolute",
    middleware: a = [],
    platform: s
  } = n, i = s.detectOverflow ? s : {
    ...s,
    detectOverflow: og
  }, c = await (s.isRTL == null ? void 0 : s.isRTL(t));
  let u = await s.getElementRects({
    reference: e,
    floating: t,
    strategy: o
  }), {
    x: d,
    y: p
  } = pi(u, r, c), h = r, m = 0;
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
      reset: E
    } = await b({
      x: d,
      y: p,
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
    d = C ?? d, p = S ?? p, g[w] = {
      ...g[w],
      ...x
    }, E && m < ag && (m++, typeof E == "object" && (E.placement && (h = E.placement), E.rects && (u = E.rects === !0 ? await s.getElementRects({
      reference: e,
      floating: t,
      strategy: o
    }) : E.rects), {
      x: d,
      y: p
    } = pi(u, h, c)), v = -1);
  }
  return {
    x: d,
    y: p,
    placement: h,
    strategy: o,
    middlewareData: g
  };
}, ig = (e) => ({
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
    const p = ul(d), h = {
      x: n,
      y: r
    }, m = Ka(o), g = za(m), v = await s.getDimensions(u), y = m === "y", w = y ? "top" : "left", b = y ? "bottom" : "right", C = y ? "clientHeight" : "clientWidth", S = a.reference[g] + a.reference[m] - h[m] - a.floating[g], x = h[m] - a.reference[m], E = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(u));
    let P = E ? E[C] : 0;
    (!P || !await (s.isElement == null ? void 0 : s.isElement(E))) && (P = i.floating[C] || a.floating[g]);
    const T = S / 2 - x / 2, N = P / 2 - v[g] / 2 - 1, O = mt(p[w], N), R = mt(p[b], N), F = O, L = P - v[g] - R, _ = P / 2 - v[g] / 2 + T, G = jo(F, _, L), W = !c.arrow && en(o) != null && _ !== G && a.reference[g] / 2 - (_ < F ? O : R) - v[g] / 2 < 0, U = W ? _ < F ? _ - F : _ - L : 0;
    return {
      [m]: h[m] + U,
      data: {
        [m]: G,
        centerOffset: _ - G - U,
        ...W && {
          alignmentOffset: U
        }
      },
      reset: W
    };
  }
}), cg = function(e) {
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
        crossAxis: p = !0,
        fallbackPlacements: h,
        fallbackStrategy: m = "bestFit",
        fallbackAxisSideDirection: g = "none",
        flipAlignment: v = !0,
        ...y
      } = st(e, t);
      if ((n = a.arrow) != null && n.alignmentOffset)
        return {};
      const w = it(o), b = qe(i), C = it(i) === i, S = await (c.isRTL == null ? void 0 : c.isRTL(u.floating)), x = h || (C || !v ? [hr(i)] : Qv(i)), E = g !== "none";
      !h && E && x.push(...ng(i, v, g, S));
      const P = [i, ...x], T = await c.detectOverflow(t, y), N = [];
      let O = ((r = a.flip) == null ? void 0 : r.overflows) || [];
      if (d && N.push(T[w]), p) {
        const _ = Zv(o, s, S);
        N.push(T[_[0]], T[_[1]]);
      }
      if (O = [...O, {
        placement: o,
        overflows: N
      }], !N.every((_) => _ <= 0)) {
        var R, F;
        const _ = (((R = a.flip) == null ? void 0 : R.index) || 0) + 1, G = P[_];
        if (G && (!(p === "alignment" ? b !== qe(G) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        O.every(($) => qe($.placement) === b ? $.overflows[0] > 0 : !0)))
          return {
            data: {
              index: _,
              overflows: O
            },
            reset: {
              placement: G
            }
          };
        let W = (F = O.filter((U) => U.overflows[0] <= 0).sort((U, $) => U.overflows[1] - $.overflows[1])[0]) == null ? void 0 : F.placement;
        if (!W)
          switch (m) {
            case "bestFit": {
              var L;
              const U = (L = O.filter(($) => {
                if (E) {
                  const D = qe($.placement);
                  return D === b || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  D === "y";
                }
                return !0;
              }).map(($) => [$.placement, $.overflows.filter((D) => D > 0).reduce((D, K) => D + K, 0)]).sort(($, D) => $[1] - D[1])[0]) == null ? void 0 : L[0];
              U && (W = U);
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
function hi(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function mi(e) {
  return qv.some((t) => e[t] >= 0);
}
const lg = function(e) {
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
          }), i = hi(s, n.reference);
          return {
            data: {
              referenceHiddenOffsets: i,
              referenceHidden: mi(i)
            }
          };
        }
        case "escaped": {
          const s = await r.detectOverflow(t, {
            ...a,
            altBoundary: !0
          }), i = hi(s, n.floating);
          return {
            data: {
              escapedOffsets: i,
              escaped: mi(i)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, dl = /* @__PURE__ */ new Set(["left", "top"]);
async function ug(e, t) {
  const {
    placement: n,
    platform: r,
    elements: o
  } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(o.floating)), s = it(n), i = en(n), c = qe(n) === "y", u = dl.has(s) ? -1 : 1, d = a && c ? -1 : 1, p = st(t, e);
  let {
    mainAxis: h,
    crossAxis: m,
    alignmentAxis: g
  } = typeof p == "number" ? {
    mainAxis: p,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: p.mainAxis || 0,
    crossAxis: p.crossAxis || 0,
    alignmentAxis: p.alignmentAxis
  };
  return i && typeof g == "number" && (m = i === "end" ? g * -1 : g), c ? {
    x: m * d,
    y: h * u
  } : {
    x: h * u,
    y: m * d
  };
}
const dg = function(e) {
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
      } = t, c = await ug(t, e);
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
}, fg = function(e) {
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
      }, p = await a.detectOverflow(t, u), h = qe(it(o)), m = Ua(h);
      let g = d[m], v = d[h];
      if (s) {
        const w = m === "y" ? "top" : "left", b = m === "y" ? "bottom" : "right", C = g + p[w], S = g - p[b];
        g = jo(C, g, S);
      }
      if (i) {
        const w = h === "y" ? "top" : "left", b = h === "y" ? "bottom" : "right", C = v + p[w], S = v - p[b];
        v = jo(C, v, S);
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
}, pg = function(e) {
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
      }, p = qe(o), h = Ua(p);
      let m = d[h], g = d[p];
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
        const C = h === "y" ? "width" : "height", S = dl.has(it(o)), x = a.reference[p] - a.floating[C] + (S && ((w = s.offset) == null ? void 0 : w[p]) || 0) + (S ? 0 : y.crossAxis), E = a.reference[p] + a.reference[C] + (S ? 0 : ((b = s.offset) == null ? void 0 : b[p]) || 0) - (S ? y.crossAxis : 0);
        g < x ? g = x : g > E && (g = E);
      }
      return {
        [h]: m,
        [p]: g
      };
    }
  };
}, hg = function(e) {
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
      } = st(e, t), d = await s.detectOverflow(t, u), p = it(o), h = en(o), m = qe(o) === "y", {
        width: g,
        height: v
      } = a.floating;
      let y, w;
      p === "top" || p === "bottom" ? (y = p, w = h === (await (s.isRTL == null ? void 0 : s.isRTL(i.floating)) ? "start" : "end") ? "left" : "right") : (w = p, y = h === "end" ? "top" : "bottom");
      const b = v - d.top - d.bottom, C = g - d.left - d.right, S = mt(v - d[y], b), x = mt(g - d[w], C), E = !t.middlewareData.shift;
      let P = S, T = x;
      if ((n = t.middlewareData.shift) != null && n.enabled.x && (T = C), (r = t.middlewareData.shift) != null && r.enabled.y && (P = b), E && !h) {
        const O = Ne(d.left, 0), R = Ne(d.right, 0), F = Ne(d.top, 0), L = Ne(d.bottom, 0);
        m ? T = g - 2 * (O !== 0 || R !== 0 ? O + R : Ne(d.left, d.right)) : P = v - 2 * (F !== 0 || L !== 0 ? F + L : Ne(d.top, d.bottom));
      }
      await c({
        ...t,
        availableWidth: T,
        availableHeight: P
      });
      const N = await s.getDimensions(i.floating);
      return g !== N.width || v !== N.height ? {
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
  return fl(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Oe(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Qe(e) {
  var t;
  return (t = (fl(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function fl(e) {
  return Vr() ? e instanceof Node || e instanceof Oe(e).Node : !1;
}
function Ye(e) {
  return Vr() ? e instanceof Element || e instanceof Oe(e).Element : !1;
}
function ut(e) {
  return Vr() ? e instanceof HTMLElement || e instanceof Oe(e).HTMLElement : !1;
}
function vi(e) {
  return !Vr() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Oe(e).ShadowRoot;
}
function Rn(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: r,
    display: o
  } = Ge(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && o !== "inline" && o !== "contents";
}
function mg(e) {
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
const vg = /transform|translate|scale|rotate|perspective|filter/, gg = /paint|layout|strict|content/, Mt = (e) => !!e && e !== "none";
let No;
function ja(e) {
  const t = Ye(e) ? Ge(e) : e;
  return Mt(t.transform) || Mt(t.translate) || Mt(t.scale) || Mt(t.rotate) || Mt(t.perspective) || !qa() && (Mt(t.backdropFilter) || Mt(t.filter)) || vg.test(t.willChange || "") || gg.test(t.contain || "");
}
function yg(e) {
  let t = vt(e);
  for (; ut(t) && !zt(t); ) {
    if (ja(t))
      return t;
    if (Br(t))
      return null;
    t = vt(t);
  }
  return null;
}
function qa() {
  return No == null && (No = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), No;
}
function zt(e) {
  return /^(html|body|#document)$/.test(tn(e));
}
function Ge(e) {
  return Oe(e).getComputedStyle(e);
}
function Hr(e) {
  return Ye(e) ? {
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
    vi(e) && e.host || // Fallback.
    Qe(e)
  );
  return vi(t) ? t.host : t;
}
function pl(e) {
  const t = vt(e);
  return zt(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : ut(t) && Rn(t) ? t : pl(t);
}
function gn(e, t, n) {
  var r;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const o = pl(e), a = o === ((r = e.ownerDocument) == null ? void 0 : r.body), s = Oe(o);
  if (a) {
    const i = Xo(s);
    return t.concat(s, s.visualViewport || [], Rn(o) ? o : [], i && n ? gn(i) : []);
  } else
    return t.concat(o, gn(o, [], n));
}
function Xo(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function hl(e) {
  const t = Ge(e);
  let n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0;
  const o = ut(e), a = o ? e.offsetWidth : n, s = o ? e.offsetHeight : r, i = pr(n) !== a || pr(r) !== s;
  return i && (n = a, r = s), {
    width: n,
    height: r,
    $: i
  };
}
function Xa(e) {
  return Ye(e) ? e : e.contextElement;
}
function Gt(e) {
  const t = Xa(e);
  if (!ut(t))
    return Ze(1);
  const n = t.getBoundingClientRect(), {
    width: r,
    height: o,
    $: a
  } = hl(t);
  let s = (a ? pr(n.width) : n.width) / r, i = (a ? pr(n.height) : n.height) / o;
  return (!s || !Number.isFinite(s)) && (s = 1), (!i || !Number.isFinite(i)) && (i = 1), {
    x: s,
    y: i
  };
}
const bg = /* @__PURE__ */ Ze(0);
function ml(e) {
  const t = Oe(e);
  return !qa() || !t.visualViewport ? bg : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function wg(e, t, n) {
  return t === void 0 && (t = !1), !n || t && n !== Oe(e) ? !1 : t;
}
function _t(e, t, n, r) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const o = e.getBoundingClientRect(), a = Xa(e);
  let s = Ze(1);
  t && (r ? Ye(r) && (s = Gt(r)) : s = Gt(e));
  const i = wg(a, n, r) ? ml(a) : Ze(0);
  let c = (o.left + i.x) / s.x, u = (o.top + i.y) / s.y, d = o.width / s.x, p = o.height / s.y;
  if (a) {
    const h = Oe(a), m = r && Ye(r) ? Oe(r) : r;
    let g = h, v = Xo(g);
    for (; v && r && m !== g; ) {
      const y = Gt(v), w = v.getBoundingClientRect(), b = Ge(v), C = w.left + (v.clientLeft + parseFloat(b.paddingLeft)) * y.x, S = w.top + (v.clientTop + parseFloat(b.paddingTop)) * y.y;
      c *= y.x, u *= y.y, d *= y.x, p *= y.y, c += C, u += S, g = Oe(v), v = Xo(g);
    }
  }
  return mr({
    width: d,
    height: p,
    x: c,
    y: u
  });
}
function Yr(e, t) {
  const n = Hr(e).scrollLeft;
  return t ? t.left + n : _t(Qe(e)).left + n;
}
function vl(e, t) {
  const n = e.getBoundingClientRect(), r = n.left + t.scrollLeft - Yr(e, n), o = n.top + t.scrollTop;
  return {
    x: r,
    y: o
  };
}
function Cg(e) {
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
  }, u = Ze(1);
  const d = Ze(0), p = ut(r);
  if ((p || !p && !a) && ((tn(r) !== "body" || Rn(s)) && (c = Hr(r)), p)) {
    const m = _t(r);
    u = Gt(r), d.x = m.x + r.clientLeft, d.y = m.y + r.clientTop;
  }
  const h = s && !p && !a ? vl(s, c) : Ze(0);
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - c.scrollLeft * u.x + d.x + h.x,
    y: n.y * u.y - c.scrollTop * u.y + d.y + h.y
  };
}
function Sg(e) {
  return Array.from(e.getClientRects());
}
function xg(e) {
  const t = Qe(e), n = Hr(e), r = e.ownerDocument.body, o = Ne(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth), a = Ne(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
  let s = -n.scrollLeft + Yr(e);
  const i = -n.scrollTop;
  return Ge(r).direction === "rtl" && (s += Ne(t.clientWidth, r.clientWidth) - o), {
    width: o,
    height: a,
    x: s,
    y: i
  };
}
const gi = 25;
function Eg(e, t) {
  const n = Oe(e), r = Qe(e), o = n.visualViewport;
  let a = r.clientWidth, s = r.clientHeight, i = 0, c = 0;
  if (o) {
    a = o.width, s = o.height;
    const d = qa();
    (!d || d && t === "fixed") && (i = o.offsetLeft, c = o.offsetTop);
  }
  const u = Yr(r);
  if (u <= 0) {
    const d = r.ownerDocument, p = d.body, h = getComputedStyle(p), m = d.compatMode === "CSS1Compat" && parseFloat(h.marginLeft) + parseFloat(h.marginRight) || 0, g = Math.abs(r.clientWidth - p.clientWidth - m);
    g <= gi && (a -= g);
  } else u <= gi && (a += u);
  return {
    width: a,
    height: s,
    x: i,
    y: c
  };
}
function Pg(e, t) {
  const n = _t(e, !0, t === "fixed"), r = n.top + e.clientTop, o = n.left + e.clientLeft, a = ut(e) ? Gt(e) : Ze(1), s = e.clientWidth * a.x, i = e.clientHeight * a.y, c = o * a.x, u = r * a.y;
  return {
    width: s,
    height: i,
    x: c,
    y: u
  };
}
function yi(e, t, n) {
  let r;
  if (t === "viewport")
    r = Eg(e, n);
  else if (t === "document")
    r = xg(Qe(e));
  else if (Ye(t))
    r = Pg(t, n);
  else {
    const o = ml(e);
    r = {
      x: t.x - o.x,
      y: t.y - o.y,
      width: t.width,
      height: t.height
    };
  }
  return mr(r);
}
function gl(e, t) {
  const n = vt(e);
  return n === t || !Ye(n) || zt(n) ? !1 : Ge(n).position === "fixed" || gl(n, t);
}
function Mg(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let r = gn(e, [], !1).filter((i) => Ye(i) && tn(i) !== "body"), o = null;
  const a = Ge(e).position === "fixed";
  let s = a ? vt(e) : e;
  for (; Ye(s) && !zt(s); ) {
    const i = Ge(s), c = ja(s);
    !c && i.position === "fixed" && (o = null), (a ? !c && !o : !c && i.position === "static" && !!o && (o.position === "absolute" || o.position === "fixed") || Rn(s) && !c && gl(e, s)) ? r = r.filter((d) => d !== s) : o = i, s = vt(s);
  }
  return t.set(e, r), r;
}
function kg(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: r,
    strategy: o
  } = e;
  const s = [...n === "clippingAncestors" ? Br(t) ? [] : Mg(t, this._c) : [].concat(n), r], i = yi(t, s[0], o);
  let c = i.top, u = i.right, d = i.bottom, p = i.left;
  for (let h = 1; h < s.length; h++) {
    const m = yi(t, s[h], o);
    c = Ne(m.top, c), u = mt(m.right, u), d = mt(m.bottom, d), p = Ne(m.left, p);
  }
  return {
    width: u - p,
    height: d - c,
    x: p,
    y: c
  };
}
function Rg(e) {
  const {
    width: t,
    height: n
  } = hl(e);
  return {
    width: t,
    height: n
  };
}
function _g(e, t, n) {
  const r = ut(t), o = Qe(t), a = n === "fixed", s = _t(e, !0, a, t);
  let i = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const c = Ze(0);
  function u() {
    c.x = Yr(o);
  }
  if (r || !r && !a)
    if ((tn(t) !== "body" || Rn(o)) && (i = Hr(t)), r) {
      const m = _t(t, !0, a, t);
      c.x = m.x + t.clientLeft, c.y = m.y + t.clientTop;
    } else o && u();
  a && !r && o && u();
  const d = o && !r && !a ? vl(o, i) : Ze(0), p = s.left + i.scrollLeft - c.x - d.x, h = s.top + i.scrollTop - c.y - d.y;
  return {
    x: p,
    y: h,
    width: s.width,
    height: s.height
  };
}
function Do(e) {
  return Ge(e).position === "static";
}
function bi(e, t) {
  if (!ut(e) || Ge(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return Qe(e) === n && (n = n.ownerDocument.body), n;
}
function yl(e, t) {
  const n = Oe(e);
  if (Br(e))
    return n;
  if (!ut(e)) {
    let o = vt(e);
    for (; o && !zt(o); ) {
      if (Ye(o) && !Do(o))
        return o;
      o = vt(o);
    }
    return n;
  }
  let r = bi(e, t);
  for (; r && mg(r) && Do(r); )
    r = bi(r, t);
  return r && zt(r) && Do(r) && !ja(r) ? n : r || yg(e) || n;
}
const Tg = async function(e) {
  const t = this.getOffsetParent || yl, n = this.getDimensions, r = await n(e.floating);
  return {
    reference: _g(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: r.width,
      height: r.height
    }
  };
};
function Ng(e) {
  return Ge(e).direction === "rtl";
}
const Dg = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Cg,
  getDocumentElement: Qe,
  getClippingRect: kg,
  getOffsetParent: yl,
  getElementRects: Tg,
  getClientRects: Sg,
  getDimensions: Rg,
  getScale: Gt,
  isElement: Ye,
  isRTL: Ng
};
function bl(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Og(e, t) {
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
      top: p,
      width: h,
      height: m
    } = u;
    if (i || t(), !h || !m)
      return;
    const g = qn(p), v = qn(o.clientWidth - (d + h)), y = qn(o.clientHeight - (p + m)), w = qn(d), C = {
      rootMargin: -g + "px " + -v + "px " + -y + "px " + -w + "px",
      threshold: Ne(0, mt(1, c)) || 1
    };
    let S = !0;
    function x(E) {
      const P = E[0].intersectionRatio;
      if (P !== c) {
        if (!S)
          return s();
        P ? s(!1, P) : r = setTimeout(() => {
          s(!1, 1e-7);
        }, 1e3);
      }
      P === 1 && !bl(u, e.getBoundingClientRect()) && s(), S = !1;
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
function Ag(e, t, n, r) {
  r === void 0 && (r = {});
  const {
    ancestorScroll: o = !0,
    ancestorResize: a = !0,
    elementResize: s = typeof ResizeObserver == "function",
    layoutShift: i = typeof IntersectionObserver == "function",
    animationFrame: c = !1
  } = r, u = Xa(e), d = o || a ? [...u ? gn(u) : [], ...t ? gn(t) : []] : [];
  d.forEach((w) => {
    o && w.addEventListener("scroll", n, {
      passive: !0
    }), a && w.addEventListener("resize", n);
  });
  const p = u && i ? Og(u, n) : null;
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
    v && !bl(v, w) && n(), v = w, g = requestAnimationFrame(y);
  }
  return n(), () => {
    var w;
    d.forEach((b) => {
      o && b.removeEventListener("scroll", n), a && b.removeEventListener("resize", n);
    }), p?.(), (w = m) == null || w.disconnect(), m = null, c && cancelAnimationFrame(g);
  };
}
const Ig = dg, Fg = fg, Lg = cg, $g = hg, Wg = lg, wi = ig, Vg = pg, Bg = (e, t, n) => {
  const r = /* @__PURE__ */ new Map(), o = {
    platform: Dg,
    ...n
  }, a = {
    ...o.platform,
    _c: r
  };
  return sg(e, t, {
    ...o,
    platform: a
  });
};
var Hg = typeof document < "u", Yg = function() {
}, tr = Hg ? Tr : Yg;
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
function wl(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Ci(e, t) {
  const n = wl(e);
  return Math.round(t * n) / n;
}
function Oo(e) {
  const t = l.useRef(e);
  return tr(() => {
    t.current = e;
  }), t;
}
function Gg(e) {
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
  } = e, [d, p] = l.useState({
    x: 0,
    y: 0,
    strategy: n,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [h, m] = l.useState(r);
  vr(h, r) || m(r);
  const [g, v] = l.useState(null), [y, w] = l.useState(null), b = l.useCallback(($) => {
    $ !== E.current && (E.current = $, v($));
  }, []), C = l.useCallback(($) => {
    $ !== P.current && (P.current = $, w($));
  }, []), S = a || g, x = s || y, E = l.useRef(null), P = l.useRef(null), T = l.useRef(d), N = c != null, O = Oo(c), R = Oo(o), F = Oo(u), L = l.useCallback(() => {
    if (!E.current || !P.current)
      return;
    const $ = {
      placement: t,
      strategy: n,
      middleware: h
    };
    R.current && ($.platform = R.current), Bg(E.current, P.current, $).then((D) => {
      const K = {
        ...D,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: F.current !== !1
      };
      _.current && !vr(T.current, K) && (T.current = K, Qt.flushSync(() => {
        p(K);
      }));
    });
  }, [h, t, n, R, F]);
  tr(() => {
    u === !1 && T.current.isPositioned && (T.current.isPositioned = !1, p(($) => ({
      ...$,
      isPositioned: !1
    })));
  }, [u]);
  const _ = l.useRef(!1);
  tr(() => (_.current = !0, () => {
    _.current = !1;
  }), []), tr(() => {
    if (S && (E.current = S), x && (P.current = x), S && x) {
      if (O.current)
        return O.current(S, x, L);
      L();
    }
  }, [S, x, L, O, N]);
  const G = l.useMemo(() => ({
    reference: E,
    floating: P,
    setReference: b,
    setFloating: C
  }), [b, C]), W = l.useMemo(() => ({
    reference: S,
    floating: x
  }), [S, x]), U = l.useMemo(() => {
    const $ = {
      position: n,
      left: 0,
      top: 0
    };
    if (!W.floating)
      return $;
    const D = Ci(W.floating, d.x), K = Ci(W.floating, d.y);
    return i ? {
      ...$,
      transform: "translate(" + D + "px, " + K + "px)",
      ...wl(W.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: n,
      left: D,
      top: K
    };
  }, [n, i, W.floating, d.x, d.y]);
  return l.useMemo(() => ({
    ...d,
    update: L,
    refs: G,
    elements: W,
    floatingStyles: U
  }), [d, L, G, W, U]);
}
const Ug = (e) => {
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
      return r && t(r) ? r.current != null ? wi({
        element: r.current,
        padding: o
      }).fn(n) : {} : r ? wi({
        element: r,
        padding: o
      }).fn(n) : {};
    }
  };
}, zg = (e, t) => {
  const n = Ig(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Kg = (e, t) => {
  const n = Fg(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, jg = (e, t) => ({
  fn: Vg(e).fn,
  options: [e, t]
}), qg = (e, t) => {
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
  const n = Wg(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Qg = (e, t) => {
  const n = Ug(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
};
var Jg = "Arrow", Cl = l.forwardRef((e, t) => {
  const { children: n, width: r = 10, height: o = 5, ...a } = e;
  return /* @__PURE__ */ f(
    I.svg,
    {
      ...a,
      ref: t,
      width: r,
      height: o,
      viewBox: "0 0 30 10",
      preserveAspectRatio: "none",
      children: e.asChild ? n : /* @__PURE__ */ f("polygon", { points: "0,0 30,0 15,10" })
    }
  );
});
Cl.displayName = Jg;
var ey = Cl, Za = "Popper", [Sl, Je] = ae(Za), [ty, xl] = Sl(Za), El = (e) => {
  const { __scopePopper: t, children: n } = e, [r, o] = l.useState(null), [a, s] = l.useState(void 0);
  return /* @__PURE__ */ f(
    ty,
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
El.displayName = Za;
var Pl = "PopperAnchor", Ml = l.forwardRef(
  (e, t) => {
    const { __scopePopper: n, virtualRef: r, ...o } = e, a = xl(Pl, n), s = l.useRef(null), i = a.onAnchorChange, c = l.useCallback(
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
    const p = a.placementState && Ja(a.placementState), h = p?.[0], m = p?.[1];
    return r ? null : /* @__PURE__ */ f(
      I.div,
      {
        "data-radix-popper-side": h,
        "data-radix-popper-align": m,
        ...o,
        ref: u
      }
    );
  }
);
Ml.displayName = Pl;
var Qa = "PopperContent", [ny, ry] = Sl(Qa), kl = l.forwardRef(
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
      sticky: p = "partial",
      hideWhenDetached: h = !1,
      updatePositionStrategy: m = "optimized",
      onPlaced: g,
      ...v
    } = e, y = xl(Qa, n), [w, b] = l.useState(null), C = B(t, b), [S, x] = l.useState(null), E = kn(S), P = E?.width ?? 0, T = E?.height ?? 0, N = r + (a !== "center" ? "-" + a : ""), O = typeof d == "number" ? d : { top: 0, right: 0, bottom: 0, left: 0, ...d }, R = Array.isArray(u) ? u : [u], F = R.length > 0, L = {
      padding: O,
      boundary: R.filter(ay),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: F
    }, { refs: _, floatingStyles: G, placement: W, isPositioned: U, middlewareData: $ } = Gg({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: N,
      whileElementsMounted: (...te) => Ag(...te, {
        animationFrame: m === "always"
      }),
      elements: {
        reference: y.anchor
      },
      middleware: [
        zg({ mainAxis: o + T, alignmentAxis: s }),
        c && Kg({
          mainAxis: !0,
          crossAxis: !1,
          limiter: p === "partial" ? jg() : void 0,
          ...L
        }),
        c && qg({ ...L }),
        Xg({
          ...L,
          apply: ({ elements: te, rects: ye, availableWidth: Q, availableHeight: oe }) => {
            const { width: de, height: We } = ye.reference, Me = te.floating.style;
            Me.setProperty("--radix-popper-available-width", `${Q}px`), Me.setProperty("--radix-popper-available-height", `${oe}px`), Me.setProperty("--radix-popper-anchor-width", `${de}px`), Me.setProperty("--radix-popper-anchor-height", `${We}px`);
          }
        }),
        S && Qg({ element: S, padding: i }),
        sy({ arrowWidth: P, arrowHeight: T }),
        h && Zg({
          strategy: "referenceHidden",
          ...L,
          // `hide` detects whether the anchor (reference) is clipped, so when
          // no explicit `collisionBoundary` is set we fall back to Floating
          // UI's default clipping ancestors (e.g. a scrollable menu). This
          // lets an occluded submenu hide once its anchor scrolls out of view
          // (#3237). The collision/size middlewares deliberately keep the
          // viewport-based default to avoid clamping content rendered inside
          // transformed or overflow-clipping portal containers.
          boundary: F ? L.boundary : void 0
        })
      ]
    }), D = y.setPlacementState;
    ue(() => (D(W), () => {
      D(void 0);
    }), [W, D]);
    const [K, X] = Ja(W), se = le(g);
    ue(() => {
      U && se?.();
    }, [U, se]);
    const fe = $.arrow?.x, ge = $.arrow?.y, Pe = $.arrow?.centerOffset !== 0, [Ce, V] = l.useState();
    return ue(() => {
      w && V(window.getComputedStyle(w).zIndex);
    }, [w]), /* @__PURE__ */ f(
      "div",
      {
        ref: _.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...G,
          transform: U ? G.transform : "translate(0, -200%)",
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
        children: /* @__PURE__ */ f(
          ny,
          {
            scope: n,
            placedSide: K,
            placedAlign: X,
            onArrowChange: x,
            arrowX: fe,
            arrowY: ge,
            shouldHideArrow: Pe,
            children: /* @__PURE__ */ f(
              I.div,
              {
                "data-side": K,
                "data-align": X,
                ...v,
                ref: C,
                style: {
                  ...v.style,
                  // if the PopperContent hasn't been placed yet (not all measurements done)
                  // we prevent animations so that users's animation don't kick in too early referring wrong sides
                  animation: U ? void 0 : "none"
                }
              }
            )
          }
        )
      }
    );
  }
);
kl.displayName = Qa;
var Rl = "PopperArrow", oy = {
  top: "bottom",
  right: "left",
  bottom: "top",
  left: "right"
}, _l = l.forwardRef(function(t, n) {
  const { __scopePopper: r, ...o } = t, a = ry(Rl, r), s = oy[a.placedSide];
  return (
    // we have to use an extra wrapper because `ResizeObserver` (used by `useSize`)
    // doesn't report size as we'd expect on SVG elements.
    // it reports their bounding box which is effectively the largest path inside the SVG.
    /* @__PURE__ */ f(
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
        children: /* @__PURE__ */ f(
          ey,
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
_l.displayName = Rl;
function ay(e) {
  return e !== null;
}
var sy = (e) => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    const { placement: n, rects: r, middlewareData: o } = t, s = o.arrow?.centerOffset !== 0, i = s ? 0 : e.arrowWidth, c = s ? 0 : e.arrowHeight, [u, d] = Ja(n), p = { start: "0%", center: "50%", end: "100%" }[d], h = (o.arrow?.x ?? 0) + i / 2, m = (o.arrow?.y ?? 0) + c / 2;
    let g = "", v = "";
    return u === "bottom" ? (g = s ? p : `${h}px`, v = `${-c}px`) : u === "top" ? (g = s ? p : `${h}px`, v = `${r.floating.height + c}px`) : u === "right" ? (g = `${-c}px`, v = s ? p : `${m}px`) : u === "left" && (g = `${r.floating.width + c}px`, v = s ? p : `${m}px`), { data: { x: g, y: v } };
  }
});
function Ja(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
var _n = El, nn = Ml, Tn = kl, Nn = _l, Ao = "rovingFocusGroup.onEntryFocus", iy = { bubbles: !1, cancelable: !0 }, Dn = "RovingFocusGroup", [Zo, Tl, cy] = Jt(Dn), [ly, wt] = ae(
  Dn,
  [cy]
), [uy, dy] = ly(Dn), Nl = l.forwardRef(
  (e, t) => /* @__PURE__ */ f(Zo.Provider, { scope: e.__scopeRovingFocusGroup, children: /* @__PURE__ */ f(Zo.Slot, { scope: e.__scopeRovingFocusGroup, children: /* @__PURE__ */ f(fy, { ...e, ref: t }) }) })
);
Nl.displayName = Dn;
var fy = l.forwardRef((e, t) => {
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
    ...p
  } = e, h = l.useRef(null), m = B(t, h), g = ct(a), [v, y] = pe({
    prop: s,
    defaultProp: i ?? null,
    onChange: c,
    caller: Dn
  }), [w, b] = l.useState(!1), C = le(u), S = Tl(n), x = l.useRef(!1), [E, P] = l.useState(0);
  return l.useEffect(() => {
    const T = h.current;
    if (T)
      return T.addEventListener(Ao, C), () => T.removeEventListener(Ao, C);
  }, [C]), /* @__PURE__ */ f(
    uy,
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
        () => P((T) => T + 1),
        []
      ),
      onFocusableItemRemove: l.useCallback(
        () => P((T) => T - 1),
        []
      ),
      children: /* @__PURE__ */ f(
        I.div,
        {
          tabIndex: w || E === 0 ? -1 : 0,
          "data-orientation": r,
          ...p,
          ref: m,
          style: { outline: "none", ...e.style },
          onMouseDown: k(e.onMouseDown, () => {
            x.current = !0;
          }),
          onFocus: k(e.onFocus, (T) => {
            const N = !x.current;
            if (T.target === T.currentTarget && N && !w) {
              const O = new CustomEvent(Ao, iy);
              if (T.currentTarget.dispatchEvent(O), !O.defaultPrevented) {
                const R = S().filter((W) => W.focusable), F = R.find((W) => W.active), L = R.find((W) => W.id === v), G = [F, L, ...R].filter(
                  Boolean
                ).map((W) => W.ref.current);
                Al(G, d);
              }
            }
            x.current = !1;
          }),
          onBlur: k(e.onBlur, () => b(!1))
        }
      )
    }
  );
}), Dl = "RovingFocusGroupItem", Ol = l.forwardRef(
  (e, t) => {
    const {
      __scopeRovingFocusGroup: n,
      focusable: r = !0,
      active: o = !1,
      tabStopId: a,
      children: s,
      ...i
    } = e, c = Re(), u = a || c, d = dy(Dl, n), p = d.currentTabStopId === u, h = Tl(n), { onFocusableItemAdd: m, onFocusableItemRemove: g, currentTabStopId: v } = d;
    return l.useEffect(() => {
      if (r)
        return m(), () => g();
    }, [r, m, g]), /* @__PURE__ */ f(
      Zo.ItemSlot,
      {
        scope: n,
        id: u,
        focusable: r,
        active: o,
        children: /* @__PURE__ */ f(
          I.span,
          {
            tabIndex: p ? 0 : -1,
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
              const w = my(y, d.orientation, d.dir);
              if (w !== void 0) {
                if (y.metaKey || y.ctrlKey || y.altKey || y.shiftKey) return;
                y.preventDefault();
                let C = h().filter((S) => S.focusable).map((S) => S.ref.current);
                if (w === "last") C.reverse();
                else if (w === "prev" || w === "next") {
                  w === "prev" && C.reverse();
                  const S = C.indexOf(y.currentTarget);
                  C = d.loop ? vy(C, S + 1) : C.slice(S + 1);
                }
                setTimeout(() => Al(C));
              }
            }),
            children: typeof s == "function" ? s({ isCurrentTabStop: p, hasTabStop: v != null }) : s
          }
        )
      }
    );
  }
);
Ol.displayName = Dl;
var py = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function hy(e, t) {
  return t !== "rtl" ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
function my(e, t, n) {
  const r = hy(e.key, n);
  if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(r)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(r)))
    return py[r];
}
function Al(e, t = !1) {
  const n = document.activeElement;
  for (const r of e)
    if (r === n || (r.focus({ preventScroll: t }), document.activeElement !== n)) return;
}
function vy(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
var Gr = Nl, Ur = Ol, Qo = ["Enter", " "], gy = ["ArrowDown", "PageUp", "Home"], Il = ["ArrowUp", "PageDown", "End"], yy = [...gy, ...Il], by = {
  ltr: [...Qo, "ArrowRight"],
  rtl: [...Qo, "ArrowLeft"]
}, wy = {
  ltr: ["ArrowLeft"],
  rtl: ["ArrowRight"]
}, On = "Menu", [yn, Cy, Sy] = Jt(On), [Nt, zr] = ae(On, [
  Sy,
  Je,
  wt
]), Kr = Je(), Fl = wt(), [xy, Dt] = Nt(On), [Ey, An] = Nt(On), Ll = (e) => {
  const { __scopeMenu: t, open: n = !1, children: r, dir: o, onOpenChange: a, modal: s = !0 } = e, i = Kr(t), [c, u] = l.useState(null), d = l.useRef(!1), p = le(a), h = ct(o);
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
    const m = () => p(!1);
    return window.addEventListener("blur", m), () => window.removeEventListener("blur", m);
  }, [n, p]), /* @__PURE__ */ f(_n, { ...i, children: /* @__PURE__ */ f(
    xy,
    {
      scope: t,
      open: n,
      onOpenChange: p,
      content: c,
      onContentChange: u,
      children: /* @__PURE__ */ f(
        Ey,
        {
          scope: t,
          onClose: l.useCallback(() => p(!1), [p]),
          isUsingKeyboardRef: d,
          dir: h,
          modal: s,
          children: r
        }
      )
    }
  ) });
};
Ll.displayName = On;
var Py = "MenuAnchor", es = l.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, ...r } = e, o = Kr(n);
    return /* @__PURE__ */ f(nn, { ...o, ...r, ref: t });
  }
);
es.displayName = Py;
var ts = "MenuPortal", [My, $l] = Nt(ts, {
  forceMount: void 0
}), Wl = (e) => {
  const { __scopeMenu: t, forceMount: n, children: r, container: o } = e, a = Dt(ts, t);
  return /* @__PURE__ */ f(My, { scope: t, forceMount: n, children: /* @__PURE__ */ f(ie, { present: n || a.open, children: /* @__PURE__ */ f(bt, { asChild: !0, container: o, children: r }) }) });
};
Wl.displayName = ts;
var Fe = "MenuContent", [ky, ns] = Nt(Fe), Vl = l.forwardRef(
  (e, t) => {
    const n = $l(Fe, e.__scopeMenu), { forceMount: r = n.forceMount, ...o } = e, a = Dt(Fe, e.__scopeMenu), s = An(Fe, e.__scopeMenu);
    return /* @__PURE__ */ f(yn.Provider, { scope: e.__scopeMenu, children: /* @__PURE__ */ f(ie, { present: r || a.open, children: /* @__PURE__ */ f(yn.Slot, { scope: e.__scopeMenu, children: s.modal ? /* @__PURE__ */ f(Ry, { ...o, ref: t }) : /* @__PURE__ */ f(_y, { ...o, ref: t }) }) }) });
  }
), Ry = l.forwardRef(
  (e, t) => {
    const n = Dt(Fe, e.__scopeMenu), r = l.useRef(null), o = B(t, r);
    return l.useEffect(() => {
      const a = r.current;
      if (a) return Lr(a);
    }, []), /* @__PURE__ */ f(
      rs,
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
), _y = l.forwardRef((e, t) => {
  const n = Dt(Fe, e.__scopeMenu);
  return /* @__PURE__ */ f(
    rs,
    {
      ...e,
      ref: t,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      disableOutsideScroll: !1,
      onDismiss: () => n.onOpenChange(!1)
    }
  );
}), Ty = /* @__PURE__ */ Rt("MenuContent.ScrollLock"), rs = l.forwardRef(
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
      onFocusOutside: p,
      onInteractOutside: h,
      onDismiss: m,
      disableOutsideScroll: g,
      ...v
    } = e, y = Dt(Fe, n), w = An(Fe, n), b = Kr(n), C = Fl(n), S = Cy(n), [x, E] = l.useState(null), P = l.useRef(null), T = B(t, P, y.onContentChange), N = l.useRef(0), O = l.useRef(""), R = l.useRef(0), F = l.useRef(null), L = l.useRef("right"), _ = l.useRef(0), G = g ? Pn : l.Fragment, W = g ? { as: Ty, allowPinchZoom: !0 } : void 0, U = (D) => {
      const K = O.current + D, X = S().filter((V) => !V.disabled), se = document.activeElement, fe = X.find((V) => V.ref.current === se)?.textValue, ge = X.map((V) => V.textValue), Pe = Hy(ge, K, fe), Ce = X.find((V) => V.textValue === Pe)?.ref.current;
      (function V(te) {
        O.current = te, window.clearTimeout(N.current), te !== "" && (N.current = window.setTimeout(() => V(""), 1e3));
      })(K), Ce && setTimeout(() => Ce.focus());
    };
    l.useEffect(() => () => window.clearTimeout(N.current), []), Ir();
    const $ = l.useCallback((D) => L.current === F.current?.side && Gy(D, F.current?.area), []);
    return /* @__PURE__ */ f(
      ky,
      {
        scope: n,
        searchRef: O,
        onItemEnter: l.useCallback(
          (D) => {
            $(D) && D.preventDefault();
          },
          [$]
        ),
        onItemLeave: l.useCallback(
          (D) => {
            $(D) || (P.current?.focus(), E(null));
          },
          [$]
        ),
        onTriggerLeave: l.useCallback(
          (D) => {
            $(D) && D.preventDefault();
          },
          [$]
        ),
        pointerGraceTimerRef: R,
        onPointerGraceIntentChange: l.useCallback((D) => {
          F.current = D;
        }, []),
        children: /* @__PURE__ */ f(G, { ...W, children: /* @__PURE__ */ f(
          En,
          {
            asChild: !0,
            trapped: o,
            onMountAutoFocus: k(a, (D) => {
              D.preventDefault(), P.current?.focus({ preventScroll: !0 });
            }),
            onUnmountAutoFocus: s,
            children: /* @__PURE__ */ f(
              yt,
              {
                asChild: !0,
                disableOutsidePointerEvents: i,
                onEscapeKeyDown: u,
                onPointerDownOutside: d,
                onFocusOutside: p,
                onInteractOutside: h,
                onDismiss: m,
                children: /* @__PURE__ */ f(
                  Gr,
                  {
                    asChild: !0,
                    ...C,
                    dir: w.dir,
                    orientation: "vertical",
                    loop: r,
                    currentTabStopId: x,
                    onCurrentTabStopIdChange: E,
                    onEntryFocus: k(c, (D) => {
                      w.isUsingKeyboardRef.current || D.preventDefault();
                    }),
                    preventScrollOnEntryFocus: !0,
                    children: /* @__PURE__ */ f(
                      Tn,
                      {
                        role: "menu",
                        "aria-orientation": "vertical",
                        "data-state": nu(y.open),
                        "data-radix-menu-content": "",
                        dir: w.dir,
                        ...b,
                        ...v,
                        ref: T,
                        style: { outline: "none", ...v.style },
                        onKeyDown: k(v.onKeyDown, (D) => {
                          const X = D.target.closest("[data-radix-menu-content]") === D.currentTarget, se = D.ctrlKey || D.altKey || D.metaKey, fe = D.key.length === 1;
                          X && (D.key === "Tab" && D.preventDefault(), !se && fe && U(D.key));
                          const ge = P.current;
                          if (D.target !== ge || !yy.includes(D.key)) return;
                          D.preventDefault();
                          const Ce = S().filter((V) => !V.disabled).map((V) => V.ref.current);
                          Il.includes(D.key) && Ce.reverse(), Vy(Ce);
                        }),
                        onBlur: k(e.onBlur, (D) => {
                          D.currentTarget.contains(D.target) || (window.clearTimeout(N.current), O.current = "");
                        }),
                        onPointerMove: k(
                          e.onPointerMove,
                          bn((D) => {
                            const K = D.target, X = _.current !== D.clientX;
                            if (D.currentTarget.contains(K) && X) {
                              const se = D.clientX > _.current ? "right" : "left";
                              L.current = se, _.current = D.clientX;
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
Vl.displayName = Fe;
var Ny = "MenuGroup", os = l.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, ...r } = e;
    return /* @__PURE__ */ f(I.div, { role: "group", ...r, ref: t });
  }
);
os.displayName = Ny;
var Dy = "MenuLabel", Bl = l.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, ...r } = e;
    return /* @__PURE__ */ f(I.div, { ...r, ref: t });
  }
);
Bl.displayName = Dy;
var gr = "MenuItem", Si = "menu.itemSelect", jr = l.forwardRef(
  (e, t) => {
    const { disabled: n = !1, onSelect: r, ...o } = e, a = l.useRef(null), s = An(gr, e.__scopeMenu), i = ns(gr, e.__scopeMenu), c = B(t, a), u = l.useRef(!1), d = () => {
      const p = a.current;
      if (!n && p) {
        const h = new CustomEvent(Si, { bubbles: !0, cancelable: !0 });
        p.addEventListener(Si, (m) => r?.(m), { once: !0 }), Da(p, h), h.defaultPrevented ? u.current = !1 : s.onClose();
      }
    };
    return /* @__PURE__ */ f(
      Hl,
      {
        ...o,
        ref: c,
        disabled: n,
        onClick: k(e.onClick, d),
        onPointerDown: (p) => {
          e.onPointerDown?.(p), u.current = !0;
        },
        onPointerUp: k(e.onPointerUp, (p) => {
          u.current || p.currentTarget?.click();
        }),
        onKeyDown: k(e.onKeyDown, (p) => {
          const h = i.searchRef.current !== "";
          n || h && p.key === " " || Qo.includes(p.key) && (p.currentTarget.click(), p.preventDefault());
        })
      }
    );
  }
);
jr.displayName = gr;
var Hl = l.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, disabled: r = !1, textValue: o, ...a } = e, s = ns(gr, n), i = Fl(n), c = l.useRef(null), u = B(t, c), [d, p] = l.useState(!1), [h, m] = l.useState("");
    return l.useEffect(() => {
      const g = c.current;
      g && m((g.textContent ?? "").trim());
    }, [a.children]), /* @__PURE__ */ f(
      yn.ItemSlot,
      {
        scope: n,
        disabled: r,
        textValue: o ?? h,
        children: /* @__PURE__ */ f(Ur, { asChild: !0, ...i, focusable: !r, children: /* @__PURE__ */ f(
          I.div,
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
            onFocus: k(e.onFocus, () => p(!0)),
            onBlur: k(e.onBlur, () => p(!1))
          }
        ) })
      }
    );
  }
), Oy = "MenuCheckboxItem", Yl = l.forwardRef(
  (e, t) => {
    const { checked: n = !1, onCheckedChange: r, ...o } = e;
    return /* @__PURE__ */ f(jl, { scope: e.__scopeMenu, checked: n, children: /* @__PURE__ */ f(
      jr,
      {
        role: "menuitemcheckbox",
        "aria-checked": yr(n) ? "mixed" : n,
        ...o,
        ref: t,
        "data-state": ss(n),
        onSelect: k(
          o.onSelect,
          () => r?.(yr(n) ? !0 : !n),
          { checkForDefaultPrevented: !1 }
        )
      }
    ) });
  }
);
Yl.displayName = Oy;
var Gl = "MenuRadioGroup", [Ay, Iy] = Nt(
  Gl,
  { value: void 0, onValueChange: () => {
  } }
), Ul = l.forwardRef(
  (e, t) => {
    const { value: n, onValueChange: r, ...o } = e, a = le(r);
    return /* @__PURE__ */ f(Ay, { scope: e.__scopeMenu, value: n, onValueChange: a, children: /* @__PURE__ */ f(os, { ...o, ref: t }) });
  }
);
Ul.displayName = Gl;
var zl = "MenuRadioItem", Kl = l.forwardRef(
  (e, t) => {
    const { value: n, ...r } = e, o = Iy(zl, e.__scopeMenu), a = n === o.value;
    return /* @__PURE__ */ f(jl, { scope: e.__scopeMenu, checked: a, children: /* @__PURE__ */ f(
      jr,
      {
        role: "menuitemradio",
        "aria-checked": a,
        ...r,
        ref: t,
        "data-state": ss(a),
        onSelect: k(
          r.onSelect,
          () => o.onValueChange?.(n),
          { checkForDefaultPrevented: !1 }
        )
      }
    ) });
  }
);
Kl.displayName = zl;
var as = "MenuItemIndicator", [jl, Fy] = Nt(
  as,
  { checked: !1 }
), ql = l.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, forceMount: r, ...o } = e, a = Fy(as, n);
    return /* @__PURE__ */ f(
      ie,
      {
        present: r || yr(a.checked) || a.checked === !0,
        children: /* @__PURE__ */ f(
          I.span,
          {
            ...o,
            ref: t,
            "data-state": ss(a.checked)
          }
        )
      }
    );
  }
);
ql.displayName = as;
var Ly = "MenuSeparator", Xl = l.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, ...r } = e;
    return /* @__PURE__ */ f(
      I.div,
      {
        role: "separator",
        "aria-orientation": "horizontal",
        ...r,
        ref: t
      }
    );
  }
);
Xl.displayName = Ly;
var $y = "MenuArrow", Zl = l.forwardRef(
  (e, t) => {
    const { __scopeMenu: n, ...r } = e, o = Kr(n);
    return /* @__PURE__ */ f(Nn, { ...o, ...r, ref: t });
  }
);
Zl.displayName = $y;
var Wy = "MenuSub", [jM, Ql] = Nt(Wy), un = "MenuSubTrigger", Jl = l.forwardRef(
  (e, t) => {
    const n = Dt(un, e.__scopeMenu), r = An(un, e.__scopeMenu), o = Ql(un, e.__scopeMenu), a = ns(un, e.__scopeMenu), s = l.useRef(null), { pointerGraceTimerRef: i, onPointerGraceIntentChange: c } = a, u = { __scopeMenu: e.__scopeMenu }, d = l.useCallback(() => {
      s.current && window.clearTimeout(s.current), s.current = null;
    }, []);
    l.useEffect(() => d, [d]), l.useEffect(() => {
      const h = i.current;
      return () => {
        window.clearTimeout(h), c(null);
      };
    }, [i, c]);
    const p = B(t, o.onTriggerChange);
    return /* @__PURE__ */ f(es, { asChild: !0, ...u, children: /* @__PURE__ */ f(
      Hl,
      {
        id: o.triggerId,
        "aria-haspopup": "menu",
        "aria-expanded": n.open,
        "aria-controls": n.open ? o.contentId : void 0,
        "data-state": nu(n.open),
        ...e,
        ref: p,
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
          e.disabled || m && h.key === " " || by[r.dir].includes(h.key) && (n.onOpenChange(!0), n.content?.focus(), h.preventDefault());
        })
      }
    ) });
  }
);
Jl.displayName = un;
var eu = "MenuSubContent", tu = l.forwardRef(
  (e, t) => {
    const n = $l(Fe, e.__scopeMenu), { forceMount: r = n.forceMount, align: o = "start", ...a } = e, s = Dt(Fe, e.__scopeMenu), i = An(Fe, e.__scopeMenu), c = Ql(eu, e.__scopeMenu), u = l.useRef(null), d = B(t, u);
    return /* @__PURE__ */ f(yn.Provider, { scope: e.__scopeMenu, children: /* @__PURE__ */ f(ie, { present: r || s.open, children: /* @__PURE__ */ f(yn.Slot, { scope: e.__scopeMenu, children: /* @__PURE__ */ f(
      rs,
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
        onOpenAutoFocus: (p) => {
          i.isUsingKeyboardRef.current && u.current?.focus(), p.preventDefault();
        },
        onCloseAutoFocus: (p) => p.preventDefault(),
        onFocusOutside: k(e.onFocusOutside, (p) => {
          p.target !== c.trigger && s.onOpenChange(!1);
        }),
        onEscapeKeyDown: k(e.onEscapeKeyDown, (p) => {
          i.onClose(), p.preventDefault();
        }),
        onKeyDown: k(e.onKeyDown, (p) => {
          const h = p.currentTarget.contains(p.target), m = wy[i.dir].includes(p.key);
          h && m && (s.onOpenChange(!1), c.trigger?.focus(), p.preventDefault());
        })
      }
    ) }) }) });
  }
);
tu.displayName = eu;
function nu(e) {
  return e ? "open" : "closed";
}
function yr(e) {
  return e === "indeterminate";
}
function ss(e) {
  return yr(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function Vy(e) {
  const t = document.activeElement;
  for (const n of e)
    if (n === t || (n.focus(), document.activeElement !== t)) return;
}
function By(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
function Hy(e, t, n) {
  const o = t.length > 1 && Array.from(t).every((u) => u === t[0]) ? t[0] : t, a = n ? e.indexOf(n) : -1;
  let s = By(e, Math.max(a, 0));
  o.length === 1 && (s = s.filter((u) => u !== n));
  const c = s.find(
    (u) => u.toLowerCase().startsWith(o.toLowerCase())
  );
  return c !== n ? c : void 0;
}
function Yy(e, t) {
  const { x: n, y: r } = e;
  let o = !1;
  for (let a = 0, s = t.length - 1; a < t.length; s = a++) {
    const i = t[a], c = t[s], u = i.x, d = i.y, p = c.x, h = c.y;
    d > r != h > r && n < (p - u) * (r - d) / (h - d) + u && (o = !o);
  }
  return o;
}
function Gy(e, t) {
  if (!t) return !1;
  const n = { x: e.clientX, y: e.clientY };
  return Yy(n, t);
}
function bn(e) {
  return (t) => t.pointerType === "mouse" ? e(t) : void 0;
}
var ru = Ll, ou = es, au = Wl, su = Vl, iu = os, cu = Bl, lu = jr, uu = Yl, du = Ul, fu = Kl, pu = ql, hu = Xl, mu = Zl, vu = Jl, gu = tu, qr = "ContextMenu", [Uy] = ae(qr, [
  zr
]), xe = zr(), [zy, yu] = Uy(qr), bu = (e) => {
  const { __scopeContextMenu: t, children: n, onOpenChange: r, open: o, dir: a, modal: s = !0 } = e, i = l.useRef(!1);
  {
    const p = l.useRef(!1);
    l.useEffect(() => {
      o === !0 && !i.current && !p.current && (p.current = !0, console.warn(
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
  return /* @__PURE__ */ f(
    zy,
    {
      scope: t,
      open: c,
      onOpenChange: u,
      modal: s,
      hasInteractedRef: i,
      children: /* @__PURE__ */ f(ru, { ...d, dir: a, open: c, onOpenChange: u, modal: s, children: n })
    }
  );
};
bu.displayName = qr;
var wu = "ContextMenuTrigger", Cu = l.forwardRef(
  (e, t) => {
    const { __scopeContextMenu: n, disabled: r = !1, ...o } = e, a = yu(wu, n), s = xe(n), i = l.useRef({ x: 0, y: 0 }), c = l.useRef({
      getBoundingClientRect: () => DOMRect.fromRect({ width: 0, height: 0, ...i.current })
    }), u = l.useRef(0), d = l.useCallback(
      () => window.clearTimeout(u.current),
      []
    ), p = (h) => {
      a.hasInteractedRef.current = !0, i.current = { x: h.clientX, y: h.clientY }, a.onOpenChange(!0);
    };
    return l.useEffect(() => d, [d]), l.useEffect(() => {
      r && d();
    }, [r, d]), /* @__PURE__ */ A(ve, { children: [
      /* @__PURE__ */ f(ou, { ...s, virtualRef: c }),
      /* @__PURE__ */ f(
        I.span,
        {
          "data-state": a.open ? "open" : "closed",
          "data-disabled": r ? "" : void 0,
          ...o,
          ref: t,
          style: { WebkitTouchCallout: "none", ...e.style },
          onContextMenu: r ? e.onContextMenu : k(e.onContextMenu, (h) => {
            d(), p(h), h.preventDefault();
          }),
          onPointerDown: r ? e.onPointerDown : k(
            e.onPointerDown,
            Xn((h) => {
              d(), a.open && a.onOpenChange(!1), u.current = window.setTimeout(() => p(h), 700);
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
Cu.displayName = wu;
var Ky = "ContextMenuPortal", Su = (e) => {
  const { __scopeContextMenu: t, ...n } = e, r = xe(t);
  return /* @__PURE__ */ f(au, { ...r, ...n });
};
Su.displayName = Ky;
var xu = "ContextMenuContent", Eu = l.forwardRef(
  (e, t) => {
    const { __scopeContextMenu: n, ...r } = e, o = yu(xu, n), a = xe(n), s = l.useRef(!1);
    return /* @__PURE__ */ f(
      su,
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
Eu.displayName = xu;
var jy = "ContextMenuGroup", qy = l.forwardRef(
  (e, t) => {
    const { __scopeContextMenu: n, ...r } = e, o = xe(n);
    return /* @__PURE__ */ f(iu, { ...o, ...r, ref: t });
  }
);
qy.displayName = jy;
var Xy = "ContextMenuLabel", Pu = l.forwardRef(
  (e, t) => {
    const { __scopeContextMenu: n, ...r } = e, o = xe(n);
    return /* @__PURE__ */ f(cu, { ...o, ...r, ref: t });
  }
);
Pu.displayName = Xy;
var Zy = "ContextMenuItem", Mu = l.forwardRef(
  (e, t) => {
    const { __scopeContextMenu: n, ...r } = e, o = xe(n);
    return /* @__PURE__ */ f(lu, { ...o, ...r, ref: t });
  }
);
Mu.displayName = Zy;
var Qy = "ContextMenuCheckboxItem", Jy = l.forwardRef((e, t) => {
  const { __scopeContextMenu: n, ...r } = e, o = xe(n);
  return /* @__PURE__ */ f(uu, { ...o, ...r, ref: t });
});
Jy.displayName = Qy;
var eb = "ContextMenuRadioGroup", tb = l.forwardRef((e, t) => {
  const { __scopeContextMenu: n, ...r } = e, o = xe(n);
  return /* @__PURE__ */ f(du, { ...o, ...r, ref: t });
});
tb.displayName = eb;
var nb = "ContextMenuRadioItem", rb = l.forwardRef((e, t) => {
  const { __scopeContextMenu: n, ...r } = e, o = xe(n);
  return /* @__PURE__ */ f(fu, { ...o, ...r, ref: t });
});
rb.displayName = nb;
var ob = "ContextMenuItemIndicator", ab = l.forwardRef((e, t) => {
  const { __scopeContextMenu: n, ...r } = e, o = xe(n);
  return /* @__PURE__ */ f(pu, { ...o, ...r, ref: t });
});
ab.displayName = ob;
var sb = "ContextMenuSeparator", ku = l.forwardRef((e, t) => {
  const { __scopeContextMenu: n, ...r } = e, o = xe(n);
  return /* @__PURE__ */ f(hu, { ...o, ...r, ref: t });
});
ku.displayName = sb;
var ib = "ContextMenuArrow", cb = l.forwardRef(
  (e, t) => {
    const { __scopeContextMenu: n, ...r } = e, o = xe(n);
    return /* @__PURE__ */ f(mu, { ...o, ...r, ref: t });
  }
);
cb.displayName = ib;
var lb = "ContextMenuSubTrigger", ub = l.forwardRef((e, t) => {
  const { __scopeContextMenu: n, ...r } = e, o = xe(n);
  return /* @__PURE__ */ f(vu, { ...o, ...r, ref: t });
});
ub.displayName = lb;
var db = "ContextMenuSubContent", fb = l.forwardRef((e, t) => {
  const { __scopeContextMenu: n, ...r } = e, o = xe(n);
  return /* @__PURE__ */ f(
    gu,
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
fb.displayName = db;
function Xn(e) {
  return (t) => t.pointerType !== "mouse" ? e(t) : void 0;
}
var pb = bu, hb = Cu, mb = Su, vb = Eu, gb = Pu, yb = Mu, bb = ku, Xr = "DropdownMenu", [wb] = ae(
  Xr,
  [zr]
), Ee = zr(), [Cb, Ru] = wb(Xr), _u = (e) => {
  const {
    __scopeDropdownMenu: t,
    children: n,
    dir: r,
    open: o,
    defaultOpen: a,
    onOpenChange: s,
    modal: i = !0
  } = e, c = Ee(t), u = l.useRef(null), [d, p] = pe({
    prop: o,
    defaultProp: a ?? !1,
    onChange: s,
    caller: Xr
  });
  return /* @__PURE__ */ f(
    Cb,
    {
      scope: t,
      triggerId: Re(),
      triggerRef: u,
      contentId: Re(),
      open: d,
      onOpenChange: p,
      onOpenToggle: l.useCallback(() => p((h) => !h), [p]),
      modal: i,
      children: /* @__PURE__ */ f(ru, { ...c, open: d, onOpenChange: p, dir: r, modal: i, children: n })
    }
  );
};
_u.displayName = Xr;
var Tu = "DropdownMenuTrigger", Nu = l.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, disabled: r = !1, ...o } = e, a = Ru(Tu, n), s = Ee(n), i = B(t, a.triggerRef);
    return /* @__PURE__ */ f(ou, { asChild: !0, ...s, children: /* @__PURE__ */ f(
      I.button,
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
Nu.displayName = Tu;
var Sb = "DropdownMenuPortal", Du = (e) => {
  const { __scopeDropdownMenu: t, ...n } = e, r = Ee(t);
  return /* @__PURE__ */ f(au, { ...r, ...n });
};
Du.displayName = Sb;
var Ou = "DropdownMenuContent", Au = l.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, ...r } = e, o = Ru(Ou, n), a = Ee(n), s = l.useRef(!1);
    return /* @__PURE__ */ f(
      su,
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
Au.displayName = Ou;
var xb = "DropdownMenuGroup", Eb = l.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, ...r } = e, o = Ee(n);
    return /* @__PURE__ */ f(iu, { ...o, ...r, ref: t });
  }
);
Eb.displayName = xb;
var Pb = "DropdownMenuLabel", Mb = l.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, ...r } = e, o = Ee(n);
    return /* @__PURE__ */ f(cu, { ...o, ...r, ref: t });
  }
);
Mb.displayName = Pb;
var kb = "DropdownMenuItem", Iu = l.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, ...r } = e, o = Ee(n);
    return /* @__PURE__ */ f(lu, { ...o, ...r, ref: t });
  }
);
Iu.displayName = kb;
var Rb = "DropdownMenuCheckboxItem", _b = l.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...r } = e, o = Ee(n);
  return /* @__PURE__ */ f(uu, { ...o, ...r, ref: t });
});
_b.displayName = Rb;
var Tb = "DropdownMenuRadioGroup", Nb = l.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...r } = e, o = Ee(n);
  return /* @__PURE__ */ f(du, { ...o, ...r, ref: t });
});
Nb.displayName = Tb;
var Db = "DropdownMenuRadioItem", Ob = l.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...r } = e, o = Ee(n);
  return /* @__PURE__ */ f(fu, { ...o, ...r, ref: t });
});
Ob.displayName = Db;
var Ab = "DropdownMenuItemIndicator", Ib = l.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...r } = e, o = Ee(n);
  return /* @__PURE__ */ f(pu, { ...o, ...r, ref: t });
});
Ib.displayName = Ab;
var Fb = "DropdownMenuSeparator", Fu = l.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...r } = e, o = Ee(n);
  return /* @__PURE__ */ f(hu, { ...o, ...r, ref: t });
});
Fu.displayName = Fb;
var Lb = "DropdownMenuArrow", $b = l.forwardRef(
  (e, t) => {
    const { __scopeDropdownMenu: n, ...r } = e, o = Ee(n);
    return /* @__PURE__ */ f(mu, { ...o, ...r, ref: t });
  }
);
$b.displayName = Lb;
var Wb = "DropdownMenuSubTrigger", Vb = l.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...r } = e, o = Ee(n);
  return /* @__PURE__ */ f(vu, { ...o, ...r, ref: t });
});
Vb.displayName = Wb;
var Bb = "DropdownMenuSubContent", Hb = l.forwardRef((e, t) => {
  const { __scopeDropdownMenu: n, ...r } = e, o = Ee(n);
  return /* @__PURE__ */ f(
    gu,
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
Hb.displayName = Bb;
var Yb = _u, Gb = Nu, Ub = Du, zb = Au, Kb = Iu, jb = Fu, Io, Zr = "HoverCard", [Lu] = ae(Zr, [
  Je
]), Qr = Je(), [qb, Jr] = Lu(Zr), $u = (e) => {
  const {
    __scopeHoverCard: t,
    children: n,
    open: r,
    defaultOpen: o,
    onOpenChange: a,
    openDelay: s = 700,
    closeDelay: i = 300
  } = e, c = Qr(t), u = l.useRef(0), d = l.useRef(0), p = l.useRef(!1), h = l.useRef(!1), [m, g] = pe({
    prop: r,
    defaultProp: o ?? !1,
    onChange: a,
    caller: Zr
  }), v = l.useCallback(() => {
    clearTimeout(d.current), u.current = window.setTimeout(() => g(!0), s);
  }, [s, g]), y = l.useCallback(() => {
    clearTimeout(u.current), !p.current && !h.current && (d.current = window.setTimeout(() => g(!1), i));
  }, [i, g]), w = l.useCallback(() => g(!1), [g]);
  return l.useEffect(() => () => {
    clearTimeout(u.current), clearTimeout(d.current);
  }, []), /* @__PURE__ */ f(
    qb,
    {
      scope: t,
      open: m,
      onOpenChange: g,
      onOpen: v,
      onClose: y,
      onDismiss: w,
      hasSelectionRef: p,
      isPointerDownOnContentRef: h,
      children: /* @__PURE__ */ f(_n, { ...c, children: n })
    }
  );
};
$u.displayName = Zr;
var Wu = "HoverCardTrigger", Vu = l.forwardRef(
  (e, t) => {
    const { __scopeHoverCard: n, ...r } = e, o = Jr(Wu, n), a = Qr(n);
    return /* @__PURE__ */ f(nn, { asChild: !0, ...a, children: /* @__PURE__ */ f(
      I.a,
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
Vu.displayName = Wu;
var is = "HoverCardPortal", [Xb, Zb] = Lu(is, {
  forceMount: void 0
}), Bu = (e) => {
  const { __scopeHoverCard: t, forceMount: n, children: r, container: o } = e, a = Jr(is, t);
  return /* @__PURE__ */ f(Xb, { scope: t, forceMount: n, children: /* @__PURE__ */ f(ie, { present: n || a.open, children: /* @__PURE__ */ f(bt, { asChild: !0, container: o, children: r }) }) });
};
Bu.displayName = is;
var br = "HoverCardContent", Hu = l.forwardRef(
  (e, t) => {
    const n = Zb(br, e.__scopeHoverCard), { forceMount: r = n.forceMount, ...o } = e, a = Jr(br, e.__scopeHoverCard);
    return /* @__PURE__ */ f(ie, { present: r || a.open, children: /* @__PURE__ */ f(
      Qb,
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
Hu.displayName = br;
var Qb = l.forwardRef((e, t) => {
  const {
    __scopeHoverCard: n,
    onEscapeKeyDown: r,
    onPointerDownOutside: o,
    onFocusOutside: a,
    onInteractOutside: s,
    ...i
  } = e, c = Jr(br, n), u = Qr(n), d = l.useRef(null), p = B(t, d), [h, m] = l.useState(!1);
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
    d.current && tw(d.current).forEach((v) => v.setAttribute("tabindex", "-1"));
  }), /* @__PURE__ */ f(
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
      children: /* @__PURE__ */ f(
        Tn,
        {
          ...u,
          ...i,
          onPointerDown: k(i.onPointerDown, (g) => {
            g.currentTarget.contains(g.target) && m(!0), c.hasSelectionRef.current = !1, c.isPointerDownOnContentRef.current = !0;
          }),
          ref: p,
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
}), Jb = "HoverCardArrow", ew = l.forwardRef(
  (e, t) => {
    const { __scopeHoverCard: n, ...r } = e, o = Qr(n);
    return /* @__PURE__ */ f(Nn, { ...o, ...r, ref: t });
  }
);
ew.displayName = Jb;
function wr(e) {
  return (t) => t.pointerType === "touch" ? void 0 : e();
}
function tw(e) {
  const t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (r) => r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
  });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return t;
}
var nw = $u, rw = Vu, ow = Bu, aw = Hu;
function wn(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
var eo = "Popover", [Yu] = ae(eo, [
  Je
]), In = Je(), [sw, Ct] = Yu(eo), Gu = (e) => {
  const {
    __scopePopover: t,
    children: n,
    open: r,
    defaultOpen: o,
    onOpenChange: a,
    modal: s = !1
  } = e, i = In(t), c = l.useRef(null), [u, d] = l.useState(!1), [p, h] = pe({
    prop: r,
    defaultProp: o ?? !1,
    onChange: a,
    caller: eo
  });
  return /* @__PURE__ */ f(_n, { ...i, children: /* @__PURE__ */ f(
    sw,
    {
      scope: t,
      contentId: Re(),
      triggerRef: c,
      open: p,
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
Gu.displayName = eo;
var Uu = "PopoverAnchor", iw = l.forwardRef(
  (e, t) => {
    const { __scopePopover: n, ...r } = e, o = Ct(Uu, n), a = In(n), { onCustomAnchorAdd: s, onCustomAnchorRemove: i } = o;
    return l.useEffect(() => (s(), () => i()), [s, i]), /* @__PURE__ */ f(nn, { ...a, ...r, ref: t });
  }
);
iw.displayName = Uu;
var zu = "PopoverTrigger", Ku = l.forwardRef(
  (e, t) => {
    const { __scopePopover: n, ...r } = e, o = Ct(zu, n), a = In(n), s = B(t, o.triggerRef), i = /* @__PURE__ */ f(
      I.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": o.open,
        "aria-controls": o.open ? o.contentId : void 0,
        "data-state": Qu(o.open),
        ...r,
        ref: s,
        onClick: k(e.onClick, o.onOpenToggle)
      }
    );
    return o.hasCustomAnchor ? i : /* @__PURE__ */ f(nn, { asChild: !0, ...a, children: i });
  }
);
Ku.displayName = zu;
var cs = "PopoverPortal", [cw, lw] = Yu(cs, {
  forceMount: void 0
}), ju = (e) => {
  const { __scopePopover: t, forceMount: n, children: r, container: o } = e, a = Ct(cs, t);
  return /* @__PURE__ */ f(cw, { scope: t, forceMount: n, children: /* @__PURE__ */ f(ie, { present: n || a.open, children: /* @__PURE__ */ f(bt, { asChild: !0, container: o, children: r }) }) });
};
ju.displayName = cs;
var Kt = "PopoverContent", qu = l.forwardRef(
  (e, t) => {
    const n = lw(Kt, e.__scopePopover), { forceMount: r = n.forceMount, ...o } = e, a = Ct(Kt, e.__scopePopover);
    return /* @__PURE__ */ f(ie, { present: r || a.open, children: a.modal ? /* @__PURE__ */ f(dw, { ...o, ref: t }) : /* @__PURE__ */ f(fw, { ...o, ref: t }) });
  }
);
qu.displayName = Kt;
var uw = /* @__PURE__ */ Rt("PopoverContent.RemoveScroll"), dw = l.forwardRef(
  (e, t) => {
    const n = Ct(Kt, e.__scopePopover), r = l.useRef(null), o = B(t, r), a = l.useRef(!1);
    return l.useEffect(() => {
      const s = r.current;
      if (s) return Lr(s);
    }, []), /* @__PURE__ */ f(Pn, { as: uw, allowPinchZoom: !0, children: /* @__PURE__ */ f(
      Xu,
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
), fw = l.forwardRef(
  (e, t) => {
    const n = Ct(Kt, e.__scopePopover), r = l.useRef(!1), o = l.useRef(!1);
    return /* @__PURE__ */ f(
      Xu,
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
), Xu = l.forwardRef(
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
      ...p
    } = e, h = Ct(Kt, n), m = In(n);
    return Ir(), /* @__PURE__ */ f(
      En,
      {
        asChild: !0,
        loop: !0,
        trapped: r,
        onMountAutoFocus: o,
        onUnmountAutoFocus: a,
        children: /* @__PURE__ */ f(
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
            children: /* @__PURE__ */ f(
              Tn,
              {
                "data-state": Qu(h.open),
                role: "dialog",
                id: h.contentId,
                ...m,
                ...p,
                ref: t,
                style: {
                  ...p.style,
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
), Zu = "PopoverClose", pw = l.forwardRef(
  (e, t) => {
    const { __scopePopover: n, ...r } = e, o = Ct(Zu, n);
    return /* @__PURE__ */ f(
      I.button,
      {
        type: "button",
        ...r,
        ref: t,
        onClick: k(e.onClick, () => o.onOpenChange(!1))
      }
    );
  }
);
pw.displayName = Zu;
var hw = "PopoverArrow", mw = l.forwardRef(
  (e, t) => {
    const { __scopePopover: n, ...r } = e, o = In(n);
    return /* @__PURE__ */ f(Nn, { ...o, ...r, ref: t });
  }
);
mw.displayName = hw;
function Qu(e) {
  return e ? "open" : "closed";
}
var vw = Gu, gw = Ku, yw = ju, bw = qu, ls = "Progress", us = 100, [ww] = ae(ls), [Cw, Sw] = ww(ls), Ju = l.forwardRef(
  (e, t) => {
    const {
      __scopeProgress: n,
      value: r = null,
      max: o,
      getValueLabel: a = xw,
      ...s
    } = e;
    (o || o === 0) && !xi(o) && console.error(Ew(`${o}`, "Progress"));
    const i = xi(o) ? o : us;
    r !== null && !Ei(r, i) && console.error(Pw(`${r}`, "Progress"));
    const c = Ei(r, i) ? r : null, u = Cr(c) ? a(c, i) : void 0;
    return /* @__PURE__ */ f(Cw, { scope: n, value: c, max: i, children: /* @__PURE__ */ f(
      I.div,
      {
        "aria-valuemax": i,
        "aria-valuemin": 0,
        "aria-valuenow": Cr(c) ? c : void 0,
        "aria-valuetext": u,
        role: "progressbar",
        "data-state": nd(c, i),
        "data-value": c ?? void 0,
        "data-max": i,
        ...s,
        ref: t
      }
    ) });
  }
);
Ju.displayName = ls;
var ed = "ProgressIndicator", td = l.forwardRef(
  (e, t) => {
    const { __scopeProgress: n, ...r } = e, o = Sw(ed, n);
    return /* @__PURE__ */ f(
      I.div,
      {
        "data-state": nd(o.value, o.max),
        "data-value": o.value ?? void 0,
        "data-max": o.max,
        ...r,
        ref: t
      }
    );
  }
);
td.displayName = ed;
function xw(e, t) {
  return `${Math.round(e / t * 100)}%`;
}
function nd(e, t) {
  return e == null ? "indeterminate" : e === t ? "complete" : "loading";
}
function Cr(e) {
  return typeof e == "number";
}
function xi(e) {
  return Cr(e) && !isNaN(e) && e > 0;
}
function Ei(e, t) {
  return Cr(e) && !isNaN(e) && e <= t && e >= 0;
}
function Ew(e, t) {
  return `Invalid prop \`max\` of value \`${e}\` supplied to \`${t}\`. Only numbers greater than 0 are valid max values. Defaulting to \`${us}\`.`;
}
function Pw(e, t) {
  return `Invalid prop \`value\` of value \`${e}\` supplied to \`${t}\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${us} if no \`max\` prop is set)
  - \`null\` or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`;
}
var Mw = Ju, kw = td, ds = "Radio", [Rw, rd] = ae(ds), [_w, to] = Rw(ds);
function od(e) {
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
  } = e, [p, h] = l.useState(null), [m, g] = l.useState(null), v = l.useRef(!1), y = p ? !!a || !!p.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    !0
  ), w = {
    checked: n,
    disabled: o,
    required: c,
    name: s,
    form: a,
    value: u,
    control: p,
    setControl: h,
    hasConsumerStoppedPropagationRef: v,
    isFormControl: y,
    bubbleInput: m,
    setBubbleInput: g,
    onCheck: () => i?.()
  };
  return /* @__PURE__ */ f(_w, { scope: t, ...w, children: Nw(d) ? d(w) : r });
}
var ad = "RadioTrigger", fs = l.forwardRef(
  ({ __scopeRadio: e, onClick: t, ...n }, r) => {
    const {
      checked: o,
      disabled: a,
      value: s,
      setControl: i,
      onCheck: c,
      hasConsumerStoppedPropagationRef: u,
      isFormControl: d,
      bubbleInput: p
    } = to(ad, e), h = B(r, i);
    return /* @__PURE__ */ f(
      I.button,
      {
        type: "button",
        role: "radio",
        "aria-checked": o,
        "data-state": ld(o),
        "data-disabled": a ? "" : void 0,
        disabled: a,
        value: s,
        ...n,
        ref: h,
        onClick: k(t, (m) => {
          o || c(), p && d && (u.current = m.isPropagationStopped(), u.current || m.stopPropagation());
        })
      }
    );
  }
);
fs.displayName = ad;
var Tw = l.forwardRef(
  (e, t) => {
    const { __scopeRadio: n, name: r, checked: o, required: a, disabled: s, value: i, onCheck: c, form: u, ...d } = e;
    return /* @__PURE__ */ f(
      od,
      {
        __scopeRadio: n,
        checked: o,
        disabled: s,
        required: a,
        onCheck: c,
        name: r,
        form: u,
        value: i,
        internal_do_not_use_render: ({ isFormControl: p }) => /* @__PURE__ */ A(ve, { children: [
          /* @__PURE__ */ f(
            fs,
            {
              ...d,
              ref: t,
              __scopeRadio: n
            }
          ),
          p && /* @__PURE__ */ f(
            ps,
            {
              __scopeRadio: n
            }
          )
        ] })
      }
    );
  }
);
Tw.displayName = ds;
var sd = "RadioIndicator", id = l.forwardRef(
  (e, t) => {
    const { __scopeRadio: n, forceMount: r, ...o } = e, a = to(sd, n);
    return /* @__PURE__ */ f(ie, { present: r || a.checked, children: /* @__PURE__ */ f(
      I.span,
      {
        "data-state": ld(a.checked),
        "data-disabled": a.disabled ? "" : void 0,
        ...o,
        ref: t
      }
    ) });
  }
);
id.displayName = sd;
var cd = "RadioBubbleInput", ps = l.forwardRef(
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
      setBubbleInput: p,
      hasConsumerStoppedPropagationRef: h
    } = to(cd, e), m = B(n, p), g = Mn(o), v = kn(r);
    l.useEffect(() => {
      const w = d;
      if (!w) return;
      const b = window.HTMLInputElement.prototype, S = Object.getOwnPropertyDescriptor(
        b,
        "checked"
      ).set, x = !h.current;
      if (g !== o && S) {
        const E = new Event("click", { bubbles: x });
        S.call(w, o), w.dispatchEvent(E);
      }
    }, [d, g, o, h]);
    const y = l.useRef(o);
    return /* @__PURE__ */ f(
      I.input,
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
ps.displayName = cd;
function Nw(e) {
  return typeof e == "function";
}
function ld(e) {
  return e ? "checked" : "unchecked";
}
var Dw = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"], no = "RadioGroup", [Ow] = ae(no, [
  wt,
  rd
]), ud = wt(), ro = rd(), [Aw, Iw] = Ow(no), hs = l.forwardRef(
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
      onValueChange: p,
      ...h
    } = e, m = ud(n), g = ct(u), [v, y] = pe({
      prop: a,
      defaultProp: o ?? null,
      onChange: p,
      caller: no
    });
    return /* @__PURE__ */ f(
      Aw,
      {
        scope: n,
        name: r,
        required: s,
        disabled: i,
        value: v,
        onValueChange: y,
        children: /* @__PURE__ */ f(
          Gr,
          {
            asChild: !0,
            ...m,
            orientation: c,
            dir: g,
            loop: d,
            children: /* @__PURE__ */ f(
              I.div,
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
hs.displayName = no;
var Fw = "RadioGroupItem", Lw = "RadioGroupItemProvider", dd = "RadioGroupItemTrigger", $w = "RadioGroupItemBubbleInput";
function Ww(e) {
  const {
    __scopeRadioGroup: t,
    value: n,
    disabled: r,
    children: o,
    // @ts-expect-error
    internal_do_not_use_render: a
  } = e, s = Iw(Lw, t), i = ro(t), c = s.disabled || r;
  return /* @__PURE__ */ f(
    od,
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
var fd = l.forwardRef((e, t) => {
  const { __scopeRadioGroup: n, ...r } = e, o = ud(n), a = ro(n), { checked: s, disabled: i } = to(dd, a.__scopeRadio), c = l.useRef(null), u = B(t, c), d = l.useRef(!1);
  return l.useEffect(() => {
    const p = (m) => {
      Dw.includes(m.key) && (d.current = !0);
    }, h = () => d.current = !1;
    return document.addEventListener("keydown", p), document.addEventListener("keyup", h), () => {
      document.removeEventListener("keydown", p), document.removeEventListener("keyup", h);
    };
  }, []), /* @__PURE__ */ f(
    Ur,
    {
      asChild: !0,
      ...o,
      focusable: !i,
      active: s,
      children: /* @__PURE__ */ f(
        fs,
        {
          ...a,
          ...r,
          ref: u,
          onKeyDown: k(r.onKeyDown, (p) => {
            p.key === "Enter" && p.preventDefault();
          }),
          onFocus: k(r.onFocus, () => {
            d.current && c.current?.click();
          })
        }
      )
    }
  );
});
fd.displayName = dd;
var pd = l.forwardRef(
  (e, t) => {
    const { __scopeRadioGroup: n, value: r, disabled: o, ...a } = e;
    return /* @__PURE__ */ f(
      Ww,
      {
        __scopeRadioGroup: n,
        value: r,
        disabled: o,
        internal_do_not_use_render: ({ isFormControl: s }) => /* @__PURE__ */ A(ve, { children: [
          /* @__PURE__ */ f(
            fd,
            {
              ...a,
              ref: t,
              __scopeRadioGroup: n
            }
          ),
          s && /* @__PURE__ */ f(
            hd,
            {
              __scopeRadioGroup: n
            }
          )
        ] })
      }
    );
  }
);
pd.displayName = Fw;
var hd = l.forwardRef((e, t) => {
  const { __scopeRadioGroup: n, ...r } = e, o = ro(n);
  return /* @__PURE__ */ f(ps, { ...o, ...r, ref: t });
});
hd.displayName = $w;
var Vw = "RadioGroupIndicator", md = l.forwardRef(
  (e, t) => {
    const { __scopeRadioGroup: n, ...r } = e, o = ro(n);
    return /* @__PURE__ */ f(id, { ...o, ...r, ref: t });
  }
);
md.displayName = Vw;
function Bw(e, t) {
  return l.useReducer((n, r) => t[n][r] ?? n, e);
}
var ms = "ScrollArea", [vd] = ae(ms), [Hw, $e] = vd(ms), gd = l.forwardRef(
  (e, t) => {
    const {
      __scopeScrollArea: n,
      type: r = "hover",
      dir: o,
      scrollHideDelay: a = 600,
      ...s
    } = e, [i, c] = l.useState(null), [u, d] = l.useState(null), [p, h] = l.useState(null), [m, g] = l.useState(null), [v, y] = l.useState(null), [w, b] = l.useState(0), [C, S] = l.useState(0), [x, E] = l.useState(!1), [P, T] = l.useState(!1), N = B(t, c), O = ct(o);
    return /* @__PURE__ */ f(
      Hw,
      {
        scope: n,
        type: r,
        dir: O,
        scrollHideDelay: a,
        scrollArea: i,
        viewport: u,
        onViewportChange: d,
        content: p,
        onContentChange: h,
        scrollbarX: m,
        onScrollbarXChange: g,
        scrollbarXEnabled: x,
        onScrollbarXEnabledChange: E,
        scrollbarY: v,
        onScrollbarYChange: y,
        scrollbarYEnabled: P,
        onScrollbarYEnabledChange: T,
        onCornerWidthChange: b,
        onCornerHeightChange: S,
        children: /* @__PURE__ */ f(
          I.div,
          {
            dir: O,
            ...s,
            ref: N,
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
gd.displayName = ms;
var yd = "ScrollAreaViewport", bd = l.forwardRef(
  (e, t) => {
    const { __scopeScrollArea: n, children: r, nonce: o, ...a } = e, s = $e(yd, n), i = l.useRef(null), c = B(t, i, s.onViewportChange);
    return /* @__PURE__ */ A(ve, { children: [
      /* @__PURE__ */ f(Yw, { nonce: o }),
      /* @__PURE__ */ f(
        I.div,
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
          children: /* @__PURE__ */ f("div", { ref: s.onContentChange, style: { minWidth: "100%", display: "table" }, children: r })
        }
      )
    ] });
  }
);
bd.displayName = yd;
var Yw = l.memo(
  ({ nonce: e }) => /* @__PURE__ */ f(
    "style",
    {
      dangerouslySetInnerHTML: {
        __html: "[data-radix-scroll-area-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-scroll-area-viewport]::-webkit-scrollbar{display:none}"
      },
      nonce: e
    }
  ),
  (e, t) => e.nonce === t.nonce
), et = "ScrollAreaScrollbar", wd = l.forwardRef(
  (e, t) => {
    const { forceMount: n, ...r } = e, o = $e(et, e.__scopeScrollArea), { onScrollbarXEnabledChange: a, onScrollbarYEnabledChange: s } = o, i = e.orientation === "horizontal";
    return l.useEffect(() => (i ? a(!0) : s(!0), () => {
      i ? a(!1) : s(!1);
    }), [i, a, s]), o.type === "hover" ? /* @__PURE__ */ f(Gw, { ...r, ref: t, forceMount: n }) : o.type === "scroll" ? /* @__PURE__ */ f(Uw, { ...r, ref: t, forceMount: n }) : o.type === "auto" ? /* @__PURE__ */ f(Cd, { ...r, ref: t, forceMount: n }) : o.type === "always" ? /* @__PURE__ */ f(vs, { ...r, ref: t, "data-state": "visible" }) : null;
  }
);
wd.displayName = et;
var Gw = l.forwardRef((e, t) => {
  const { forceMount: n, ...r } = e, o = $e(et, e.__scopeScrollArea), [a, s] = l.useState(!1);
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
  }, [o.scrollArea, o.scrollHideDelay]), /* @__PURE__ */ f(ie, { present: n || a, children: /* @__PURE__ */ f(
    Cd,
    {
      "data-state": a ? "visible" : "hidden",
      ...r,
      ref: t
    }
  ) });
}), Uw = l.forwardRef((e, t) => {
  const { forceMount: n, ...r } = e, o = $e(et, e.__scopeScrollArea), a = e.orientation === "horizontal", s = ao(() => c("SCROLL_END"), 100), [i, c] = Bw("hidden", {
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
      let p = u[d];
      const h = () => {
        const m = u[d];
        p !== m && (c("SCROLL"), s()), p = m;
      };
      return u.addEventListener("scroll", h), () => u.removeEventListener("scroll", h);
    }
  }, [o.viewport, a, c, s]), /* @__PURE__ */ f(ie, { present: n || i !== "hidden", children: /* @__PURE__ */ f(
    vs,
    {
      "data-state": i === "hidden" ? "hidden" : "visible",
      ...r,
      ref: t,
      onPointerEnter: k(e.onPointerEnter, () => c("POINTER_ENTER")),
      onPointerLeave: k(e.onPointerLeave, () => c("POINTER_LEAVE"))
    }
  ) });
}), Cd = l.forwardRef((e, t) => {
  const n = $e(et, e.__scopeScrollArea), { forceMount: r, ...o } = e, [a, s] = l.useState(!1), i = e.orientation === "horizontal", c = ao(() => {
    if (n.viewport) {
      const u = n.viewport.offsetWidth < n.viewport.scrollWidth, d = n.viewport.offsetHeight < n.viewport.scrollHeight;
      s(i ? u : d);
    }
  }, 10);
  return jt(n.viewport, c), jt(n.content, c), /* @__PURE__ */ f(ie, { present: r || a, children: /* @__PURE__ */ f(
    vs,
    {
      "data-state": a ? "visible" : "hidden",
      ...o,
      ref: t
    }
  ) });
}), vs = l.forwardRef((e, t) => {
  const { orientation: n = "vertical", ...r } = e, o = $e(et, e.__scopeScrollArea), a = l.useRef(null), s = l.useRef(0), [i, c] = l.useState({
    content: 0,
    viewport: 0,
    scrollbar: { size: 0, paddingStart: 0, paddingEnd: 0 }
  }), u = Md(i.viewport, i.content), d = {
    ...r,
    sizes: i,
    onSizesChange: c,
    hasThumb: u > 0 && u < 1,
    onThumbChange: (h) => a.current = h,
    onThumbPointerUp: () => s.current = 0,
    onThumbPointerDown: (h) => s.current = h
  };
  function p(h, m) {
    return Zw(h, s.current, i, m);
  }
  return n === "horizontal" ? /* @__PURE__ */ f(
    zw,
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
        o.viewport && (o.viewport.scrollLeft = p(h, o.dir));
      }
    }
  ) : n === "vertical" ? /* @__PURE__ */ f(
    Kw,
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
        o.viewport && (o.viewport.scrollTop = p(h));
      }
    }
  ) : null;
}), zw = l.forwardRef((e, t) => {
  const { sizes: n, onSizesChange: r, ...o } = e, a = $e(et, e.__scopeScrollArea), [s, i] = l.useState(), c = l.useRef(null), u = B(t, c, a.onScrollbarXChange);
  return l.useEffect(() => {
    c.current && i(getComputedStyle(c.current));
  }, [c]), /* @__PURE__ */ f(
    xd,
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
      onWheelScroll: (d, p) => {
        if (a.viewport) {
          const h = a.viewport.scrollLeft + d.deltaX;
          e.onWheelScroll(h), Rd(h, p) && d.preventDefault();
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
}), Kw = l.forwardRef((e, t) => {
  const { sizes: n, onSizesChange: r, ...o } = e, a = $e(et, e.__scopeScrollArea), [s, i] = l.useState(), c = l.useRef(null), u = B(t, c, a.onScrollbarYChange);
  return l.useEffect(() => {
    c.current && i(getComputedStyle(c.current));
  }, [c]), /* @__PURE__ */ f(
    xd,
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
      onWheelScroll: (d, p) => {
        if (a.viewport) {
          const h = a.viewport.scrollTop + d.deltaY;
          e.onWheelScroll(h), Rd(h, p) && d.preventDefault();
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
}), [jw, Sd] = vd(et), xd = l.forwardRef((e, t) => {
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
    onResize: p,
    ...h
  } = e, m = $e(et, n), [g, v] = l.useState(null), y = B(t, v), w = l.useRef(null), b = l.useRef(""), C = m.viewport, S = r.content - r.viewport, x = le(d), E = le(c), P = ao(p, 10);
  function T(N) {
    if (w.current) {
      const O = N.clientX - w.current.left, R = N.clientY - w.current.top;
      u({ x: O, y: R });
    }
  }
  return l.useEffect(() => {
    const N = (O) => {
      const R = O.target;
      g?.contains(R) && x(O, S);
    };
    return document.addEventListener("wheel", N, { passive: !1 }), () => document.removeEventListener("wheel", N, { passive: !1 });
  }, [C, g, S, x]), l.useEffect(E, [r, E]), jt(g, P), jt(m.content, P), /* @__PURE__ */ f(
    jw,
    {
      scope: n,
      scrollbar: g,
      hasThumb: o,
      onThumbChange: le(a),
      onThumbPointerUp: le(s),
      onThumbPositionChange: E,
      onThumbPointerDown: le(i),
      children: /* @__PURE__ */ f(
        I.div,
        {
          ...h,
          ref: y,
          style: { position: "absolute", ...h.style },
          onPointerDown: k(e.onPointerDown, (N) => {
            N.button === 0 && (N.target.setPointerCapture(N.pointerId), w.current = g.getBoundingClientRect(), b.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", m.viewport && (m.viewport.style.scrollBehavior = "auto"), T(N));
          }),
          onPointerMove: k(e.onPointerMove, T),
          onPointerUp: k(e.onPointerUp, (N) => {
            const O = N.target;
            O.hasPointerCapture(N.pointerId) && O.releasePointerCapture(N.pointerId), document.body.style.webkitUserSelect = b.current, m.viewport && (m.viewport.style.scrollBehavior = ""), w.current = null;
          })
        }
      )
    }
  );
}), Sr = "ScrollAreaThumb", Ed = l.forwardRef(
  (e, t) => {
    const { forceMount: n, ...r } = e, o = Sd(Sr, e.__scopeScrollArea);
    return /* @__PURE__ */ f(ie, { present: n || o.hasThumb, children: /* @__PURE__ */ f(qw, { ref: t, ...r }) });
  }
), qw = l.forwardRef(
  (e, t) => {
    const { __scopeScrollArea: n, style: r, ...o } = e, a = $e(Sr, n), s = Sd(Sr, n), { onThumbPositionChange: i } = s, c = B(t, s.onThumbChange), u = l.useRef(void 0), d = ao(() => {
      u.current && (u.current(), u.current = void 0);
    }, 100);
    return l.useEffect(() => {
      const p = a.viewport;
      if (p) {
        const h = () => {
          if (d(), !u.current) {
            const m = Qw(p, i);
            u.current = m, i();
          }
        };
        return i(), p.addEventListener("scroll", h), () => p.removeEventListener("scroll", h);
      }
    }, [a.viewport, d, i]), /* @__PURE__ */ f(
      I.div,
      {
        "data-state": s.hasThumb ? "visible" : "hidden",
        ...o,
        ref: c,
        style: {
          width: "var(--radix-scroll-area-thumb-width)",
          height: "var(--radix-scroll-area-thumb-height)",
          ...r
        },
        onPointerDownCapture: k(e.onPointerDownCapture, (p) => {
          const m = p.target.getBoundingClientRect(), g = p.clientX - m.left, v = p.clientY - m.top;
          s.onThumbPointerDown({ x: g, y: v });
        }),
        onPointerUp: k(e.onPointerUp, s.onThumbPointerUp)
      }
    );
  }
);
Ed.displayName = Sr;
var gs = "ScrollAreaCorner", Pd = l.forwardRef(
  (e, t) => {
    const n = $e(gs, e.__scopeScrollArea), r = !!(n.scrollbarX && n.scrollbarY);
    return n.type !== "scroll" && r ? /* @__PURE__ */ f(Xw, { ...e, ref: t }) : null;
  }
);
Pd.displayName = gs;
var Xw = l.forwardRef((e, t) => {
  const { __scopeScrollArea: n, ...r } = e, o = $e(gs, n), [a, s] = l.useState(0), [i, c] = l.useState(0), u = !!(a && i);
  return jt(o.scrollbarX, () => {
    const d = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(d), c(d);
  }), jt(o.scrollbarY, () => {
    const d = o.scrollbarY?.offsetWidth || 0;
    o.onCornerWidthChange(d), s(d);
  }), u ? /* @__PURE__ */ f(
    I.div,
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
function Md(e, t) {
  const n = e / t;
  return isNaN(n) ? 0 : n;
}
function oo(e) {
  const t = Md(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, r = (e.scrollbar.size - n) * t;
  return Math.max(r, 18);
}
function Zw(e, t, n, r = "ltr") {
  const o = oo(n), a = o / 2, s = t || a, i = o - s, c = n.scrollbar.paddingStart + s, u = n.scrollbar.size - n.scrollbar.paddingEnd - i, d = n.content - n.viewport, p = r === "ltr" ? [0, d] : [d * -1, 0];
  return kd([c, u], p)(e);
}
function Pi(e, t, n = "ltr") {
  const r = oo(t), o = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, a = t.scrollbar.size - o, s = t.content - t.viewport, i = a - r, c = n === "ltr" ? [0, s] : [s * -1, 0], u = wn(e, c);
  return kd([0, s], [0, i])(u);
}
function kd(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const r = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + r * (n - e[0]);
  };
}
function Rd(e, t) {
  return e > 0 && e < t;
}
var Qw = (e, t = () => {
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
var _d = gd, Td = bd, Jo = wd, ea = Ed, Jw = Pd, e0 = [" ", "Enter", "ArrowUp", "ArrowDown"], t0 = [" ", "Enter"], Tt = "Select", [so, io, n0] = Jt(Tt), [Ot] = ae(Tt, [
  n0,
  Je
]), co = Je(), [r0, St] = Ot(Tt), [o0, a0] = Ot(Tt), s0 = "SelectProvider";
function Er(e) {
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
    autoComplete: p,
    disabled: h,
    required: m,
    form: g,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: v
  } = e, y = co(t), [w, b] = l.useState(null), [C, S] = l.useState(null), [x, E] = l.useState(!1), P = ct(u), [T, N] = pe({
    prop: r,
    defaultProp: o ?? !1,
    onChange: a,
    caller: Tt
  }), [O, R] = pe({
    prop: s,
    defaultProp: i,
    onChange: c,
    caller: Tt
  }), F = l.useRef(null), L = w ? !!g || !!w.closest("form") : !0, [_, G] = l.useState(/* @__PURE__ */ new Set()), W = Re(), U = Array.from(_).map((X) => X.props.value).join(";"), $ = l.useCallback((X) => {
    G((se) => new Set(se).add(X));
  }, []), D = l.useCallback((X) => {
    G((se) => {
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
    onValueNodeHasChildrenChange: E,
    contentId: W,
    value: O,
    onValueChange: R,
    open: T,
    onOpenChange: N,
    dir: P,
    triggerPointerDownPosRef: F,
    disabled: h,
    name: d,
    autoComplete: p,
    form: g,
    nativeOptions: _,
    nativeSelectKey: U,
    isFormControl: L
  };
  return /* @__PURE__ */ f(_n, { ...y, children: /* @__PURE__ */ f(r0, { scope: t, ...K, children: /* @__PURE__ */ f(so.Provider, { scope: t, children: /* @__PURE__ */ f(
    o0,
    {
      scope: t,
      onNativeOptionAdd: $,
      onNativeOptionRemove: D,
      children: b0(v) ? v(K) : n
    }
  ) }) }) });
}
Er.displayName = s0;
var ta = (e) => {
  const { __scopeSelect: t, children: n, ...r } = e;
  return /* @__PURE__ */ f(
    Er,
    {
      __scopeSelect: t,
      ...r,
      internal_do_not_use_render: ({ isFormControl: o }) => /* @__PURE__ */ A(ve, { children: [
        n,
        o ? /* @__PURE__ */ f(
          Mr,
          {
            __scopeSelect: t
          }
        ) : null
      ] })
    }
  );
};
ta.displayName = Tt;
var Nd = "SelectTrigger", na = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: n, disabled: r = !1, ...o } = e, a = co(n), s = St(Nd, n), i = s.disabled || r, c = B(t, s.onTriggerChange), u = io(n), d = l.useRef("touch"), [p, h, m] = Ud((v) => {
      const y = u().filter((C) => !C.disabled), w = y.find((C) => C.value === s.value), b = zd(y, v, w);
      b !== void 0 && s.onValueChange(b.value);
    }), g = (v) => {
      i || (s.onOpenChange(!0), m()), v && (s.triggerPointerDownPosRef.current = {
        x: Math.round(v.pageX),
        y: Math.round(v.pageY)
      });
    };
    return /* @__PURE__ */ f(nn, { asChild: !0, ...a, children: /* @__PURE__ */ f(
      I.button,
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
          const y = p.current !== "";
          !(v.ctrlKey || v.altKey || v.metaKey) && v.key.length === 1 && h(v.key), !(y && v.key === " ") && e0.includes(v.key) && (g(), v.preventDefault());
        })
      }
    ) });
  }
);
na.displayName = Nd;
var Dd = "SelectValue", ra = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: n, className: r, style: o, children: a, placeholder: s = "", ...i } = e, c = St(Dd, n), { onValueNodeHasChildrenChange: u } = c, d = a !== void 0, p = B(t, c.onValueNodeChange);
    ue(() => {
      u(d);
    }, [u, d]);
    const h = lo(c.value);
    return /* @__PURE__ */ f(
      I.span,
      {
        ...i,
        asChild: h ? !1 : i.asChild,
        ref: p,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ f(l.Fragment, { children: h ? s : a }, h ? "placeholder" : "value")
      }
    );
  }
);
ra.displayName = Dd;
var i0 = "SelectIcon", oa = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: n, children: r, ...o } = e;
    return /* @__PURE__ */ f(I.span, { "aria-hidden": !0, ...o, ref: t, children: r || "▼" });
  }
);
oa.displayName = i0;
var Od = "SelectPortal", [c0, l0] = Ot(Od, {
  forceMount: void 0
}), aa = (e) => {
  const { __scopeSelect: t, forceMount: n, ...r } = e;
  return /* @__PURE__ */ f(c0, { scope: e.__scopeSelect, forceMount: n, children: /* @__PURE__ */ f(bt, { asChild: !0, ...r }) });
};
aa.displayName = Od;
var gt = "SelectContent", sa = l.forwardRef(
  (e, t) => {
    const n = l0(gt, e.__scopeSelect), { forceMount: r = n.forceMount, ...o } = e, a = St(gt, e.__scopeSelect), [s, i] = l.useState();
    return ue(() => {
      i(new DocumentFragment());
    }, []), /* @__PURE__ */ f(ie, { present: r || a.open, children: ({ present: c }) => c ? /* @__PURE__ */ f(Fd, { ...o, ref: t }) : /* @__PURE__ */ f(Ad, { ...o, fragment: s }) });
  }
);
sa.displayName = gt;
var Ad = l.forwardRef((e, t) => {
  const { __scopeSelect: n, children: r, fragment: o } = e;
  return o ? Qt.createPortal(
    /* @__PURE__ */ f(Id, { scope: n, children: /* @__PURE__ */ f(so.Slot, { scope: n, children: /* @__PURE__ */ f("div", { ref: t, children: r }) }) }),
    o
  ) : null;
});
Ad.displayName = "SelectContentFragment";
var Be = 10, [Id, xt] = Ot(gt), u0 = "SelectContentImpl", d0 = /* @__PURE__ */ Rt("SelectContent.RemoveScroll"), Fd = l.forwardRef(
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
      arrowPadding: p,
      collisionBoundary: h,
      collisionPadding: m,
      sticky: g,
      hideWhenDetached: v,
      avoidCollisions: y,
      //
      ...w
    } = e, b = St(gt, n), [C, S] = l.useState(null), [x, E] = l.useState(null), P = B(t, S), [T, N] = l.useState(null), [O, R] = l.useState(
      null
    ), F = io(n), [L, _] = l.useState(!1), G = l.useRef(!1);
    l.useEffect(() => {
      if (C) return Lr(C);
    }, [C]), Ir();
    const W = l.useCallback(
      (V) => {
        const [te, ...ye] = F().map((de) => de.ref.current), [Q] = ye.slice(-1), oe = document.activeElement;
        for (const de of V)
          if (de === oe || (de?.scrollIntoView({ block: "nearest" }), de === te && x && (x.scrollTop = 0), de === Q && x && (x.scrollTop = x.scrollHeight), de?.focus(), document.activeElement !== oe)) return;
      },
      [F, x]
    ), U = l.useCallback(
      () => W([T, C]),
      [W, T, C]
    );
    l.useEffect(() => {
      L && U();
    }, [L, U]);
    const { onOpenChange: $, triggerPointerDownPosRef: D } = b;
    l.useEffect(() => {
      if (C) {
        let V = { x: 0, y: 0 };
        const te = (Q) => {
          V = {
            x: Math.abs(Math.round(Q.pageX) - (D.current?.x ?? 0)),
            y: Math.abs(Math.round(Q.pageY) - (D.current?.y ?? 0))
          };
        }, ye = (Q) => {
          V.x <= 10 && V.y <= 10 ? Q.preventDefault() : Q.composedPath().includes(C) || $(!1), document.removeEventListener("pointermove", te), D.current = null;
        };
        return D.current !== null && (document.addEventListener("pointermove", te), document.addEventListener("pointerup", ye, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", te), document.removeEventListener("pointerup", ye, { capture: !0 });
        };
      }
    }, [C, $, D]), l.useEffect(() => {
      const V = () => $(!1);
      return window.addEventListener("blur", V), window.addEventListener("resize", V), () => {
        window.removeEventListener("blur", V), window.removeEventListener("resize", V);
      };
    }, [$]);
    const [K, X] = Ud((V) => {
      const te = F().filter((oe) => !oe.disabled), ye = te.find((oe) => oe.ref.current === document.activeElement), Q = zd(te, V, ye);
      Q && setTimeout(() => Q.ref.current?.focus());
    }), se = l.useCallback(
      (V, te, ye) => {
        const Q = !G.current && !ye;
        (b.value !== void 0 && b.value === te || Q) && (N(V), Q && (G.current = !0));
      },
      [b.value]
    ), fe = l.useCallback(() => C?.focus(), [C]), ge = l.useCallback(
      (V, te, ye) => {
        const Q = !G.current && !ye;
        (b.value !== void 0 && b.value === te || Q) && R(V);
      },
      [b.value]
    ), Pe = r === "popper" ? ia : Ld, Ce = Pe === ia ? {
      side: i,
      sideOffset: c,
      align: u,
      alignOffset: d,
      arrowPadding: p,
      collisionBoundary: h,
      collisionPadding: m,
      sticky: g,
      hideWhenDetached: v,
      avoidCollisions: y
    } : {};
    return /* @__PURE__ */ f(
      Id,
      {
        scope: n,
        content: C,
        viewport: x,
        onViewportChange: E,
        itemRefCallback: se,
        selectedItem: T,
        onItemLeave: fe,
        itemTextRefCallback: ge,
        focusSelectedItem: U,
        selectedItemText: O,
        position: r,
        isPositioned: L,
        searchRef: K,
        children: /* @__PURE__ */ f(Pn, { as: d0, allowPinchZoom: !0, children: /* @__PURE__ */ f(
          En,
          {
            asChild: !0,
            trapped: b.open,
            onMountAutoFocus: (V) => {
              V.preventDefault();
            },
            onUnmountAutoFocus: k(o, (V) => {
              b.trigger?.focus({ preventScroll: !0 }), V.preventDefault();
            }),
            children: /* @__PURE__ */ f(
              yt,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: a,
                onPointerDownOutside: s,
                onFocusOutside: (V) => V.preventDefault(),
                onDismiss: () => b.onOpenChange(!1),
                children: /* @__PURE__ */ f(
                  Pe,
                  {
                    role: "listbox",
                    id: b.contentId,
                    "data-state": b.open ? "open" : "closed",
                    dir: b.dir,
                    onContextMenu: (V) => V.preventDefault(),
                    ...w,
                    ...Ce,
                    onPlaced: () => _(!0),
                    ref: P,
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
                        let Q = F().filter((oe) => !oe.disabled).map((oe) => oe.ref.current);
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
Fd.displayName = u0;
var f0 = "SelectItemAlignedPosition", Ld = l.forwardRef((e, t) => {
  const { __scopeSelect: n, onPlaced: r, ...o } = e, a = St(gt, n), s = xt(gt, n), [i, c] = l.useState(null), [u, d] = l.useState(null), p = B(t, d), h = io(n), m = l.useRef(!1), g = l.useRef(!0), { viewport: v, selectedItem: y, selectedItemText: w, focusSelectedItem: b } = s, C = l.useCallback(() => {
    if (a.trigger && a.valueNode && i && u && v && y && w) {
      const P = a.trigger.getBoundingClientRect(), T = u.getBoundingClientRect(), N = a.valueNode.getBoundingClientRect(), O = w.getBoundingClientRect();
      if (a.dir !== "rtl") {
        const oe = O.left - T.left, de = N.left - oe, We = P.left - de, Me = P.width + We, At = Math.max(Me, T.width), an = window.innerWidth - Be, sn = wn(de, [
          Be,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(Be, an - At)
        ]);
        i.style.minWidth = Me + "px", i.style.left = sn + "px";
      } else {
        const oe = T.right - O.right, de = window.innerWidth - N.right - oe, We = window.innerWidth - P.right - de, Me = P.width + We, At = Math.max(Me, T.width), an = window.innerWidth - Be, sn = wn(de, [
          Be,
          Math.max(Be, an - At)
        ]);
        i.style.minWidth = Me + "px", i.style.right = sn + "px";
      }
      const R = h(), F = window.innerHeight - Be * 2, L = v.scrollHeight, _ = window.getComputedStyle(u), G = parseInt(_.borderTopWidth, 10), W = parseInt(_.paddingTop, 10), U = parseInt(_.borderBottomWidth, 10), $ = parseInt(_.paddingBottom, 10), D = G + W + L + $ + U, K = Math.min(y.offsetHeight * 5, D), X = window.getComputedStyle(v), se = parseInt(X.paddingTop, 10), fe = parseInt(X.paddingBottom, 10), ge = P.top + P.height / 2 - Be, Pe = F - ge, Ce = y.offsetHeight / 2, V = y.offsetTop + Ce, te = G + W + V, ye = D - te;
      if (te <= ge) {
        const oe = R.length > 0 && y === R[R.length - 1].ref.current;
        i.style.bottom = "0px";
        const de = u.clientHeight - v.offsetTop - v.offsetHeight, We = Math.max(
          Pe,
          Ce + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (oe ? fe : 0) + de + U
        ), Me = te + We;
        i.style.height = Me + "px";
      } else {
        const oe = R.length > 0 && y === R[0].ref.current;
        i.style.top = "0px";
        const We = Math.max(
          ge,
          G + v.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (oe ? se : 0) + Ce
        ) + ye;
        i.style.height = We + "px", v.scrollTop = te - ge + v.offsetTop;
      }
      i.style.margin = `${Be}px 0`, i.style.minHeight = K + "px", i.style.maxHeight = F + "px", r?.(), requestAnimationFrame(() => m.current = !0);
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
  const E = l.useCallback(
    (P) => {
      P && g.current === !0 && (C(), b?.(), g.current = !1);
    },
    [C, b]
  );
  return /* @__PURE__ */ f(
    h0,
    {
      scope: n,
      contentWrapper: i,
      shouldExpandOnScrollRef: m,
      onScrollButtonChange: E,
      children: /* @__PURE__ */ f(
        "div",
        {
          ref: c,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: S
          },
          children: /* @__PURE__ */ f(
            I.div,
            {
              ...o,
              ref: p,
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
Ld.displayName = f0;
var p0 = "SelectPopperPosition", ia = l.forwardRef((e, t) => {
  const {
    __scopeSelect: n,
    align: r = "start",
    collisionPadding: o = Be,
    ...a
  } = e, s = co(n);
  return /* @__PURE__ */ f(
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
ia.displayName = p0;
var [h0, ys] = Ot(gt, {}), ca = "SelectViewport", la = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: n, nonce: r, ...o } = e, a = xt(ca, n), s = ys(ca, n), i = B(t, a.onViewportChange), c = l.useRef(0);
    return /* @__PURE__ */ A(ve, { children: [
      /* @__PURE__ */ f(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: r
        }
      ),
      /* @__PURE__ */ f(so.Slot, { scope: n, children: /* @__PURE__ */ f(
        I.div,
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
            const d = u.currentTarget, { contentWrapper: p, shouldExpandOnScrollRef: h } = s;
            if (h?.current && p) {
              const m = Math.abs(c.current - d.scrollTop);
              if (m > 0) {
                const g = window.innerHeight - Be * 2, v = parseFloat(p.style.minHeight), y = parseFloat(p.style.height), w = Math.max(v, y);
                if (w < g) {
                  const b = w + m, C = Math.min(g, b), S = b - C;
                  p.style.height = C + "px", p.style.bottom === "0px" && (d.scrollTop = S > 0 ? S : 0, p.style.justifyContent = "flex-end");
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
la.displayName = ca;
var $d = "SelectGroup", [m0, v0] = Ot($d), ua = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: n, ...r } = e, o = Re();
    return /* @__PURE__ */ f(m0, { scope: n, id: o, children: /* @__PURE__ */ f(I.div, { role: "group", "aria-labelledby": o, ...r, ref: t }) });
  }
);
ua.displayName = $d;
var Wd = "SelectLabel", da = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: n, ...r } = e, o = v0(Wd, n);
    return /* @__PURE__ */ f(I.div, { id: o.id, ...r, ref: t });
  }
);
da.displayName = Wd;
var Pr = "SelectItem", [g0, Vd] = Ot(Pr), fa = l.forwardRef(
  (e, t) => {
    const {
      __scopeSelect: n,
      value: r,
      disabled: o = !1,
      textValue: a,
      ...s
    } = e, i = St(Pr, n), c = xt(Pr, n), u = i.value === r, [d, p] = l.useState(a ?? ""), [h, m] = l.useState(!1), g = le(
      (C) => c.itemRefCallback?.(C, r, o)
    ), v = B(t, g), y = Re(), w = l.useRef("touch"), b = () => {
      o || (i.onValueChange(r), i.onOpenChange(!1));
    };
    return /* @__PURE__ */ f(
      g0,
      {
        scope: n,
        value: r,
        disabled: o,
        textId: y,
        isSelected: u,
        onItemTextChange: l.useCallback((C) => {
          p((S) => S || (C?.textContent ?? "").trim());
        }, []),
        children: /* @__PURE__ */ f(
          so.ItemSlot,
          {
            scope: n,
            value: r,
            disabled: o,
            textValue: d,
            children: /* @__PURE__ */ f(
              I.div,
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
                  c.searchRef?.current !== "" && C.key === " " || (t0.includes(C.key) && b(), C.key === " " && C.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }
);
fa.displayName = Pr;
var dn = "SelectItemText", pa = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: n, className: r, style: o, ...a } = e, s = St(dn, n), i = xt(dn, n), c = Vd(dn, n), u = a0(dn, n), [d, p] = l.useState(null), h = le(
      (b) => i.itemTextRefCallback?.(b, c.value, c.disabled)
    ), m = B(
      t,
      p,
      c.onItemTextChange,
      h
    ), g = d?.textContent, v = l.useMemo(
      () => /* @__PURE__ */ f("option", { value: c.value, disabled: c.disabled, children: g }, c.value),
      [c.disabled, c.value, g]
    ), { onNativeOptionAdd: y, onNativeOptionRemove: w } = u;
    return ue(() => (y(v), () => w(v)), [y, w, v]), /* @__PURE__ */ A(ve, { children: [
      /* @__PURE__ */ f(I.span, { id: c.textId, ...a, ref: m }),
      c.isSelected && s.valueNode && !s.valueNodeHasChildren && !lo(s.value) ? Qt.createPortal(a.children, s.valueNode) : null
    ] });
  }
);
pa.displayName = dn;
var Bd = "SelectItemIndicator", ha = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: n, ...r } = e;
    return Vd(Bd, n).isSelected ? /* @__PURE__ */ f(I.span, { "aria-hidden": !0, ...r, ref: t }) : null;
  }
);
ha.displayName = Bd;
var ma = "SelectScrollUpButton", va = l.forwardRef((e, t) => {
  const n = xt(ma, e.__scopeSelect), r = ys(ma, e.__scopeSelect), [o, a] = l.useState(!1), s = B(t, r.onScrollButtonChange);
  return ue(() => {
    if (n.viewport && n.isPositioned) {
      let i = function() {
        const u = c.scrollTop > 0;
        a(u);
      };
      const c = n.viewport;
      return i(), c.addEventListener("scroll", i), () => c.removeEventListener("scroll", i);
    }
  }, [n.viewport, n.isPositioned]), o ? /* @__PURE__ */ f(
    Hd,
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
va.displayName = ma;
var ga = "SelectScrollDownButton", ya = l.forwardRef((e, t) => {
  const n = xt(ga, e.__scopeSelect), r = ys(ga, e.__scopeSelect), [o, a] = l.useState(!1), s = B(t, r.onScrollButtonChange);
  return ue(() => {
    if (n.viewport && n.isPositioned) {
      let i = function() {
        const u = c.scrollHeight - c.clientHeight, d = Math.ceil(c.scrollTop) < u;
        a(d);
      };
      const c = n.viewport;
      return i(), c.addEventListener("scroll", i), () => c.removeEventListener("scroll", i);
    }
  }, [n.viewport, n.isPositioned]), o ? /* @__PURE__ */ f(
    Hd,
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
ya.displayName = ga;
var Hd = l.forwardRef((e, t) => {
  const { __scopeSelect: n, onAutoScroll: r, ...o } = e, a = xt("SelectScrollButton", n), s = l.useRef(null), i = io(n), c = l.useCallback(() => {
    s.current !== null && (window.clearInterval(s.current), s.current = null);
  }, []);
  return l.useEffect(() => () => c(), [c]), ue(() => {
    i().find((d) => d.ref.current === document.activeElement)?.ref.current?.scrollIntoView({ block: "nearest" });
  }, [i]), /* @__PURE__ */ f(
    I.div,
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
}), y0 = "SelectSeparator", ba = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: n, ...r } = e;
    return /* @__PURE__ */ f(I.div, { "aria-hidden": !0, ...r, ref: t });
  }
);
ba.displayName = y0;
var Yd = "SelectArrow", wa = l.forwardRef(
  (e, t) => {
    const { __scopeSelect: n, ...r } = e, o = co(n);
    return xt(Yd, n).position === "popper" ? /* @__PURE__ */ f(Nn, { ...o, ...r, ref: t }) : null;
  }
);
wa.displayName = Yd;
var Gd = "SelectBubbleInput", Mr = l.forwardRef(
  ({ __scopeSelect: e, ...t }, n) => {
    const r = St(Gd, e), { value: o, onValueChange: a, required: s, disabled: i, name: c, autoComplete: u, form: d } = r, { nativeOptions: p, nativeSelectKey: h } = r, m = l.useRef(null), g = B(n, m), v = o ?? "", y = Mn(v), w = Array.from(p).some(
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
        const E = new Event("change", { bubbles: !0 });
        x.call(b, v), b.dispatchEvent(E);
      }
    }, [y, v]), /* @__PURE__ */ A(
      I.select,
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
        style: { ...Ji, ...t.style },
        ref: g,
        defaultValue: v,
        children: [
          lo(o) && !w ? /* @__PURE__ */ f("option", { value: "" }) : null,
          Array.from(p)
        ]
      },
      h
    );
  }
);
Mr.displayName = Gd;
function b0(e) {
  return typeof e == "function";
}
function lo(e) {
  return e === "" || e === void 0;
}
function Ud(e) {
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
function zd(e, t, n) {
  const o = t.length > 1 && Array.from(t).every((u) => u === t[0]) ? t[0] : t, a = n ? e.indexOf(n) : -1;
  let s = w0(e, Math.max(a, 0));
  o.length === 1 && (s = s.filter((u) => u !== n));
  const c = s.find(
    (u) => u.textValue.toLowerCase().startsWith(o.toLowerCase())
  );
  return c !== n ? c : void 0;
}
function w0(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
const C0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Arrow: wa,
  Content: sa,
  Group: ua,
  Icon: oa,
  Item: fa,
  ItemIndicator: ha,
  ItemText: pa,
  Label: da,
  Portal: aa,
  Root: ta,
  ScrollDownButton: ya,
  ScrollUpButton: va,
  Select: ta,
  SelectArrow: wa,
  SelectContent: sa,
  SelectGroup: ua,
  SelectIcon: oa,
  SelectItem: fa,
  SelectItemIndicator: ha,
  SelectItemText: pa,
  SelectLabel: da,
  SelectPortal: aa,
  SelectScrollDownButton: ya,
  SelectScrollUpButton: va,
  SelectSeparator: ba,
  SelectTrigger: na,
  SelectValue: ra,
  SelectViewport: la,
  Separator: ba,
  Trigger: na,
  Value: ra,
  Viewport: la,
  unstable_BubbleInput: Mr,
  unstable_Provider: Er,
  unstable_SelectBubbleInput: Mr,
  unstable_SelectProvider: Er
}, Symbol.toStringTag, { value: "Module" }));
var Kd = ["PageUp", "PageDown"], jd = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"], qd = {
  "from-left": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
  "from-right": ["Home", "PageDown", "ArrowDown", "ArrowRight"],
  "from-bottom": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
  "from-top": ["Home", "PageDown", "ArrowUp", "ArrowLeft"]
}, rn = "Slider", [Ca, S0, x0] = Jt(rn), [bs] = ae(rn, [
  x0
]), [E0, Fn] = bs(rn), Xd = l.forwardRef(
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
      onValueChange: p = () => {
      },
      onValueCommit: h = () => {
      },
      inverted: m = !1,
      form: g,
      ...v
    } = e, y = l.useRef(/* @__PURE__ */ new Set()), w = l.useRef(0), b = l.useRef(!1), S = s === "horizontal" ? P0 : M0, [x = [], E] = pe({
      prop: d,
      defaultProp: u,
      onChange: (F) => {
        [...y.current][w.current]?.focus({
          preventScroll: !0,
          focusVisible: b.current
        }), b.current = !1, p(F);
      }
    }), P = l.useRef(x);
    function T(F) {
      const L = T0(x, F);
      R(F, L);
    }
    function N(F) {
      R(F, w.current);
    }
    function O() {
      const F = P.current[w.current];
      x[w.current] !== F && h(x);
    }
    function R(F, L, { commit: _ } = { commit: !1 }) {
      const G = A0(a), W = I0(Math.round((F - r) / a) * a + r, G), U = wn(W, [r, o]);
      E(($ = []) => {
        const D = R0($, U, L);
        if (O0(D, c * a)) {
          w.current = D.indexOf(U);
          const K = String(D) !== String($);
          return K && _ && h(D), K ? D : $;
        } else
          return $;
      });
    }
    return /* @__PURE__ */ f(
      E0,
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
        children: /* @__PURE__ */ f(Ca.Provider, { scope: e.__scopeSlider, children: /* @__PURE__ */ f(Ca.Slot, { scope: e.__scopeSlider, children: /* @__PURE__ */ f(
          S,
          {
            "aria-disabled": i,
            "data-disabled": i ? "" : void 0,
            ...v,
            ref: t,
            onPointerDown: k(v.onPointerDown, () => {
              i || (P.current = x, b.current = !1);
            }),
            min: r,
            max: o,
            inverted: m,
            onSlideStart: i ? void 0 : T,
            onSlideMove: i ? void 0 : N,
            onSlideEnd: i ? void 0 : O,
            onHomeKeyDown: () => {
              i || (b.current = !0, R(r, 0, { commit: !0 }));
            },
            onEndKeyDown: () => {
              i || (b.current = !0, R(o, x.length - 1, { commit: !0 }));
            },
            onStepKeyDown: ({ event: F, direction: L }) => {
              if (!i) {
                b.current = !0;
                const W = Kd.includes(F.key) || F.shiftKey && jd.includes(F.key) ? 10 : 1, U = w.current, $ = x[U], D = a * W * L;
                R($ + D, U, { commit: !0 });
              }
            }
          }
        ) }) })
      }
    );
  }
);
Xd.displayName = rn;
var [Zd, Qd] = bs(rn, {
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
    } = e, [p, h] = l.useState(null), m = B(t, h), g = l.useRef(void 0), v = ct(o), y = v === "ltr", w = y && !a || !y && a;
    function b(C) {
      const S = g.current || p.getBoundingClientRect(), x = [0, S.width], P = ws(x, w ? [n, r] : [r, n]);
      return g.current = S, P(C - S.left);
    }
    return /* @__PURE__ */ f(
      Zd,
      {
        scope: e.__scopeSlider,
        startEdge: w ? "left" : "right",
        endEdge: w ? "right" : "left",
        direction: w ? 1 : -1,
        size: "width",
        children: /* @__PURE__ */ f(
          Jd,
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
              const x = qd[w ? "from-left" : "from-right"].includes(C.key);
              u?.({ event: C, direction: x ? -1 : 1 });
            }
          }
        )
      }
    );
  }
), M0 = l.forwardRef(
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
    } = e, d = l.useRef(null), p = B(t, d), h = l.useRef(void 0), m = !o;
    function g(v) {
      const y = h.current || d.current.getBoundingClientRect(), w = [0, y.height], C = ws(w, m ? [r, n] : [n, r]);
      return h.current = y, C(v - y.top);
    }
    return /* @__PURE__ */ f(
      Zd,
      {
        scope: e.__scopeSlider,
        startEdge: m ? "bottom" : "top",
        endEdge: m ? "top" : "bottom",
        size: "height",
        direction: m ? 1 : -1,
        children: /* @__PURE__ */ f(
          Jd,
          {
            "data-orientation": "vertical",
            ...u,
            ref: p,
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
              const w = qd[m ? "from-bottom" : "from-top"].includes(v.key);
              c?.({ event: v, direction: w ? -1 : 1 });
            }
          }
        )
      }
    );
  }
), Jd = l.forwardRef(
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
    return /* @__PURE__ */ f(
      I.span,
      {
        ...u,
        ref: t,
        onKeyDown: k(e.onKeyDown, (p) => {
          p.key === "Home" ? (s(p), p.preventDefault()) : p.key === "End" ? (i(p), p.preventDefault()) : Kd.concat(jd).includes(p.key) && (c(p), p.preventDefault());
        }),
        onPointerDown: k(e.onPointerDown, (p) => {
          const h = p.target;
          h.setPointerCapture(p.pointerId), p.preventDefault(), d.thumbs.has(h) ? h.focus({ preventScroll: !0, focusVisible: !1 }) : r(p);
        }),
        onPointerMove: k(e.onPointerMove, (p) => {
          p.target.hasPointerCapture(p.pointerId) && o(p);
        }),
        onPointerUp: k(e.onPointerUp, (p) => {
          const h = p.target;
          h.hasPointerCapture(p.pointerId) && (h.releasePointerCapture(p.pointerId), a(p));
        })
      }
    );
  }
), ef = "SliderTrack", tf = l.forwardRef(
  (e, t) => {
    const { __scopeSlider: n, ...r } = e, o = Fn(ef, n);
    return /* @__PURE__ */ f(
      I.span,
      {
        "data-disabled": o.disabled ? "" : void 0,
        "data-orientation": o.orientation,
        ...r,
        ref: t
      }
    );
  }
);
tf.displayName = ef;
var Sa = "SliderRange", nf = l.forwardRef(
  (e, t) => {
    const { __scopeSlider: n, ...r } = e, o = Fn(Sa, n), a = Qd(Sa, n), s = l.useRef(null), i = B(t, s), c = o.values.length, u = o.values.map(
      (h) => ff(h, o.min, o.max)
    ), d = c > 1 ? Math.min(...u) : 0, p = 100 - Math.max(...u);
    return /* @__PURE__ */ f(
      I.span,
      {
        "data-orientation": o.orientation,
        "data-disabled": o.disabled ? "" : void 0,
        ...r,
        ref: i,
        style: {
          ...e.style,
          [a.startEdge]: d + "%",
          [a.endEdge]: p + "%"
        }
      }
    );
  }
);
nf.displayName = Sa;
var rf = "SliderThumb", [k0, of] = bs(rf), af = "SliderThumbProvider";
function sf(e) {
  const {
    __scopeSlider: t,
    name: n,
    children: r,
    // @ts-expect-error internal render prop
    internal_do_not_use_render: o
  } = e, a = Fn(af, t), s = S0(t), [i, c] = l.useState(null), u = l.useMemo(
    () => i ? s().findIndex((y) => y.ref.current === i) : -1,
    [s, i]
  ), d = kn(i), p = i ? !!a.form || !!i.closest("form") : !0, h = a.values[u], m = n ?? (a.name ? a.name + (a.values.length > 1 ? "[]" : "") : void 0), g = h === void 0 ? 0 : ff(h, a.min, a.max);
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
    isFormControl: p,
    index: u,
    thumb: i,
    onThumbChange: c,
    percent: g,
    size: d
  };
  return /* @__PURE__ */ f(k0, { scope: t, ...v, children: F0(o) ? o(v) : r });
}
sf.displayName = af;
var nr = "SliderThumbTrigger", cf = l.forwardRef(
  (e, t) => {
    const { __scopeSlider: n, ...r } = e, o = Fn(nr, n), a = Qd(nr, n), { index: s, value: i, percent: c, size: u, onThumbChange: d } = of(
      nr,
      n
    ), p = B(t, d), h = _0(s, o.values.length), m = u?.[a.size], g = m ? N0(m, c, a.direction) : 0;
    return /* @__PURE__ */ f(
      "span",
      {
        style: {
          transform: "var(--radix-slider-thumb-transform)",
          position: "absolute",
          [a.startEdge]: `calc(${c}% + ${g}px)`
        },
        children: /* @__PURE__ */ f(Ca.ItemSlot, { scope: n, children: /* @__PURE__ */ f(
          I.span,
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
            ref: p,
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
cf.displayName = nr;
var lf = l.forwardRef(
  (e, t) => {
    const { __scopeSlider: n, name: r, ...o } = e;
    return /* @__PURE__ */ f(
      sf,
      {
        __scopeSlider: n,
        name: r,
        internal_do_not_use_render: ({ index: a, isFormControl: s }) => /* @__PURE__ */ A(ve, { children: [
          /* @__PURE__ */ f(
            cf,
            {
              ...o,
              ref: t,
              __scopeSlider: n
            }
          ),
          s ? /* @__PURE__ */ f(
            df,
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
lf.displayName = rf;
var uf = "SliderBubbleInput", df = l.forwardRef(
  ({ __scopeSlider: e, ...t }, n) => {
    const { value: r, name: o, form: a } = of(uf, e), s = l.useRef(null), i = B(s, n), c = Mn(r);
    return l.useEffect(() => {
      const u = s.current;
      if (!u) return;
      const d = window.HTMLInputElement.prototype, h = Object.getOwnPropertyDescriptor(d, "value").set;
      if (c !== r && h) {
        const m = new Event("input", { bubbles: !0 });
        h.call(u, r), u.dispatchEvent(m);
      }
    }, [c, r]), /* @__PURE__ */ f(
      I.input,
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
df.displayName = uf;
function R0(e = [], t, n) {
  const r = [...e];
  return r[n] = t, r.sort((o, a) => o - a);
}
function ff(e, t, n) {
  const a = 100 / (n - t) * (e - t);
  return wn(a, [0, 100]);
}
function _0(e, t) {
  return t > 2 ? `Value ${e + 1} of ${t}` : t === 2 ? ["Minimum", "Maximum"][e] : void 0;
}
function T0(e, t) {
  if (e.length === 1) return 0;
  const n = e.map((o) => Math.abs(o - t)), r = Math.min(...n);
  return n.indexOf(r);
}
function N0(e, t, n) {
  const r = e / 2, a = ws([0, 50], [0, r]);
  return (r - a(t) * n) * n;
}
function D0(e) {
  return e.slice(0, -1).map((t, n) => e[n + 1] - t);
}
function O0(e, t) {
  if (t > 0) {
    const n = D0(e);
    return Math.min(...n) >= t;
  }
  return !0;
}
function ws(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const r = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + r * (n - e[0]);
  };
}
function A0(e) {
  if (!Number.isFinite(e)) return 0;
  const t = e.toString();
  if (t.includes("e")) {
    const [r, o] = t.split("e"), a = r.split(".")[1] || "", s = Number(o);
    return Math.max(0, a.length - s);
  }
  const n = t.split(".")[1];
  return n ? n.length : 0;
}
function I0(e, t) {
  const n = Math.pow(10, t);
  return Math.round(e * n) / n;
}
function F0(e) {
  return typeof e == "function";
}
var uo = "Switch", [L0] = ae(uo), [$0, Cs] = L0(uo);
function W0(e) {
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
    internal_do_not_use_render: p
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
  return /* @__PURE__ */ f($0, { scope: t, ...S, children: V0(p) ? p(S) : r });
}
var pf = "SwitchTrigger", hf = l.forwardRef(
  ({ __scopeSwitch: e, onClick: t, ...n }, r) => {
    const {
      value: o,
      disabled: a,
      checked: s,
      required: i,
      setControl: c,
      setChecked: u,
      hasConsumerStoppedPropagationRef: d,
      isFormControl: p,
      bubbleInput: h
    } = Cs(pf, e), m = B(r, c);
    return /* @__PURE__ */ f(
      I.button,
      {
        type: "button",
        role: "switch",
        "aria-checked": s,
        "aria-required": i,
        "data-state": wf(s),
        "data-disabled": a ? "" : void 0,
        disabled: a,
        value: o,
        ...n,
        ref: m,
        onClick: k(t, (g) => {
          u((v) => !v), h && p && (d.current = g.isPropagationStopped(), d.current || g.stopPropagation());
        })
      }
    );
  }
);
hf.displayName = pf;
var mf = l.forwardRef(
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
      ...p
    } = e;
    return /* @__PURE__ */ f(
      W0,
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
        internal_do_not_use_render: ({ isFormControl: h }) => /* @__PURE__ */ A(ve, { children: [
          /* @__PURE__ */ f(
            hf,
            {
              ...p,
              ref: t,
              __scopeSwitch: n
            }
          ),
          h && /* @__PURE__ */ f(
            bf,
            {
              __scopeSwitch: n
            }
          )
        ] })
      }
    );
  }
);
mf.displayName = uo;
var vf = "SwitchThumb", gf = l.forwardRef(
  (e, t) => {
    const { __scopeSwitch: n, ...r } = e, o = Cs(vf, n);
    return /* @__PURE__ */ f(
      I.span,
      {
        "data-state": wf(o.checked),
        "data-disabled": o.disabled ? "" : void 0,
        ...r,
        ref: t
      }
    );
  }
);
gf.displayName = vf;
var yf = "SwitchBubbleInput", bf = l.forwardRef(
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
      form: p,
      bubbleInput: h,
      setBubbleInput: m
    } = Cs(yf, e), g = B(n, m), v = Mn(a), y = kn(r);
    l.useEffect(() => {
      const b = h;
      if (!b) return;
      const C = window.HTMLInputElement.prototype, x = Object.getOwnPropertyDescriptor(
        C,
        "checked"
      ).set, E = !o.current;
      if (v !== a && x) {
        const P = new Event("click", { bubbles: E });
        x.call(b, a), b.dispatchEvent(P);
      }
    }, [h, v, a, o]);
    const w = l.useRef(a);
    return /* @__PURE__ */ f(
      I.input,
      {
        type: "checkbox",
        "aria-hidden": !0,
        defaultChecked: s ?? w.current,
        required: i,
        disabled: c,
        name: u,
        value: d,
        form: p,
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
bf.displayName = yf;
function V0(e) {
  return typeof e == "function";
}
function wf(e) {
  return e ? "checked" : "unchecked";
}
var fo = "Tabs", [B0] = ae(fo, [
  wt
]), Cf = wt(), [H0, Ss] = B0(fo), Sf = l.forwardRef(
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
    } = e, d = ct(i), [p, h] = pe({
      prop: r,
      onChange: o,
      defaultProp: a ?? "",
      caller: fo
    });
    return /* @__PURE__ */ f(
      H0,
      {
        scope: n,
        baseId: Re(),
        value: p,
        onValueChange: h,
        orientation: s,
        dir: d,
        activationMode: c,
        children: /* @__PURE__ */ f(
          I.div,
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
Sf.displayName = fo;
var xf = "TabsList", Ef = l.forwardRef(
  (e, t) => {
    const { __scopeTabs: n, loop: r = !0, ...o } = e, a = Ss(xf, n), s = Cf(n);
    return /* @__PURE__ */ f(
      Gr,
      {
        asChild: !0,
        ...s,
        orientation: a.orientation,
        dir: a.dir,
        loop: r,
        children: /* @__PURE__ */ f(
          I.div,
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
Ef.displayName = xf;
var Pf = "TabsTrigger", Mf = l.forwardRef(
  (e, t) => {
    const { __scopeTabs: n, value: r, disabled: o = !1, ...a } = e, s = Ss(Pf, n), i = Cf(n), c = _f(s.baseId, r), u = Tf(s.baseId, r), d = r === s.value;
    return /* @__PURE__ */ f(
      Ur,
      {
        asChild: !0,
        ...i,
        focusable: !o,
        active: d,
        children: /* @__PURE__ */ f(
          I.button,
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
            onMouseDown: k(e.onMouseDown, (p) => {
              !o && p.button === 0 && p.ctrlKey === !1 ? s.onValueChange(r) : p.preventDefault();
            }),
            onKeyDown: k(e.onKeyDown, (p) => {
              [" ", "Enter"].includes(p.key) && s.onValueChange(r);
            }),
            onFocus: k(e.onFocus, () => {
              const p = s.activationMode !== "manual";
              !d && !o && p && s.onValueChange(r);
            })
          }
        )
      }
    );
  }
);
Mf.displayName = Pf;
var kf = "TabsContent", Rf = l.forwardRef(
  (e, t) => {
    const { __scopeTabs: n, value: r, forceMount: o, children: a, ...s } = e, i = Ss(kf, n), c = _f(i.baseId, r), u = Tf(i.baseId, r), d = r === i.value, p = l.useRef(d);
    return l.useEffect(() => {
      const h = requestAnimationFrame(() => p.current = !1);
      return () => cancelAnimationFrame(h);
    }, []), /* @__PURE__ */ f(ie, { present: o || d, children: ({ present: h }) => /* @__PURE__ */ f(
      I.div,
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
          animationDuration: p.current ? "0s" : void 0
        },
        children: h && a
      }
    ) });
  }
);
Rf.displayName = kf;
function _f(e, t) {
  return `${e}-trigger-${t}`;
}
function Tf(e, t) {
  return `${e}-content-${t}`;
}
var Y0 = Sf, G0 = Ef, U0 = Mf, z0 = Rf, xs = "ToastProvider", [Es, K0, j0] = Jt("Toast"), [Nf] = ae("Toast", [j0]), [q0, po] = Nf(xs), Df = (e) => {
  const {
    __scopeToast: t,
    label: n = "Notification",
    duration: r = 5e3,
    swipeDirection: o = "right",
    swipeThreshold: a = 50,
    announcerContainer: s,
    children: i
  } = e, [c, u] = l.useState(null), [d, p] = l.useState(0), h = l.useRef(!1), m = l.useRef(!1);
  return n.trim() || console.error(
    `Invalid prop \`label\` supplied to \`${xs}\`. Expected non-empty \`string\`.`
  ), /* @__PURE__ */ f(Es.Provider, { scope: t, children: /* @__PURE__ */ f(
    q0,
    {
      scope: t,
      label: n,
      duration: r,
      swipeDirection: o,
      swipeThreshold: a,
      toastCount: d,
      viewport: c,
      onViewportChange: u,
      onToastAdd: l.useCallback(() => p((g) => g + 1), []),
      onToastRemove: l.useCallback(() => p((g) => g - 1), []),
      isFocusedToastEscapeKeyDownRef: h,
      isClosePausedRef: m,
      announcerContainer: s,
      children: i
    }
  ) });
};
Df.displayName = xs;
var Of = "ToastViewport", X0 = ["F8"], xa = "toast.viewportPause", Ea = "toast.viewportResume", Af = l.forwardRef(
  (e, t) => {
    const {
      __scopeToast: n,
      hotkey: r = X0,
      label: o = "Notifications ({hotkey})",
      ...a
    } = e, s = po(Of, n), i = K0(n), c = l.useRef(null), u = l.useRef(null), d = l.useRef(null), p = l.useRef(null), h = B(t, p, s.onViewportChange), m = r.join("+").replace(/Key/g, "").replace(/Digit/g, ""), g = s.toastCount > 0;
    l.useEffect(() => {
      const y = (w) => {
        r.length !== 0 && r.every((C) => w[C] || w.code === C) && p.current?.focus();
      };
      return document.addEventListener("keydown", y), () => document.removeEventListener("keydown", y);
    }, [r]), l.useEffect(() => {
      const y = c.current, w = p.current;
      if (g && y && w) {
        const b = () => {
          if (!s.isClosePausedRef.current) {
            const E = new CustomEvent(xa);
            w.dispatchEvent(E), s.isClosePausedRef.current = !0;
          }
        }, C = () => {
          if (s.isClosePausedRef.current) {
            const E = new CustomEvent(Ea);
            w.dispatchEvent(E), s.isClosePausedRef.current = !1;
          }
        }, S = (E) => {
          !y.contains(E.relatedTarget) && C();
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
          const S = C.ref.current, x = [S, ...lC(S)];
          return y === "forwards" ? x : x.reverse();
        });
        return (y === "forwards" ? b.reverse() : b).flat();
      },
      [i]
    );
    return l.useEffect(() => {
      const y = p.current;
      if (y) {
        const w = (b) => {
          const C = b.altKey || b.ctrlKey || b.metaKey;
          if (b.key === "Tab" && !C) {
            const x = document.activeElement, E = b.shiftKey;
            if (b.target === y && E) {
              u.current?.focus();
              return;
            }
            const N = v({ tabbingDirection: E ? "backwards" : "forwards" }), O = N.findIndex((R) => R === x);
            Fo(N.slice(O + 1)) ? b.preventDefault() : E ? u.current?.focus() : d.current?.focus();
          }
        };
        return y.addEventListener("keydown", w), () => y.removeEventListener("keydown", w);
      }
    }, [i, v]), /* @__PURE__ */ A(
      Cm,
      {
        ref: c,
        role: "region",
        "aria-label": o.replace("{hotkey}", m),
        tabIndex: -1,
        style: { pointerEvents: g ? void 0 : "none" },
        children: [
          g && /* @__PURE__ */ f(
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
          /* @__PURE__ */ f(Es.Slot, { scope: n, children: /* @__PURE__ */ f(I.ol, { tabIndex: -1, ...a, ref: h }) }),
          g && /* @__PURE__ */ f(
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
Af.displayName = Of;
var If = "ToastFocusProxy", Pa = l.forwardRef(
  (e, t) => {
    const { __scopeToast: n, onFocusFromOutsideViewport: r, ...o } = e, a = po(If, n);
    return /* @__PURE__ */ f(
      Nr,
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
Pa.displayName = If;
var Ln = "Toast", Z0 = "toast.swipeStart", Q0 = "toast.swipeMove", J0 = "toast.swipeCancel", eC = "toast.swipeEnd", Ff = l.forwardRef(
  (e, t) => {
    const { forceMount: n, open: r, defaultOpen: o, onOpenChange: a, ...s } = e, [i, c] = pe({
      prop: r,
      defaultProp: o ?? !0,
      onChange: a,
      caller: Ln
    });
    return /* @__PURE__ */ f(ie, { present: n || i, children: /* @__PURE__ */ f(
      rC,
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
          const { x: d, y: p } = u.detail.delta;
          u.currentTarget.setAttribute("data-swipe", "move"), u.currentTarget.style.setProperty("--radix-toast-swipe-move-x", `${d}px`), u.currentTarget.style.setProperty("--radix-toast-swipe-move-y", `${p}px`);
        }),
        onSwipeCancel: k(e.onSwipeCancel, (u) => {
          u.currentTarget.setAttribute("data-swipe", "cancel"), u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"), u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"), u.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"), u.currentTarget.style.removeProperty("--radix-toast-swipe-end-y");
        }),
        onSwipeEnd: k(e.onSwipeEnd, (u) => {
          const { x: d, y: p } = u.detail.delta;
          u.currentTarget.setAttribute("data-swipe", "end"), u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"), u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"), u.currentTarget.style.setProperty("--radix-toast-swipe-end-x", `${d}px`), u.currentTarget.style.setProperty("--radix-toast-swipe-end-y", `${p}px`), c(!1);
        })
      }
    ) });
  }
);
Ff.displayName = Ln;
var [tC, nC] = Nf(Ln, {
  onClose() {
  }
}), rC = l.forwardRef(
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
      onSwipeMove: p,
      onSwipeCancel: h,
      onSwipeEnd: m,
      ...g
    } = e, v = po(Ln, n), [y, w] = l.useState(null), b = B(t, w), C = l.useRef(null), S = l.useRef(null), x = o || v.duration, E = l.useRef(0), P = l.useRef(x), T = l.useRef(0), { onToastAdd: N, onToastRemove: O } = v, R = le(() => {
      y?.contains(document.activeElement) && v.viewport?.focus(), s();
    }), F = l.useCallback(
      (_) => {
        !_ || _ === 1 / 0 || (window.clearTimeout(T.current), E.current = (/* @__PURE__ */ new Date()).getTime(), T.current = window.setTimeout(R, _));
      },
      [R]
    );
    l.useEffect(() => {
      const _ = v.viewport;
      if (_) {
        const G = () => {
          F(P.current), u?.();
        }, W = () => {
          const U = (/* @__PURE__ */ new Date()).getTime() - E.current;
          P.current = P.current - U, window.clearTimeout(T.current), c?.();
        };
        return _.addEventListener(xa, W), _.addEventListener(Ea, G), () => {
          _.removeEventListener(xa, W), _.removeEventListener(Ea, G);
        };
      }
    }, [v.viewport, x, c, u, F]), l.useEffect(() => {
      a && !v.isClosePausedRef.current && F(x);
    }, [a, x, v.isClosePausedRef, F]), l.useEffect(() => () => {
      window.clearTimeout(T.current);
    }, []), l.useEffect(() => (N(), () => O()), [N, O]);
    const L = l.useMemo(() => y ? Yf(y) : null, [y]);
    return v.viewport ? /* @__PURE__ */ A(ve, { children: [
      L && /* @__PURE__ */ f(
        oC,
        {
          __scopeToast: n,
          role: "status",
          "aria-live": r === "foreground" ? "assertive" : "polite",
          children: L
        }
      ),
      /* @__PURE__ */ f(tC, { scope: n, onClose: R, children: Qt.createPortal(
        /* @__PURE__ */ f(Es.ItemSlot, { scope: n, children: /* @__PURE__ */ f(
          wm,
          {
            asChild: !0,
            onEscapeKeyDown: k(i, () => {
              v.isFocusedToastEscapeKeyDownRef.current || R(), v.isFocusedToastEscapeKeyDownRef.current = !1;
            }),
            children: /* @__PURE__ */ f(
              I.li,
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
                  const G = _.clientX - C.current.x, W = _.clientY - C.current.y, U = !!S.current, $ = ["left", "right"].includes(v.swipeDirection), D = ["left", "up"].includes(v.swipeDirection) ? Math.min : Math.max, K = $ ? D(0, G) : 0, X = $ ? 0 : D(0, W), se = _.pointerType === "touch" ? 10 : 2, fe = { x: K, y: X }, ge = { originalEvent: _, delta: fe };
                  U ? (S.current = fe, Zn(Q0, p, ge, {
                    discrete: !1
                  })) : Mi(fe, v.swipeDirection, se) ? (S.current = fe, Zn(Z0, d, ge, {
                    discrete: !1
                  }), _.target.setPointerCapture(_.pointerId)) : (Math.abs(G) > se || Math.abs(W) > se) && (C.current = null);
                }),
                onPointerUp: k(e.onPointerUp, (_) => {
                  const G = S.current, W = _.target;
                  if (W.hasPointerCapture(_.pointerId) && W.releasePointerCapture(_.pointerId), S.current = null, C.current = null, G) {
                    const U = _.currentTarget, $ = { originalEvent: _, delta: G };
                    Mi(G, v.swipeDirection, v.swipeThreshold) ? Zn(eC, m, $, {
                      discrete: !0
                    }) : Zn(
                      J0,
                      h,
                      $,
                      {
                        discrete: !0
                      }
                    ), U.addEventListener("click", (D) => D.preventDefault(), {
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
), oC = (e) => {
  const { __scopeToast: t, children: n, ...r } = e, o = po(Ln, t), [a, s] = l.useState(!1), [i, c] = l.useState(!1);
  return iC(() => s(!0)), l.useEffect(() => {
    const u = window.setTimeout(() => c(!0), 1e3);
    return () => window.clearTimeout(u);
  }, []), i ? null : /* @__PURE__ */ f(bt, { asChild: !0, container: o.announcerContainer || void 0, children: /* @__PURE__ */ f(Nr, { ...r, children: a && /* @__PURE__ */ A(ve, { children: [
    o.label,
    " ",
    n
  ] }) }) });
}, aC = "ToastTitle", Lf = l.forwardRef(
  (e, t) => {
    const { __scopeToast: n, ...r } = e;
    return /* @__PURE__ */ f(I.div, { ...r, ref: t });
  }
);
Lf.displayName = aC;
var sC = "ToastDescription", $f = l.forwardRef(
  (e, t) => {
    const { __scopeToast: n, ...r } = e;
    return /* @__PURE__ */ f(I.div, { ...r, ref: t });
  }
);
$f.displayName = sC;
var Wf = "ToastAction", Vf = l.forwardRef(
  (e, t) => {
    const { altText: n, ...r } = e;
    return n.trim() ? /* @__PURE__ */ f(Hf, { altText: n, asChild: !0, children: /* @__PURE__ */ f(Ps, { ...r, ref: t }) }) : (console.error(
      `Invalid prop \`altText\` supplied to \`${Wf}\`. Expected non-empty \`string\`.`
    ), null);
  }
);
Vf.displayName = Wf;
var Bf = "ToastClose", Ps = l.forwardRef(
  (e, t) => {
    const { __scopeToast: n, ...r } = e, o = nC(Bf, n);
    return /* @__PURE__ */ f(Hf, { asChild: !0, children: /* @__PURE__ */ f(
      I.button,
      {
        type: "button",
        ...r,
        ref: t,
        onClick: k(e.onClick, o.onClose)
      }
    ) });
  }
);
Ps.displayName = Bf;
var Hf = l.forwardRef((e, t) => {
  const { __scopeToast: n, altText: r, ...o } = e;
  return /* @__PURE__ */ f(
    I.div,
    {
      "data-radix-toast-announce-exclude": "",
      "data-radix-toast-announce-alt": r || void 0,
      ...o,
      ref: t
    }
  );
});
function Yf(e) {
  const t = [];
  return Array.from(e.childNodes).forEach((r) => {
    if (r.nodeType === r.TEXT_NODE && r.textContent && t.push(r.textContent), cC(r)) {
      const o = r.ariaHidden || r.hidden || r.style.display === "none", a = r.dataset.radixToastAnnounceExclude === "";
      if (!o)
        if (a) {
          const s = r.dataset.radixToastAnnounceAlt;
          s && t.push(s);
        } else
          t.push(...Yf(r));
    }
  }), t;
}
function Zn(e, t, n, { discrete: r }) {
  const o = n.originalEvent.currentTarget, a = new CustomEvent(e, { bubbles: !0, cancelable: !0, detail: n });
  t && o.addEventListener(e, t, { once: !0 }), r ? Da(o, a) : o.dispatchEvent(a);
}
var Mi = (e, t, n = 0) => {
  const r = Math.abs(e.x), o = Math.abs(e.y), a = r > o;
  return t === "left" || t === "right" ? a && r > n : !a && o > n;
};
function iC(e = () => {
}) {
  const t = le(e);
  ue(() => {
    let n = 0, r = 0;
    return n = window.requestAnimationFrame(() => r = window.requestAnimationFrame(t)), () => {
      window.cancelAnimationFrame(n), window.cancelAnimationFrame(r);
    };
  }, [t]);
}
function cC(e) {
  return e.nodeType === e.ELEMENT_NODE;
}
function lC(e) {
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
var uC = Df, dC = Af, fC = Ff, pC = Lf, hC = $f, mC = Vf, vC = Ps, Gf = "Toggle", Ms = l.forwardRef((e, t) => {
  const { pressed: n, defaultPressed: r, onPressedChange: o, ...a } = e, [s, i] = pe({
    prop: n,
    onChange: o,
    defaultProp: r ?? !1,
    caller: Gf
  });
  return /* @__PURE__ */ f(
    I.button,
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
Ms.displayName = Gf;
var gC = Ms, Et = "ToggleGroup", [Uf] = ae(Et, [
  wt
]), zf = wt(), kr = l.forwardRef((e, t) => {
  const { type: n, ...r } = e;
  if (n === "single")
    return /* @__PURE__ */ f(yC, { role: "radiogroup", ...r, ref: t });
  if (n === "multiple")
    return /* @__PURE__ */ f(bC, { role: "toolbar", ...r, ref: t });
  throw new Error(`Missing prop \`type\` expected on \`${Et}\``);
});
kr.displayName = Et;
var [Kf, jf] = Uf(Et), yC = l.forwardRef((e, t) => {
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
    caller: Et
  });
  return /* @__PURE__ */ f(
    Kf,
    {
      scope: e.__scopeToggleGroup,
      type: "single",
      value: l.useMemo(() => s ? [s] : [], [s]),
      onItemActivate: i,
      onItemDeactivate: l.useCallback(() => i(""), [i]),
      children: /* @__PURE__ */ f(qf, { ...a, ref: t })
    }
  );
}), bC = l.forwardRef((e, t) => {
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
    caller: Et
  }), c = l.useCallback(
    (d) => i((p = []) => [...p, d]),
    [i]
  ), u = l.useCallback(
    (d) => i((p = []) => p.filter((h) => h !== d)),
    [i]
  );
  return /* @__PURE__ */ f(
    Kf,
    {
      scope: e.__scopeToggleGroup,
      type: "multiple",
      value: s,
      onItemActivate: c,
      onItemDeactivate: u,
      children: /* @__PURE__ */ f(qf, { ...a, ref: t })
    }
  );
});
kr.displayName = Et;
var [wC, CC] = Uf(Et), qf = l.forwardRef(
  (e, t) => {
    const {
      __scopeToggleGroup: n,
      disabled: r = !1,
      rovingFocus: o = !0,
      orientation: a,
      dir: s,
      loop: i = !0,
      ...c
    } = e, u = zf(n), d = ct(s), p = { dir: d, ...c };
    return /* @__PURE__ */ f(wC, { scope: n, rovingFocus: o, disabled: r, children: o ? /* @__PURE__ */ f(
      Gr,
      {
        asChild: !0,
        ...u,
        orientation: a,
        dir: d,
        loop: i,
        children: /* @__PURE__ */ f(I.div, { ...p, ref: t })
      }
    ) : /* @__PURE__ */ f(I.div, { ...p, ref: t }) });
  }
), Rr = "ToggleGroupItem", Xf = l.forwardRef(
  (e, t) => {
    const n = jf(Rr, e.__scopeToggleGroup), r = CC(Rr, e.__scopeToggleGroup), o = zf(e.__scopeToggleGroup), a = n.value.includes(e.value), s = r.disabled || e.disabled, i = { ...e, pressed: a, disabled: s }, c = l.useRef(null);
    return r.rovingFocus ? /* @__PURE__ */ f(
      Ur,
      {
        asChild: !0,
        ...o,
        focusable: !s,
        active: a,
        ref: c,
        children: /* @__PURE__ */ f(ki, { ...i, ref: t })
      }
    ) : /* @__PURE__ */ f(ki, { ...i, ref: t });
  }
);
Xf.displayName = Rr;
var ki = l.forwardRef(
  (e, t) => {
    const { __scopeToggleGroup: n, value: r, ...o } = e, a = jf(Rr, n), s = { role: "radio", "aria-checked": e.pressed, "aria-pressed": void 0 }, i = a.type === "single" ? s : void 0;
    return /* @__PURE__ */ f(
      Ms,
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
]), mo = Je(), Zf = "TooltipProvider", SC = 700, Ma = "tooltip.open", [xC, ks] = ho(Zf), Qf = (e) => {
  const {
    __scopeTooltip: t,
    delayDuration: n = SC,
    skipDelayDuration: r = 300,
    disableHoverableContent: o = !1,
    children: a
  } = e, s = l.useRef(!0), i = l.useRef(!1), c = l.useRef(0);
  return l.useEffect(() => {
    const u = c.current;
    return () => window.clearTimeout(u);
  }, []), /* @__PURE__ */ f(
    xC,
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
Qf.displayName = Zf;
var Cn = "Tooltip", [EC, $n] = ho(Cn), Jf = (e) => {
  const {
    __scopeTooltip: t,
    children: n,
    open: r,
    defaultOpen: o,
    onOpenChange: a,
    disableHoverableContent: s,
    delayDuration: i
  } = e, c = ks(Cn, e.__scopeTooltip), u = mo(t), [d, p] = l.useState(null), h = Re(), m = l.useRef(0), g = s ?? c.disableHoverableContent, v = i ?? c.delayDuration, y = l.useRef(!1), [w, b] = pe({
    prop: r,
    defaultProp: o ?? !1,
    onChange: (P) => {
      P ? (c.onOpen(), document.dispatchEvent(new CustomEvent(Ma))) : c.onClose(), a?.(P);
    },
    caller: Cn
  }), C = l.useMemo(() => w ? y.current ? "delayed-open" : "instant-open" : "closed", [w]), S = l.useCallback(() => {
    window.clearTimeout(m.current), m.current = 0, y.current = !1, b(!0);
  }, [b]), x = l.useCallback(() => {
    window.clearTimeout(m.current), m.current = 0, b(!1);
  }, [b]), E = l.useCallback(() => {
    window.clearTimeout(m.current), m.current = window.setTimeout(() => {
      y.current = !0, b(!0), m.current = 0;
    }, v);
  }, [v, b]);
  return l.useEffect(() => () => {
    m.current && (window.clearTimeout(m.current), m.current = 0);
  }, []), /* @__PURE__ */ f(_n, { ...u, children: /* @__PURE__ */ f(
    EC,
    {
      scope: t,
      contentId: h,
      open: w,
      stateAttribute: C,
      trigger: d,
      onTriggerChange: p,
      onTriggerEnter: l.useCallback(() => {
        c.isOpenDelayedRef.current ? E() : S();
      }, [c.isOpenDelayedRef, E, S]),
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
Jf.displayName = Cn;
var ka = "TooltipTrigger", ep = l.forwardRef(
  (e, t) => {
    const { __scopeTooltip: n, ...r } = e, o = $n(ka, n), a = ks(ka, n), s = mo(n), i = l.useRef(null), c = B(t, i, o.onTriggerChange), u = l.useRef(!1), d = l.useRef(!1), p = l.useCallback(() => u.current = !1, []);
    return l.useEffect(() => () => document.removeEventListener("pointerup", p), [p]), /* @__PURE__ */ f(nn, { asChild: !0, ...s, children: /* @__PURE__ */ f(
      I.button,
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
          o.open && o.onClose(), u.current = !0, document.addEventListener("pointerup", p, { once: !0 });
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
ep.displayName = ka;
var Rs = "TooltipPortal", [PC, MC] = ho(Rs, {
  forceMount: void 0
}), tp = (e) => {
  const { __scopeTooltip: t, forceMount: n, children: r, container: o } = e, a = $n(Rs, t);
  return /* @__PURE__ */ f(PC, { scope: t, forceMount: n, children: /* @__PURE__ */ f(ie, { present: n || a.open, children: /* @__PURE__ */ f(bt, { asChild: !0, container: o, children: r }) }) });
};
tp.displayName = Rs;
var qt = "TooltipContent", np = l.forwardRef(
  (e, t) => {
    const n = MC(qt, e.__scopeTooltip), { forceMount: r = n.forceMount, side: o = "top", ...a } = e, s = $n(qt, e.__scopeTooltip);
    return /* @__PURE__ */ f(ie, { present: r || s.open, children: s.disableHoverableContent ? /* @__PURE__ */ f(rp, { side: o, ...a, ref: t }) : /* @__PURE__ */ f(kC, { side: o, ...a, ref: t }) });
  }
), kC = l.forwardRef((e, t) => {
  const n = $n(qt, e.__scopeTooltip), r = ks(qt, e.__scopeTooltip), o = l.useRef(null), a = B(t, o), [s, i] = l.useState(null), { trigger: c, onClose: u } = n, d = o.current, { onPointerInTransitChange: p } = r, h = l.useCallback(() => {
    i(null), p(!1);
  }, [p]), m = l.useCallback(
    (g, v) => {
      const y = g.currentTarget, w = { x: g.clientX, y: g.clientY }, b = NC(w, y.getBoundingClientRect()), C = DC(w, b), S = OC(v.getBoundingClientRect()), x = IC([...C, ...S]);
      i(x), p(!0);
    },
    [p]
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
        const y = v.target, w = { x: v.clientX, y: v.clientY }, b = c?.contains(y) || d?.contains(y), C = !AC(w, s);
        b ? h() : C && (h(), u());
      };
      return document.addEventListener("pointermove", g), () => document.removeEventListener("pointermove", g);
    }
  }, [c, d, s, u, h]), /* @__PURE__ */ f(rp, { ...e, ref: a });
}), [RC, _C] = ho(Cn, { isInside: !1 }), TC = /* @__PURE__ */ kh("TooltipContent"), rp = l.forwardRef(
  (e, t) => {
    const {
      __scopeTooltip: n,
      children: r,
      "aria-label": o,
      onEscapeKeyDown: a,
      onPointerDownOutside: s,
      ...i
    } = e, c = $n(qt, n), u = mo(n), { onClose: d } = c;
    return l.useEffect(() => (document.addEventListener(Ma, d), () => document.removeEventListener(Ma, d)), [d]), l.useEffect(() => {
      if (c.trigger) {
        const p = (h) => {
          h.target instanceof Node && h.target.contains(c.trigger) && d();
        };
        return window.addEventListener("scroll", p, { capture: !0 }), () => window.removeEventListener("scroll", p, { capture: !0 });
      }
    }, [c.trigger, d]), /* @__PURE__ */ f(
      yt,
      {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: a,
        onPointerDownOutside: s,
        onFocusOutside: (p) => p.preventDefault(),
        onDismiss: d,
        children: /* @__PURE__ */ A(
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
              /* @__PURE__ */ f(TC, { children: r }),
              /* @__PURE__ */ f(RC, { scope: n, isInside: !0, children: /* @__PURE__ */ f($h, { id: c.contentId, role: "tooltip", children: o || r }) })
            ]
          }
        )
      }
    );
  }
);
np.displayName = qt;
var op = "TooltipArrow", ap = l.forwardRef(
  (e, t) => {
    const { __scopeTooltip: n, ...r } = e, o = mo(n);
    return _C(
      op,
      n
    ).isInside ? null : /* @__PURE__ */ f(Nn, { ...o, ...r, ref: t });
  }
);
ap.displayName = op;
function NC(e, t) {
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
function OC(e) {
  const { top: t, right: n, bottom: r, left: o } = e;
  return [
    { x: o, y: t },
    { x: n, y: t },
    { x: n, y: r },
    { x: o, y: r }
  ];
}
function AC(e, t) {
  const { x: n, y: r } = e;
  let o = !1;
  for (let a = 0, s = t.length - 1; a < t.length; s = a++) {
    const i = t[a], c = t[s], u = i.x, d = i.y, p = c.x, h = c.y;
    d > r != h > r && n < (p - u) * (r - d) / (h - d) + u && (o = !o);
  }
  return o;
}
function IC(e) {
  const t = e.slice();
  return t.sort((n, r) => n.x < r.x ? -1 : n.x > r.x ? 1 : n.y < r.y ? -1 : n.y > r.y ? 1 : 0), FC(t);
}
function FC(e) {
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
var LC = Qf, $C = Jf, WC = ep, VC = tp, BC = np, HC = ap;
const YC = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), GC = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, n, r) => r ? r.toUpperCase() : n.toLowerCase()
), Ri = (e) => {
  const t = GC(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, sp = (...e) => e.filter((t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n).join(" ").trim(), UC = (e) => {
  for (const t in e)
    if (t.startsWith("aria-") || t === "role" || t === "title")
      return !0;
};
var zC = {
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
const KC = Na(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: n = 2,
    absoluteStrokeWidth: r,
    className: o = "",
    children: a,
    iconNode: s,
    ...i
  }, c) => Go(
    "svg",
    {
      ref: c,
      ...zC,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: r ? Number(n) * 24 / Number(t) : n,
      className: sp("lucide", o),
      ...!a && !UC(i) && { "aria-hidden": "true" },
      ...i
    },
    [
      ...s.map(([u, d]) => Go(u, d)),
      ...Array.isArray(a) ? a : [a]
    ]
  )
);
const re = (e, t) => {
  const n = Na(
    ({ className: r, ...o }, a) => Go(KC, {
      ref: a,
      iconNode: t,
      className: sp(
        `lucide-${YC(Ri(e))}`,
        `lucide-${e}`,
        r
      ),
      ...o
    })
  );
  return n.displayName = Ri(e), n;
};
const jC = [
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
], qC = re("badge-indian-rupee", jC);
const XC = [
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
], ZC = re("calendar-days", XC);
const QC = [
  ["path", { d: "M12 16v5", key: "zza2cw" }],
  ["path", { d: "M16 14v7", key: "1g90b9" }],
  ["path", { d: "M20 10v11", key: "1iqoj0" }],
  [
    "path",
    { d: "m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15", key: "1fw8x9" }
  ],
  ["path", { d: "M4 18v3", key: "1yp0dc" }],
  ["path", { d: "M8 14v7", key: "n3cwzv" }]
], JC = re("chart-no-axes-combined", QC);
const eS = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], tS = re("check", eS);
const nS = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], rS = re("chevron-down", nS);
const oS = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]], aS = re("chevron-left", oS);
const sS = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], iS = re("chevron-right", sS);
const cS = [
  ["path", { d: "m11 17-5-5 5-5", key: "13zhaf" }],
  ["path", { d: "m18 17-5-5 5-5", key: "h8a8et" }]
], lS = re("chevrons-left", cS);
const uS = [
  ["path", { d: "m6 17 5-5-5-5", key: "xnjwq" }],
  ["path", { d: "m13 17 5-5-5-5", key: "17xmmf" }]
], dS = re("chevrons-right", uS);
const fS = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], pS = re("circle-check", fS);
const hS = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
], mS = re("circle-x", hS);
const vS = [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt"
    }
  ]
], gS = re("house", vS);
const yS = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m8 11 4 4 4-4", key: "1dohi6" }],
  [
    "path",
    {
      d: "M8 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4",
      key: "1ywtjm"
    }
  ]
], bS = re("import", yS);
const wS = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
], CS = re("info", wS);
const SS = [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
], xS = re("layout-grid", SS);
const ES = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
], PS = re("log-out", ES);
const MS = [["path", { d: "M5 12h14", key: "1ays0h" }]], kS = re("minus", MS);
const RS = [
  ["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z", key: "a7tn18" }]
], _S = re("moon", RS);
const TS = [
  ["polygon", { points: "3 11 22 2 13 21 11 13 3 11", key: "1ltx0t" }]
], NS = re("navigation", TS);
const DS = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], OS = re("plus", DS);
const AS = [
  [
    "path",
    {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], IS = re("settings", AS);
const FS = [
  ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
  [
    "path",
    {
      d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",
      key: "ohrbg2"
    }
  ]
], LS = re("square-pen", FS);
const $S = [
  [
    "path",
    {
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
], WS = re("tag", $S);
const VS = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], BS = re("trash-2", VS);
const HS = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], YS = re("triangle-alert", HS);
const GS = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
], US = re("user", GS);
const zS = [
  ["path", { d: "M18 21a8 8 0 0 0-16 0", key: "3ypg7q" }],
  ["circle", { cx: "10", cy: "8", r: "5", key: "o932ke" }],
  ["path", { d: "M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3", key: "10s06x" }]
], KS = re("users-round", zS);
const jS = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], qS = re("x", jS), XS = {
  badgeIndianRupee: qC,
  calendar: ZC,
  check: tS,
  chevronDown: rS,
  circleCheck: pS,
  circleX: mS,
  info: CS,
  minus: kS,
  warning: YS,
  chevronLeft: aS,
  chevronRight: iS,
  chevronsLeft: lS,
  chevronsRight: dS,
  edit: LS,
  home: gS,
  import: bS,
  layoutGrid: xS,
  logOut: PS,
  moon: _S,
  navigation: NS,
  plus: OS,
  profiles: KS,
  report: JC,
  settings: IS,
  tag: WS,
  trash: BS,
  user: US,
  x: qS
}, ZS = {
  XS: 12,
  S: 16,
  M: 20,
  L: 24,
  XL: 32,
  "2XL": 40
}, he = l.forwardRef(
  ({ name: e, size: t = "S", color: n = "var(--text-primary)", className: r, strokeWidth: o = 1.75 }, a) => {
    const s = XS[e];
    if (!s)
      return process.env.NODE_ENV !== "production" && console.warn(`[Icon]: Unknown icon name "${e}"`), null;
    const i = typeof t == "number" ? t : ZS[t];
    return /* @__PURE__ */ f(
      s,
      {
        className: Y("ui-icon", r),
        ref: a,
        size: i,
        color: n,
        strokeWidth: o,
        "aria-hidden": !0
      }
    );
  }
);
he.displayName = "Icon";
const ip = {
  XS: 12,
  S: 18,
  M: 24,
  L: 32,
  XL: 48
};
function QS({ size: e = "M", className: t }) {
  const n = ip[e];
  return /* @__PURE__ */ f(
    "span",
    {
      role: "status",
      "aria-live": "polite",
      "aria-label": "Loading",
      className: Y("ui-spinner", t),
      style: {
        width: n,
        height: n
      }
    }
  );
}
const _i = Object.keys(ip);
function JS(e) {
  const t = _i.indexOf(e);
  return t > 0 ? _i[t - 1] : e;
}
const ex = {
  primary: "var(--gray-50)",
  secondary: "var(--gray-200)",
  negative: "var(--on-accent-danger)",
  accent: "var(--on-accent-primary)",
  link: "var(--blue-700)",
  quite: "var(--gray-800)"
};
function Le({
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
  disabled: p,
  children: h,
  ...m
}) {
  const g = d ? /* @__PURE__ */ f(QS, { size: JS(e) }) : /* @__PURE__ */ A(ve, { children: [
    i && /* @__PURE__ */ f(
      he,
      {
        className: "btn-icon",
        name: i,
        strokeWidth: 1.5,
        size: e,
        color: u || ex[a ? "quite" : t]
      }
    ),
    !c && h || r
  ] });
  return /* @__PURE__ */ f(
    "button",
    {
      "aria-label": o,
      "aria-busy": d || void 0,
      disabled: p || d,
      className: Y(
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
const cp = M.createContext(null);
function qM() {
  const e = M.useContext(cp);
  if (!e)
    throw new Error("useToast must be used inside <UIProvider> or <ToastProvider>");
  return e;
}
const tx = {
  info: "info",
  success: "circleCheck",
  warning: "warning",
  error: "circleX"
};
function nx({ children: e, duration: t = 5e3 }) {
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
  return /* @__PURE__ */ f(cp.Provider, { value: a, children: /* @__PURE__ */ A(uC, { duration: t, children: [
    e,
    n.map(({ id: s, title: i, description: c, action: u, variant: d = "info", ...p }) => /* @__PURE__ */ A(
      fC,
      {
        className: Y("ui-toast", `ui-toast--${d}`),
        type: d === "error" ? "foreground" : "background",
        duration: p.duration,
        onOpenChange: (h) => {
          h || a.dismiss(s);
        },
        children: [
          /* @__PURE__ */ f(
            he,
            {
              className: "ui-toast-icon",
              name: tx[d],
              color: "currentColor"
            }
          ),
          /* @__PURE__ */ A("div", { className: "ui-toast-body", children: [
            /* @__PURE__ */ f(pC, { className: "ui-toast-title", children: i }),
            c && /* @__PURE__ */ f(hC, { className: "ui-toast-description", children: c })
          ] }),
          u && /* @__PURE__ */ f(mC, { asChild: !0, altText: u.altText ?? u.label, children: /* @__PURE__ */ f(Le, { outline: !0, label: u.label, onClick: u.onClick }) }),
          /* @__PURE__ */ f(vC, { asChild: !0, children: /* @__PURE__ */ f(Le, { quite: !0, iconOnly: !0, icon: "x", size: "XS", ariaLabel: "Dismiss" }) })
        ]
      },
      s
    )),
    /* @__PURE__ */ f(dC, { className: "ui-toast-viewport" })
  ] }) });
}
const lp = Na(
  ({ theme: e = "light", accent: t, classname: n = "", children: r, root: o = !1 }, a) => {
    const s = /* @__PURE__ */ f(
      "div",
      {
        ref: a,
        className: Y(
          "ui-provider",
          {
            "ui-light": e === "light",
            "ui-dark": e === "dark"
          },
          t && `ui-accented ui-accent-${t}`,
          n
        ),
        children: r
      }
    );
    return o && typeof document < "u" ? Sh(s, document.body) : s;
  }
);
lp.displayName = "StyleProvider";
const up = M.createContext(null);
function _s() {
  const e = M.useContext(up);
  if (!e)
    throw new Error("Dialog components must be used inside <DialogContainer>");
  return e;
}
function rx({
  title: e,
  description: t,
  content: n,
  ctaList: r,
  onAction: o,
  showDismiss: a,
  stopDimissOnCta: s
}) {
  const { closeDialog: i } = _s(), { Title: c, Description: u, Close: d } = Lc, [p, h] = r ?? [], m = (v) => {
    o?.(v), s || i();
  }, g = ({ actionId: v, onClick: y, ...w }, b) => /* @__PURE__ */ f(
    Le,
    {
      ...w,
      ...b,
      onClick: (C) => {
        y?.(C), m(v);
      }
    }
  );
  return /* @__PURE__ */ A(ve, { children: [
    /* @__PURE__ */ f(c, { asChild: !0, children: /* @__PURE__ */ f("h2", { className: "dialog-heading", children: e }) }),
    /* @__PURE__ */ f(u, { asChild: !0, children: /* @__PURE__ */ f("p", { className: "dialog-description", children: t }) }),
    n,
    /* @__PURE__ */ A("div", { className: "dialog-footer", children: [
      p && g(p),
      h && g(h, { variant: "primary", outline: !0 })
    ] }),
    a && /* @__PURE__ */ f(d, { asChild: !0, children: /* @__PURE__ */ f(
      Le,
      {
        variant: "primary",
        className: "close-btn",
        ariaLabel: "Close",
        onClick: () => i(),
        quite: !0,
        children: /* @__PURE__ */ f(he, { name: "x", size: 15 })
      }
    ) })
  ] });
}
const dp = M.createContext(void 0);
function ox() {
  return M.useContext(dp);
}
function Pt(e) {
  const t = ox(), [n, r] = De(void 0);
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
function ax({ dialog: e }) {
  const { Root: t, Portal: n, Overlay: r, Content: o } = Lc, a = Pt(), [s, i] = M.useState(
    void 0
  ), { closeDialog: c, isOpen: u } = _s(), { dialog: d, onOpenChange: p, closeOnBackdropClick: h } = e;
  return /* @__PURE__ */ f(dp.Provider, { value: s, children: /* @__PURE__ */ f(t, { open: u, onOpenChange: p, children: /* @__PURE__ */ A(n, { container: a, children: [
    /* @__PURE__ */ f(
      r,
      {
        className: "overlay",
        onPointerDown: () => {
          h && c();
        }
      }
    ),
    /* @__PURE__ */ f(
      o,
      {
        ref: (m) => i(m ?? void 0),
        className: "dialog-container",
        children: d
      }
    )
  ] }) }) });
}
function fp({ children: e }) {
  const [t, n] = M.useState(null), r = M.useMemo(
    () => ({
      addDialog: (o) => n(o),
      closeDialog: () => n(null),
      isOpen: !!t
    }),
    [t]
  );
  return /* @__PURE__ */ f(ve, { children: /* @__PURE__ */ A(up.Provider, { value: r, children: [
    t !== null && /* @__PURE__ */ f(ax, { dialog: t }),
    e
  ] }) });
}
const XM = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Dialog: rx,
  DialogContainer: fp,
  useDialogContext: _s
}, Symbol.toStringTag, { value: "Module" }));
function ZM({ theme: e, accent: t, children: n, classname: r, root: o }) {
  const a = ke(null);
  return /* @__PURE__ */ f(ve, { children: /* @__PURE__ */ f(
    lp,
    {
      classname: r,
      ref: a,
      theme: e,
      accent: t,
      root: o,
      children: /* @__PURE__ */ f(nx, { children: /* @__PURE__ */ f(fp, { children: n }) })
    }
  ) });
}
const QM = ({ src: e, alt: t, fallback: { color: n, bgColor: r, text: o } = {}, size: a = "M" }) => /* @__PURE__ */ f(ve, { children: /* @__PURE__ */ A(
  Zc,
  {
    className: Y("avatar", { [`avatar-size--${a}`]: a }),
    style: { color: n, backgroundColor: r },
    children: [
      /* @__PURE__ */ f(Jc, { className: "avatar-image", src: e, alt: t }),
      /* @__PURE__ */ f(tl, { className: "avatar-fallback", children: o })
    ]
  }
) }), Ti = {
  XS: 10,
  S: 12,
  M: 14,
  L: 18,
  XL: 22
};
function JM({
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
  const p = M.useId(), h = e ?? p;
  return /* @__PURE__ */ A(
    "div",
    {
      className: Y("ui-checkbox", `ui-checkbox-size--${u}`, o, {
        "ui-checkbox-disabled": i
      }),
      children: [
        /* @__PURE__ */ f(
          ol,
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
            children: /* @__PURE__ */ A(sl, { className: "ui-checkbox-indicator", children: [
              /* @__PURE__ */ f(
                he,
                {
                  className: "ui-checkbox-icon ui-checkbox-icon--checked",
                  size: Ti[u],
                  strokeWidth: 4,
                  name: "check",
                  color: "var(--on-accent-primary)"
                }
              ),
              /* @__PURE__ */ f(
                he,
                {
                  className: "ui-checkbox-icon ui-checkbox-icon--indeterminate",
                  size: Ti[u],
                  strokeWidth: 4,
                  name: "minus",
                  color: "var(--on-accent-primary)"
                }
              )
            ] })
          }
        ),
        n ? /* @__PURE__ */ f("label", { className: "ui-checkbox-label", htmlFor: h, children: n }) : null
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
function pp(e, t) {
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
}, Ra = function(e) {
  return e && e.ownerDocument.defaultView || self;
}, Ni = function(e, t, n) {
  var r = e.getBoundingClientRect(), o = hn(t) ? (function(a, s) {
    for (var i = 0; i < a.length; i++) if (a[i].identifier === s) return a[i];
    return a[0];
  })(t.touches, n) : t;
  return { left: Xt((o.pageX - (r.left + Ra(e).pageXOffset)) / r.width), top: Xt((o.pageY - (r.top + Ra(e).pageYOffset)) / r.height) };
}, Di = function(e) {
  !hn(e) && e.preventDefault();
}, Ts = M.memo(function(e) {
  var t = e.onMove, n = e.onKey, r = e.onEnd, o = pp(e, ["onMove", "onKey", "onEnd"]), a = ke(null), s = pn(t), i = pn(n), c = pn(r), u = ke(null), d = ke(!1), p = Ht(function() {
    var y = function(C) {
      Di(C), (hn(C) ? C.touches.length > 0 : C.buttons > 0) && a.current ? s(Ni(a.current, C, u.current)) : (b(!1), c());
    }, w = function() {
      b(!1), c();
    };
    function b(C) {
      var S = d.current, x = Ra(a.current), E = C ? x.addEventListener : x.removeEventListener;
      E(S ? "touchmove" : "mousemove", y), E(S ? "touchend" : "mouseup", w);
    }
    return [function(C) {
      var S = C.nativeEvent, x = a.current;
      if (x && (Di(S), !(function(P, T) {
        return T && !hn(P);
      })(S, d.current) && x)) {
        if (hn(S)) {
          d.current = !0;
          var E = S.changedTouches || [];
          E.length && (u.current = E[0].identifier);
        }
        x.focus(), s(Ni(x, S, u.current)), b(!0);
      }
    }, function(C) {
      var S = C.which || C.keyCode;
      S < 37 || S > 40 || (C.preventDefault(), i({ left: S === 39 ? 0.05 : S === 37 ? -0.05 : 0, top: S === 40 ? 0.05 : S === 38 ? -0.05 : 0 }));
    }, function(C) {
      var S = C.which || C.keyCode;
      S >= 37 && S <= 40 && c();
    }, b];
  }, [i, s, c]), h = p[0], m = p[1], g = p[2], v = p[3];
  return at(function() {
    return v;
  }, [v]), M.createElement("div", vo({}, o, { onTouchStart: h, onMouseDown: h, className: "react-colorful__interactive", ref: a, onKeyDown: m, onKeyUp: g, tabIndex: 0, role: "slider" }));
}), go = function(e) {
  return e.filter(Boolean).join(" ");
}, Ns = function(e) {
  var t = e.color, n = e.left, r = e.top, o = r === void 0 ? 0.5 : r, a = go(["react-colorful__pointer", e.className]);
  return M.createElement("div", { className: a, style: { top: 100 * o + "%", left: 100 * n + "%" } }, M.createElement("div", { className: "react-colorful__pointer-fill", style: { backgroundColor: t } }));
}, be = function(e, t, n) {
  return t === void 0 && (t = 0), n === void 0 && (n = Math.pow(10, t)), Math.round(n * e) / n;
}, sx = function(e) {
  return ux(_a(e));
}, _a = function(e) {
  return e[0] === "#" && (e = e.substring(1)), e.length < 6 ? { r: parseInt(e[0] + e[0], 16), g: parseInt(e[1] + e[1], 16), b: parseInt(e[2] + e[2], 16), a: e.length === 4 ? be(parseInt(e[3] + e[3], 16) / 255, 2) : 1 } : { r: parseInt(e.substring(0, 2), 16), g: parseInt(e.substring(2, 4), 16), b: parseInt(e.substring(4, 6), 16), a: e.length === 8 ? be(parseInt(e.substring(6, 8), 16) / 255, 2) : 1 };
}, ix = function(e) {
  return lx(cx(e));
}, hp = function(e) {
  var t = e.s, n = e.v, r = e.a, o = (200 - t) * n / 100;
  return { h: be(e.h), s: be(o > 0 && o < 200 ? t * n / 100 / (o <= 100 ? o : 200 - o) * 100 : 0), l: be(o / 2), a: be(r, 2) };
}, Ta = function(e) {
  var t = hp(e);
  return "hsl(" + t.h + ", " + t.s + "%, " + t.l + "%)";
}, Lo = function(e) {
  var t = hp(e);
  return "hsla(" + t.h + ", " + t.s + "%, " + t.l + "%, " + t.a + ")";
}, cx = function(e) {
  var t = e.h, n = e.s, r = e.v, o = e.a;
  t = t / 360 * 6, n /= 100, r /= 100;
  var a = Math.floor(t), s = r * (1 - n), i = r * (1 - (t - a) * n), c = r * (1 - (1 - t + a) * n), u = a % 6;
  return { r: be(255 * [r, i, s, s, c, r][u]), g: be(255 * [c, r, r, i, s, s][u]), b: be(255 * [s, s, c, r, r, i][u]), a: be(o, 2) };
}, Qn = function(e) {
  var t = e.toString(16);
  return t.length < 2 ? "0" + t : t;
}, lx = function(e) {
  var t = e.r, n = e.g, r = e.b, o = e.a, a = o < 1 ? Qn(be(255 * o)) : "";
  return "#" + Qn(t) + Qn(n) + Qn(r) + a;
}, ux = function(e) {
  var t = e.r, n = e.g, r = e.b, o = e.a, a = Math.max(t, n, r), s = a - Math.min(t, n, r), i = s ? a === t ? (n - r) / s : a === n ? 2 + (r - t) / s : 4 + (t - n) / s : 0;
  return { h: be(60 * (i < 0 ? i + 6 : i)), s: be(a ? s / a * 100 : 0), v: be(a / 255 * 100), a: o };
}, dx = M.memo(function(e) {
  var t = e.hue, n = e.onChange, r = e.onChangeEnd, o = go(["react-colorful__hue", e.className]);
  return M.createElement("div", { className: o }, M.createElement(Ts, { onMove: function(a) {
    n({ h: 360 * a.left });
  }, onKey: function(a) {
    n({ h: Xt(t + 360 * a.left, 0, 360) });
  }, onEnd: r, "aria-label": "Hue", "aria-valuenow": be(t), "aria-valuemax": "360", "aria-valuemin": "0" }, M.createElement(Ns, { className: "react-colorful__hue-pointer", left: t / 360, color: Ta({ h: t, s: 100, v: 100, a: 1 }) })));
}), fx = M.memo(function(e) {
  var t = e.hsva, n = e.onChange, r = e.onChangeEnd, o = { backgroundColor: Ta({ h: t.h, s: 100, v: 100, a: 1 }) };
  return M.createElement("div", { className: "react-colorful__saturation", style: o }, M.createElement(Ts, { onMove: function(a) {
    n({ s: 100 * a.left, v: 100 - 100 * a.top });
  }, onKey: function(a) {
    n({ s: Xt(t.s + 100 * a.left, 0, 100), v: Xt(t.v - 100 * a.top, 0, 100) });
  }, onEnd: r, "aria-label": "Color", "aria-valuetext": "Saturation " + be(t.s) + "%, Brightness " + be(t.v) + "%" }, M.createElement(Ns, { className: "react-colorful__saturation-pointer", top: 1 - t.v / 100, left: t.s / 100, color: Ta(t) })));
}), mp = function(e, t) {
  if (e === t) return !0;
  for (var n in e) if (e[n] !== t[n]) return !1;
  return !0;
}, px = function(e, t) {
  return e.toLowerCase() === t.toLowerCase() || mp(_a(e), _a(t));
};
function hx(e, t, n, r) {
  var o = pn(n), a = pn(r), s = De(function() {
    return e.toHsva(t);
  }), i = s[0], c = s[1], u = ke({ color: t, hsva: i }), d = ke(!1);
  at(function() {
    if (!e.equal(t, u.current.color)) {
      var m = e.toHsva(t);
      u.current = { hsva: m, color: t }, c(m), d.current = !1;
    }
  }, [t, e]), at(function() {
    var m;
    mp(i, u.current.hsva) || e.equal(m = e.fromHsva(i), u.current.color) || (u.current = { hsva: i, color: m }, o(m), d.current = !0);
  }, [i, e, o]);
  var p = we(function(m) {
    c(function(g) {
      return Object.assign({}, g, m);
    });
  }, []), h = we(function() {
    d.current && (d.current = !1, a(u.current.color));
  }, [a]);
  return [i, p, h];
}
var mx = typeof window < "u" ? Tr : at, vx = function() {
  return typeof __webpack_nonce__ < "u" ? __webpack_nonce__ : void 0;
}, Oi = /* @__PURE__ */ new Map(), gx = function(e) {
  mx(function() {
    var t = e.current ? e.current.ownerDocument : document;
    if (t !== void 0 && !Oi.has(t)) {
      var n = t.createElement("style");
      n.innerHTML = `.react-colorful{position:relative;display:flex;flex-direction:column;width:200px;height:200px;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;cursor:default}.react-colorful__saturation{position:relative;flex-grow:1;border-color:transparent;border-bottom:12px solid #000;border-radius:8px 8px 0 0;background-image:linear-gradient(0deg,#000,transparent),linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.react-colorful__alpha-gradient,.react-colorful__pointer-fill{content:"";position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;border-radius:inherit}.react-colorful__alpha-gradient,.react-colorful__saturation{box-shadow:inset 0 0 0 1px rgba(0,0,0,.05)}.react-colorful__alpha,.react-colorful__hue{position:relative;height:24px}.react-colorful__hue{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.react-colorful__last-control{border-radius:0 0 8px 8px}.react-colorful__interactive{position:absolute;left:0;top:0;right:0;bottom:0;border-radius:inherit;outline:none;touch-action:none}.react-colorful__pointer{position:absolute;z-index:1;box-sizing:border-box;width:28px;height:28px;transform:translate(-50%,-50%);background-color:#fff;border:2px solid #fff;border-radius:50%;box-shadow:0 2px 4px rgba(0,0,0,.2)}.react-colorful__interactive:focus .react-colorful__pointer{transform:translate(-50%,-50%) scale(1.1)}.react-colorful__alpha,.react-colorful__alpha-pointer{background-color:#fff;background-image:url('data:image/svg+xml;charset=utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill-opacity=".05"><path d="M8 0h8v8H8zM0 8h8v8H0z"/></svg>')}.react-colorful__saturation-pointer{z-index:3}.react-colorful__hue-pointer{z-index:2}`, Oi.set(t, n);
      var r = vx();
      r && n.setAttribute("nonce", r), t.head.appendChild(n);
    }
  }, []);
}, yx = function(e) {
  var t = e.className, n = e.hsva, r = e.onChange, o = e.onChangeEnd, a = { backgroundImage: "linear-gradient(90deg, " + Lo(Object.assign({}, n, { a: 0 })) + ", " + Lo(Object.assign({}, n, { a: 1 })) + ")" }, s = go(["react-colorful__alpha", t]), i = be(100 * n.a);
  return M.createElement("div", { className: s }, M.createElement("div", { className: "react-colorful__alpha-gradient", style: a }), M.createElement(Ts, { onMove: function(c) {
    r({ a: c.left });
  }, onKey: function(c) {
    r({ a: Xt(n.a + c.left) });
  }, onEnd: o, "aria-label": "Alpha", "aria-valuetext": i + "%", "aria-valuenow": i, "aria-valuemin": "0", "aria-valuemax": "100" }, M.createElement(Ns, { className: "react-colorful__alpha-pointer", left: n.a, color: Lo(n) })));
}, bx = function(e) {
  var t = e.className, n = e.colorModel, r = e.color, o = r === void 0 ? n.defaultColor : r, a = e.onChange, s = e.onChangeEnd, i = pp(e, ["className", "colorModel", "color", "onChange", "onChangeEnd"]), c = ke(null);
  gx(c);
  var u = hx(n, o, a, s), d = u[0], p = u[1], h = u[2], m = go(["react-colorful", t]);
  return M.createElement("div", vo({}, i, { ref: c, className: m }), M.createElement(fx, { hsva: d, onChange: p, onChangeEnd: h }), M.createElement(dx, { hue: d.h, onChange: p, onChangeEnd: h }), M.createElement(yx, { hsva: d, onChange: p, onChangeEnd: h, className: "react-colorful__last-control" }));
}, wx = { defaultColor: "0001", toHsva: sx, fromHsva: ix, equal: px }, Cx = function(e) {
  return M.createElement(bx, vo({}, e, { colorModel: wx }));
};
function Ds({ children: e, onClose: t, open: n, defaultOpen: r, onOpenChange: o }) {
  return /* @__PURE__ */ f(
    vw,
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
function Os({ children: e }) {
  return /* @__PURE__ */ f(gw, { asChild: !0, className: "popover-trigger", children: e });
}
function As({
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
  const d = Pt(), p = M.isValidElement(e) ? e.props.className : void 0;
  return /* @__PURE__ */ f(yw, { container: d, children: /* @__PURE__ */ f(
    bw,
    {
      className: t ?? Y("popover-content", p),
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
const ek = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Content: As,
  Popover: Ds,
  Trigger: Os
}, Symbol.toStringTag, { value: "Module" }));
function vp({
  className: e = "",
  label: t,
  size: n = "M",
  value: r,
  disabled: o,
  accentColor: a
}) {
  return /* @__PURE__ */ A(
    "label",
    {
      className: Y("ui-radio", `ui-radio-size--${n}`, e, {
        "ui-radio-disabled": o
      }),
      style: a ? {
        "--ui-radio-accent-color": a
      } : void 0,
      children: [
        /* @__PURE__ */ f(pd, { className: "ui-radio-root", value: r, disabled: o, children: /* @__PURE__ */ f(md, { className: "ui-radio-indicator" }) }),
        t ? /* @__PURE__ */ f("span", { className: "ui-radio-label", children: t }) : null
      ]
    }
  );
}
function tk({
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
  return /* @__PURE__ */ f(
    hs,
    {
      className: "ui-radio-group",
      name: s,
      value: o ? r : "",
      onValueChange: (d) => c?.(d === r, d),
      children: /* @__PURE__ */ f(
        vp,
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
function Sx({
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
  return /* @__PURE__ */ f(
    hs,
    {
      className: Y("ui-radio-group", e),
      name: t,
      "aria-label": s,
      value: r,
      defaultValue: o,
      disabled: i,
      onValueChange: c,
      children: a.map((u) => /* @__PURE__ */ f(
        vp,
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
function xx(e) {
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
  return /* @__PURE__ */ A(
    Y0,
    {
      className: Y("ui-tabs", `ui-tabs-size--${o}`, i),
      orientation: a,
      value: v,
      onValueChange: y,
      children: [
        /* @__PURE__ */ f(G0, { className: "ui-tabs-list", "aria-label": s, children: t.map((w) => /* @__PURE__ */ A(
          U0,
          {
            className: "ui-tabs-trigger",
            value: w.value,
            disabled: w.disabled,
            children: [
              w.icon && /* @__PURE__ */ f(he, { name: w.icon, size: "XS", color: "currentColor" }),
              w.key
            ]
          },
          w.value
        )) }),
        t.map(
          (w) => w.content === void 0 ? null : /* @__PURE__ */ f(
            z0,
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
function Ex({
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
  errorMessage: p,
  disabled: h,
  ref: m,
  onChange: g,
  onBlur: v
}) {
  const y = M.useId(), w = e ?? y, b = `${w}-error`, [C, S] = M.useState(!1), x = p || (C ? "Required field is empty" : void 0);
  return /* @__PURE__ */ A("div", { className: Y("textfield-container", i, { disabled: h }), children: [
    n && /* @__PURE__ */ A("label", { className: "textfield-label", htmlFor: w, children: [
      n,
      d && /* @__PURE__ */ f("span", { className: "required-astrik", "aria-hidden": !0, children: "*" })
    ] }),
    /* @__PURE__ */ f(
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
        onBlur: (E) => {
          const P = E.target.value;
          S(!!d && !P), v?.(P);
        },
        onChange: (E) => {
          const P = E.target.value;
          P && S(!1), g?.(P);
        }
      }
    ),
    x && /* @__PURE__ */ f("span", { className: "error", id: b, role: "alert", children: x })
  ] });
}
const gp = {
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
function Ai(e) {
  return e?.trim().toLowerCase() || "";
}
function mn(e) {
  return e?.trim().toLowerCase().replace(/^var\(--/, "").replace(/^--/, "").replace(/\)$/, "");
}
function Px(e, t) {
  const n = mn(e), r = t.find((o) => o.key === n);
  return r ? `var(${r.cssVar})` : e || rr;
}
function Mx(e, t) {
  const n = mn(e), r = t.find((o) => o.key === n);
  return r ? r.label : e || "Custom Hex Color";
}
function kx({
  value: e,
  displayValue: t,
  setValue: n
}) {
  const [r, o] = De(!1);
  return r ? /* @__PURE__ */ f(
    Ex,
    {
      className: "color-textfield",
      value: e,
      onChange: n,
      onBlur: () => o(!1)
    }
  ) : /* @__PURE__ */ f("div", { className: "custom-color-input", onClick: () => o(!0), children: t || e || "Custom Hex Color" });
}
function nk({ value: e, onColorSelect: t }) {
  const [n, r] = De(e || rr), [o, a] = De(!1), s = ke(!0), [i, c] = De(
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
    return Object.values(gp).map((w) => ({
      ...w,
      resolvedValue: y.getPropertyValue(w.cssVar).trim() || rr
    }));
  })(), d = Ai(n), p = mn(n), h = u.find(
    (v) => v.key === p || Ai(v.resolvedValue) === d
  ), m = Px(n, u), g = Mx(n, u);
  return /* @__PURE__ */ f("div", { className: "color-picker", children: /* @__PURE__ */ A(
    Ds,
    {
      open: o,
      onOpenChange: a,
      onClose: () => {
        s.current && t(n);
      },
      children: [
        /* @__PURE__ */ f(Os, { children: /* @__PURE__ */ f("div", { className: Y("color-picker-trigger"), children: /* @__PURE__ */ A("div", { className: "color-swatch", children: [
          /* @__PURE__ */ f(
            "div",
            {
              className: "color-tile",
              style: { backgroundColor: m }
            }
          ),
          /* @__PURE__ */ f("span", { children: g })
        ] }) }) }),
        /* @__PURE__ */ f(As, { align: "start", alignOffset: 4, children: /* @__PURE__ */ A("div", { className: "color-picker-content", children: [
          /* @__PURE__ */ A("div", { className: "selected-color", children: [
            /* @__PURE__ */ f(
              "div",
              {
                className: "color-preview",
                style: { backgroundColor: m }
              }
            ),
            /* @__PURE__ */ f(
              kx,
              {
                value: n,
                displayValue: g,
                setValue: r
              }
            )
          ] }),
          /* @__PURE__ */ f(
            xx,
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
          i === "theme" ? /* @__PURE__ */ f(
            Sx,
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
                label: /* @__PURE__ */ A("span", { className: "theme-color-option-label", children: [
                  /* @__PURE__ */ f("span", { className: "theme-color-option-name", children: v.label }),
                  /* @__PURE__ */ f("span", { className: "theme-color-option-swatch-wrap", children: /* @__PURE__ */ f(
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
          ) : /* @__PURE__ */ f(
            Cx,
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
const rk = M.forwardRef(
  ({ children: e, className: t = "", ...n }, r) => /* @__PURE__ */ f(
    "div",
    {
      className: Y("ui-container", {
        [t]: t
      }),
      ref: r,
      ...n,
      children: e
    }
  )
);
function Rx(e, t, n = "long") {
  return new Intl.DateTimeFormat("en-US", {
    // Enforces engine to render the time. Without the option JavaScriptCore omits it.
    hour: "numeric",
    timeZone: e,
    timeZoneName: n
  }).format(t).split(/\s/g).slice(2).join(" ");
}
const _x = {}, fn = {};
function nt(e, t) {
  try {
    const r = (_x[e] ||= new Intl.DateTimeFormat("en-US", {
      timeZone: e,
      timeZoneName: "longOffset"
    }).format)(t).split("GMT")[1];
    return r in fn ? fn[r] : Ii(r, r.split(":"));
  } catch {
    if (e in fn) return fn[e];
    const n = e?.match(Tx);
    return n ? Ii(e, n.slice(1)) : NaN;
  }
}
const Tx = /([+-]\d\d):?(\d\d)?/;
function Ii(e, t) {
  const n = +(t[0] || 0), r = +(t[1] || 0), o = +(t[2] || 0) / 60;
  return fn[e] = n * 60 + r > 0 ? n * 60 + r + o : n * 60 - r - o;
}
class Xe extends Date {
  //#region static
  constructor(...t) {
    super(), t.length > 1 && typeof t[t.length - 1] == "string" && (this.timeZone = t.pop()), this.internal = /* @__PURE__ */ new Date(), isNaN(nt(this.timeZone, this)) ? this.setTime(NaN) : t.length ? typeof t[0] == "number" && (t.length === 1 || t.length === 2 && typeof t[1] != "number") ? this.setTime(t[0]) : typeof t[0] == "string" ? this.setTime(+new Date(t[0])) : t[0] instanceof Date ? this.setTime(+t[0]) : (this.setTime(+new Date(...t)), yp(this, t)) : this.setTime(Date.now());
  }
  static tz(t, ...n) {
    return n.length ? new Xe(...n, t) : new Xe(Date.now(), t);
  }
  //#endregion
  //#region time zone
  withTimeZone(t) {
    return new Xe(+this, t);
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
    return new Xe(+new Date(t), this.timeZone);
  }
  //#endregion
}
const Fi = /^(get|set)(?!UTC)/;
Object.getOwnPropertyNames(Date.prototype).forEach((e) => {
  if (!Fi.test(e)) return;
  const t = e.replace(Fi, "$1UTC");
  Xe.prototype[t] && (e.startsWith("get") ? Xe.prototype[e] = function() {
    return this.internal[t]();
  } : (Xe.prototype[e] = function() {
    return Date.prototype[t].apply(this.internal, arguments), Nx(this), +this;
  }, Xe.prototype[t] = function() {
    return Date.prototype[t].apply(this, arguments), _r(this), +this;
  }));
});
function _r(e) {
  e.internal.setTime(+e), e.internal.setUTCSeconds(e.internal.getUTCSeconds() - // Round after converting minutes to seconds to avoid fractional offset
  // precision errors from historical offsets.
  Math.round(-nt(e.timeZone, e) * 60));
}
function Nx(e) {
  Date.prototype.setFullYear.call(e, e.internal.getUTCFullYear(), e.internal.getUTCMonth(), e.internal.getUTCDate()), Date.prototype.setHours.call(e, e.internal.getUTCHours(), e.internal.getUTCMinutes(), e.internal.getUTCSeconds(), e.internal.getUTCMilliseconds()), yp(e);
}
function yp(e, t) {
  const n = Array.isArray(t) ? Dx(t) : +e.internal, r = nt(e.timeZone, e), o = r > 0 ? Math.floor(r) : Math.ceil(r), a = /* @__PURE__ */ new Date(+e);
  a.setUTCHours(a.getUTCHours() - 1);
  const s = -(/* @__PURE__ */ new Date(+e)).getTimezoneOffset(), i = -(/* @__PURE__ */ new Date(+a)).getTimezoneOffset(), c = s - i;
  let u = s;
  if (c && s !== o) {
    const N = Date.prototype.getHours.apply(e), O = Array.isArray(t) ? t[3] || 0 : e.internal.getUTCHours();
    if (N !== O) {
      const R = /* @__PURE__ */ new Date(+e), F = s - o;
      F && R.setUTCMinutes(R.getUTCMinutes() + F);
      const L = nt(e.timeZone, R);
      (L > 0 ? Math.floor(L) : Math.ceil(L)) === o && (u = i);
    }
  }
  const d = u - o;
  d && Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + d);
  const p = /* @__PURE__ */ new Date(+e);
  p.setUTCSeconds(0);
  const h = s > 0 ? p.getSeconds() : (p.getSeconds() - 60) % 60, m = Math.round(-(nt(e.timeZone, e) * 60)) % 60;
  (m || h) && Date.prototype.setUTCSeconds.call(e, Date.prototype.getUTCSeconds.call(e) + m + h);
  const g = nt(e.timeZone, e), v = g > 0 ? Math.floor(g) : Math.ceil(g), w = -(/* @__PURE__ */ new Date(+e)).getTimezoneOffset() - v, b = v !== o, C = w - d, S = v - o, x = n - v * 60 * 1e3, E = S > 0 && Li(e) - n === S * 60 * 1e3 && Li(e, x) !== n;
  if (b && C && !E) {
    Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + C);
    const N = nt(e.timeZone, e), O = N > 0 ? Math.floor(N) : Math.ceil(N), R = v - O;
    R && C < 0 && Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + R);
  }
  _r(e);
  const T = (t ? n : n + m * 1e3) - +e.internal;
  T && Math.abs(T) < 1800 * 1e3 && (Date.prototype.setTime.call(e, +e + T), _r(e));
}
function Dx(e) {
  return Date.UTC(e[0], e.length > 1 ? e[1] : 0, e.length > 2 ? e[2] : 1, ...e.slice(3));
}
function Li(e, t) {
  const n = new Date(t ?? +e);
  return n.setUTCSeconds(n.getUTCSeconds() - Math.round(-nt(e.timeZone, n) * 60)), +n;
}
class Se extends Xe {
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
    return `${t} GMT${n}${r}${o} (${Rx(this.timeZone, this)})`;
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
const bp = 6048e5, Ox = 864e5, $i = /* @__PURE__ */ Symbol.for("constructDateFrom");
function me(e, t) {
  return typeof e == "function" ? e(t) : e && typeof e == "object" && $i in e ? e[$i](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
function ne(e, t) {
  return me(t || e, e);
}
function wp(e, t, n) {
  const r = ne(e, n?.in);
  return isNaN(t) ? me(e, NaN) : (t && r.setDate(r.getDate() + t), r);
}
function Cp(e, t, n) {
  const r = ne(e, n?.in);
  if (isNaN(t)) return me(e, NaN);
  if (!t)
    return r;
  const o = r.getDate(), a = me(e, r.getTime());
  a.setMonth(r.getMonth() + t + 1, 0);
  const s = a.getDate();
  return o >= s ? a : (r.setFullYear(
    a.getFullYear(),
    a.getMonth(),
    o
  ), r);
}
let Ax = {};
function Wn() {
  return Ax;
}
function Zt(e, t) {
  const n = Wn(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, o = ne(e, t?.in), a = o.getDay(), s = (a < r ? 7 : 0) + a - r;
  return o.setDate(o.getDate() - s), o.setHours(0, 0, 0, 0), o;
}
function Sn(e, t) {
  return Zt(e, { ...t, weekStartsOn: 1 });
}
function Sp(e, t) {
  const n = ne(e, t?.in), r = n.getFullYear(), o = me(n, 0);
  o.setFullYear(r + 1, 0, 4), o.setHours(0, 0, 0, 0);
  const a = Sn(o), s = me(n, 0);
  s.setFullYear(r, 0, 4), s.setHours(0, 0, 0, 0);
  const i = Sn(s);
  return n.getTime() >= a.getTime() ? r + 1 : n.getTime() >= i.getTime() ? r : r - 1;
}
function Wi(e) {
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
  const n = me.bind(
    null,
    t.find((r) => typeof r == "object")
  );
  return t.map(n);
}
function xn(e, t) {
  const n = ne(e, t?.in);
  return n.setHours(0, 0, 0, 0), n;
}
function Is(e, t, n) {
  const [r, o] = on(
    n?.in,
    e,
    t
  ), a = xn(r), s = xn(o), i = +a - Wi(a), c = +s - Wi(s);
  return Math.round((i - c) / Ox);
}
function Ix(e, t) {
  const n = Sp(e, t), r = me(e, 0);
  return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), Sn(r);
}
function Fx(e, t, n) {
  return wp(e, t * 7, n);
}
function Lx(e, t, n) {
  return Cp(e, t * 12, n);
}
function $x(e, t) {
  let n, r = t?.in;
  return e.forEach((o) => {
    !r && typeof o == "object" && (r = me.bind(null, o));
    const a = ne(o, r);
    (!n || n < a || isNaN(+a)) && (n = a);
  }), me(r, n || NaN);
}
function Wx(e, t) {
  let n, r = t?.in;
  return e.forEach((o) => {
    !r && typeof o == "object" && (r = me.bind(null, o));
    const a = ne(o, r);
    (!n || n > a || isNaN(+a)) && (n = a);
  }), me(r, n || NaN);
}
function Vx(e, t, n) {
  const [r, o] = on(
    n?.in,
    e,
    t
  );
  return +xn(r) == +xn(o);
}
function xp(e) {
  return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]";
}
function Bx(e) {
  return !(!xp(e) && typeof e != "number" || isNaN(+ne(e)));
}
function Ep(e, t, n) {
  const [r, o] = on(
    n?.in,
    e,
    t
  ), a = r.getFullYear() - o.getFullYear(), s = r.getMonth() - o.getMonth();
  return a * 12 + s;
}
function Hx(e, t) {
  const n = ne(e, t?.in), r = n.getMonth();
  return n.setFullYear(n.getFullYear(), r + 1, 0), n.setHours(23, 59, 59, 999), n;
}
function Pp(e, t) {
  const [n, r] = on(e, t.start, t.end);
  return { start: n, end: r };
}
function Yx(e, t) {
  const { start: n, end: r } = Pp(t?.in, e);
  let o = +n > +r;
  const a = o ? +n : +r, s = o ? r : n;
  s.setHours(0, 0, 0, 0), s.setDate(1);
  let i = 1;
  const c = [];
  for (; +s <= a; )
    c.push(me(n, s)), s.setMonth(s.getMonth() + i);
  return o ? c.reverse() : c;
}
function Gx(e, t) {
  const n = ne(e, t?.in);
  return n.setDate(1), n.setHours(0, 0, 0, 0), n;
}
function Ux(e, t) {
  const n = ne(e, t?.in), r = n.getFullYear();
  return n.setFullYear(r + 1, 0, 0), n.setHours(23, 59, 59, 999), n;
}
function Mp(e, t) {
  const n = ne(e, t?.in);
  return n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
function zx(e, t) {
  const { start: n, end: r } = Pp(t?.in, e);
  let o = +n > +r;
  const a = o ? +n : +r, s = o ? r : n;
  s.setHours(0, 0, 0, 0), s.setMonth(0, 1);
  let i = 1;
  const c = [];
  for (; +s <= a; )
    c.push(me(n, s)), s.setFullYear(s.getFullYear() + i);
  return o ? c.reverse() : c;
}
function kp(e, t) {
  const n = Wn(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, o = ne(e, t?.in), a = o.getDay(), s = (a < r ? -7 : 0) + 6 - (a - r);
  return o.setDate(o.getDate() + s), o.setHours(23, 59, 59, 999), o;
}
function Kx(e, t) {
  return kp(e, { ...t, weekStartsOn: 1 });
}
const jx = {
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
}, qx = (e, t, n) => {
  let r;
  const o = jx[e];
  return typeof o == "string" ? r = o : t === 1 ? r = o.one : r = o.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
function $o(e) {
  return (t = {}) => {
    const n = t.width ? String(t.width) : e.defaultWidth;
    return e.formats[n] || e.formats[e.defaultWidth];
  };
}
const Xx = {
  full: "EEEE, MMMM do, y",
  long: "MMMM do, y",
  medium: "MMM d, y",
  short: "MM/dd/yyyy"
}, Zx = {
  full: "h:mm:ss a zzzz",
  long: "h:mm:ss a z",
  medium: "h:mm:ss a",
  short: "h:mm a"
}, Qx = {
  full: "{{date}} 'at' {{time}}",
  long: "{{date}} 'at' {{time}}",
  medium: "{{date}}, {{time}}",
  short: "{{date}}, {{time}}"
}, Jx = {
  date: $o({
    formats: Xx,
    defaultWidth: "full"
  }),
  time: $o({
    formats: Zx,
    defaultWidth: "full"
  }),
  dateTime: $o({
    formats: Qx,
    defaultWidth: "full"
  })
}, eE = {
  lastWeek: "'last' eeee 'at' p",
  yesterday: "'yesterday at' p",
  today: "'today at' p",
  tomorrow: "'tomorrow at' p",
  nextWeek: "eeee 'at' p",
  other: "P"
}, tE = (e, t, n, r) => eE[e];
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
const nE = {
  narrow: ["B", "A"],
  abbreviated: ["BC", "AD"],
  wide: ["Before Christ", "Anno Domini"]
}, rE = {
  narrow: ["1", "2", "3", "4"],
  abbreviated: ["Q1", "Q2", "Q3", "Q4"],
  wide: ["1st quarter", "2nd quarter", "3rd quarter", "4th quarter"]
}, oE = {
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
}, aE = {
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
}, sE = {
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
}, iE = {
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
}, cE = (e, t) => {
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
}, lE = {
  ordinalNumber: cE,
  era: cn({
    values: nE,
    defaultWidth: "wide"
  }),
  quarter: cn({
    values: rE,
    defaultWidth: "wide",
    argumentCallback: (e) => e - 1
  }),
  month: cn({
    values: oE,
    defaultWidth: "wide"
  }),
  day: cn({
    values: aE,
    defaultWidth: "wide"
  }),
  dayPeriod: cn({
    values: sE,
    defaultWidth: "wide",
    formattingValues: iE,
    defaultFormattingWidth: "wide"
  })
};
function ln(e) {
  return (t, n = {}) => {
    const r = n.width, o = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], a = t.match(o);
    if (!a)
      return null;
    const s = a[0], i = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], c = Array.isArray(i) ? dE(i, (p) => p.test(s)) : (
      // [TODO] -- I challenge you to fix the type
      uE(i, (p) => p.test(s))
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
function uE(e, t) {
  for (const n in e)
    if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n]))
      return n;
}
function dE(e, t) {
  for (let n = 0; n < e.length; n++)
    if (t(e[n]))
      return n;
}
function fE(e) {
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
const pE = /^(\d+)(th|st|nd|rd)?/i, hE = /\d+/i, mE = {
  narrow: /^(b|a)/i,
  abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
  wide: /^(before christ|before common era|anno domini|common era)/i
}, vE = {
  any: [/^b/i, /^(a|c)/i]
}, gE = {
  narrow: /^[1234]/i,
  abbreviated: /^q[1234]/i,
  wide: /^[1234](th|st|nd|rd)? quarter/i
}, yE = {
  any: [/1/i, /2/i, /3/i, /4/i]
}, bE = {
  narrow: /^[jfmasond]/i,
  abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
  wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
}, wE = {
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
}, CE = {
  narrow: /^[smtwf]/i,
  short: /^(su|mo|tu|we|th|fr|sa)/i,
  abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
  wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
}, SE = {
  narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
  any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i]
}, xE = {
  narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
  any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
}, EE = {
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
}, PE = {
  ordinalNumber: fE({
    matchPattern: pE,
    parsePattern: hE,
    valueCallback: (e) => parseInt(e, 10)
  }),
  era: ln({
    matchPatterns: mE,
    defaultMatchWidth: "wide",
    parsePatterns: vE,
    defaultParseWidth: "any"
  }),
  quarter: ln({
    matchPatterns: gE,
    defaultMatchWidth: "wide",
    parsePatterns: yE,
    defaultParseWidth: "any",
    valueCallback: (e) => e + 1
  }),
  month: ln({
    matchPatterns: bE,
    defaultMatchWidth: "wide",
    parsePatterns: wE,
    defaultParseWidth: "any"
  }),
  day: ln({
    matchPatterns: CE,
    defaultMatchWidth: "wide",
    parsePatterns: SE,
    defaultParseWidth: "any"
  }),
  dayPeriod: ln({
    matchPatterns: xE,
    defaultMatchWidth: "any",
    parsePatterns: EE,
    defaultParseWidth: "any"
  })
}, Bt = {
  code: "en-US",
  formatDistance: qx,
  formatLong: Jx,
  formatRelative: tE,
  localize: lE,
  match: PE,
  options: {
    weekStartsOn: 0,
    firstWeekContainsDate: 1
  }
};
function ME(e, t) {
  const n = ne(e, t?.in);
  return Is(n, Mp(n)) + 1;
}
function Fs(e, t) {
  const n = ne(e, t?.in), r = +Sn(n) - +Ix(n);
  return Math.round(r / bp) + 1;
}
function Rp(e, t) {
  const n = ne(e, t?.in), r = n.getFullYear(), o = Wn(), a = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? o.firstWeekContainsDate ?? o.locale?.options?.firstWeekContainsDate ?? 1, s = me(t?.in || e, 0);
  s.setFullYear(r + 1, 0, a), s.setHours(0, 0, 0, 0);
  const i = Zt(s, t), c = me(t?.in || e, 0);
  c.setFullYear(r, 0, a), c.setHours(0, 0, 0, 0);
  const u = Zt(c, t);
  return +n >= +i ? r + 1 : +n >= +u ? r : r - 1;
}
function kE(e, t) {
  const n = Wn(), r = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? n.firstWeekContainsDate ?? n.locale?.options?.firstWeekContainsDate ?? 1, o = Rp(e, t), a = me(t?.in || e, 0);
  return a.setFullYear(o, 0, r), a.setHours(0, 0, 0, 0), Zt(a, t);
}
function Ls(e, t) {
  const n = ne(e, t?.in), r = +Zt(n, t) - +kE(n, t);
  return Math.round(r / bp) + 1;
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
}, Vi = {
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
    const o = Rp(e, r), a = o > 0 ? o : 1 - o;
    if (t === "YY") {
      const s = a % 100;
      return ee(s, 2);
    }
    return t === "Yo" ? n.ordinalNumber(a, { unit: "year" }) : ee(a, t.length);
  },
  // ISO week-numbering year
  R: function(e, t) {
    const n = Sp(e);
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
    const o = Ls(e, r);
    return t === "wo" ? n.ordinalNumber(o, { unit: "week" }) : ee(o, t.length);
  },
  // ISO week of year
  I: function(e, t, n) {
    const r = Fs(e);
    return t === "Io" ? n.ordinalNumber(r, { unit: "week" }) : ee(r, t.length);
  },
  // Day of the month
  d: function(e, t, n) {
    return t === "do" ? n.ordinalNumber(e.getDate(), { unit: "date" }) : dt.d(e, t);
  },
  // Day of year
  D: function(e, t, n) {
    const r = ME(e);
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
        return Hi(r);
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
        return Hi(r);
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
        return "GMT" + Bi(r, ":");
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
        return "GMT" + Bi(r, ":");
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
function Bi(e, t = "") {
  const n = e > 0 ? "-" : "+", r = Math.abs(e), o = Math.trunc(r / 60), a = r % 60;
  return a === 0 ? n + String(o) : n + String(o) + t + ee(a, 2);
}
function Hi(e, t) {
  return e % 60 === 0 ? (e > 0 ? "-" : "+") + ee(Math.abs(e) / 60, 2) : kt(e, t);
}
function kt(e, t = "") {
  const n = e > 0 ? "-" : "+", r = Math.abs(e), o = ee(Math.trunc(r / 60), 2), a = ee(r % 60, 2);
  return n + o + t + a;
}
const Yi = (e, t) => {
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
}, _p = (e, t) => {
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
}, RE = (e, t) => {
  const n = e.match(/(P+)(p+)?/) || [], r = n[1], o = n[2];
  if (!o)
    return Yi(e, t);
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
  return a.replace("{{date}}", Yi(r, t)).replace("{{time}}", _p(o, t));
}, _E = {
  p: _p,
  P: RE
}, TE = /^D+$/, NE = /^Y+$/, DE = ["D", "DD", "YY", "YYYY"];
function OE(e) {
  return TE.test(e);
}
function AE(e) {
  return NE.test(e);
}
function IE(e, t, n) {
  const r = FE(e, t, n);
  if (console.warn(r), DE.includes(e)) throw new RangeError(r);
}
function FE(e, t, n) {
  const r = e[0] === "Y" ? "years" : "days of the month";
  return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
const LE = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, $E = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, WE = /^'([^]*?)'?$/, VE = /''/g, BE = /[a-zA-Z]/;
function pt(e, t, n) {
  const r = Wn(), o = n?.locale ?? r.locale ?? Bt, a = n?.firstWeekContainsDate ?? n?.locale?.options?.firstWeekContainsDate ?? r.firstWeekContainsDate ?? r.locale?.options?.firstWeekContainsDate ?? 1, s = n?.weekStartsOn ?? n?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0, i = ne(e, n?.in);
  if (!Bx(i))
    throw new RangeError("Invalid time value");
  let c = t.match($E).map((d) => {
    const p = d[0];
    if (p === "p" || p === "P") {
      const h = _E[p];
      return h(d, o.formatLong);
    }
    return d;
  }).join("").match(LE).map((d) => {
    if (d === "''")
      return { isToken: !1, value: "'" };
    const p = d[0];
    if (p === "'")
      return { isToken: !1, value: HE(d) };
    if (Vi[p])
      return { isToken: !0, value: d };
    if (p.match(BE))
      throw new RangeError(
        "Format string contains an unescaped latin alphabet character `" + p + "`"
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
    const p = d.value;
    (!n?.useAdditionalWeekYearTokens && AE(p) || !n?.useAdditionalDayOfYearTokens && OE(p)) && IE(p, t, String(e));
    const h = Vi[p[0]];
    return h(i, p, o.localize, u);
  }).join("");
}
function HE(e) {
  const t = e.match(WE);
  return t ? t[1].replace(VE, "'") : e;
}
function YE(e, t) {
  const n = ne(e, t?.in), r = n.getFullYear(), o = n.getMonth(), a = me(n, 0);
  return a.setFullYear(r, o + 1, 0), a.setHours(0, 0, 0, 0), a.getDate();
}
function GE(e, t) {
  return ne(e, t?.in).getMonth();
}
function UE(e, t) {
  return ne(e, t?.in).getFullYear();
}
function zE(e, t) {
  return +ne(e) > +ne(t);
}
function KE(e, t) {
  return +ne(e) < +ne(t);
}
function jE(e, t, n) {
  const [r, o] = on(
    n?.in,
    e,
    t
  );
  return r.getFullYear() === o.getFullYear() && r.getMonth() === o.getMonth();
}
function qE(e, t, n) {
  const [r, o] = on(
    n?.in,
    e,
    t
  );
  return r.getFullYear() === o.getFullYear();
}
function XE(e, t, n) {
  const r = ne(e, n?.in), o = r.getFullYear(), a = r.getDate(), s = me(e, 0);
  s.setFullYear(o, t, 15), s.setHours(0, 0, 0, 0);
  const i = YE(s);
  return r.setMonth(t, Math.min(a, i)), r;
}
function ZE(e, t, n) {
  const r = ne(e, n?.in);
  return isNaN(+r) ? me(e, NaN) : (r.setFullYear(t), r);
}
const Gi = 5, QE = 4;
function JE(e, t) {
  const n = t.startOfMonth(e), r = n.getDay() > 0 ? n.getDay() : 7, o = t.addDays(e, -r + 1), a = t.addDays(o, Gi * 7 - 1);
  return t.getMonth(e) === t.getMonth(a) ? Gi : QE;
}
function Tp(e, t) {
  const n = t.startOfMonth(e), r = n.getDay();
  return r === 1 ? n : r === 0 ? t.addDays(n, -6) : t.addDays(n, -1 * (r - 1));
}
function eP(e, t) {
  const n = Tp(e, t), r = JE(e, t);
  return t.addDays(n, r * 7 - 1);
}
const Np = {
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
class Ae {
  /**
   * Creates an instance of `DateLib`.
   *
   * @param options Configuration options for the date library.
   * @param overrides Custom overrides for the date library functions.
   */
  constructor(t, n) {
    this.Date = Date, this.today = () => this.overrides?.today ? this.overrides.today() : this.options.timeZone ? Se.tz(this.options.timeZone) : new this.Date(), this.newDate = (r, o, a) => this.overrides?.newDate ? this.overrides.newDate(r, o, a) : this.options.timeZone ? new Se(r, o, a, this.options.timeZone) : new Date(r, o, a), this.addDays = (r, o) => this.overrides?.addDays ? this.overrides.addDays(r, o) : wp(r, o), this.addMonths = (r, o) => this.overrides?.addMonths ? this.overrides.addMonths(r, o) : Cp(r, o), this.addWeeks = (r, o) => this.overrides?.addWeeks ? this.overrides.addWeeks(r, o) : Fx(r, o), this.addYears = (r, o) => this.overrides?.addYears ? this.overrides.addYears(r, o) : Lx(r, o), this.differenceInCalendarDays = (r, o) => this.overrides?.differenceInCalendarDays ? this.overrides.differenceInCalendarDays(r, o) : Is(r, o), this.differenceInCalendarMonths = (r, o) => this.overrides?.differenceInCalendarMonths ? this.overrides.differenceInCalendarMonths(r, o) : Ep(r, o), this.eachMonthOfInterval = (r) => this.overrides?.eachMonthOfInterval ? this.overrides.eachMonthOfInterval(r) : Yx(r), this.eachYearOfInterval = (r) => {
      const o = this.overrides?.eachYearOfInterval ? this.overrides.eachYearOfInterval(r) : zx(r), a = new Set(o.map((i) => this.getYear(i)));
      if (a.size === o.length)
        return o;
      const s = [];
      return a.forEach((i) => {
        s.push(new Date(i, 0, 1));
      }), s;
    }, this.endOfBroadcastWeek = (r) => this.overrides?.endOfBroadcastWeek ? this.overrides.endOfBroadcastWeek(r) : eP(r, this), this.endOfISOWeek = (r) => this.overrides?.endOfISOWeek ? this.overrides.endOfISOWeek(r) : Kx(r), this.endOfMonth = (r) => this.overrides?.endOfMonth ? this.overrides.endOfMonth(r) : Hx(r), this.endOfWeek = (r, o) => this.overrides?.endOfWeek ? this.overrides.endOfWeek(r, o) : kp(r, this.options), this.endOfYear = (r) => this.overrides?.endOfYear ? this.overrides.endOfYear(r) : Ux(r), this.format = (r, o, a) => {
      const s = this.overrides?.format ? this.overrides.format(r, o, this.options) : pt(r, o, this.options);
      return this.options.numerals && this.options.numerals !== "latn" ? this.replaceDigits(s) : s;
    }, this.getISOWeek = (r) => this.overrides?.getISOWeek ? this.overrides.getISOWeek(r) : Fs(r), this.getMonth = (r, o) => this.overrides?.getMonth ? this.overrides.getMonth(r, this.options) : GE(r, this.options), this.getYear = (r, o) => this.overrides?.getYear ? this.overrides.getYear(r, this.options) : UE(r, this.options), this.getWeek = (r, o) => this.overrides?.getWeek ? this.overrides.getWeek(r, this.options) : Ls(r, this.options), this.isAfter = (r, o) => this.overrides?.isAfter ? this.overrides.isAfter(r, o) : zE(r, o), this.isBefore = (r, o) => this.overrides?.isBefore ? this.overrides.isBefore(r, o) : KE(r, o), this.isDate = (r) => this.overrides?.isDate ? this.overrides.isDate(r) : xp(r), this.isSameDay = (r, o) => this.overrides?.isSameDay ? this.overrides.isSameDay(r, o) : Vx(r, o), this.isSameMonth = (r, o) => this.overrides?.isSameMonth ? this.overrides.isSameMonth(r, o) : jE(r, o), this.isSameYear = (r, o) => this.overrides?.isSameYear ? this.overrides.isSameYear(r, o) : qE(r, o), this.max = (r) => this.overrides?.max ? this.overrides.max(r) : $x(r), this.min = (r) => this.overrides?.min ? this.overrides.min(r) : Wx(r), this.setMonth = (r, o) => this.overrides?.setMonth ? this.overrides.setMonth(r, o) : XE(r, o), this.setYear = (r, o) => this.overrides?.setYear ? this.overrides.setYear(r, o) : ZE(r, o), this.startOfBroadcastWeek = (r, o) => this.overrides?.startOfBroadcastWeek ? this.overrides.startOfBroadcastWeek(r, this) : Tp(r, this), this.startOfDay = (r) => this.overrides?.startOfDay ? this.overrides.startOfDay(r) : xn(r), this.startOfISOWeek = (r) => this.overrides?.startOfISOWeek ? this.overrides.startOfISOWeek(r) : Sn(r), this.startOfMonth = (r) => this.overrides?.startOfMonth ? this.overrides.startOfMonth(r) : Gx(r), this.startOfWeek = (r, o) => this.overrides?.startOfWeek ? this.overrides.startOfWeek(r, this.options) : Zt(r, this.options), this.startOfYear = (r) => this.overrides?.startOfYear ? this.overrides.startOfYear(r) : Mp(r), this.options = { locale: Np, ...t }, this.overrides = n;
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
    return t && Ae.yearFirstLocales.has(t) ? "year-first" : "month-first";
  }
  /**
   * Formats the month/year pair respecting locale conventions.
   *
   * @since 9.11.0
   */
  formatMonthYear(t) {
    const { locale: n, timeZone: r, numerals: o } = this.options, a = n?.code;
    if (a && Ae.yearFirstLocales.has(a))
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
Ae.yearFirstLocales = /* @__PURE__ */ new Set([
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
const tt = new Ae();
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
class tP {
  constructor(t, n) {
    this.date = t, this.weeks = n;
  }
}
class nP {
  constructor(t, n) {
    this.days = n, this.weekNumber = t;
  }
}
function rP(e) {
  return M.createElement("button", { ...e });
}
function oP(e) {
  return M.createElement("span", { ...e });
}
function aP(e) {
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
function sP(e) {
  const { day: t, modifiers: n, ...r } = e;
  return M.createElement("td", { ...r });
}
function iP(e) {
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
var He;
(function(e) {
  e.range_end = "range_end", e.range_middle = "range_middle", e.range_start = "range_start", e.selected = "selected";
})(He || (He = {}));
var Te;
(function(e) {
  e.weeks_before_enter = "weeks_before_enter", e.weeks_before_exit = "weeks_before_exit", e.weeks_after_enter = "weeks_after_enter", e.weeks_after_exit = "weeks_after_exit", e.caption_after_enter = "caption_after_enter", e.caption_after_exit = "caption_after_exit", e.caption_before_enter = "caption_before_enter", e.caption_before_exit = "caption_before_exit";
})(Te || (Te = {}));
function cP(e) {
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
function lP(e) {
  return M.createElement("div", { ...e });
}
function uP(e) {
  return M.createElement("div", { ...e });
}
function dP(e) {
  const { calendarMonth: t, displayIndex: n, ...r } = e;
  return M.createElement("div", { ...r }, e.children);
}
function fP(e) {
  const { calendarMonth: t, displayIndex: n, ...r } = e;
  return M.createElement("div", { ...r });
}
function pP(e) {
  return M.createElement("table", { ...e });
}
function hP(e) {
  return M.createElement("div", { ...e });
}
const Op = wh(void 0);
function Vn() {
  const e = Ch(Op);
  if (e === void 0)
    throw new Error("useDayPicker() must be used within a custom component.");
  return e;
}
function mP(e) {
  const { components: t } = Vn();
  return M.createElement(t.Dropdown, { ...e });
}
function vP(e) {
  const { onPreviousClick: t, onNextClick: n, previousMonth: r, nextMonth: o, ...a } = e, { components: s, classNames: i, labels: { labelPrevious: c, labelNext: u } } = Vn(), d = we((h) => {
    o && n?.(h);
  }, [o, n]), p = we((h) => {
    r && t?.(h);
  }, [r, t]);
  return M.createElement(
    "nav",
    { ...a },
    M.createElement(
      s.PreviousMonthButton,
      { type: "button", className: i[H.PreviousMonthButton], tabIndex: r ? void 0 : -1, "aria-disabled": r ? void 0 : !0, "aria-label": c(r), onClick: p },
      M.createElement(s.Chevron, { disabled: r ? void 0 : !0, className: i[H.Chevron], orientation: "left" })
    ),
    M.createElement(
      s.NextMonthButton,
      { type: "button", className: i[H.NextMonthButton], tabIndex: o ? void 0 : -1, "aria-disabled": o ? void 0 : !0, "aria-label": u(o), onClick: d },
      M.createElement(s.Chevron, { disabled: o ? void 0 : !0, orientation: "right", className: i[H.Chevron] })
    )
  );
}
function gP(e) {
  const { components: t } = Vn();
  return M.createElement(t.Button, { ...e });
}
function yP(e) {
  return M.createElement("option", { ...e });
}
function bP(e) {
  const { components: t } = Vn();
  return M.createElement(t.Button, { ...e });
}
function wP(e) {
  const { rootRef: t, ...n } = e;
  return M.createElement("div", { ...n, ref: t });
}
function CP(e) {
  return M.createElement("select", { ...e });
}
function SP(e) {
  const { week: t, ...n } = e;
  return M.createElement("tr", { ...n });
}
function xP(e) {
  return M.createElement("th", { ...e });
}
function EP(e) {
  return M.createElement(
    "thead",
    { "aria-hidden": !0 },
    M.createElement("tr", { ...e })
  );
}
function PP(e) {
  const { week: t, ...n } = e;
  return M.createElement("th", { ...n });
}
function MP(e) {
  return M.createElement("th", { ...e });
}
function kP(e) {
  return M.createElement("tbody", { ...e });
}
function RP(e) {
  const { components: t } = Vn();
  return M.createElement(t.Dropdown, { ...e });
}
const _P = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Button: rP,
  CaptionLabel: oP,
  Chevron: aP,
  Day: sP,
  DayButton: iP,
  Dropdown: cP,
  DropdownNav: lP,
  Footer: uP,
  Month: dP,
  MonthCaption: fP,
  MonthGrid: pP,
  Months: hP,
  MonthsDropdown: mP,
  Nav: vP,
  NextMonthButton: gP,
  Option: yP,
  PreviousMonthButton: bP,
  Root: wP,
  Select: CP,
  Week: SP,
  WeekNumber: PP,
  WeekNumberHeader: MP,
  Weekday: xP,
  Weekdays: EP,
  Weeks: kP,
  YearsDropdown: RP
}, Symbol.toStringTag, { value: "Module" }));
function rt(e, t, n = !1, r = tt) {
  let { from: o, to: a } = e;
  const { differenceInCalendarDays: s, isSameDay: i } = r;
  return o && a ? (s(a, o) < 0 && ([o, a] = [a, o]), s(t, o) >= (n ? 1 : 0) && s(a, t) >= (n ? 1 : 0)) : !n && a ? i(a, t) : !n && o ? i(o, t) : !1;
}
function $s(e) {
  return !!(e && typeof e == "object" && "before" in e && "after" in e);
}
function yo(e) {
  return !!(e && typeof e == "object" && "from" in e);
}
function Ws(e) {
  return !!(e && typeof e == "object" && "after" in e);
}
function Vs(e) {
  return !!(e && typeof e == "object" && "before" in e);
}
function Ap(e) {
  return !!(e && typeof e == "object" && "dayOfWeek" in e);
}
function Ip(e, t) {
  return Array.isArray(e) && e.every(t.isDate);
}
function ot(e, t, n = tt) {
  const r = Array.isArray(t) ? t : [t], { isSameDay: o, differenceInCalendarDays: a, isAfter: s } = n;
  return r.some((i) => {
    if (typeof i == "boolean")
      return i;
    if (n.isDate(i))
      return o(e, i);
    if (Ip(i, n))
      return i.some((c) => o(e, c));
    if (yo(i))
      return rt(i, e, !1, n);
    if (Ap(i))
      return Array.isArray(i.dayOfWeek) ? i.dayOfWeek.includes(e.getDay()) : i.dayOfWeek === e.getDay();
    if ($s(i)) {
      const c = a(i.before, e), u = a(i.after, e), d = c > 0, p = u < 0;
      return s(i.before, i.after) ? p && d : d || p;
    }
    return Ws(i) ? a(e, i.after) > 0 : Vs(i) ? a(i.before, e) > 0 : typeof i == "function" ? i(e) : !1;
  });
}
function TP(e, t, n, r, o) {
  const { disabled: a, hidden: s, modifiers: i, showOutsideDays: c, broadcastCalendar: u, today: d = o.today() } = t, { isSameDay: p, isSameMonth: h, startOfMonth: m, isBefore: g, endOfMonth: v, isAfter: y } = o, w = n && m(n), b = r && v(r), C = {
    [ce.focused]: [],
    [ce.outside]: [],
    [ce.disabled]: [],
    [ce.hidden]: [],
    [ce.today]: []
  }, S = {};
  for (const x of e) {
    const { date: E, displayMonth: P } = x, T = !!(P && !h(E, P)), N = !!(w && g(E, w)), O = !!(b && y(E, b)), R = !!(a && ot(E, a, o)), F = !!(s && ot(E, s, o)) || N || O || // Broadcast calendar will show outside days as default
    !u && !c && T || u && c === !1 && T, L = p(E, d);
    T && C.outside.push(x), R && C.disabled.push(x), F && C.hidden.push(x), L && C.today.push(x), i && Object.keys(i).forEach((_) => {
      const G = i?.[_];
      G && ot(E, G, o) && (S[_] ? S[_].push(x) : S[_] = [x]);
    });
  }
  return (x) => {
    const E = {
      [ce.focused]: !1,
      [ce.disabled]: !1,
      [ce.hidden]: !1,
      [ce.outside]: !1,
      [ce.today]: !1
    }, P = {};
    for (const T in C) {
      const N = C[T];
      E[T] = N.some((O) => O === x);
    }
    for (const T in S)
      P[T] = S[T].some((N) => N === x);
    return {
      ...E,
      // custom modifiers should override all the previous ones
      ...P
    };
  };
}
function NP(e, t, n = {}) {
  return Object.entries(e).filter(([, o]) => o === !0).reduce((o, [a]) => (n[a] ? o.push(n[a]) : t[ce[a]] ? o.push(t[ce[a]]) : t[He[a]] && o.push(t[He[a]]), o), [t[H.Day]]);
}
function DP(e) {
  return {
    ..._P,
    ...e
  };
}
function OP(e) {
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
function AP() {
  const e = {};
  for (const t in H)
    e[H[t]] = `rdp-${H[t]}`;
  for (const t in ce)
    e[ce[t]] = `rdp-${ce[t]}`;
  for (const t in He)
    e[He[t]] = `rdp-${He[t]}`;
  for (const t in Te)
    e[Te[t]] = `rdp-${Te[t]}`;
  return e;
}
function Fp(e, t, n) {
  return (n ?? new Ae(t)).formatMonthYear(e);
}
const IP = Fp;
function FP(e, t, n) {
  return (n ?? new Ae(t)).format(e, "d");
}
function LP(e, t = tt) {
  return t.format(e, "LLLL");
}
function $P(e, t, n) {
  return (n ?? new Ae(t)).format(e, "cccccc");
}
function WP(e, t = tt) {
  return e < 10 ? t.formatNumber(`0${e.toLocaleString()}`) : t.formatNumber(`${e.toLocaleString()}`);
}
function VP() {
  return "";
}
function Lp(e, t = tt) {
  return t.format(e, "yyyy");
}
const BP = Lp, HP = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  formatCaption: Fp,
  formatDay: FP,
  formatMonthCaption: IP,
  formatMonthDropdown: LP,
  formatWeekNumber: WP,
  formatWeekNumberHeader: VP,
  formatWeekdayName: $P,
  formatYearCaption: BP,
  formatYearDropdown: Lp
}, Symbol.toStringTag, { value: "Module" }));
function YP(e) {
  return e?.formatMonthCaption && !e.formatCaption && (e.formatCaption = e.formatMonthCaption), e?.formatYearCaption && !e.formatYearDropdown && (e.formatYearDropdown = e.formatYearCaption), {
    ...HP,
    ...e
  };
}
function Bs(e, t, n, r) {
  let o = (r ?? new Ae(n)).format(e, "PPPP");
  return t.today && (o = `Today, ${o}`), t.selected && (o = `${o}, selected`), o;
}
const GP = Bs;
function Hs(e, t, n) {
  return (n ?? new Ae(t)).formatMonthYear(e);
}
const UP = Hs;
function $p(e, t, n, r) {
  let o = (r ?? new Ae(n)).format(e, "PPPP");
  return t?.today && (o = `Today, ${o}`), o;
}
function Wp(e) {
  return "Choose the Month";
}
function Vp() {
  return "";
}
const zP = "Go to the Next Month";
function Bp(e, t) {
  return zP;
}
function Hp(e) {
  return "Go to the Previous Month";
}
function Yp(e, t, n) {
  return (n ?? new Ae(t)).format(e, "cccc");
}
function Gp(e, t) {
  return `Week ${e}`;
}
function Up(e) {
  return "Week Number";
}
function zp(e) {
  return "Choose the Year";
}
const KP = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  labelCaption: UP,
  labelDay: GP,
  labelDayButton: Bs,
  labelGrid: Hs,
  labelGridcell: $p,
  labelMonthDropdown: Wp,
  labelNav: Vp,
  labelNext: Bp,
  labelPrevious: Hp,
  labelWeekNumber: Gp,
  labelWeekNumberHeader: Up,
  labelWeekday: Yp,
  labelYearDropdown: zp
}, Symbol.toStringTag, { value: "Module" })), Ve = (e, t, n) => t || (n ? typeof n == "function" ? n : (...r) => n : e);
function jP(e, t) {
  const n = t.locale?.labels ?? {};
  return {
    ...KP,
    ...e ?? {},
    labelDayButton: Ve(Bs, e?.labelDayButton, n.labelDayButton),
    labelMonthDropdown: Ve(Wp, e?.labelMonthDropdown, n.labelMonthDropdown),
    labelNext: Ve(Bp, e?.labelNext, n.labelNext),
    labelPrevious: Ve(Hp, e?.labelPrevious, n.labelPrevious),
    labelWeekNumber: Ve(Gp, e?.labelWeekNumber, n.labelWeekNumber),
    labelYearDropdown: Ve(zp, e?.labelYearDropdown, n.labelYearDropdown),
    labelGrid: Ve(Hs, e?.labelGrid, n.labelGrid),
    labelGridcell: Ve($p, e?.labelGridcell, n.labelGridcell),
    labelNav: Ve(Vp, e?.labelNav, n.labelNav),
    labelWeekNumberHeader: Ve(Up, e?.labelWeekNumberHeader, n.labelWeekNumberHeader),
    labelWeekday: Ve(Yp, e?.labelWeekday, n.labelWeekday)
  };
}
function qP(e, t, n, r, o) {
  const { startOfMonth: a, startOfYear: s, endOfYear: i, eachMonthOfInterval: c, getMonth: u } = o;
  return c({
    start: s(e),
    end: i(e)
  }).map((h) => {
    const m = r.formatMonthDropdown(h, o), g = u(h), v = t && h < a(t) || n && h > a(n) || !1;
    return { value: g, label: m, disabled: v };
  });
}
function XP(e, t = {}, n = {}) {
  let r = { ...t?.[H.Day] };
  return Object.entries(e).filter(([, o]) => o === !0).forEach(([o]) => {
    r = {
      ...r,
      ...n?.[o]
    };
  }), r;
}
function ZP(e, t, n, r) {
  const o = r ?? e.today(), a = n ? e.startOfBroadcastWeek(o, e) : t ? e.startOfISOWeek(o) : e.startOfWeek(o), s = [];
  for (let i = 0; i < 7; i++) {
    const c = e.addDays(a, i);
    s.push(c);
  }
  return s;
}
function QP(e, t, n, r, o = !1) {
  if (!e || !t)
    return;
  const { startOfYear: a, endOfYear: s, eachYearOfInterval: i, getYear: c } = r, u = a(e), d = s(t), p = i({ start: u, end: d });
  return o && p.reverse(), p.map((h) => {
    const m = n.formatYearDropdown(h, r);
    return {
      value: c(h),
      label: m,
      disabled: !1
    };
  });
}
function JP(e, t = {}) {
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
      const u = a(i), d = c?.weekStartsOn ?? o, p = (u.getDay() - d + 7) % 7;
      return u.setDate(u.getDate() - p), u;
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
      const c = a(i.start), u = a(i.end), d = [], p = new Se(c.getFullYear(), c.getMonth(), 1, 12, 0, 0, e), h = u.getFullYear() * 12 + u.getMonth();
      for (; p.getFullYear() * 12 + p.getMonth() <= h; )
        d.push(new Se(p, e)), p.setMonth(p.getMonth() + 1, 1);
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
      const c = a(i.start), u = a(i.end), d = [], p = new Se(c.getFullYear(), 0, 1, 12, 0, 0, e);
      for (; p.getFullYear() <= u.getFullYear(); )
        d.push(new Se(p, e)), p.setFullYear(p.getFullYear() + 1, 0, 1);
      return d;
    },
    getWeek: (i, c) => {
      const u = s(i);
      return Ls(u, {
        weekStartsOn: c?.weekStartsOn ?? o,
        firstWeekContainsDate: c?.firstWeekContainsDate ?? r?.options?.firstWeekContainsDate ?? 1
      });
    },
    getISOWeek: (i) => {
      const c = s(i);
      return Fs(c);
    },
    differenceInCalendarDays: (i, c) => {
      const u = s(i), d = s(c);
      return Is(u, d);
    },
    differenceInCalendarMonths: (i, c) => {
      const u = s(i), d = s(c);
      return Ep(u, d);
    }
  };
}
const Bn = (e) => e instanceof HTMLElement ? e : null, Wo = (e) => [
  ...e.querySelectorAll("[data-animated-month]") ?? []
], eM = (e) => Bn(e.querySelector("[data-animated-month]")), Vo = (e) => Bn(e.querySelector("[data-animated-caption]")), Bo = (e) => Bn(e.querySelector("[data-animated-weeks]")), tM = (e) => Bn(e.querySelector("[data-animated-nav]")), nM = (e) => Bn(e.querySelector("[data-animated-weekdays]"));
function rM(e, t, { classNames: n, months: r, focused: o, dateLib: a }) {
  const s = ke(null), i = ke(r), c = ke(!1);
  Tr(() => {
    const u = i.current;
    if (i.current = r, !t || !e.current || // safety check because the ref can be set to anything by consumers
    !(e.current instanceof HTMLElement) || // validation required for the animation to work as expected
    r.length === 0 || u.length === 0 || r.length !== u.length)
      return;
    const d = a.isSameMonth(r[0].date, u[0].date), p = a.isAfter(r[0].date, u[0].date), h = p ? n[Te.caption_after_enter] : n[Te.caption_before_enter], m = p ? n[Te.weeks_after_enter] : n[Te.weeks_before_enter], g = s.current, v = e.current.cloneNode(!0);
    if (v instanceof HTMLElement ? (Wo(v).forEach((C) => {
      if (!(C instanceof HTMLElement))
        return;
      const S = eM(C);
      S && C.contains(S) && C.removeChild(S);
      const x = Vo(C);
      x && x.classList.remove(h);
      const E = Bo(C);
      E && E.classList.remove(m);
    }), s.current = v) : s.current = null, c.current || d || // skip animation if a day is focused because it can cause issues to the animation and is better for a11y
    o)
      return;
    const y = g instanceof HTMLElement ? Wo(g) : [], w = Wo(e.current);
    if (w?.every((b) => b instanceof HTMLElement) && y && y.every((b) => b instanceof HTMLElement)) {
      c.current = !0, e.current.style.isolation = "isolate";
      const b = tM(e.current);
      b && (b.style.zIndex = "1"), w.forEach((C, S) => {
        const x = y[S];
        if (!x)
          return;
        C.style.position = "relative", C.style.overflow = "hidden";
        const E = Vo(C);
        E && E.classList.add(h);
        const P = Bo(C);
        P && P.classList.add(m);
        const T = () => {
          c.current = !1, e.current && (e.current.style.isolation = ""), b && (b.style.zIndex = ""), E && E.classList.remove(h), P && P.classList.remove(m), C.style.position = "", C.style.overflow = "", C.contains(x) && C.removeChild(x);
        };
        x.style.pointerEvents = "none", x.style.position = "absolute", x.style.overflow = "hidden", x.setAttribute("aria-hidden", "true");
        const N = nM(x);
        N && (N.style.opacity = "0");
        const O = Vo(x);
        O && (O.classList.add(p ? n[Te.caption_before_exit] : n[Te.caption_after_exit]), O.addEventListener("animationend", T));
        const R = Bo(x);
        R && R.classList.add(p ? n[Te.weeks_before_exit] : n[Te.weeks_after_exit]), C.insertBefore(x, C.firstChild);
      });
    }
  });
}
function oM(e, t, n, r) {
  const o = e[0], a = e[e.length - 1], { ISOWeek: s, fixedWeeks: i, broadcastCalendar: c } = n ?? {}, { addDays: u, differenceInCalendarDays: d, differenceInCalendarMonths: p, endOfBroadcastWeek: h, endOfISOWeek: m, endOfMonth: g, endOfWeek: v, isAfter: y, startOfBroadcastWeek: w, startOfISOWeek: b, startOfWeek: C } = r, S = c ? w(o, r) : s ? b(o) : C(o), x = c ? h(a) : s ? m(g(a)) : v(g(a)), E = t && (c ? h(t) : s ? m(t) : v(t)), P = E && y(x, E) ? E : x, T = d(P, S), N = p(a, o) + 1, O = [];
  for (let L = 0; L <= T; L++) {
    const _ = u(S, L);
    O.push(_);
  }
  const F = (c ? 35 : 42) * N;
  if (i && O.length < F) {
    const L = F - O.length;
    for (let _ = 0; _ < L; _++) {
      const G = u(O[O.length - 1], 1);
      O.push(G);
    }
  }
  return O;
}
function aM(e) {
  const t = [];
  return e.reduce((n, r) => {
    const o = r.weeks.reduce((a, s) => a.concat(s.days.slice()), t.slice());
    return n.concat(o.slice());
  }, t.slice());
}
function sM(e, t, n, r) {
  const { numberOfMonths: o = 1 } = n, a = [];
  for (let s = 0; s < o; s++) {
    const i = r.addMonths(e, s);
    if (t && i > t)
      break;
    a.push(i);
  }
  return a;
}
function Ui(e, t, n, r) {
  const { month: o, defaultMonth: a, today: s = r.today(), numberOfMonths: i = 1 } = e;
  let c = o || a || s;
  const { differenceInCalendarMonths: u, addMonths: d, startOfMonth: p } = r;
  if (n && u(n, c) < i - 1) {
    const h = -1 * (i - 1);
    c = d(n, h);
  }
  return t && u(c, t) < 0 && (c = t), p(c);
}
function iM(e, t, n, r) {
  const { addDays: o, endOfBroadcastWeek: a, endOfISOWeek: s, endOfMonth: i, endOfWeek: c, getISOWeek: u, getWeek: d, startOfBroadcastWeek: p, startOfISOWeek: h, startOfWeek: m } = r, g = e.reduce((v, y) => {
    const w = n.broadcastCalendar ? p(y, r) : n.ISOWeek ? h(y) : m(y), b = n.broadcastCalendar ? a(y) : n.ISOWeek ? s(i(y)) : c(i(y)), C = t.filter((P) => P >= w && P <= b), S = n.broadcastCalendar ? 35 : 42;
    if (n.fixedWeeks && C.length < S) {
      const P = t.filter((T) => {
        const N = S - C.length;
        return T > b && T <= o(b, N);
      });
      C.push(...P);
    }
    const x = C.reduce((P, T) => {
      const N = n.ISOWeek ? u(T) : d(T), O = P.find((F) => F.weekNumber === N), R = new Dp(T, y, r);
      return O ? O.days.push(R) : P.push(new nP(N, [R])), P;
    }, []), E = new tP(y, x);
    return v.push(E), v;
  }, []);
  return n.reverseMonths ? g.reverse() : g;
}
function cM(e, t) {
  let { startMonth: n, endMonth: r } = e;
  const { startOfYear: o, startOfDay: a, startOfMonth: s, endOfMonth: i, addYears: c, endOfYear: u, newDate: d, today: p } = t, { fromYear: h, toYear: m, fromMonth: g, toMonth: v } = e;
  !n && g && (n = g), !n && h && (n = t.newDate(h, 0, 1)), !r && v && (r = v), !r && m && (r = d(m, 11, 31));
  const y = e.captionLayout === "dropdown" || e.captionLayout === "dropdown-years";
  return n ? n = s(n) : h ? n = d(h, 0, 1) : !n && y && (n = o(c(e.today ?? p(), -100))), r ? r = i(r) : m ? r = d(m, 11, 31) : !r && y && (r = u(e.today ?? p())), [
    n && a(n),
    r && a(r)
  ];
}
function lM(e, t, n, r) {
  if (n.disableNavigation)
    return;
  const { pagedNavigation: o, numberOfMonths: a = 1 } = n, { startOfMonth: s, addMonths: i, differenceInCalendarMonths: c } = r, u = o ? a : 1, d = s(e);
  if (!t)
    return i(d, u);
  if (!(c(t, e) < a))
    return i(d, u);
}
function uM(e, t, n, r) {
  if (n.disableNavigation)
    return;
  const { pagedNavigation: o, numberOfMonths: a } = n, { startOfMonth: s, addMonths: i, differenceInCalendarMonths: c } = r, u = o ? a ?? 1 : 1, d = s(e);
  if (!t)
    return i(d, -u);
  if (!(c(d, t) <= 0))
    return i(d, -u);
}
function dM(e) {
  const t = [];
  return e.reduce((n, r) => n.concat(r.weeks.slice()), t.slice());
}
function bo(e, t) {
  const [n, r] = De(e);
  return [t === void 0 ? n : t, r];
}
function fM(e, t) {
  const [n, r] = cM(e, t), { startOfMonth: o, endOfMonth: a } = t, s = Ui(e, n, r, t), [i, c] = bo(
    s,
    // initialMonth is always computed from props.month if provided
    e.month ? s : void 0
  );
  at(() => {
    const S = Ui(e, n, r, t);
    c(S);
  }, [e.timeZone]);
  const { months: u, weeks: d, days: p, previousMonth: h, nextMonth: m } = Ht(() => {
    const S = sM(i, r, { numberOfMonths: e.numberOfMonths }, t), x = oM(S, e.endMonth ? a(e.endMonth) : void 0, {
      ISOWeek: e.ISOWeek,
      fixedWeeks: e.fixedWeeks,
      broadcastCalendar: e.broadcastCalendar
    }, t), E = iM(S, x, {
      broadcastCalendar: e.broadcastCalendar,
      fixedWeeks: e.fixedWeeks,
      ISOWeek: e.ISOWeek,
      reverseMonths: e.reverseMonths
    }, t), P = dM(E), T = aM(E), N = uM(i, n, e, t), O = lM(i, r, e, t);
    return {
      months: E,
      weeks: P,
      days: T,
      previousMonth: N,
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
  ]), { disableNavigation: g, onMonthChange: v } = e, y = (S) => d.some((x) => x.days.some((E) => E.isEqualTo(S))), w = (S) => {
    if (g)
      return;
    let x = o(S);
    n && x < o(n) && (x = o(n)), r && x > o(r) && (x = o(r)), c(x), v?.(x);
  };
  return {
    months: u,
    weeks: d,
    days: p,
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
var Ke;
(function(e) {
  e[e.Today = 0] = "Today", e[e.Selected = 1] = "Selected", e[e.LastFocused = 2] = "LastFocused", e[e.FocusedModifier = 3] = "FocusedModifier";
})(Ke || (Ke = {}));
function zi(e) {
  return !e[ce.disabled] && !e[ce.hidden] && !e[ce.outside];
}
function pM(e, t, n, r) {
  let o, a = -1;
  for (const s of e) {
    const i = t(s);
    zi(i) && (i[ce.focused] && a < Ke.FocusedModifier ? (o = s, a = Ke.FocusedModifier) : r?.isEqualTo(s) && a < Ke.LastFocused ? (o = s, a = Ke.LastFocused) : n(s.date) && a < Ke.Selected ? (o = s, a = Ke.Selected) : i[ce.today] && a < Ke.Today && (o = s, a = Ke.Today));
  }
  return o || (o = e.find((s) => zi(t(s)))), o;
}
function hM(e, t, n, r, o, a, s) {
  const { ISOWeek: i, broadcastCalendar: c } = a, { addDays: u, addMonths: d, addWeeks: p, addYears: h, endOfBroadcastWeek: m, endOfISOWeek: g, endOfWeek: v, max: y, min: w, startOfBroadcastWeek: b, startOfISOWeek: C, startOfWeek: S } = s;
  let E = {
    day: u,
    week: p,
    month: d,
    year: h,
    startOfWeek: (P) => c ? b(P, s) : i ? C(P) : S(P),
    endOfWeek: (P) => c ? m(P) : i ? g(P) : v(P)
  }[e](n, t === "after" ? 1 : -1);
  return t === "before" && r ? E = y([r, E]) : t === "after" && o && (E = w([o, E])), E;
}
function Kp(e, t, n, r, o, a, s, i = 0) {
  if (i > 365)
    return;
  const c = hM(e, t, n.date, r, o, a, s), u = !!(a.disabled && ot(c, a.disabled, s)), d = !!(a.hidden && ot(c, a.hidden, s)), p = c, h = new Dp(c, p, s);
  return !u && !d ? h : Kp(e, t, h, r, o, a, s, i + 1);
}
function mM(e, t, n, r, o) {
  const { autoFocus: a } = e, [s, i] = De(), c = pM(t.days, n, r || (() => !1), s), [u, d] = De(a ? c : void 0);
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
      const w = Kp(v, y, u, t.navStart, t.navEnd, e, o);
      w && (e.disableNavigation && !t.days.some((C) => C.isEqualTo(w)) || (t.goToDay(w), d(w)));
    }
  };
}
function vM(e, t) {
  const { selected: n, required: r, onSelect: o } = e, [a, s] = bo(n, o ? n : void 0), i = o ? n : a, { isSameDay: c } = t, u = (m) => i?.some((g) => c(g, m)) ?? !1, { min: d, max: p } = e;
  return {
    selected: i,
    select: (m, g, v) => {
      let y = [...i ?? []];
      if (u(m)) {
        if (i?.length === d || r && i?.length === 1)
          return;
        y = i?.filter((w) => !c(w, m));
      } else
        i?.length === p ? y = [m] : y = [...y, m];
      return o || s(y), o?.(y, m, g, v), y;
    },
    isSelected: u
  };
}
function gM(e, t, n = 0, r = 0, o = !1, a = tt) {
  const { from: s, to: i } = t || {}, { isSameDay: c, isAfter: u, isBefore: d } = a;
  let p;
  if (!s && !i)
    p = { from: e, to: n > 0 ? void 0 : e };
  else if (s && !i)
    c(s, e) ? n === 0 ? p = { from: s, to: e } : o ? p = { from: s, to: void 0 } : p = void 0 : d(e, s) ? p = { from: e, to: s } : p = { from: s, to: e };
  else if (s && i)
    if (c(s, e) && c(i, e))
      o ? p = { from: s, to: i } : p = void 0;
    else if (c(s, e))
      p = { from: s, to: n > 0 ? void 0 : e };
    else if (c(i, e))
      p = { from: e, to: n > 0 ? void 0 : e };
    else if (d(e, s))
      p = { from: e, to: i };
    else if (u(e, s))
      p = { from: s, to: e };
    else if (u(e, i))
      p = { from: s, to: e };
    else
      throw new Error("Invalid range");
  if (p?.from && p?.to) {
    const h = a.differenceInCalendarDays(p.to, p.from);
    r > 0 && h > r ? p = { from: e, to: void 0 } : n > 1 && h < n && (p = { from: e, to: void 0 });
  }
  return p;
}
function yM(e, t, n = tt) {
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
function Ki(e, t, n = tt) {
  return rt(e, t.from, !1, n) || rt(e, t.to, !1, n) || rt(t, e.from, !1, n) || rt(t, e.to, !1, n);
}
function bM(e, t, n = tt) {
  const r = Array.isArray(t) ? t : [t];
  if (r.filter((i) => typeof i != "function").some((i) => typeof i == "boolean" ? i : n.isDate(i) ? rt(e, i, !1, n) : Ip(i, n) ? i.some((c) => rt(e, c, !1, n)) : yo(i) ? i.from && i.to ? Ki(e, { from: i.from, to: i.to }, n) : !1 : Ap(i) ? yM(e, i.dayOfWeek, n) : $s(i) ? n.isAfter(i.before, i.after) ? Ki(e, {
    from: n.addDays(i.after, 1),
    to: n.addDays(i.before, -1)
  }, n) : ot(e.from, i, n) || ot(e.to, i, n) : Ws(i) || Vs(i) ? ot(e.from, i, n) || ot(e.to, i, n) : !1))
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
function wM(e, t) {
  const { disabled: n, excludeDisabled: r, resetOnSelect: o, selected: a, required: s, onSelect: i } = e, [c, u] = bo(a, i ? a : void 0), d = i ? a : c;
  return {
    selected: d,
    select: (m, g, v) => {
      const { min: y, max: w } = e;
      let b;
      if (m) {
        const C = d?.from, S = d?.to, x = !!C && !!S, E = !!C && !!S && t.isSameDay(C, S) && t.isSameDay(m, C);
        o && (x || !d?.from) ? !s && E ? b = void 0 : b = { from: m, to: void 0 } : b = gM(m, d, y, w, s, t);
      }
      return r && n && b?.from && b.to && bM({ from: b.from, to: b.to }, n, t) && (b.from = m, b.to = void 0), i || u(b), i?.(b, m, g, v), b;
    },
    isSelected: (m) => d && rt(d, m, !1, t)
  };
}
function CM(e, t) {
  const { selected: n, required: r, onSelect: o } = e, [a, s] = bo(n, o ? n : void 0), i = o ? n : a, { isSameDay: c } = t;
  return {
    selected: i,
    select: (p, h, m) => {
      let g = p;
      return !r && i && i && c(p, i) && (g = void 0), o || s(g), o?.(g, p, h, m), g;
    },
    isSelected: (p) => i ? c(i, p) : !1
  };
}
function SM(e, t) {
  const n = CM(e, t), r = vM(e, t), o = wM(e, t);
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
function Ie(e, t) {
  return e instanceof Se && e.timeZone === t ? e : new Se(e, t);
}
function Vt(e, t, n) {
  return Ie(e, t);
}
function ji(e, t, n) {
  return typeof e == "boolean" || typeof e == "function" ? e : e instanceof Date ? Vt(e, t) : Array.isArray(e) ? e.map((r) => r instanceof Date ? Vt(r, t) : r) : yo(e) ? {
    ...e,
    from: e.from ? Ie(e.from, t) : e.from,
    to: e.to ? Ie(e.to, t) : e.to
  } : $s(e) ? {
    before: Vt(e.before, t),
    after: Vt(e.after, t)
  } : Ws(e) ? {
    after: Vt(e.after, t)
  } : Vs(e) ? {
    before: Vt(e.before, t)
  } : e;
}
function Ho(e, t, n) {
  return e && (Array.isArray(e) ? e.map((r) => ji(r, t)) : ji(e, t));
}
function jp(e) {
  let t = e;
  const n = t.timeZone;
  if (n && (t = {
    ...e,
    timeZone: n
  }, t.today && (t.today = Ie(t.today, n)), t.month && (t.month = Ie(t.month, n)), t.defaultMonth && (t.defaultMonth = Ie(t.defaultMonth, n)), t.startMonth && (t.startMonth = Ie(t.startMonth, n)), t.endMonth && (t.endMonth = Ie(t.endMonth, n)), t.mode === "single" && t.selected ? t.selected = Ie(t.selected, n) : t.mode === "multiple" && t.selected ? t.selected = t.selected?.map((j) => Ie(j, n)) : t.mode === "range" && t.selected && (t.selected = {
    from: t.selected.from ? Ie(t.selected.from, n) : t.selected.from,
    to: t.selected.to ? Ie(t.selected.to, n) : t.selected.to
  }), t.disabled !== void 0 && (t.disabled = Ho(t.disabled, n)), t.hidden !== void 0 && (t.hidden = Ho(t.hidden, n)), t.modifiers)) {
    const j = {};
    Object.keys(t.modifiers).forEach((J) => {
      j[J] = Ho(t.modifiers?.[J], n);
    }), t.modifiers = j;
  }
  const { components: r, formatters: o, labels: a, dateLib: s, locale: i, classNames: c } = Ht(() => {
    const j = { ...Np, ...t.locale }, J = t.broadcastCalendar ? 1 : t.weekStartsOn, z = t.noonSafe && t.timeZone ? JP(t.timeZone, {
      weekStartsOn: J,
      locale: j
    }) : void 0, Z = t.dateLib && z ? { ...z, ...t.dateLib } : t.dateLib ?? z, _e = new Ae({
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
      components: DP(t.components),
      formatters: YP(t.formatters),
      labels: jP(t.labels, _e.options),
      locale: j,
      classNames: { ...AP(), ...t.classNames }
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
  const { captionLayout: u, mode: d, navLayout: p, numberOfMonths: h = 1, onDayBlur: m, onDayClick: g, onDayFocus: v, onDayKeyDown: y, onDayMouseEnter: w, onDayMouseLeave: b, onNextClick: C, onPrevClick: S, showWeekNumber: x, styles: E } = t, { formatCaption: P, formatDay: T, formatMonthDropdown: N, formatWeekNumber: O, formatWeekNumberHeader: R, formatWeekdayName: F, formatYearDropdown: L } = o, _ = fM(t, s), { days: G, months: W, navStart: U, navEnd: $, previousMonth: D, nextMonth: K, goToMonth: X } = _, se = TP(G, t, U, $, s), { isSelected: fe, select: ge, selected: Pe } = SM(t, s) ?? {}, { blur: Ce, focused: V, isFocusTarget: te, moveFocus: ye, setFocused: Q } = mM(t, _, se, fe ?? (() => !1), s), { labelDayButton: oe, labelGridcell: de, labelGrid: We, labelMonthDropdown: Me, labelNav: At, labelPrevious: an, labelNext: sn, labelWeekday: eh, labelWeekNumber: th, labelWeekNumberHeader: nh, labelYearDropdown: rh } = a, oh = Ht(() => ZP(s, t.ISOWeek, t.broadcastCalendar, t.today), [s, t.ISOWeek, t.broadcastCalendar, t.today]), Ys = d !== void 0 || g !== void 0, wo = we(() => {
    D && (X(D), S?.(D));
  }, [D, X, S]), Co = we(() => {
    K && (X(K), C?.(K));
  }, [X, K, C]), ah = we((j, J) => (z) => {
    z.preventDefault(), z.stopPropagation(), Q(j), !J.disabled && (ge?.(j.date, J, z), g?.(j.date, J, z));
  }, [ge, g, Q]), sh = we((j, J) => (z) => {
    Q(j), v?.(j.date, J, z);
  }, [v, Q]), ih = we((j, J) => (z) => {
    Ce(), m?.(j.date, J, z);
  }, [Ce, m]), ch = we((j, J) => (z) => {
    const Z = {
      ArrowLeft: [
        z.shiftKey ? "month" : "day",
        t.dir === "rtl" ? "after" : "before"
      ],
      ArrowRight: [
        z.shiftKey ? "month" : "day",
        t.dir === "rtl" ? "before" : "after"
      ],
      ArrowDown: [z.shiftKey ? "year" : "week", "after"],
      ArrowUp: [z.shiftKey ? "year" : "week", "before"],
      PageUp: [z.shiftKey ? "year" : "month", "before"],
      PageDown: [z.shiftKey ? "year" : "month", "after"],
      Home: ["startOfWeek", "before"],
      End: ["endOfWeek", "after"]
    };
    if (Z[z.key]) {
      z.preventDefault(), z.stopPropagation();
      const [_e, q] = Z[z.key];
      ye(_e, q);
    }
    y?.(j.date, J, z);
  }, [ye, y, t.dir]), lh = we((j, J) => (z) => {
    w?.(j.date, J, z);
  }, [w]), uh = we((j, J) => (z) => {
    b?.(j.date, J, z);
  }, [b]), dh = we((j) => (J) => {
    const z = Number(J.target.value), Z = s.setMonth(s.startOfMonth(j), z);
    X(Z);
  }, [s, X]), fh = we((j) => (J) => {
    const z = Number(J.target.value), Z = s.setYear(s.startOfMonth(j), z);
    X(Z);
  }, [s, X]), { className: ph, style: hh } = Ht(() => ({
    className: [c[H.Root], t.className].filter(Boolean).join(" "),
    style: { ...E?.[H.Root], ...t.style }
  }), [c, t.className, t.style, E]), mh = OP(t), Gs = ke(null);
  rM(Gs, !!t.animate, {
    classNames: c,
    months: W,
    focused: V,
    dateLib: s
  });
  const vh = {
    dayPickerProps: t,
    selected: Pe,
    select: ge,
    isSelected: fe,
    months: W,
    nextMonth: K,
    previousMonth: D,
    goToMonth: X,
    getModifiers: se,
    components: r,
    classNames: c,
    styles: E,
    labels: a,
    formatters: o
  };
  return M.createElement(
    Op.Provider,
    { value: vh },
    M.createElement(
      r.Root,
      { rootRef: t.animate ? Gs : void 0, className: ph, style: hh, dir: t.dir, id: t.id, lang: t.lang ?? i.code, nonce: t.nonce, title: t.title, role: t.role, "aria-label": t["aria-label"], "aria-labelledby": t["aria-labelledby"], ...mh },
      M.createElement(
        r.Months,
        { className: c[H.Months], style: E?.[H.Months] },
        !t.hideNavigation && !p && M.createElement(r.Nav, { "data-animated-nav": t.animate ? "true" : void 0, className: c[H.Nav], style: E?.[H.Nav], "aria-label": At(), onPreviousClick: wo, onNextClick: Co, previousMonth: D, nextMonth: K }),
        W.map((j, J) => M.createElement(
          r.Month,
          {
            "data-animated-month": t.animate ? "true" : void 0,
            className: c[H.Month],
            style: E?.[H.Month],
            // biome-ignore lint/suspicious/noArrayIndexKey: breaks animation
            key: J,
            displayIndex: J,
            calendarMonth: j
          },
          p === "around" && !t.hideNavigation && J === 0 && M.createElement(
            r.PreviousMonthButton,
            { type: "button", className: c[H.PreviousMonthButton], tabIndex: D ? void 0 : -1, "aria-disabled": D ? void 0 : !0, "aria-label": an(D), onClick: wo, "data-animated-button": t.animate ? "true" : void 0 },
            M.createElement(r.Chevron, { disabled: D ? void 0 : !0, className: c[H.Chevron], orientation: t.dir === "rtl" ? "right" : "left" })
          ),
          M.createElement(r.MonthCaption, { "data-animated-caption": t.animate ? "true" : void 0, className: c[H.MonthCaption], style: E?.[H.MonthCaption], calendarMonth: j, displayIndex: J }, u?.startsWith("dropdown") ? M.createElement(
            r.DropdownNav,
            { className: c[H.Dropdowns], style: E?.[H.Dropdowns] },
            (() => {
              const z = u === "dropdown" || u === "dropdown-months" ? M.createElement(r.MonthsDropdown, { key: "month", className: c[H.MonthsDropdown], "aria-label": Me(), classNames: c, components: r, disabled: !!t.disableNavigation, onChange: dh(j.date), options: qP(j.date, U, $, o, s), style: E?.[H.Dropdown], value: s.getMonth(j.date) }) : M.createElement("span", { key: "month" }, N(j.date, s)), Z = u === "dropdown" || u === "dropdown-years" ? M.createElement(r.YearsDropdown, { key: "year", className: c[H.YearsDropdown], "aria-label": rh(s.options), classNames: c, components: r, disabled: !!t.disableNavigation, onChange: fh(j.date), options: QP(U, $, o, s, !!t.reverseYears), style: E?.[H.Dropdown], value: s.getYear(j.date) }) : M.createElement("span", { key: "year" }, L(j.date, s));
              return s.getMonthYearOrder() === "year-first" ? [Z, z] : [z, Z];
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
            } }, P(j.date, s.options, s))
          ) : M.createElement(r.CaptionLabel, { className: c[H.CaptionLabel], role: "status", "aria-live": "polite" }, P(j.date, s.options, s))),
          p === "around" && !t.hideNavigation && J === h - 1 && M.createElement(
            r.NextMonthButton,
            { type: "button", className: c[H.NextMonthButton], tabIndex: K ? void 0 : -1, "aria-disabled": K ? void 0 : !0, "aria-label": sn(K), onClick: Co, "data-animated-button": t.animate ? "true" : void 0 },
            M.createElement(r.Chevron, { disabled: K ? void 0 : !0, className: c[H.Chevron], orientation: t.dir === "rtl" ? "left" : "right" })
          ),
          J === h - 1 && p === "after" && !t.hideNavigation && M.createElement(r.Nav, { "data-animated-nav": t.animate ? "true" : void 0, className: c[H.Nav], style: E?.[H.Nav], "aria-label": At(), onPreviousClick: wo, onNextClick: Co, previousMonth: D, nextMonth: K }),
          M.createElement(
            r.MonthGrid,
            { role: "grid", "aria-multiselectable": d === "multiple" || d === "range", "aria-label": We(j.date, s.options, s) || void 0, className: c[H.MonthGrid], style: E?.[H.MonthGrid] },
            !t.hideWeekdays && M.createElement(
              r.Weekdays,
              { "data-animated-weekdays": t.animate ? "true" : void 0, className: c[H.Weekdays], style: E?.[H.Weekdays] },
              x && M.createElement(r.WeekNumberHeader, { "aria-label": nh(s.options), className: c[H.WeekNumberHeader], style: E?.[H.WeekNumberHeader], scope: "col" }, R()),
              oh.map((z) => M.createElement(r.Weekday, { "aria-label": eh(z, s.options, s), className: c[H.Weekday], key: String(z), style: E?.[H.Weekday], scope: "col" }, F(z, s.options, s)))
            ),
            M.createElement(r.Weeks, { "data-animated-weeks": t.animate ? "true" : void 0, className: c[H.Weeks], style: E?.[H.Weeks] }, j.weeks.map((z) => M.createElement(
              r.Week,
              { className: c[H.Week], key: z.weekNumber, style: E?.[H.Week], week: z },
              x && M.createElement(r.WeekNumber, { week: z, style: E?.[H.WeekNumber], "aria-label": th(z.weekNumber, {
                locale: i
              }), className: c[H.WeekNumber], scope: "row", role: "rowheader" }, O(z.weekNumber, s)),
              z.days.map((Z) => {
                const { date: _e } = Z, q = se(Z);
                if (q[ce.focused] = !q.hidden && !!V?.isEqualTo(Z), q[He.selected] = fe?.(_e) || q.selected, yo(Pe)) {
                  const { from: So, to: xo } = Pe;
                  q[He.range_start] = !!(So && xo && s.isSameDay(_e, So)), q[He.range_end] = !!(So && xo && s.isSameDay(_e, xo)), q[He.range_middle] = rt(Pe, _e, !0, s);
                }
                const gh = XP(q, E, t.modifiersStyles), yh = NP(q, c, t.modifiersClassNames), bh = !Ys && !q.hidden ? de(_e, q, s.options, s) : void 0;
                return M.createElement(r.Day, { key: `${Z.isoDate}_${Z.displayMonthId}`, day: Z, modifiers: q, className: yh.join(" "), style: gh, role: "gridcell", "aria-selected": q.selected || void 0, "aria-label": bh, "data-day": Z.isoDate, "data-month": Z.outside ? Z.dateMonthId : void 0, "data-selected": q.selected || void 0, "data-disabled": q.disabled || void 0, "data-hidden": q.hidden || void 0, "data-outside": Z.outside || void 0, "data-focused": q.focused || void 0, "data-today": q.today || void 0 }, !q.hidden && Ys ? M.createElement(r.DayButton, { className: c[H.DayButton], style: E?.[H.DayButton], type: "button", day: Z, modifiers: q, disabled: !q.focused && q.disabled || void 0, "aria-disabled": q.focused && q.disabled || void 0, tabIndex: te(Z) ? 0 : -1, "aria-label": oe(_e, q, s.options, s), onClick: ah(Z, q), onBlur: ih(Z, q), onFocus: sh(Z, q), onKeyDown: ch(Z, q), onMouseEnter: lh(Z, q), onMouseLeave: uh(Z, q) }, T(_e, s.options, s)) : !q.hidden && T(Z.date, s.options, s));
              })
            )))
          )
        ))
      ),
      t.footer && M.createElement(r.Footer, { className: c[H.Footer], style: E?.[H.Footer], role: "status", "aria-live": "polite" }, t.footer)
    )
  );
}
function qi(e, t, n, r = e !== void 0) {
  const [o, a] = De(t), s = r ? e : o, i = we(
    (c) => {
      r || a(c), n?.(c);
    },
    [r, n]
  );
  return [s, i];
}
function xM({
  value: e,
  setSelected: t,
  setOpen: n,
  required: r,
  ...o
}) {
  return /* @__PURE__ */ f(
    jp,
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
function EM({
  draftRange: e,
  setDraftRange: t,
  setSelected: n,
  setOpen: r,
  required: o,
  disabled: a,
  ...s
}) {
  return /* @__PURE__ */ f(
    jp,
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
function ok(e) {
  const {
    mode: t = "single",
    captionLayout: n = "label",
    placeholder: r,
    disabled: o,
    required: a,
    disabledPicker: s,
    clearable: i = !1,
    clearLabel: c = "Clear date"
  } = e, [u, d] = M.useState(!1), p = t === "range", h = Object.prototype.hasOwnProperty.call(e, "value"), m = e, g = e, [v, y] = p ? qi(
    m.value,
    m.defaultValue,
    m.onChange,
    h
  ) : qi(
    g.value,
    g.defaultValue,
    g.onChange,
    h
  );
  let w = r;
  w || (t === "single" ? w = "dd/mm/yyyy" : w = "dd/mm/yyyy - dd/mm/yyyy");
  const b = p ? v : void 0, C = p ? void 0 : v, [S, x] = M.useState(b);
  M.useEffect(() => {
    p && !u && x(b);
  }, [p, u, b]);
  const E = p ? b?.from && b?.to ? `${pt(b.from, "dd/MM/yyyy")} – ${pt(b.to, "dd/MM/yyyy")}` : w : C ? pt(C, "dd/MM/yyyy") : w;
  let P;
  if (p) {
    const N = {
      navLayout: "around",
      disabled: o,
      setOpen: d,
      setSelected: y,
      required: a,
      captionLayout: n,
      defaultMonth: b?.from ? new Date(b.from) : Date.now()
    };
    P = /* @__PURE__ */ f(
      EM,
      {
        value: b,
        draftRange: S,
        setDraftRange: x,
        ...N
      }
    );
  } else {
    const N = {
      navLayout: "around",
      disabled: o,
      setOpen: d,
      setSelected: y,
      required: a,
      captionLayout: n,
      defaultMonth: C ? new Date(C) : Date.now()
    };
    P = /* @__PURE__ */ f(xM, { value: C, ...N });
  }
  const T = p ? !!(b?.from || b?.to) : !!C;
  return /* @__PURE__ */ A(Ds, { open: u, onOpenChange: d, children: [
    /* @__PURE__ */ f(Os, { children: /* @__PURE__ */ A("div", { className: "ui-date-control", children: [
      /* @__PURE__ */ A("div", { className: Y("ui-date-trigger", { disabled: s }), children: [
        /* @__PURE__ */ f("input", { name: "date-input", readOnly: !0, className: "ui-date-input", value: E }),
        /* @__PURE__ */ f("div", { className: "icon", children: /* @__PURE__ */ f(he, { name: "calendar", strokeWidth: 1.25, size: 17 }) })
      ] }),
      i && T ? /* @__PURE__ */ f(
        Le,
        {
          className: "date-clear-button",
          ariaLabel: c,
          quite: !0,
          icon: "x",
          iconOnly: !0,
          size: "S",
          onClick: (N) => {
            N?.preventDefault(), N?.stopPropagation(), p && x(void 0), y(void 0), d(!1);
          },
          children: c
        }
      ) : null
    ] }) }),
    /* @__PURE__ */ f(As, { className: "ui-date-popover", align: "start", children: P })
  ] });
}
function ak({ icon: e, tone: t = "accent", className: n }) {
  return /* @__PURE__ */ f(
    "span",
    {
      className: Y("ui-icon-badge", `ui-icon-badge--${t}`, n),
      "aria-hidden": "true",
      children: /* @__PURE__ */ f(he, { name: e })
    }
  );
}
function sk({ plain: e, className: t, children: n, ...r }) {
  return /* @__PURE__ */ f(
    "ul",
    {
      className: Y("ui-row-list", { "ui-row-list-plain": e }, t),
      ...r,
      children: n
    }
  );
}
function ik({
  leading: e,
  title: t,
  description: n,
  struck: r,
  className: o,
  children: a,
  ...s
}) {
  return /* @__PURE__ */ A("li", { className: Y("ui-row", { "ui-row-struck": r }, o), ...s, children: [
    e,
    /* @__PURE__ */ A("div", { className: "ui-row-main", children: [
      /* @__PURE__ */ f("strong", { children: t }),
      n && /* @__PURE__ */ f("span", { children: n })
    ] }),
    a
  ] });
}
function ck({ title: e, items: t, activeKey: n, onSelect: r, collapsible: o, className: a }) {
  const [s, i] = De(!1);
  return /* @__PURE__ */ A(
    "nav",
    {
      className: Y("ui-side-nav", { "ui-side-nav-collapsed": s }, a),
      "aria-label": e,
      children: [
        /* @__PURE__ */ f("p", { className: "ui-side-nav-title", children: e }),
        t.map(({ key: c, label: u, icon: d, href: p }) => {
          const h = c === n, m = {
            className: Y("ui-side-nav-item", { active: h }),
            "aria-current": h ? "page" : void 0,
            // The label is hidden when collapsed, so the name has to come from here.
            "aria-label": u,
            title: s ? u : void 0,
            onClick: () => r?.(c)
          }, g = /* @__PURE__ */ A(ve, { children: [
            /* @__PURE__ */ f(he, { name: d, size: "M" }),
            /* @__PURE__ */ f("span", { className: "ui-side-nav-label", children: u })
          ] });
          return p ? /* @__PURE__ */ f("a", { href: p, ...m, children: g }, c) : /* @__PURE__ */ f("button", { type: "button", ...m, children: g }, c);
        }),
        o && /* @__PURE__ */ f(
          Le,
          {
            className: "ui-side-nav-toggle",
            icon: s ? "chevronsRight" : "chevronsLeft",
            ariaLabel: s ? `Expand ${e} menu` : `Collapse ${e} menu`,
            "aria-expanded": !s,
            onClick: () => i((c) => !c),
            iconOnly: !0,
            quite: !0
          }
        )
      ]
    }
  );
}
function lk({ label: e, value: t, tone: n = "accent", children: r, className: o }) {
  return /* @__PURE__ */ A("div", { className: Y("ui-stat-card", `ui-stat-card--${n}`, o), children: [
    /* @__PURE__ */ f("span", { className: "ui-stat-card-label", children: e }),
    /* @__PURE__ */ f("strong", { className: "ui-stat-card-value", children: t }),
    r
  ] });
}
function uk({ className: e, currentPage: t, totalPages: n, onPageChange: r }) {
  const o = (a) => {
    a >= 1 && a <= n && r(a);
  };
  return /* @__PURE__ */ A("nav", { className: `pagination ${e || ""}`, "aria-label": "Pagination", children: [
    t === 1 ? null : /* @__PURE__ */ f(
      Le,
      {
        icon: "chevronLeft",
        ariaLabel: "Previous page",
        quite: !0,
        onClick: () => o(t - 1)
      }
    ),
    /* @__PURE__ */ A("span", { children: [
      "Page ",
      t,
      " of ",
      n
    ] }),
    t === n ? null : /* @__PURE__ */ f(
      Le,
      {
        icon: "chevronRight",
        ariaLabel: "Next page",
        quite: !0,
        onClick: () => o(t + 1)
      }
    )
  ] });
}
function qp() {
  const [e, t] = De(!1), n = we((o) => {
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
  Portal: MM,
  Trigger: kM,
  Value: RM,
  Icon: _M,
  Content: TM,
  Group: NM,
  Item: DM,
  Label: OM,
  Separator: Xi,
  ItemText: AM,
  ItemIndicator: IM,
  Viewport: FM
} = C0, Zi = M.forwardRef(({ children: e, className: t, ...n }, r) => /* @__PURE__ */ A(DM, { className: Y("select-item", t), ...n, ref: r, children: [
  /* @__PURE__ */ f(AM, { children: e }),
  /* @__PURE__ */ f(IM, { className: "select-item-indicator", children: /* @__PURE__ */ f(he, { name: "check", size: "S" }) })
] }));
function dk(e) {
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
    onOpenChange: p,
    onSelect: h
  } = e, m = "", g = M.useId(), [v, y] = M.useState(s), w = Pt(), { suppressInitialHighlight: b, handleOpenChange: C, releaseInitialHighlight: S } = qp(), x = Object.prototype.hasOwnProperty.call(e, "value"), E = x ? a ?? m : v ?? m, P = Ht(() => {
    const R = [];
    let F = [];
    return Array.isArray(t) ? Array.isArray(t[0]) ? F = t : F = [t] : Object.entries(t).forEach(([L, _]) => {
      R.push(L), F.push(_);
    }), { menuItems: F, groups: R };
  }, [t]), T = (R) => {
    x || y(R), h?.(R === m ? void 0 : R);
  }, N = (R) => {
    R.preventDefault(), R.stopPropagation(), x || y(m), h?.(void 0);
  }, O = () => {
    const R = P.menuItems.map((F, L) => P.groups[L] ? /* @__PURE__ */ A(M.Fragment, { children: [
      /* @__PURE__ */ A(NM, { children: [
        /* @__PURE__ */ f(OM, { className: "select-label", children: P.groups[L] }),
        F.map((_) => /* @__PURE__ */ f(
          Zi,
          {
            value: _.value,
            disabled: _.disabled,
            children: /* @__PURE__ */ A("div", { className: "item-content", children: [
              _.icon && /* @__PURE__ */ f(he, { name: _.icon, size: "XS" }),
              /* @__PURE__ */ f("span", { children: _.key })
            ] })
          },
          _.value
        ))
      ] }),
      L < P.groups.length - 1 && /* @__PURE__ */ f(Xi, { className: "select-separator" })
    ] }, `group-${P.groups[L]}`) : /* @__PURE__ */ A(M.Fragment, { children: [
      F.map((_) => /* @__PURE__ */ f(Zi, { value: _.value, disabled: _.disabled, children: /* @__PURE__ */ A("div", { className: "item-content", children: [
        _.icon && /* @__PURE__ */ f(he, { name: _.icon, size: "XS" }),
        /* @__PURE__ */ f("span", { children: _.key })
      ] }) }, _.value)),
      L < P.menuItems.length - 1 && /* @__PURE__ */ f(Xi, { className: "select-separator" })
    ] }, `group-${L}`));
    return /* @__PURE__ */ f(ve, { children: R });
  };
  return /* @__PURE__ */ A("div", { className: Y("ui-select", { [o]: o }), children: [
    n && /* @__PURE__ */ f("label", { className: "select-field-label", htmlFor: g, children: n }),
    /* @__PURE__ */ A(
      PM,
      {
        value: E,
        disabled: c,
        onOpenChange: (R) => {
          C(R), p?.(R);
        },
        onValueChange: T,
        children: [
          /* @__PURE__ */ A("div", { className: "select-control", children: [
            /* @__PURE__ */ A(kM, { id: g, className: "select-trigger", children: [
              /* @__PURE__ */ f(RM, { placeholder: r }),
              /* @__PURE__ */ f(_M, { className: "select-icon", children: /* @__PURE__ */ f(he, { name: "chevronDown", size: 15, color: "currentColor" }) })
            ] }),
            u && E ? /* @__PURE__ */ f(
              Le,
              {
                className: "select-clear-button",
                ariaLabel: d,
                quite: !0,
                icon: "x",
                iconOnly: !0,
                size: "S",
                onClick: N
              }
            ) : null
          ] }),
          /* @__PURE__ */ f(MM, { container: w, children: /* @__PURE__ */ f(
            TM,
            {
              side: i,
              className: Y("select-content", {
                "suppress-initial-highlight": b
              }),
              position: "popper",
              sideOffset: 4,
              onPointerMove: S,
              onKeyDown: S,
              children: /* @__PURE__ */ A(_d, { className: "ScrollAreaRoot", type: "auto", children: [
                /* @__PURE__ */ f(FM, { asChild: !0, children: /* @__PURE__ */ f(Td, { className: "select-viewport", children: P.menuItems.length > 0 ? O() : null }) }),
                /* @__PURE__ */ f(
                  Jo,
                  {
                    className: "ScrollAreaScrollbar",
                    orientation: "vertical",
                    children: /* @__PURE__ */ f(ea, { className: "ScrollAreaThumb" })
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
function fk({ className: e = "", width: t = "100%" }) {
  return /* @__PURE__ */ f(
    "div",
    {
      className: Y("ui-separator", { [e]: e }),
      style: { width: t }
    }
  );
}
function pk({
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
  const d = M.useId(), p = e ?? d;
  return /* @__PURE__ */ A(
    "div",
    {
      className: Y("ui-switch", `ui-switch-size--${a}`, o, {
        "ui-switch-disabled": c
      }),
      children: [
        /* @__PURE__ */ f(
          mf,
          {
            id: p,
            className: "ui-switch-root",
            name: t,
            "aria-label": r,
            checked: s,
            defaultChecked: i,
            disabled: c,
            onCheckedChange: u,
            children: /* @__PURE__ */ f(gf, { className: "ui-switch-thumb" })
          }
        ),
        n ? /* @__PURE__ */ f("label", { className: "ui-switch-label", htmlFor: p, children: n }) : null
      ]
    }
  );
}
function hk({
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
  const u = (d, p) => {
    if (p || !o) return;
    const h = i;
    let m = new Set(h);
    r ? m.has(d) ? m.delete(d) : m.add(d) : m = h.has(d) ? /* @__PURE__ */ new Set() : /* @__PURE__ */ new Set([d]), c(m), s && s(Array.from(m).map((g) => e[g]));
  };
  return /* @__PURE__ */ f(
    "div",
    {
      className: Y("ui-table-wrapper", n, {
        " disable-select": !o
      }),
      children: /* @__PURE__ */ A("table", { className: "ui-table", children: [
        /* @__PURE__ */ f("thead", { children: /* @__PURE__ */ f("tr", { children: t.map((d, p) => /* @__PURE__ */ f("th", { style: { width: d.width || "100%" }, children: /* @__PURE__ */ f("div", { children: d.header }) }, p)) }) }),
        /* @__PURE__ */ f("tbody", { children: e.map((d, p) => /* @__PURE__ */ f(
          "tr",
          {
            className: Y({
              disabled: d.disabled,
              selected: i.has(p)
            }),
            tabIndex: o && !d.disabled ? 0 : void 0,
            "aria-selected": o ? i.has(p) : void 0,
            "aria-disabled": d.disabled || void 0,
            onClick: () => u(p, d.disabled),
            onKeyDown: (h) => {
              const m = h.target === h.currentTarget;
              !o || !m || (h.key === "Enter" || h.key === " ") && (h.preventDefault(), u(p, d.disabled));
            },
            children: t.map((h, m) => /* @__PURE__ */ f("td", { children: /* @__PURE__ */ f("div", { children: a ? a(h.key, d) : String(d[h.key]) }) }, m))
          },
          p
        )) })
      ] })
    }
  );
}
function mk({ icon: e, label: t, color: n, size: r = "M", className: o }) {
  return /* @__PURE__ */ A(
    "div",
    {
      className: Y("ui-tag", {
        [`ui-tag-size--${r}`]: r,
        [o]: o
      }),
      style: {
        backgroundColor: n || "var(--gray-600)"
      },
      children: [
        e && /* @__PURE__ */ f(
          he,
          {
            className: Y("btn-icon"),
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
function vk({ text: e, size: t = "M", children: n, className: r = "" }) {
  return /* @__PURE__ */ f(
    "span",
    {
      className: Y("ui-text", {
        [r]: r,
        [`ui-text-size--${t}`]: t
      }),
      children: n || e
    }
  );
}
function gk({
  id: e,
  name: t,
  label: n,
  ariaLabel: r,
  placeholder: o,
  value: a,
  defaultValue: s,
  rows: i = 4,
  maxLength: c,
  errorMessage: u,
  className: d,
  disabled: p,
  ref: h,
  onChange: m,
  onBlur: g
}) {
  const v = M.useId(), y = e ?? v, w = `${y}-error`;
  return /* @__PURE__ */ A("div", { className: Y("textarea-container", d, { disabled: p }), children: [
    n && /* @__PURE__ */ f("label", { className: "textarea-label", htmlFor: y, children: n }),
    /* @__PURE__ */ f(
      "textarea",
      {
        ref: h,
        id: y,
        className: "textarea",
        name: t,
        rows: i,
        maxLength: c,
        placeholder: o,
        disabled: p,
        "aria-label": r,
        "aria-invalid": u ? !0 : void 0,
        "aria-describedby": u ? w : void 0,
        value: a,
        defaultValue: s,
        onChange: (b) => m?.(b.target.value),
        onBlur: (b) => g?.(b.target.value)
      }
    ),
    u && /* @__PURE__ */ f("span", { className: "error", id: w, role: "alert", children: u })
  ] });
}
function yk(e) {
  const { items: t, size: n = "M", disabled: r, className: o } = e, a = Y("ui-accordion", `ui-accordion-size--${n}`, o), s = t.map((i) => /* @__PURE__ */ A(
    lm,
    {
      className: "ui-accordion-item",
      value: i.value,
      disabled: i.disabled,
      children: [
        /* @__PURE__ */ f(um, { className: "ui-accordion-header", children: /* @__PURE__ */ A(dm, { className: "ui-accordion-trigger", children: [
          i.title,
          /* @__PURE__ */ f(
            he,
            {
              className: "ui-accordion-chevron",
              name: "chevronDown",
              color: "currentColor"
            }
          )
        ] }) }),
        /* @__PURE__ */ f(fm, { className: "ui-accordion-content", children: /* @__PURE__ */ f("div", { className: "ui-accordion-body", children: i.content }) })
      ]
    },
    i.value
  ));
  return e.multiple ? /* @__PURE__ */ f(
    Zs,
    {
      type: "multiple",
      className: a,
      value: e.value,
      defaultValue: e.defaultValue,
      disabled: r,
      onValueChange: e.onChange,
      children: s
    }
  ) : /* @__PURE__ */ f(
    Zs,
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
function bk({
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
  onCancel: p
}) {
  const h = Pt();
  return /* @__PURE__ */ A(Tv, { open: s, defaultOpen: i, onOpenChange: u, children: [
    n && /* @__PURE__ */ f(Nv, { asChild: !0, children: n }),
    /* @__PURE__ */ A(Dv, { container: h, children: [
      /* @__PURE__ */ f(Ov, { className: "ui-alert-dialog-overlay" }),
      /* @__PURE__ */ A(Av, { className: Y("ui-alert-dialog", c), children: [
        /* @__PURE__ */ f(Lv, { className: "ui-alert-dialog-title", children: e }),
        /* @__PURE__ */ f($v, { className: "ui-alert-dialog-description", children: t }),
        /* @__PURE__ */ A("div", { className: "ui-alert-dialog-footer", children: [
          /* @__PURE__ */ f(Fv, { asChild: !0, children: /* @__PURE__ */ f(Le, { outline: !0, label: o, onClick: p }) }),
          /* @__PURE__ */ f(Iv, { asChild: !0, children: /* @__PURE__ */ f(
            Le,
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
function wk({
  title: e,
  children: t,
  open: n,
  defaultOpen: r,
  disabled: o,
  className: a,
  onOpenChange: s
}) {
  return /* @__PURE__ */ A(
    ac,
    {
      className: Y("ui-collapsible", a),
      open: n,
      defaultOpen: r,
      disabled: o,
      onOpenChange: s,
      children: [
        /* @__PURE__ */ A(sc, { className: "ui-collapsible-trigger", children: [
          /* @__PURE__ */ f(he, { className: "ui-collapsible-chevron", name: "chevronRight", color: "currentColor" }),
          e
        ] }),
        /* @__PURE__ */ f(ic, { className: "ui-collapsible-content", children: t })
      ]
    }
  );
}
function Ck({ items: e, children: t, className: n, onSelect: r, onOpenChange: o }) {
  const a = Pt();
  return /* @__PURE__ */ A(pb, { onOpenChange: o, children: [
    /* @__PURE__ */ f(hb, { asChild: !0, children: t }),
    /* @__PURE__ */ f(mb, { container: a, children: /* @__PURE__ */ f(
      vb,
      {
        className: Y("ui-context-menu", "ui-floating", n),
        collisionPadding: 12,
        children: e.map((s, i) => s.type === "separator" ? /* @__PURE__ */ f(
          bb,
          {
            className: "ui-context-menu-separator"
          },
          i
        ) : s.type === "label" ? /* @__PURE__ */ f(
          gb,
          {
            className: "ui-context-menu-label",
            children: s.label
          },
          i
        ) : /* @__PURE__ */ A(
          yb,
          {
            className: Y("ui-context-menu-item", {
              "ui-context-menu-item--destructive": s.destructive
            }),
            disabled: s.disabled,
            onSelect: () => r?.(s.value),
            children: [
              s.icon && /* @__PURE__ */ f(he, { name: s.icon, size: "XS", color: "currentColor" }),
              s.label
            ]
          },
          s.value
        ))
      }
    ) })
  ] });
}
function Sk({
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
  const u = Pt();
  return /* @__PURE__ */ A(
    nw,
    {
      open: s,
      openDelay: o,
      closeDelay: a,
      onOpenChange: c,
      children: [
        /* @__PURE__ */ f(rw, { asChild: !0, children: t }),
        /* @__PURE__ */ f(ow, { container: u, children: /* @__PURE__ */ f(
          aw,
          {
            className: Y("ui-hover-card", "ui-floating", i),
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
function xk({
  value: e,
  max: t = 100,
  label: n,
  ariaLabel: r,
  showValue: o,
  size: a = "M",
  variant: s = "info",
  className: i
}) {
  const c = t > 0 ? t : 100, u = t > 0 ? t : 0, d = e === void 0 ? null : Math.min(Math.max(e, 0), u), p = d === null ? null : Math.round(d / c * 100);
  return /* @__PURE__ */ A(
    "div",
    {
      className: Y(
        "ui-progress",
        `ui-progress-size--${a}`,
        `ui-progress--${s}`,
        i
      ),
      children: [
        (n || o) && /* @__PURE__ */ A("div", { className: "ui-progress-header", children: [
          /* @__PURE__ */ f("span", { children: n }),
          o && p !== null && /* @__PURE__ */ A("span", { children: [
            p,
            "%"
          ] })
        ] }),
        /* @__PURE__ */ f(
          Mw,
          {
            className: "ui-progress-root",
            value: d,
            max: c,
            "aria-label": r ?? n ?? "Progress",
            children: /* @__PURE__ */ f(
              kw,
              {
                className: "ui-progress-indicator",
                style: p === null ? void 0 : { width: `${p}%` }
              }
            )
          }
        )
      ]
    }
  );
}
function Ek({
  children: e,
  height: t,
  maxHeight: n,
  horizontal: r,
  ariaLabel: o,
  className: a
}) {
  return /* @__PURE__ */ A(_d, { className: Y("ui-scroll-area", a), type: "auto", children: [
    /* @__PURE__ */ f(
      Td,
      {
        className: "ui-scroll-area-viewport",
        style: { height: t, maxHeight: n },
        tabIndex: 0,
        role: o ? "region" : void 0,
        "aria-label": o,
        children: e
      }
    ),
    /* @__PURE__ */ f(Jo, { className: "ui-scroll-area-bar", orientation: "vertical", children: /* @__PURE__ */ f(ea, { className: "ui-scroll-area-thumb" }) }),
    r && /* @__PURE__ */ f(Jo, { className: "ui-scroll-area-bar", orientation: "horizontal", children: /* @__PURE__ */ f(ea, { className: "ui-scroll-area-thumb" }) }),
    /* @__PURE__ */ f(Jw, {})
  ] });
}
function Yo({ width: e, height: t, className: n }) {
  return /* @__PURE__ */ f(
    "span",
    {
      "aria-hidden": "true",
      className: Y("ui-skeleton", n),
      style: { width: e, height: t }
    }
  );
}
const LM = { cards: 3, rows: 5, block: 1 };
function Pk({
  variant: e = "rows",
  count: t = LM[e],
  label: n = "Loading",
  className: r
}) {
  return /* @__PURE__ */ f(
    "div",
    {
      role: "status",
      "aria-label": n,
      className: Y("ui-skeleton-group", `ui-skeleton-group--${e}`, r),
      children: Array.from(
        { length: t },
        (o, a) => e === "cards" ? /* @__PURE__ */ A("div", { className: "ui-skeleton-card", children: [
          /* @__PURE__ */ f(Yo, { width: "60%" }),
          /* @__PURE__ */ f(Yo, { width: "40%", height: 24 })
        ] }, a) : /* @__PURE__ */ f(Yo, {}, a)
      )
    }
  );
}
function Mk({ message: e, onRetry: t, retryLabel: n = "Try again", className: r }) {
  return /* @__PURE__ */ A("div", { role: "alert", className: Y("ui-error-state", r), children: [
    /* @__PURE__ */ f("span", { children: e }),
    t && /* @__PURE__ */ f(Le, { outline: !0, size: "S", onClick: t, children: n })
  ] });
}
function kk({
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
  disabled: p,
  name: h,
  className: m,
  onChange: g,
  onChangeEnd: v
}) {
  const [y, w] = M.useState(t ?? [n]), b = e ?? y;
  return /* @__PURE__ */ A(
    "div",
    {
      className: Y("ui-slider", `ui-slider-size--${u}`, m, {
        "ui-slider-disabled": p,
        "ui-slider-vertical": d === "vertical"
      }),
      children: [
        (a || i) && /* @__PURE__ */ A("div", { className: "ui-slider-header", children: [
          /* @__PURE__ */ f("span", { children: a }),
          i && /* @__PURE__ */ f("span", { children: b.map(c).join(" – ") })
        ] }),
        /* @__PURE__ */ A(
          Xd,
          {
            className: "ui-slider-root",
            value: b,
            min: n,
            max: r,
            step: o,
            orientation: d,
            disabled: p,
            name: h,
            onValueChange: (C) => {
              w(C), g?.(C);
            },
            onValueCommit: v,
            children: [
              /* @__PURE__ */ f(tf, { className: "ui-slider-track", children: /* @__PURE__ */ f(nf, { className: "ui-slider-range" }) }),
              b.map((C, S) => /* @__PURE__ */ f(
                lf,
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
function Rk({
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
  return /* @__PURE__ */ A(
    gC,
    {
      className: Y("ui-toggle", `ui-toggle-size--${a}`, i),
      pressed: e,
      defaultPressed: t,
      "aria-label": r,
      disabled: s,
      onPressedChange: c,
      children: [
        o && /* @__PURE__ */ f(he, { name: o, size: a, color: "currentColor" }),
        n
      ]
    }
  );
}
function _k(e) {
  const { items: t, size: n = "M", orientation: r = "horizontal", ariaLabel: o, disabled: a, className: s } = e, i = {
    className: Y("ui-toggle-group", s),
    orientation: r,
    disabled: a,
    "aria-label": o
  }, c = t.map((u) => /* @__PURE__ */ A(
    Xf,
    {
      className: Y("ui-toggle", `ui-toggle-size--${n}`),
      value: u.value,
      "aria-label": u.ariaLabel,
      disabled: u.disabled,
      children: [
        u.icon && /* @__PURE__ */ f(he, { name: u.icon, size: n, color: "currentColor" }),
        u.label
      ]
    },
    u.value
  ));
  return e.multiple ? /* @__PURE__ */ f(
    kr,
    {
      type: "multiple",
      value: e.value,
      defaultValue: e.defaultValue,
      onValueChange: e.onChange,
      ...i,
      children: c
    }
  ) : /* @__PURE__ */ f(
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
function Tk({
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
  const d = Pt();
  return /* @__PURE__ */ f(LC, { delayDuration: o, children: /* @__PURE__ */ A($C, { open: a, defaultOpen: s, onOpenChange: c, children: [
    /* @__PURE__ */ f(WC, { asChild: !0, ...u, children: t }),
    /* @__PURE__ */ f(VC, { container: d, children: /* @__PURE__ */ A(
      BC,
      {
        className: Y("ui-tooltip", "ui-floating", i),
        side: n,
        align: r,
        sideOffset: 6,
        collisionPadding: 8,
        children: [
          e,
          /* @__PURE__ */ f(HC, { className: "ui-tooltip-arrow" })
        ]
      }
    ) })
  ] }) });
}
const $M = M.forwardRef(
  ({ children: e, className: t = "", ...n }, r) => {
    if (!e)
      return console.warn("Card component should have children"), null;
    Array.isArray(e) || (console.warn("Card component should have multiple children"), e = [e]);
    const o = e.find(
      (s) => M.isValidElement(s) && s.type.displayName === "CardHeader"
    ), a = e.find(
      (s) => M.isValidElement(s) && s.type.displayName === "CardContent"
    );
    return o || console.warn("Card component should have a CardHeader component as its child"), /* @__PURE__ */ A(
      "div",
      {
        className: Y("ui-card", {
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
function Xp({ children: e }) {
  return /* @__PURE__ */ f("div", { className: "ui-card-header", children: e });
}
Xp.displayName = "CardHeader";
function Zp({ children: e }) {
  return /* @__PURE__ */ f("div", { className: "ui-card-content", children: e });
}
Zp.displayName = "CardContent";
const Nk = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Card: $M,
  Content: Zp,
  Header: Xp
}, Symbol.toStringTag, { value: "Module" })), Qp = M.createContext(null);
function Jp() {
  const e = M.useContext(Qp);
  if (!e)
    throw new Error("Dropdown components must be used inside <Dropdown>");
  return e;
}
function WM({ open: e, onOpenChange: t, onSelect: n, children: r }) {
  const { suppressInitialHighlight: o, handleOpenChange: a, releaseInitialHighlight: s } = qp(), i = M.useMemo(
    () => ({ onSelect: n, suppressInitialHighlight: o, releaseInitialHighlight: s }),
    [n, s, o]
  );
  return /* @__PURE__ */ f(Qp.Provider, { value: i, children: /* @__PURE__ */ f(
    Yb,
    {
      open: e,
      onOpenChange: (c) => {
        a(c), t?.(c);
      },
      children: r
    }
  ) });
}
function VM({ children: e }) {
  return /* @__PURE__ */ f(Gb, { asChild: !0, className: "dropdown-trigger", children: e });
}
function BM({
  children: e,
  className: t,
  side: n = "bottom",
  align: r,
  sideOffset: o = 4
}) {
  const a = Pt(), { suppressInitialHighlight: s, releaseInitialHighlight: i } = Jp();
  return /* @__PURE__ */ f(Ub, { container: a, children: /* @__PURE__ */ f(
    zb,
    {
      className: Y("dropdown-content", t, {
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
function HM({ value: e, className: t, onSelect: n, ...r }) {
  const { onSelect: o } = Jp();
  return /* @__PURE__ */ f(
    Kb,
    {
      ...r,
      className: Y("dropdown-item", t),
      onSelect: (a) => {
        n?.(a), o?.(e);
      }
    }
  );
}
function YM({ className: e }) {
  return /* @__PURE__ */ f(jb, { className: Y("dropdown-separator", e) });
}
const Dk = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Content: BM,
  Dropdown: WM,
  Item: HM,
  Separator: YM,
  Trigger: VM
}, Symbol.toStringTag, { value: "Module" })), Ok = M.forwardRef(
  ({ children: e, className: t, rowSpan: n, colSpan: r, style: o }, a) => /* @__PURE__ */ f(
    "div",
    {
      ref: a,
      className: Y("ui-grid-item", t || ""),
      style: {
        ...o,
        gridColumn: r ? `span ${r}` : void 0,
        gridRow: n ? `span ${n}` : void 0
      },
      children: e
    }
  )
), Ak = ({
  children: e,
  className: t = "",
  type: n = "default",
  rGap: r,
  cGap: o
}) => /* @__PURE__ */ f(
  "div",
  {
    className: Y("ui-grid", { [t]: !!t }),
    style: { gridRowGap: r, gridColumnGap: o },
    children: e
  }
);
function GM(e, t) {
  return gp[e]?.value?.[t] || e;
}
const Ik = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getColorFromUITheme: GM
}, Symbol.toStringTag, { value: "Module" }));
export {
  yk as Accordion,
  bk as AlertDialog,
  QM as Avatar,
  Le as Button,
  Nk as Card,
  Zp as CardContent,
  Xp as CardHeader,
  $M as CardRoot,
  JM as Checkbox,
  wk as Collapsible,
  nk as ColorPicker,
  Ik as ColorUtils,
  rk as Container,
  Ck as ContextMenu,
  ok as DatePicker,
  XM as Dialog,
  fp as DialogContainer,
  rx as DialogRoot,
  Dk as Dropdown,
  BM as DropdownContent,
  HM as DropdownItem,
  WM as DropdownRoot,
  YM as DropdownSeparator,
  VM as DropdownTrigger,
  Mk as ErrorState,
  Ak as Grid,
  Ok as GridItem,
  Sk as HoverCard,
  he as Icon,
  ak as IconBadge,
  QS as Loader,
  uk as Pagination,
  ek as Popover,
  As as PopoverContent,
  Ds as PopoverRoot,
  Os as PopoverTrigger,
  xk as Progress,
  tk as Radio,
  Sx as RadioGroup,
  sk as RowList,
  ik as RowListItem,
  Ek as ScrollArea,
  dk as Select,
  fk as Separator,
  ck as SideNav,
  Yo as Skeleton,
  Pk as SkeletonGroup,
  kk as Slider,
  lk as StatCard,
  pk as Switch,
  hk as Table,
  xx as Tabs,
  mk as Tag,
  vk as Text,
  gk as TextArea,
  Ex as TextField,
  nx as ToastProvider,
  Rk as Toggle,
  _k as ToggleGroup,
  Tk as Tooltip,
  ZM as UIProvider,
  _s as useDialogContext,
  qM as useToast
};
