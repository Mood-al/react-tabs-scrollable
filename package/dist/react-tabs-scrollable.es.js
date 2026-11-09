import { jsx as b, jsxs as Q, Fragment as Ft } from "react/jsx-runtime";
import o from "react";
function $t(t) {
  return (1 + Math.sin(Math.PI * t - Math.PI / 2)) / 2;
}
function Ot(t, l, i, f = {}, u = () => {
}) {
  const {
    ease: v = $t,
    duration: d = 300
    // standard
  } = f;
  let _ = null;
  const g = l[t];
  let S = !1, w = null;
  const B = () => {
    S = !0, w !== null && (cancelAnimationFrame(w), w = null);
  }, F = ($) => {
    if (S) {
      u(new Error("Animation cancelled"));
      return;
    }
    _ === null && (_ = $);
    const C = Math.min(1, ($ - _) / d);
    if (l[t] = v(C) * (i - g) + g, C >= 1) {
      w = requestAnimationFrame(() => {
        w = null, S || u(null);
      });
      return;
    }
    w = requestAnimationFrame(F);
  };
  return g === i ? (u(new Error("Element already at target position")), B) : (w = requestAnimationFrame(F), B);
}
const it = (t, l = 166) => {
  let i;
  const f = (...u) => {
    const v = () => {
      t.apply(void 0, u);
    };
    clearTimeout(i), i = setTimeout(v, l);
  };
  return f.clear = () => {
    clearTimeout(i);
  }, f;
};
var Vt = !!(typeof window < "u" && window.document && window.document.createElement), M;
function ft() {
  if (M)
    return M;
  if (!Vt || !window.document.body)
    return "indeterminate";
  var t = window.document.createElement("div");
  return t.appendChild(document.createTextNode("ABCD")), t.dir = "rtl", t.style.fontSize = "14px", t.style.width = "4px", t.style.height = "1px", t.style.position = "absolute", t.style.top = "-1000px", t.style.overflow = "scroll", document.body.appendChild(t), M = "reverse", t.scrollLeft > 0 ? M = "default" : (t.scrollLeft = 2, t.scrollLeft < 2 && (M = "negative")), document.body.removeChild(t), M;
}
function zt(t, l) {
  var i = t.scrollLeft;
  if (l !== "rtl")
    return i;
  var f = ft();
  if (f === "indeterminate")
    return Number.NaN;
  switch (f) {
    case "negative":
      return t.scrollWidth - t.clientWidth + i;
    case "reverse":
      return t.scrollWidth - t.clientWidth - i;
  }
  return i;
}
function Pt(t) {
  return t && t.ownerDocument || document;
}
const at = o.forwardRef(
  ({
    hideNavBtnsOnMobile: t,
    disabled: l,
    onClick: i = () => null,
    children: f,
    navBtnStyle: u,
    className: v = "",
    navBtnContainerClassName: d,
    navBtnAs: _ = "button"
  }, g) => {
    const S = `rts___nav___btn___container ${t ? "display___md___none" : ""} ${d}`.trim();
    return /* @__PURE__ */ b("div", { className: S, children: /* @__PURE__ */ b(
      _,
      {
        ..._ === "button" ? {
          disabled: l,
          type: "button"
        } : {},
        className: `rts___btn rts___nav___btn ${v}`,
        onClick: i,
        style: u,
        dir: "ltr",
        "aria-hidden": "true",
        ref: g,
        children: f
      }
    ) });
  }
), jt = () => /* @__PURE__ */ Q(
  "svg",
  {
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: "feather feather-arrow-left rts___svg___icon",
    children: [
      /* @__PURE__ */ b("line", { x1: "19", y1: "12", x2: "5", y2: "12" }),
      /* @__PURE__ */ b("polyline", { points: "12 19 5 12 12 5" })
    ]
  }
), qt = () => /* @__PURE__ */ Q(
  "svg",
  {
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: "feather feather-arrow-right rts___svg___icon",
    children: [
      /* @__PURE__ */ b("line", { x1: "5", y1: "12", x2: "19", y2: "12" }),
      /* @__PURE__ */ b("polyline", { points: "12 5 19 12 12 19" })
    ]
  }
), ut = (t, l) => t === l ? t.firstChild : l && l.nextElementSibling ? l.nextElementSibling : t.firstChild, dt = (t, l) => t === l ? t.lastChild : l && l.previousElementSibling ? l.previousElementSibling : t.lastChild, j = (t, l, i) => {
  let f = !1, u = i(t, l);
  for (; u; ) {
    if (u === t.firstChild) {
      if (f)
        return;
      f = !0;
    }
    const v = u.disabled || u.getAttribute("aria-disabled") === "true";
    if (!u.hasAttribute("tabindex") || v)
      u = i(t, u);
    else {
      u.focus();
      return;
    }
  }
}, q = "left", K = "right", y = "scrollLeft", Yt = (t) => {
  const {
    children: l,
    activeTab: i,
    animationDuration: f = 300,
    navBtnCLickAnimationDuration: u = 300,
    selectedAnimationDuration: v = 300,
    isRTL: d = !1,
    didReachEnd: _ = () => null,
    didReachStart: g = () => null,
    onTabClick: S = () => null,
    hideNavBtnsOnMobile: w = !0,
    hideNavBtns: B = !1,
    tabsScrollAmount: F = 3,
    tabsContainerRef: $ = null,
    tabRef: C = null,
    mode: P = "",
    tabsContainerStyle: ht = {},
    navBtnStyle: mt = {},
    tabsUpperContainerStyle: bt = {},
    leftNavBtnClassName: vt = "",
    rightNavBtnClassName: pt = "",
    navBtnClassName: X = "",
    navBtnContainerClassName: _t = "",
    tabsUpperContainerClassName: wt = "",
    tabsContainerClassName: gt = "",
    leftNavBtnRef: St = null,
    rightNavBtnRef: Nt = null,
    showTabsScroll: yt = !1,
    navBtnAs: Ct = "button",
    action: Rt,
    rightBtnIcon: Bt = /* @__PURE__ */ b(qt, {}),
    leftBtnIcon: Wt = /* @__PURE__ */ b(jt, {}),
    getTabsBoundingClientRects: xt = () => null
  } = t, U = t.selectedAnimationDuration !== void 0 ? Number(t.selectedAnimationDuration) : Number(f), Z = t.navBtnCLickAnimationDuration !== void 0 ? Number(t.navBtnCLickAnimationDuration) : Number(f), W = o.useRef([]), a = o.useRef(null), x = o.useRef(null), O = o.useRef(!1), p = o.useRef(i);
  p.current = i;
  const tt = o.useRef(!0), et = o.useRef(d), V = o.useRef(0), [L, Lt] = o.useState({
    start: !1,
    end: !1
  }), T = o.useCallback(() => {
    x.current && (x.current(), x.current = null), O.current = !1;
  }, []), A = (e = p.current) => {
    var h;
    const n = a == null ? void 0 : a.current, r = (h = W.current) == null ? void 0 : h[e];
    let s, c;
    if (e == null)
      return console.error("react-tabs-scrollable : You have to add activeTab prop"), {};
    if (n) {
      const m = n.getBoundingClientRect();
      s = {
        top: m.top,
        right: m.right,
        bottom: m.bottom,
        left: m.left,
        width: m.width,
        height: m.height,
        x: m.x,
        y: m.y,
        scrollLeft: n.scrollLeft,
        clientWidth: n == null ? void 0 : n.clientWidth,
        scrollWidth: n == null ? void 0 : n.scrollWidth
      }, c = r == null ? void 0 : r.getBoundingClientRect();
    }
    return xt({ tabsContainerRects: s, tabRects: c }), { tabsContainerRects: s, tabRects: c };
  }, Tt = (e) => {
    const n = a.current;
    if (!n || !Number.isFinite(e))
      return 0;
    const r = Math.max(0, n.scrollWidth - n.clientWidth);
    return d && ft() === "negative" ? Math.max(-r, Math.min(0, e)) : Math.max(0, Math.min(r, e));
  }, k = (e = a) => {
    if (!e.current)
      return;
    const n = d ? zt(
      e.current,
      d ? "rtl" : "ltr"
    ) : e.current.scrollLeft, r = e.current.scrollWidth, s = e.current.clientWidth, c = Math.floor(n) > 1, h = Math.ceil(n) < r - s - 1, m = d ? h : c, E = d ? c : h;
    Lt((I) => I.start === m && I.end === E ? I : {
      start: m,
      end: E
    }), g(!c), _(!h);
  }, R = (e, n = 300, r = !0) => {
    const s = a.current;
    if (!s)
      return;
    const c = Tt(e);
    T();
    const h = s[y];
    if (!r || n <= 0 || Math.abs(h - c) < 1) {
      s[y] = c, k(a);
      return;
    }
    O.current = !0;
    const m = Ot(
      y,
      s,
      c,
      { duration: n },
      () => {
        x.current === m && (x.current = null), O.current = !1, k(a);
      }
    );
    O.current && (x.current = m);
  }, H = (e = p.current, n = !0, r) => {
    const s = a.current;
    if (!s)
      return;
    const { tabsContainerRects: c, tabRects: h } = A(e);
    if (!c || !h)
      return;
    const m = s.offsetWidth || c.clientWidth, E = m > 0 && c.width > 0 ? c.width / m : 1, I = h.width / E, st = (h[q] - c[q]) / E, It = (h[K] - c[K]) / E, ot = c.clientWidth / 2 - I / 2, Mt = c.clientWidth - I, lt = P === "scrollSelectedToCenter" || P === "scrollSelectedToCenterFromView" ? ot : P === "scrollSelectedToEnd" ? Mt : 0;
    if (P === "scrollSelectedToCenterFromView" && r) {
      r = !1;
      const z = c[y] + st - ot;
      R(z, U, n);
    } else if (h[q] < c[q]) {
      const z = c[y] + st - lt;
      R(z, U, n);
    } else if (h[K] > c[K]) {
      const z = c[y] + It + lt;
      R(z, U, n);
    }
  }, N = o.useRef({
    getTabsRects: A,
    updateNavBtnsState: k,
    scrollSelectedIntoView: H
  });
  N.current = {
    getTabsRects: A,
    updateNavBtnsState: k,
    scrollSelectedIntoView: H
  };
  const At = !!(L.start || L.end);
  o.useEffect(() => {
    a.current && (V.current = a.current.clientWidth);
  }, [At, B]), o.useEffect(() => {
    const e = a.current;
    if (!e)
      return;
    V.current = e.clientWidth;
    const n = it(() => {
      const s = a.current;
      if (!s)
        return;
      const c = s.clientWidth;
      N.current.getTabsRects(p.current), N.current.updateNavBtnsState(a), Math.abs(c - V.current) > 20 && (V.current = c, O.current || N.current.scrollSelectedIntoView(
        p.current,
        !0,
        !0
      ));
    }, 166);
    let r = null;
    return typeof ResizeObserver < "u" && (r = new ResizeObserver(() => {
      n();
    }), r.observe(e)), () => {
      n.clear(), r && r.disconnect();
    };
  }, [d]), o.useEffect(() => {
    const e = a.current;
    if (!e)
      return;
    const n = et.current !== d;
    if (n && (et.current = d, T(), e.scrollLeft = 0), k(a), tt.current || n) {
      tt.current = !1;
      const r = requestAnimationFrame(() => {
        a.current && (V.current = a.current.clientWidth, N.current.updateNavBtnsState(a), N.current.scrollSelectedIntoView(
          p.current,
          !0,
          !0
        ));
      });
      return () => cancelAnimationFrame(r);
    }
    H(i, !0, !0);
  }, [i, d]);
  const kt = o.Children.count(l);
  o.useEffect(() => {
    k(a);
  }, [kt]), o.useEffect(() => () => {
    T();
  }, [T]);
  const Dt = o.useCallback(
    (e, n) => {
      S(e, n), n === p.current && N.current.scrollSelectedIntoView(n, !0, !0);
    },
    [S]
  ), Y = o.useMemo(
    () => it(() => {
      N.current.updateNavBtnsState(a);
    }),
    []
  );
  o.useEffect(() => () => {
    Y.clear();
  }, [Y]);
  const G = (e, n = F) => {
    const { tabsContainerRects: r } = A(p.current);
    if (!r)
      return;
    const s = W.current[p.current] || W.current.find(Boolean), c = (s == null ? void 0 : s.clientWidth) || 120;
    R(
      r[y] + c * (Number(n) || 3),
      Z
    );
  }, J = (e, n = F) => {
    const { tabsContainerRects: r } = A(p.current);
    if (!r)
      return;
    const s = W.current[p.current] || W.current.find(Boolean), c = (s == null ? void 0 : s.clientWidth) || 120;
    R(
      r[y] - c * (Number(n) || 3),
      Z
    );
  }, Et = (e) => {
    const n = a.current, r = Pt(n).activeElement;
    if ((r == null ? void 0 : r.getAttribute("role")) !== "tab")
      return;
    let c = "ArrowLeft", h = "ArrowRight";
    switch (d && (c = "ArrowRight", h = "ArrowLeft"), e.key) {
      case c:
        e.preventDefault(), j(n, r, dt);
        break;
      case h:
        e.preventDefault(), j(n, r, ut);
        break;
      case "Home":
        e.preventDefault(), j(n, null, ut);
        break;
      case "End":
        e.preventDefault(), j(n, null, dt);
        break;
    }
  }, nt = () => {
    R(0);
  }, rt = () => {
    const { tabsContainerRects: e } = A(p.current);
    if (!e)
      return;
    const { scrollWidth: n } = e;
    R((d ? -1 : 1) * n);
  };
  o.useImperativeHandle(
    Rt,
    () => ({
      onLeftNavBtnClick: J,
      onRightNavBtnClick: G,
      goToStart: nt,
      goToEnd: rt
    }),
    [J, G, nt, rt]
  );
  const ct = {
    "aria-hidden": "true",
    hideNavBtnsOnMobile: w,
    navBtnStyle: mt,
    navBtnContainerClassName: _t,
    navBtnAs: Ct
  }, D = (() => {
    if (B)
      return null;
    let e = {};
    return !L.start && !L.end ? e = {
      end: null,
      start: null
    } : (e[d ? "end" : "start"] = /* @__PURE__ */ b(
      at,
      {
        disabled: !L[d ? "end" : "start"],
        onClick: J,
        ref: St,
        className: `${vt} ${X}`.trim(),
        ...ct,
        children: Wt
      }
    ), e[d ? "start" : "end"] = /* @__PURE__ */ b(
      at,
      {
        disabled: !L[d ? "start" : "end"],
        onClick: G,
        ref: Nt,
        className: `${pt} ${X}`.trim(),
        ...ct,
        children: Bt
      }
    ), e);
  })();
  return /* @__PURE__ */ Q(
    "div",
    {
      className: `rts___tabs___container ${wt}`.trim(),
      style: bt,
      children: [
        D == null ? void 0 : D.start,
        /* @__PURE__ */ b(
          "div",
          {
            ref: (e) => {
              a.current = e, $ && ($.current = e);
            },
            role: "tablist",
            "aria-label": "tabs",
            onKeyDown: Et,
            onScroll: Y,
            onTouchStart: T,
            onWheel: T,
            style: ht,
            className: `rts___tabs ${yt ? "" : "hide___rts___tabs___scroll"} ${gt}`.trim(),
            children: /* @__PURE__ */ b(o.Fragment, { children: o.Children.map(l, (e, n) => {
              if (!o.isValidElement(e))
                return null;
              const r = n === i;
              return o.cloneElement(e, {
                ref: (s) => {
                  W.current[n] = s, C && (Array.isArray(C.current) || (C.current = []), C.current[n] = s);
                },
                onClick: (s) => {
                  Dt(s, n), typeof e.props.onClick == "function" && e.props.onClick(s);
                },
                "data-index": n,
                role: "tab",
                "aria-selected": r ? "true" : "false",
                tabIndex: r ? "0" : "-1",
                selected: r,
                className: `rts___tab rts___btn ${e.props.className || ""}`.trim()
              });
            }) })
          }
        ),
        D == null ? void 0 : D.end
      ]
    }
  );
}, Gt = o.forwardRef(
  ({ className: t = "", selected: l, style: i, tabAs: f = "button", ...u }, v) => {
    const d = f, _ = {
      type: "button"
    }, g = `${t} ${l ? "rts___tab___selected" : ""}`.trim();
    return /* @__PURE__ */ b(
      d,
      {
        ...u,
        className: g,
        ref: v,
        style: { ...i || {} },
        ...f === "button" ? _ : {},
        children: u.children
      }
    );
  }
), Jt = ({
  activeTab: t,
  index: l,
  children: i,
  className: f = "",
  as: u = "div",
  style: v
}) => /* @__PURE__ */ b(Ft, { children: t == l && o.createElement(
  u,
  {
    className: f,
    style: v
  },
  i
) });
export {
  Gt as Tab,
  Jt as TabScreen,
  Yt as Tabs
};
//# sourceMappingURL=react-tabs-scrollable.es.js.map
