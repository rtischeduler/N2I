var Vf = Object.defineProperty, Kf = Object.defineProperties;
var eg = Object.getOwnPropertyDescriptors;
var En = Object.getOwnPropertySymbols;
var ta = Object.prototype.hasOwnProperty, na = Object.prototype.propertyIsEnumerable;
var ea = (e, t, n) => t in e ? Vf(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, p = (e, t) => {
  for (var n in t || (t = {}))
    ta.call(t, n) && ea(e, n, t[n]);
  if (En)
    for (var n of En(t))
      na.call(t, n) && ea(e, n, t[n]);
  return e;
}, D = (e, t) => Kf(e, eg(t));
var ia = (e, t) => {
  var n = {};
  for (var i in e)
    ta.call(e, i) && t.indexOf(i) < 0 && (n[i] = e[i]);
  if (e != null && En)
    for (var i of En(e))
      t.indexOf(i) < 0 && na.call(e, i) && (n[i] = e[i]);
  return n;
};
var kt = (e, t, n) => new Promise((i, r) => {
  var o = (c) => {
    try {
      a(n.next(c));
    } catch (u) {
      r(u);
    }
  }, s = (c) => {
    try {
      a(n.throw(c));
    } catch (u) {
      r(u);
    }
  }, a = (c) => c.done ? i(c.value) : Promise.resolve(c.value).then(o, s);
  a((n = n.apply(e, t)).next());
});
import { g as id, c as ra } from "./_commonjsHelpers-BgTTSxw9.js";
try {
  let e = typeof window != "undefined" ? window : typeof global != "undefined" ? global : typeof globalThis != "undefined" ? globalThis : typeof self != "undefined" ? self : {}, t = new e.Error().stack;
  t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "a8b9d322-7adf-458b-914e-47ac8a62f14f", e._sentryDebugIdIdentifier = "sentry-dbid-a8b9d322-7adf-458b-914e-47ac8a62f14f");
} catch (e) {
}
var tg = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
  return typeof e;
} : function(e) {
  return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
}, ng = window.device, A = {}, So = [];
window.device = A;
var Vt = window.document.documentElement, ig = window.navigator.userAgent.toLowerCase(), oa = ["googletv", "viera", "smarttv", "internet.tv", "netcast", "nettv", "appletv", "boxee", "kylo", "roku", "dlnadoc", "pov_tv", "hbbtv", "ce-html"];
A.macos = function() {
  return $("mac");
};
A.ios = function() {
  return A.iphone() || A.ipod() || A.ipad();
};
A.iphone = function() {
  return !A.windows() && $("iphone");
};
A.ipod = function() {
  return $("ipod");
};
A.ipad = function() {
  var e = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  return $("ipad") || e;
};
A.android = function() {
  return !A.windows() && $("android");
};
A.androidPhone = function() {
  return A.android() && $("mobile");
};
A.androidTablet = function() {
  return A.android() && !$("mobile");
};
A.blackberry = function() {
  return $("blackberry") || $("bb10");
};
A.blackberryPhone = function() {
  return A.blackberry() && !$("tablet");
};
A.blackberryTablet = function() {
  return A.blackberry() && $("tablet");
};
A.windows = function() {
  return $("windows");
};
A.windowsPhone = function() {
  return A.windows() && $("phone");
};
A.windowsTablet = function() {
  return A.windows() && $("touch") && !A.windowsPhone();
};
A.fxos = function() {
  return ($("(mobile") || $("(tablet")) && $(" rv:");
};
A.fxosPhone = function() {
  return A.fxos() && $("mobile");
};
A.fxosTablet = function() {
  return A.fxos() && $("tablet");
};
A.meego = function() {
  return $("meego");
};
A.cordova = function() {
  return window.cordova && location.protocol === "file:";
};
A.nodeWebkit = function() {
  return tg(window.process) === "object";
};
A.mobile = function() {
  return A.androidPhone() || A.iphone() || A.ipod() || A.windowsPhone() || A.blackberryPhone() || A.fxosPhone() || A.meego();
};
A.tablet = function() {
  return A.ipad() || A.androidTablet() || A.blackberryTablet() || A.windowsTablet() || A.fxosTablet();
};
A.desktop = function() {
  return !A.tablet() && !A.mobile();
};
A.television = function() {
  for (var e = 0; e < oa.length; ) {
    if ($(oa[e]))
      return !0;
    e++;
  }
  return !1;
};
A.portrait = function() {
  return screen.orientation && Object.prototype.hasOwnProperty.call(window, "onorientationchange") ? ps(screen.orientation.type, "portrait") : A.ios() && Object.prototype.hasOwnProperty.call(window, "orientation") ? Math.abs(window.orientation) !== 90 : window.innerHeight / window.innerWidth > 1;
};
A.landscape = function() {
  return screen.orientation && Object.prototype.hasOwnProperty.call(window, "onorientationchange") ? ps(screen.orientation.type, "landscape") : A.ios() && Object.prototype.hasOwnProperty.call(window, "orientation") ? Math.abs(window.orientation) === 90 : window.innerHeight / window.innerWidth < 1;
};
A.noConflict = function() {
  return window.device = ng, this;
};
function ps(e, t) {
  return e.indexOf(t) !== -1;
}
function $(e) {
  return ps(ig, e);
}
function rd(e) {
  return Vt.className.match(new RegExp(e, "i"));
}
function F(e) {
  var t = null;
  rd(e) || (t = Vt.className.replace(/^\s+|\s+$/g, ""), Vt.className = t + " " + e);
}
function sa(e) {
  rd(e) && (Vt.className = Vt.className.replace(" " + e, ""));
}
A.ios() ? A.ipad() ? F("ios ipad tablet") : A.iphone() ? F("ios iphone mobile") : A.ipod() && F("ios ipod mobile") : A.macos() ? F("macos desktop") : A.android() ? A.androidTablet() ? F("android tablet") : F("android mobile") : A.blackberry() ? A.blackberryTablet() ? F("blackberry tablet") : F("blackberry mobile") : A.windows() ? A.windowsTablet() ? F("windows tablet") : A.windowsPhone() ? F("windows mobile") : F("windows desktop") : A.fxos() ? A.fxosTablet() ? F("fxos tablet") : F("fxos mobile") : A.meego() ? F("meego mobile") : A.nodeWebkit() ? F("node-webkit") : A.television() ? F("television") : A.desktop() && F("desktop");
A.cordova() && F("cordova");
function $n() {
  A.landscape() ? (sa("portrait"), F("landscape"), aa("landscape")) : (sa("landscape"), F("portrait"), aa("portrait")), od();
}
function aa(e) {
  for (var t = 0; t < So.length; t++)
    So[t](e);
}
A.onChangeOrientation = function(e) {
  typeof e == "function" && So.push(e);
};
var Fn = "resize";
Object.prototype.hasOwnProperty.call(window, "onorientationchange") && (Fn = "orientationchange");
window.addEventListener ? window.addEventListener(Fn, $n, !1) : window.attachEvent ? window.attachEvent(Fn, $n) : window[Fn] = $n;
$n();
function hs(e) {
  for (var t = 0; t < e.length; t++)
    if (A[e[t]]())
      return e[t];
  return "unknown";
}
A.type = hs(["mobile", "tablet", "desktop"]);
A.os = hs(["ios", "iphone", "ipad", "ipod", "android", "blackberry", "macos", "windows", "fxos", "meego", "television"]);
function od() {
  A.orientation = hs(["portrait", "landscape"]);
}
od();
var xt = { exports: {} }, ca;
function rg() {
  if (ca) return xt.exports;
  ca = 1;
  function e(o) {
    return o === null ? "null" : typeof o == "undefined" ? "undefined" : typeof o == "object" ? Array.isArray(o) ? "array" : "object" : typeof o;
  }
  function t(o) {
    return e(o) === "object" ? i(o) : e(o) === "array" ? n(o) : o;
  }
  function n(o) {
    return o.map(t);
  }
  function i(o) {
    const s = {};
    for (const a in o)
      o.hasOwnProperty(a) && (s[a] = t(o[a]));
    return s;
  }
  function r(o, s = [], a = {}) {
    const c = {
      arrayBehaviour: a.arrayBehaviour || "replace"
      // Can be "merge" or "replace".
    }, u = s.map((l) => l || {}), d = o || {};
    for (let l = 0; l < u.length; l++) {
      const g = u[l], f = Object.keys(g);
      for (let h = 0; h < f.length; h++) {
        const m = f[h], M = g[m], I = e(M), y = e(d[m]);
        if (I === "object")
          if (y !== "undefined") {
            const w = y === "object" ? d[m] : {};
            d[m] = r({}, [w, i(M)], c);
          } else
            d[m] = i(M);
        else if (I === "array")
          if (y === "array") {
            const w = n(M);
            d[m] = c.arrayBehaviour === "merge" ? d[m].concat(w) : w;
          } else
            d[m] = n(M);
        else
          d[m] = M;
      }
    }
    return d;
  }
  return xt.exports = function(s, ...a) {
    return r(s, a);
  }, xt.exports.noMutate = function(...s) {
    return r({}, s);
  }, xt.exports.withOptions = function(s, a, c) {
    return r(s, a, c);
  }, xt.exports;
}
var og = rg();
const re = /* @__PURE__ */ id(og);
window.dbg || (window.dbg = console.debug.bind(console, "%cDBG", "color: green"));
window.info || (window.info = console.log.bind(console, "%cINFO", "color: blue"));
window.warn || (window.warn = console.warn.bind(console, "%cWARN", "color: orange"));
window.err || (window.err = console.error.bind(console, "%cERR", "color: red"));
function sg() {
  const e = new URLSearchParams(window.location.search), t = {};
  return e.forEach((n, i) => {
    t[i] = n || !0;
  }), t;
}
const ei = window.urlParams = sg();
function Kt(e) {
  var t;
  return e.startsWith("http") || e.startsWith("file") ? e : (((t = window.config) == null ? void 0 : t.frontendRootPath) || location.protocol + "//" + location.host + location.pathname.match(/.*\//)[0]) + e;
}
window.absoluteUrl = Kt;
function ag(e) {
  var t;
  return e.startsWith("http") ? e : (((t = window.config) == null ? void 0 : t.runnerRootPath) || location.protocol + "//" + location.host) + e;
}
window.absoluteRunnerUrl = ag;
function sd(e, t, n, i, r, o = !0) {
  const s = Kt(n), a = Array.prototype.slice.call(e.childNodes).find((c) => c.tagName && c.src && c.tagName.toLowerCase() == t && Kt(c.src) == s);
  return a ? (i && a.classList.add(...i), Promise.resolve(a)) : (dbg("import", t, n, "classes", i, r), new Promise(function(c, u) {
    const d = document.createElement(t);
    var l;
    function g() {
      clearTimeout(l), c(d);
    }
    function f(m) {
      l && (clearTimeout(l), l = void 0, err(t, s, "load error", m), e.removeChild(d), m instanceof Error ? u(m) : u(new Error(`${t}: failed to load ${s} (${m})`)));
    }
    if (d.onload = g, d.onerror = f, r)
      for (const [m, M] of Object.entries(r))
        d.setAttribute(m, M);
    i && d.classList.add(...i);
    let h;
    if (o)
      try {
        let m;
        [h, m] = ms("GET", s, void 0, void 0, "blob"), m.then((M) => {
          l && (d.src = URL.createObjectURL(M));
        }).catch(f);
      } catch (m) {
        err("failed to request using xhr (blob support?):", m), d.src = s;
      }
    else
      d.src = s;
    e.appendChild(d), l = setTimeout(function() {
      f("timeout"), h && !h.status && h.abort();
    }, config.importTimeout);
  }));
}
function cg(e) {
  const t = document.getElementById("n2i");
  return sd(t, "img", e, ["n2i-hidden"]).then(function(n) {
    t.removeChild(n);
  });
}
function Oe(e, t, n = config.importScriptAsBlob) {
  return sd(document.head, "script", e, void 0, t, n);
}
window.importScript = Oe;
function Me(e, t, n, i) {
  i = i || document;
  const r = Kt(n);
  return Array.prototype.slice.call(i.head.childNodes).find((s) => s.tagName && s.rel && s.href && s.tagName.toLowerCase() == "link" && s.rel == e && (!s.type || s.type == t) && Kt(s.href) == r) ? Promise.resolve() : (dbg("import link", e, t, n, "to", i), new Promise(function(s, a) {
    const c = document.createElement("link");
    c.rel = e, t && (c.type = t), c.href = r, i.head.appendChild(c), s();
  }));
}
window.importLink = Me;
function an(e, t) {
  var n;
  return (...i) => {
    clearTimeout(n), n = setTimeout(() => {
      e.apply(this, i);
    }, t);
  };
}
window.debounce = an;
function ad(e, t, n) {
  const {
    headers: i,
    data: r,
    responseType: o,
    timeout: s,
    withCredentials: a
  } = n, c = new XMLHttpRequest();
  return [c, new Promise((u, d) => {
    let l;
    c.open(e, t);
    const g = c.onerror = (f) => {
      clearTimeout(l), l = void 0;
      let h = new Error(`xhr: failed to load ${t} (${f})`);
      c.status == 429 && (h.retryDelay = c.getResponseHeader("Retry-After")), h.httpStatus = f == "timeout" ? 408 : c.status, d(h);
    };
    if (c.onload = () => {
      clearTimeout(l), l = void 0, c.status >= 200 && c.status < 300 ? u(c.response) : c.onerror(`http error ${c.status}`);
    }, o && (c.responseType = o), i)
      for (const f of Object.keys(i))
        c.setRequestHeader(f, i[f]);
    s && (l = setTimeout(function() {
      g("timeout"), c && !c.status && c.abort();
    }, s)), c.withCredentials = a != null ? a : !1, c.send(r);
  })];
}
window.request3 = ad;
function ms(e, t, n, i, r, o, s = !1) {
  return ad(e, t, { headers: n, data: i, responseType: r, timeout: o, withCredentials: s });
}
window.request2 = ms;
function ug(...e) {
  return ms(...e)[1];
}
window.request = ug;
function dg(e) {
  const t = new Uint8Array(e.length);
  for (let n = 0; n < e.length; n++) t[n] = e.charCodeAt(n);
  return t;
}
window.str2arr = dg;
const ut = {};
function _(e, t, n, i) {
  !i && config.timeEvents && ut[e] === void 0 && (ut[e] = 0, addEventListener(e + "_start", function(o) {
    dbg("event", e + "_start", o.detail), console.time(e + ut[e]);
  }), addEventListener(e + "_end", function(o) {
    dbg("event", e + "_end", o.detail), console.timeEnd(e + ut[e]++);
  }), addEventListener(e + "_fail", function(o) {
    dbg("event", e + "_fail", o.detail), console.timeEnd(e + ut[e]++);
  }), addEventListener(e, function(o) {
    const s = ut[e]++;
    dbg("event", e, o.detail), console.time(e + s), setTimeout(function() {
      console.timeEnd(e + s);
    }, 10);
  }));
  const r = e + (n ? "_" + n : "");
  dispatchEvent(new CustomEvent(r, { detail: t }));
}
window.dispatchCustomEvent = _;
function q(e, t) {
  return _(e, t, "start");
}
window.dispatchCustomEventStart = q;
function Q(e, t) {
  return _(e, t, "end");
}
window.dispatchCustomEventEnd = Q;
function lg(e, t) {
  return _(e, t, "fail");
}
window.dispatchCustomEventFail = lg;
function ne(e, t) {
  window.sentryCaptureException && (e instanceof Error || (warn("throwing a non-error object will result in a bad stack trace"), e = new Error(e)), t ? setTimeout(() => {
    ne(new Error(`${t}: ${e.message}`));
  }) : sentryCaptureException(e));
}
window.asyncThrow = window.n2iCaptureException = ne;
function cd(e, t) {
  return function(n) {
    e && err(e, n), ne(n, t);
  };
}
window.n2iCaptureExceptionHandler = cd;
function Mt() {
  var e;
  return config.width ? config.width / window.devicePixelRatio : window.innerWidth || config.fallbackOnScreenResolution && ((e = window.screen) == null ? void 0 : e.width);
}
function en() {
  var e;
  return config.height ? config.height / window.devicePixelRatio : window.innerHeight || config.fallbackOnScreenResolution && ((e = window.screen) == null ? void 0 : e.height);
}
function ud() {
  const e = document.getElementById("n2i");
  let t = 0;
  try {
    t = e.getClientRects()[0].height;
  } catch (n) {
  }
  if (config.safeAreaTop) {
    const n = getComputedStyle(document.documentElement), i = parseFloat(n.getPropertyValue("--safe-area-inset-top")) || 0;
    t = Math.max(t, i);
  }
  return t;
}
function dd() {
  const e = document.getElementById("n2i-footer");
  let t = 0;
  try {
    t = e.getClientRects()[0].height;
  } catch (n) {
  }
  if (config.safeAreaBottom) {
    const n = getComputedStyle(document.documentElement), i = parseFloat(n.getPropertyValue("--safe-area-inset-bottom")) || 0;
    t = Math.max(t, i);
  }
  return t;
}
function ld() {
  let e = config.sideOffset;
  return e > 0 && e < 1 && (e *= Mt()), e;
}
function Ft() {
  let e = Mt() - ld() * 2, t = en() - ud() - dd(), n;
  const i = config.naturalOrientation;
  if (i == "landscape" && e < t || i == "portrait" && e > t) {
    const l = e;
    e = t, t = l, n = 1;
  } else
    n = 0;
  const r = Math.min(Math.max(e / t, config.minAR), config.maxAR);
  e = Math.min(t * r, e), t = Math.min(e / r, t), e *= window.devicePixelRatio, t *= window.devicePixelRatio;
  const o = e, s = config.fixedSize, a = config.fixedDensity, c = s || config.minSize, u = s || config.maxSize;
  c && (e = Math.max(e, c), t = Math.max(e / r, c), e = t * r), u && (e = Math.min(e, u), t = Math.min(e / r, u), e = t * r), e = Math.round(e), t = Math.round(t);
  const d = a || Math.round(e / o * window.devicePixelRatio * 150);
  return { width: e, height: t, density: d, orientation: n };
}
function mt(e) {
  dbg("event", e), window.postMessage(e), window.parent !== window.self && window.parent.postMessage(e, "*");
}
window.n2iPostMessage = mt;
function ue(e, t, n, i, r) {
  let o = document.getElementById(n), s = !1;
  if (o || (o = document.createElement(t), n && (o.id = n), s = !0), i)
    for (const a of i)
      o.classList.add(a);
  return r && (o.innerText = r), s && e.appendChild(o), o;
}
window.n2iCreateHtmlElement = ue;
function fg(e) {
  if (!Object.keys(e).length) return "";
  let t = [];
  for (const n in e)
    t.push(encodeURIComponent(n) + "=" + encodeURIComponent(e[n]));
  return "?" + t.join("&");
}
window.queryEncode = fg;
function Gt(e, t, n = !1) {
  var r, o, s;
  (r = t.timestamp) != null || (t.timestamp = Date.now()), (o = t.runnerConfig) != null || (t.runnerConfig = config.runnerConfig), (s = t.campaignId) != null || (t.campaignId = config.campaignId);
  let i;
  typeof t == "object" && !Array.isArray(t) && t !== null ? i = t : i = { raw_event: t };
  try {
    BACKEND.sendEvent(e, i).catch(cd(!1, "sendEvent"));
  } catch (a) {
    n || info("Could not send event, sending later: ", a), _("n2i_sendevent_failed", a), setTimeout((c, u) => {
      Gt(c, u, !0);
    }, 1e3, e, i);
  }
}
window.sendEvent = Gt;
function gg(e) {
  var t, n, i, r, o, s, a, c, u, d, l, g, f, h, m, M, I;
  return {
    type: (t = e.changedTouches) != null && t[0] ? "touch" : "mouse",
    screenX: (o = (r = (i = (n = e.changedTouches) == null ? void 0 : n[0]) == null ? void 0 : i.screenX) != null ? r : e.screenX) != null ? o : void 0,
    screenY: (u = (c = (a = (s = e.changedTouches) == null ? void 0 : s[0]) == null ? void 0 : a.screenY) != null ? c : e.screenY) != null ? u : void 0,
    pageX: (f = (g = (l = (d = e.changedTouches) == null ? void 0 : d[0]) == null ? void 0 : l.pageX) != null ? g : e.pageX) != null ? f : void 0,
    pageY: (I = (M = (m = (h = e.changedTouches) == null ? void 0 : h[0]) == null ? void 0 : m.pageY) != null ? M : e.pageY) != null ? I : void 0
  };
}
window.getInputInformation = gg;
function Is(e, t) {
  function n(o, s) {
    const a = document.getElementById("n2i-canvas").getClientRects()[0];
    return o = (o - a.left) / (a.right - a.left), s = (s - a.top) / (a.bottom - a.top), [o, s];
  }
  function i(o, s) {
    const [a, c] = n(o, s), { minX: u, minY: d, maxX: l, maxY: g } = t;
    return a < u || a > l || c < d || c > g;
  }
  const r = e.changedTouches ? e.changedTouches[0] : e;
  return i(r.clientX, r.clientY) ? (info(`rejected input at ${r.clientX}x${r.clientY}`), e.stopImmediatePropagation(), !0) : !1;
}
function ua(e) {
  return new Promise((t) => setTimeout(t, e));
}
function pg(e, t, ...n) {
  return {
    timeout: setTimeout(e, ...n),
    interval: setInterval(e, t, ...n)
  };
}
function hg(e) {
  clearTimeout(e.timeout), clearInterval(e.interval);
}
function ti(e, t, ...n) {
  if (t <= 0)
    e(...n);
  else
    return setTimeout(e, t, ...n);
}
window.n2iSetTimeoutSyncIf0 = ti;
function cn(e) {
  try {
    const t = e();
    return Promise.resolve(t);
  } catch (t) {
    return Promise.reject(t);
  }
}
window.n2iPromisify = cn;
function mg(e, t) {
  const n = new URL(window.location.href);
  n.searchParams.set(e, t), window.history.replaceState({}, null, n.href);
}
window.n2iAddParamToLocation = mg;
function Ig(...e) {
  const t = new URL(window.location.href);
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    t.searchParams.has(i) && t.searchParams.delete(i);
  }
  window.history.replaceState({}, null, t.href);
}
window.n2iRemoveParamsFromLocation = Ig;
function da(e) {
  const t = window.open(e);
  if (!t || t.closed || typeof t.closed == "undefined") {
    warn("popup blocker detected");
    return;
  }
  return _("n2i_opened_window", { window: t, url: e }), t;
}
function jo(e, t) {
  let n = !1;
  switch (t) {
    case "disable":
      break;
    case "external":
      if (!da(e) && config.dialog.enabled) {
        const o = document.getElementById("n2i-dialog"), s = document.getElementById("n2i-dialog-ok"), a = document.getElementById("n2i-dialog-cancel");
        s.onclick = () => {
          da(e) || err("failed to open window from dialog"), a.onclick();
        }, o.classList.remove("n2i-hidden");
      }
      break;
    case "push":
      config.messageLevel = 100, n2iPageClosedReason = "navigating", window.location.href = e;
      break;
    case "replace":
      config.messageLevel = 100, n2iPageClosedReason = "navigating", window.location.replace(e);
      break;
    case "notify":
      _("n2i_open_url_notify", e);
      break;
    case "iframeWithHeader":
      n = !0;
    // fallthrough
    case "iframe":
      const r = new URL(e);
      location.protocol == "https:" && r.protocol == "http:" && (warn("cannot load HTTP iframe in HTTPS document, rewrite URL to HTTPS"), r.protocol = "https:"), n2iLoadIframe(r.href, n);
      break;
    default:
      err(`unknown url policy ${t}`);
      break;
  }
}
window.n2iOpenUrlWithPolicy = jo;
function fd(e, t) {
  if (typeof t == "object") {
    let n = !1;
    for (const [i, r] of t)
      if (new RegExp(i).exec(e)) {
        n = !0, jo(e, r);
        break;
      }
    n || err(`no matching pattern for url ${e}`);
  } else typeof t == "string" && jo(e, t);
}
window.n2iOpenUrlWithConfig = fd;
let la;
function Mg(e, t) {
  var i;
  const n = document.getElementById("n2i-toast");
  n.innerHTML = e;
  for (const r of n.style)
    n.style.removeProperty(r);
  if (t != null && t.style)
    for (const [r, o] of Object.entries(t.style))
      n.style[r] = o;
  n.classList.remove("n2i-hidden", "n2i-hidden-fadeout"), clearTimeout(la), la = setTimeout(() => {
    n.classList.add("n2i-hidden-fadeout");
  }, (i = t == null ? void 0 : t.duration) != null ? i : config.toastDuration);
}
window.n2iShowToast = Mg;
function gt(e, t) {
  return import(
    /* @vite-ignore */
    `${location.origin}${location.pathname}${e}`
  );
}
window.n2iImportModule = gt;
let tn = !0;
try {
  tn = window.self != window.top;
} catch (e) {
}
function gd(e, t) {
  return new URL(`scripts/by-version/${e}/`, t).href;
}
window.n2iGetCommonJsPath = gd;
const yg = {
  styles: [],
  domStyles: {},
  addons: [],
  player: null,
  lazyPlayerInit: !1,
  backend: null,
  adNetwork: null,
  adNetworkTest: !1,
  ad: {
    loadErrorFatal: !1,
    dismissedOnShowError: !0,
    popStateTimeout: 200
  },
  title: "PIP3D",
  favicon: null,
  console: !1,
  status: !1,
  width: 0,
  height: 0,
  preloadImages: [],
  preloadPip3dLibs: !0,
  beautifulTransition: !0,
  appAdditionalDelay: 0,
  appRestoreAdditionalDelay: 0,
  latency: 3,
  // legacy, use jitterBufferMax instead
  clientLatency: 1,
  // legacy, use jitterBufferMin instead
  downJitterSampleTime: -1,
  jitterBufferMin: -1,
  jitterBufferMax: -1,
  jitterBufferFactor: -1,
  jitterBufferTolerance: -1,
  workarounds: "",
  connectAudioAtFirstFrame: !1,
  audioTimeout: 1e4,
  pip3dConnectTimeout: 2e4,
  importTimeout: 1e4,
  importScriptAsBlob: !0,
  startApp: !0,
  hideUntilAppStarted: !1,
  hideUntilAppStartedTimeout: 0,
  hideUntilAppStartedEvent: "n2i_app_start_end",
  retryOnDisconnected: !1,
  retryOnDisconnectedReasons: [
    "invisibility"
  ],
  retryOnLoadError: !0,
  retryOnConnectionTimeout: !0,
  retryOnError: !0,
  retryOnTimeout: !1,
  retryOtherRunner: !0,
  closeOnDisconnected: !1,
  backOnDisconnected: !1,
  showMessages: !1,
  messageLevel: 10,
  disconnectedMessage: "Disconnected",
  inactivityDisconnectedMessage: "Disconnected because of inactivity",
  timeoutMessage: "Timeout",
  showReloadOnDisconnect: !0,
  showReloadOnVisible: !0,
  reloadMessage: "Play again",
  disableMotion: !0,
  urlOpen: "external",
  dataEventFallback: !1,
  clearUrlQuery: !1,
  clickOnConnectX: -1,
  clickOnConnectY: -1,
  clickOnConnectOrientation: -1,
  clickOnConnectDelay: 0,
  backupAtConnect: !1,
  backupAtConnectAfterInputs: 0,
  backupCustomPacketSplitSize: 3e4,
  appBackupsName: "appBackups",
  hideUIWhilePlaying: !1,
  sendPlayerEvents: !0,
  backOnPlaybackEnd: !1,
  drawDetectors: {},
  drawDetectorsThreshold: -1,
  initWidth: -1,
  initHeight: -1,
  initRotation: -1,
  initDensity: -1,
  maxRetry: 3,
  maxRetryBeforeConnected: 3,
  maxRetryOnError: 1,
  maxRetryDelay: 15e3,
  minRetryDelay: 500,
  resetRetryDelayAfter: 5e3,
  idleDelay: 1e3,
  idleInputOnly: !0,
  inactivityDisconnectDelay: 0,
  inactivityDisconnectDelay2: 0,
  invisibilityDisconnectDelay: 0,
  invisibilityDisconnectDelay2: 0,
  cancelInactivityOnInput: !1,
  pip3dJsFromFrontend: !1,
  a2hs: !0,
  a2hsRepeat: !1,
  a2hsEvents: {
    default: [
      "n2i_show_a2hs",
      "n2i_show_a2hs_from_url"
    ]
  },
  a2hsPromptIframe: !1,
  // absolute, or static url relative to imagesCommonBaseUrl
  a2hsPrivateUrlRegex: "^n2i://a2hs(/.+)?$",
  minAR: 0,
  maxAR: 99,
  postMessage: [],
  postMessage2: [],
  aliveInterval: 5e3,
  appByTitleId: [],
  duration: 0,
  autofitOnConnect: !1,
  autofitOnRestore: !1,
  menu: !1,
  menuButtons: {},
  menuFullscreenButton: !0,
  menuBackButton: !1,
  autoUnmute: !0,
  muteOnBlur: !1,
  apiKeyHeader: "X-API-KEY",
  compressUp: !1,
  cta: {
    enabled: !1,
    mode: "redirect",
    // redirect / overlay / auto
    events: ["n2i_disconnected"],
    url: "call-to-action/"
  },
  android: { cta: {} },
  ios: { cta: {} },
  deeplinksService: !1,
  offlineStream: {
    enabled: !1,
    webglVersion: 1048576,
    loop: !1
  },
  restrictFirstInput: {
    enabled: !1,
    minX: 0,
    minY: 0,
    maxX: 1,
    maxY: 1
  },
  maxFps: -1,
  getContainerOnInit: !0,
  keepLastFrameVisible: !1,
  reuseConnectionId: !1,
  // reuse connectionId during browser session
  reuseSessionIdOnRetry: !1,
  sendEvent: {},
  // sendEvent: object{map{list[]}}
  heartbeat: {
    enabled: !1,
    interval: 5e3,
    lastBreath: 3e4
  },
  countdown: {
    enabled: !1,
    color: "white",
    size: 1
  },
  api: {
    enabled: !0,
    mute: !0,
    back: !0,
    connect: !0,
    disconnect: !0,
    sendCustomPacket: !0,
    sendDeeplink: !0,
    startApp: !0,
    unloadIframe: !0,
    ads: !0
  },
  tutorial: {
    enabled: !1,
    startEvent: "n2i_pip3d_first_frame",
    steps: []
  },
  forcedNaturalOrientation: !1,
  invertNaturalOrientation: !1,
  waitOrientation: !0,
  graph: !1,
  infos: !1,
  networkQuality: {
    enabled: !0,
    keepVisible: !1,
    goodThreshold: 150,
    // in ms
    badThreshold: 300,
    // in ms
    throttleDelay: 3e3,
    // in ms
    gracePeriod: 1e4
    // in ms
  },
  disableRestore: !1,
  disableRestoreOnNavigate: !0,
  statusDataThrottling: 0,
  // in ms
  cropCanvas: {
    enabled: !1,
    minX: 0,
    minY: 0,
    maxX: 1,
    maxY: 1
  },
  pip3dSettings: {},
  pip3dAudioSettings: {},
  wakeLock: !0,
  shareMode: "open",
  facebook: !1,
  facebookUrlOpen: "push",
  footerStyle: {},
  connectionGlobalTimeout: 0,
  // in ms
  forwardBack: !1,
  preventExit: !1,
  iframe: {
    enabled: !1,
    closeOnDisconnected: !0,
    showBeforeLoaded: !1,
    header: {
      enabled: !1,
      height: 5,
      style: {
        background: "white",
        fontSize: "3vh"
      }
    }
  },
  waitVisible: !0,
  connectedEventKeys: [
    "pip3dLibsVersion",
    "newClient",
    "restored"
  ],
  storeClientId: tn,
  initValues: {},
  toastDuration: 2e3,
  sentry: {
    enabled: !1,
    env: "dev",
    dsn: "https://23e2954118f80d3d9f84667491a5a951@o990538.ingest.us.sentry.io/4509548295749632",
    tracesSampleRate: 1
  },
  newClient: {},
  returningClient: {},
  sideOffset: 0,
  setLocale: !1,
  a2hsForwardQueries: !1,
  waitValidWindowSize: !0,
  waitValidWindowSizeTimeout: 5e3,
  fallbackOnScreenResolution: !1,
  splash: !1,
  speedtest: {
    enabled: !1,
    maxJitter: 0,
    // maximal jitter to continue initialization
    maxDuration: 0,
    // max duration to interpret results
    ignoreErrors: !0,
    config: {
      downloadApiUrl: "/service/__down",
      uploadApiUrl: "/service/__up",
      latencyPercentile: 0.9,
      measurements: [
        { type: "latency", numPackets: 50 }
      ]
    }
  },
  customConfigKeys: [],
  dialog: {
    enabled: !0,
    message: "This will open an external window, continue?",
    buttonOk: "OK",
    buttonCancel: "Cancel"
  },
  forwardLogs: {
    enabled: !1,
    logLevel: 3
    // ERR: 0, WRN: 1, INFO: 2, DBG/LOG: 3
  },
  quotaBytes: -1,
  quotaMinSwaps: 60,
  titleIdFromPath: !0,
  safeAreaTop: !1,
  safeAreaBottom: !1,
  serviceWorker: !1,
  OneSignal: {
    enabled: !1,
    loadErrorFatal: !1,
    initConfig: {
      appId: ""
    }
  },
  appSuffixDelimiter: ".",
  miniapps: {
    enabled: !1
  }
}, fa = window.available_styles = {}, ga = window.available_addons = {}, pa = window.available_players = {}, ha = window.available_backends = {};
window.available_ad_networks = {};
const Ag = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEACAYAAABccqhmAAAA0GVYSWZJSSoACAAAAAoAAAEEAAEAAAAAAQAAAQEEAAEAAAAAAQAAAgEDAAMAAACGAAAAEgEDAAEAAAABAAAAGgEFAAEAAACMAAAAGwEFAAEAAACUAAAAKAEDAAEAAAACAAAAMQECAA0AAACcAAAAMgECABQAAACqAAAAaYcEAAEAAAC+AAAAAAAAAAgACAAIAEgAAAABAAAASAAAAAEAAABHSU1QIDIuMTAuMzYAADIwMjQ6MDI6MjggMTM6NTQ6NTkAAQABoAMAAQAAAAEAAAAAAAAAD7suFQAAAYNpQ0NQSUNDIHByb2ZpbGUAAHicfZE9SMNAHMVfU6UiFQc7iHTIUJ0siIo6ahWKUCHUCq06mFz6BU0akhQXR8G14ODHYtXBxVlXB1dBEPwAcXZwUnSREv+XFFrEeHDcj3f3HnfvAKFRYZrVNQtoum2mkwkxm1sVQ68QEEUYY5iWmWXMSVIKvuPrHgG+3sV5lv+5P0efmrcYEBCJZ5lh2sQbxFObtsF5nzjCSrJKfE48atIFiR+5rnj8xrnossAzI2YmPU8cIRaLHax0MCuZGvEkcUzVdMoXsh6rnLc4a5Uaa92TvzCc11eWuU4ziiQWsQQJIhTUUEYFNuK06qRYSNN+wsc/5PolcinkKoORYwFVaJBdP/gf/O7WKkyMe0nhBND94jgfw0BoF2jWHef72HGaJ0DwGbjS2/5qA5j5JL3e1mJHQP82cHHd1pQ94HIHGHwyZFN2pSBNoVAA3s/om3LAwC3Qu+b11trH6QOQoa5SN8DBITBSpOx1n3f3dPb275lWfz8Hz3LioThxJgAADXhpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+Cjx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IlhNUCBDb3JlIDQuNC4wLUV4aXYyIj4KIDxyZGY6UkRGIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyI+CiAgPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIKICAgIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIgogICAgeG1sbnM6c3RFdnQ9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZUV2ZW50IyIKICAgIHhtbG5zOmRjPSJodHRwOi8vcHVybC5vcmcvZGMvZWxlbWVudHMvMS4xLyIKICAgIHhtbG5zOkdJTVA9Imh0dHA6Ly93d3cuZ2ltcC5vcmcveG1wLyIKICAgIHhtbG5zOnRpZmY9Imh0dHA6Ly9ucy5hZG9iZS5jb20vdGlmZi8xLjAvIgogICAgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIgogICB4bXBNTTpEb2N1bWVudElEPSJnaW1wOmRvY2lkOmdpbXA6YjIzMTU1YWEtNjEyMy00NGMyLWE2OWQtODY0MGQ4YmNhYTYzIgogICB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjE2MGYyMDllLTc2MGEtNGU5OC1iZDE3LTRiZjUxMTBmYWJiZCIKICAgeG1wTU06T3JpZ2luYWxEb2N1bWVudElEPSJ4bXAuZGlkOmRjM2ZmYmI2LWI2MDItNGM0OC05NGI5LTU2ZTE0N2Y0YWFlYyIKICAgZGM6Rm9ybWF0PSJpbWFnZS9wbmciCiAgIEdJTVA6QVBJPSIyLjAiCiAgIEdJTVA6UGxhdGZvcm09IkxpbnV4IgogICBHSU1QOlRpbWVTdGFtcD0iMTcwOTEyNDg5OTM5MTMyNyIKICAgR0lNUDpWZXJzaW9uPSIyLjEwLjM2IgogICB0aWZmOk9yaWVudGF0aW9uPSIxIgogICB4bXA6Q3JlYXRvclRvb2w9IkdJTVAgMi4xMCIKICAgeG1wOk1ldGFkYXRhRGF0ZT0iMjAyNDowMjoyOFQxMzo1NDo1OSswMTowMCIKICAgeG1wOk1vZGlmeURhdGU9IjIwMjQ6MDI6MjhUMTM6NTQ6NTkrMDE6MDAiPgogICA8eG1wTU06SGlzdG9yeT4KICAgIDxyZGY6U2VxPgogICAgIDxyZGY6bGkKICAgICAgc3RFdnQ6YWN0aW9uPSJzYXZlZCIKICAgICAgc3RFdnQ6Y2hhbmdlZD0iLyIKICAgICAgc3RFdnQ6aW5zdGFuY2VJRD0ieG1wLmlpZDoxZmUwZGFiMy1iNjAwLTQyZTItYjFiZi04Zjc1MjRlZTVhYjQiCiAgICAgIHN0RXZ0OnNvZnR3YXJlQWdlbnQ9IkdpbXAgMi4xMCAoTGludXgpIgogICAgICBzdEV2dDp3aGVuPSIyMDI0LTAyLTI4VDEzOjU0OjU5KzAxOjAwIi8+CiAgICA8L3JkZjpTZXE+CiAgIDwveG1wTU06SGlzdG9yeT4KICA8L3JkZjpEZXNjcmlwdGlvbj4KIDwvcmRmOlJERj4KPC94OnhtcG1ldGE+CiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAKPD94cGFja2V0IGVuZD0idyI/Prhi3YkAAAAGYktHRAAAAAAAAPlDu38AAAAJcEhZcwAACxMAAAsTAQCanBgAAAAHdElNRQfoAhwMNjtnwQk9AAAVVUlEQVR42u2de5RX1XXHP3cGeQiCODwEAYlBMWh8RqJGrcTYldasVmurWKMx0RRT06DWqInGJK2NiX1JfIT4qit9GExjTWqMJigqoDgj4IDooHFAGF4CgyDPYZjTP84l2pH5nXN/z3Pv/X7WusslvzP3nrvP2fvufR77gBBCCCGEEEIIIYQQQgghhBBCCCGEEEIIIYQQQgghhBBCCCGEEEIIIUIjkgiCox44ATgWOCK+DgP6A4Pj/wJsAzbF/30LeCO+moGFwB6JUoh0MAq4GvhfYDNgSrzeBX4JfA04ROIVIjz6AZcCv42/1qZCVyfwFPB5oK/ELkRtGQBMBVZVUOl7ut4BvgMMUjMIUV32A74OtNdA8btfG4Br4zoJISrMGcDiABS/+9UCfEbNI0Rl6AvcA3QFqPx7ry7gh0AfNZcQ5WMs8FLAit/9mg+MU7PlC60DqAxnA/8NDCzy7zuBJmBu7KYvxQ4avgtsjdtt77qAUcB44EjgNOBE7FqCYtgMnAfMUhMKURwXAruK+ALvjI3GucABJTx/IHA+8FgJ9fhzNaMQyZlC8jn9dcCN8de83AwBvoUd9U+6duAKNacQyb78SZR/C3AddkFQpRkAfDMOH5IYAXkCQnjG/Enc7UeAkTWo5xjgFwnDgU+reYXomcPxX7+/DfhiAHX+CrDDs86bsJuRhBDd6IvdeeejSMuBowKq+3FAm2fdm9A6ASE+xD2eCrSYMHflHQq87vkO09TcQrzPmfit8FsMHFTE/euBU4GbgJ8DS7D7CDriqz3+t5/HZU6huPn/oZ5GoAv4lJpdCLuJZomH0iwj+WDfocDtFLdbcBXwA2B0wmeOAVZ63L8Z6KXmF3nneg9l2QpMSHDPYcB98de91GW9u4Dp2HUAScYEfAYGr1bzizwzEL8tvZcmuOclVGab8Ebg4gT1mOJxz/W8n5ZMiNxxg4eSPOx5r97AA1R+o8+9+O/9/x+P+12rbiDySD9gLe58fCM87tUfeJLq7fZ7AtjfczzAtWJwFUovJnLIpWWKkfersvLvvX7l6Qnc6HGvv1R3EHljpkMpVnt+Ge+ndvv+f+Tpnax33OfX6g4iT4zGvdnnOo/7XJxQYZcbB8CKhPe80KOeN+HeLDRC3ULkhWscCrEdd7bdodiReR8lXWESgv/S3vW4Fyc14N7gdJW6hcgLj1P6yP90HwVdu3btO6ZIWlpalnkagTs96vuo4x6PqluIPNAL946/cxz3GOXxRTXlwsMA7PBw4f/McY92oE7dQ2SdibhX3rkWx3y/kl/+7jQ2Ni71MAK3Ouo8CNjtuMcJ6h4i61zhUILZjr+vw73WfoUpM9hZCdcWZVdi2HmOe1ym7pFe5L75Md7x+1wPD2JUoQLGmNHlrrQxxuXiH4rNIlyIOSXKRsgAZN4AtDh+n+T4fUUF6766xLq1yADIAOSdsY7flzp+/4TjSz2mUhU3xowspW4e7zZW3UMGIOu4DvhoS/FXcnyJ76aThmUAcm8A3nP8PjLgdxtR4rsdoO4hA5B1Bjh+3+b4PeT98wNlAGQARGEKTZUZ7Fx5ob/t7fj7WuLK9ttRgmyEDEAm2C4RFO39CBkAdfIMs1UikAHIOhslgh5plwhkALLOMomgR1olAhkAdXIZRyEDkFlaJIIeWSoRyABknZckgh55USJIL5rD9aMem+57XwuCjMOQRthz9XrCGGMq2g5RVPD2pdR/Cza12B51EXkAWWYP8ILE8CHmSvllAPLCLyWCD/GYRKAQIC8cgs3qEykEgPjfRgFr1DXkAeSBVbiz4+SJ56X8MgB548cSwe/5kUSgECBv9I7DgGE5DwHWYvMJdqhLyAPIEx3AXRID06T88gDyygDs0uChOfUANgCH4U4UIuQBZJKtwD/m+P1vk/LLA9BYACwEJuTMA1gCHE/hDEhCHkAuxgKupPbpvKqJAaZI+WUAhGU2+ZoKuxP3CUhC5Io+wHyPMKvQ2XpdpsK4nu9R/2agn5pbYwDiwxwOvJnxMYBxjncUMgAiowZAaAxACCEDIISQARBCyAAIIWQAhBAyAEIIGQAhhAyAEEIGQAghAyCEkAEQQsgACCECoZdEIAp8HI4GJgGnA2OxeRCHxL9vjK+3sOclzMFmSdJRYUJ8gLTlAxgOfAt7EIpJeLUB38GeoiSESJEBOBCb4WhnEYrf/doN3A0MVvMLGYDwDcBfAKvLoPjdr3eAS9QFwu6covIyDjkhSDW4F/gqSigqAyADkEsDAPBb4Fxgu7pEOGgaUFSLs4FH0MyTDIDILecA90gMCgEUAqQnBFhhjBnjuP9KYHSCe14A/Mzj43QycCZwEjb78kjgAOwA41ZgDdACLABmAS+hdQgiQAMQ8ixAT9fKIp7T5nnvdby/oKg7o4HvJ7jXB6/V2HMbD1W3EzIARRqA1tbWlcU+q7m5+Xeez5neTU5DsWsHOih9+rEDuB+7qEkIGQDfq4rP3AEcHMvoQuyx4+Veh7AJ+IK6oAYBhQctLS3Ly3WvxsbGNxxF+gLXAHcBPwUaKvBKBwIPAQ9iT3QWGgTUIGAPrDLGHFLm564BRgTSDjOB87CDh0IGQAagWyVqaXyqxSzgj4Bd6pYKAcT7rKzgvVcH9J6T0DqEzHoARwOfA44FjgIGxtfuuBOuAF7D7lufC7wrD6CyX/8yeQGVWIdwKfDvUv/0G4A67CjvVcCJCf6uC3gBeBi7PHWDDEBwBqDNGDMq4XNW4ZeLYBMwHlgvE5BePgk0UZ454xnx/SplAIKeBszpOoQfS4XS6wFMwU4flXtjyQvAd4HfyAOojQdQrrp4PLMDGFfh8Y9UuNBpM1j/hF1FVoldZacCTwFPAxNz0gdMKBWp8jqE3tgcBSJF/APlXy1WKFPOQ8CwjIcAoaxEbKvAc11ZjtqAeoUA6eAi4L9q8Nx24JvYrDamSBmHHALkfR3CKcA8hQBhMxy4s0bPPigOOZ5Gu8wqRS3XIUzSGED4fAO/teJdzc3Nbxlj2Nc1efLk5yg+L90kYBHwJelrmQchjBldwXuPdBQpNH08BDgfuAN4DLuG5HXsWQgLgCeBadh1BaPUkpVhMHb9tiuGXJIwPlxQwvjAw0B/jQFkYhpyUbf26gdcjp1i7krYL5qAv8EmLRFl4mIPwS8otnNMnTr1+SKNwKvYxSQyAOk2AHsXA/UBbo7/v9QB5HbgltiYiBL5iUPY28rUSRYV0dCbYxdRBiC9BmAncBp2mXi5Z5JagbNCVq40zAIsAI6v1uhxFEWbgUFJwkzgn+Nxis4eZKxZgHCfv7cNK1WHLuBW7JFpJjTlSsMg4EeqPCA1qLm5+a2ERvQ67H7zoXLYUklUYR27BbumZD95AMnZRYFsLpVcxhpF0bvYrDK+/A74bDxKLA8gPR5AtfgP7IxBMJ5AGjyAmrWeMeZA7P4AX8bF5U/SR1Xsg8/H4YBCgARsrOXDjTGnxl5Gl+efDMNmnjlH/T0TrOhpXcnei2QLmW6MvUQZAE+CyChjjKnD7iP3oT924cgV0p/U0hYr+BiPvjE6NgRtnjp3HzBABsCPJaFUxBgzGFjsWbxX3NDflS6li5UrV65Jmowk7h+jWltbfYzAKOCmXMfXCfhb7BbgnphvjDmxmhVat27d+oMPPrhcI/4aBAxoELCK+Qi2AWOpbDaqTHgAzzl+P77aFRo+fPjQSifRELX58pfrXh65DfoDV8oDcFOPXZ45uNJWu0hL31WiIZUHEIYH0FaM2+94ritH4ZvY5eQ168Bp8AD2AI87BL2shuMCddhjrkSKKbfyx/d0JSg9HDhGIYAb11HSH6lx5+lX61hOlMSKCt7bNSj4aRkAN09hj5Qu5AU8U2MjMAS7ElDsI0QrcEUB1G9MBe/t8iwmygC46cBOqQVrSePGHofdvCSEL0fIAPgxHUc2n5kzZ74agBE4gRznmBOJqWkmobSdCzADuKCw/pkg3imKoueBM/xsRrZH4QNoC2eIUsPn7wD2lwfgx51uWUezAol7z4hzEIrAhyhq/Py+8gCS8QI2lXPNLHoSZs6c+erZZ599tDyAYD2Amsu/lh/iNDb8WdjkG4VoMcYcGUqF29vbNzU0NAyWAZABkAEoD0/jGPUPcaluDx1BBkAGQAYgIROxI+2F6r/RGNOQgs6YeQXMOyEbgLqUyrQReMJRpiHIirsPrRRCBsCDm7D7BApZ3j2hVfqkk046YurUqbPV9UQQ3knK6z8dmOIo02SMCS5HXxRFzwJnKgRQCKAxgOIZArxBga3CcZAdaseYB3xSBkAGQCFAcWwAvu3RAO0hVt4YczLwslREyAMonl7YDTgfT6MXIOQByAMojU7gr3Es6QzocAghgqEuI+8xB7tRyGWJ31aTC5GtEGAvw4HXSemAoFAIIA+gNNYBN3g0Rpe6pBDZMwAA9wOu1GB1URQtVtMLka0QYC9HAM049lkrFBAKAbLnAYBdGPQDj0bZpa4pFAJkk9uA1xxl+tQ6k7AQCgEqx0Rs9qB6hQJCIUC+PACwW4b/1aNxNquLCoUA2eRm7NqAQgxqamrSHn2hECCjnALMViggFALkzwMAeBG426ORdLafkAeQUfoDi4DD5AUIeQD58gAAtgGXAl0lNJQQmaMuR+86F7jHw1qvVrcQCgGyyf7AK8DhCgWEQoB8eQAA24HLPEIBWQChECCjvADc5Tba0TJ1D6EQQKGAEAoBMhgKfAH3wSJKHiIUAmSUF4EfuuQTRdHr6iZCIUB2Q4GF2CQiCgWEQoAchgKXeYQCHerGQiFAdkOBOxxlekdR9JJEJRQCZJM+2NOFJigUEAoB8scu4HKPUOA9iUooBMgm84B/cZQ5YM6cOZoVEAoBFAoIoRAgi6HAFR6hgJKHCIUAGcUng9AQiUkoBMgu+2MzCH20cCRgJD+hECCDbAe+HDdOgXaNlktUQiFANpkF3OcoM1ZiEgoBsstA4FVgdIEyncaYXhKVUAiQPbYAVzrK9IqiaIFEJeQBZJeHgckFzbjWBogUegAyAH4MwR4xVmj6b4cxpp9EJRIagE5gP4UAYbMBuMFRpt9FF130nEQlErJLIUB6wqWngUkKBUQZPYB2oEEeQPgYYAqw09HYayQqkYAdtXy4DEAy3gRudZQZITGJBLTLAKSL24HFDi9gj8QkPNkoA5AudgN/ReHTheqjKGqUqIQMQDaZBzzoKDNRYhIerJIBSCc3uqx3FEWbJKZ8E0XRM44iy2UA0uu6fcNRZrDElHs+5vi9pmdQah1A6QZ0LnBygTLKG5BvD8BV5Bgcg8ryAMKlC7iKwinEoiiKXpOoxD7oAJYqBEg3C4DpjjITJCaxD1piIyADkHJuBtY5XMFtElO+mDhx4ixHkcW1rqMMQHl4F7jeUab/0qVLl0tU+aGpqekUR5F5ta6jBqfKK8vZwKcKFdJmoRx1CPcA4PHAK/IAsoEBrqNwIlGiKFohUQlstimFABljHvBTR5kxElMuvv6umZ/ncRxAIwOQTq7HphUv1Dk6JKbM45r5+XUIlZQBKD9tuA8Z7R1F0bMSVa55MghPRe1QEQZgF3iMLDhooAHBrLr/Gymc5WcJcLQ8gOyyFbjJo6PokNFs4krxNSOUisoAVI6fAC87yuiQ0YwxZ86c1z2K/SwYb0VNVlFOw472FpJzlzFGhjg77r9xtPcC4ER5ADn5IGAPFSnYBlEULZaosmMDHL8/mKbKitI5BLvpY0ChQhoQzMTXfw9QX6DIjrg/BJMoRh5A5VkFfM+j83RKVKmn3vH7IyEpvzyA6tEHe8rwOEe5xcaYj0tcqfz6dwKFTok2wHHAopDqLQ+gOuwCrvUoJ+VPIcuWLWtzKD/Ab0JTfnkA1ecXwJ84ymhWIH1ff59in8EeLRcU6mjV5UrcJ8HURVG0TqJKjfK3ehSbG6LyywBUnzXA1zzKDX/ggQeaJK5UcJhHmZuDNWBqv5rwKHCeq5CmBoP/+u8E+jqKPQV8VgZAfJCh2FmBYY5ye4wx9RJXkMo/j8Lp4AE6sVl/Xg31PRQC1Ib1wFc9ytXHO8tEeJzsUWZ6yMovD6D2TAemeJRbZIw5RuIK5utvPHRnHTYpSHvI7yIPoLZMxb1jEOAYZRQORvnbPT+cV4eu/PIAwmAsMB84yFVQg4I1V/4XgVM8iv4K+Fwa3kkeQO1ZDlyCPWbM1QElrRrR3t6+yVP5NwFfSct7yQCEwRPAbQniT1FlGhoafE96vhxYmRqvRk0blDF+GLjAo6yWC1fX9fctei9+g7oyAGKf9MVuGjldRiAY5TeeejIfmwFqpwyAKIVB2CPGfHYGGmOM2rByyt/lGSa3A58AlqXR7RRhsRm7Y3CNXx+NuiSyirn9PvqxOw7blqXxPWUAwmQ58MeAzyrAOs0O1CzmJ475n07ru8oAhMsr2D3kG3w7bZyYQlRP+f8O+LdUv6+aPHg+BjwDHOxrOIwxx0lsiRV/Lo6j3btxN377OWQARMkcGRuBEZ7ltxhjBkps3sq/NoGBBXvoyxfxWLwlAyDKxQTsibK+x4trhsBP+V2pvLvzEHAFARztrTGAfPEadgvqy/59OyKKokUS3YeZNm3avDjeT6L8dwFfyoryywNIJ/2B/wT+NMHfdBpjekl0v7eM22I5JuHvgVuyJgt5AOljG3A+cEeCv+kVewNv5FzxF8Zf/STKvzv+6t+SSZlIn1LNJcA9OI4d2wfPGmPOVKzvZCNwISme55cByD7jsefNH5vw73IxSOiZuHNfzI89rbezLB+FAOlnKXZwcHpy3YiIosjMmDFjQQYVf0fs7hej/PdiN/a8re4l0sS52MNITZHXQpNysCfwFvv+G/BI1y5EyAyKvYGuEhRhZ2tr68oUKf3yEt517/U49uhuITLB6UBLGRRjS2Nj49IAlX42dj6+1PdbB0xWdxFZpA9wTezamjJdbTVU+rYyvsdu4E48krEKkYWw4HvYNQSmAteqyZMnP1suRe/q6toDLAQ6KlTfp4Cj1C1E3hiJ3cVWKUMQ+vUc8AfqBiLvDMGubFuXA6Xvir/4Z6nZhfj/9AW+jN1glDXF347duXesmlkIN0cBt1PaOoIQrgXAVcCBalIhklMP/CF262trSpR+CfBtbOIUIUQZmQB8HXteweZAFH4LduHOVcBH1UTFo81AIgl1sUE4GXtO3jHYzUgHVPCZu7H7HRYB84C5QDMZSsohAyDSziGx+z0em1tvBDAcGAoMA3pj9+DXYdckALwHdAK7sNtu915t2Bz7y4G3sKsZOyRiIYQQQgghhBBCCCGEEEIIIYQQQojC/B98ZnRQgtQBnwAAAABJRU5ErkJggg==";
var Gn = { exports: {} }, wg = Gn.exports, ma;
function Eg() {
  return ma || (ma = 1, function(e) {
    (function(t, n, i) {
      e.exports ? e.exports = i() : n[t] = i();
    })("urljoin", wg, function() {
      function t(n) {
        var i = [];
        if (n.length === 0)
          return "";
        if (typeof n[0] != "string")
          throw new TypeError("Url must be a string. Received " + n[0]);
        if (n[0].match(/^[^/:]+:\/*$/) && n.length > 1) {
          var r = n.shift();
          n[0] = r + n[0];
        }
        n[0].match(/^file:\/\/\//) ? n[0] = n[0].replace(/^([^/:]+):\/*/, "$1:///") : n[0] = n[0].replace(/^([^/:]+):\/*/, "$1://");
        for (var o = 0; o < n.length; o++) {
          var s = n[o];
          if (typeof s != "string")
            throw new TypeError("Url must be a string. Received " + s);
          s !== "" && (o > 0 && (s = s.replace(/^[\/]+/, "")), o < n.length - 1 ? s = s.replace(/[\/]+$/, "") : s = s.replace(/[\/]+$/, "/"), i.push(s));
        }
        var a = i.join("/");
        a = a.replace(/\/(\?|&|#[^!])/g, "$1");
        var c = a.split("?");
        return a = c.shift() + (c.length > 0 ? "?" : "") + c.join("&"), a;
      }
      return function() {
        var n;
        return typeof arguments[0] == "object" ? n = arguments[0] : n = [].slice.call(arguments), t(n);
      };
    });
  }(Gn)), Gn.exports;
}
var Cg = Eg();
const Hi = /* @__PURE__ */ id(Cg);
let Ht, ni;
function V(e, t) {
  return function(...n) {
    t || dbg.apply(null, ["pip3d event", e].concat(n)), dispatchCustomEvent(e, n, null, t);
  };
}
const R = {
  onInitializing: V("n2i_pip3d_initializing"),
  onConnected: V("n2i_pip3d_connected"),
  onDisconnected: V("n2i_pip3d_disconnected"),
  onError: V("n2i_pip3d_error"),
  onNotice: V("n2i_pip3d_notice"),
  onCustomPacket: V("n2i_pip3d_custom_packet"),
  onDisplayInfoUpdate: V("n2i_pip3d_display_info_update"),
  onViewportChanged: V("n2i_pip3d_viewport_changed"),
  onStatus: V("n2i_pip3d_status", !0),
  onBack: V("n2i_pip3d_back"),
  onNewFrame: V("n2i_pip3d_frame", !0),
  onInput: V("n2i_pip3d_input", !0),
  onAppConfig: V("n2i_pip3d_app_config", !0),
  onDrawDetected: function(e, t) {
    info(`draw detector: ${e} ${t}`);
    const n = "n2i_pip3d_draw_" + e;
    t ? dispatchCustomEventStart(n) : dispatchCustomEventEnd(n);
  },
  isSsl: location.protocol == "https:",
  host: location.host
};
function pd(e, t) {
  const n = new URL(t);
  e.host = n.host, e.isSsl = n.protocol == "https:", e.rootpath = n.pathname + "/", e.locateFile = function(i, r) {
    return i.endsWith(".mem") ? (e.isSsl ? "https://" : "http://") + e.host + e.rootpath + i : r + i;
  };
}
let dt;
function ii(e) {
  const { path: t, fallbackPath: n, pip3dLibsVersion: i } = e;
  if (dt) return dt.finally(() => ii(e));
  const r = [];
  return Fe && (i != null && i.endsWith(Fe)) ? dbg("pip3d libs already loaded") : Fe && i && (warn(`pip3d loaded libs ${Fe} mismatch ${i}`), Id()), window.PIP3DModule === void 0 && r.push(Oe(Hi(t, "libpip3d_client.js")).then(function(o) {
    Hn = o;
  })), window.PIP3D === void 0 && r.push(Oe(Hi(t, "pip3d_final.js")).then(function(o) {
    Wn = o;
  })), window.PIP3D_AUDIO === void 0 && r.push(Oe(Hi(t, "pip3d_audio_final.js")).then(function(o) {
    Zn = o;
  })), dt = Promise.allSettled(r).then((o) => {
    for (const s of o)
      if (s.status != "fulfilled")
        throw s.reason;
  }).then(() => {
    Fe = i != null ? i : "unknown";
  }).catch((o) => {
    if (err(`failed to get pip3d libraries from path ${t}`), dt = void 0, n)
      return info(`retrying from path ${n}`), ii({
        path: n,
        pip3dLibsVersion: i
      });
    throw o;
  }).then(() => {
    const o = Object.assign({}, R, config.pip3dSettings);
    return config.pip3dJsFromFrontend || pd(o, t), hd(o);
  }).catch((o) => {
    throw err("failed to load pip3d", o), o;
  }).finally(() => {
    dt = void 0;
  }), dt;
}
function Tg() {
  return R.compressUp = config.compressUp, R.workarounds = config.workarounds, R.disableMotion = config.disableMotion, R.imgWorkers = config.imgWorkers, R.quotaBytes = config.quotaBytes, R.quotaMinSwaps = config.quotaMinSwaps, config.initHeight >= 0 && (R.height = config.initHeight), config.initWidth >= 0 && (R.width = config.initWidth), config.initRotation >= 0 && (R.rotation = config.initRotation), config.initDensity >= 0 && (R.density = config.initDensity), R.drawDetectors = config.drawDetectors, config.drawDetectorsThreshold >= 0 && (R.drawDetectorsThreshold = config.drawDetectorsThreshold), config.maxFps >= 0 && (R.maxFps = config.maxFps), config.clientLatency >= 0 && (R.clientLatency = config.clientLatency * 1e3 / 60), config.latency && (R.latency = config.latency * 1e3 / 60), config.downJitterSampleTime >= 0 && (R.downJitterSampleTime = config.downJitterSampleTime), config.jitterBufferMin >= 0 && (R.jitterBufferMin = config.jitterBufferMin * 1e3 / 60), config.jitterBufferMax >= 0 && (R.jitterBufferMax = config.jitterBufferMax * 1e3 / 60), config.jitterBufferFactor >= 0 && (R.jitterBufferFactor = config.jitterBufferFactor), config.jitterBufferTolerance >= 0 && (R.jitterBufferTolerance = config.jitterBufferTolerance * 1e3 / 60), new Promise(function(e, t) {
    function n(s) {
      if (info(`pip3d disconnected (${s.type})`), window.pip3d_ctx = void 0, window.PIP3D_AUDIO !== void 0 && PIP3D_AUDIO.stop2(), !config.preloadPip3dLibs) {
        let a = !0;
        window.PIP3D && PIP3D.unload && (md(), a = !1), a && Id();
      }
      if (Ht) {
        const a = new Error(s.detail ? s.detail[0] : "unknow error during connection");
        a.event = s, Ht(a);
      } else ni && ni();
    }
    addEventListener("n2i_pip3d_connection_timeout", n), addEventListener("n2i_pip3d_load_error", n), addEventListener("n2i_pip3d_disconnected", n), addEventListener("n2i_pip3d_error", n);
    let i, r, o;
    addEventListener("n2i_pip3d_status", function(s) {
      var c;
      dispatchCustomEvent("n2i_status", s.detail, null, !0);
      const a = s.detail[1];
      if (a && (dispatchCustomEvent("n2i_status_data", a, null, !0), config.statusDataThrottling)) {
        const u = ["downJitterMs", "jitterBufferExpMs", "jitterBufferMs", "maxNetworkDelayMs"];
        if (o = o != null ? o : {}, a.networkStatus)
          for (const g of u)
            o[g] = Math.max((c = o[g]) != null ? c : -1, a.networkStatus[g]);
        const d = Date.now(), l = i ? i + config.statusDataThrottling : d;
        clearTimeout(r), r = ti(() => {
          a.networkStatus = o, o = void 0, dispatchCustomEvent("n2i_status_data_throttled", a, null, !0), i = l;
        }, l - d);
      }
    }), window.PIP3D ? hd(R) : config.preloadPip3dLibs && config.pip3dLibsVersion && config.imagesCommonBaseUrl && (info("preloading pip3d libs", config.pip3dLibsVersion), ii({
      path: gd(config.pip3dLibsVersion, config.imagesCommonBaseUrl),
      pip3dLibsVersion: config.pip3dLibsVersion
    })), e();
  });
}
let ri = !1;
function hd(e) {
  return kt(this, null, function* () {
    if (!ri) {
      dispatchCustomEventStart("n2i_pip3d_load");
      try {
        yield PIP3D.load(() => {
        }, e), info("pip3d loaded"), ri = !0, dispatchCustomEventEnd("n2i_pip3d_load");
      } catch (t) {
        throw dispatchCustomEventFail("n2i_pip3d_load"), t;
      }
    }
  });
}
function md() {
  if (ri) {
    dispatchCustomEventStart("n2i_pip3d_unload");
    try {
      PIP3D.unload(), info("pip3d unloaded"), dispatchCustomEventEnd("n2i_pip3d_unload");
    } catch (e) {
      dispatchCustomEventFail("n2i_pip3d_unload");
    }
    ri = !1;
  }
}
function Ia(e) {
  var r;
  const t = (r = e.iceServer) != null ? r : config.iceServer, n = t ? "stun:" + t + ":3478,turn:" + t + ":3478" : config.iceServers ? config.iceServers : void 0;
  info(`connecting audio iceServers=${n}`);
  const i = p(p(D(p({}, config.pip3dAudioSettings), {
    stateCb: V("n2i_pip3d_audio_state")
  }), config.autoUnmute && { unmuteCb: V("n2i_pip3d_audio_unmute") }), config.autoUnmuteElementId && { autoUnmuteElement: document.getElementById(config.autoUnmuteElementId) });
  return e.staticAudio ? i.staticUrl = e.audioURL : (i.signalingUrl = e.audioURL, i.iceServers = n, i.connectTimeout = config.audioTimeout), PIP3D_AUDIO.start2(i).catch(function(o) {
    throw err("failed to connect audio", o), ne(o), o;
  });
}
let Hn, Wn, Zn, Fe;
function Id() {
  Fe && (Hn && (document.head.removeChild(Hn), Hn = void 0, PIP3DModule = void 0), Wn && (window.PIP3D && md(), document.head.removeChild(Wn), Wn = void 0, PIP3D = void 0), Zn && (document.head.removeChild(Zn), Zn = void 0, PIP3D_AUDIO = void 0), Fe = void 0);
}
function Md(e, t) {
  Object.assign(t, config.pip3dSettings);
  const n = Object.assign({}, R);
  return new Promise(function(i, r) {
    var s;
    const o = (s = e.CDN_STATIC_BASE_URL) != null ? s : e.STATIC_BASE_URL;
    ii({
      path: o,
      fallbackPath: e.CDN_STATIC_BASE_URL ? e.STATIC_BASE_URL : void 0,
      pip3dLibsVersion: e.pip3dLibsVersion
    }).then(() => {
      if (window.CustomPacketTypes = PIP3D.CustomPacketTypes, config.autofit && !config.clickOnConnect || config.autofitOnConnect && !e.restored) {
        const u = Ft();
        n.width = u.width, n.height = u.height, n.rotation = u.orientation, n.density = u.density;
      }
      n.canvas = document.getElementById("n2i-canvas"), e.MAX_FPS && (n.maxFps = e.MAX_FPS);
      const a = n.onConnected, c = setTimeout(() => {
        dispatchCustomEvent("n2i_pip3d_connection_timeout", ["pip3d connection timeout"]);
      }, config.pip3dConnectTimeout);
      if (n.onConnected = function(u) {
        info("pip3d connected"), clearTimeout(c), Ht = void 0, i(u.ctx), a(u);
      }, Object.assign(n, t), config.pip3dJsFromFrontend || pd(n, o), dbg("pip3d settings", n), PIP3D.start(e, n), config.connectAudioAtFirstFrame) {
        const u = function() {
          removeEventListener("n2i_pip3d_first_frame", u), Ia(e);
        };
        addEventListener("n2i_pip3d_first_frame", u);
      } else e.audioURL && Ia(e);
      Ht = function(u) {
        clearTimeout(c), Ht = void 0, r(u);
      };
    }).catch(function(a) {
      err("failed to load pip3d assets", a), dispatchCustomEvent("n2i_pip3d_load_error", [a]), r(a);
    });
  });
}
function le(e, t) {
  return new Promise(function(n) {
    e != null || (e = window.pip3d_ctx), e ? (ni = function() {
      ni = void 0, n();
    }, e.close(t)) : n();
  });
}
window.n2iDisconnectPip3d = le;
function _g() {
  return new Promise(function(e, t) {
    var n = !1;
    function i() {
      if (config.noMutedImg) return;
      const a = document.getElementById("n2i-muted");
      n ? a.classList.remove("n2i-hidden") : (a.classList.add("n2i-hidden"), a.classList.remove("n2i-hidden2"));
    }
    function r(a = !0) {
      n = a;
    }
    function o() {
      r(!1), i();
    }
    let s = 0;
    addEventListener("n2i_pip3d_audio_state", function(a) {
      const [c, u] = a.detail;
      switch (c) {
        case "connected":
          r(), i(), s = 0;
          break;
        case "error":
          s++ == 0 && ne(u);
          break;
      }
    }), addEventListener("n2i_pip3d_audio_unmute", function(a) {
    }), addEventListener("n2i_pip3d_error", o), addEventListener("n2i_pip3d_disconnected", o), e();
  });
}
function yt(e, t) {
  if (window.pip3d_ctx)
    return pip3d_ctx.sendCustomPacket(e, t);
}
function yd() {
  return window.pip3d_ctx ? (pip3d_ctx.injectKeyEvent(1, 1), pip3d_ctx.injectKeyEvent(1, 0), !0) : !1;
}
function Ad(e, t, n, i) {
  var s;
  if (!window.pip3d_ctx) return;
  const r = [];
  if (config.appSuffix) {
    let a = {};
    typeof config.appSuffix == "object" ? a = config.appSuffix : typeof config.appSuffix == "string" && (typeof t == "string" ? (a[t] = config.appSuffix, a.surfaceflinger = config.appSuffix) : a[""] = config.appSuffix);
    for (const [c, u] of Object.entries(a))
      r.push(`${c ? c + ":" : ""}${config.appSuffixDelimiter}${u}`);
  }
  const o = p(p(p(p(p({
    cmd: e
  }, typeof t == "string" && { package: t }), r.length && { appSuffixes: r }), typeof n == "string" && { uri: n }), i && { startIntent: i }), e === "start" && config.setLocale && { locale: (s = config.locale) != null ? s : navigator.language });
  info(`app custom packet: ${JSON.stringify(o)}`), dispatchCustomEventStart("n2i_app_" + e), pip3d_ctx.setAppSuffix && pip3d_ctx.setAppSuffix(r.join()), pip3d_ctx.sendCustomPacket(CustomPacketTypes.APP, JSON.stringify(o) + "\0");
}
function wd(e, t, n) {
  return Ad("start", e, t, n);
}
function vg(e) {
  return Ad("backup", e);
}
window.backupApp = vg;
addEventListener("n2i_pip3d_custom_packet", function(e) {
  const t = e.detail[0], n = new Uint8Array(e.detail[1]);
  let i, r;
  for (r = 0; r < n.length && n[r] != 0; r++)
    ;
  const o = utf8Decoder.decode(n.slice(0, r));
  r < n.length && (i = n.slice(r + 1, n.length)), dbg(`custom packet type ${t}: ${o} (binary data: ${i ? i.length : "undefined"})`), dispatchCustomEvent("n2i_pip3d_custom_packet_data", {
    type: t,
    data: n,
    str: o,
    binData: i
  });
});
const Ng = 1633972992, Lg = 0, Ed = Ng + Lg, Cd = 100001;
let Ms = -1;
function Dg() {
  return Ms !== -1;
}
function bg(e, t, n) {
  if (e.state == t) {
    warn(`ad ${e.id} already in state ${t}`);
    return;
  }
  let i;
  const r = `${e.state} -> ${t}`;
  switch (dbg(`ad transition ${r}`), !0) {
    case /.* -> loaded/.test(r):
      break;
    case /.* -> showed/.test(r):
      i = "start";
      break;
    case /showed -> dismissed/.test(r):
      i = "end";
      break;
    case /.* -> dismissed/.test(r):
      warn("ad dismissed but not showed, this must not happen"), i = "dismissed";
      break;
    case /.* -> show error/.test(r):
      i = "fail";
      break;
    default:
      warn(`unhandled transition ${r}`);
  }
  e.state = t, i && (dispatchCustomEvent(`n2i_ad_${i}`, e.id), dispatchCustomEvent(`n2i_ad_${e.type}_${i}`, p({
    id: e.id,
    network: config.adNetwork
  }, (n == null ? void 0 : n.code) && { reason: n.code })));
}
const oi = {};
function At(e, t, n = {}) {
  let i;
  function r() {
    clearTimeout(i), removeEventListener("popstate", r), Ms = -1, sessionStorageImpersonator.removeItem("currentAdId"), delete oi[e];
  }
  const o = oi[e];
  if (!o) {
    warn(`ad ${e} already closed`);
    return;
  }
  if (t == "rewarded")
    dispatchCustomEvent("n2i_ad_reward", p({ id: e }, n));
  else {
    let s;
    switch (t) {
      case "load success":
        s = "loaded";
        break;
      case "show success":
        s = "showed";
        break;
      case "viewed":
      case "dismissed":
        s = "dismissed", addEventListener("popstate", r), i = setTimeout(r, config.ad.popStateTimeout);
        break;
      default:
        err(t, n.error), s = t;
        break;
    }
    bg(o, s, n.error);
  }
  e != Cd && (t == "show error" && config.ad.dismissedOnShowError && (info("replace ad show error by dimissed"), t = "dismissed", n = {}), info(`send ad ${e} event '${t}' data '${JSON.stringify(n)}'`), n2i.sendCustomPacket(Ed, JSON.stringify(Object.assign(n, {
    adId: e,
    callback: t
  }))));
}
function ys(e, t) {
  return oi[e] = { id: e, type: t, state: "showing" }, Ms = e, sessionStorageImpersonator.setItem("currentAdId", e), cn(() => AD_NETWORK.show(e, t)).then(() => At(e, "show success")).catch((n) => At(e, "show error", { code: -1, error: n }));
}
function Td(e, t) {
  return oi[e] = { id: e, type: t, state: "loading" }, cn(() => AD_NETWORK.load(e)).then(() => At(e, "load success")).catch((n) => At(e, "load error", { code: -1, error: n != null ? n : "unknown" }));
}
function Sg() {
  addEventListener("n2i_pip3d_custom_packet_data", function(e) {
    if (e.detail.type != Ed) return;
    e.detail.data;
    const n = e.detail.str, i = JSON.parse(n);
    switch (info("ad event", i), i.cmd) {
      case "load":
        Td(i.adId, i.type);
        break;
      case "show":
        ys(i.adId, i.type);
        break;
    }
  }), info("ads init done");
}
function jg() {
  if (config.adNetwork)
    return config.adPrerollEvent && addEventListener(config.adPrerollEvent, function(e) {
      dbg("show preroll ad"), ys(Cd, "interstitial");
    }), new Promise(function(e, t) {
      function n(r) {
        config.ad.loadErrorFatal ? t(r) : e();
      }
      addEventListener("n2i_ad_network_init_end", function(r) {
        Sg(), cn(() => AD_NETWORK.setup(At)).then(e).catch(n);
      }), addEventListener("n2i_ad_network_init_fail", function(r) {
        n("init failed");
      });
      const i = sessionStorageImpersonator.getItem("currentAdId");
      sessionStorageImpersonator.removeItem("currentAdId"), i && addEventListener("n2i_connection_end", (r) => {
        var o;
        (o = r.detail) != null && o.restored && (info(`dismiss previously loaded ad ${i}`), At(i, "dismissed"));
      }, { once: !0 });
    });
}
const Oo = 8192;
function Cn() {
  Promise.resolve(PLAYER.stop()).then(function() {
    dbg("playback stopped"), delete PLAYER.url, config.sendPlayerEvents && yt(Oo, utf8Encoder.encode(JSON.stringify({
      status: "stopped"
    }))), dispatchCustomEventEnd("n2i_player_playback");
  });
}
let Wi;
function qn() {
  return removeEventListener("n2i_idle", qn), Wi || (Wi = PLAYER.init()), Wi;
}
function Og() {
  if (!config.player)
    return;
  addEventListener("n2i_pip3d_custom_packet", function(c) {
    const u = c.detail[0], d = c.detail[1];
    switch (u) {
      case Oo:
        qn().then(function() {
          dbg("received custom player packet");
          const l = utf8Decoder.decode(new Uint8Array(d));
          if (l.length == 0) {
            err("failed to convert custom packet data to string");
            return;
          }
          dbg(l);
          const g = JSON.parse(l);
          switch (g.cmd) {
            case "play":
              Promise.resolve(PLAYER.load(g.url, g.drm)).then(function() {
                dbg("media loaded"), PLAYER.url = g.url, Promise.resolve(PLAYER.play()).then(function() {
                  dbg("playback started"), dispatchCustomEventStart("n2i_player_playback"), config.sendPlayerEvents && yt(Oo, utf8Encoder.encode(JSON.stringify({
                    status: "playing",
                    url: g.url
                  })));
                });
              });
              break;
            case "stop":
              Cn();
              break;
          }
        });
        break;
    }
  });
  const e = /* @__PURE__ */ new Map();
  function t(c, u, d, l) {
    if (l) {
      const g = e.get(c);
      g === void 0 ? (e.set(c, !1), u()) : g === !1 && (e.set(c, !0), d());
    } else
      e.delete(c);
  }
  function n() {
    return Promise.resolve(PLAYER.pause()).then(function() {
      dbg("playback paused");
    });
  }
  function i() {
    return Promise.resolve(PLAYER.play()).then(function() {
      dbg("playback resumed");
    });
  }
  function r() {
    return Promise.resolve(PLAYER.seek(0));
  }
  function o() {
    return Promise.resolve(PLAYER.getDuration()).then(function(c) {
      return PLAYER.seek(c - 10);
    });
  }
  const s = {
    Rewind: "U+019C",
    Forward: "U+01A1",
    Play: "U+019F",
    PlayPause: "U+01F7",
    Pause: "U+019B",
    Stop: "U+019D"
  };
  function a(c, u) {
    if (!PLAYER.url) return;
    const d = c.keyIdentifier || c.key;
    switch (d) {
      case "Left":
      case "ArrowLeft":
      case "Rewind":
      case "XF86AudioRewind":
      case s.Rewind:
        t("left", PLAYER.seekBack, r, u);
        break;
      case "Right":
      case "ArrowRight":
      case "Forward":
      case "XF86AudioNext":
      case s.Forward:
        t("right", PLAYER.seekForward, o, u);
        break;
      case "XF86PreviousChapter":
        r();
        break;
      case "XF86NextChapter":
        o();
        break;
      default:
        switch (d) {
          case "Enter":
          case "PlayPause":
          case s.PlayPause:
            if (u) break;
            Promise.resolve(PLAYER.getPaused()).then(function(l) {
              l ? i() : n();
            });
            break;
          case "Play":
          case "XF86AudioPlay":
          case s.Play:
            if (u) break;
            Promise.resolve(PLAYER.getPaused()).then(function(l) {
              l && i();
            });
            break;
          case "Pause":
          case "XF86AudioPause":
          case s.Pause:
            if (u) break;
            n();
            break;
          case "Stop":
          case "XF86AudioStop":
          case s.Stop:
            if (u) break;
            Cn();
            break;
          default:
            return;
        }
        break;
    }
    c.preventDefault(), c.stopImmediatePropagation();
  }
  return document.addEventListener("keydown", function(c) {
    PLAYER.url && a(c, !0);
  }), document.addEventListener("keyup", function(c) {
    PLAYER.url && a(c, !1);
  }), addEventListener("n2i_pip3d_back", function(c) {
    config.stopOnBack && PLAYER.url && Cn();
  }), addEventListener("n2i_player_playback_ended", function(c) {
    PLAYER.url && (Cn(), config.backOnPlaybackEnd && (pip3d_ctx.injectKeyEvent(1, 1), pip3d_ctx.injectKeyEvent(1, 0)));
  }), config.lazyPlayerInit ? (addEventListener("n2i_idle", qn), Promise.resolve()) : qn();
}
const _d = Object.prototype.toString;
function kg(e) {
  switch (_d.call(e)) {
    case "[object Error]":
    case "[object Exception]":
    case "[object DOMException]":
      return !0;
    default:
      return Ti(e, Error);
  }
}
function As(e, t) {
  return _d.call(e) === `[object ${t}]`;
}
function ko(e) {
  return As(e, "String");
}
function vd(e) {
  return typeof e == "object" && e !== null && "__sentry_template_string__" in e && "__sentry_template_values__" in e;
}
function xg(e) {
  return e === null || vd(e) || typeof e != "object" && typeof e != "function";
}
function nn(e) {
  return As(e, "Object");
}
function zg(e) {
  return typeof Event != "undefined" && Ti(e, Event);
}
function Rg(e) {
  return typeof Element != "undefined" && Ti(e, Element);
}
function Pg(e) {
  return As(e, "RegExp");
}
function Ci(e) {
  return !!(e && e.then && typeof e.then == "function");
}
function Ug(e) {
  return nn(e) && "nativeEvent" in e && "preventDefault" in e && "stopPropagation" in e;
}
function Nd(e) {
  return typeof e == "number" && e !== e;
}
function Ti(e, t) {
  try {
    return e instanceof t;
  } catch (n) {
    return !1;
  }
}
function Yg(e) {
  return !!(typeof e == "object" && e !== null && (e.__isVue || e._isVue));
}
function Zi(e, t = 0) {
  return typeof e != "string" || t === 0 || e.length <= t ? e : `${e.slice(0, t)}...`;
}
function Bg(e, t, n = !1) {
  return ko(e) ? Pg(t) ? t.test(e) : ko(t) ? n ? e === t : e.includes(t) : !1 : !1;
}
function _i(e, t = [], n = !1) {
  return t.some((i) => Bg(e, i, n));
}
function Tn(e) {
  return e && e.Math == Math ? e : void 0;
}
const G = typeof globalThis == "object" && Tn(globalThis) || // eslint-disable-next-line no-restricted-globals
typeof window == "object" && Tn(window) || typeof self == "object" && Tn(self) || typeof global == "object" && Tn(global) || /* @__PURE__ */ function() {
  return this;
}() || {};
function Qg() {
  return G;
}
function Ld(e, t, n) {
  const i = n || G, r = i.__SENTRY__ = i.__SENTRY__ || {};
  return r[e] || (r[e] = t());
}
const $g = Qg(), Fg = 80;
function Gg(e, t = {}) {
  if (!e)
    return "<unknown>";
  try {
    let n = e;
    const i = 5, r = [];
    let o = 0, s = 0;
    const a = " > ", c = a.length;
    let u;
    const d = Array.isArray(t) ? t : t.keyAttrs, l = !Array.isArray(t) && t.maxStringLength || Fg;
    for (; n && o++ < i && (u = Hg(n, d), !(u === "html" || o > 1 && s + r.length * c + u.length >= l)); )
      r.push(u), s += u.length, n = n.parentNode;
    return r.reverse().join(a);
  } catch (n) {
    return "<unknown>";
  }
}
function Hg(e, t) {
  const n = e, i = [];
  let r, o, s, a, c;
  if (!n || !n.tagName)
    return "";
  if ($g.HTMLElement && n instanceof HTMLElement && n.dataset && n.dataset.sentryComponent)
    return n.dataset.sentryComponent;
  i.push(n.tagName.toLowerCase());
  const u = t && t.length ? t.filter((l) => n.getAttribute(l)).map((l) => [l, n.getAttribute(l)]) : null;
  if (u && u.length)
    u.forEach((l) => {
      i.push(`[${l[0]}="${l[1]}"]`);
    });
  else if (n.id && i.push(`#${n.id}`), r = n.className, r && ko(r))
    for (o = r.split(/\s+/), c = 0; c < o.length; c++)
      i.push(`.${o[c]}`);
  const d = ["aria-label", "type", "name", "title", "alt"];
  for (c = 0; c < d.length; c++)
    s = d[c], a = n.getAttribute(s), a && i.push(`[${s}="${a}"]`);
  return i.join("");
}
const vi = typeof __SENTRY_DEBUG__ == "undefined" || __SENTRY_DEBUG__, Wg = "Sentry Logger ", Ma = [
  "debug",
  "info",
  "warn",
  "error",
  "log",
  "assert",
  "trace"
], ya = {};
function Ni(e) {
  if (!("console" in G))
    return e();
  const t = G.console, n = {}, i = Object.keys(ya);
  i.forEach((r) => {
    const o = ya[r];
    n[r] = t[r], t[r] = o;
  });
  try {
    return e();
  } finally {
    i.forEach((r) => {
      t[r] = n[r];
    });
  }
}
function Zg() {
  let e = !1;
  const t = {
    enable: () => {
      e = !0;
    },
    disable: () => {
      e = !1;
    },
    isEnabled: () => e
  };
  return vi ? Ma.forEach((n) => {
    t[n] = (...i) => {
      e && Ni(() => {
        G.console[n](`${Wg}[${n}]:`, ...i);
      });
    };
  }) : Ma.forEach((n) => {
    t[n] = () => {
    };
  }), t;
}
const E = Zg(), qg = /^(?:(\w+):)\/\/(?:(\w+)(?::(\w+)?)?@)([\w.-]+)(?::(\d+))?\/(.+)/;
function Xg(e) {
  return e === "http" || e === "https";
}
function Li(e, t = !1) {
  const { host: n, path: i, pass: r, port: o, projectId: s, protocol: a, publicKey: c } = e;
  return `${a}://${c}${t && r ? `:${r}` : ""}@${n}${o ? `:${o}` : ""}/${i && `${i}/`}${s}`;
}
function Jg(e) {
  const t = qg.exec(e);
  if (!t) {
    Ni(() => {
      console.error(`Invalid Sentry Dsn: ${e}`);
    });
    return;
  }
  const [n, i, r = "", o, s = "", a] = t.slice(1);
  let c = "", u = a;
  const d = u.split("/");
  if (d.length > 1 && (c = d.slice(0, -1).join("/"), u = d.pop()), u) {
    const l = u.match(/^\d+/);
    l && (u = l[0]);
  }
  return Dd({ host: o, pass: r, path: c, projectId: u, port: s, protocol: n, publicKey: i });
}
function Dd(e) {
  return {
    protocol: e.protocol,
    publicKey: e.publicKey || "",
    pass: e.pass || "",
    host: e.host,
    port: e.port || "",
    path: e.path || "",
    projectId: e.projectId
  };
}
function Vg(e) {
  if (!vi)
    return !0;
  const { port: t, projectId: n, protocol: i } = e;
  return ["protocol", "publicKey", "host", "projectId"].find((s) => e[s] ? !1 : (E.error(`Invalid Sentry Dsn: ${s} missing`), !0)) ? !1 : n.match(/^\d+$/) ? Xg(i) ? t && isNaN(parseInt(t, 10)) ? (E.error(`Invalid Sentry Dsn: Invalid port ${t}`), !1) : !0 : (E.error(`Invalid Sentry Dsn: Invalid protocol ${i}`), !1) : (E.error(`Invalid Sentry Dsn: Invalid projectId ${n}`), !1);
}
function Kg(e) {
  const t = typeof e == "string" ? Jg(e) : Dd(e);
  if (!(!t || !Vg(t)))
    return t;
}
class Ie extends Error {
  /** Display name of this error instance. */
  constructor(t, n = "warn") {
    super(t), this.message = t, this.name = new.target.prototype.constructor.name, Object.setPrototypeOf(this, new.target.prototype), this.logLevel = n;
  }
}
function xo(e, t, n) {
  try {
    Object.defineProperty(e, t, {
      // enumerable: false, // the default, so we can save on bundle size by not explicitly setting it
      value: n,
      writable: !0,
      configurable: !0
    });
  } catch (i) {
    vi && E.log(`Failed to add non-enumerable property "${t}" to object`, e);
  }
}
function ep(e) {
  return e.__sentry_original__;
}
function tp(e) {
  return Object.keys(e).map((t) => `${encodeURIComponent(t)}=${encodeURIComponent(e[t])}`).join("&");
}
function np(e) {
  if (kg(e))
    return p({
      message: e.message,
      name: e.name,
      stack: e.stack
    }, wa(e));
  if (zg(e)) {
    const t = p({
      type: e.type,
      target: Aa(e.target),
      currentTarget: Aa(e.currentTarget)
    }, wa(e));
    return typeof CustomEvent != "undefined" && Ti(e, CustomEvent) && (t.detail = e.detail), t;
  } else
    return e;
}
function Aa(e) {
  try {
    return Rg(e) ? Gg(e) : Object.prototype.toString.call(e);
  } catch (t) {
    return "<unknown>";
  }
}
function wa(e) {
  if (typeof e == "object" && e !== null) {
    const t = {};
    for (const n in e)
      Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
    return t;
  } else
    return {};
}
function ie(e) {
  return zo(e, /* @__PURE__ */ new Map());
}
function zo(e, t) {
  if (ip(e)) {
    const n = t.get(e);
    if (n !== void 0)
      return n;
    const i = {};
    t.set(e, i);
    for (const r of Object.keys(e))
      typeof e[r] != "undefined" && (i[r] = zo(e[r], t));
    return i;
  }
  if (Array.isArray(e)) {
    const n = t.get(e);
    if (n !== void 0)
      return n;
    const i = [];
    return t.set(e, i), e.forEach((r) => {
      i.push(zo(r, t));
    }), i;
  }
  return e;
}
function ip(e) {
  if (!nn(e))
    return !1;
  try {
    const t = Object.getPrototypeOf(e).constructor.name;
    return !t || t === "Object";
  } catch (t) {
    return !0;
  }
}
const qi = "<anonymous>";
function bd(e) {
  try {
    return !e || typeof e != "function" ? qi : e.name || qi;
  } catch (t) {
    return qi;
  }
}
const Xn = {}, Ea = {};
function Sd(e, t) {
  Xn[e] = Xn[e] || [], Xn[e].push(t);
}
function jd(e, t) {
  Ea[e] || (t(), Ea[e] = !0);
}
function Od(e, t) {
  const n = e && Xn[e];
  if (n)
    for (const i of n)
      try {
        i(t);
      } catch (r) {
        vi && E.error(
          `Error while triggering instrumentation handler.
Type: ${e}
Name: ${bd(i)}
Error:`,
          r
        );
      }
}
function K() {
  const e = G, t = e.crypto || e.msCrypto;
  let n = () => Math.random() * 16;
  try {
    if (t && t.randomUUID)
      return t.randomUUID().replace(/-/g, "");
    t && t.getRandomValues && (n = () => {
      const i = new Uint8Array(1);
      return t.getRandomValues(i), i[0];
    });
  } catch (i) {
  }
  return ("10000000100040008000" + 1e11).replace(
    /[018]/g,
    (i) => (
      // eslint-disable-next-line no-bitwise
      (i ^ (n() & 15) >> i / 4).toString(16)
    )
  );
}
function kd(e) {
  return e.exception && e.exception.values ? e.exception.values[0] : void 0;
}
function Ge(e) {
  const { message: t, event_id: n } = e;
  if (t)
    return t;
  const i = kd(e);
  return i ? i.type && i.value ? `${i.type}: ${i.value}` : i.type || i.value || n || "<unknown>" : n || "<unknown>";
}
function rp(e, t) {
  const n = kd(e);
  if (!n)
    return;
  const i = { type: "generic", handled: !0 }, r = n.mechanism;
  if (n.mechanism = p(p(p({}, i), r), t), t && "data" in t) {
    const o = p(p({}, r && r.data), t.data);
    n.mechanism.data = o;
  }
}
function Ca(e) {
  if (e && e.__sentry_captured__)
    return !0;
  try {
    xo(e, "__sentry_captured__", !0);
  } catch (t) {
  }
  return !1;
}
function xd(e) {
  return Array.isArray(e) ? e : [e];
}
let _n = null;
function op(e) {
  const t = "error";
  Sd(t, e), jd(t, sp);
}
function sp() {
  _n = G.onerror, G.onerror = function(e, t, n, i, r) {
    return Od("error", {
      column: i,
      error: r,
      line: n,
      msg: e,
      url: t
    }), _n && !_n.__SENTRY_LOADER__ ? _n.apply(this, arguments) : !1;
  }, G.onerror.__SENTRY_INSTRUMENTED__ = !0;
}
let vn = null;
function ap(e) {
  const t = "unhandledrejection";
  Sd(t, e), jd(t, cp);
}
function cp() {
  vn = G.onunhandledrejection, G.onunhandledrejection = function(e) {
    return Od("unhandledrejection", e), vn && !vn.__SENTRY_LOADER__ ? vn.apply(this, arguments) : !0;
  }, G.onunhandledrejection.__SENTRY_INSTRUMENTED__ = !0;
}
function up() {
  const e = typeof WeakSet == "function", t = e ? /* @__PURE__ */ new WeakSet() : [];
  function n(r) {
    if (e)
      return t.has(r) ? !0 : (t.add(r), !1);
    for (let o = 0; o < t.length; o++)
      if (t[o] === r)
        return !0;
    return t.push(r), !1;
  }
  function i(r) {
    if (e)
      t.delete(r);
    else
      for (let o = 0; o < t.length; o++)
        if (t[o] === r) {
          t.splice(o, 1);
          break;
        }
  }
  return [n, i];
}
function Qe(e, t = 100, n = 1 / 0) {
  try {
    return Ro("", e, t, n);
  } catch (i) {
    return { ERROR: `**non-serializable** (${i})` };
  }
}
function Ro(e, t, n = 1 / 0, i = 1 / 0, r = up()) {
  const [o, s] = r;
  if (t == null || // this matches null and undefined -> eqeq not eqeqeq
  ["number", "boolean", "string"].includes(typeof t) && !Nd(t))
    return t;
  const a = dp(e, t);
  if (!a.startsWith("[object "))
    return a;
  if (t.__sentry_skip_normalization__)
    return t;
  const c = typeof t.__sentry_override_normalization_depth__ == "number" ? t.__sentry_override_normalization_depth__ : n;
  if (c === 0)
    return a.replace("object ", "");
  if (o(t))
    return "[Circular ~]";
  const u = t;
  if (u && typeof u.toJSON == "function")
    try {
      const f = u.toJSON();
      return Ro("", f, c - 1, i, r);
    } catch (f) {
    }
  const d = Array.isArray(t) ? [] : {};
  let l = 0;
  const g = np(t);
  for (const f in g) {
    if (!Object.prototype.hasOwnProperty.call(g, f))
      continue;
    if (l >= i) {
      d[f] = "[MaxProperties ~]";
      break;
    }
    const h = g[f];
    d[f] = Ro(f, h, c - 1, i, r), l++;
  }
  return s(t), d;
}
function dp(e, t) {
  try {
    if (e === "domain" && t && typeof t == "object" && t._events)
      return "[Domain]";
    if (e === "domainEmitter")
      return "[DomainEmitter]";
    if (typeof global != "undefined" && t === global)
      return "[Global]";
    if (typeof window != "undefined" && t === window)
      return "[Window]";
    if (typeof document != "undefined" && t === document)
      return "[Document]";
    if (Yg(t))
      return "[VueViewModel]";
    if (Ug(t))
      return "[SyntheticEvent]";
    if (typeof t == "number" && t !== t)
      return "[NaN]";
    if (typeof t == "function")
      return `[Function: ${bd(t)}]`;
    if (typeof t == "symbol")
      return `[${String(t)}]`;
    if (typeof t == "bigint")
      return `[BigInt: ${String(t)}]`;
    const n = lp(t);
    return /^HTML(\w*)Element$/.test(n) ? `[HTMLElement: ${n}]` : `[object ${n}]`;
  } catch (n) {
    return `**non-serializable** (${n})`;
  }
}
function lp(e) {
  const t = Object.getPrototypeOf(e);
  return t ? t.constructor.name : "null prototype";
}
var Ce;
(function(e) {
  e[e.PENDING = 0] = "PENDING";
  const n = 1;
  e[e.RESOLVED = n] = "RESOLVED";
  const i = 2;
  e[e.REJECTED = i] = "REJECTED";
})(Ce || (Ce = {}));
function si(e) {
  return new un((t) => {
    t(e);
  });
}
function zd(e) {
  return new un((t, n) => {
    n(e);
  });
}
let un = class $e {
  constructor(t) {
    $e.prototype.__init.call(this), $e.prototype.__init2.call(this), $e.prototype.__init3.call(this), $e.prototype.__init4.call(this), this._state = Ce.PENDING, this._handlers = [];
    try {
      t(this._resolve, this._reject);
    } catch (n) {
      this._reject(n);
    }
  }
  /** JSDoc */
  then(t, n) {
    return new $e((i, r) => {
      this._handlers.push([
        !1,
        (o) => {
          if (!t)
            i(o);
          else
            try {
              i(t(o));
            } catch (s) {
              r(s);
            }
        },
        (o) => {
          if (!n)
            r(o);
          else
            try {
              i(n(o));
            } catch (s) {
              r(s);
            }
        }
      ]), this._executeHandlers();
    });
  }
  /** JSDoc */
  catch(t) {
    return this.then((n) => n, t);
  }
  /** JSDoc */
  finally(t) {
    return new $e((n, i) => {
      let r, o;
      return this.then(
        (s) => {
          o = !1, r = s, t && t();
        },
        (s) => {
          o = !0, r = s, t && t();
        }
      ).then(() => {
        if (o) {
          i(r);
          return;
        }
        n(r);
      });
    });
  }
  /** JSDoc */
  __init() {
    this._resolve = (t) => {
      this._setResult(Ce.RESOLVED, t);
    };
  }
  /** JSDoc */
  __init2() {
    this._reject = (t) => {
      this._setResult(Ce.REJECTED, t);
    };
  }
  /** JSDoc */
  __init3() {
    this._setResult = (t, n) => {
      if (this._state === Ce.PENDING) {
        if (Ci(n)) {
          n.then(this._resolve, this._reject);
          return;
        }
        this._state = t, this._value = n, this._executeHandlers();
      }
    };
  }
  /** JSDoc */
  __init4() {
    this._executeHandlers = () => {
      if (this._state === Ce.PENDING)
        return;
      const t = this._handlers.slice();
      this._handlers = [], t.forEach((n) => {
        n[0] || (this._state === Ce.RESOLVED && n[1](this._value), this._state === Ce.REJECTED && n[2](this._value), n[0] = !0);
      });
    };
  }
};
function fp(e) {
  const t = [];
  function n() {
    return e === void 0 || t.length < e;
  }
  function i(s) {
    return t.splice(t.indexOf(s), 1)[0];
  }
  function r(s) {
    if (!n())
      return zd(new Ie("Not adding Promise because buffer limit was reached."));
    const a = s();
    return t.indexOf(a) === -1 && t.push(a), a.then(() => i(a)).then(
      null,
      () => i(a).then(null, () => {
      })
    ), a;
  }
  function o(s) {
    return new un((a, c) => {
      let u = t.length;
      if (!u)
        return a(!0);
      const d = setTimeout(() => {
        s && s > 0 && a(!1);
      }, s);
      t.forEach((l) => {
        si(l).then(() => {
          --u || (clearTimeout(d), a(!0));
        }, c);
      });
    });
  }
  return {
    $: t,
    add: r,
    drain: o
  };
}
const Rd = 1e3;
function Di() {
  return Date.now() / Rd;
}
function gp() {
  const { performance: e } = G;
  if (!e || !e.now)
    return Di;
  const t = Date.now() - e.now(), n = e.timeOrigin == null ? t : e.timeOrigin;
  return () => (n + e.now()) / Rd;
}
const dn = gp();
(() => {
  const { performance: e } = G;
  if (!e || !e.now)
    return;
  const t = 3600 * 1e3, n = e.now(), i = Date.now(), r = e.timeOrigin ? Math.abs(e.timeOrigin + n - i) : t, o = r < t, s = e.timing && e.timing.navigationStart, c = typeof s == "number" ? Math.abs(s + n - i) : t, u = c < t;
  return o || u ? r <= c ? e.timeOrigin : s : i;
})();
function pp(e = K(), t = K().substring(16), n) {
  let i = "";
  return n !== void 0 && (i = n ? "-1" : "-0"), `${e}-${t}${i}`;
}
function ln(e, t = []) {
  return [e, t];
}
function hp(e, t) {
  const [n, i] = e;
  return [n, [...i, t]];
}
function Ta(e, t) {
  const n = e[1];
  for (const i of n) {
    const r = i[0].type;
    if (t(i, r))
      return !0;
  }
  return !1;
}
function Po(e, t) {
  return (t || new TextEncoder()).encode(e);
}
function mp(e, t) {
  const [n, i] = e;
  let r = JSON.stringify(n);
  function o(s) {
    typeof r == "string" ? r = typeof s == "string" ? r + s : [Po(r, t), s] : r.push(typeof s == "string" ? Po(s, t) : s);
  }
  for (const s of i) {
    const [a, c] = s;
    if (o(`
${JSON.stringify(a)}
`), typeof c == "string" || c instanceof Uint8Array)
      o(c);
    else {
      let u;
      try {
        u = JSON.stringify(c);
      } catch (d) {
        u = JSON.stringify(Qe(c));
      }
      o(u);
    }
  }
  return typeof r == "string" ? r : Ip(r);
}
function Ip(e) {
  const t = e.reduce((r, o) => r + o.length, 0), n = new Uint8Array(t);
  let i = 0;
  for (const r of e)
    n.set(r, i), i += r.length;
  return n;
}
function Mp(e, t) {
  const n = typeof e.data == "string" ? Po(e.data, t) : e.data;
  return [
    ie({
      type: "attachment",
      length: n.length,
      filename: e.filename,
      content_type: e.contentType,
      attachment_type: e.attachmentType
    }),
    n
  ];
}
const yp = {
  session: "session",
  sessions: "session",
  attachment: "attachment",
  transaction: "transaction",
  event: "error",
  client_report: "internal",
  user_report: "default",
  profile: "profile",
  replay_event: "replay",
  replay_recording: "replay",
  check_in: "monitor",
  feedback: "feedback",
  span: "span",
  statsd: "metric_bucket"
};
function _a(e) {
  return yp[e];
}
function Pd(e) {
  if (!e || !e.sdk)
    return;
  const { name: t, version: n } = e.sdk;
  return { name: t, version: n };
}
function Ap(e, t, n, i) {
  const r = e.sdkProcessingMetadata && e.sdkProcessingMetadata.dynamicSamplingContext;
  return p(p(p({
    event_id: e.event_id,
    sent_at: (/* @__PURE__ */ new Date()).toISOString()
  }, t && { sdk: t }), !!n && i && { dsn: Li(i) }), r && {
    trace: ie(p({}, r))
  });
}
const wp = 60 * 1e3;
function Ep(e, t = Date.now()) {
  const n = parseInt(`${e}`, 10);
  if (!isNaN(n))
    return n * 1e3;
  const i = Date.parse(`${e}`);
  return isNaN(i) ? wp : i - t;
}
function Cp(e, t) {
  return e[t] || e.all || 0;
}
function Tp(e, t, n = Date.now()) {
  return Cp(e, t) > n;
}
function _p(e, { statusCode: t, headers: n }, i = Date.now()) {
  const r = p({}, e), o = n && n["x-sentry-rate-limits"], s = n && n["retry-after"];
  if (o)
    for (const a of o.trim().split(",")) {
      const [c, u, , , d] = a.split(":", 5), l = parseInt(c, 10), g = (isNaN(l) ? 60 : l) * 1e3;
      if (!u)
        r.all = i + g;
      else
        for (const f of u.split(";"))
          f === "metric_bucket" ? (!d || d.split(";").includes("custom")) && (r[f] = i + g) : r[f] = i + g;
    }
  else s ? r.all = i + Ep(s, i) : t === 429 && (r.all = i + 60 * 1e3);
  return r;
}
const C = typeof __SENTRY_DEBUG__ == "undefined" || __SENTRY_DEBUG__, bi = "production";
function ws() {
  return Ld("globalEventProcessors", () => []);
}
function vp(e) {
  ws().push(e);
}
function ai(e, t, n, i = 0) {
  return new un((r, o) => {
    const s = e[i];
    if (t === null || typeof s != "function")
      r(t);
    else {
      const a = s(p({}, t), n);
      C && s.id && a === null && E.log(`Event processor "${s.id}" dropped event`), Ci(a) ? a.then((c) => ai(e, c, n, i + 1).then(r)).then(null, o) : ai(e, a, n, i + 1).then(r).then(null, o);
    }
  });
}
function Ud(e) {
  const t = dn(), n = {
    sid: K(),
    init: !0,
    timestamp: t,
    started: t,
    duration: 0,
    status: "ok",
    errors: 0,
    ignoreDuration: !1,
    toJSON: () => Np(n)
  };
  return e && Je(n, e), n;
}
function Je(e, t = {}) {
  if (t.user && (!e.ipAddress && t.user.ip_address && (e.ipAddress = t.user.ip_address), !e.did && !t.did && (e.did = t.user.id || t.user.email || t.user.username)), e.timestamp = t.timestamp || dn(), t.abnormal_mechanism && (e.abnormal_mechanism = t.abnormal_mechanism), t.ignoreDuration && (e.ignoreDuration = t.ignoreDuration), t.sid && (e.sid = t.sid.length === 32 ? t.sid : K()), t.init !== void 0 && (e.init = t.init), !e.did && t.did && (e.did = `${t.did}`), typeof t.started == "number" && (e.started = t.started), e.ignoreDuration)
    e.duration = void 0;
  else if (typeof t.duration == "number")
    e.duration = t.duration;
  else {
    const n = e.timestamp - e.started;
    e.duration = n >= 0 ? n : 0;
  }
  t.release && (e.release = t.release), t.environment && (e.environment = t.environment), !e.ipAddress && t.ipAddress && (e.ipAddress = t.ipAddress), !e.userAgent && t.userAgent && (e.userAgent = t.userAgent), typeof t.errors == "number" && (e.errors = t.errors), t.status && (e.status = t.status);
}
function Yd(e, t) {
  let n = {};
  e.status === "ok" && (n = { status: "exited" }), Je(e, n);
}
function Np(e) {
  return ie({
    sid: `${e.sid}`,
    init: e.init,
    // Make sure that sec is converted to ms for date constructor
    started: new Date(e.started * 1e3).toISOString(),
    timestamp: new Date(e.timestamp * 1e3).toISOString(),
    status: e.status,
    errors: e.errors,
    did: typeof e.did == "number" || typeof e.did == "string" ? `${e.did}` : void 0,
    duration: e.duration,
    abnormal_mechanism: e.abnormal_mechanism,
    attrs: {
      release: e.release,
      environment: e.environment,
      ip_address: e.ipAddress,
      user_agent: e.userAgent
    }
  });
}
const Lp = 0, Bd = 1;
function Es(e) {
  const { spanId: t, traceId: n } = e.spanContext(), { data: i, op: r, parent_span_id: o, status: s, tags: a, origin: c } = W(e);
  return ie({
    data: i,
    op: r,
    parent_span_id: o,
    span_id: t,
    status: s,
    tags: a,
    trace_id: n,
    origin: c
  });
}
function Si(e) {
  const { traceId: t, spanId: n } = e.spanContext(), i = Cs(e);
  return pp(t, n, i);
}
function ji(e) {
  return typeof e == "number" ? va(e) : Array.isArray(e) ? e[0] + e[1] / 1e9 : e instanceof Date ? va(e.getTime()) : dn();
}
function va(e) {
  return e > 9999999999 ? e / 1e3 : e;
}
function W(e) {
  return Dp(e) ? e.getSpanJSON() : typeof e.toJSON == "function" ? e.toJSON() : {};
}
function Dp(e) {
  return typeof e.getSpanJSON == "function";
}
function Cs(e) {
  const { traceFlags: t } = e.spanContext();
  return !!(t & Bd);
}
function bp(e, t, n, i, r, o) {
  const { normalizeDepth: s = 3, normalizeMaxBreadth: a = 1e3 } = e, c = D(p({}, t), {
    event_id: t.event_id || n.event_id || K(),
    timestamp: t.timestamp || Di()
  }), u = n.integrations || e.integrations.map((M) => M.name);
  Sp(c, e), kp(c, u), t.type === void 0 && jp(c, e.stackParser);
  const d = zp(i, n.captureContext);
  n.mechanism && rp(c, n.mechanism);
  const l = r && r.getEventProcessors ? r.getEventProcessors() : [], g = Zp().getScopeData();
  if (o) {
    const M = o.getScopeData();
    ba(g, M);
  }
  if (d) {
    const M = d.getScopeData();
    ba(g, M);
  }
  const f = [...n.attachments || [], ...g.attachments];
  f.length && (n.attachments = f), Wd(c, g);
  const h = [
    ...l,
    // eslint-disable-next-line deprecation/deprecation
    ...ws(),
    // Run scope event processors _after_ all other processors
    ...g.eventProcessors
  ];
  return ai(h, c, n).then((M) => (M && Op(M), typeof s == "number" && s > 0 ? xp(M, s, a) : M));
}
function Sp(e, t) {
  const { environment: n, release: i, dist: r, maxValueLength: o = 250 } = t;
  "environment" in e || (e.environment = "environment" in t ? n : bi), e.release === void 0 && i !== void 0 && (e.release = i), e.dist === void 0 && r !== void 0 && (e.dist = r), e.message && (e.message = Zi(e.message, o));
  const s = e.exception && e.exception.values && e.exception.values[0];
  s && s.value && (s.value = Zi(s.value, o));
  const a = e.request;
  a && a.url && (a.url = Zi(a.url, o));
}
const Na = /* @__PURE__ */ new WeakMap();
function jp(e, t) {
  const n = G._sentryDebugIds;
  if (!n)
    return;
  let i;
  const r = Na.get(t);
  r ? i = r : (i = /* @__PURE__ */ new Map(), Na.set(t, i));
  const o = Object.keys(n).reduce((s, a) => {
    let c;
    const u = i.get(a);
    u ? c = u : (c = t(a), i.set(a, c));
    for (let d = c.length - 1; d >= 0; d--) {
      const l = c[d];
      if (l.filename) {
        s[l.filename] = n[a];
        break;
      }
    }
    return s;
  }, {});
  try {
    e.exception.values.forEach((s) => {
      s.stacktrace.frames.forEach((a) => {
        a.filename && (a.debug_id = o[a.filename]);
      });
    });
  } catch (s) {
  }
}
function Op(e) {
  const t = {};
  try {
    e.exception.values.forEach((i) => {
      i.stacktrace.frames.forEach((r) => {
        r.debug_id && (r.abs_path ? t[r.abs_path] = r.debug_id : r.filename && (t[r.filename] = r.debug_id), delete r.debug_id);
      });
    });
  } catch (i) {
  }
  if (Object.keys(t).length === 0)
    return;
  e.debug_meta = e.debug_meta || {}, e.debug_meta.images = e.debug_meta.images || [];
  const n = e.debug_meta.images;
  Object.keys(t).forEach((i) => {
    n.push({
      type: "sourcemap",
      code_file: i,
      debug_id: t[i]
    });
  });
}
function kp(e, t) {
  t.length > 0 && (e.sdk = e.sdk || {}, e.sdk.integrations = [...e.sdk.integrations || [], ...t]);
}
function xp(e, t, n) {
  if (!e)
    return null;
  const i = p(p(p(p(p({}, e), e.breadcrumbs && {
    breadcrumbs: e.breadcrumbs.map((r) => p(p({}, r), r.data && {
      data: Qe(r.data, t, n)
    }))
  }), e.user && {
    user: Qe(e.user, t, n)
  }), e.contexts && {
    contexts: Qe(e.contexts, t, n)
  }), e.extra && {
    extra: Qe(e.extra, t, n)
  });
  return e.contexts && e.contexts.trace && i.contexts && (i.contexts.trace = e.contexts.trace, e.contexts.trace.data && (i.contexts.trace.data = Qe(e.contexts.trace.data, t, n))), e.spans && (i.spans = e.spans.map((r) => {
    const o = W(r).data;
    return o && (r.data = Qe(o, t, n)), r;
  })), i;
}
function zp(e, t) {
  if (!t)
    return e;
  const n = e ? e.clone() : new Ne();
  return n.update(t), n;
}
function Rp(e) {
  if (e)
    return Pp(e) ? { captureContext: e } : Yp(e) ? {
      captureContext: e
    } : e;
}
function Pp(e) {
  return e instanceof Ne || typeof e == "function";
}
const Up = [
  "user",
  "level",
  "extra",
  "contexts",
  "tags",
  "fingerprint",
  "requestSession",
  "propagationContext"
];
function Yp(e) {
  return Object.keys(e).some((t) => Up.includes(t));
}
function Qd(e, t) {
  return ee().captureException(e, Rp(t));
}
function $d(e, t) {
  return ee().captureEvent(e, t);
}
function Ve(e, t) {
  ee().addBreadcrumb(e, t);
}
function Fd(e, t) {
  ee().setTag(e, t);
}
function Bp(...e) {
  const t = ee();
  if (e.length === 2) {
    const [n, i] = e;
    return n ? t.withScope(() => (t.getStackTop().scope = n, i(n))) : t.withScope(i);
  }
  return t.withScope(e[0]);
}
function Z() {
  return ee().getClient();
}
function ye() {
  return ee().getScope();
}
function La(e) {
  const t = Z(), n = et(), i = ye(), { release: r, environment: o = bi } = t && t.getOptions() || {}, { userAgent: s } = G.navigator || {}, a = Ud(p(p({
    release: r,
    environment: o,
    user: i.getUser() || n.getUser()
  }, s && { userAgent: s }), e)), c = n.getSession();
  return c && c.status === "ok" && Je(c, { status: "exited" }), Gd(), n.setSession(a), i.setSession(a), a;
}
function Gd() {
  const e = et(), t = ye(), n = t.getSession() || e.getSession();
  n && Yd(n), Hd(), e.setSession(), t.setSession();
}
function Hd() {
  const e = et(), t = ye(), n = Z(), i = t.getSession() || e.getSession();
  i && n && n.captureSession && n.captureSession(i);
}
function Da(e = !1) {
  if (e) {
    Gd();
    return;
  }
  Hd();
}
function ci(e) {
  return e.transaction;
}
function Oi(e, t, n) {
  const i = t.getOptions(), { publicKey: r } = t.getDsn() || {}, { segment: o } = n && n.getUser() || {}, s = ie({
    environment: i.environment || bi,
    release: i.release,
    user_segment: o,
    public_key: r,
    trace_id: e
  });
  return t.emit && t.emit("createDsc", s), s;
}
function wt(e) {
  const t = Z();
  if (!t)
    return {};
  const n = Oi(W(e).trace_id || "", t, ye()), i = ci(e);
  if (!i)
    return n;
  const r = i && i._frozenDynamicSamplingContext;
  if (r)
    return r;
  const { sampleRate: o, source: s } = i.metadata;
  o != null && (n.sample_rate = `${o}`);
  const a = W(i);
  return s && s !== "url" && (n.transaction = a.description), n.sampled = String(Cs(i)), t.emit && t.emit("createDsc", n), n;
}
function Wd(e, t) {
  const { fingerprint: n, span: i, breadcrumbs: r, sdkProcessingMetadata: o } = t;
  Qp(e, t), i && Gp(e, i), Hp(e, n), $p(e, r), Fp(e, o);
}
function ba(e, t) {
  const {
    extra: n,
    tags: i,
    user: r,
    contexts: o,
    level: s,
    sdkProcessingMetadata: a,
    breadcrumbs: c,
    fingerprint: u,
    eventProcessors: d,
    attachments: l,
    propagationContext: g,
    // eslint-disable-next-line deprecation/deprecation
    transactionName: f,
    span: h
  } = t;
  zt(e, "extra", n), zt(e, "tags", i), zt(e, "user", r), zt(e, "contexts", o), zt(e, "sdkProcessingMetadata", a), s && (e.level = s), f && (e.transactionName = f), h && (e.span = h), c.length && (e.breadcrumbs = [...e.breadcrumbs, ...c]), u.length && (e.fingerprint = [...e.fingerprint, ...u]), d.length && (e.eventProcessors = [...e.eventProcessors, ...d]), l.length && (e.attachments = [...e.attachments, ...l]), e.propagationContext = p(p({}, e.propagationContext), g);
}
function zt(e, t, n) {
  if (n && Object.keys(n).length) {
    e[t] = p({}, e[t]);
    for (const i in n)
      Object.prototype.hasOwnProperty.call(n, i) && (e[t][i] = n[i]);
  }
}
function Qp(e, t) {
  const {
    extra: n,
    tags: i,
    user: r,
    contexts: o,
    level: s,
    // eslint-disable-next-line deprecation/deprecation
    transactionName: a
  } = t, c = ie(n);
  c && Object.keys(c).length && (e.extra = p(p({}, c), e.extra));
  const u = ie(i);
  u && Object.keys(u).length && (e.tags = p(p({}, u), e.tags));
  const d = ie(r);
  d && Object.keys(d).length && (e.user = p(p({}, d), e.user));
  const l = ie(o);
  l && Object.keys(l).length && (e.contexts = p(p({}, l), e.contexts)), s && (e.level = s), a && (e.transaction = a);
}
function $p(e, t) {
  const n = [...e.breadcrumbs || [], ...t];
  e.breadcrumbs = n.length ? n : void 0;
}
function Fp(e, t) {
  e.sdkProcessingMetadata = p(p({}, e.sdkProcessingMetadata), t);
}
function Gp(e, t) {
  e.contexts = p({ trace: Es(t) }, e.contexts);
  const n = ci(t);
  if (n) {
    e.sdkProcessingMetadata = p({
      dynamicSamplingContext: wt(t)
    }, e.sdkProcessingMetadata);
    const i = W(n).description;
    i && (e.tags = p({ transaction: i }, e.tags));
  }
}
function Hp(e, t) {
  e.fingerprint = e.fingerprint ? xd(e.fingerprint) : [], t && (e.fingerprint = e.fingerprint.concat(t)), e.fingerprint && !e.fingerprint.length && delete e.fingerprint;
}
const Wp = 100;
let Xi;
class Ne {
  /** Flag if notifying is happening. */
  /** Callback for client to receive scope changes. */
  /** Callback list that will be called after {@link applyToEvent}. */
  /** Array of breadcrumbs. */
  /** User */
  /** Tags */
  /** Extra */
  /** Contexts */
  /** Attachments */
  /** Propagation Context for distributed tracing */
  /**
   * A place to stash data which is needed at some point in the SDK's event processing pipeline but which shouldn't get
   * sent to Sentry
   */
  /** Fingerprint */
  /** Severity */
  // eslint-disable-next-line deprecation/deprecation
  /**
   * Transaction Name
   */
  /** Span */
  /** Session */
  /** Request Mode Session Status */
  /** The client on this scope */
  // NOTE: Any field which gets added here should get added not only to the constructor but also to the `clone` method.
  constructor() {
    this._notifyingListeners = !1, this._scopeListeners = [], this._eventProcessors = [], this._breadcrumbs = [], this._attachments = [], this._user = {}, this._tags = {}, this._extra = {}, this._contexts = {}, this._sdkProcessingMetadata = {}, this._propagationContext = Sa();
  }
  /**
   * Inherit values from the parent scope.
   * @deprecated Use `scope.clone()` and `new Scope()` instead.
   */
  static clone(t) {
    return t ? t.clone() : new Ne();
  }
  /**
   * Clone this scope instance.
   */
  clone() {
    const t = new Ne();
    return t._breadcrumbs = [...this._breadcrumbs], t._tags = p({}, this._tags), t._extra = p({}, this._extra), t._contexts = p({}, this._contexts), t._user = this._user, t._level = this._level, t._span = this._span, t._session = this._session, t._transactionName = this._transactionName, t._fingerprint = this._fingerprint, t._eventProcessors = [...this._eventProcessors], t._requestSession = this._requestSession, t._attachments = [...this._attachments], t._sdkProcessingMetadata = p({}, this._sdkProcessingMetadata), t._propagationContext = p({}, this._propagationContext), t._client = this._client, t;
  }
  /** Update the client on the scope. */
  setClient(t) {
    this._client = t;
  }
  /**
   * Get the client assigned to this scope.
   *
   * It is generally recommended to use the global function `Sentry.getClient()` instead, unless you know what you are doing.
   */
  getClient() {
    return this._client;
  }
  /**
   * Add internal on change listener. Used for sub SDKs that need to store the scope.
   * @hidden
   */
  addScopeListener(t) {
    this._scopeListeners.push(t);
  }
  /**
   * @inheritDoc
   */
  addEventProcessor(t) {
    return this._eventProcessors.push(t), this;
  }
  /**
   * @inheritDoc
   */
  setUser(t) {
    return this._user = t || {
      email: void 0,
      id: void 0,
      ip_address: void 0,
      segment: void 0,
      username: void 0
    }, this._session && Je(this._session, { user: t }), this._notifyScopeListeners(), this;
  }
  /**
   * @inheritDoc
   */
  getUser() {
    return this._user;
  }
  /**
   * @inheritDoc
   */
  getRequestSession() {
    return this._requestSession;
  }
  /**
   * @inheritDoc
   */
  setRequestSession(t) {
    return this._requestSession = t, this;
  }
  /**
   * @inheritDoc
   */
  setTags(t) {
    return this._tags = p(p({}, this._tags), t), this._notifyScopeListeners(), this;
  }
  /**
   * @inheritDoc
   */
  setTag(t, n) {
    return this._tags = D(p({}, this._tags), { [t]: n }), this._notifyScopeListeners(), this;
  }
  /**
   * @inheritDoc
   */
  setExtras(t) {
    return this._extra = p(p({}, this._extra), t), this._notifyScopeListeners(), this;
  }
  /**
   * @inheritDoc
   */
  setExtra(t, n) {
    return this._extra = D(p({}, this._extra), { [t]: n }), this._notifyScopeListeners(), this;
  }
  /**
   * @inheritDoc
   */
  setFingerprint(t) {
    return this._fingerprint = t, this._notifyScopeListeners(), this;
  }
  /**
   * @inheritDoc
   */
  setLevel(t) {
    return this._level = t, this._notifyScopeListeners(), this;
  }
  /**
   * Sets the transaction name on the scope for future events.
   */
  setTransactionName(t) {
    return this._transactionName = t, this._notifyScopeListeners(), this;
  }
  /**
   * @inheritDoc
   */
  setContext(t, n) {
    return n === null ? delete this._contexts[t] : this._contexts[t] = n, this._notifyScopeListeners(), this;
  }
  /**
   * Sets the Span on the scope.
   * @param span Span
   * @deprecated Instead of setting a span on a scope, use `startSpan()`/`startSpanManual()` instead.
   */
  setSpan(t) {
    return this._span = t, this._notifyScopeListeners(), this;
  }
  /**
   * Returns the `Span` if there is one.
   * @deprecated Use `getActiveSpan()` instead.
   */
  getSpan() {
    return this._span;
  }
  /**
   * Returns the `Transaction` attached to the scope (if there is one).
   * @deprecated You should not rely on the transaction, but just use `startSpan()` APIs instead.
   */
  getTransaction() {
    const t = this._span;
    return t && t.transaction;
  }
  /**
   * @inheritDoc
   */
  setSession(t) {
    return t ? this._session = t : delete this._session, this._notifyScopeListeners(), this;
  }
  /**
   * @inheritDoc
   */
  getSession() {
    return this._session;
  }
  /**
   * @inheritDoc
   */
  update(t) {
    if (!t)
      return this;
    const n = typeof t == "function" ? t(this) : t;
    if (n instanceof Ne) {
      const i = n.getScopeData();
      this._tags = p(p({}, this._tags), i.tags), this._extra = p(p({}, this._extra), i.extra), this._contexts = p(p({}, this._contexts), i.contexts), i.user && Object.keys(i.user).length && (this._user = i.user), i.level && (this._level = i.level), i.fingerprint.length && (this._fingerprint = i.fingerprint), n.getRequestSession() && (this._requestSession = n.getRequestSession()), i.propagationContext && (this._propagationContext = i.propagationContext);
    } else if (nn(n)) {
      const i = t;
      this._tags = p(p({}, this._tags), i.tags), this._extra = p(p({}, this._extra), i.extra), this._contexts = p(p({}, this._contexts), i.contexts), i.user && (this._user = i.user), i.level && (this._level = i.level), i.fingerprint && (this._fingerprint = i.fingerprint), i.requestSession && (this._requestSession = i.requestSession), i.propagationContext && (this._propagationContext = i.propagationContext);
    }
    return this;
  }
  /**
   * @inheritDoc
   */
  clear() {
    return this._breadcrumbs = [], this._tags = {}, this._extra = {}, this._user = {}, this._contexts = {}, this._level = void 0, this._transactionName = void 0, this._fingerprint = void 0, this._requestSession = void 0, this._span = void 0, this._session = void 0, this._notifyScopeListeners(), this._attachments = [], this._propagationContext = Sa(), this;
  }
  /**
   * @inheritDoc
   */
  addBreadcrumb(t, n) {
    const i = typeof n == "number" ? n : Wp;
    if (i <= 0)
      return this;
    const r = p({
      timestamp: Di()
    }, t), o = this._breadcrumbs;
    return o.push(r), this._breadcrumbs = o.length > i ? o.slice(-i) : o, this._notifyScopeListeners(), this;
  }
  /**
   * @inheritDoc
   */
  getLastBreadcrumb() {
    return this._breadcrumbs[this._breadcrumbs.length - 1];
  }
  /**
   * @inheritDoc
   */
  clearBreadcrumbs() {
    return this._breadcrumbs = [], this._notifyScopeListeners(), this;
  }
  /**
   * @inheritDoc
   */
  addAttachment(t) {
    return this._attachments.push(t), this;
  }
  /**
   * @inheritDoc
   * @deprecated Use `getScopeData()` instead.
   */
  getAttachments() {
    return this.getScopeData().attachments;
  }
  /**
   * @inheritDoc
   */
  clearAttachments() {
    return this._attachments = [], this;
  }
  /** @inheritDoc */
  getScopeData() {
    const {
      _breadcrumbs: t,
      _attachments: n,
      _contexts: i,
      _tags: r,
      _extra: o,
      _user: s,
      _level: a,
      _fingerprint: c,
      _eventProcessors: u,
      _propagationContext: d,
      _sdkProcessingMetadata: l,
      _transactionName: g,
      _span: f
    } = this;
    return {
      breadcrumbs: t,
      attachments: n,
      contexts: i,
      tags: r,
      extra: o,
      user: s,
      level: a,
      fingerprint: c || [],
      eventProcessors: u,
      propagationContext: d,
      sdkProcessingMetadata: l,
      transactionName: g,
      span: f
    };
  }
  /**
   * Applies data from the scope to the event and runs all event processors on it.
   *
   * @param event Event
   * @param hint Object containing additional information about the original exception, for use by the event processors.
   * @hidden
   * @deprecated Use `applyScopeDataToEvent()` directly
   */
  applyToEvent(t, n = {}, i = []) {
    Wd(t, this.getScopeData());
    const r = [
      ...i,
      // eslint-disable-next-line deprecation/deprecation
      ...ws(),
      ...this._eventProcessors
    ];
    return ai(r, t, n);
  }
  /**
   * Add data which will be accessible during event processing but won't get sent to Sentry
   */
  setSDKProcessingMetadata(t) {
    return this._sdkProcessingMetadata = p(p({}, this._sdkProcessingMetadata), t), this;
  }
  /**
   * @inheritDoc
   */
  setPropagationContext(t) {
    return this._propagationContext = t, this;
  }
  /**
   * @inheritDoc
   */
  getPropagationContext() {
    return this._propagationContext;
  }
  /**
   * Capture an exception for this scope.
   *
   * @param exception The exception to capture.
   * @param hint Optinal additional data to attach to the Sentry event.
   * @returns the id of the captured Sentry event.
   */
  captureException(t, n) {
    const i = n && n.event_id ? n.event_id : K();
    if (!this._client)
      return E.warn("No client configured on scope - will not capture exception!"), i;
    const r = new Error("Sentry syntheticException");
    return this._client.captureException(
      t,
      D(p({
        originalException: t,
        syntheticException: r
      }, n), {
        event_id: i
      }),
      this
    ), i;
  }
  /**
   * Capture a message for this scope.
   *
   * @param message The message to capture.
   * @param level An optional severity level to report the message with.
   * @param hint Optional additional data to attach to the Sentry event.
   * @returns the id of the captured message.
   */
  captureMessage(t, n, i) {
    const r = i && i.event_id ? i.event_id : K();
    if (!this._client)
      return E.warn("No client configured on scope - will not capture message!"), r;
    const o = new Error(t);
    return this._client.captureMessage(
      t,
      n,
      D(p({
        originalException: t,
        syntheticException: o
      }, i), {
        event_id: r
      }),
      this
    ), r;
  }
  /**
   * Captures a manually created event for this scope and sends it to Sentry.
   *
   * @param exception The event to capture.
   * @param hint Optional additional data to attach to the Sentry event.
   * @returns the id of the captured event.
   */
  captureEvent(t, n) {
    const i = n && n.event_id ? n.event_id : K();
    return this._client ? (this._client.captureEvent(t, D(p({}, n), { event_id: i }), this), i) : (E.warn("No client configured on scope - will not capture event!"), i);
  }
  /**
   * This will be called on every set call.
   */
  _notifyScopeListeners() {
    this._notifyingListeners || (this._notifyingListeners = !0, this._scopeListeners.forEach((t) => {
      t(this);
    }), this._notifyingListeners = !1);
  }
}
function Zp() {
  return Xi || (Xi = new Ne()), Xi;
}
function Sa() {
  return {
    traceId: K(),
    spanId: K().substring(16)
  };
}
const Uo = "7.120.3", Zd = parseFloat(Uo), qp = 100;
class qd {
  /** Is a {@link Layer}[] containing the client and scope */
  /** Contains the last event id of a captured event.  */
  /**
   * Creates a new instance of the hub, will push one {@link Layer} into the
   * internal stack on creation.
   *
   * @param client bound to the hub.
   * @param scope bound to the hub.
   * @param version number, higher number means higher priority.
   *
   * @deprecated Instantiation of Hub objects is deprecated and the constructor will be removed in version 8 of the SDK.
   *
   * If you are currently using the Hub for multi-client use like so:
   *
   * ```
   * // OLD
   * const hub = new Hub();
   * hub.bindClient(client);
   * makeMain(hub)
   * ```
   *
   * instead initialize the client as follows:
   *
   * ```
   * // NEW
   * Sentry.withIsolationScope(() => {
   *    Sentry.setCurrentClient(client);
   *    client.init();
   * });
   * ```
   *
   * If you are using the Hub to capture events like so:
   *
   * ```
   * // OLD
   * const client = new Client();
   * const hub = new Hub(client);
   * hub.captureException()
   * ```
   *
   * instead capture isolated events as follows:
   *
   * ```
   * // NEW
   * const client = new Client();
   * const scope = new Scope();
   * scope.setClient(client);
   * scope.captureException();
   * ```
   */
  constructor(t, n, i, r = Zd) {
    this._version = r;
    let o;
    n ? o = n : (o = new Ne(), o.setClient(t));
    let s;
    i ? s = i : (s = new Ne(), s.setClient(t)), this._stack = [{ scope: o }], t && this.bindClient(t), this._isolationScope = s;
  }
  /**
   * Checks if this hub's version is older than the given version.
   *
   * @param version A version number to compare to.
   * @return True if the given version is newer; otherwise false.
   *
   * @deprecated This will be removed in v8.
   */
  isOlderThan(t) {
    return this._version < t;
  }
  /**
   * This binds the given client to the current scope.
   * @param client An SDK client (client) instance.
   *
   * @deprecated Use `initAndBind()` directly, or `setCurrentClient()` and/or `client.init()` instead.
   */
  bindClient(t) {
    const n = this.getStackTop();
    n.client = t, n.scope.setClient(t), t && t.setupIntegrations && t.setupIntegrations();
  }
  /**
   * @inheritDoc
   *
   * @deprecated Use `withScope` instead.
   */
  pushScope() {
    const t = this.getScope().clone();
    return this.getStack().push({
      // eslint-disable-next-line deprecation/deprecation
      client: this.getClient(),
      scope: t
    }), t;
  }
  /**
   * @inheritDoc
   *
   * @deprecated Use `withScope` instead.
   */
  popScope() {
    return this.getStack().length <= 1 ? !1 : !!this.getStack().pop();
  }
  /**
   * @inheritDoc
   *
   * @deprecated Use `Sentry.withScope()` instead.
   */
  withScope(t) {
    const n = this.pushScope();
    let i;
    try {
      i = t(n);
    } catch (r) {
      throw this.popScope(), r;
    }
    return Ci(i) ? i.then(
      (r) => (this.popScope(), r),
      (r) => {
        throw this.popScope(), r;
      }
    ) : (this.popScope(), i);
  }
  /**
   * @inheritDoc
   *
   * @deprecated Use `Sentry.getClient()` instead.
   */
  getClient() {
    return this.getStackTop().client;
  }
  /**
   * Returns the scope of the top stack.
   *
   * @deprecated Use `Sentry.getCurrentScope()` instead.
   */
  getScope() {
    return this.getStackTop().scope;
  }
  /**
   * @deprecated Use `Sentry.getIsolationScope()` instead.
   */
  getIsolationScope() {
    return this._isolationScope;
  }
  /**
   * Returns the scope stack for domains or the process.
   * @deprecated This will be removed in v8.
   */
  getStack() {
    return this._stack;
  }
  /**
   * Returns the topmost scope layer in the order domain > local > process.
   * @deprecated This will be removed in v8.
   */
  getStackTop() {
    return this._stack[this._stack.length - 1];
  }
  /**
   * @inheritDoc
   *
   * @deprecated Use `Sentry.captureException()` instead.
   */
  captureException(t, n) {
    const i = this._lastEventId = n && n.event_id ? n.event_id : K(), r = new Error("Sentry syntheticException");
    return this.getScope().captureException(t, D(p({
      originalException: t,
      syntheticException: r
    }, n), {
      event_id: i
    })), i;
  }
  /**
   * @inheritDoc
   *
   * @deprecated Use  `Sentry.captureMessage()` instead.
   */
  captureMessage(t, n, i) {
    const r = this._lastEventId = i && i.event_id ? i.event_id : K(), o = new Error(t);
    return this.getScope().captureMessage(t, n, D(p({
      originalException: t,
      syntheticException: o
    }, i), {
      event_id: r
    })), r;
  }
  /**
   * @inheritDoc
   *
   * @deprecated Use `Sentry.captureEvent()` instead.
   */
  captureEvent(t, n) {
    const i = n && n.event_id ? n.event_id : K();
    return t.type || (this._lastEventId = i), this.getScope().captureEvent(t, D(p({}, n), { event_id: i })), i;
  }
  /**
   * @inheritDoc
   *
   * @deprecated This will be removed in v8.
   */
  lastEventId() {
    return this._lastEventId;
  }
  /**
   * @inheritDoc
   *
   * @deprecated Use `Sentry.addBreadcrumb()` instead.
   */
  addBreadcrumb(t, n) {
    const { scope: i, client: r } = this.getStackTop();
    if (!r) return;
    const { beforeBreadcrumb: o = null, maxBreadcrumbs: s = qp } = r.getOptions && r.getOptions() || {};
    if (s <= 0) return;
    const a = Di(), c = p({ timestamp: a }, t), u = o ? Ni(() => o(c, n)) : c;
    u !== null && (r.emit && r.emit("beforeAddBreadcrumb", u, n), i.addBreadcrumb(u, s));
  }
  /**
   * @inheritDoc
   * @deprecated Use `Sentry.setUser()` instead.
   */
  setUser(t) {
    this.getScope().setUser(t), this.getIsolationScope().setUser(t);
  }
  /**
   * @inheritDoc
   * @deprecated Use `Sentry.setTags()` instead.
   */
  setTags(t) {
    this.getScope().setTags(t), this.getIsolationScope().setTags(t);
  }
  /**
   * @inheritDoc
   * @deprecated Use `Sentry.setExtras()` instead.
   */
  setExtras(t) {
    this.getScope().setExtras(t), this.getIsolationScope().setExtras(t);
  }
  /**
   * @inheritDoc
   * @deprecated Use `Sentry.setTag()` instead.
   */
  setTag(t, n) {
    this.getScope().setTag(t, n), this.getIsolationScope().setTag(t, n);
  }
  /**
   * @inheritDoc
   * @deprecated Use `Sentry.setExtra()` instead.
   */
  setExtra(t, n) {
    this.getScope().setExtra(t, n), this.getIsolationScope().setExtra(t, n);
  }
  /**
   * @inheritDoc
   * @deprecated Use `Sentry.setContext()` instead.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setContext(t, n) {
    this.getScope().setContext(t, n), this.getIsolationScope().setContext(t, n);
  }
  /**
   * @inheritDoc
   *
   * @deprecated Use `getScope()` directly.
   */
  configureScope(t) {
    const { scope: n, client: i } = this.getStackTop();
    i && t(n);
  }
  /**
   * @inheritDoc
   */
  // eslint-disable-next-line deprecation/deprecation
  run(t) {
    const n = ja(this);
    try {
      t(this);
    } finally {
      ja(n);
    }
  }
  /**
   * @inheritDoc
   * @deprecated Use `Sentry.getClient().getIntegrationByName()` instead.
   */
  getIntegration(t) {
    const n = this.getClient();
    if (!n) return null;
    try {
      return n.getIntegration(t);
    } catch (i) {
      return C && E.warn(`Cannot retrieve integration ${t.id} from the current Hub`), null;
    }
  }
  /**
   * Starts a new `Transaction` and returns it. This is the entry point to manual tracing instrumentation.
   *
   * A tree structure can be built by adding child spans to the transaction, and child spans to other spans. To start a
   * new child span within the transaction or any span, call the respective `.startChild()` method.
   *
   * Every child span must be finished before the transaction is finished, otherwise the unfinished spans are discarded.
   *
   * The transaction must be finished with a call to its `.end()` method, at which point the transaction with all its
   * finished child spans will be sent to Sentry.
   *
   * @param context Properties of the new `Transaction`.
   * @param customSamplingContext Information given to the transaction sampling function (along with context-dependent
   * default values). See {@link Options.tracesSampler}.
   *
   * @returns The transaction which was just started
   *
   * @deprecated Use `startSpan()`, `startSpanManual()` or `startInactiveSpan()` instead.
   */
  startTransaction(t, n) {
    const i = this._callExtensionMethod("startTransaction", t, n);
    return C && !i && (this.getClient() ? E.warn(`Tracing extension 'startTransaction' has not been added. Call 'addTracingExtensions' before calling 'init':
Sentry.addTracingExtensions();
Sentry.init({...});
`) : E.warn(
      "Tracing extension 'startTransaction' is missing. You should 'init' the SDK before calling 'startTransaction'"
    )), i;
  }
  /**
   * @inheritDoc
   * @deprecated Use `spanToTraceHeader()` instead.
   */
  traceHeaders() {
    return this._callExtensionMethod("traceHeaders");
  }
  /**
   * @inheritDoc
   *
   * @deprecated Use top level `captureSession` instead.
   */
  captureSession(t = !1) {
    if (t)
      return this.endSession();
    this._sendSessionUpdate();
  }
  /**
   * @inheritDoc
   * @deprecated Use top level `endSession` instead.
   */
  endSession() {
    const n = this.getStackTop().scope, i = n.getSession();
    i && Yd(i), this._sendSessionUpdate(), n.setSession();
  }
  /**
   * @inheritDoc
   * @deprecated Use top level `startSession` instead.
   */
  startSession(t) {
    const { scope: n, client: i } = this.getStackTop(), { release: r, environment: o = bi } = i && i.getOptions() || {}, { userAgent: s } = G.navigator || {}, a = Ud(p(p({
      release: r,
      environment: o,
      user: n.getUser()
    }, s && { userAgent: s }), t)), c = n.getSession && n.getSession();
    return c && c.status === "ok" && Je(c, { status: "exited" }), this.endSession(), n.setSession(a), a;
  }
  /**
   * Returns if default PII should be sent to Sentry and propagated in ourgoing requests
   * when Tracing is used.
   *
   * @deprecated Use top-level `getClient().getOptions().sendDefaultPii` instead. This function
   * only unnecessarily increased API surface but only wrapped accessing the option.
   */
  shouldSendDefaultPii() {
    const t = this.getClient(), n = t && t.getOptions();
    return !!(n && n.sendDefaultPii);
  }
  /**
   * Sends the current Session on the scope
   */
  _sendSessionUpdate() {
    const { scope: t, client: n } = this.getStackTop(), i = t.getSession();
    i && n && n.captureSession && n.captureSession(i);
  }
  /**
   * Calls global extension method and binding current instance to the function call
   */
  // @ts-expect-error Function lacks ending return statement and return type does not include 'undefined'. ts(2366)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  _callExtensionMethod(t, ...n) {
    const r = fn().__SENTRY__;
    if (r && r.extensions && typeof r.extensions[t] == "function")
      return r.extensions[t].apply(this, n);
    C && E.warn(`Extension method ${t} couldn't be found, doing nothing.`);
  }
}
function fn() {
  return G.__SENTRY__ = G.__SENTRY__ || {
    extensions: {},
    hub: void 0
  }, G;
}
function ja(e) {
  const t = fn(), n = Yo(t);
  return Xd(t, e), n;
}
function ee() {
  const e = fn();
  if (e.__SENTRY__ && e.__SENTRY__.acs) {
    const t = e.__SENTRY__.acs.getCurrentHub();
    if (t)
      return t;
  }
  return Xp(e);
}
function et() {
  return ee().getIsolationScope();
}
function Xp(e = fn()) {
  return (!Jp(e) || // eslint-disable-next-line deprecation/deprecation
  Yo(e).isOlderThan(Zd)) && Xd(e, new qd()), Yo(e);
}
function Jp(e) {
  return !!(e && e.__SENTRY__ && e.__SENTRY__.hub);
}
function Yo(e) {
  return Ld("hub", () => new qd(), e);
}
function Xd(e, t) {
  if (!e) return !1;
  const n = e.__SENTRY__ = e.__SENTRY__ || {};
  return n.hub = t, !0;
}
function tt(e) {
  return ee().getScope().getTransaction();
}
let Oa = !1;
function Vp() {
  Oa || (Oa = !0, op(Bo), ap(Bo));
}
function Bo() {
  const e = tt();
  if (e) {
    const t = "internal_error";
    C && E.log(`[Tracing] Transaction: ${t} -> Global error occured`), e.setStatus(t);
  }
}
Bo.tag = "sentry_tracingErrorCallback";
var ka;
(function(e) {
  const t = "ok";
  e.Ok = t;
  const n = "deadline_exceeded";
  e.DeadlineExceeded = n;
  const i = "unauthenticated";
  e.Unauthenticated = i;
  const r = "permission_denied";
  e.PermissionDenied = r;
  const o = "not_found";
  e.NotFound = o;
  const s = "resource_exhausted";
  e.ResourceExhausted = s;
  const a = "invalid_argument";
  e.InvalidArgument = a;
  const c = "unimplemented";
  e.Unimplemented = c;
  const u = "unavailable";
  e.Unavailable = u;
  const d = "internal_error";
  e.InternalError = d;
  const l = "unknown_error";
  e.UnknownError = l;
  const g = "cancelled";
  e.Cancelled = g;
  const f = "already_exists";
  e.AlreadyExists = f;
  const h = "failed_precondition";
  e.FailedPrecondition = h;
  const m = "aborted";
  e.Aborted = m;
  const M = "out_of_range";
  e.OutOfRange = M;
  const I = "data_loss";
  e.DataLoss = I;
})(ka || (ka = {}));
function Kp(e) {
  if (e < 400 && e >= 100)
    return "ok";
  if (e >= 400 && e < 500)
    switch (e) {
      case 401:
        return "unauthenticated";
      case 403:
        return "permission_denied";
      case 404:
        return "not_found";
      case 409:
        return "already_exists";
      case 413:
        return "failed_precondition";
      case 429:
        return "resource_exhausted";
      default:
        return "invalid_argument";
    }
  if (e >= 500 && e < 600)
    switch (e) {
      case 501:
        return "unimplemented";
      case 503:
        return "unavailable";
      case 504:
        return "deadline_exceeded";
      default:
        return "internal_error";
    }
  return "unknown_error";
}
function Ts(e, t) {
  e.setTag("http.status_code", String(t)), e.setData("http.response.status_code", t);
  const n = Kp(t);
  n !== "unknown_error" && e.setStatus(n);
}
function _t(e) {
  if (typeof __SENTRY_TRACING__ == "boolean" && !__SENTRY_TRACING__)
    return !1;
  const t = Z(), n = e || t && t.getOptions();
  return !!n && (n.enableTracing || "tracesSampleRate" in n || "tracesSampler" in n);
}
function Jd(e) {
  if (!_t())
    return;
  const t = th(e), n = ee(), i = e.scope ? (
    // eslint-disable-next-line deprecation/deprecation
    e.scope.getSpan()
  ) : _s();
  if (e.onlyIfParent && !i)
    return;
  const s = (e.scope || ye()).clone();
  return eh(n, {
    parentSpan: i,
    spanContext: t,
    forceTransaction: e.forceTransaction,
    scope: s
  });
}
function _s() {
  return ye().getSpan();
}
function eh(e, {
  parentSpan: t,
  spanContext: n,
  forceTransaction: i,
  scope: r
}) {
  if (!_t())
    return;
  const o = et();
  let s;
  if (t && !i)
    s = t.startChild(n);
  else if (t) {
    const a = wt(t), { traceId: c, spanId: u } = t.spanContext(), d = Cs(t);
    s = e.startTransaction(D(p({
      traceId: c,
      parentSpanId: u,
      parentSampled: d
    }, n), {
      metadata: p({
        dynamicSamplingContext: a
      }, n.metadata)
    }));
  } else {
    const { traceId: a, dsc: c, parentSpanId: u, sampled: d } = p(p({}, o.getPropagationContext()), r.getPropagationContext());
    s = e.startTransaction(D(p({
      traceId: a,
      parentSpanId: u,
      parentSampled: d
    }, n), {
      metadata: p({
        dynamicSamplingContext: c
      }, n.metadata)
    }));
  }
  return r.setSpan(s), nh(s, r, o), s;
}
function th(e) {
  if (e.startTime) {
    const t = p({}, e);
    return t.startTimestamp = ji(e.startTime), delete t.startTime, t;
  }
  return e;
}
const Vd = "_sentryScope", Kd = "_sentryIsolationScope";
function nh(e, t, n) {
  e && (xo(e, Kd, n), xo(e, Vd, t));
}
function ih(e) {
  return {
    scope: e[Vd],
    isolationScope: e[Kd]
  };
}
const ze = "sentry.source", pt = "sentry.sample_rate", Nn = "sentry.op", ht = "sentry.origin", rh = "profile_id";
class el {
  constructor(t = 1e3) {
    this._maxlen = t, this.spans = [];
  }
  /**
   * This is just so that we don't run out of memory while recording a lot
   * of spans. At some point we just stop and flush out the start of the
   * trace tree (i.e.the first n spans with the smallest
   * start_timestamp).
   */
  add(t) {
    this.spans.length > this._maxlen ? t.spanRecorder = void 0 : this.spans.push(t);
  }
}
class ki {
  /**
   * Tags for the span.
   * @deprecated Use `spanToJSON(span).atttributes` instead.
   */
  /**
   * Data for the span.
   * @deprecated Use `spanToJSON(span).atttributes` instead.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  /**
   * List of spans that were finalized
   *
   * @deprecated This property will no longer be public. Span recording will be handled internally.
   */
  /**
   * @inheritDoc
   * @deprecated Use top level `Sentry.getRootSpan()` instead
   */
  /**
   * The instrumenter that created this span.
   *
   * TODO (v8): This can probably be replaced by an `instanceOf` check of the span class.
   *            the instrumenter can only be sentry or otel so we can check the span instance
   *            to verify which one it is and remove this field entirely.
   *
   * @deprecated This field will be removed.
   */
  /** Epoch timestamp in seconds when the span started. */
  /** Epoch timestamp in seconds when the span ended. */
  /** Internal keeper of the status */
  /**
   * You should never call the constructor manually, always use `Sentry.startTransaction()`
   * or call `startChild()` on an existing span.
   * @internal
   * @hideconstructor
   * @hidden
   */
  constructor(t = {}) {
    this._traceId = t.traceId || K(), this._spanId = t.spanId || K().substring(16), this._startTime = t.startTimestamp || dn(), this.tags = t.tags ? p({}, t.tags) : {}, this.data = t.data ? p({}, t.data) : {}, this.instrumenter = t.instrumenter || "sentry", this._attributes = {}, this.setAttributes(p({
      [ht]: t.origin || "manual",
      [Nn]: t.op
    }, t.attributes)), this._name = t.name || t.description, t.parentSpanId && (this._parentSpanId = t.parentSpanId), "sampled" in t && (this._sampled = t.sampled), t.status && (this._status = t.status), t.endTimestamp && (this._endTime = t.endTimestamp), t.exclusiveTime !== void 0 && (this._exclusiveTime = t.exclusiveTime), this._measurements = t.measurements ? p({}, t.measurements) : {};
  }
  // This rule conflicts with another eslint rule :(
  /* eslint-disable @typescript-eslint/member-ordering */
  /**
   * An alias for `description` of the Span.
   * @deprecated Use `spanToJSON(span).description` instead.
   */
  get name() {
    return this._name || "";
  }
  /**
   * Update the name of the span.
   * @deprecated Use `spanToJSON(span).description` instead.
   */
  set name(t) {
    this.updateName(t);
  }
  /**
   * Get the description of the Span.
   * @deprecated Use `spanToJSON(span).description` instead.
   */
  get description() {
    return this._name;
  }
  /**
   * Get the description of the Span.
   * @deprecated Use `spanToJSON(span).description` instead.
   */
  set description(t) {
    this._name = t;
  }
  /**
   * The ID of the trace.
   * @deprecated Use `spanContext().traceId` instead.
   */
  get traceId() {
    return this._traceId;
  }
  /**
   * The ID of the trace.
   * @deprecated You cannot update the traceId of a span after span creation.
   */
  set traceId(t) {
    this._traceId = t;
  }
  /**
   * The ID of the span.
   * @deprecated Use `spanContext().spanId` instead.
   */
  get spanId() {
    return this._spanId;
  }
  /**
   * The ID of the span.
   * @deprecated You cannot update the spanId of a span after span creation.
   */
  set spanId(t) {
    this._spanId = t;
  }
  /**
   * @inheritDoc
   *
   * @deprecated Use `startSpan` functions instead.
   */
  set parentSpanId(t) {
    this._parentSpanId = t;
  }
  /**
   * @inheritDoc
   *
   * @deprecated Use `spanToJSON(span).parent_span_id` instead.
   */
  get parentSpanId() {
    return this._parentSpanId;
  }
  /**
   * Was this span chosen to be sent as part of the sample?
   * @deprecated Use `isRecording()` instead.
   */
  get sampled() {
    return this._sampled;
  }
  /**
   * Was this span chosen to be sent as part of the sample?
   * @deprecated You cannot update the sampling decision of a span after span creation.
   */
  set sampled(t) {
    this._sampled = t;
  }
  /**
   * Attributes for the span.
   * @deprecated Use `spanToJSON(span).atttributes` instead.
   */
  get attributes() {
    return this._attributes;
  }
  /**
   * Attributes for the span.
   * @deprecated Use `setAttributes()` instead.
   */
  set attributes(t) {
    this._attributes = t;
  }
  /**
   * Timestamp in seconds (epoch time) indicating when the span started.
   * @deprecated Use `spanToJSON()` instead.
   */
  get startTimestamp() {
    return this._startTime;
  }
  /**
   * Timestamp in seconds (epoch time) indicating when the span started.
   * @deprecated In v8, you will not be able to update the span start time after creation.
   */
  set startTimestamp(t) {
    this._startTime = t;
  }
  /**
   * Timestamp in seconds when the span ended.
   * @deprecated Use `spanToJSON()` instead.
   */
  get endTimestamp() {
    return this._endTime;
  }
  /**
   * Timestamp in seconds when the span ended.
   * @deprecated Set the end time via `span.end()` instead.
   */
  set endTimestamp(t) {
    this._endTime = t;
  }
  /**
   * The status of the span.
   *
   * @deprecated Use `spanToJSON().status` instead to get the status.
   */
  get status() {
    return this._status;
  }
  /**
   * The status of the span.
   *
   * @deprecated Use `.setStatus()` instead to set or update the status.
   */
  set status(t) {
    this._status = t;
  }
  /**
   * Operation of the span
   *
   * @deprecated Use `spanToJSON().op` to read the op instead.
   */
  get op() {
    return this._attributes[Nn];
  }
  /**
   * Operation of the span
   *
   * @deprecated Use `startSpan()` functions to set or `span.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_OP, 'op')
   *             to update the span instead.
   */
  set op(t) {
    this.setAttribute(Nn, t);
  }
  /**
   * The origin of the span, giving context about what created the span.
   *
   * @deprecated Use `spanToJSON().origin` to read the origin instead.
   */
  get origin() {
    return this._attributes[ht];
  }
  /**
   * The origin of the span, giving context about what created the span.
   *
   * @deprecated Use `startSpan()` functions to set the origin instead.
   */
  set origin(t) {
    this.setAttribute(ht, t);
  }
  /* eslint-enable @typescript-eslint/member-ordering */
  /** @inheritdoc */
  spanContext() {
    const { _spanId: t, _traceId: n, _sampled: i } = this;
    return {
      spanId: t,
      traceId: n,
      traceFlags: i ? Bd : Lp
    };
  }
  /**
   * Creates a new `Span` while setting the current `Span.id` as `parentSpanId`.
   * Also the `sampled` decision will be inherited.
   *
   * @deprecated Use `startSpan()`, `startSpanManual()` or `startInactiveSpan()` instead.
   */
  startChild(t) {
    const n = new ki(D(p({}, t), {
      parentSpanId: this._spanId,
      sampled: this._sampled,
      traceId: this._traceId
    }));
    n.spanRecorder = this.spanRecorder, n.spanRecorder && n.spanRecorder.add(n);
    const i = ci(this);
    if (n.transaction = i, C && i) {
      const r = t && t.op || "< unknown op >", o = W(n).description || "< unknown name >", s = i.spanContext().spanId, a = `[Tracing] Starting '${r}' span on transaction '${o}' (${s}).`;
      E.log(a), this._logMessage = a;
    }
    return n;
  }
  /**
   * Sets the tag attribute on the current span.
   *
   * Can also be used to unset a tag, by passing `undefined`.
   *
   * @param key Tag key
   * @param value Tag value
   * @deprecated Use `setAttribute()` instead.
   */
  setTag(t, n) {
    return this.tags = D(p({}, this.tags), { [t]: n }), this;
  }
  /**
   * Sets the data attribute on the current span
   * @param key Data key
   * @param value Data value
   * @deprecated Use `setAttribute()` instead.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setData(t, n) {
    return this.data = D(p({}, this.data), { [t]: n }), this;
  }
  /** @inheritdoc */
  setAttribute(t, n) {
    n === void 0 ? delete this._attributes[t] : this._attributes[t] = n;
  }
  /** @inheritdoc */
  setAttributes(t) {
    Object.keys(t).forEach((n) => this.setAttribute(n, t[n]));
  }
  /**
   * @inheritDoc
   */
  setStatus(t) {
    return this._status = t, this;
  }
  /**
   * @inheritDoc
   * @deprecated Use top-level `setHttpStatus()` instead.
   */
  setHttpStatus(t) {
    return Ts(this, t), this;
  }
  /**
   * @inheritdoc
   *
   * @deprecated Use `.updateName()` instead.
   */
  setName(t) {
    this.updateName(t);
  }
  /**
   * @inheritDoc
   */
  updateName(t) {
    return this._name = t, this;
  }
  /**
   * @inheritDoc
   *
   * @deprecated Use `spanToJSON(span).status === 'ok'` instead.
   */
  isSuccess() {
    return this._status === "ok";
  }
  /**
   * @inheritDoc
   *
   * @deprecated Use `.end()` instead.
   */
  finish(t) {
    return this.end(t);
  }
  /** @inheritdoc */
  end(t) {
    if (this._endTime)
      return;
    const n = ci(this);
    if (C && // Don't call this for transactions
    n && n.spanContext().spanId !== this._spanId) {
      const i = this._logMessage;
      i && E.log(i.replace("Starting", "Finishing"));
    }
    this._endTime = ji(t);
  }
  /**
   * @inheritDoc
   *
   * @deprecated Use `spanToTraceHeader()` instead.
   */
  toTraceparent() {
    return Si(this);
  }
  /**
   * @inheritDoc
   *
   * @deprecated Use `spanToJSON()` or access the fields directly instead.
   */
  toContext() {
    return ie({
      data: this._getData(),
      description: this._name,
      endTimestamp: this._endTime,
      // eslint-disable-next-line deprecation/deprecation
      op: this.op,
      parentSpanId: this._parentSpanId,
      sampled: this._sampled,
      spanId: this._spanId,
      startTimestamp: this._startTime,
      status: this._status,
      // eslint-disable-next-line deprecation/deprecation
      tags: this.tags,
      traceId: this._traceId
    });
  }
  /**
   * @inheritDoc
   *
   * @deprecated Update the fields directly instead.
   */
  updateWithContext(t) {
    return this.data = t.data || {}, this._name = t.name || t.description, this._endTime = t.endTimestamp, this.op = t.op, this._parentSpanId = t.parentSpanId, this._sampled = t.sampled, this._spanId = t.spanId || this._spanId, this._startTime = t.startTimestamp || this._startTime, this._status = t.status, this.tags = t.tags || {}, this._traceId = t.traceId || this._traceId, this;
  }
  /**
   * @inheritDoc
   *
   * @deprecated Use `spanToTraceContext()` util function instead.
   */
  getTraceContext() {
    return Es(this);
  }
  /**
   * Get JSON representation of this span.
   *
   * @hidden
   * @internal This method is purely for internal purposes and should not be used outside
   * of SDK code. If you need to get a JSON representation of a span,
   * use `spanToJSON(span)` instead.
   */
  getSpanJSON() {
    return ie({
      data: this._getData(),
      description: this._name,
      op: this._attributes[Nn],
      parent_span_id: this._parentSpanId,
      span_id: this._spanId,
      start_timestamp: this._startTime,
      status: this._status,
      // eslint-disable-next-line deprecation/deprecation
      tags: Object.keys(this.tags).length > 0 ? this.tags : void 0,
      timestamp: this._endTime,
      trace_id: this._traceId,
      origin: this._attributes[ht],
      _metrics_summary: void 0,
      profile_id: this._attributes[rh],
      exclusive_time: this._exclusiveTime,
      measurements: Object.keys(this._measurements).length > 0 ? this._measurements : void 0
    });
  }
  /** @inheritdoc */
  isRecording() {
    return !this._endTime && !!this._sampled;
  }
  /**
   * Convert the object to JSON.
   * @deprecated Use `spanToJSON(span)` instead.
   */
  toJSON() {
    return this.getSpanJSON();
  }
  /**
   * Get the merged data for this span.
   * For now, this combines `data` and `attributes` together,
   * until eventually we can ingest `attributes` directly.
   */
  _getData() {
    const { data: t, _attributes: n } = this, i = Object.keys(t).length > 0, r = Object.keys(n).length > 0;
    if (!(!i && !r))
      return i && r ? p(p({}, t), n) : i ? t : n;
  }
}
class tl extends ki {
  /**
   * The reference to the current hub.
   */
  // eslint-disable-next-line deprecation/deprecation
  // DO NOT yet remove this property, it is used in a hack for v7 backwards compatibility.
  /**
   * This constructor should never be called manually. Those instrumenting tracing should use
   * `Sentry.startTransaction()`, and internal methods should use `hub.startTransaction()`.
   * @internal
   * @hideconstructor
   * @hidden
   *
   * @deprecated Transactions will be removed in v8. Use spans instead.
   */
  // eslint-disable-next-line deprecation/deprecation
  constructor(t, n) {
    super(t), this._contexts = {}, this._hub = n || ee(), this._name = t.name || "", this._metadata = p({}, t.metadata), this._trimEnd = t.trimEnd, this.transaction = this;
    const i = this._metadata.dynamicSamplingContext;
    i && (this._frozenDynamicSamplingContext = p({}, i));
  }
  // This sadly conflicts with the getter/setter ordering :(
  /* eslint-disable @typescript-eslint/member-ordering */
  /**
   * Getter for `name` property.
   * @deprecated Use `spanToJSON(span).description` instead.
   */
  get name() {
    return this._name;
  }
  /**
   * Setter for `name` property, which also sets `source` as custom.
   * @deprecated Use `updateName()` and `setMetadata()` instead.
   */
  set name(t) {
    this.setName(t);
  }
  /**
   * Get the metadata for this transaction.
   * @deprecated Use `spanGetMetadata(transaction)` instead.
   */
  get metadata() {
    return p(p(p({
      // Defaults
      // eslint-disable-next-line deprecation/deprecation
      source: "custom",
      spanMetadata: {}
    }, this._metadata), this._attributes[ze] && {
      source: this._attributes[ze]
    }), this._attributes[pt] && {
      sampleRate: this._attributes[pt]
    });
  }
  /**
   * Update the metadata for this transaction.
   * @deprecated Use `spanGetMetadata(transaction)` instead.
   */
  set metadata(t) {
    this._metadata = t;
  }
  /* eslint-enable @typescript-eslint/member-ordering */
  /**
   * Setter for `name` property, which also sets `source` on the metadata.
   *
   * @deprecated Use `.updateName()` and `.setAttribute()` instead.
   */
  setName(t, n = "custom") {
    this._name = t, this.setAttribute(ze, n);
  }
  /** @inheritdoc */
  updateName(t) {
    return this._name = t, this;
  }
  /**
   * Attaches SpanRecorder to the span itself
   * @param maxlen maximum number of spans that can be recorded
   */
  initSpanRecorder(t = 1e3) {
    this.spanRecorder || (this.spanRecorder = new el(t)), this.spanRecorder.add(this);
  }
  /**
   * Set the context of a transaction event.
   * @deprecated Use either `.setAttribute()`, or set the context on the scope before creating the transaction.
   */
  setContext(t, n) {
    n === null ? delete this._contexts[t] : this._contexts[t] = n;
  }
  /**
   * @inheritDoc
   *
   * @deprecated Use top-level `setMeasurement()` instead.
   */
  setMeasurement(t, n, i = "") {
    this._measurements[t] = { value: n, unit: i };
  }
  /**
   * Store metadata on this transaction.
   * @deprecated Use attributes or store data on the scope instead.
   */
  setMetadata(t) {
    this._metadata = p(p({}, this._metadata), t);
  }
  /**
   * @inheritDoc
   */
  end(t) {
    const n = ji(t), i = this._finishTransaction(n);
    if (i)
      return this._hub.captureEvent(i);
  }
  /**
   * @inheritDoc
   */
  toContext() {
    const t = super.toContext();
    return ie(D(p({}, t), {
      name: this._name,
      trimEnd: this._trimEnd
    }));
  }
  /**
   * @inheritDoc
   */
  updateWithContext(t) {
    return super.updateWithContext(t), this._name = t.name || "", this._trimEnd = t.trimEnd, this;
  }
  /**
   * @inheritdoc
   *
   * @experimental
   *
   * @deprecated Use top-level `getDynamicSamplingContextFromSpan` instead.
   */
  getDynamicSamplingContext() {
    return wt(this);
  }
  /**
   * Override the current hub with a new one.
   * Used if you want another hub to finish the transaction.
   *
   * @internal
   */
  // eslint-disable-next-line deprecation/deprecation
  setHub(t) {
    this._hub = t;
  }
  /**
   * Get the profile id of the transaction.
   */
  getProfileId() {
    if (this._contexts !== void 0 && this._contexts.profile !== void 0)
      return this._contexts.profile.profile_id;
  }
  /**
   * Finish the transaction & prepare the event to send to Sentry.
   */
  _finishTransaction(t) {
    if (this._endTime !== void 0)
      return;
    this._name || (C && E.warn("Transaction has no name, falling back to `<unlabeled transaction>`."), this._name = "<unlabeled transaction>"), super.end(t);
    const n = this._hub.getClient();
    if (n && n.emit && n.emit("finishTransaction", this), this._sampled !== !0) {
      C && E.log("[Tracing] Discarding transaction because its trace was not chosen to be sampled."), n && n.recordDroppedEvent("sample_rate", "transaction");
      return;
    }
    const i = this.spanRecorder ? (
      // eslint-disable-next-line deprecation/deprecation
      this.spanRecorder.spans.filter((d) => d !== this && W(d).timestamp)
    ) : [];
    if (this._trimEnd && i.length > 0) {
      const d = i.map((l) => W(l).timestamp).filter(Boolean);
      this._endTime = d.reduce((l, g) => l > g ? l : g);
    }
    const { scope: r, isolationScope: o } = ih(this), { metadata: s } = this, { source: a } = s, c = p({
      contexts: D(p({}, this._contexts), {
        // We don't want to override trace context
        trace: Es(this)
      }),
      // TODO: Pass spans serialized via `spanToJSON()` here instead in v8.
      spans: i,
      start_timestamp: this._startTime,
      // eslint-disable-next-line deprecation/deprecation
      tags: this.tags,
      timestamp: this._endTime,
      transaction: this._name,
      type: "transaction",
      sdkProcessingMetadata: p(D(p({}, s), {
        capturedSpanScope: r,
        capturedSpanIsolationScope: o
      }), ie({
        dynamicSamplingContext: wt(this)
      })),
      _metrics_summary: void 0
    }, a && {
      transaction_info: {
        source: a
      }
    });
    return Object.keys(this._measurements).length > 0 && (C && E.log(
      "[Measurements] Adding measurements to transaction",
      JSON.stringify(this._measurements, void 0, 2)
    ), c.measurements = this._measurements), C && E.log(`[Tracing] Finishing ${this.op} transaction: ${this._name}.`), c;
  }
}
const Jn = {
  idleTimeout: 1e3,
  finalTimeout: 3e4,
  heartbeatInterval: 5e3
}, oh = "finishReason", lt = [
  "heartbeatFailed",
  "idleTimeout",
  "documentHidden",
  "finalTimeout",
  "externalFinish",
  "cancelled"
];
class sh extends el {
  constructor(t, n, i, r) {
    super(r), this._pushActivity = t, this._popActivity = n, this.transactionSpanId = i;
  }
  /**
   * @inheritDoc
   */
  add(t) {
    if (t.spanContext().spanId !== this.transactionSpanId) {
      const n = t.end;
      t.end = (...i) => (this._popActivity(t.spanContext().spanId), n.apply(t, i)), W(t).timestamp === void 0 && this._pushActivity(t.spanContext().spanId);
    }
    super.add(t);
  }
}
class ah extends tl {
  // Activities store a list of active spans
  // Track state of activities in previous heartbeat
  // Amount of times heartbeat has counted. Will cause transaction to finish after 3 beats.
  // We should not use heartbeat if we finished a transaction
  // Idle timeout was canceled and we should finish the transaction with the last span end.
  /**
   * Timer that tracks Transaction idleTimeout
   */
  /**
   * @deprecated Transactions will be removed in v8. Use spans instead.
   */
  constructor(t, n, i = Jn.idleTimeout, r = Jn.finalTimeout, o = Jn.heartbeatInterval, s = !1, a = !1) {
    super(t, n), this._idleHub = n, this._idleTimeout = i, this._finalTimeout = r, this._heartbeatInterval = o, this._onScope = s, this.activities = {}, this._heartbeatCounter = 0, this._finished = !1, this._idleTimeoutCanceledPermanently = !1, this._beforeFinishCallbacks = [], this._finishReason = lt[4], this._autoFinishAllowed = !a, s && (C && E.log(`Setting idle transaction on scope. Span ID: ${this.spanContext().spanId}`), n.getScope().setSpan(this)), a || this._restartIdleTimeout(), setTimeout(() => {
      this._finished || (this.setStatus("deadline_exceeded"), this._finishReason = lt[3], this.end());
    }, this._finalTimeout);
  }
  /** {@inheritDoc} */
  end(t) {
    const n = ji(t);
    if (this._finished = !0, this.activities = {}, this.op === "ui.action.click" && this.setAttribute(oh, this._finishReason), this.spanRecorder) {
      C && // eslint-disable-next-line deprecation/deprecation
      E.log("[Tracing] finishing IdleTransaction", new Date(n * 1e3).toISOString(), this.op);
      for (const i of this._beforeFinishCallbacks)
        i(this, n);
      this.spanRecorder.spans = this.spanRecorder.spans.filter((i) => {
        if (i.spanContext().spanId === this.spanContext().spanId)
          return !0;
        W(i).timestamp || (i.setStatus("cancelled"), i.end(n), C && E.log("[Tracing] cancelling span since transaction ended early", JSON.stringify(i, void 0, 2)));
        const { start_timestamp: r, timestamp: o } = W(i), s = r && r < n, a = (this._finalTimeout + this._idleTimeout) / 1e3, c = o && r && o - r < a;
        if (C) {
          const u = JSON.stringify(i, void 0, 2);
          s ? c || E.log("[Tracing] discarding Span since it finished after Transaction final timeout", u) : E.log("[Tracing] discarding Span since it happened after Transaction was finished", u);
        }
        return s && c;
      }), C && E.log("[Tracing] flushing IdleTransaction");
    } else
      C && E.log("[Tracing] No active IdleTransaction");
    if (this._onScope) {
      const i = this._idleHub.getScope();
      i.getTransaction() === this && i.setSpan(void 0);
    }
    return super.end(t);
  }
  /**
   * Register a callback function that gets executed before the transaction finishes.
   * Useful for cleanup or if you want to add any additional spans based on current context.
   *
   * This is exposed because users have no other way of running something before an idle transaction
   * finishes.
   */
  registerBeforeFinishCallback(t) {
    this._beforeFinishCallbacks.push(t);
  }
  /**
   * @inheritDoc
   */
  initSpanRecorder(t) {
    if (!this.spanRecorder) {
      const n = (r) => {
        this._finished || this._pushActivity(r);
      }, i = (r) => {
        this._finished || this._popActivity(r);
      };
      this.spanRecorder = new sh(n, i, this.spanContext().spanId, t), C && E.log("Starting heartbeat"), this._pingHeartbeat();
    }
    this.spanRecorder.add(this);
  }
  /**
   * Cancels the existing idle timeout, if there is one.
   * @param restartOnChildSpanChange Default is `true`.
   *                                 If set to false the transaction will end
   *                                 with the last child span.
   */
  cancelIdleTimeout(t, {
    restartOnChildSpanChange: n
  } = {
    restartOnChildSpanChange: !0
  }) {
    this._idleTimeoutCanceledPermanently = n === !1, this._idleTimeoutID && (clearTimeout(this._idleTimeoutID), this._idleTimeoutID = void 0, Object.keys(this.activities).length === 0 && this._idleTimeoutCanceledPermanently && (this._finishReason = lt[5], this.end(t)));
  }
  /**
   * Temporary method used to externally set the transaction's `finishReason`
   *
   * ** WARNING**
   * This is for the purpose of experimentation only and will be removed in the near future, do not use!
   *
   * @internal
   *
   */
  setFinishReason(t) {
    this._finishReason = t;
  }
  /**
   * Permits the IdleTransaction to automatically end itself via the idle timeout and heartbeat mechanisms when the `delayAutoFinishUntilSignal` option was set to `true`.
   */
  sendAutoFinishSignal() {
    this._autoFinishAllowed || (C && E.log("[Tracing] Received finish signal for idle transaction."), this._restartIdleTimeout(), this._autoFinishAllowed = !0);
  }
  /**
   * Restarts idle timeout, if there is no running idle timeout it will start one.
   */
  _restartIdleTimeout(t) {
    this.cancelIdleTimeout(), this._idleTimeoutID = setTimeout(() => {
      !this._finished && Object.keys(this.activities).length === 0 && (this._finishReason = lt[1], this.end(t));
    }, this._idleTimeout);
  }
  /**
   * Start tracking a specific activity.
   * @param spanId The span id that represents the activity
   */
  _pushActivity(t) {
    this.cancelIdleTimeout(void 0, { restartOnChildSpanChange: !this._idleTimeoutCanceledPermanently }), C && E.log(`[Tracing] pushActivity: ${t}`), this.activities[t] = !0, C && E.log("[Tracing] new activities count", Object.keys(this.activities).length);
  }
  /**
   * Remove an activity from usage
   * @param spanId The span id that represents the activity
   */
  _popActivity(t) {
    if (this.activities[t] && (C && E.log(`[Tracing] popActivity ${t}`), delete this.activities[t], C && E.log("[Tracing] new activities count", Object.keys(this.activities).length)), Object.keys(this.activities).length === 0) {
      const n = dn();
      this._idleTimeoutCanceledPermanently ? this._autoFinishAllowed && (this._finishReason = lt[5], this.end(n)) : this._restartIdleTimeout(n + this._idleTimeout / 1e3);
    }
  }
  /**
   * Checks when entries of this.activities are not changing for 3 beats.
   * If this occurs we finish the transaction.
   */
  _beat() {
    if (this._finished)
      return;
    const t = Object.keys(this.activities).join("");
    t === this._prevHeartbeatString ? this._heartbeatCounter++ : this._heartbeatCounter = 1, this._prevHeartbeatString = t, this._heartbeatCounter >= 3 ? this._autoFinishAllowed && (C && E.log("[Tracing] Transaction finished because of no change for 3 heart beats"), this.setStatus("deadline_exceeded"), this._finishReason = lt[0], this.end()) : this._pingHeartbeat();
  }
  /**
   * Pings the heartbeat
   */
  _pingHeartbeat() {
    C && E.log(`pinging Heartbeat -> current counter: ${this._heartbeatCounter}`), setTimeout(() => {
      this._beat();
    }, this._heartbeatInterval);
  }
}
function nl(e, t, n) {
  if (!_t(t))
    return e.sampled = !1, e;
  if (e.sampled !== void 0)
    return e.setAttribute(pt, Number(e.sampled)), e;
  let i;
  return typeof t.tracesSampler == "function" ? (i = t.tracesSampler(n), e.setAttribute(pt, Number(i))) : n.parentSampled !== void 0 ? i = n.parentSampled : typeof t.tracesSampleRate != "undefined" ? (i = t.tracesSampleRate, e.setAttribute(pt, Number(i))) : (i = 1, e.setAttribute(pt, i)), il(i) ? i ? (e.sampled = Math.random() < i, e.sampled ? (C && // eslint-disable-next-line deprecation/deprecation
  E.log(`[Tracing] starting ${e.op} transaction - ${W(e).description}`), e) : (C && E.log(
    `[Tracing] Discarding transaction because it's not included in the random sample (sampling rate = ${Number(
      i
    )})`
  ), e)) : (C && E.log(
    `[Tracing] Discarding transaction because ${typeof t.tracesSampler == "function" ? "tracesSampler returned 0 or false" : "a negative sampling decision was inherited or tracesSampleRate is set to 0"}`
  ), e.sampled = !1, e) : (C && E.warn("[Tracing] Discarding transaction because of invalid sample rate."), e.sampled = !1, e);
}
function il(e) {
  return Nd(e) || !(typeof e == "number" || typeof e == "boolean") ? (C && E.warn(
    `[Tracing] Given sample rate is invalid. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(
      e
    )} of type ${JSON.stringify(typeof e)}.`
  ), !1) : e < 0 || e > 1 ? (C && E.warn(`[Tracing] Given sample rate is invalid. Sample rate must be between 0 and 1. Got ${e}.`), !1) : !0;
}
function ch() {
  const t = this.getScope().getSpan();
  return t ? {
    "sentry-trace": Si(t)
  } : {};
}
function uh(e, t) {
  const n = this.getClient(), i = n && n.getOptions() || {}, r = i.instrumenter || "sentry", o = e.instrumenter || "sentry";
  r !== o && (C && E.error(
    `A transaction was started with instrumenter=\`${o}\`, but the SDK is configured with the \`${r}\` instrumenter.
The transaction will not be sampled. Please use the ${r} instrumentation to start transactions.`
  ), e.sampled = !1);
  let s = new tl(e, this);
  return s = nl(s, i, p({
    name: e.name,
    parentSampled: e.parentSampled,
    transactionContext: e,
    attributes: p(p({}, e.data), e.attributes)
  }, t)), s.isRecording() && s.initSpanRecorder(i._experiments && i._experiments.maxSpans), n && n.emit && n.emit("startTransaction", s), s;
}
function rl(e, t, n, i, r, o, s, a = !1) {
  const c = e.getClient(), u = c && c.getOptions() || {};
  let d = new ah(
    t,
    e,
    n,
    i,
    s,
    r,
    a
  );
  return d = nl(d, u, p({
    name: t.name,
    parentSampled: t.parentSampled,
    transactionContext: t,
    attributes: p(p({}, t.data), t.attributes)
  }, o)), d.isRecording() && d.initSpanRecorder(u._experiments && u._experiments.maxSpans), c && c.emit && c.emit("startTransaction", d), d;
}
function dh() {
  const e = fn();
  e.__SENTRY__ && (e.__SENTRY__.extensions = e.__SENTRY__.extensions || {}, e.__SENTRY__.extensions.startTransaction || (e.__SENTRY__.extensions.startTransaction = uh), e.__SENTRY__.extensions.traceHeaders || (e.__SENTRY__.extensions.traceHeaders = ch), Vp());
}
function lh(e, t, n) {
  const i = tt();
  i && i.setMeasurement(e, t, n);
}
function fh(e, t) {
  return t && (e.sdk = e.sdk || {}, e.sdk.name = e.sdk.name || t.name, e.sdk.version = e.sdk.version || t.version, e.sdk.integrations = [...e.sdk.integrations || [], ...t.integrations || []], e.sdk.packages = [...e.sdk.packages || [], ...t.packages || []]), e;
}
function gh(e, t, n, i) {
  const r = Pd(n), o = p(p({
    sent_at: (/* @__PURE__ */ new Date()).toISOString()
  }, r && { sdk: r }), !!i && t && { dsn: Li(t) }), s = "aggregates" in e ? [{ type: "sessions" }, e] : [{ type: "session" }, e.toJSON()];
  return ln(o, [s]);
}
function ph(e, t, n, i) {
  const r = Pd(n), o = e.type && e.type !== "replay_event" ? e.type : "event";
  fh(e, n && n.sdk);
  const s = Ap(e, r, i, t);
  return delete e.sdkProcessingMetadata, ln(s, [[{ type: o }, e]]);
}
const hh = "7";
function mh(e) {
  const t = e.protocol ? `${e.protocol}:` : "", n = e.port ? `:${e.port}` : "";
  return `${t}//${e.host}${n}${e.path ? `/${e.path}` : ""}/api/`;
}
function Ih(e) {
  return `${mh(e)}${e.projectId}/envelope/`;
}
function Mh(e, t) {
  return tp(p({
    // We send only the minimum set of required information. See
    // https://github.com/getsentry/sentry-javascript/issues/2572.
    sentry_key: e.publicKey,
    sentry_version: hh
  }, t && { sentry_client: `${t.name}/${t.version}` }));
}
function yh(e, t = {}) {
  const n = typeof t == "string" ? t : t.tunnel, i = typeof t == "string" || !t._metadata ? void 0 : t._metadata.sdk;
  return n || `${Ih(e)}?${Mh(e, i)}`;
}
const xa = [];
function Ah(e) {
  const t = {};
  return e.forEach((n) => {
    const { name: i } = n, r = t[i];
    r && !r.isDefaultInstance && n.isDefaultInstance || (t[i] = n);
  }), Object.keys(t).map((n) => t[n]);
}
function wh(e) {
  const t = e.defaultIntegrations || [], n = e.integrations;
  t.forEach((s) => {
    s.isDefaultInstance = !0;
  });
  let i;
  Array.isArray(n) ? i = [...t, ...n] : typeof n == "function" ? i = xd(n(t)) : i = t;
  const r = Ah(i), o = Ch(r, (s) => s.name === "Debug");
  if (o !== -1) {
    const [s] = r.splice(o, 1);
    r.push(s);
  }
  return r;
}
function Eh(e, t) {
  const n = {};
  return t.forEach((i) => {
    i && ol(e, i, n);
  }), n;
}
function za(e, t) {
  for (const n of t)
    n && n.afterAllSetup && n.afterAllSetup(e);
}
function ol(e, t, n) {
  if (n[t.name]) {
    C && E.log(`Integration skipped because it was already installed: ${t.name}`);
    return;
  }
  if (n[t.name] = t, xa.indexOf(t.name) === -1 && (t.setupOnce(vp, ee), xa.push(t.name)), t.setup && typeof t.setup == "function" && t.setup(e), e.on && typeof t.preprocessEvent == "function") {
    const i = t.preprocessEvent.bind(t);
    e.on("preprocessEvent", (r, o) => i(r, o, e));
  }
  if (e.addEventProcessor && typeof t.processEvent == "function") {
    const i = t.processEvent.bind(t), r = Object.assign((o, s) => i(o, s, e), {
      id: t.name
    });
    e.addEventProcessor(r);
  }
  C && E.log(`Integration installed: ${t.name}`);
}
function Ch(e, t) {
  for (let n = 0; n < e.length; n++)
    if (t(e[n]) === !0)
      return n;
  return -1;
}
function Ue(e, t) {
  return Object.assign(
    function(...i) {
      return t(...i);
    },
    { id: e }
  );
}
function Th(e) {
  let t = "";
  for (const n of e) {
    const i = Object.entries(n.tags), r = i.length > 0 ? `|#${i.map(([o, s]) => `${o}:${s}`).join(",")}` : "";
    t += `${n.name}@${n.unit}:${n.metric}|${n.metricType}${r}|T${n.timestamp}
`;
  }
  return t;
}
function _h(e, t, n, i) {
  const r = {
    sent_at: (/* @__PURE__ */ new Date()).toISOString()
  };
  n && n.sdk && (r.sdk = {
    name: n.sdk.name,
    version: n.sdk.version
  }), i && t && (r.dsn = Li(t));
  const o = vh(e);
  return ln(r, [o]);
}
function vh(e) {
  const t = Th(e);
  return [{
    type: "statsd",
    length: t.length
  }, t];
}
const Ra = "Not capturing exception because it's already been captured.";
class Nh {
  /**
   * A reference to a metrics aggregator
   *
   * @experimental Note this is alpha API. It may experience breaking changes in the future.
   */
  /** Options passed to the SDK. */
  /** The client Dsn, if specified in options. Without this Dsn, the SDK will be disabled. */
  /** Array of set up integrations. */
  /** Indicates whether this client's integrations have been set up. */
  /** Number of calls being processed */
  /** Holds flushable  */
  // eslint-disable-next-line @typescript-eslint/ban-types
  /**
   * Initializes this client instance.
   *
   * @param options Options for the client.
   */
  constructor(t) {
    if (this._options = t, this._integrations = {}, this._integrationsInitialized = !1, this._numProcessing = 0, this._outcomes = {}, this._hooks = {}, this._eventProcessors = [], t.dsn ? this._dsn = Kg(t.dsn) : C && E.warn("No DSN provided, client will not send events."), this._dsn) {
      const n = yh(this._dsn, t);
      this._transport = t.transport(D(p({
        tunnel: this._options.tunnel,
        recordDroppedEvent: this.recordDroppedEvent.bind(this)
      }, t.transportOptions), {
        url: n
      }));
    }
  }
  /**
   * @inheritDoc
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/explicit-module-boundary-types
  captureException(t, n, i) {
    if (Ca(t)) {
      C && E.log(Ra);
      return;
    }
    let r = n && n.event_id;
    return this._process(
      this.eventFromException(t, n).then((o) => this._captureEvent(o, n, i)).then((o) => {
        r = o;
      })
    ), r;
  }
  /**
   * @inheritDoc
   */
  captureMessage(t, n, i, r) {
    let o = i && i.event_id;
    const s = vd(t) ? t : String(t), a = xg(t) ? this.eventFromMessage(s, n, i) : this.eventFromException(t, i);
    return this._process(
      a.then((c) => this._captureEvent(c, i, r)).then((c) => {
        o = c;
      })
    ), o;
  }
  /**
   * @inheritDoc
   */
  captureEvent(t, n, i) {
    if (n && n.originalException && Ca(n.originalException)) {
      C && E.log(Ra);
      return;
    }
    let r = n && n.event_id;
    const s = (t.sdkProcessingMetadata || {}).capturedSpanScope;
    return this._process(
      this._captureEvent(t, n, s || i).then((a) => {
        r = a;
      })
    ), r;
  }
  /**
   * @inheritDoc
   */
  captureSession(t) {
    typeof t.release != "string" ? C && E.warn("Discarded session because of missing or non-string release") : (this.sendSession(t), Je(t, { init: !1 }));
  }
  /**
   * @inheritDoc
   */
  getDsn() {
    return this._dsn;
  }
  /**
   * @inheritDoc
   */
  getOptions() {
    return this._options;
  }
  /**
   * @see SdkMetadata in @sentry/types
   *
   * @return The metadata of the SDK
   */
  getSdkMetadata() {
    return this._options._metadata;
  }
  /**
   * @inheritDoc
   */
  getTransport() {
    return this._transport;
  }
  /**
   * @inheritDoc
   */
  flush(t) {
    const n = this._transport;
    return n ? (this.metricsAggregator && this.metricsAggregator.flush(), this._isClientDoneProcessing(t).then((i) => n.flush(t).then((r) => i && r))) : si(!0);
  }
  /**
   * @inheritDoc
   */
  close(t) {
    return this.flush(t).then((n) => (this.getOptions().enabled = !1, this.metricsAggregator && this.metricsAggregator.close(), n));
  }
  /** Get all installed event processors. */
  getEventProcessors() {
    return this._eventProcessors;
  }
  /** @inheritDoc */
  addEventProcessor(t) {
    this._eventProcessors.push(t);
  }
  /**
   * This is an internal function to setup all integrations that should run on the client.
   * @deprecated Use `client.init()` instead.
   */
  setupIntegrations(t) {
    (t && !this._integrationsInitialized || this._isEnabled() && !this._integrationsInitialized) && this._setupIntegrations();
  }
  /** @inheritdoc */
  init() {
    this._isEnabled() && this._setupIntegrations();
  }
  /**
   * Gets an installed integration by its `id`.
   *
   * @returns The installed integration or `undefined` if no integration with that `id` was installed.
   * @deprecated Use `getIntegrationByName()` instead.
   */
  getIntegrationById(t) {
    return this.getIntegrationByName(t);
  }
  /**
   * Gets an installed integration by its name.
   *
   * @returns The installed integration or `undefined` if no integration with that `name` was installed.
   */
  getIntegrationByName(t) {
    return this._integrations[t];
  }
  /**
   * Returns the client's instance of the given integration class, it any.
   * @deprecated Use `getIntegrationByName()` instead.
   */
  getIntegration(t) {
    try {
      return this._integrations[t.id] || null;
    } catch (n) {
      return C && E.warn(`Cannot retrieve integration ${t.id} from the current Client`), null;
    }
  }
  /**
   * @inheritDoc
   */
  addIntegration(t) {
    const n = this._integrations[t.name];
    ol(this, t, this._integrations), n || za(this, [t]);
  }
  /**
   * @inheritDoc
   */
  sendEvent(t, n = {}) {
    this.emit("beforeSendEvent", t, n);
    let i = ph(t, this._dsn, this._options._metadata, this._options.tunnel);
    for (const o of n.attachments || [])
      i = hp(
        i,
        Mp(
          o,
          this._options.transportOptions && this._options.transportOptions.textEncoder
        )
      );
    const r = this._sendEnvelope(i);
    r && r.then((o) => this.emit("afterSendEvent", t, o), null);
  }
  /**
   * @inheritDoc
   */
  sendSession(t) {
    const n = gh(t, this._dsn, this._options._metadata, this._options.tunnel);
    this._sendEnvelope(n);
  }
  /**
   * @inheritDoc
   */
  recordDroppedEvent(t, n, i) {
    if (this._options.sendClientReports) {
      const r = typeof i == "number" ? i : 1, o = `${t}:${n}`;
      C && E.log(`Recording outcome: "${o}"${r > 1 ? ` (${r} times)` : ""}`), this._outcomes[o] = (this._outcomes[o] || 0) + r;
    }
  }
  /**
   * @inheritDoc
   */
  captureAggregateMetrics(t) {
    C && E.log(`Flushing aggregated metrics, number of metrics: ${t.length}`);
    const n = _h(
      t,
      this._dsn,
      this._options._metadata,
      this._options.tunnel
    );
    this._sendEnvelope(n);
  }
  // Keep on() & emit() signatures in sync with types' client.ts interface
  /* eslint-disable @typescript-eslint/unified-signatures */
  /** @inheritdoc */
  /** @inheritdoc */
  on(t, n) {
    this._hooks[t] || (this._hooks[t] = []), this._hooks[t].push(n);
  }
  /** @inheritdoc */
  /** @inheritdoc */
  emit(t, ...n) {
    this._hooks[t] && this._hooks[t].forEach((i) => i(...n));
  }
  /* eslint-enable @typescript-eslint/unified-signatures */
  /** Setup integrations for this client. */
  _setupIntegrations() {
    const { integrations: t } = this._options;
    this._integrations = Eh(this, t), za(this, t), this._integrationsInitialized = !0;
  }
  /** Updates existing session based on the provided event */
  _updateSessionFromEvent(t, n) {
    let i = !1, r = !1;
    const o = n.exception && n.exception.values;
    if (o) {
      r = !0;
      for (const c of o) {
        const u = c.mechanism;
        if (u && u.handled === !1) {
          i = !0;
          break;
        }
      }
    }
    const s = t.status === "ok";
    (s && t.errors === 0 || s && i) && (Je(t, D(p({}, i && { status: "crashed" }), {
      errors: t.errors || Number(r || i)
    })), this.captureSession(t));
  }
  /**
   * Determine if the client is finished processing. Returns a promise because it will wait `timeout` ms before saying
   * "no" (resolving to `false`) in order to give the client a chance to potentially finish first.
   *
   * @param timeout The time, in ms, after which to resolve to `false` if the client is still busy. Passing `0` (or not
   * passing anything) will make the promise wait as long as it takes for processing to finish before resolving to
   * `true`.
   * @returns A promise which will resolve to `true` if processing is already done or finishes before the timeout, and
   * `false` otherwise
   */
  _isClientDoneProcessing(t) {
    return new un((n) => {
      let i = 0;
      const r = 1, o = setInterval(() => {
        this._numProcessing == 0 ? (clearInterval(o), n(!0)) : (i += r, t && i >= t && (clearInterval(o), n(!1)));
      }, r);
    });
  }
  /** Determines whether this SDK is enabled and a transport is present. */
  _isEnabled() {
    return this.getOptions().enabled !== !1 && this._transport !== void 0;
  }
  /**
   * Adds common information to events.
   *
   * The information includes release and environment from `options`,
   * breadcrumbs and context (extra, tags and user) from the scope.
   *
   * Information that is already present in the event is never overwritten. For
   * nested objects, such as the context, keys are merged.
   *
   * @param event The original event.
   * @param hint May contain additional information about the original exception.
   * @param scope A scope containing event metadata.
   * @returns A new event with more information.
   */
  _prepareEvent(t, n, i, r = et()) {
    const o = this.getOptions(), s = Object.keys(this._integrations);
    return !n.integrations && s.length > 0 && (n.integrations = s), this.emit("preprocessEvent", t, n), bp(o, t, n, i, this, r).then((a) => {
      if (a === null)
        return a;
      const c = p(p({}, r.getPropagationContext()), i ? i.getPropagationContext() : void 0);
      if (!(a.contexts && a.contexts.trace) && c) {
        const { traceId: d, spanId: l, parentSpanId: g, dsc: f } = c;
        a.contexts = p({
          trace: {
            trace_id: d,
            span_id: l,
            parent_span_id: g
          }
        }, a.contexts);
        const h = f || Oi(d, this, i);
        a.sdkProcessingMetadata = p({
          dynamicSamplingContext: h
        }, a.sdkProcessingMetadata);
      }
      return a;
    });
  }
  /**
   * Processes the event and logs an error in case of rejection
   * @param event
   * @param hint
   * @param scope
   */
  _captureEvent(t, n = {}, i) {
    return this._processEvent(t, n, i).then(
      (r) => r.event_id,
      (r) => {
        if (C) {
          const o = r;
          o.logLevel === "log" ? E.log(o.message) : E.warn(o);
        }
      }
    );
  }
  /**
   * Processes an event (either error or message) and sends it to Sentry.
   *
   * This also adds breadcrumbs and context information to the event. However,
   * platform specific meta data (such as the User's IP address) must be added
   * by the SDK implementor.
   *
   *
   * @param event The event to send to Sentry.
   * @param hint May contain additional information about the original exception.
   * @param scope A scope containing event metadata.
   * @returns A SyncPromise that resolves with the event or rejects in case event was/will not be send.
   */
  _processEvent(t, n, i) {
    const r = this.getOptions(), { sampleRate: o } = r, s = al(t), a = sl(t), c = t.type || "error", u = `before send for type \`${c}\``;
    if (a && typeof o == "number" && Math.random() > o)
      return this.recordDroppedEvent("sample_rate", "error", t), zd(
        new Ie(
          `Discarding event because it's not included in the random sample (sampling rate = ${o})`,
          "log"
        )
      );
    const d = c === "replay_event" ? "replay" : c, g = (t.sdkProcessingMetadata || {}).capturedSpanIsolationScope;
    return this._prepareEvent(t, n, i, g).then((f) => {
      if (f === null)
        throw this.recordDroppedEvent("event_processor", d, t), new Ie("An event processor returned `null`, will not send event.", "log");
      if (n.data && n.data.__sentry__ === !0)
        return f;
      const m = Dh(r, f, n);
      return Lh(m, u);
    }).then((f) => {
      if (f === null) {
        if (this.recordDroppedEvent("before_send", d, t), s) {
          const I = 1 + (t.spans || []).length;
          this.recordDroppedEvent("before_send", "span", I);
        }
        throw new Ie(`${u} returned \`null\`, will not send event.`, "log");
      }
      const h = i && i.getSession();
      if (!s && h && this._updateSessionFromEvent(h, f), s) {
        const M = f.sdkProcessingMetadata && f.sdkProcessingMetadata.spanCountBeforeProcessing || 0, I = f.spans ? f.spans.length : 0, y = M - I;
        y > 0 && this.recordDroppedEvent("before_send", "span", y);
      }
      const m = f.transaction_info;
      if (s && m && f.transaction !== t.transaction) {
        const M = "custom";
        f.transaction_info = D(p({}, m), {
          source: M
        });
      }
      return this.sendEvent(f, n), f;
    }).then(null, (f) => {
      throw f instanceof Ie ? f : (this.captureException(f, {
        data: {
          __sentry__: !0
        },
        originalException: f
      }), new Ie(
        `Event processing pipeline threw an error, original event will not be sent. Details have been sent as a new event.
Reason: ${f}`
      ));
    });
  }
  /**
   * Occupies the client with processing and event
   */
  _process(t) {
    this._numProcessing++, t.then(
      (n) => (this._numProcessing--, n),
      (n) => (this._numProcessing--, n)
    );
  }
  /**
   * @inheritdoc
   */
  _sendEnvelope(t) {
    if (this.emit("beforeEnvelope", t), this._isEnabled() && this._transport)
      return this._transport.send(t).then(null, (n) => {
        C && E.error("Error while sending event:", n);
      });
    C && E.error("Transport disabled");
  }
  /**
   * Clears outcomes on this client and returns them.
   */
  _clearOutcomes() {
    const t = this._outcomes;
    return this._outcomes = {}, Object.keys(t).map((n) => {
      const [i, r] = n.split(":");
      return {
        reason: i,
        category: r,
        quantity: t[n]
      };
    });
  }
  /**
   * @inheritDoc
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/explicit-module-boundary-types
}
function Lh(e, t) {
  const n = `${t} must return \`null\` or a valid event.`;
  if (Ci(e))
    return e.then(
      (i) => {
        if (!nn(i) && i !== null)
          throw new Ie(n);
        return i;
      },
      (i) => {
        throw new Ie(`${t} rejected with ${i}`);
      }
    );
  if (!nn(e) && e !== null)
    throw new Ie(n);
  return e;
}
function Dh(e, t, n) {
  const { beforeSend: i, beforeSendTransaction: r } = e;
  if (sl(t) && i)
    return i(t, n);
  if (al(t) && r) {
    if (t.spans) {
      const o = t.spans.length;
      t.sdkProcessingMetadata = D(p({}, t.sdkProcessingMetadata), {
        spanCountBeforeProcessing: o
      });
    }
    return r(t, n);
  }
  return t;
}
function sl(e) {
  return e.type === void 0;
}
function al(e) {
  return e.type === "transaction";
}
function bh(e, t) {
  t.debug === !0 && (C ? E.enable() : Ni(() => {
    console.warn("[Sentry] Cannot initialize SDK with `debug` option using a non-debug bundle.");
  })), ye().update(t.initialScope);
  const i = new e(t);
  Sh(i), jh(i);
}
function Sh(e) {
  const n = ee().getStackTop();
  n.client = e, n.scope.setClient(e);
}
function jh(e) {
  e.init ? e.init() : e.setupIntegrations && e.setupIntegrations();
}
const Oh = 30;
function cl(e, t, n = fp(
  e.bufferSize || Oh
)) {
  let i = {};
  const r = (s) => n.drain(s);
  function o(s) {
    const a = [];
    if (Ta(s, (l, g) => {
      const f = _a(g);
      if (Tp(i, f)) {
        const h = Pa(l, g);
        e.recordDroppedEvent("ratelimit_backoff", f, h);
      } else
        a.push(l);
    }), a.length === 0)
      return si();
    const c = ln(s[0], a), u = (l) => {
      Ta(c, (g, f) => {
        const h = Pa(g, f);
        e.recordDroppedEvent(l, _a(f), h);
      });
    }, d = () => t({ body: mp(c, e.textEncoder) }).then(
      (l) => (l.statusCode !== void 0 && (l.statusCode < 200 || l.statusCode >= 300) && C && E.warn(`Sentry responded with status code ${l.statusCode} to sent event.`), i = _p(i, l), l),
      (l) => {
        throw u("network_error"), l;
      }
    );
    return n.add(d).then(
      (l) => l,
      (l) => {
        if (l instanceof Ie)
          return C && E.error("Skipped sending event because buffer is full."), u("queue_overflow"), si();
        throw l;
      }
    );
  }
  return o.__sentry__baseTransport__ = !0, {
    send: o,
    flush: r
  };
}
function Pa(e, t) {
  if (!(t !== "event" && t !== "transaction"))
    return Array.isArray(e) ? e[1] : void 0;
}
function kh(e, t) {
  const n = {
    sent_at: (/* @__PURE__ */ new Date()).toISOString()
  };
  t && (n.dsn = Li(t));
  const i = e.map(xh);
  return ln(n, i);
}
function xh(e) {
  return [{
    type: "span"
  }, e];
}
function zh(e, t, n = [t], i = "npm") {
  const r = e._metadata || {};
  r.sdk || (r.sdk = {
    name: `sentry.javascript.${t}`,
    packages: n.map((o) => ({
      name: `${i}:@sentry/${o}`,
      version: Uo
    })),
    version: Uo
  }), e._metadata = r;
}
const Rh = [
  /^Script error\.?$/,
  /^Javascript error: Script error\.? on line 0$/,
  /^ResizeObserver loop completed with undelivered notifications.$/,
  /^Cannot redefine property: googletag$/
], Ph = [
  /^.*\/healthcheck$/,
  /^.*\/healthy$/,
  /^.*\/live$/,
  /^.*\/ready$/,
  /^.*\/heartbeat$/,
  /^.*\/health$/,
  /^.*\/healthz$/
], ul = "InboundFilters", Uh = (e = {}) => ({
  name: ul,
  // TODO v8: Remove this
  setupOnce() {
  },
  // eslint-disable-line @typescript-eslint/no-empty-function
  processEvent(t, n, i) {
    const r = i.getOptions(), o = Yh(e, r);
    return Bh(t, o) ? null : t;
  }
}), dl = Uh;
Ue(
  ul,
  dl
);
function Yh(e = {}, t = {}) {
  return {
    allowUrls: [...e.allowUrls || [], ...t.allowUrls || []],
    denyUrls: [...e.denyUrls || [], ...t.denyUrls || []],
    ignoreErrors: [
      ...e.ignoreErrors || [],
      ...t.ignoreErrors || [],
      ...e.disableErrorDefaults ? [] : Rh
    ],
    ignoreTransactions: [
      ...e.ignoreTransactions || [],
      ...t.ignoreTransactions || [],
      ...e.disableTransactionDefaults ? [] : Ph
    ],
    ignoreInternal: e.ignoreInternal !== void 0 ? e.ignoreInternal : !0
  };
}
function Bh(e, t) {
  return t.ignoreInternal && Wh(e) ? (C && E.warn(`Event dropped due to being internal Sentry Error.
Event: ${Ge(e)}`), !0) : Qh(e, t.ignoreErrors) ? (C && E.warn(
    `Event dropped due to being matched by \`ignoreErrors\` option.
Event: ${Ge(e)}`
  ), !0) : $h(e, t.ignoreTransactions) ? (C && E.warn(
    `Event dropped due to being matched by \`ignoreTransactions\` option.
Event: ${Ge(e)}`
  ), !0) : Fh(e, t.denyUrls) ? (C && E.warn(
    `Event dropped due to being matched by \`denyUrls\` option.
Event: ${Ge(
      e
    )}.
Url: ${ui(e)}`
  ), !0) : Gh(e, t.allowUrls) ? !1 : (C && E.warn(
    `Event dropped due to not being matched by \`allowUrls\` option.
Event: ${Ge(
      e
    )}.
Url: ${ui(e)}`
  ), !0);
}
function Qh(e, t) {
  return e.type || !t || !t.length ? !1 : Hh(e).some((n) => _i(n, t));
}
function $h(e, t) {
  if (e.type !== "transaction" || !t || !t.length)
    return !1;
  const n = e.transaction;
  return n ? _i(n, t) : !1;
}
function Fh(e, t) {
  if (!t || !t.length)
    return !1;
  const n = ui(e);
  return n ? _i(n, t) : !1;
}
function Gh(e, t) {
  if (!t || !t.length)
    return !0;
  const n = ui(e);
  return n ? _i(n, t) : !0;
}
function Hh(e) {
  const t = [];
  e.message && t.push(e.message);
  let n;
  try {
    n = e.exception.values[e.exception.values.length - 1];
  } catch (i) {
  }
  return n && n.value && (t.push(n.value), n.type && t.push(`${n.type}: ${n.value}`)), C && t.length === 0 && E.error(`Could not extract message for event ${Ge(e)}`), t;
}
function Wh(e) {
  try {
    return e.exception.values[0].type === "SentryError";
  } catch (t) {
  }
  return !1;
}
function Zh(e = []) {
  for (let t = e.length - 1; t >= 0; t--) {
    const n = e[t];
    if (n && n.filename !== "<anonymous>" && n.filename !== "[native code]")
      return n.filename || null;
  }
  return null;
}
function ui(e) {
  try {
    let t;
    try {
      t = e.exception.values[0].stacktrace.frames;
    } catch (n) {
    }
    return t ? Zh(t) : null;
  } catch (t) {
    return C && E.error(`Cannot extract url for event ${Ge(e)}`), null;
  }
}
let Ua;
const ll = "FunctionToString", Ya = /* @__PURE__ */ new WeakMap(), qh = () => ({
  name: ll,
  setupOnce() {
    Ua = Function.prototype.toString;
    try {
      Function.prototype.toString = function(...e) {
        const t = ep(this), n = Ya.has(Z()) && t !== void 0 ? t : this;
        return Ua.apply(n, e);
      };
    } catch (e) {
    }
  },
  setup(e) {
    Ya.set(e, !0);
  }
}), fl = qh;
Ue(
  ll,
  fl
);
const Xh = Object.prototype.toString;
function gl(e, t) {
  return Xh.call(e) === `[object ${t}]`;
}
function Re(e) {
  return gl(e, "String");
}
function Jh(e) {
  return gl(e, "RegExp");
}
function Ba(e, t) {
  try {
    return e instanceof t;
  } catch (n) {
    return !1;
  }
}
function Vh(e, t, n = !1) {
  return Re(e) ? Jh(t) ? t.test(e) : Re(t) ? n ? e === t : e.includes(t) : !1 : !1;
}
function Kh(e, t = [], n = !1) {
  return t.some((i) => Vh(e, i, n));
}
function Ln(e) {
  return e && e.Math == Math ? e : void 0;
}
const se = typeof globalThis == "object" && Ln(globalThis) || // eslint-disable-next-line no-restricted-globals
typeof window == "object" && Ln(window) || typeof self == "object" && Ln(self) || typeof global == "object" && Ln(global) || /* @__PURE__ */ function() {
  return this;
}() || {};
function vs() {
  return se;
}
const Wt = vs(), em = 80;
function di(e, t = {}) {
  if (!e)
    return "<unknown>";
  try {
    let n = e;
    const i = 5, r = [];
    let o = 0, s = 0;
    const a = " > ", c = a.length;
    let u;
    const d = Array.isArray(t) ? t : t.keyAttrs, l = !Array.isArray(t) && t.maxStringLength || em;
    for (; n && o++ < i && (u = tm(n, d), !(u === "html" || o > 1 && s + r.length * c + u.length >= l)); )
      r.push(u), s += u.length, n = n.parentNode;
    return r.reverse().join(a);
  } catch (n) {
    return "<unknown>";
  }
}
function tm(e, t) {
  const n = e, i = [];
  let r, o, s, a, c;
  if (!n || !n.tagName)
    return "";
  if (Wt.HTMLElement && n instanceof HTMLElement && n.dataset && n.dataset.sentryComponent)
    return n.dataset.sentryComponent;
  i.push(n.tagName.toLowerCase());
  const u = t && t.length ? t.filter((l) => n.getAttribute(l)).map((l) => [l, n.getAttribute(l)]) : null;
  if (u && u.length)
    u.forEach((l) => {
      i.push(`[${l[0]}="${l[1]}"]`);
    });
  else if (n.id && i.push(`#${n.id}`), r = n.className, r && Re(r))
    for (o = r.split(/\s+/), c = 0; c < o.length; c++)
      i.push(`.${o[c]}`);
  const d = ["aria-label", "type", "name", "title", "alt"];
  for (c = 0; c < d.length; c++)
    s = d[c], a = n.getAttribute(s), a && i.push(`[${s}="${a}"]`);
  return i.join("");
}
function nm(e) {
  return Wt.document && Wt.document.querySelector ? Wt.document.querySelector(e) : null;
}
function im(e) {
  if (!Wt.HTMLElement)
    return null;
  let t = e;
  const n = 5;
  for (let i = 0; i < n; i++) {
    if (!t)
      return null;
    if (t instanceof HTMLElement && t.dataset.sentryComponent)
      return t.dataset.sentryComponent;
    t = t.parentNode;
  }
  return null;
}
const gn = typeof __SENTRY_DEBUG__ == "undefined" || __SENTRY_DEBUG__, rm = "Sentry Logger ", Qa = [
  "debug",
  "info",
  "warn",
  "error",
  "log",
  "assert",
  "trace"
], $a = {};
function om(e) {
  if (!("console" in se))
    return e();
  const t = se.console, n = {}, i = Object.keys($a);
  i.forEach((r) => {
    const o = $a[r];
    n[r] = t[r], t[r] = o;
  });
  try {
    return e();
  } finally {
    i.forEach((r) => {
      t[r] = n[r];
    });
  }
}
function sm() {
  let e = !1;
  const t = {
    enable: () => {
      e = !0;
    },
    disable: () => {
      e = !1;
    },
    isEnabled: () => e
  };
  return gn ? Qa.forEach((n) => {
    t[n] = (...i) => {
      e && om(() => {
        se.console[n](`${rm}[${n}]:`, ...i);
      });
    };
  }) : Qa.forEach((n) => {
    t[n] = () => {
    };
  }), t;
}
const j = sm();
function Ze(e, t, n) {
  if (!(t in e))
    return;
  const i = e[t], r = n(i);
  typeof r == "function" && cm(r, i), e[t] = r;
}
function am(e, t, n) {
  try {
    Object.defineProperty(e, t, {
      // enumerable: false, // the default, so we can save on bundle size by not explicitly setting it
      value: n,
      writable: !0,
      configurable: !0
    });
  } catch (i) {
    gn && j.log(`Failed to add non-enumerable property "${t}" to object`, e);
  }
}
function cm(e, t) {
  try {
    const n = t.prototype || {};
    e.prototype = t.prototype = n, am(e, "__sentry_original__", t);
  } catch (n) {
  }
}
const Ji = "<anonymous>";
function pl(e) {
  try {
    return !e || typeof e != "function" ? Ji : e.name || Ji;
  } catch (t) {
    return Ji;
  }
}
const Vn = {}, Fa = {};
function Ns(e, t) {
  Vn[e] = Vn[e] || [], Vn[e].push(t);
}
function Ls(e, t) {
  Fa[e] || (t(), Fa[e] = !0);
}
function qe(e, t) {
  const n = e && Vn[e];
  if (n)
    for (const i of n)
      try {
        i(t);
      } catch (r) {
        gn && j.error(
          `Error while triggering instrumentation handler.
Type: ${e}
Name: ${pl(i)}
Error:`,
          r
        );
      }
}
function He() {
  const e = se, t = e.crypto || e.msCrypto;
  let n = () => Math.random() * 16;
  try {
    if (t && t.randomUUID)
      return t.randomUUID().replace(/-/g, "");
    t && t.getRandomValues && (n = () => {
      const i = new Uint8Array(1);
      return t.getRandomValues(i), i[0];
    });
  } catch (i) {
  }
  return ("10000000100040008000" + 1e11).replace(
    /[018]/g,
    (i) => (
      // eslint-disable-next-line no-bitwise
      (i ^ (n() & 15) >> i / 4).toString(16)
    )
  );
}
const Qo = vs();
function um() {
  if (!("fetch" in Qo))
    return !1;
  try {
    return new Headers(), new Request("http://www.example.com"), new Response(), !0;
  } catch (e) {
    return !1;
  }
}
function Ga(e) {
  return e && /^function fetch\(\)\s+\{\s+\[native code\]\s+\}$/.test(e.toString());
}
function dm() {
  if (typeof EdgeRuntime == "string")
    return !0;
  if (!um())
    return !1;
  if (Ga(Qo.fetch))
    return !0;
  let e = !1;
  const t = Qo.document;
  if (t && typeof t.createElement == "function")
    try {
      const n = t.createElement("iframe");
      n.hidden = !0, t.head.appendChild(n), n.contentWindow && n.contentWindow.fetch && (e = Ga(n.contentWindow.fetch)), t.head.removeChild(n);
    } catch (n) {
      gn && j.warn("Could not create sandbox iframe for pure fetch check, bailing to window.fetch: ", n);
    }
  return e;
}
function lm(e) {
  const t = "fetch";
  Ns(t, e), Ls(t, fm);
}
function fm() {
  dm() && Ze(se, "fetch", function(e) {
    return function(...t) {
      const { method: n, url: i } = gm(t), r = {
        args: t,
        fetchData: {
          method: n,
          url: i
        },
        startTimestamp: Date.now()
      };
      return qe("fetch", p({}, r)), e.apply(se, t).then(
        (o) => {
          const s = D(p({}, r), {
            endTimestamp: Date.now(),
            response: o
          });
          return qe("fetch", s), o;
        },
        (o) => {
          const s = D(p({}, r), {
            endTimestamp: Date.now(),
            error: o
          });
          throw qe("fetch", s), o;
        }
      );
    };
  });
}
function $o(e, t) {
  return !!e && typeof e == "object" && !!e[t];
}
function Ha(e) {
  return typeof e == "string" ? e : e ? $o(e, "url") ? e.url : e.toString ? e.toString() : "" : "";
}
function gm(e) {
  if (e.length === 0)
    return { method: "GET", url: "" };
  if (e.length === 2) {
    const [n, i] = e;
    return {
      url: Ha(n),
      method: $o(i, "method") ? String(i.method).toUpperCase() : "GET"
    };
  }
  const t = e[0];
  return {
    url: Ha(t),
    method: $o(t, "method") ? String(t.method).toUpperCase() : "GET"
  };
}
const Dn = vs();
function pm() {
  const e = Dn.chrome, t = e && e.app && e.app.runtime, n = "history" in Dn && !!Dn.history.pushState && !!Dn.history.replaceState;
  return !t && n;
}
const Rt = se;
let bn;
function hm(e) {
  const t = "history";
  Ns(t, e), Ls(t, mm);
}
function mm() {
  if (!pm())
    return;
  const e = Rt.onpopstate;
  Rt.onpopstate = function(...n) {
    const i = Rt.location.href, r = bn;
    if (bn = i, qe("history", { from: r, to: i }), e)
      try {
        return e.apply(this, n);
      } catch (s) {
      }
  };
  function t(n) {
    return function(...i) {
      const r = i.length > 2 ? i[2] : void 0;
      if (r) {
        const o = bn, s = String(r);
        bn = s, qe("history", { from: o, to: s });
      }
      return n.apply(this, i);
    };
  }
  Ze(Rt.history, "pushState", t), Ze(Rt.history, "replaceState", t);
}
const Im = se, Yt = "__sentry_xhr_v3__";
function Mm(e) {
  const t = "xhr";
  Ns(t, e), Ls(t, ym);
}
function ym() {
  if (!Im.XMLHttpRequest)
    return;
  const e = XMLHttpRequest.prototype;
  Ze(e, "open", function(t) {
    return function(...n) {
      const i = Date.now(), r = Re(n[0]) ? n[0].toUpperCase() : void 0, o = Am(n[1]);
      if (!r || !o)
        return t.apply(this, n);
      this[Yt] = {
        method: r,
        url: o,
        request_headers: {}
      }, r === "POST" && o.match(/sentry_key/) && (this.__sentry_own_request__ = !0);
      const s = () => {
        const a = this[Yt];
        if (a && this.readyState === 4) {
          try {
            a.status_code = this.status;
          } catch (u) {
          }
          const c = {
            args: [r, o],
            endTimestamp: Date.now(),
            startTimestamp: i,
            xhr: this
          };
          qe("xhr", c);
        }
      };
      return "onreadystatechange" in this && typeof this.onreadystatechange == "function" ? Ze(this, "onreadystatechange", function(a) {
        return function(...c) {
          return s(), a.apply(this, c);
        };
      }) : this.addEventListener("readystatechange", s), Ze(this, "setRequestHeader", function(a) {
        return function(...c) {
          const [u, d] = c, l = this[Yt];
          return l && Re(u) && Re(d) && (l.request_headers[u.toLowerCase()] = d), a.apply(this, c);
        };
      }), t.apply(this, n);
    };
  }), Ze(e, "send", function(t) {
    return function(...n) {
      const i = this[Yt];
      if (!i)
        return t.apply(this, n);
      n[0] !== void 0 && (i.body = n[0]);
      const r = {
        args: [i.method, i.url],
        startTimestamp: Date.now(),
        xhr: this
      };
      return qe("xhr", r), t.apply(this, n);
    };
  });
}
function Am(e) {
  if (Re(e))
    return e;
  try {
    return e.toString();
  } catch (t) {
  }
}
function xi(e) {
  if (!e)
    return {};
  const t = e.match(/^(([^:/?#]+):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/);
  if (!t)
    return {};
  const n = t[6] || "", i = t[8] || "";
  return {
    host: t[4],
    path: t[5],
    protocol: t[2],
    search: n,
    hash: i,
    relative: t[5] + n + i
    // everything minus origin
  };
}
const hl = 1e3;
function wm() {
  return Date.now() / hl;
}
function Em() {
  const { performance: e } = se;
  if (!e || !e.now)
    return wm;
  const t = Date.now() - e.now(), n = e.timeOrigin == null ? t : e.timeOrigin;
  return () => (n + e.now()) / hl;
}
Em();
const ae = (() => {
  const { performance: e } = se;
  if (!e || !e.now)
    return;
  const t = 3600 * 1e3, n = e.now(), i = Date.now(), r = e.timeOrigin ? Math.abs(e.timeOrigin + n - i) : t, o = r < t, s = e.timing && e.timing.navigationStart, c = typeof s == "number" ? Math.abs(s + n - i) : t, u = c < t;
  return o || u ? r <= c ? e.timeOrigin : s : i;
})(), Fo = "baggage", ml = "sentry-", Cm = /^sentry-/, Tm = 8192;
function _m(e) {
  if (!Re(e) && !Array.isArray(e))
    return;
  let t = {};
  if (Array.isArray(e))
    t = e.reduce((i, r) => {
      const o = Wa(r);
      for (const s of Object.keys(o))
        i[s] = o[s];
      return i;
    }, {});
  else {
    if (!e)
      return;
    t = Wa(e);
  }
  const n = Object.entries(t).reduce((i, [r, o]) => {
    if (r.match(Cm)) {
      const s = r.slice(ml.length);
      i[s] = o;
    }
    return i;
  }, {});
  if (Object.keys(n).length > 0)
    return n;
}
function Il(e) {
  if (!e)
    return;
  const t = Object.entries(e).reduce(
    (n, [i, r]) => (r && (n[`${ml}${i}`] = r), n),
    {}
  );
  return vm(t);
}
function Wa(e) {
  return e.split(",").map((t) => t.split("=").map((n) => decodeURIComponent(n.trim()))).reduce((t, [n, i]) => (t[n] = i, t), {});
}
function vm(e) {
  if (Object.keys(e).length !== 0)
    return Object.entries(e).reduce((t, [n, i], r) => {
      const o = `${encodeURIComponent(n)}=${encodeURIComponent(i)}`, s = r === 0 ? o : `${t},${o}`;
      return s.length > Tm ? (gn && j.warn(
        `Not adding key: ${n} with val: ${i} to baggage header due to exceeding baggage size limits.`
      ), t) : s;
    }, "");
}
const Nm = new RegExp(
  "^[ \\t]*([0-9a-f]{32})?-?([0-9a-f]{16})?-?([01])?[ \\t]*$"
  // whitespace
);
function Lm(e) {
  if (!e)
    return;
  const t = e.match(Nm);
  if (!t)
    return;
  let n;
  return t[3] === "1" ? n = !0 : t[3] === "0" && (n = !1), {
    traceId: t[1],
    parentSampled: n,
    parentSpanId: t[2]
  };
}
function Dm(e, t) {
  const n = Lm(e), i = _m(t), { traceId: r, parentSpanId: o, parentSampled: s } = n || {};
  return n ? {
    traceId: r || He(),
    parentSpanId: o || He().substring(16),
    spanId: He().substring(16),
    sampled: s,
    dsc: i || {}
    // If we have traceparent data but no DSC it means we are not head of trace and we must freeze it
  } : {
    traceId: r || He(),
    spanId: He().substring(16)
  };
}
function Ml(e = He(), t = He().substring(16), n) {
  let i = "";
  return n !== void 0 && (i = n ? "-1" : "-0"), `${e}-${t}${i}`;
}
const x = typeof __SENTRY_DEBUG__ == "undefined" || __SENTRY_DEBUG__, L = se;
function bm() {
  L.document ? L.document.addEventListener("visibilitychange", () => {
    const e = tt();
    if (L.document.hidden && e) {
      const t = "cancelled", { op: n, status: i } = W(e);
      x && j.log(`[Tracing] Transaction: ${t} -> since tab moved to the background, op: ${n}`), i || e.setStatus(t), e.setTag("visibilitychange", "document.hidden"), e.end();
    }
  }) : x && j.warn("[Tracing] Could not set up background tab detection due to lack of global document");
}
const pn = (e, t, n) => {
  let i, r;
  return (o) => {
    t.value >= 0 && (o || n) && (r = t.value - (i || 0), (r || i === void 0) && (i = t.value, t.delta = r, e(t)));
  };
}, Sm = () => `v3-${Date.now()}-${Math.floor(Math.random() * (9e12 - 1)) + 1e12}`, jm = () => {
  const e = L.performance.timing, t = L.performance.navigation.type, n = {
    entryType: "navigation",
    startTime: 0,
    type: t == 2 ? "back_forward" : t === 1 ? "reload" : "navigate"
  };
  for (const i in e)
    i !== "navigationStart" && i !== "toJSON" && (n[i] = Math.max(e[i] - e.navigationStart, 0));
  return n;
}, zi = () => L.__WEB_VITALS_POLYFILL__ ? L.performance && (performance.getEntriesByType && performance.getEntriesByType("navigation")[0] || jm()) : L.performance && performance.getEntriesByType && performance.getEntriesByType("navigation")[0], Ds = () => {
  const e = zi();
  return e && e.activationStart || 0;
}, hn = (e, t) => {
  const n = zi();
  let i = "navigate";
  return n && (L.document && L.document.prerendering || Ds() > 0 ? i = "prerender" : i = n.type.replace(/_/g, "-")), {
    name: e,
    value: typeof t == "undefined" ? -1 : t,
    rating: "good",
    // Will be updated if the value changes.
    delta: 0,
    entries: [],
    id: Sm(),
    navigationType: i
  };
}, vt = (e, t, n) => {
  try {
    if (PerformanceObserver.supportedEntryTypes.includes(e)) {
      const i = new PerformanceObserver((r) => {
        t(r.getEntries());
      });
      return i.observe(
        Object.assign(
          {
            type: e,
            buffered: !0
          },
          n || {}
        )
      ), i;
    }
  } catch (i) {
  }
}, mn = (e, t) => {
  const n = (i) => {
    (i.type === "pagehide" || L.document.visibilityState === "hidden") && (e(i), t && (removeEventListener("visibilitychange", n, !0), removeEventListener("pagehide", n, !0)));
  };
  L.document && (addEventListener("visibilitychange", n, !0), addEventListener("pagehide", n, !0));
}, Om = (e, t = {}) => {
  const n = hn("CLS", 0);
  let i, r = 0, o = [];
  const s = (c) => {
    c.forEach((u) => {
      if (!u.hadRecentInput) {
        const d = o[0], l = o[o.length - 1];
        r && o.length !== 0 && u.startTime - l.startTime < 1e3 && u.startTime - d.startTime < 5e3 ? (r += u.value, o.push(u)) : (r = u.value, o = [u]), r > n.value && (n.value = r, n.entries = o, i && i());
      }
    });
  }, a = vt("layout-shift", s);
  if (a) {
    i = pn(e, n, t.reportAllChanges);
    const c = () => {
      s(a.takeRecords()), i(!0);
    };
    return mn(c), c;
  }
};
let li = -1;
const km = () => {
  L.document && L.document.visibilityState && (li = L.document.visibilityState === "hidden" && !L.document.prerendering ? 0 : 1 / 0);
}, xm = () => {
  mn(({ timeStamp: e }) => {
    li = e;
  }, !0);
}, bs = () => (li < 0 && (km(), xm()), {
  get firstHiddenTime() {
    return li;
  }
}), zm = (e) => {
  const t = bs(), n = hn("FID");
  let i;
  const r = (a) => {
    a.startTime < t.firstHiddenTime && (n.value = a.processingStart - a.startTime, n.entries.push(a), i(!0));
  }, o = (a) => {
    a.forEach(r);
  }, s = vt("first-input", o);
  i = pn(e, n), s && mn(() => {
    o(s.takeRecords()), s.disconnect();
  }, !0);
};
let yl = 0, Vi = 1 / 0, Sn = 0;
const Rm = (e) => {
  e.forEach((t) => {
    t.interactionId && (Vi = Math.min(Vi, t.interactionId), Sn = Math.max(Sn, t.interactionId), yl = Sn ? (Sn - Vi) / 7 + 1 : 0);
  });
};
let Go;
const Pm = () => Go ? yl : performance.interactionCount || 0, Um = () => {
  "interactionCount" in performance || Go || (Go = vt("event", Rm, {
    type: "event",
    buffered: !0,
    durationThreshold: 0
  }));
}, Al = () => Pm(), Za = 10, _e = [], Ki = {}, qa = (e) => {
  const t = _e[_e.length - 1], n = Ki[e.interactionId];
  if (n || _e.length < Za || e.duration > t.latency) {
    if (n)
      n.entries.push(e), n.latency = Math.max(n.latency, e.duration);
    else {
      const i = {
        // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
        id: e.interactionId,
        latency: e.duration,
        entries: [e]
      };
      Ki[i.id] = i, _e.push(i);
    }
    _e.sort((i, r) => r.latency - i.latency), _e.splice(Za).forEach((i) => {
      delete Ki[i.id];
    });
  }
}, Ym = () => {
  const e = Math.min(
    _e.length - 1,
    Math.floor(Al() / 50)
  );
  return _e[e];
}, Bm = (e, t) => {
  t = t || {}, Um();
  const n = hn("INP");
  let i;
  const r = (s) => {
    s.forEach((c) => {
      c.interactionId && qa(c), c.entryType === "first-input" && !_e.some((d) => d.entries.some((l) => c.duration === l.duration && c.startTime === l.startTime)) && qa(c);
    });
    const a = Ym();
    a && a.latency !== n.value && (n.value = a.latency, n.entries = a.entries, i());
  }, o = vt("event", r, {
    // Event Timing entries have their durations rounded to the nearest 8ms,
    // so a duration of 40ms would be any event that spans 2.5 or more frames
    // at 60Hz. This threshold is chosen to strike a balance between usefulness
    // and performance. Running this callback for any interaction that spans
    // just one or two frames is likely not worth the insight that could be
    // gained.
    durationThreshold: t.durationThreshold || 40
  });
  i = pn(e, n, t.reportAllChanges), o && (o.observe({ type: "first-input", buffered: !0 }), mn(() => {
    r(o.takeRecords()), n.value < 0 && Al() > 0 && (n.value = 0, n.entries = []), i(!0);
  }));
}, Xa = {}, Qm = (e) => {
  const t = bs(), n = hn("LCP");
  let i;
  const r = (s) => {
    const a = s[s.length - 1];
    if (a) {
      const c = Math.max(a.startTime - Ds(), 0);
      c < t.firstHiddenTime && (n.value = c, n.entries = [a], i());
    }
  }, o = vt("largest-contentful-paint", r);
  if (o) {
    i = pn(e, n);
    const s = () => {
      Xa[n.id] || (r(o.takeRecords()), o.disconnect(), Xa[n.id] = !0, i(!0));
    };
    return ["keydown", "click"].forEach((a) => {
      L.document && addEventListener(a, s, { once: !0, capture: !0 });
    }), mn(s, !0), s;
  }
}, Ho = (e) => {
  L.document && (L.document.prerendering ? addEventListener("prerenderingchange", () => Ho(e), !0) : L.document.readyState !== "complete" ? addEventListener("load", () => Ho(e), !0) : setTimeout(e, 0));
}, $m = (e, t) => {
  t = t || {};
  const n = hn("TTFB"), i = pn(e, n, t.reportAllChanges);
  Ho(() => {
    const r = zi();
    if (r) {
      if (n.value = Math.max(r.responseStart - Ds(), 0), n.value < 0 || n.value > performance.now()) return;
      n.entries = [r], i(!0);
    }
  });
}, Zt = {}, fi = {};
let wl, El, Cl, Tl, _l;
function Fm(e, t = !1) {
  return In("cls", e, qm, wl, t);
}
function Gm(e, t = !1) {
  return In("lcp", e, Jm, Cl, t);
}
function Hm(e) {
  return In("ttfb", e, Vm, Tl);
}
function Wm(e) {
  return In("fid", e, Xm, El);
}
function Zm(e) {
  return In("inp", e, Km, _l);
}
function rn(e, t) {
  return vl(e, t), fi[e] || (eI(e), fi[e] = !0), Nl(e, t);
}
function Nt(e, t) {
  const n = Zt[e];
  if (!(!n || !n.length))
    for (const i of n)
      try {
        i(t);
      } catch (r) {
        x && j.error(
          `Error while triggering instrumentation handler.
Type: ${e}
Name: ${pl(i)}
Error:`,
          r
        );
      }
}
function qm() {
  return Om(
    (e) => {
      Nt("cls", {
        metric: e
      }), wl = e;
    },
    { reportAllChanges: !0 }
  );
}
function Xm() {
  return zm((e) => {
    Nt("fid", {
      metric: e
    }), El = e;
  });
}
function Jm() {
  return Qm((e) => {
    Nt("lcp", {
      metric: e
    }), Cl = e;
  });
}
function Vm() {
  return $m((e) => {
    Nt("ttfb", {
      metric: e
    }), Tl = e;
  });
}
function Km() {
  return Bm((e) => {
    Nt("inp", {
      metric: e
    }), _l = e;
  });
}
function In(e, t, n, i, r = !1) {
  vl(e, t);
  let o;
  return fi[e] || (o = n(), fi[e] = !0), i && t({ metric: i }), Nl(e, t, r ? o : void 0);
}
function eI(e) {
  const t = {};
  e === "event" && (t.durationThreshold = 0), vt(
    e,
    (n) => {
      Nt(e, { entries: n });
    },
    t
  );
}
function vl(e, t) {
  Zt[e] = Zt[e] || [], Zt[e].push(t);
}
function Nl(e, t, n) {
  return () => {
    n && n();
    const i = Zt[e];
    if (!i)
      return;
    const r = i.indexOf(t);
    r !== -1 && i.splice(r, 1);
  };
}
function er(e) {
  return typeof e == "number" && isFinite(e);
}
function Et(e, i) {
  var r = i, { startTimestamp: t } = r, n = ia(r, ["startTimestamp"]);
  return t && e.startTimestamp > t && (e.startTimestamp = t), e.startChild(p({
    startTimestamp: t
  }, n));
}
const tI = 2147483647;
function H(e) {
  return e / 1e3;
}
function Ss() {
  return L && L.addEventListener && L.performance;
}
let Ja = 0, Y = {}, pe, qt;
function nI() {
  const e = Ss();
  if (e && ae) {
    e.mark && L.performance.mark("sentry-tracing-init");
    const t = cI(), n = sI(), i = aI(), r = uI();
    return () => {
      t(), n(), i(), r();
    };
  }
  return () => {
  };
}
function iI() {
  rn("longtask", ({ entries: e }) => {
    for (const t of e) {
      const n = tt();
      if (!n)
        return;
      const i = H(ae + t.startTime), r = H(t.duration);
      n.startChild({
        description: "Main UI thread blocked",
        op: "ui.long-task",
        origin: "auto.ui.browser.metrics",
        startTimestamp: i,
        endTimestamp: i + r
      });
    }
  });
}
function rI() {
  rn("event", ({ entries: e }) => {
    for (const t of e) {
      const n = tt();
      if (!n)
        return;
      if (t.name === "click") {
        const i = H(ae + t.startTime), r = H(t.duration), o = {
          description: di(t.target),
          op: `ui.interaction.${t.name}`,
          origin: "auto.ui.browser.metrics",
          startTimestamp: i,
          endTimestamp: i + r
        }, s = im(t.target);
        s && (o.attributes = { "ui.component_name": s }), n.startChild(o);
      }
    }
  });
}
function oI(e, t) {
  if (Ss() && ae) {
    const i = dI(e, t);
    return () => {
      i();
    };
  }
  return () => {
  };
}
function sI() {
  return Fm(({ metric: e }) => {
    const t = e.entries[e.entries.length - 1];
    t && (x && j.log("[Measurements] Adding CLS"), Y.cls = { value: e.value, unit: "" }, qt = t);
  }, !0);
}
function aI() {
  return Gm(({ metric: e }) => {
    const t = e.entries[e.entries.length - 1];
    t && (x && j.log("[Measurements] Adding LCP"), Y.lcp = { value: e.value, unit: "millisecond" }, pe = t);
  }, !0);
}
function cI() {
  return Wm(({ metric: e }) => {
    const t = e.entries[e.entries.length - 1];
    if (!t)
      return;
    const n = H(ae), i = H(t.startTime);
    x && j.log("[Measurements] Adding FID"), Y.fid = { value: e.value, unit: "millisecond" }, Y["mark.fid"] = { value: n + i, unit: "second" };
  });
}
function uI() {
  return Hm(({ metric: e }) => {
    e.entries[e.entries.length - 1] && (x && j.log("[Measurements] Adding TTFB"), Y.ttfb = { value: e.value, unit: "millisecond" });
  });
}
const Va = {
  click: "click",
  pointerdown: "click",
  pointerup: "click",
  mousedown: "click",
  mouseup: "click",
  touchstart: "click",
  touchend: "click",
  mouseover: "hover",
  mouseout: "hover",
  mouseenter: "hover",
  mouseleave: "hover",
  pointerover: "hover",
  pointerout: "hover",
  pointerenter: "hover",
  pointerleave: "hover",
  dragstart: "drag",
  dragend: "drag",
  drag: "drag",
  dragenter: "drag",
  dragleave: "drag",
  dragover: "drag",
  drop: "drag",
  keydown: "press",
  keyup: "press",
  keypress: "press",
  input: "press"
};
function dI(e, t) {
  return Zm(({ metric: n }) => {
    if (n.value === void 0)
      return;
    const i = n.entries.find(
      (w) => w.duration === n.value && Va[w.name] !== void 0
    ), r = Z();
    if (!i || !r)
      return;
    const o = Va[i.name], s = r.getOptions(), a = H(ae + i.startTime), c = H(n.value), u = i.interactionId !== void 0 ? e[i.interactionId] : void 0;
    if (u === void 0)
      return;
    const { routeName: d, parentContext: l, activeTransaction: g, user: f, replayId: h } = u, m = f !== void 0 ? f.email || f.id || f.ip_address : void 0, M = g !== void 0 ? g.getProfileId() : void 0, I = new ki({
      startTimestamp: a,
      endTimestamp: a + c,
      op: `ui.interaction.${o}`,
      name: di(i.target),
      attributes: p(p(p({
        release: s.release,
        environment: s.environment,
        transaction: d
      }, m !== void 0 && m !== "" ? { user: m } : {}), M !== void 0 ? { profile_id: M } : {}), h !== void 0 ? { replay_id: h } : {}),
      exclusiveTime: n.value,
      measurements: {
        inp: { value: n.value, unit: "millisecond" }
      }
    }), y = yI(l, s, t);
    if (y && Math.random() < y) {
      const w = I ? kh([I], r.getDsn()) : void 0, v = r && r.getTransport();
      v && w && v.send(w).then(null, (N) => {
        x && j.error("Error while sending interaction:", N);
      });
      return;
    }
  });
}
function lI(e) {
  const t = Ss();
  if (!t || !L.performance.getEntries || !ae)
    return;
  x && j.log("[Tracing] Adding & adjusting spans using Performance API");
  const n = H(ae), i = t.getEntries(), { op: r, start_timestamp: o } = W(e);
  if (i.slice(Ja).forEach((s) => {
    const a = H(s.startTime), c = H(s.duration);
    if (!(e.op === "navigation" && o && n + a < o))
      switch (s.entryType) {
        case "navigation": {
          gI(e, s, n);
          break;
        }
        case "mark":
        case "paint":
        case "measure": {
          fI(e, s, a, c, n);
          const u = bs(), d = s.startTime < u.firstHiddenTime;
          s.name === "first-paint" && d && (x && j.log("[Measurements] Adding FP"), Y.fp = { value: s.startTime, unit: "millisecond" }), s.name === "first-contentful-paint" && d && (x && j.log("[Measurements] Adding FCP"), Y.fcp = { value: s.startTime, unit: "millisecond" });
          break;
        }
        case "resource": {
          hI(e, s, s.name, a, c, n);
          break;
        }
      }
  }), Ja = Math.max(i.length - 1, 0), mI(e), r === "pageload") {
    MI(Y), ["fcp", "fp", "lcp"].forEach((a) => {
      if (!Y[a] || !o || n >= o)
        return;
      const c = Y[a].value, u = n + H(c), d = Math.abs((u - o) * 1e3), l = d - c;
      x && j.log(`[Measurements] Normalized ${a} from ${c} to ${d} (${l})`), Y[a].value = d;
    });
    const s = Y["mark.fid"];
    s && Y.fid && (Et(e, {
      description: "first input delay",
      endTimestamp: s.value + H(Y.fid.value),
      op: "ui.action",
      origin: "auto.ui.browser.metrics",
      startTimestamp: s.value
    }), delete Y["mark.fid"]), "fcp" in Y || delete Y.cls, Object.keys(Y).forEach((a) => {
      lh(a, Y[a].value, Y[a].unit);
    }), II(e);
  }
  pe = void 0, qt = void 0, Y = {};
}
function fI(e, t, n, i, r) {
  const o = r + n, s = o + i;
  return Et(e, {
    description: t.name,
    endTimestamp: s,
    op: t.entryType,
    origin: "auto.resource.browser.metrics",
    startTimestamp: o
  }), o;
}
function gI(e, t, n) {
  ["unloadEvent", "redirect", "domContentLoadedEvent", "loadEvent", "connect"].forEach((i) => {
    jn(e, t, i, n);
  }), jn(e, t, "secureConnection", n, "TLS/SSL", "connectEnd"), jn(e, t, "fetch", n, "cache", "domainLookupStart"), jn(e, t, "domainLookup", n, "DNS"), pI(e, t, n);
}
function jn(e, t, n, i, r, o) {
  const s = o ? t[o] : t[`${n}End`], a = t[`${n}Start`];
  !a || !s || Et(e, {
    op: "browser",
    origin: "auto.browser.browser.metrics",
    description: r || n,
    startTimestamp: i + H(a),
    endTimestamp: i + H(s)
  });
}
function pI(e, t, n) {
  t.responseEnd && (Et(e, {
    op: "browser",
    origin: "auto.browser.browser.metrics",
    description: "request",
    startTimestamp: n + H(t.requestStart),
    endTimestamp: n + H(t.responseEnd)
  }), Et(e, {
    op: "browser",
    origin: "auto.browser.browser.metrics",
    description: "response",
    startTimestamp: n + H(t.responseStart),
    endTimestamp: n + H(t.responseEnd)
  }));
}
function hI(e, t, n, i, r, o) {
  if (t.initiatorType === "xmlhttprequest" || t.initiatorType === "fetch")
    return;
  const s = xi(n), a = {};
  tr(a, t, "transferSize", "http.response_transfer_size"), tr(a, t, "encodedBodySize", "http.response_content_length"), tr(a, t, "decodedBodySize", "http.decoded_response_content_length"), "renderBlockingStatus" in t && (a["resource.render_blocking_status"] = t.renderBlockingStatus), s.protocol && (a["url.scheme"] = s.protocol.split(":").pop()), s.host && (a["server.address"] = s.host), a["url.same_origin"] = n.includes(L.location.origin);
  const c = o + i, u = c + r;
  Et(e, {
    description: n.replace(L.location.origin, ""),
    endTimestamp: u,
    op: t.initiatorType ? `resource.${t.initiatorType}` : "resource.other",
    origin: "auto.resource.browser.metrics",
    startTimestamp: c,
    data: a
  });
}
function mI(e) {
  const t = L.navigator;
  if (!t)
    return;
  const n = t.connection;
  n && (n.effectiveType && e.setTag("effectiveConnectionType", n.effectiveType), n.type && e.setTag("connectionType", n.type), er(n.rtt) && (Y["connection.rtt"] = { value: n.rtt, unit: "millisecond" })), er(t.deviceMemory) && e.setTag("deviceMemory", `${t.deviceMemory} GB`), er(t.hardwareConcurrency) && e.setTag("hardwareConcurrency", String(t.hardwareConcurrency));
}
function II(e) {
  pe && (x && j.log("[Measurements] Adding LCP Data"), pe.element && e.setTag("lcp.element", di(pe.element)), pe.id && e.setTag("lcp.id", pe.id), pe.url && e.setTag("lcp.url", pe.url.trim().slice(0, 200)), e.setTag("lcp.size", pe.size)), qt && qt.sources && (x && j.log("[Measurements] Adding CLS Data"), qt.sources.forEach(
    (t, n) => (
      // TODO: Can we rewrite this to an attribute?
      // eslint-disable-next-line deprecation/deprecation
      e.setTag(`cls.source.${n + 1}`, di(t.node))
    )
  ));
}
function tr(e, t, n, i) {
  const r = t[n];
  r != null && r < tI && (e[i] = r);
}
function MI(e) {
  const t = zi();
  if (!t)
    return;
  const { responseStart: n, requestStart: i } = t;
  i <= n && (x && j.log("[Measurements] Adding TTFB Request Time"), e["ttfb.requestTime"] = {
    value: n - i,
    unit: "millisecond"
  });
}
function yI(e, t, n) {
  if (!_t(t))
    return !1;
  let i;
  return e !== void 0 && typeof t.tracesSampler == "function" ? i = t.tracesSampler({
    transactionContext: e,
    name: e.name,
    parentSampled: e.parentSampled,
    attributes: p(p({}, e.data), e.attributes),
    location: L.location
  }) : e !== void 0 && e.sampled !== void 0 ? i = e.sampled : typeof t.tracesSampleRate != "undefined" ? i = t.tracesSampleRate : i = 1, il(i) ? i === !0 ? n : i === !1 ? 0 : i * n : (x && j.warn("[Tracing] Discarding interaction span because of invalid sample rate."), !1);
}
function AI(e, t, n, i, r = "auto.http.browser") {
  if (!_t() || !e.fetchData)
    return;
  const o = t(e.fetchData.url);
  if (e.endTimestamp && o) {
    const f = e.fetchData.__span;
    if (!f) return;
    const h = i[f];
    h && (CI(h, e), delete i[f]);
    return;
  }
  const s = ye(), a = Z(), { method: c, url: u } = e.fetchData, d = EI(u), l = d ? xi(d).host : void 0, g = o ? Jd({
    name: `${c} ${u}`,
    onlyIfParent: !0,
    attributes: {
      url: u,
      type: "fetch",
      "http.method": c,
      "http.url": d,
      "server.address": l,
      [ht]: r
    },
    op: "http.client"
  }) : void 0;
  if (g && (e.fetchData.__span = g.spanContext().spanId, i[g.spanContext().spanId] = g), n(e.fetchData.url) && a) {
    const f = e.args[0];
    e.args[1] = e.args[1] || {};
    const h = e.args[1];
    h.headers = wI(f, a, s, h, g);
  }
  return g;
}
function wI(e, t, n, i, r) {
  const o = r || n.getSpan(), s = et(), { traceId: a, spanId: c, sampled: u, dsc: d } = p(p({}, s.getPropagationContext()), n.getPropagationContext()), l = o ? Si(o) : Ml(a, c, u), g = Il(
    d || (o ? wt(o) : Oi(a, t, n))
  ), f = i.headers || (typeof Request != "undefined" && Ba(e, Request) ? e.headers : void 0);
  if (f)
    if (typeof Headers != "undefined" && Ba(f, Headers)) {
      const h = new Headers(f);
      return h.append("sentry-trace", l), g && h.append(Fo, g), h;
    } else if (Array.isArray(f)) {
      const h = [...f, ["sentry-trace", l]];
      return g && h.push([Fo, g]), h;
    } else {
      const h = "baggage" in f ? f.baggage : void 0, m = [];
      return Array.isArray(h) ? m.push(...h) : h && m.push(h), g && m.push(g), D(p({}, f), {
        "sentry-trace": l,
        baggage: m.length > 0 ? m.join(",") : void 0
      });
    }
  else return { "sentry-trace": l, baggage: g };
}
function EI(e) {
  try {
    return new URL(e).href;
  } catch (t) {
    return;
  }
}
function CI(e, t) {
  if (t.response) {
    Ts(e, t.response.status);
    const n = t.response && t.response.headers && t.response.headers.get("content-length");
    if (n) {
      const i = parseInt(n);
      i > 0 && e.setAttribute("http.response_content_length", i);
    }
  } else t.error && e.setStatus("internal_error");
  e.end();
}
const Wo = ["localhost", /^\/(?!\/)/], Zo = {
  traceFetch: !0,
  traceXHR: !0,
  enableHTTPTimings: !0,
  // TODO (v8): Remove this property
  tracingOrigins: Wo,
  tracePropagationTargets: Wo
};
function TI(e) {
  const {
    traceFetch: t,
    traceXHR: n,
    // eslint-disable-next-line deprecation/deprecation
    tracePropagationTargets: i,
    // eslint-disable-next-line deprecation/deprecation
    tracingOrigins: r,
    shouldCreateSpanForRequest: o,
    enableHTTPTimings: s
  } = p({
    traceFetch: Zo.traceFetch,
    traceXHR: Zo.traceXHR
  }, e), a = typeof o == "function" ? o : (d) => !0, c = (d) => LI(d, i || r), u = {};
  t && lm((d) => {
    const l = AI(d, a, c, u);
    if (l) {
      const g = Ll(d.fetchData.url), f = g ? xi(g).host : void 0;
      l.setAttributes({
        "http.url": g,
        "server.address": f
      });
    }
    s && l && Ka(l);
  }), n && Mm((d) => {
    const l = DI(d, a, c, u);
    s && l && Ka(l);
  });
}
function _I(e) {
  return e.entryType === "resource" && "initiatorType" in e && typeof e.nextHopProtocol == "string" && (e.initiatorType === "fetch" || e.initiatorType === "xmlhttprequest");
}
function Ka(e) {
  const { url: t } = W(e).data || {};
  if (!t || typeof t != "string")
    return;
  const n = rn("resource", ({ entries: i }) => {
    i.forEach((r) => {
      _I(r) && r.name.endsWith(t) && (NI(r).forEach((s) => e.setAttribute(...s)), setTimeout(n));
    });
  });
}
function vI(e) {
  let t = "unknown", n = "unknown", i = "";
  for (const r of e) {
    if (r === "/") {
      [t, n] = e.split("/");
      break;
    }
    if (!isNaN(Number(r))) {
      t = i === "h" ? "http" : i, n = e.split(i)[1];
      break;
    }
    i += r;
  }
  return i === e && (t = i), { name: t, version: n };
}
function ge(e = 0) {
  return ((ae || performance.timeOrigin) + e) / 1e3;
}
function NI(e) {
  const { name: t, version: n } = vI(e.nextHopProtocol), i = [];
  return i.push(["network.protocol.version", n], ["network.protocol.name", t]), ae ? [
    ...i,
    ["http.request.redirect_start", ge(e.redirectStart)],
    ["http.request.fetch_start", ge(e.fetchStart)],
    ["http.request.domain_lookup_start", ge(e.domainLookupStart)],
    ["http.request.domain_lookup_end", ge(e.domainLookupEnd)],
    ["http.request.connect_start", ge(e.connectStart)],
    ["http.request.secure_connection_start", ge(e.secureConnectionStart)],
    ["http.request.connection_end", ge(e.connectEnd)],
    ["http.request.request_start", ge(e.requestStart)],
    ["http.request.response_start", ge(e.responseStart)],
    ["http.request.response_end", ge(e.responseEnd)]
  ] : i;
}
function LI(e, t) {
  return Kh(e, t || Wo);
}
function DI(e, t, n, i) {
  const r = e.xhr, o = r && r[Yt];
  if (!_t() || !r || r.__sentry_own_request__ || !o)
    return;
  const s = t(o.url);
  if (e.endTimestamp && s) {
    const f = r.__sentry_xhr_span_id__;
    if (!f) return;
    const h = i[f];
    h && o.status_code !== void 0 && (Ts(h, o.status_code), h.end(), delete i[f]);
    return;
  }
  const a = ye(), c = et(), u = Ll(o.url), d = u ? xi(u).host : void 0, l = s ? Jd({
    name: `${o.method} ${o.url}`,
    onlyIfParent: !0,
    attributes: {
      type: "xhr",
      "http.method": o.method,
      "http.url": u,
      url: o.url,
      "server.address": d,
      [ht]: "auto.http.browser"
    },
    op: "http.client"
  }) : void 0;
  l && (r.__sentry_xhr_span_id__ = l.spanContext().spanId, i[r.__sentry_xhr_span_id__] = l);
  const g = Z();
  if (r.setRequestHeader && n(o.url) && g) {
    const { traceId: f, spanId: h, sampled: m, dsc: M } = p(p({}, c.getPropagationContext()), a.getPropagationContext()), I = l ? Si(l) : Ml(f, h, m), y = Il(
      M || (l ? wt(l) : Oi(f, g, a))
    );
    bI(r, I, y);
  }
  return l;
}
function bI(e, t, n) {
  try {
    e.setRequestHeader("sentry-trace", t), n && e.setRequestHeader(Fo, n);
  } catch (i) {
  }
}
function Ll(e) {
  try {
    return new URL(e, L.location.origin).href;
  } catch (t) {
    return;
  }
}
const SI = "BrowserTracing", jI = p(D(p({}, Jn), {
  instrumentNavigation: !0,
  instrumentPageLoad: !0,
  markBackgroundSpan: !0,
  enableLongTask: !0,
  enableInp: !1,
  interactionsSampleRate: 1,
  _experiments: {}
}), Zo), OI = (e = {}) => {
  const t = x ? !!// eslint-disable-next-line deprecation/deprecation
  (e.tracePropagationTargets || e.tracingOrigins) : !1;
  dh(), !e.tracePropagationTargets && e.tracingOrigins && (e.tracePropagationTargets = e.tracingOrigins);
  const n = p(p({}, jI), e), i = nI(), r = {};
  n.enableInp && oI(r, n.interactionsSampleRate), n.enableLongTask && iI(), n._experiments.enableInteractions && rI();
  const o = {
    name: void 0,
    context: void 0
  };
  function s(a) {
    const c = ee(), { beforeStartSpan: u, idleTimeout: d, finalTimeout: l, heartbeatInterval: g } = n, f = a.op === "pageload";
    let h;
    if (f) {
      const y = f ? ec("sentry-trace") : "", w = f ? ec("baggage") : void 0, { traceId: v, dsc: N, parentSpanId: T, sampled: b } = Dm(y, w);
      h = D(p({
        traceId: v,
        parentSpanId: T,
        parentSampled: b
      }, a), {
        metadata: D(p({}, a.metadata), {
          dynamicSamplingContext: N
        }),
        trimEnd: !0
      });
    } else
      h = p({
        trimEnd: !0
      }, a);
    const m = u ? u(h) : h;
    m.metadata = m.name !== h.name ? (
      // eslint-disable-next-line deprecation/deprecation
      D(p({}, m.metadata), { source: "custom" })
    ) : (
      // eslint-disable-next-line deprecation/deprecation
      m.metadata
    ), o.name = m.name, o.context = m, m.sampled === !1 && x && j.log(`[Tracing] Will not send ${m.op} transaction because of beforeNavigate.`), x && j.log(`[Tracing] Starting ${m.op} transaction on scope`);
    const { location: M } = L, I = rl(
      c,
      m,
      d,
      l,
      !0,
      { location: M },
      // for use in the tracesSampler
      g,
      f
      // should wait for finish signal if it's a pageload transaction
    );
    return f && L.document && (L.document.addEventListener("readystatechange", () => {
      ["interactive", "complete"].includes(L.document.readyState) && I.sendAutoFinishSignal();
    }), ["interactive", "complete"].includes(L.document.readyState) && I.sendAutoFinishSignal()), I.registerBeforeFinishCallback((y) => {
      i(), lI(y);
    }), I;
  }
  return {
    name: SI,
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    setupOnce: () => {
    },
    afterAllSetup(a) {
      const c = a.getOptions(), { markBackgroundSpan: u, traceFetch: d, traceXHR: l, shouldCreateSpanForRequest: g, enableHTTPTimings: f, _experiments: h } = n, m = c && c.tracePropagationTargets, M = m || n.tracePropagationTargets;
      x && t && m && j.warn(
        "[Tracing] The `tracePropagationTargets` option was set in the BrowserTracing integration and top level `Sentry.init`. The top level `Sentry.init` value is being used."
      );
      let I, y = L.location && L.location.href;
      if (a.on && (a.on("startNavigationSpan", (w) => {
        I && (x && j.log(`[Tracing] Finishing current transaction with op: ${W(I).op}`), I.end()), I = s(p({
          op: "navigation"
        }, w));
      }), a.on("startPageLoadSpan", (w) => {
        I && (x && j.log(`[Tracing] Finishing current transaction with op: ${W(I).op}`), I.end()), I = s(p({
          op: "pageload"
        }, w));
      })), n.instrumentPageLoad && a.emit && L.location) {
        const w = {
          name: L.location.pathname,
          // pageload should always start at timeOrigin (and needs to be in s, not ms)
          startTimestamp: ae ? ae / 1e3 : void 0,
          origin: "auto.pageload.browser",
          attributes: {
            [ze]: "url"
          }
        };
        kI(a, w);
      }
      n.instrumentNavigation && a.emit && L.location && hm(({ to: w, from: v }) => {
        if (v === void 0 && y && y.indexOf(w) !== -1) {
          y = void 0;
          return;
        }
        if (v !== w) {
          y = void 0;
          const N = {
            name: L.location.pathname,
            origin: "auto.navigation.browser",
            attributes: {
              [ze]: "url"
            }
          };
          xI(a, N);
        }
      }), u && bm(), h.enableInteractions && zI(n, o), n.enableInp && PI(r, o), TI({
        traceFetch: d,
        traceXHR: l,
        tracePropagationTargets: M,
        shouldCreateSpanForRequest: g,
        enableHTTPTimings: f
      });
    },
    // TODO v8: Remove this again
    // This is private API that we use to fix converted BrowserTracing integrations in Next.js & SvelteKit
    options: n
  };
};
function kI(e, t) {
  if (!e.emit)
    return;
  e.emit("startPageLoadSpan", t);
  const n = _s();
  return (n && W(n).op) === "pageload" ? n : void 0;
}
function xI(e, t) {
  if (!e.emit)
    return;
  e.emit("startNavigationSpan", t);
  const n = _s();
  return (n && W(n).op) === "navigation" ? n : void 0;
}
function ec(e) {
  const t = nm(`meta[name=${e}]`);
  return t ? t.getAttribute("content") : void 0;
}
function zI(e, t) {
  let n;
  const i = () => {
    const { idleTimeout: r, finalTimeout: o, heartbeatInterval: s } = e, a = "ui.action.click", c = tt();
    if (c && c.op && ["navigation", "pageload"].includes(c.op)) {
      x && j.warn(
        `[Tracing] Did not create ${a} transaction because a pageload or navigation transaction is in progress.`
      );
      return;
    }
    if (n && (n.setFinishReason("interactionInterrupted"), n.end(), n = void 0), !t.name) {
      x && j.warn(`[Tracing] Did not create ${a} transaction because _latestRouteName is missing.`);
      return;
    }
    const { location: u } = L, d = {
      name: t.name,
      op: a,
      trimEnd: !0,
      data: {
        [ze]: t.context ? UI(t.context) : "url"
      }
    };
    n = rl(
      // eslint-disable-next-line deprecation/deprecation
      ee(),
      d,
      r,
      o,
      !0,
      { location: u },
      // for use in the tracesSampler
      s
    );
  };
  ["click"].forEach((r) => {
    L.document && addEventListener(r, i, { once: !1, capture: !0 });
  });
}
function RI(e) {
  return "duration" in e;
}
const tc = 10;
function PI(e, t) {
  const n = ({ entries: i }) => {
    const r = Z(), o = r !== void 0 && r.getIntegrationByName !== void 0 ? r.getIntegrationByName("Replay") : void 0, s = o !== void 0 ? o.getReplayId() : void 0, a = tt(), c = ye(), u = c !== void 0 ? c.getUser() : void 0;
    i.forEach((d) => {
      if (RI(d)) {
        const l = d.interactionId;
        if (l === void 0)
          return;
        const g = e[l], f = d.duration, h = d.startTime, m = Object.keys(e), M = m.length > 0 ? m.reduce((I, y) => e[I].duration < e[y].duration ? I : y) : void 0;
        if (d.entryType === "first-input" && m.map((y) => e[y]).some((y) => y.duration === f && y.startTime === h) || !l)
          return;
        if (g)
          g.duration = Math.max(g.duration, f);
        else if (m.length < tc || M === void 0 || f > e[M].duration) {
          const I = t.name, y = t.context;
          I && y && (M && Object.keys(e).length >= tc && delete e[M], e[l] = {
            routeName: I,
            duration: f,
            parentContext: y,
            user: u,
            activeTransaction: a,
            replayId: s,
            startTime: h
          });
        }
      }
    });
  };
  rn("event", n), rn("first-input", n);
}
function UI(e) {
  const t = e.attributes && e.attributes[ze], n = e.data && e.data[ze], i = e.metadata && e.metadata.source;
  return t || n || i;
}
const Dl = Object.prototype.toString;
function bl(e) {
  switch (Dl.call(e)) {
    case "[object Error]":
    case "[object Exception]":
    case "[object DOMException]":
      return !0;
    default:
      return Ke(e, Error);
  }
}
function Mn(e, t) {
  return Dl.call(e) === `[object ${t}]`;
}
function js(e) {
  return Mn(e, "ErrorEvent");
}
function nc(e) {
  return Mn(e, "DOMError");
}
function YI(e) {
  return Mn(e, "DOMException");
}
function Xe(e) {
  return Mn(e, "String");
}
function Sl(e) {
  return typeof e == "object" && e !== null && "__sentry_template_string__" in e && "__sentry_template_values__" in e;
}
function jl(e) {
  return e === null || Sl(e) || typeof e != "object" && typeof e != "function";
}
function Ol(e) {
  return Mn(e, "Object");
}
function Ri(e) {
  return typeof Event != "undefined" && Ke(e, Event);
}
function BI(e) {
  return typeof Element != "undefined" && Ke(e, Element);
}
function QI(e) {
  return !!(e && e.then && typeof e.then == "function");
}
function $I(e) {
  return Ol(e) && "nativeEvent" in e && "preventDefault" in e && "stopPropagation" in e;
}
function FI(e) {
  return typeof e == "number" && e !== e;
}
function Ke(e, t) {
  try {
    return e instanceof t;
  } catch (n) {
    return !1;
  }
}
function kl(e) {
  return !!(typeof e == "object" && e !== null && (e.__isVue || e._isVue));
}
function qo(e, t = 0) {
  return typeof e != "string" || t === 0 || e.length <= t ? e : `${e.slice(0, t)}...`;
}
function ic(e, t) {
  if (!Array.isArray(e))
    return "";
  const n = [];
  for (let i = 0; i < e.length; i++) {
    const r = e[i];
    try {
      kl(r) ? n.push("[VueViewModel]") : n.push(String(r));
    } catch (o) {
      n.push("[value cannot be serialized]");
    }
  }
  return n.join(t);
}
function GI(e, t, n = 250, i, r, o, s) {
  if (!o.exception || !o.exception.values || !s || !Ke(s.originalException, Error))
    return;
  const a = o.exception.values.length > 0 ? o.exception.values[o.exception.values.length - 1] : void 0;
  a && (o.exception.values = HI(
    Xo(
      e,
      t,
      r,
      s.originalException,
      i,
      o.exception.values,
      a,
      0
    ),
    n
  ));
}
function Xo(e, t, n, i, r, o, s, a) {
  if (o.length >= n + 1)
    return o;
  let c = [...o];
  if (Ke(i[r], Error)) {
    rc(s, a);
    const u = e(t, i[r]), d = c.length;
    oc(u, r, d, a), c = Xo(
      e,
      t,
      n,
      i[r],
      r,
      [u, ...c],
      u,
      d
    );
  }
  return Array.isArray(i.errors) && i.errors.forEach((u, d) => {
    if (Ke(u, Error)) {
      rc(s, a);
      const l = e(t, u), g = c.length;
      oc(l, `errors[${d}]`, g, a), c = Xo(
        e,
        t,
        n,
        u,
        r,
        [l, ...c],
        l,
        g
      );
    }
  }), c;
}
function rc(e, t) {
  e.mechanism = e.mechanism || { type: "generic", handled: !0 }, e.mechanism = D(p(p({}, e.mechanism), e.type === "AggregateError" && { is_exception_group: !0 }), {
    exception_id: t
  });
}
function oc(e, t, n, i) {
  e.mechanism = e.mechanism || { type: "generic", handled: !0 }, e.mechanism = D(p({}, e.mechanism), {
    type: "chained",
    source: t,
    exception_id: n,
    parent_id: i
  });
}
function HI(e, t) {
  return e.map((n) => (n.value && (n.value = qo(n.value, t)), n));
}
function On(e) {
  return e && e.Math == Math ? e : void 0;
}
const P = typeof globalThis == "object" && On(globalThis) || // eslint-disable-next-line no-restricted-globals
typeof window == "object" && On(window) || typeof self == "object" && On(self) || typeof global == "object" && On(global) || /* @__PURE__ */ function() {
  return this;
}() || {};
function Os() {
  return P;
}
const ks = Os(), WI = 80;
function xl(e, t = {}) {
  if (!e)
    return "<unknown>";
  try {
    let n = e;
    const i = 5, r = [];
    let o = 0, s = 0;
    const a = " > ", c = a.length;
    let u;
    const d = Array.isArray(t) ? t : t.keyAttrs, l = !Array.isArray(t) && t.maxStringLength || WI;
    for (; n && o++ < i && (u = ZI(n, d), !(u === "html" || o > 1 && s + r.length * c + u.length >= l)); )
      r.push(u), s += u.length, n = n.parentNode;
    return r.reverse().join(a);
  } catch (n) {
    return "<unknown>";
  }
}
function ZI(e, t) {
  const n = e, i = [];
  let r, o, s, a, c;
  if (!n || !n.tagName)
    return "";
  if (ks.HTMLElement && n instanceof HTMLElement && n.dataset && n.dataset.sentryComponent)
    return n.dataset.sentryComponent;
  i.push(n.tagName.toLowerCase());
  const u = t && t.length ? t.filter((l) => n.getAttribute(l)).map((l) => [l, n.getAttribute(l)]) : null;
  if (u && u.length)
    u.forEach((l) => {
      i.push(`[${l[0]}="${l[1]}"]`);
    });
  else if (n.id && i.push(`#${n.id}`), r = n.className, r && Xe(r))
    for (o = r.split(/\s+/), c = 0; c < o.length; c++)
      i.push(`.${o[c]}`);
  const d = ["aria-label", "type", "name", "title", "alt"];
  for (c = 0; c < d.length; c++)
    s = d[c], a = n.getAttribute(s), a && i.push(`[${s}="${a}"]`);
  return i.join("");
}
function qI() {
  try {
    return ks.document.location.href;
  } catch (e) {
    return "";
  }
}
function XI(e) {
  if (!ks.HTMLElement)
    return null;
  let t = e;
  const n = 5;
  for (let i = 0; i < n; i++) {
    if (!t)
      return null;
    if (t instanceof HTMLElement && t.dataset.sentryComponent)
      return t.dataset.sentryComponent;
    t = t.parentNode;
  }
  return null;
}
const Pi = typeof __SENTRY_DEBUG__ == "undefined" || __SENTRY_DEBUG__, JI = "Sentry Logger ", Jo = [
  "debug",
  "info",
  "warn",
  "error",
  "log",
  "assert",
  "trace"
], gi = {};
function VI(e) {
  if (!("console" in P))
    return e();
  const t = P.console, n = {}, i = Object.keys(gi);
  i.forEach((r) => {
    const o = gi[r];
    n[r] = t[r], t[r] = o;
  });
  try {
    return e();
  } finally {
    i.forEach((r) => {
      t[r] = n[r];
    });
  }
}
function KI() {
  let e = !1;
  const t = {
    enable: () => {
      e = !0;
    },
    disable: () => {
      e = !1;
    },
    isEnabled: () => e
  };
  return Pi ? Jo.forEach((n) => {
    t[n] = (...i) => {
      e && VI(() => {
        P.console[n](`${JI}[${n}]:`, ...i);
      });
    };
  }) : Jo.forEach((n) => {
    t[n] = () => {
    };
  }), t;
}
const oe = KI();
function zl(e, t = !1) {
  const { host: n, path: i, pass: r, port: o, projectId: s, protocol: a, publicKey: c } = e;
  return `${a}://${c}${t && r ? `:${r}` : ""}@${n}${o ? `:${o}` : ""}/${i && `${i}/`}${s}`;
}
function J(e, t, n) {
  if (!(t in e))
    return;
  const i = e[t], r = n(i);
  typeof r == "function" && Rl(r, i), e[t] = r;
}
function pi(e, t, n) {
  try {
    Object.defineProperty(e, t, {
      // enumerable: false, // the default, so we can save on bundle size by not explicitly setting it
      value: n,
      writable: !0,
      configurable: !0
    });
  } catch (i) {
    Pi && oe.log(`Failed to add non-enumerable property "${t}" to object`, e);
  }
}
function Rl(e, t) {
  try {
    const n = t.prototype || {};
    e.prototype = t.prototype = n, pi(e, "__sentry_original__", t);
  } catch (n) {
  }
}
function Pl(e) {
  return e.__sentry_original__;
}
function Ul(e) {
  if (bl(e))
    return p({
      message: e.message,
      name: e.name,
      stack: e.stack
    }, ac(e));
  if (Ri(e)) {
    const t = p({
      type: e.type,
      target: sc(e.target),
      currentTarget: sc(e.currentTarget)
    }, ac(e));
    return typeof CustomEvent != "undefined" && Ke(e, CustomEvent) && (t.detail = e.detail), t;
  } else
    return e;
}
function sc(e) {
  try {
    return BI(e) ? xl(e) : Object.prototype.toString.call(e);
  } catch (t) {
    return "<unknown>";
  }
}
function ac(e) {
  if (typeof e == "object" && e !== null) {
    const t = {};
    for (const n in e)
      Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
    return t;
  } else
    return {};
}
function eM(e, t = 40) {
  const n = Object.keys(Ul(e));
  if (n.sort(), !n.length)
    return "[object has no keys]";
  if (n[0].length >= t)
    return qo(n[0], t);
  for (let i = n.length; i > 0; i--) {
    const r = n.slice(0, i).join(", ");
    if (!(r.length > t))
      return i === n.length ? r : qo(r, t);
  }
  return "";
}
const Yl = 50, cc = /\(error: (.*)\)/, uc = /captureMessage|captureException/;
function Bl(...e) {
  const t = e.sort((n, i) => n[0] - i[0]).map((n) => n[1]);
  return (n, i = 0) => {
    const r = [], o = n.split(`
`);
    for (let s = i; s < o.length; s++) {
      const a = o[s];
      if (a.length > 1024)
        continue;
      const c = cc.test(a) ? a.replace(cc, "$1") : a;
      if (!c.match(/\S*Error: /)) {
        for (const u of t) {
          const d = u(c);
          if (d) {
            r.push(d);
            break;
          }
        }
        if (r.length >= Yl)
          break;
      }
    }
    return nM(r);
  };
}
function tM(e) {
  return Array.isArray(e) ? Bl(...e) : e;
}
function nM(e) {
  if (!e.length)
    return [];
  const t = Array.from(e);
  return /sentryWrapped/.test(t[t.length - 1].function || "") && t.pop(), t.reverse(), uc.test(t[t.length - 1].function || "") && (t.pop(), uc.test(t[t.length - 1].function || "") && t.pop()), t.slice(0, Yl).map((n) => D(p({}, n), {
    filename: n.filename || t[t.length - 1].filename,
    function: n.function || "?"
  }));
}
const nr = "<anonymous>";
function Pe(e) {
  try {
    return !e || typeof e != "function" ? nr : e.name || nr;
  } catch (t) {
    return nr;
  }
}
const Kn = {}, dc = {};
function nt(e, t) {
  Kn[e] = Kn[e] || [], Kn[e].push(t);
}
function it(e, t) {
  dc[e] || (t(), dc[e] = !0);
}
function de(e, t) {
  const n = e && Kn[e];
  if (n)
    for (const i of n)
      try {
        i(t);
      } catch (r) {
        Pi && oe.error(
          `Error while triggering instrumentation handler.
Type: ${e}
Name: ${Pe(i)}
Error:`,
          r
        );
      }
}
function iM(e) {
  const t = "console";
  nt(t, e), it(t, rM);
}
function rM() {
  "console" in P && Jo.forEach(function(e) {
    e in P.console && J(P.console, e, function(t) {
      return gi[e] = t, function(...n) {
        de("console", { args: n, level: e });
        const r = gi[e];
        r && r.apply(P.console, n);
      };
    });
  });
}
function oM() {
  const e = P, t = e.crypto || e.msCrypto;
  let n = () => Math.random() * 16;
  try {
    if (t && t.randomUUID)
      return t.randomUUID().replace(/-/g, "");
    t && t.getRandomValues && (n = () => {
      const i = new Uint8Array(1);
      return t.getRandomValues(i), i[0];
    });
  } catch (i) {
  }
  return ("10000000100040008000" + 1e11).replace(
    /[018]/g,
    (i) => (
      // eslint-disable-next-line no-bitwise
      (i ^ (n() & 15) >> i / 4).toString(16)
    )
  );
}
function Ql(e) {
  return e.exception && e.exception.values ? e.exception.values[0] : void 0;
}
function sM(e) {
  const { message: t, event_id: n } = e;
  if (t)
    return t;
  const i = Ql(e);
  return i ? i.type && i.value ? `${i.type}: ${i.value}` : i.type || i.value || n || "<unknown>" : n || "<unknown>";
}
function Vo(e, t, n) {
  const i = e.exception = e.exception || {}, r = i.values = i.values || [], o = r[0] = r[0] || {};
  o.value || (o.value = t || ""), o.type || (o.type = "Error");
}
function hi(e, t) {
  const n = Ql(e);
  if (!n)
    return;
  const i = { type: "generic", handled: !0 }, r = n.mechanism;
  if (n.mechanism = p(p(p({}, i), r), t), t && "data" in t) {
    const o = p(p({}, r && r.data), t.data);
    n.mechanism.data = o;
  }
}
const ft = P, aM = 1e3;
let lc, Ko, es;
function cM(e) {
  const t = "dom";
  nt(t, e), it(t, uM);
}
function uM() {
  if (!ft.document)
    return;
  const e = de.bind(null, "dom"), t = fc(e, !0);
  ft.document.addEventListener("click", t, !1), ft.document.addEventListener("keypress", t, !1), ["EventTarget", "Node"].forEach((n) => {
    const i = ft[n] && ft[n].prototype;
    !i || !i.hasOwnProperty || !i.hasOwnProperty("addEventListener") || (J(i, "addEventListener", function(r) {
      return function(o, s, a) {
        if (o === "click" || o == "keypress")
          try {
            const c = this, u = c.__sentry_instrumentation_handlers__ = c.__sentry_instrumentation_handlers__ || {}, d = u[o] = u[o] || { refCount: 0 };
            if (!d.handler) {
              const l = fc(e);
              d.handler = l, r.call(this, o, l, a);
            }
            d.refCount++;
          } catch (c) {
          }
        return r.call(this, o, s, a);
      };
    }), J(
      i,
      "removeEventListener",
      function(r) {
        return function(o, s, a) {
          if (o === "click" || o == "keypress")
            try {
              const c = this, u = c.__sentry_instrumentation_handlers__ || {}, d = u[o];
              d && (d.refCount--, d.refCount <= 0 && (r.call(this, o, d.handler, a), d.handler = void 0, delete u[o]), Object.keys(u).length === 0 && delete c.__sentry_instrumentation_handlers__);
            } catch (c) {
            }
          return r.call(this, o, s, a);
        };
      }
    ));
  });
}
function dM(e) {
  if (e.type !== Ko)
    return !1;
  try {
    if (!e.target || e.target._sentryId !== es)
      return !1;
  } catch (t) {
  }
  return !0;
}
function lM(e, t) {
  return e !== "keypress" ? !1 : !t || !t.tagName ? !0 : !(t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
}
function fc(e, t = !1) {
  return (n) => {
    if (!n || n._sentryCaptured)
      return;
    const i = fM(n);
    if (lM(n.type, i))
      return;
    pi(n, "_sentryCaptured", !0), i && !i._sentryId && pi(i, "_sentryId", oM());
    const r = n.type === "keypress" ? "input" : n.type;
    dM(n) || (e({ event: n, name: r, global: t }), Ko = n.type, es = i ? i._sentryId : void 0), clearTimeout(lc), lc = ft.setTimeout(() => {
      es = void 0, Ko = void 0;
    }, aM);
  };
}
function fM(e) {
  try {
    return e.target;
  } catch (t) {
    return null;
  }
}
const ts = Os();
function $l() {
  if (!("fetch" in ts))
    return !1;
  try {
    return new Headers(), new Request("http://www.example.com"), new Response(), !0;
  } catch (e) {
    return !1;
  }
}
function ns(e) {
  return e && /^function fetch\(\)\s+\{\s+\[native code\]\s+\}$/.test(e.toString());
}
function gM() {
  if (typeof EdgeRuntime == "string")
    return !0;
  if (!$l())
    return !1;
  if (ns(ts.fetch))
    return !0;
  let e = !1;
  const t = ts.document;
  if (t && typeof t.createElement == "function")
    try {
      const n = t.createElement("iframe");
      n.hidden = !0, t.head.appendChild(n), n.contentWindow && n.contentWindow.fetch && (e = ns(n.contentWindow.fetch)), t.head.removeChild(n);
    } catch (n) {
      Pi && oe.warn("Could not create sandbox iframe for pure fetch check, bailing to window.fetch: ", n);
    }
  return e;
}
function pM(e) {
  const t = "fetch";
  nt(t, e), it(t, hM);
}
function hM() {
  gM() && J(P, "fetch", function(e) {
    return function(...t) {
      const { method: n, url: i } = mM(t), r = {
        args: t,
        fetchData: {
          method: n,
          url: i
        },
        startTimestamp: Date.now()
      };
      return de("fetch", p({}, r)), e.apply(P, t).then(
        (o) => {
          const s = D(p({}, r), {
            endTimestamp: Date.now(),
            response: o
          });
          return de("fetch", s), o;
        },
        (o) => {
          const s = D(p({}, r), {
            endTimestamp: Date.now(),
            error: o
          });
          throw de("fetch", s), o;
        }
      );
    };
  });
}
function is(e, t) {
  return !!e && typeof e == "object" && !!e[t];
}
function gc(e) {
  return typeof e == "string" ? e : e ? is(e, "url") ? e.url : e.toString ? e.toString() : "" : "";
}
function mM(e) {
  if (e.length === 0)
    return { method: "GET", url: "" };
  if (e.length === 2) {
    const [n, i] = e;
    return {
      url: gc(n),
      method: is(i, "method") ? String(i.method).toUpperCase() : "GET"
    };
  }
  const t = e[0];
  return {
    url: gc(t),
    method: is(t, "method") ? String(t.method).toUpperCase() : "GET"
  };
}
let kn = null;
function IM(e) {
  const t = "error";
  nt(t, e), it(t, MM);
}
function MM() {
  kn = P.onerror, P.onerror = function(e, t, n, i, r) {
    return de("error", {
      column: i,
      error: r,
      line: n,
      msg: e,
      url: t
    }), kn && !kn.__SENTRY_LOADER__ ? kn.apply(this, arguments) : !1;
  }, P.onerror.__SENTRY_INSTRUMENTED__ = !0;
}
let xn = null;
function yM(e) {
  const t = "unhandledrejection";
  nt(t, e), it(t, AM);
}
function AM() {
  xn = P.onunhandledrejection, P.onunhandledrejection = function(e) {
    return de("unhandledrejection", e), xn && !xn.__SENTRY_LOADER__ ? xn.apply(this, arguments) : !0;
  }, P.onunhandledrejection.__SENTRY_INSTRUMENTED__ = !0;
}
const zn = Os();
function wM() {
  const e = zn.chrome, t = e && e.app && e.app.runtime, n = "history" in zn && !!zn.history.pushState && !!zn.history.replaceState;
  return !t && n;
}
const Pt = P;
let Rn;
function Fl(e) {
  const t = "history";
  nt(t, e), it(t, EM);
}
function EM() {
  if (!wM())
    return;
  const e = Pt.onpopstate;
  Pt.onpopstate = function(...n) {
    const i = Pt.location.href, r = Rn;
    if (Rn = i, de("history", { from: r, to: i }), e)
      try {
        return e.apply(this, n);
      } catch (s) {
      }
  };
  function t(n) {
    return function(...i) {
      const r = i.length > 2 ? i[2] : void 0;
      if (r) {
        const o = Rn, s = String(r);
        Rn = s, de("history", { from: o, to: s });
      }
      return n.apply(this, i);
    };
  }
  J(Pt.history, "pushState", t), J(Pt.history, "replaceState", t);
}
const CM = P, Bt = "__sentry_xhr_v3__";
function TM(e) {
  const t = "xhr";
  nt(t, e), it(t, _M);
}
function _M() {
  if (!CM.XMLHttpRequest)
    return;
  const e = XMLHttpRequest.prototype;
  J(e, "open", function(t) {
    return function(...n) {
      const i = Date.now(), r = Xe(n[0]) ? n[0].toUpperCase() : void 0, o = vM(n[1]);
      if (!r || !o)
        return t.apply(this, n);
      this[Bt] = {
        method: r,
        url: o,
        request_headers: {}
      }, r === "POST" && o.match(/sentry_key/) && (this.__sentry_own_request__ = !0);
      const s = () => {
        const a = this[Bt];
        if (a && this.readyState === 4) {
          try {
            a.status_code = this.status;
          } catch (u) {
          }
          const c = {
            args: [r, o],
            endTimestamp: Date.now(),
            startTimestamp: i,
            xhr: this
          };
          de("xhr", c);
        }
      };
      return "onreadystatechange" in this && typeof this.onreadystatechange == "function" ? J(this, "onreadystatechange", function(a) {
        return function(...c) {
          return s(), a.apply(this, c);
        };
      }) : this.addEventListener("readystatechange", s), J(this, "setRequestHeader", function(a) {
        return function(...c) {
          const [u, d] = c, l = this[Bt];
          return l && Xe(u) && Xe(d) && (l.request_headers[u.toLowerCase()] = d), a.apply(this, c);
        };
      }), t.apply(this, n);
    };
  }), J(e, "send", function(t) {
    return function(...n) {
      const i = this[Bt];
      if (!i)
        return t.apply(this, n);
      n[0] !== void 0 && (i.body = n[0]);
      const r = {
        args: [i.method, i.url],
        startTimestamp: Date.now(),
        xhr: this
      };
      return de("xhr", r), t.apply(this, n);
    };
  });
}
function vM(e) {
  if (Xe(e))
    return e;
  try {
    return e.toString();
  } catch (t) {
  }
}
function NM() {
  return "npm";
}
function LM() {
  const e = typeof WeakSet == "function", t = e ? /* @__PURE__ */ new WeakSet() : [];
  function n(r) {
    if (e)
      return t.has(r) ? !0 : (t.add(r), !1);
    for (let o = 0; o < t.length; o++)
      if (t[o] === r)
        return !0;
    return t.push(r), !1;
  }
  function i(r) {
    if (e)
      t.delete(r);
    else
      for (let o = 0; o < t.length; o++)
        if (t[o] === r) {
          t.splice(o, 1);
          break;
        }
  }
  return [n, i];
}
function DM(e, t = 100, n = 1 / 0) {
  try {
    return rs("", e, t, n);
  } catch (i) {
    return { ERROR: `**non-serializable** (${i})` };
  }
}
function Gl(e, t = 3, n = 100 * 1024) {
  const i = DM(e, t);
  return OM(i) > n ? Gl(e, t - 1, n) : i;
}
function rs(e, t, n = 1 / 0, i = 1 / 0, r = LM()) {
  const [o, s] = r;
  if (t == null || // this matches null and undefined -> eqeq not eqeqeq
  ["number", "boolean", "string"].includes(typeof t) && !FI(t))
    return t;
  const a = bM(e, t);
  if (!a.startsWith("[object "))
    return a;
  if (t.__sentry_skip_normalization__)
    return t;
  const c = typeof t.__sentry_override_normalization_depth__ == "number" ? t.__sentry_override_normalization_depth__ : n;
  if (c === 0)
    return a.replace("object ", "");
  if (o(t))
    return "[Circular ~]";
  const u = t;
  if (u && typeof u.toJSON == "function")
    try {
      const f = u.toJSON();
      return rs("", f, c - 1, i, r);
    } catch (f) {
    }
  const d = Array.isArray(t) ? [] : {};
  let l = 0;
  const g = Ul(t);
  for (const f in g) {
    if (!Object.prototype.hasOwnProperty.call(g, f))
      continue;
    if (l >= i) {
      d[f] = "[MaxProperties ~]";
      break;
    }
    const h = g[f];
    d[f] = rs(f, h, c - 1, i, r), l++;
  }
  return s(t), d;
}
function bM(e, t) {
  try {
    if (e === "domain" && t && typeof t == "object" && t._events)
      return "[Domain]";
    if (e === "domainEmitter")
      return "[DomainEmitter]";
    if (typeof global != "undefined" && t === global)
      return "[Global]";
    if (typeof window != "undefined" && t === window)
      return "[Window]";
    if (typeof document != "undefined" && t === document)
      return "[Document]";
    if (kl(t))
      return "[VueViewModel]";
    if ($I(t))
      return "[SyntheticEvent]";
    if (typeof t == "number" && t !== t)
      return "[NaN]";
    if (typeof t == "function")
      return `[Function: ${Pe(t)}]`;
    if (typeof t == "symbol")
      return `[${String(t)}]`;
    if (typeof t == "bigint")
      return `[BigInt: ${String(t)}]`;
    const n = SM(t);
    return /^HTML(\w*)Element$/.test(n) ? `[HTMLElement: ${n}]` : `[object ${n}]`;
  } catch (n) {
    return `**non-serializable** (${n})`;
  }
}
function SM(e) {
  const t = Object.getPrototypeOf(e);
  return t ? t.constructor.name : "null prototype";
}
function jM(e) {
  return ~-encodeURI(e).split(/%..|./).length;
}
function OM(e) {
  return jM(JSON.stringify(e));
}
var Te;
(function(e) {
  e[e.PENDING = 0] = "PENDING";
  const n = 1;
  e[e.RESOLVED = n] = "RESOLVED";
  const i = 2;
  e[e.REJECTED = i] = "REJECTED";
})(Te || (Te = {}));
function Hl(e) {
  return new he((t) => {
    t(e);
  });
}
function kM(e) {
  return new he((t, n) => {
    n(e);
  });
}
class he {
  constructor(t) {
    he.prototype.__init.call(this), he.prototype.__init2.call(this), he.prototype.__init3.call(this), he.prototype.__init4.call(this), this._state = Te.PENDING, this._handlers = [];
    try {
      t(this._resolve, this._reject);
    } catch (n) {
      this._reject(n);
    }
  }
  /** JSDoc */
  then(t, n) {
    return new he((i, r) => {
      this._handlers.push([
        !1,
        (o) => {
          if (!t)
            i(o);
          else
            try {
              i(t(o));
            } catch (s) {
              r(s);
            }
        },
        (o) => {
          if (!n)
            r(o);
          else
            try {
              i(n(o));
            } catch (s) {
              r(s);
            }
        }
      ]), this._executeHandlers();
    });
  }
  /** JSDoc */
  catch(t) {
    return this.then((n) => n, t);
  }
  /** JSDoc */
  finally(t) {
    return new he((n, i) => {
      let r, o;
      return this.then(
        (s) => {
          o = !1, r = s, t && t();
        },
        (s) => {
          o = !0, r = s, t && t();
        }
      ).then(() => {
        if (o) {
          i(r);
          return;
        }
        n(r);
      });
    });
  }
  /** JSDoc */
  __init() {
    this._resolve = (t) => {
      this._setResult(Te.RESOLVED, t);
    };
  }
  /** JSDoc */
  __init2() {
    this._reject = (t) => {
      this._setResult(Te.REJECTED, t);
    };
  }
  /** JSDoc */
  __init3() {
    this._setResult = (t, n) => {
      if (this._state === Te.PENDING) {
        if (QI(n)) {
          n.then(this._resolve, this._reject);
          return;
        }
        this._state = t, this._value = n, this._executeHandlers();
      }
    };
  }
  /** JSDoc */
  __init4() {
    this._executeHandlers = () => {
      if (this._state === Te.PENDING)
        return;
      const t = this._handlers.slice();
      this._handlers = [], t.forEach((n) => {
        n[0] || (this._state === Te.RESOLVED && n[1](this._value), this._state === Te.REJECTED && n[2](this._value), n[0] = !0);
      });
    };
  }
}
function ir(e) {
  if (!e)
    return {};
  const t = e.match(/^(([^:/?#]+):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/);
  if (!t)
    return {};
  const n = t[6] || "", i = t[8] || "";
  return {
    host: t[4],
    path: t[5],
    protocol: t[2],
    search: n,
    hash: i,
    relative: t[5] + n + i
    // everything minus origin
  };
}
const xM = ["fatal", "error", "warning", "log", "info", "debug"];
function zM(e) {
  return e === "warn" ? "warning" : xM.includes(e) ? e : "log";
}
const Wl = 1e3;
function Zl() {
  return Date.now() / Wl;
}
function RM() {
  const { performance: e } = P;
  if (!e || !e.now)
    return Zl;
  const t = Date.now() - e.now(), n = e.timeOrigin == null ? t : e.timeOrigin;
  return () => (n + e.now()) / Wl;
}
RM();
(() => {
  const { performance: e } = P;
  if (!e || !e.now)
    return;
  const t = 3600 * 1e3, n = e.now(), i = Date.now(), r = e.timeOrigin ? Math.abs(e.timeOrigin + n - i) : t, o = r < t, s = e.timing && e.timing.navigationStart, c = typeof s == "number" ? Math.abs(s + n - i) : t, u = c < t;
  return o || u ? r <= c ? e.timeOrigin : s : i;
})();
function ql(e, t = []) {
  return [e, t];
}
function PM(e, t, n) {
  const i = [
    { type: "client_report" },
    {
      timestamp: Zl(),
      discarded_events: e
    }
  ];
  return ql(t ? { dsn: t } : {}, [i]);
}
const S = P;
let os = 0;
function Xl() {
  return os > 0;
}
function UM() {
  os++, setTimeout(() => {
    os--;
  });
}
function Ct(e, t = {}, n) {
  if (typeof e != "function")
    return e;
  try {
    const r = e.__sentry_wrapped__;
    if (r)
      return typeof r == "function" ? r : e;
    if (Pl(e))
      return e;
  } catch (r) {
    return e;
  }
  const i = function() {
    const r = Array.prototype.slice.call(arguments);
    try {
      const o = r.map((s) => Ct(s, t));
      return e.apply(this, o);
    } catch (o) {
      throw UM(), Bp((s) => {
        s.addEventProcessor((a) => (t.mechanism && (Vo(a, void 0), hi(a, t.mechanism)), a.extra = D(p({}, a.extra), {
          arguments: r
        }), a)), Qd(o);
      }), o;
    }
  };
  try {
    for (const r in e)
      Object.prototype.hasOwnProperty.call(e, r) && (i[r] = e[r]);
  } catch (r) {
  }
  Rl(i, e), pi(e, "__sentry_wrapped__", i);
  try {
    Object.getOwnPropertyDescriptor(i, "name").configurable && Object.defineProperty(i, "name", {
      get() {
        return e.name;
      }
    });
  } catch (r) {
  }
  return i;
}
const ve = typeof __SENTRY_DEBUG__ == "undefined" || __SENTRY_DEBUG__;
function Jl(e, t) {
  const n = xs(e, t), i = {
    type: t && t.name,
    value: $M(t)
  };
  return n.length && (i.stacktrace = { frames: n }), i.type === void 0 && i.value === "" && (i.value = "Unrecoverable error caught"), i;
}
function YM(e, t, n, i) {
  const r = Z(), o = r && r.getOptions().normalizeDepth, s = {
    exception: {
      values: [
        {
          type: Ri(t) ? t.constructor.name : i ? "UnhandledRejection" : "Error",
          value: HM(t, { isUnhandledRejection: i })
        }
      ]
    },
    extra: {
      __serialized__: Gl(t, o)
    }
  };
  if (n) {
    const a = xs(e, n);
    a.length && (s.exception.values[0].stacktrace = { frames: a });
  }
  return s;
}
function rr(e, t) {
  return {
    exception: {
      values: [Jl(e, t)]
    }
  };
}
function xs(e, t) {
  const n = t.stacktrace || t.stack || "", i = QM(t);
  try {
    return e(n, i);
  } catch (r) {
  }
  return [];
}
const BM = /Minified React error #\d+;/i;
function QM(e) {
  if (e) {
    if (typeof e.framesToPop == "number")
      return e.framesToPop;
    if (BM.test(e.message))
      return 1;
  }
  return 0;
}
function $M(e) {
  const t = e && e.message;
  return t ? t.error && typeof t.error.message == "string" ? t.error.message : t : "No error message";
}
function FM(e, t, n, i) {
  const r = n && n.syntheticException || void 0, o = zs(e, t, r, i);
  return hi(o), o.level = "error", n && n.event_id && (o.event_id = n.event_id), Hl(o);
}
function GM(e, t, n = "info", i, r) {
  const o = i && i.syntheticException || void 0, s = ss(e, t, o, r);
  return s.level = n, i && i.event_id && (s.event_id = i.event_id), Hl(s);
}
function zs(e, t, n, i, r) {
  let o;
  if (js(t) && t.error)
    return rr(e, t.error);
  if (nc(t) || YI(t)) {
    const s = t;
    if ("stack" in t)
      o = rr(e, t);
    else {
      const a = s.name || (nc(s) ? "DOMError" : "DOMException"), c = s.message ? `${a}: ${s.message}` : a;
      o = ss(e, c, n, i), Vo(o, c);
    }
    return "code" in s && (o.tags = D(p({}, o.tags), { "DOMException.code": `${s.code}` })), o;
  }
  return bl(t) ? rr(e, t) : Ol(t) || Ri(t) ? (o = YM(e, t, n, r), hi(o, {
    synthetic: !0
  }), o) : (o = ss(e, t, n, i), Vo(o, `${t}`), hi(o, {
    synthetic: !0
  }), o);
}
function ss(e, t, n, i) {
  const r = {};
  if (i && n) {
    const o = xs(e, n);
    o.length && (r.exception = {
      values: [{ value: t, stacktrace: { frames: o } }]
    });
  }
  if (Sl(t)) {
    const { __sentry_template_string__: o, __sentry_template_values__: s } = t;
    return r.logentry = {
      message: o,
      params: s
    }, r;
  }
  return r.message = t, r;
}
function HM(e, { isUnhandledRejection: t }) {
  const n = eM(e), i = t ? "promise rejection" : "exception";
  return js(e) ? `Event \`ErrorEvent\` captured as ${i} with message \`${e.message}\`` : Ri(e) ? `Event \`${WM(e)}\` (type=${e.type}) captured as ${i}` : `Object captured as ${i} with keys: ${n}`;
}
function WM(e) {
  try {
    const t = Object.getPrototypeOf(e);
    return t ? t.constructor.name : void 0;
  } catch (t) {
  }
}
function ZM(e, {
  metadata: t,
  tunnel: n,
  dsn: i
}) {
  const r = p(p({
    event_id: e.event_id,
    sent_at: (/* @__PURE__ */ new Date()).toISOString()
  }, t && t.sdk && {
    sdk: {
      name: t.sdk.name,
      version: t.sdk.version
    }
  }), !!n && !!i && { dsn: zl(i) }), o = qM(e);
  return ql(r, [o]);
}
function qM(e) {
  return [{
    type: "user_report"
  }, e];
}
class XM extends Nh {
  /**
   * Creates a new Browser SDK instance.
   *
   * @param options Configuration options for this SDK.
   */
  constructor(t) {
    const n = S.SENTRY_SDK_SOURCE || NM();
    zh(t, "browser", ["browser"], n), super(t), t.sendClientReports && S.document && S.document.addEventListener("visibilitychange", () => {
      S.document.visibilityState === "hidden" && this._flushOutcomes();
    });
  }
  /**
   * @inheritDoc
   */
  eventFromException(t, n) {
    return FM(this._options.stackParser, t, n, this._options.attachStacktrace);
  }
  /**
   * @inheritDoc
   */
  eventFromMessage(t, n = "info", i) {
    return GM(this._options.stackParser, t, n, i, this._options.attachStacktrace);
  }
  /**
   * Sends user feedback to Sentry.
   */
  captureUserFeedback(t) {
    if (!this._isEnabled()) {
      ve && oe.warn("SDK not enabled, will not capture user feedback.");
      return;
    }
    const n = ZM(t, {
      metadata: this.getSdkMetadata(),
      dsn: this.getDsn(),
      tunnel: this.getOptions().tunnel
    });
    this._sendEnvelope(n);
  }
  /**
   * @inheritDoc
   */
  _prepareEvent(t, n, i) {
    return t.platform = t.platform || "javascript", super._prepareEvent(t, n, i);
  }
  /**
   * Sends client reports as an envelope.
   */
  _flushOutcomes() {
    const t = this._clearOutcomes();
    if (t.length === 0) {
      ve && oe.log("No outcomes to send");
      return;
    }
    if (!this._dsn) {
      ve && oe.log("No dsn provided, will not send outcomes");
      return;
    }
    ve && oe.log("Sending outcomes:", t);
    const n = PM(t, this._options.tunnel && zl(this._dsn));
    this._sendEnvelope(n);
  }
}
let Qt;
function JM() {
  if (Qt)
    return Qt;
  if (ns(S.fetch))
    return Qt = S.fetch.bind(S);
  const e = S.document;
  let t = S.fetch;
  if (e && typeof e.createElement == "function")
    try {
      const n = e.createElement("iframe");
      n.hidden = !0, e.head.appendChild(n);
      const i = n.contentWindow;
      i && i.fetch && (t = i.fetch), e.head.removeChild(n);
    } catch (n) {
      ve && oe.warn("Could not create sandbox iframe for pure fetch check, bailing to window.fetch: ", n);
    }
  return Qt = t.bind(S);
}
function VM() {
  Qt = void 0;
}
function KM(e, t = JM()) {
  let n = 0, i = 0;
  function r(o) {
    const s = o.body.length;
    n += s, i++;
    const a = p({
      body: o.body,
      method: "POST",
      referrerPolicy: "origin",
      headers: e.headers,
      // Outgoing requests are usually cancelled when navigating to a different page, causing a "TypeError: Failed to
      // fetch" error and sending a "network_error" client-outcome - in Chrome, the request status shows "(cancelled)".
      // The `keepalive` flag keeps outgoing requests alive, even when switching pages. We want this since we're
      // frequently sending events right before the user is switching pages (eg. whenfinishing navigation transactions).
      // Gotchas:
      // - `keepalive` isn't supported by Firefox
      // - As per spec (https://fetch.spec.whatwg.org/#http-network-or-cache-fetch):
      //   If the sum of contentLength and inflightKeepaliveBytes is greater than 64 kibibytes, then return a network error.
      //   We will therefore only activate the flag when we're below that limit.
      // There is also a limit of requests that can be open at the same time, so we also limit this to 15
      // See https://github.com/getsentry/sentry-javascript/pull/7553 for details
      keepalive: n <= 6e4 && i < 15
    }, e.fetchOptions);
    try {
      return t(e.url, a).then((c) => (n -= s, i--, {
        statusCode: c.status,
        headers: {
          "x-sentry-rate-limits": c.headers.get("X-Sentry-Rate-Limits"),
          "retry-after": c.headers.get("Retry-After")
        }
      }));
    } catch (c) {
      return VM(), n -= s, i--, kM(c);
    }
  }
  return cl(e, r);
}
const ey = 4;
function ty(e) {
  function t(n) {
    return new he((i, r) => {
      const o = new XMLHttpRequest();
      o.onerror = r, o.onreadystatechange = () => {
        o.readyState === ey && i({
          statusCode: o.status,
          headers: {
            "x-sentry-rate-limits": o.getResponseHeader("X-Sentry-Rate-Limits"),
            "retry-after": o.getResponseHeader("Retry-After")
          }
        });
      }, o.open("POST", e.url);
      for (const s in e.headers)
        Object.prototype.hasOwnProperty.call(e.headers, s) && o.setRequestHeader(s, e.headers[s]);
      o.send(n.body);
    });
  }
  return cl(e, t);
}
const Ui = "?", ny = 30, iy = 40, ry = 50;
function Rs(e, t, n, i) {
  const r = {
    filename: e,
    function: t,
    in_app: !0
    // All browser frames are considered in_app
  };
  return n !== void 0 && (r.lineno = n), i !== void 0 && (r.colno = i), r;
}
const oy = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i, sy = /\((\S*)(?::(\d+))(?::(\d+))\)/, ay = (e) => {
  const t = oy.exec(e);
  if (t) {
    if (t[2] && t[2].indexOf("eval") === 0) {
      const o = sy.exec(t[2]);
      o && (t[2] = o[1], t[3] = o[2], t[4] = o[3]);
    }
    const [i, r] = Vl(t[1] || Ui, t[2]);
    return Rs(r, i, t[3] ? +t[3] : void 0, t[4] ? +t[4] : void 0);
  }
}, cy = [ny, ay], uy = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i, dy = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i, ly = (e) => {
  const t = uy.exec(e);
  if (t) {
    if (t[3] && t[3].indexOf(" > eval") > -1) {
      const o = dy.exec(t[3]);
      o && (t[1] = t[1] || "eval", t[3] = o[1], t[4] = o[2], t[5] = "");
    }
    let i = t[3], r = t[1] || Ui;
    return [r, i] = Vl(r, i), Rs(i, r, t[4] ? +t[4] : void 0, t[5] ? +t[5] : void 0);
  }
}, fy = [ry, ly], gy = /^\s*at (?:((?:\[object object\])?.+) )?\(?((?:[-a-z]+):.*?):(\d+)(?::(\d+))?\)?\s*$/i, py = (e) => {
  const t = gy.exec(e);
  return t ? Rs(t[2], t[1] || Ui, +t[3], t[4] ? +t[4] : void 0) : void 0;
}, hy = [iy, py], my = [cy, fy, hy], Iy = Bl(...my), Vl = (e, t) => {
  const n = e.indexOf("safari-extension") !== -1, i = e.indexOf("safari-web-extension") !== -1;
  return n || i ? [
    e.indexOf("@") !== -1 ? e.split("@")[0] : Ui,
    n ? `safari-extension:${t}` : `safari-web-extension:${t}`
  ] : [e, t];
}, Pn = 1024, Kl = "Breadcrumbs", My = (e = {}) => {
  const t = p({
    console: !0,
    dom: !0,
    fetch: !0,
    history: !0,
    sentry: !0,
    xhr: !0
  }, e);
  return {
    name: Kl,
    // TODO v8: Remove this
    setupOnce() {
    },
    // eslint-disable-line @typescript-eslint/no-empty-function
    setup(n) {
      t.console && iM(wy(n)), t.dom && cM(Ay(n, t.dom)), t.xhr && TM(Ey(n)), t.fetch && pM(Cy(n)), t.history && Fl(Ty(n)), t.sentry && n.on && n.on("beforeSendEvent", yy(n));
    }
  };
}, ef = My;
Ue(Kl, ef);
function yy(e) {
  return function(n) {
    Z() === e && Ve(
      {
        category: `sentry.${n.type === "transaction" ? "transaction" : "event"}`,
        event_id: n.event_id,
        level: n.level,
        message: sM(n)
      },
      {
        event: n
      }
    );
  };
}
function Ay(e, t) {
  return function(i) {
    if (Z() !== e)
      return;
    let r, o, s = typeof t == "object" ? t.serializeAttribute : void 0, a = typeof t == "object" && typeof t.maxStringLength == "number" ? t.maxStringLength : void 0;
    a && a > Pn && (ve && oe.warn(
      `\`dom.maxStringLength\` cannot exceed ${Pn}, but a value of ${a} was configured. Sentry will use ${Pn} instead.`
    ), a = Pn), typeof s == "string" && (s = [s]);
    try {
      const u = i.event, d = _y(u) ? u.target : u;
      r = xl(d, { keyAttrs: s, maxStringLength: a }), o = XI(d);
    } catch (u) {
      r = "<unknown>";
    }
    if (r.length === 0)
      return;
    const c = {
      category: `ui.${i.name}`,
      message: r
    };
    o && (c.data = { "ui.component_name": o }), Ve(c, {
      event: i.event,
      name: i.name,
      global: i.global
    });
  };
}
function wy(e) {
  return function(n) {
    if (Z() !== e)
      return;
    const i = {
      category: "console",
      data: {
        arguments: n.args,
        logger: "console"
      },
      level: zM(n.level),
      message: ic(n.args, " ")
    };
    if (n.level === "assert")
      if (n.args[0] === !1)
        i.message = `Assertion failed: ${ic(n.args.slice(1), " ") || "console.assert"}`, i.data.arguments = n.args.slice(1);
      else
        return;
    Ve(i, {
      input: n.args,
      level: n.level
    });
  };
}
function Ey(e) {
  return function(n) {
    if (Z() !== e)
      return;
    const { startTimestamp: i, endTimestamp: r } = n, o = n.xhr[Bt];
    if (!i || !r || !o)
      return;
    const { method: s, url: a, status_code: c, body: u } = o, d = {
      method: s,
      url: a,
      status_code: c
    }, l = {
      xhr: n.xhr,
      input: u,
      startTimestamp: i,
      endTimestamp: r
    };
    Ve(
      {
        category: "xhr",
        data: d,
        type: "http"
      },
      l
    );
  };
}
function Cy(e) {
  return function(n) {
    if (Z() !== e)
      return;
    const { startTimestamp: i, endTimestamp: r } = n;
    if (r && !(n.fetchData.url.match(/sentry_key/) && n.fetchData.method === "POST"))
      if (n.error) {
        const o = n.fetchData, s = {
          data: n.error,
          input: n.args,
          startTimestamp: i,
          endTimestamp: r
        };
        Ve(
          {
            category: "fetch",
            data: o,
            level: "error",
            type: "http"
          },
          s
        );
      } else {
        const o = n.response, s = D(p({}, n.fetchData), {
          status_code: o && o.status
        }), a = {
          input: n.args,
          response: o,
          startTimestamp: i,
          endTimestamp: r
        };
        Ve(
          {
            category: "fetch",
            data: s,
            type: "http"
          },
          a
        );
      }
  };
}
function Ty(e) {
  return function(n) {
    if (Z() !== e)
      return;
    let i = n.from, r = n.to;
    const o = ir(S.location.href);
    let s = i ? ir(i) : void 0;
    const a = ir(r);
    (!s || !s.path) && (s = o), o.protocol === a.protocol && o.host === a.host && (r = a.relative), o.protocol === s.protocol && o.host === s.host && (i = s.relative), Ve({
      category: "navigation",
      data: {
        from: i,
        to: r
      }
    });
  };
}
function _y(e) {
  return !!e && !!e.target;
}
const tf = "Dedupe", vy = () => {
  let e;
  return {
    name: tf,
    // TODO v8: Remove this
    setupOnce() {
    },
    // eslint-disable-line @typescript-eslint/no-empty-function
    processEvent(t) {
      if (t.type)
        return t;
      try {
        if (Ny(t, e))
          return ve && oe.warn("Event dropped due to being a duplicate of previously captured event."), null;
      } catch (n) {
      }
      return e = t;
    }
  };
}, nf = vy;
Ue(tf, nf);
function Ny(e, t) {
  return t ? !!(Ly(e, t) || Dy(e, t)) : !1;
}
function Ly(e, t) {
  const n = e.message, i = t.message;
  return !(!n && !i || n && !i || !n && i || n !== i || !of(e, t) || !rf(e, t));
}
function Dy(e, t) {
  const n = pc(t), i = pc(e);
  return !(!n || !i || n.type !== i.type || n.value !== i.value || !of(e, t) || !rf(e, t));
}
function rf(e, t) {
  let n = hc(e), i = hc(t);
  if (!n && !i)
    return !0;
  if (n && !i || !n && i || (n = n, i = i, i.length !== n.length))
    return !1;
  for (let r = 0; r < i.length; r++) {
    const o = i[r], s = n[r];
    if (o.filename !== s.filename || o.lineno !== s.lineno || o.colno !== s.colno || o.function !== s.function)
      return !1;
  }
  return !0;
}
function of(e, t) {
  let n = e.fingerprint, i = t.fingerprint;
  if (!n && !i)
    return !0;
  if (n && !i || !n && i)
    return !1;
  n = n, i = i;
  try {
    return n.join("") === i.join("");
  } catch (r) {
    return !1;
  }
}
function pc(e) {
  return e.exception && e.exception.values && e.exception.values[0];
}
function hc(e) {
  const t = e.exception;
  if (t)
    try {
      return t.values[0].stacktrace.frames;
    } catch (n) {
      return;
    }
}
const sf = "GlobalHandlers", by = (e = {}) => {
  const t = p({
    onerror: !0,
    onunhandledrejection: !0
  }, e);
  return {
    name: sf,
    setupOnce() {
      Error.stackTraceLimit = 50;
    },
    setup(n) {
      t.onerror && (Sy(n), mc("onerror")), t.onunhandledrejection && (jy(n), mc("onunhandledrejection"));
    }
  };
}, Ps = by;
Ue(
  sf,
  Ps
);
function Sy(e) {
  IM((t) => {
    const { stackParser: n, attachStacktrace: i } = cf();
    if (Z() !== e || Xl())
      return;
    const { msg: r, url: o, line: s, column: a, error: c } = t, u = c === void 0 && Xe(r) ? xy(r, o, s, a) : af(
      zs(n, c || r, void 0, i, !1),
      o,
      s,
      a
    );
    u.level = "error", $d(u, {
      originalException: c,
      mechanism: {
        handled: !1,
        type: "onerror"
      }
    });
  });
}
function jy(e) {
  yM((t) => {
    const { stackParser: n, attachStacktrace: i } = cf();
    if (Z() !== e || Xl())
      return;
    const r = Oy(t), o = jl(r) ? ky(r) : zs(n, r, void 0, i, !0);
    o.level = "error", $d(o, {
      originalException: r,
      mechanism: {
        handled: !1,
        type: "onunhandledrejection"
      }
    });
  });
}
function Oy(e) {
  if (jl(e))
    return e;
  const t = e;
  try {
    if ("reason" in t)
      return t.reason;
    if ("detail" in t && "reason" in t.detail)
      return t.detail.reason;
  } catch (n) {
  }
  return e;
}
function ky(e) {
  return {
    exception: {
      values: [
        {
          type: "UnhandledRejection",
          // String() is needed because the Primitive type includes symbols (which can't be automatically stringified)
          value: `Non-Error promise rejection captured with value: ${String(e)}`
        }
      ]
    }
  };
}
function xy(e, t, n, i) {
  const r = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
  let o = js(e) ? e.message : e, s = "Error";
  const a = o.match(r);
  return a && (s = a[1], o = a[2]), af({
    exception: {
      values: [
        {
          type: s,
          value: o
        }
      ]
    }
  }, t, n, i);
}
function af(e, t, n, i) {
  const r = e.exception = e.exception || {}, o = r.values = r.values || [], s = o[0] = o[0] || {}, a = s.stacktrace = s.stacktrace || {}, c = a.frames = a.frames || [], u = isNaN(parseInt(i, 10)) ? void 0 : i, d = isNaN(parseInt(n, 10)) ? void 0 : n, l = Xe(t) && t.length > 0 ? t : qI();
  return c.length === 0 && c.push({
    colno: u,
    filename: l,
    function: "?",
    in_app: !0,
    lineno: d
  }), e;
}
function mc(e) {
  ve && oe.log(`Global Handler attached: ${e}`);
}
function cf() {
  const e = Z();
  return e && e.getOptions() || {
    stackParser: () => [],
    attachStacktrace: !1
  };
}
const uf = "HttpContext", zy = () => ({
  name: uf,
  // TODO v8: Remove this
  setupOnce() {
  },
  // eslint-disable-line @typescript-eslint/no-empty-function
  preprocessEvent(e) {
    if (!S.navigator && !S.location && !S.document)
      return;
    const t = e.request && e.request.url || S.location && S.location.href, { referrer: n } = S.document || {}, { userAgent: i } = S.navigator || {}, r = p(p(p({}, e.request && e.request.headers), n && { Referer: n }), i && { "User-Agent": i }), o = D(p(p({}, e.request), t && { url: t }), { headers: r });
    e.request = o;
  }
}), df = zy;
Ue(uf, df);
const Ry = "cause", Py = 5, lf = "LinkedErrors", Uy = (e = {}) => {
  const t = e.limit || Py, n = e.key || Ry;
  return {
    name: lf,
    // TODO v8: Remove this
    setupOnce() {
    },
    // eslint-disable-line @typescript-eslint/no-empty-function
    preprocessEvent(i, r, o) {
      const s = o.getOptions();
      GI(
        // This differs from the LinkedErrors integration in core by using a different exceptionFromError function
        Jl,
        s.stackParser,
        s.maxValueLength,
        n,
        t,
        i,
        r
      );
    }
  };
}, ff = Uy;
Ue(lf, ff);
const Yy = [
  "EventTarget",
  "Window",
  "Node",
  "ApplicationCache",
  "AudioTrackList",
  "BroadcastChannel",
  "ChannelMergerNode",
  "CryptoOperation",
  "EventSource",
  "FileReader",
  "HTMLUnknownElement",
  "IDBDatabase",
  "IDBRequest",
  "IDBTransaction",
  "KeyOperation",
  "MediaController",
  "MessagePort",
  "ModalWindow",
  "Notification",
  "SVGElementInstance",
  "Screen",
  "SharedWorker",
  "TextTrack",
  "TextTrackCue",
  "TextTrackList",
  "WebSocket",
  "WebSocketWorker",
  "Worker",
  "XMLHttpRequest",
  "XMLHttpRequestEventTarget",
  "XMLHttpRequestUpload"
], gf = "TryCatch", By = (e = {}) => {
  const t = p({
    XMLHttpRequest: !0,
    eventTarget: !0,
    requestAnimationFrame: !0,
    setInterval: !0,
    setTimeout: !0
  }, e);
  return {
    name: gf,
    // TODO: This currently only works for the first client this is setup
    // We may want to adjust this to check for client etc.
    setupOnce() {
      t.setTimeout && J(S, "setTimeout", Ic), t.setInterval && J(S, "setInterval", Ic), t.requestAnimationFrame && J(S, "requestAnimationFrame", Qy), t.XMLHttpRequest && "XMLHttpRequest" in S && J(XMLHttpRequest.prototype, "send", $y);
      const n = t.eventTarget;
      n && (Array.isArray(n) ? n : Yy).forEach(Fy);
    }
  };
}, pf = By;
Ue(
  gf,
  pf
);
function Ic(e) {
  return function(...t) {
    const n = t[0];
    return t[0] = Ct(n, {
      mechanism: {
        data: { function: Pe(e) },
        handled: !1,
        type: "instrument"
      }
    }), e.apply(this, t);
  };
}
function Qy(e) {
  return function(t) {
    return e.apply(this, [
      Ct(t, {
        mechanism: {
          data: {
            function: "requestAnimationFrame",
            handler: Pe(e)
          },
          handled: !1,
          type: "instrument"
        }
      })
    ]);
  };
}
function $y(e) {
  return function(...t) {
    const n = this;
    return ["onload", "onerror", "onprogress", "onreadystatechange"].forEach((r) => {
      r in n && typeof n[r] == "function" && J(n, r, function(o) {
        const s = {
          mechanism: {
            data: {
              function: r,
              handler: Pe(o)
            },
            handled: !1,
            type: "instrument"
          }
        }, a = Pl(o);
        return a && (s.mechanism.data.handler = Pe(a)), Ct(o, s);
      });
    }), e.apply(this, t);
  };
}
function Fy(e) {
  const t = S, n = t[e] && t[e].prototype;
  !n || !n.hasOwnProperty || !n.hasOwnProperty("addEventListener") || (J(n, "addEventListener", function(i) {
    return function(r, o, s) {
      try {
        typeof o.handleEvent == "function" && (o.handleEvent = Ct(o.handleEvent, {
          mechanism: {
            data: {
              function: "handleEvent",
              handler: Pe(o),
              target: e
            },
            handled: !1,
            type: "instrument"
          }
        }));
      } catch (a) {
      }
      return i.apply(this, [
        r,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        Ct(o, {
          mechanism: {
            data: {
              function: "addEventListener",
              handler: Pe(o),
              target: e
            },
            handled: !1,
            type: "instrument"
          }
        }),
        s
      ]);
    };
  }), J(
    n,
    "removeEventListener",
    function(i) {
      return function(r, o, s) {
        const a = o;
        try {
          const c = a && a.__sentry_wrapped__;
          c && i.call(this, r, c, s);
        } catch (c) {
        }
        return i.call(this, r, a, s);
      };
    }
  ));
}
const Gy = [
  dl(),
  fl(),
  pf(),
  ef(),
  Ps(),
  ff(),
  nf(),
  df()
];
function Hy(e) {
  return [
    // eslint-disable-next-line deprecation/deprecation
    ...Gy
  ];
}
function Wy(e = {}) {
  e.defaultIntegrations === void 0 && (e.defaultIntegrations = Hy()), e.release === void 0 && (typeof __SENTRY_RELEASE__ == "string" && (e.release = __SENTRY_RELEASE__), S.SENTRY_RELEASE && S.SENTRY_RELEASE.id && (e.release = S.SENTRY_RELEASE.id)), e.autoSessionTracking === void 0 && (e.autoSessionTracking = !0), e.sendClientReports === void 0 && (e.sendClientReports = !0);
  const t = D(p({}, e), {
    stackParser: tM(e.stackParser || Iy),
    integrations: wh(e),
    transport: e.transport || ($l() ? KM : ty)
  });
  bh(XM, t), e.autoSessionTracking && Zy();
}
function Zy() {
  if (typeof S.document == "undefined") {
    ve && oe.warn("Session tracking in non-browser environment with @sentry/browser is not supported.");
    return;
  }
  La({ ignoreDuration: !0 }), Da(), Fl(({ from: e, to: t }) => {
    e !== void 0 && e !== t && (La({ ignoreDuration: !0 }), Da());
  });
}
function qy() {
  if (config.sentryDsn && (config.sentry.enabled = !0), !config.sentry.enabled) return;
  const e = D(p({
    dsn: config.sentry.dsn,
    release: pip3dFrontendVersion
  }, config.sentry.env && { environment: config.sentry.env }), {
    integrations: [
      OI(),
      Ps({
        onerror: !0,
        // disable unhandled promise reject as we always handle important promise rejection
        onunhandledrejection: !1
      })
    ],
    tracesSampleRate: config.sentry.tracesSampleRate,
    sendDefaultPii: !0
  });
  info("initialize sentry with config", e), Wy(e), Fd("frontend.version", pip3dFrontendVersion), window.sentryCaptureException = Qd;
}
function Mc(e, t) {
  try {
    Fd(e, t);
  } catch (n) {
    err(`failed to set sentry tag ${e}=${t} with error`, n);
  }
}
function Xy() {
  return kt(this, null, function* () {
    if (config.OneSignal.enabled)
      try {
        yield importScript("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js"), window.OneSignalDeferred = window.OneSignalDeferred || [], OneSignalDeferred.push(Jy);
      } catch (e) {
        if (err("failed to initialize OneSignal:", e), config.OneSignal.loadErrorFatal)
          throw e;
      }
  });
}
let We;
function Jy(e) {
  return kt(this, null, function* () {
    We = e;
    function t(n) {
      info("OneSignal externalId", n.externalId, "onesignalId", n.onesignalId);
    }
    We.User.addEventListener("change", (n) => t(n.current)), dbg("OneSignal configuration", config.OneSignal.initConfig), yield We.init(config.OneSignal.initConfig), We.User.externalId && t(We.User), dbg("OneSignal initialized");
  });
}
function Vy(e) {
  config.OneSignal.enabled && e.forEach((t, n) => {
    switch (n) {
      case "login":
        We.login(t);
        break;
      case "logout":
        We.logout();
        break;
    }
  });
}
function Ky() {
  if (config.menu)
    return new Promise(function(e, t) {
      const n = document.getElementById("n2i-menu"), i = document.getElementById("audio"), r = p(p({
        toggle: {
          handler: (o, s) => {
            o.classList.toggle("alt"), n.style.maxHeight.length ? n.style.maxHeight = "" : n.style.maxHeight = `${Object.keys(r).length * 2.5 + 0.5}em`;
          }
        },
        audio: {
          handler: () => {
            i.muted = !i.muted, i.play();
          },
          iconEvents: [
            {
              obj: i,
              name: "volumechange",
              value: () => i.muted
            },
            {
              obj: i,
              name: "play",
              value: () => i.muted
            }
          ]
        }
      }, config.menuFullscreenButton && A.os != "ios" && {
        fullscreen: {
          handler: () => {
            document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
          },
          iconEvents: [
            {
              obj: document,
              name: "fullscreenchange",
              value: () => !document.fullscreenElement
            }
          ]
        }
      }), config.menuBackButton && {
        back: {
          handler: () => {
            n2i.back();
          }
        }
      });
      Object.assign(r, config.menuButtons);
      for (const o in r) {
        const s = r[o], a = ue(n, "div", `n2i-menu-button-${o}`, ["n2i-menu-button"]);
        if (s.image && (a.style["background-image"] = `url(${s.image})`), s.iconEvents)
          for (const c of s.iconEvents)
            c.obj.addEventListener(c.name, function(u) {
              c.value(u) ? a.classList.remove("alt") : a.classList.add("alt");
            });
        a.addEventListener("click", function(c) {
          if (n.moved) return;
          const u = s.handler;
          u && u(a, c);
          const d = s.message;
          d && mt(d), dispatchCustomEvent(`n2i_menu_button_${o}_click`);
        });
      }
      n.classList.remove("n2i-hidden"), e();
    });
}
let Un;
function as(e) {
  const t = document.getElementById("n2i-pointer-hole"), { minX: n, minY: i, maxX: r, maxY: o, style: s, name: a } = e;
  if (t.removeAttribute("style"), t.style.width = `${(r - n) * 100}%`, t.style.height = `${(o - i) * 100}%`, t.style.left = `${n * 100}%`, t.style.top = `${i * 100}%`, s)
    for (const [c, u] of Object.entries(s))
      t.style[c] = u;
  t.classList.remove("n2i-hidden"), Un && (t.classList.remove(Un), Un = void 0), a && (t.classList.add(a), Un = a);
}
function mi() {
  const e = document.getElementById("n2i-pointer-hole");
  e && e.classList.add("n2i-hidden");
}
function eA(e) {
  if (!config.offlineStream.seekOnClick) return;
  const t = [...config.offlineStream.seekOnClick];
  addEventListener("n2i_pip3d_frame", function() {
    let n = !1, i, r = 0;
    const o = Date.now(), s = document.getElementById("n2i-canvas");
    function a() {
      const l = Date.now() - o + r, g = t.find((h) => h.time * 1e3 >= l), f = !!config.offlineStream.seekOnClick.find((h) => h.time * 1e3 <= l && l < (h.time + h.restrict) * 1e3);
      g != null && g.pointer && !f ? (as(g.pointer), g.pointer.noInputRestriction || (i = g.pointer)) : (mi(), i = void 0);
    }
    const c = setInterval(a, 100);
    addEventListener("n2i_offline_stream_playing_end", () => clearInterval(c));
    function u(d) {
      if (i && Is(d, i)) return;
      const l = Date.now();
      if (!(n && l < n))
        for (dispatchCustomEvent("n2i_offline_stream_input", d), n = !1; t.length > 0; ) {
          const g = t.shift(), f = g.restrict ? g.restrict * 1e3 : 0, h = l - o + r - g.time * 1e3;
          if (h < 0) {
            g.audio !== !1 && PIP3D_AUDIO.seek(g.time), e.seek(g.time * 1e3, !0), f && (n = l + f), r += -h, a();
            break;
          } else if (f > h) {
            n = l + f - h;
            return;
          }
        }
    }
    s.addEventListener(device.type == "desktop" ? "mousedown" : "touchstart", u);
  }, { once: !0 });
}
function tA() {
  config.offlineStream.enabled && addEventListener("n2i_init_end", function() {
    if (!config.pip3dLibsVersion)
      throw new Error("pip3dLibsVersion must be set");
    if (!config.imagesCommonBaseUrl)
      throw new Error("imagesCommonBaseUrl must be set");
    let e = config.offlineStream.url;
    !e.startsWith("http") && !e.startsWith("file") && (e = `${config.imagesCommonBaseUrl}/dumps/${e}`);
    let t = config.offlineStream.audioUrl;
    t && !t.startsWith("http") && !t.startsWith("file") && (t = `${config.imagesCommonBaseUrl}/dumps/${t}`);
    let n = !1;
    Md(p({
      STATIC_BASE_URL: `${config.imagesCommonBaseUrl}/scripts/by-version/${config.pip3dLibsVersion}`,
      IMAGES_COMMON_BASE_URL: config.imagesCommonBaseUrl,
      URL: e,
      URL_TYPE: "file",
      WEBGL_VERSION: config.offlineStream.webglVersion,
      LOOP: config.offlineStream.loop,
      MAX_FPS: config.offlineStream.maxFps,
      SEEK_ON_CLICK: config.offlineStream.seekOnClick
    }, t && {
      audioURL: t,
      staticAudio: !0
    }), {
      onInitializing: null,
      onDisconnected: function() {
        dispatchCustomEventEnd("n2i_offline_stream_playing"), n || dispatchCustomEvent("n2i_pip3d_disconnected");
      }
    }).then(function(i) {
      dispatchCustomEventStart("n2i_offline_stream_playing", i), eA(i);
      function r() {
        removeEventListener("n2i_pip3d_initializing", r), info("live stream initializing, disconnect offline stream"), n = !0, le(i);
      }
      addEventListener("n2i_pip3d_initializing", r), addEventListener("n2i_inactivity_timeout", function() {
        le(i);
      });
    }).catch(function(i) {
      err("failed to load offline stream", e, i), ne(i);
    });
  });
}
const Yn = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjxzdmcKICAgdmlld0JveD0iMCAwIDU3NiA1MTIiCiAgIHZlcnNpb249IjEuMSIKICAgaWQ9InN2ZzQiCiAgIHNvZGlwb2RpOmRvY25hbWU9InN0YXItc29saWQuc3ZnIgogICBpbmtzY2FwZTp2ZXJzaW9uPSIxLjIuMiAoYjBhODQ4NjU0MSwgMjAyMi0xMi0wMSkiCiAgIHhtbG5zOmlua3NjYXBlPSJodHRwOi8vd3d3Lmlua3NjYXBlLm9yZy9uYW1lc3BhY2VzL2lua3NjYXBlIgogICB4bWxuczpzb2RpcG9kaT0iaHR0cDovL3NvZGlwb2RpLnNvdXJjZWZvcmdlLm5ldC9EVEQvc29kaXBvZGktMC5kdGQiCiAgIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICAgeG1sbnM6c3ZnPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPGRlZnMKICAgICBpZD0iZGVmczgiIC8+CiAgPHNvZGlwb2RpOm5hbWVkdmlldwogICAgIGlkPSJuYW1lZHZpZXc2IgogICAgIHBhZ2Vjb2xvcj0iI2ZmZmZmZiIKICAgICBib3JkZXJjb2xvcj0iIzAwMDAwMCIKICAgICBib3JkZXJvcGFjaXR5PSIwLjI1IgogICAgIGlua3NjYXBlOnNob3dwYWdlc2hhZG93PSIyIgogICAgIGlua3NjYXBlOnBhZ2VvcGFjaXR5PSIwLjAiCiAgICAgaW5rc2NhcGU6cGFnZWNoZWNrZXJib2FyZD0iMCIKICAgICBpbmtzY2FwZTpkZXNrY29sb3I9IiNkMWQxZDEiCiAgICAgc2hvd2dyaWQ9ImZhbHNlIgogICAgIGlua3NjYXBlOnpvb209IjEuNDUxMTcxOSIKICAgICBpbmtzY2FwZTpjeD0iMjg4LjA0MzA3IgogICAgIGlua3NjYXBlOmN5PSIyNTYiCiAgICAgaW5rc2NhcGU6d2luZG93LXdpZHRoPSIxNTY1IgogICAgIGlua3NjYXBlOndpbmRvdy1oZWlnaHQ9IjkzMCIKICAgICBpbmtzY2FwZTp3aW5kb3cteD0iMjI2IgogICAgIGlua3NjYXBlOndpbmRvdy15PSIxMjUiCiAgICAgaW5rc2NhcGU6d2luZG93LW1heGltaXplZD0iMCIKICAgICBpbmtzY2FwZTpjdXJyZW50LWxheWVyPSJzdmc0IiAvPgogIDwhLS0hIEZvbnQgQXdlc29tZSBQcm8gNi4zLjAgYnkgQGZvbnRhd2Vzb21lIC0gaHR0cHM6Ly9mb250YXdlc29tZS5jb20gTGljZW5zZSAtIGh0dHBzOi8vZm9udGF3ZXNvbWUuY29tL2xpY2Vuc2UgKENvbW1lcmNpYWwgTGljZW5zZSkgQ29weXJpZ2h0IDIwMjMgRm9udGljb25zLCBJbmMuIC0tPgogIDxwYXRoCiAgICAgZD0iTTMxNi45IDE4QzMxMS42IDcgMzAwLjQgMCAyODguMSAwcy0yMy40IDctMjguOCAxOEwxOTUgMTUwLjMgNTEuNCAxNzEuNWMtMTIgMS44LTIyIDEwLjItMjUuNyAyMS43cy0uNyAyNC4yIDcuOSAzMi43TDEzNy44IDMyOSAxMTMuMiA0NzQuN2MtMiAxMiAzIDI0LjIgMTIuOSAzMS4zczIzIDggMzMuOCAyLjNsMTI4LjMtNjguNSAxMjguMyA2OC41YzEwLjggNS43IDIzLjkgNC45IDMzLjgtMi4zczE0LjktMTkuMyAxMi45LTMxLjNMNDM4LjUgMzI5IDU0Mi43IDIyNS45YzguNi04LjUgMTEuNy0yMS4yIDcuOS0zMi43cy0xMy43LTE5LjktMjUuNy0yMS43TDM4MS4yIDE1MC4zIDMxNi45IDE4eiIKICAgICBpZD0icGF0aDIiCiAgICAgc3R5bGU9ImZpbGw6I2ZmZmZmZiIgLz4KPC9zdmc+Cg==", nA = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjxzdmcKICAgdmlld0JveD0iMCAwIDU3NiA1MTIiCiAgIHZlcnNpb249IjEuMSIKICAgaWQ9InN2ZzQiCiAgIHNvZGlwb2RpOmRvY25hbWU9InN0YXItaGFsZi1zdHJva2Utc29saWQuc3ZnIgogICBpbmtzY2FwZTp2ZXJzaW9uPSIxLjIuMiAoYjBhODQ4NjU0MSwgMjAyMi0xMi0wMSkiCiAgIHhtbG5zOmlua3NjYXBlPSJodHRwOi8vd3d3Lmlua3NjYXBlLm9yZy9uYW1lc3BhY2VzL2lua3NjYXBlIgogICB4bWxuczpzb2RpcG9kaT0iaHR0cDovL3NvZGlwb2RpLnNvdXJjZWZvcmdlLm5ldC9EVEQvc29kaXBvZGktMC5kdGQiCiAgIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICAgeG1sbnM6c3ZnPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPGRlZnMKICAgICBpZD0iZGVmczgiIC8+CiAgPHNvZGlwb2RpOm5hbWVkdmlldwogICAgIGlkPSJuYW1lZHZpZXc2IgogICAgIHBhZ2Vjb2xvcj0iI2ZmZmZmZiIKICAgICBib3JkZXJjb2xvcj0iIzAwMDAwMCIKICAgICBib3JkZXJvcGFjaXR5PSIwLjI1IgogICAgIGlua3NjYXBlOnNob3dwYWdlc2hhZG93PSIyIgogICAgIGlua3NjYXBlOnBhZ2VvcGFjaXR5PSIwLjAiCiAgICAgaW5rc2NhcGU6cGFnZWNoZWNrZXJib2FyZD0iMCIKICAgICBpbmtzY2FwZTpkZXNrY29sb3I9IiNkMWQxZDEiCiAgICAgc2hvd2dyaWQ9ImZhbHNlIgogICAgIGlua3NjYXBlOnpvb209IjEuNDUxMTcxOSIKICAgICBpbmtzY2FwZTpjeD0iMjg4LjM4NzYyIgogICAgIGlua3NjYXBlOmN5PSIyNTUuNjU1NDUiCiAgICAgaW5rc2NhcGU6d2luZG93LXdpZHRoPSIxOTIwIgogICAgIGlua3NjYXBlOndpbmRvdy1oZWlnaHQ9IjEwMDciCiAgICAgaW5rc2NhcGU6d2luZG93LXg9IjAiCiAgICAgaW5rc2NhcGU6d2luZG93LXk9IjAiCiAgICAgaW5rc2NhcGU6d2luZG93LW1heGltaXplZD0iMSIKICAgICBpbmtzY2FwZTpjdXJyZW50LWxheWVyPSJzdmc0IiAvPgogIDwhLS0hIEZvbnQgQXdlc29tZSBQcm8gNi4zLjAgYnkgQGZvbnRhd2Vzb21lIC0gaHR0cHM6Ly9mb250YXdlc29tZS5jb20gTGljZW5zZSAtIGh0dHBzOi8vZm9udGF3ZXNvbWUuY29tL2xpY2Vuc2UgKENvbW1lcmNpYWwgTGljZW5zZSkgQ29weXJpZ2h0IDIwMjMgRm9udGljb25zLCBJbmMuIC0tPgogIDxwYXRoCiAgICAgZD0iTTI4OCAzNzYuNGwuMS0uMSAyNi40IDE0LjEgODUuMiA0NS41LTE2LjUtOTcuNi00LjgtMjguNyAyMC43LTIwLjUgNzAuMS02OS4zLTk2LjEtMTQuMi0yOS4zLTQuMy0xMi45LTI2LjZMMjg4LjEgODYuOWwtLjEgLjNWMzc2LjR6bTE3NS4xIDk4LjNjMiAxMi0zIDI0LjItMTIuOSAzMS4zcy0yMyA4LTMzLjggMi4zTDI4OC4xIDQzOS44IDE1OS44IDUwOC4zQzE0OSA1MTQgMTM1LjkgNTEzLjEgMTI2IDUwNnMtMTQuOS0xOS4zLTEyLjktMzEuM0wxMzcuOCAzMjkgMzMuNiAyMjUuOWMtOC42LTguNS0xMS43LTIxLjItNy45LTMyLjdzMTMuNy0xOS45IDI1LjctMjEuN0wxOTUgMTUwLjMgMjU5LjQgMThjNS40LTExIDE2LjUtMTggMjguOC0xOHMyMy40IDcgMjguOCAxOGw2NC4zIDEzMi4zIDE0My42IDIxLjJjMTIgMS44IDIyIDEwLjIgMjUuNyAyMS43cy43IDI0LjItNy45IDMyLjdMNDM4LjUgMzI5bDI0LjYgMTQ1Ljd6IgogICAgIGlkPSJwYXRoMiIKICAgICBzdHlsZT0iZmlsbDojZmZmZmZmIiAvPgo8L3N2Zz4K", iA = "data:image/svg+xml;base64,PHN2ZyBpZD0ibGl2ZXR5cGUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgd2lkdGg9IjExOS42NjQwNyIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDExOS42NjQwNyA0MCI+CiAgPHRpdGxlPkRvd25sb2FkX29uX3RoZV9BcHBfU3RvcmVfQmFkZ2VfVVMtVUtfUkdCX3dodF8wOTI5MTc8L3RpdGxlPgogIDxnPgogICAgPGc+CiAgICAgIDxnPgogICAgICAgIDxwYXRoIGQ9Ik0xMTAuMTM0NzcsMEg5LjUzNDY4Yy0uMzY2NywwLS43MjksMC0xLjA5NDczLjAwMi0uMzA2MTUuMDAyLS42MDk4Ni4wMDc4MS0uOTE4OTUuMDEyN0ExMy4yMTQ3NiwxMy4yMTQ3NiwwLDAsMCw1LjUxNzEuMTkxNDFhNi42NjUwOSw2LjY2NTA5LDAsMCwwLTEuOTAwODguNjI3QTYuNDM3NzksNi40Mzc3OSwwLDAsMCwxLjk5NzU3LDEuOTk3MDcsNi4yNTg0NCw2LjI1ODQ0LDAsMCwwLC44MTkzNSwzLjYxODE2YTYuNjAxMTksNi42MDExOSwwLDAsMC0uNjI1LDEuOTAzMzIsMTIuOTkzLDEyLjk5MywwLDAsMC0uMTc5MiwyLjAwMkMuMDA1ODcsNy44MzAwOC4wMDQ4OSw4LjEzNzcsMCw4LjQ0NDM0VjMxLjU1ODZjLjAwNDg5LjMxMDUuMDA1ODcuNjExMy4wMTUxNS45MjE5YTEyLjk5MjMyLDEyLjk5MjMyLDAsMCwwLC4xNzkyLDIuMDAxOSw2LjU4NzU2LDYuNTg3NTYsMCwwLDAsLjYyNSwxLjkwNDNBNi4yMDc3OCw2LjIwNzc4LDAsMCwwLDEuOTk3NTcsMzguMDAxYTYuMjc0NDUsNi4yNzQ0NSwwLDAsMCwxLjYxODY1LDEuMTc4Nyw2LjcwMDgyLDYuNzAwODIsMCwwLDAsMS45MDA4OC42MzA4LDEzLjQ1NTE0LDEzLjQ1NTE0LDAsMCwwLDIuMDAzOS4xNzY4Yy4zMDkwOS4wMDY4LjYxMjguMDEwNy45MTg5NS4wMTA3QzguODA1NjcsNDAsOS4xNjgsNDAsOS41MzQ2OCw0MEgxMTAuMTM0NzdjLjM1OTQsMCwuNzI0NiwwLDEuMDg0LS4wMDIuMzA0NywwLC42MTcyLS4wMDM5LjkyMTktLjAxMDdhMTMuMjc5LDEzLjI3OSwwLDAsMCwyLS4xNzY4LDYuODA0MzIsNi44MDQzMiwwLDAsMCwxLjkwODItLjYzMDgsNi4yNzc0Miw2LjI3NzQyLDAsMCwwLDEuNjE3Mi0xLjE3ODcsNi4zOTQ4Miw2LjM5NDgyLDAsMCwwLDEuMTgxNi0xLjYxNDMsNi42MDQxMyw2LjYwNDEzLDAsMCwwLC42MTkxLTEuOTA0MywxMy41MDY0MywxMy41MDY0MywwLDAsMCwuMTg1Ni0yLjAwMTljLjAwMzktLjMxMDYuMDAzOS0uNjExNC4wMDM5LS45MjE5LjAwNzgtLjM2MzMuMDA3OC0uNzI0Ni4wMDc4LTEuMDkzOFY5LjUzNjEzYzAtLjM2NjIxLDAtLjcyOTQ5LS4wMDc4LTEuMDkxNzksMC0uMzA2NjQsMC0uNjE0MjYtLjAwMzktLjkyMDlhMTMuNTA3MSwxMy41MDcxLDAsMCwwLS4xODU2LTIuMDAyLDYuNjE3Nyw2LjYxNzcsMCwwLDAtLjYxOTEtMS45MDMzMiw2LjQ2NjE5LDYuNDY2MTksMCwwLDAtMi43OTg4LTIuNzk5OCw2Ljc2NzU0LDYuNzY3NTQsMCwwLDAtMS45MDgyLS42MjcsMTMuMDQzOTQsMTMuMDQzOTQsMCwwLDAtMi0uMTc2NzZjLS4zMDQ3LS4wMDQ4OC0uNjE3Mi0uMDEwNzQtLjkyMTktLjAxMjY5LS4zNTk0LS4wMDItLjcyNDYtLjAwMi0xLjA4NC0uMDAyWiIvPgogICAgICAgIDxwYXRoIGQ9Ik04LjQ0NDgzLDM5LjEyNWMtLjMwNDY4LDAtLjYwMi0uMDAzOS0uOTA0MjktLjAxMDdhMTIuNjg3MTQsMTIuNjg3MTQsMCwwLDEtMS44NjkxNC0uMTYzMSw1Ljg4MzgxLDUuODgzODEsMCwwLDEtMS42NTY3NC0uNTQ3OSw1LjQwNTczLDUuNDA1NzMsMCwwLDEtMS4zOTctMS4wMTY2LDUuMzIwODIsNS4zMjA4MiwwLDAsMS0xLjAyMDUxLTEuMzk2NSw1LjcyMTg2LDUuNzIxODYsMCwwLDEtLjU0My0xLjY1NzIsMTIuNDEzNTEsMTIuNDEzNTEsMCwwLDEtLjE2NjUtMS44NzVjLS4wMDYzNC0uMjEwOS0uMDE0NjQtLjkxMzEtLjAxNDY0LS45MTMxVjguNDQ0MzRTLjg4MTg1LDcuNzUyOTMuODg3Nyw3LjU0OThhMTIuMzcwMzksMTIuMzcwMzksMCwwLDEsLjE2NTUzLTEuODcyMDcsNS43NTU1LDUuNzU1NSwwLDAsMSwuNTQzNDYtMS42NjIxQTUuMzczNDksNS4zNzM0OSwwLDAsMSwyLjYxMTgzLDIuNjE3NjgsNS41NjU0Myw1LjU2NTQzLDAsMCwxLDQuMDE0MTcsMS41OTUyMWE1LjgyMzA5LDUuODIzMDksMCwwLDEsMS42NTMzMi0uNTQzOTRBMTIuNTg1ODksMTIuNTg1ODksMCwwLDEsNy41NDMuODg3MjFMOC40NDUzMi44NzVIMTExLjIxMzg3bC45MTMxLjAxMjdhMTIuMzg0OTMsMTIuMzg0OTMsMCwwLDEsMS44NTg0LjE2MjU5LDUuOTM4MzMsNS45MzgzMywwLDAsMSwxLjY3MDkuNTQ3ODUsNS41OTM3NCw1LjU5Mzc0LDAsMCwxLDIuNDE1LDIuNDE5OTMsNS43NjI2Nyw1Ljc2MjY3LDAsMCwxLC41MzUyLDEuNjQ4OTIsMTIuOTk1LDEyLjk5NSwwLDAsMSwuMTczOCwxLjg4NzIxYy4wMDI5LjI4MzIuMDAyOS41ODc0LjAwMjkuODkwMTQuMDA3OS4zNzUuMDA3OS43MzE5My4wMDc5LDEuMDkxNzlWMzAuNDY0OGMwLC4zNjMzLDAsLjcxNzgtLjAwNzksMS4wNzUyLDAsLjMyNTIsMCwuNjIzMS0uMDAzOS45Mjk3YTEyLjczMTI2LDEyLjczMTI2LDAsMCwxLS4xNzA5LDEuODUzNSw1LjczOSw1LjczOSwwLDAsMS0uNTQsMS42Nyw1LjQ4MDI5LDUuNDgwMjksMCwwLDEtMS4wMTU2LDEuMzg1Nyw1LjQxMjksNS40MTI5LDAsMCwxLTEuMzk5NCwxLjAyMjUsNS44NjE2OCw1Ljg2MTY4LDAsMCwxLTEuNjY4LjU0OTgsMTIuNTQyMTgsMTIuNTQyMTgsMCwwLDEtMS44NjkyLjE2MzFjLS4yOTI5LjAwNjgtLjU5OTYuMDEwNy0uODk3NC4wMTA3bC0xLjA4NC4wMDJaIiBzdHlsZT0iZmlsbDogI2ZmZiIvPgogICAgICA8L2c+CiAgICAgIDxnIGlkPSJfR3JvdXBfIiBkYXRhLW5hbWU9IiZsdDtHcm91cCZndDsiPgogICAgICAgIDxnIGlkPSJfR3JvdXBfMiIgZGF0YS1uYW1lPSImbHQ7R3JvdXAmZ3Q7Ij4KICAgICAgICAgIDxnIGlkPSJfR3JvdXBfMyIgZGF0YS1uYW1lPSImbHQ7R3JvdXAmZ3Q7Ij4KICAgICAgICAgICAgPHBhdGggaWQ9Il9QYXRoXyIgZGF0YS1uYW1lPSImbHQ7UGF0aCZndDsiIGQ9Ik0yNC45OTY3MSwxOS44ODkzNWE1LjE0NjI1LDUuMTQ2MjUsMCwwLDEsMi40NTA1OC00LjMxNzcxLDUuMjY3NzYsNS4yNjc3NiwwLDAsMC00LjE1MDM5LTIuMjQzNzZjLTEuNzQ2MjQtLjE4MzMtMy40MzkxMywxLjA0NDkyLTQuMzI5LDEuMDQ0OTItLjkwNzA3LDAtMi4yNzcxMy0xLjAyNjcyLTMuNzUyNDctLjk5NjM3YTUuNTI3MzUsNS41MjczNSwwLDAsMC00LjY1MTM3LDIuODM2N2MtMi4wMTExMSwzLjQ4Mi0uNTExLDguNTk5MzksMS40MTU1MSwxMS40MTQuOTYzODgsMS4zNzgyMywyLjA5MDM3LDIuOTE3NzQsMy41NjQzOCwyLjg2MzE1LDEuNDQyNC0uMDU5ODMsMS45ODExMS0uOTE5NzcsMy43MjIyLS45MTk3NywxLjcyNDk0LDAsMi4yMzAzNS45MTk3NywzLjczNDI3Ljg4NTA2LDEuNTQ3NzctLjAyNTEyLDIuNTIyOTItMS4zODQzNSwzLjQ1My0yLjc3NTYzYTExLjM5OTMxLDExLjM5OTMxLDAsMCwwLDEuNTc5LTMuMjE1ODlBNC45NzI4NCw0Ljk3Mjg0LDAsMCwxLDI0Ljk5NjcxLDE5Ljg4OTM1WiIvPgogICAgICAgICAgICA8cGF0aCBpZD0iX1BhdGhfMiIgZGF0YS1uYW1lPSImbHQ7UGF0aCZndDsiIGQ9Ik0yMi4xNTYxMSwxMS40NzY4MWE1LjA2Njg3LDUuMDY2ODcsMCwwLDAsMS4xNTktMy42Mjk4OSw1LjE1NTI0LDUuMTU1MjQsMCwwLDAtMy4zMzU1NSwxLjcyNTgyLDQuODIxMzEsNC44MjEzMSwwLDAsMC0xLjE4OTM0LDMuNDk1NUE0LjI2MjU5LDQuMjYyNTksMCwwLDAsMjIuMTU2MTEsMTEuNDc2ODFaIi8+CiAgICAgICAgICA8L2c+CiAgICAgICAgPC9nPgogICAgICAgIDxnPgogICAgICAgICAgPHBhdGggZD0iTTQyLjMwMTc4LDI3LjEzOTY1aC00LjczMzRsLTEuMTM2NzIsMy4zNTY0NUgzNC40MjY3OGw0LjQ4MzQtMTIuNDE4aDIuMDgzbDQuNDgzNCwxMi40MThINDMuNDM3NTJabS00LjI0MzE2LTEuNTQ4ODNoMy43NTJMMzkuOTYxLDIwLjE0MzU1SDM5LjkwOTJaIi8+CiAgICAgICAgICA8cGF0aCBkPSJNNTUuMTU5MiwyNS45Njk3M2MwLDIuODEzNDgtMS41MDU4Niw0LjYyMTA5LTMuNzc4MzIsNC42MjEwOWEzLjA2OTMsMy4wNjkzLDAsMCwxLTIuODQ4NjMtMS41ODRoLS4wNDN2NC40ODQzOGgtMS44NTg0VjIxLjQ0MjM4aDEuNzk4ODN2MS41MDU4NmguMDM0MThhMy4yMTE2MiwzLjIxMTYyLDAsMCwxLDIuODgyODEtMS42MDA1OUM1My42NDQ1NSwyMS4zNDc2Niw1NS4xNTkyLDIzLjE2NDA2LDU1LjE1OTIsMjUuOTY5NzNabS0xLjkxMDE2LDBjMC0xLjgzMy0uOTQ3MjctMy4wMzgwOS0yLjM5MjU4LTMuMDM4MDktMS40MTk5MiwwLTIuMzc1LDEuMjMwNDctMi4zNzUsMy4wMzgwOSwwLDEuODI0MjIuOTU1MDgsMy4wNDU5LDIuMzc1LDMuMDQ1OUM1Mi4zMDE3OCwyOS4wMTU2Myw1My4yNDksMjcuODE5MzQsNTMuMjQ5LDI1Ljk2OTczWiIvPgogICAgICAgICAgPHBhdGggZD0iTTY1LjEyNDUzLDI1Ljk2OTczYzAsMi44MTM0OC0xLjUwNjM1LDQuNjIxMDktMy43Nzg4MSw0LjYyMTA5YTMuMDY5MywzLjA2OTMsMCwwLDEtMi44NDg2My0xLjU4NGgtLjA0M3Y0LjQ4NDM4aC0xLjg1ODRWMjEuNDQyMzhoMS43OTg4M3YxLjUwNTg2aC4wMzQxOGEzLjIxMTYyLDMuMjExNjIsMCwwLDEsMi44ODI4MS0xLjYwMDU5QzYzLjYwOTQsMjEuMzQ3NjYsNjUuMTI0NTMsMjMuMTY0MDYsNjUuMTI0NTMsMjUuOTY5NzNabS0xLjkxMDY0LDBjMC0xLjgzMy0uOTQ3MjctMy4wMzgwOS0yLjM5MjU4LTMuMDM4MDktMS40MTk5MiwwLTIuMzc1LDEuMjMwNDctMi4zNzUsMy4wMzgwOSwwLDEuODI0MjIuOTU1MDgsMy4wNDU5LDIuMzc1LDMuMDQ1OUM2Mi4yNjY2MiwyOS4wMTU2Myw2My4yMTM4OSwyNy44MTkzNCw2My4yMTM4OSwyNS45Njk3M1oiLz4KICAgICAgICAgIDxwYXRoIGQ9Ik03MS43MDk0OSwyNy4wMzYxM2MuMTM3NywxLjIzMTQ1LDEuMzM0LDIuMDQsMi45Njg3NSwyLjA0LDEuNTY2NDEsMCwyLjY5MzM2LS44MDg1OSwyLjY5MzM2LTEuOTE4OTUsMC0uOTYzODctLjY3OTY5LTEuNTQxLTIuMjg5MDYtMS45MzY1MmwtMS42MDkzNy0uMzg3N2MtMi4yODAyNy0uNTUwNzgtMy4zMzg4Ny0xLjYxNzE5LTMuMzM4ODctMy4zNDc2NiwwLTIuMTQyNTgsMS44NjcxOS0zLjYxNDI2LDQuNTE3NTgtMy42MTQyNiwyLjYyNSwwLDQuNDIzODMsMS40NzE2OCw0LjQ4NDM4LDMuNjE0MjZoLTEuODc2Yy0uMTEyMy0xLjIzOTI2LTEuMTM2NzItMS45ODczLTIuNjMzNzktMS45ODczcy0yLjUyMTQ4Ljc1Njg0LTIuNTIxNDgsMS44NTg0YzAsLjg3NzkzLjY1NDMsMS4zOTQ1MywyLjI1NDg4LDEuNzlsMS4zNjgxNi4zMzU5NGMyLjU0Nzg1LjYwMjU0LDMuNjA1NDcsMS42MjYsMy42MDU0NywzLjQ0MjM4LDAsMi4zMjMyNC0xLjg0OTYxLDMuNzc4MzItNC43OTMsMy43NzgzMi0yLjc1MzkxLDAtNC42MTMyOC0xLjQyMDktNC43MzM0LTMuNjY3WiIvPgogICAgICAgICAgPHBhdGggZD0iTTgzLjM0NjIxLDE5LjI5OTh2Mi4xNDI1OGgxLjcyMTY4djEuNDcxNjhIODMuMzQ2MjF2NC45OTEyMWMwLC43NzUzOS4zNDQ3MywxLjEzNjcyLDEuMTAxNTYsMS4xMzY3MmE1LjgwNzUyLDUuODA3NTIsMCwwLDAsLjYxMTMzLS4wNDN2MS40NjI4OWE1LjEwMzUxLDUuMTAzNTEsMCwwLDEtMS4wMzIyMy4wODU5NGMtMS44MzMsMC0yLjU0Nzg1LS42ODg0OC0yLjU0Nzg1LTIuNDQ0MzRWMjIuOTE0MDZIODAuMTYyNjJWMjEuNDQyMzhIODEuNDc5VjE5LjI5OThaIi8+CiAgICAgICAgICA8cGF0aCBkPSJNODYuMDY0LDI1Ljk2OTczYzAtMi44NDg2MywxLjY3NzczLTQuNjM4NjcsNC4yOTM5NS00LjYzODY3LDIuNjI1LDAsNC4yOTQ5MiwxLjc5LDQuMjk0OTIsNC42Mzg2NywwLDIuODU2NDUtMS42NjExMyw0LjYzODY3LTQuMjk0OTIsNC42Mzg2N0M4Ny43MjUxMiwzMC42MDg0LDg2LjA2NCwyOC44MjYxNyw4Ni4wNjQsMjUuOTY5NzNabTYuNjk1MzEsMGMwLTEuOTU0MS0uODk1NTEtMy4xMDc0Mi0yLjQwMTM3LTMuMTA3NDJzLTIuNDAxMzcsMS4xNjIxMS0yLjQwMTM3LDMuMTA3NDJjMCwxLjk2MTkxLjg5NTUxLDMuMTA2NDUsMi40MDEzNywzLjEwNjQ1UzkyLjc1OTMsMjcuOTMxNjQsOTIuNzU5MywyNS45Njk3M1oiLz4KICAgICAgICAgIDxwYXRoIGQ9Ik05Ni4xODUwOCwyMS40NDIzOGgxLjc3MjQ2djEuNTQxaC4wNDNhMi4xNTk0LDIuMTU5NCwwLDAsMSwyLjE3NzczLTEuNjM1NzQsMi44NjYxNiwyLjg2NjE2LDAsMCwxLC42MzY3Mi4wNjkzNHYxLjczODI4YTIuNTk3OTQsMi41OTc5NCwwLDAsMC0uODM1LS4xMTIzLDEuODcyNjQsMS44NzI2NCwwLDAsMC0xLjkzNjUyLDIuMDgzdjUuMzcwMTJoLTEuODU4NFoiLz4KICAgICAgICAgIDxwYXRoIGQ9Ik0xMDkuMzgzMzIsMjcuODM2OTFjLS4yNSwxLjY0MzU1LTEuODUwNTksMi43NzE0OC0zLjg5ODQ0LDIuNzcxNDgtMi42MzM3OSwwLTQuMjY4NTUtMS43NjQ2NS00LjI2ODU1LTQuNTk1NywwLTIuODM5ODQsMS42NDM1NS00LjY4MTY0LDQuMTkwNDMtNC42ODE2NCwyLjUwNDg4LDAsNC4wODAwOCwxLjcyMDcsNC4wODAwOCw0LjQ2NTgydi42MzY3MmgtNi4zOTQ1M3YuMTEyM2EyLjM1OCwyLjM1OCwwLDAsMCwyLjQzNTU1LDIuNTY0NDUsMi4wNDgzNCwyLjA0ODM0LDAsMCwwLDIuMDkwODItMS4yNzM0NFptLTYuMjgyMjMtMi43MDIxNWg0LjUyNjM3YTIuMTc3MywyLjE3NzMsMCwwLDAtMi4yMjA3LTIuMjk3ODVBMi4yOTIsMi4yOTIsMCwwLDAsMTAzLjEwMTA5LDI1LjEzNDc3WiIvPgogICAgICAgIDwvZz4KICAgICAgPC9nPgogICAgPC9nPgogICAgPGcgaWQ9Il9Hcm91cF80IiBkYXRhLW5hbWU9IiZsdDtHcm91cCZndDsiPgogICAgICA8Zz4KICAgICAgICA8cGF0aCBkPSJNMzcuODI2MTksOC43MzFhMi42Mzk2NCwyLjYzOTY0LDAsMCwxLDIuODA3NjIsMi45NjQ4NGMwLDEuOTA2MjUtMS4wMzAyNywzLjAwMi0yLjgwNzYyLDMuMDAySDM1LjY3MDkyVjguNzMxWm0tMS4yMjg1Miw1LjEyM2gxLjEyNWExLjg3NTg4LDEuODc1ODgsMCwwLDAsMS45Njc3Ny0yLjE0NiwxLjg4MSwxLjg4MSwwLDAsMC0xLjk2Nzc3LTIuMTMzNzloLTEuMTI1WiIvPgogICAgICAgIDxwYXRoIGQ9Ik00MS42ODA2OCwxMi40NDQzNGEyLjEzMzIzLDIuMTMzMjMsMCwxLDEsNC4yNDcwNywwLDIuMTMzNTgsMi4xMzM1OCwwLDEsMS00LjI0NzA3LDBabTMuMzMzLDBjMC0uOTc2MDctLjQzODQ4LTEuNTQ2ODctMS4yMDgtMS41NDY4Ny0uNzcyNDYsMC0xLjIwNy41NzA4LTEuMjA3LDEuNTQ2ODgsMCwuOTgzODkuNDM0NTcsMS41NTAyOSwxLjIwNywxLjU1MDI5QzQ0LjU3NTIyLDEzLjk5NDYzLDQ1LjAxMzY5LDEzLjQyNDMyLDQ1LjAxMzY5LDEyLjQ0NDM0WiIvPgogICAgICAgIDxwYXRoIGQ9Ik01MS41NzMyNiwxNC42OTc3NWgtLjkyMTg3bC0uOTMwNjYtMy4zMTY0MWgtLjA3MDMxbC0uOTI2NzYsMy4zMTY0MWgtLjkxMzA5bC0xLjI0MTIxLTQuNTAyOTNoLjkwMTM3bC44MDY2NCwzLjQzNmguMDY2NDFsLjkyNTc4LTMuNDM2aC44NTI1NGwuOTI1NzgsMy40MzZoLjA3MDMxbC44MDI3My0zLjQzNmguODg4NjdaIi8+CiAgICAgICAgPHBhdGggZD0iTTUzLjg1MzU0LDEwLjE5NDgySDU0LjcwOXYuNzE1MzNoLjA2NjQxYTEuMzQ4LDEuMzQ4LDAsMCwxLDEuMzQzNzUtLjgwMjI1LDEuNDY0NTYsMS40NjQ1NiwwLDAsMSwxLjU1ODU5LDEuNjc0OHYyLjkxNWgtLjg4ODY3VjEyLjAwNTg2YzAtLjcyMzYzLS4zMTQ0NS0xLjA4MzUtLjk3MTY4LTEuMDgzNWExLjAzMjk0LDEuMDMyOTQsMCwwLDAtMS4wNzUyLDEuMTQxMTF2Mi42MzQyOGgtLjg4ODY3WiIvPgogICAgICAgIDxwYXRoIGQ9Ik01OS4wOTM3Nyw4LjQzN2guODg4Njd2Ni4yNjA3NGgtLjg4ODY3WiIvPgogICAgICAgIDxwYXRoIGQ9Ik02MS4yMTc3OSwxMi40NDQzNGEyLjEzMzQ2LDIuMTMzNDYsMCwxLDEsNC4yNDc1NiwwLDIuMTMzOCwyLjEzMzgsMCwxLDEtNC4yNDc1NiwwWm0zLjMzMywwYzAtLjk3NjA3LS40Mzg0OC0xLjU0Njg3LTEuMjA4LTEuNTQ2ODctLjc3MjQ2LDAtMS4yMDcuNTcwOC0xLjIwNywxLjU0Njg4LDAsLjk4Mzg5LjQzNDU3LDEuNTUwMjksMS4yMDcsMS41NTAyOUM2NC4xMTIzMiwxMy45OTQ2Myw2NC41NTA4LDEzLjQyNDMyLDY0LjU1MDgsMTIuNDQ0MzRaIi8+CiAgICAgICAgPHBhdGggZD0iTTY2LjQwMDksMTMuNDI0MzJjMC0uODEwNTUuNjAzNTItMS4yNzc4MywxLjY3NDgtMS4zNDQyNGwxLjIxOTczLS4wNzAzMXYtLjM4ODY3YzAtLjQ3NTU5LS4zMTQ0NS0uNzQ0MTQtLjkyMTg3LS43NDQxNC0uNDk2MDksMC0uODM5ODQuMTgyMTMtLjkzODQ4LjUwMDQ5aC0uODYwMzVjLjA5MDgyLS43NzM0NC44MTgzNi0xLjI2OTUzLDEuODM5ODQtMS4yNjk1MywxLjEyODkxLDAsMS43NjU2My41NjIsMS43NjU2MywxLjUxMzE4djMuMDc2NjZoLS44NTU0N3YtLjYzMjgxaC0uMDcwMzFhMS41MTUsMS41MTUsMCwwLDEtMS4zNTI1NC43MDdBMS4zNjAyNiwxLjM2MDI2LDAsMCwxLDY2LjQwMDksMTMuNDI0MzJabTIuODk0NTMtLjM4NDc3di0uMzc2NDZsLTEuMDk5NjEuMDcwMzFjLS42MjAxMi4wNDE1LS45MDEzNy4yNTI0NC0uOTAxMzcuNjQ5NDEsMCwuNDA1MjcuMzUxNTYuNjQxMTEuODM1LjY0MTExQTEuMDYxNSwxLjA2MTUsMCwwLDAsNjkuMjk1NDMsMTMuMDM5NTVaIi8+CiAgICAgICAgPHBhdGggZD0iTTcxLjM0ODE2LDEyLjQ0NDM0YzAtMS40MjI4NS43MzE0NS0yLjMyNDIyLDEuODY5MTQtMi4zMjQyMmExLjQ4NCwxLjQ4NCwwLDAsMSwxLjM4MDg2Ljc5aC4wNjY0MVY4LjQzN2guODg4Njd2Ni4yNjA3NGgtLjg1MTU2di0uNzExNDNoLS4wNzAzMWExLjU2Mjg0LDEuNTYyODQsMCwwLDEtMS40MTQwNi43ODU2NEM3Mi4wNzE4LDE0Ljc3Miw3MS4zNDgxNiwxMy44NzA2MSw3MS4zNDgxNiwxMi40NDQzNFptLjkxOCwwYzAsLjk1NTA4LjQ1MDIsMS41Mjk3OSwxLjIwMzEzLDEuNTI5NzkuNzQ5LDAsMS4yMTE5MS0uNTgzLDEuMjExOTEtMS41MjU4OCwwLS45Mzg0OC0uNDY3NzctMS41Mjk3OS0xLjIxMTkxLTEuNTI5NzlDNzIuNzIxMjEsMTAuOTE4NDYsNzIuMjY2MTMsMTEuNDk3MDcsNzIuMjY2MTMsMTIuNDQ0MzRaIi8+CiAgICAgICAgPHBhdGggZD0iTTc5LjIzLDEyLjQ0NDM0YTIuMTMzMjMsMi4xMzMyMywwLDEsMSw0LjI0NzA3LDAsMi4xMzM1OCwyLjEzMzU4LDAsMSwxLTQuMjQ3MDcsMFptMy4zMzMsMGMwLS45NzYwNy0uNDM4NDgtMS41NDY4Ny0xLjIwOC0xLjU0Njg3LS43NzI0NiwwLTEuMjA3LjU3MDgtMS4yMDcsMS41NDY4OCwwLC45ODM4OS40MzQ1NywxLjU1MDI5LDEuMjA3LDEuNTUwMjlDODIuMTI0NTMsMTMuOTk0NjMsODIuNTYzLDEzLjQyNDMyLDgyLjU2MywxMi40NDQzNFoiLz4KICAgICAgICA8cGF0aCBkPSJNODQuNjY5NDUsMTAuMTk0ODJoLjg1NTQ3di43MTUzM2guMDY2NDFhMS4zNDgsMS4zNDgsMCwwLDEsMS4zNDM3NS0uODAyMjUsMS40NjQ1NiwxLjQ2NDU2LDAsMCwxLDEuNTU4NTksMS42NzQ4djIuOTE1SDg3LjYwNVYxMi4wMDU4NmMwLS43MjM2My0uMzE0NDUtMS4wODM1LS45NzE2OC0xLjA4MzVhMS4wMzI5NCwxLjAzMjk0LDAsMCwwLTEuMDc1MiwxLjE0MTExdjIuNjM0MjhoLS44ODg2N1oiLz4KICAgICAgICA8cGF0aCBkPSJNOTMuNTE1MTYsOS4wNzM3M3YxLjE0MTZoLjk3NTU5di43NDg1NGgtLjk3NTU5VjEzLjI3OTNjMCwuNDcxNjguMTk0MzQuNjc4MjIuNjM2NzIuNjc4MjJhMi45NjY1NywyLjk2NjU3LDAsMCwwLC4zMzg4Ny0uMDIwNTF2Ljc0MDIzYTIuOTE1NSwyLjkxNTUsMCwwLDEtLjQ4MzQuMDQ1NDFjLS45ODgyOCwwLTEuMzgxODQtLjM0NzY2LTEuMzgxODQtMS4yMTU4MnYtMi41NDNoLS43MTQ4NHYtLjc0ODU0aC43MTQ4NFY5LjA3MzczWiIvPgogICAgICAgIDxwYXRoIGQ9Ik05NS43MDQ2MSw4LjQzN2guODgwODZ2Mi40ODE0NWguMDcwMzFhMS4zODU2LDEuMzg1NiwwLDAsMSwxLjM3My0uODA2NjQsMS40ODMzOSwxLjQ4MzM5LDAsMCwxLDEuNTUwNzgsMS42Nzg3MXYyLjkwNzIzSDk4LjY5di0yLjY4OGMwLS43MTkyNC0uMzM1LTEuMDgzNS0uOTYyODktMS4wODM1YTEuMDUxOTQsMS4wNTE5NCwwLDAsMC0xLjEzMzc5LDEuMTQxNnYyLjYyOTg4aC0uODg4NjdaIi8+CiAgICAgICAgPHBhdGggZD0iTTEwNC43NjEyNSwxMy40ODE5M2ExLjgyOCwxLjgyOCwwLDAsMS0xLjk1MTE3LDEuMzAyNzNBMi4wNDUzMSwyLjA0NTMxLDAsMCwxLDEwMC43MywxMi40NjA0NWEyLjA3Njg1LDIuMDc2ODUsMCwwLDEsMi4wNzYxNy0yLjM1MjU0YzEuMjUyOTMsMCwyLjAwODc5Ljg1NiwyLjAwODc5LDIuMjdWMTIuNjg4aC0zLjE3OTY5di4wNDk4YTEuMTkwMiwxLjE5MDIsMCwwLDAsMS4xOTkyMiwxLjI5LDEuMDc5MzQsMS4wNzkzNCwwLDAsMCwxLjA3MTI5LS41NDU5Wm0tMy4xMjYtMS40NTExN2gyLjI3NDQxYTEuMDg2NDcsMS4wODY0NywwLDAsMC0xLjEwODQtMS4xNjY1QTEuMTUxNjIsMS4xNTE2MiwwLDAsMCwxMDEuNjM1MjcsMTIuMDMwNzZaIi8+CiAgICAgIDwvZz4KICAgIDwvZz4KICA8L2c+Cjwvc3ZnPgo=", rA = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyBpZD0ic3ZnNTEiIHdpZHRoPSIxODAiIGhlaWdodD0iNTMuMzMzIiB2ZXJzaW9uPSIxLjEiIHZpZXdCb3g9IjAgMCAxODAgNTMuMzMzIiB4bWw6c3BhY2U9InByZXNlcnZlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOmNjPSJodHRwOi8vY3JlYXRpdmVjb21tb25zLm9yZy9ucyMiIHhtbG5zOmRjPSJodHRwOi8vcHVybC5vcmcvZGMvZWxlbWVudHMvMS4xLyIgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj48bWV0YWRhdGEgaWQ9Im1ldGFkYXRhOSI+PHJkZjpSREY+PGNjOldvcmsgcmRmOmFib3V0PSIiPjxkYzpmb3JtYXQ+aW1hZ2Uvc3ZnK3htbDwvZGM6Zm9ybWF0PjxkYzp0eXBlIHJkZjpyZXNvdXJjZT0iaHR0cDovL3B1cmwub3JnL2RjL2RjbWl0eXBlL1N0aWxsSW1hZ2UiLz48L2NjOldvcms+PC9yZGY6UkRGPjwvbWV0YWRhdGE+PHBhdGggaWQ9InBhdGgxMSIgZD0ibTE3My4zMyA1My4zMzNoLTE2Ni42NmMtMy42NjY2IDAtNi42NjY1LTIuOTk5OS02LjY2NjUtNi42NjY1di0zOS45OTljMC0zLjY2NjYgMi45OTk5LTYuNjY2NSA2LjY2NjUtNi42NjY1aDE2Ni42NmMzLjY2NjYgMCA2LjY2NjUgMi45OTk5IDYuNjY2NSA2LjY2NjV2MzkuOTk5YzAgMy42NjY2LTIuOTk5OSA2LjY2NjUtNi42NjY1IDYuNjY2NSIgZmlsbD0iIzEwMGYwZCIgc3Ryb2tlLXdpZHRoPSIuMTMzMzMiLz48cGF0aCBpZD0icGF0aDEzIiBkPSJtMTczLjMzIDFlLTNoLTE2Ni42NmMtMy42NjY2IDAtNi42NjY1IDIuOTk5OS02LjY2NjUgNi42NjY1djM5Ljk5OWMwIDMuNjY2NiAyLjk5OTkgNi42NjY1IDYuNjY2NSA2LjY2NjVoMTY2LjY2YzMuNjY2NiAwIDYuNjY2NS0yLjk5OTkgNi42NjY1LTYuNjY2NXYtMzkuOTk5YzAtMy42NjY2LTIuOTk5OS02LjY2NjUtNi42NjY1LTYuNjY2NXptMCAxLjA2NjFjMy4wODc5IDAgNS41OTk5IDIuNTEyNSA1LjU5OTkgNS42MDA0djM5Ljk5OWMwIDMuMDg3OS0yLjUxMTkgNS42MDA0LTUuNTk5OSA1LjYwMDRoLTE2Ni42NmMtMy4wODc5IDAtNS41OTkzLTIuNTEyNS01LjU5OTMtNS42MDA0di0zOS45OTljMC0zLjA4NzkgMi41MTE0LTUuNjAwNCA1LjU5OTMtNS42MDA0aDE2Ni42NiIgZmlsbD0iI2EyYTJhMSIgc3Ryb2tlLXdpZHRoPSIuMTMzMzMiLz48cGF0aCBpZD0icGF0aDM1IiBkPSJtMTQyLjU4IDQwaDIuNDg3OXYtMTYuNjY5aC0yLjQ4Nzl6bTIyLjQwOS0xMC42NjQtMi44NTE5IDcuMjI2NGgtMC4wODUzbC0yLjk1OTktNy4yMjY0aC0yLjY3OTlsNC40Mzk5IDEwLjEtMi41MzE5IDUuNjE4NWgyLjU5NDZsNi44NDEyLTE1LjcxOHptLTE0LjExIDguNzcwNmMtMC44MTMzMSAwLTEuOTUwNi0wLjQwNzg2LTEuOTUwNi0xLjQxNTYgMC0xLjI4NjUgMS40MTYtMS43Nzk3IDIuNjM3My0xLjc3OTcgMS4wOTMzIDAgMS42MDkzIDAuMjM1NDYgMi4yNzMzIDAuNTU3MzItMC4xOTMzMyAxLjU0NDItMS41MjI2IDIuNjM3OS0yLjk1OTkgMi42Mzc5em0wLjMwMTMzLTkuMTM1MmMtMS44MDEzIDAtMy42NjY2IDAuNzkzNzEtNC40Mzg2IDIuNTUyMWwyLjIwOCAwLjkyMTg0YzAuNDcxOTgtMC45MjE4NCAxLjM1MDYtMS4yMjE4IDIuMjczMy0xLjIyMTggMS4yODY2IDAgMi41OTQ2IDAuNzcxMzEgMi42MTU5IDIuMTQ0MnYwLjE3MTMzYy0wLjQ1MDY2LTAuMjU3MzMtMS40MTYtMC42NDMxOC0yLjU5NDYtMC42NDMxOC0yLjM4MTMgMC00LjgwMzkgMS4zMDc3LTQuODAzOSAzLjc1MjQgMCAyLjIzMDIgMS45NTIgMy42NjcxIDQuMTM4NiAzLjY2NzEgMS42NzIgMCAyLjU5NTktMC43NTA1NCAzLjE3MzItMS42MzAxaDAuMDg2N3YxLjI4NzRoMi40MDI2di02LjM5MWMwLTIuOTU5My0yLjIxMDYtNC42MTAzLTUuMDYxMi00LjYxMDN6bS0xNS4zNzYgMi4zOTM3aC0zLjUzODZ2LTUuNzEzM2gzLjUzODZjMS44NiAwIDIuOTE1OSAxLjUzOTYgMi45MTU5IDIuODU2NiAwIDEuMjkxNy0xLjA1NiAyLjg1NjctMi45MTU5IDIuODU2N3ptLTAuMDY0LTguMDMzN2gtNS45NjE0djE2LjY2OWgyLjQ4Njl2LTYuMzE0OWgzLjQ3NDZjMi43NTczIDAgNS40Njc5LTEuOTk1OCA1LjQ2NzktNS4xNzY1IDAtMy4xODAxLTIuNzEwNi01LjE3NjktNS40Njc5LTUuMTc2OXptLTMyLjUwNyAxNC43NzhjLTEuNzE4OCAwLTMuMTU3My0xLjQzOTYtMy4xNTczLTMuNDE1IDAtMS45OTg0IDEuNDM4NS0zLjQ1ODMgMy4xNTczLTMuNDU4MyAxLjY5NjkgMCAzLjAyODYgMS40NiAzLjAyODYgMy40NTgzIDAgMS45NzU0LTEuMzMxNyAzLjQxNS0zLjAyODYgMy40MTV6bTIuODU2Ny03Ljg0MDNoLTAuMDg2Yy0wLjU1ODI2LTAuNjY1NzItMS42MzI4LTEuMjY3Mi0yLjk4NTMtMS4yNjcyLTIuODM1OSAwLTUuNDM0OCAyLjQ5MjEtNS40MzQ4IDUuNjkyNSAwIDMuMTc4NiAyLjU5ODkgNS42NDg4IDUuNDM0OCA1LjY0ODggMS4zNTI1IDAgMi40MjctMC42MDE2IDIuOTg1My0xLjI4ODVoMC4wODZ2MC44MTU1OGMwIDIuMTcwMy0xLjE1OTggMy4zMjk2LTMuMDI4NiAzLjMyOTYtMS41MjQ1IDAtMi40Njk3LTEuMDk1My0yLjg1NjctMi4wMTg4bC0yLjE2OTEgMC45MDIwNmMwLjYyMjM4IDEuNTAzIDIuMjc1OSAzLjM1MSA1LjAyNTkgMy4zNTEgMi45MjE4IDAgNS4zOTItMS43MTg4IDUuMzkyLTUuOTA3N3YtMTAuMTgxaC0yLjM2MzR6bTQuMDgyMiA5LjczMDRoMi40OTA2di0xNi42NjloLTIuNDkwNnptNi4xNjQtNS40OTg4Yy0wLjA2NDEtMi4xOTExIDEuNjk3OC0zLjMwNzggMi45NjQ1LTMuMzA3OCAwLjk4ODUxIDAgMS44MjU0IDAuNDk0MjUgMi4xMDU3IDEuMjAyNnptNy43MzI2LTEuODkwNmMtMC40NzIzOC0xLjI2NjYtMS45MTE0LTMuNjA4Mi00Ljg1NDEtMy42MDgyLTIuOTIxOCAwLTUuMzQ4OCAyLjI5ODMtNS4zNDg4IDUuNjcwNyAwIDMuMTc5MSAyLjQwNjIgNS42NzA3IDUuNjI3NSA1LjY3MDcgMi41OTg5IDAgNC4xMDMxLTEuNTg5IDQuNzI2NC0yLjUxM2wtMS45MzMzLTEuMjg5Yy0wLjY0NDY1IDAuOTQ1MzEtMS41MjQ5IDEuNTY4Mi0yLjc5MzEgMS41NjgyLTEuMjY2NiAwLTIuMTY5Mi0wLjU4MDEyLTIuNzQ4My0xLjcxODZsNy41ODE1LTMuMTM1OXptLTYwLjQwOS0xLjg2ODJ2Mi40MDU3aDUuNzU2NWMtMC4xNzE4NiAxLjM1MzItMC42MjI5MiAyLjM0MTEtMS4zMTA0IDMuMDI4Ni0wLjgzNzk4IDAuODM3NDUtMi4xNDgzIDEuNzYxNC00LjQ0NjIgMS43NjE0LTMuNTQ0MyAwLTYuMzE1LTIuODU2Ny02LjMxNS02LjQwMDlzMi43NzA3LTYuNDAxMyA2LjMxNS02LjQwMTNjMS45MTE4IDAgMy4zMDc3IDAuNzUxOTggNC4zMzg4IDEuNzE4NmwxLjY5NzQtMS42OTczYy0xLjQzOTYtMS4zNzQ1LTMuMzUxLTIuNDI3LTYuMDM2Mi0yLjQyNy00Ljg1NTIgMC04LjkzNjMgMy45NTI0LTguOTM2MyA4LjgwNyAwIDQuODU0MSA0LjA4MTEgOC44MDY2IDguOTM2MyA4LjgwNjYgMi42MjAyIDAgNC41OTY3LTAuODU5MzIgNi4xNDMtMi40NzAyIDEuNTg5Ni0xLjU4OTYgMi4wODM4LTMuODIzNCAyLjA4MzgtNS42MjggMC0wLjU1Nzg1LTAuMDQzMzMtMS4wNzM0LTAuMTI5Mi0xLjUwMzJ6bTE0Ljc3MiA3LjM2NzVjLTEuNzE4OCAwLTMuMjAxLTEuNDE3Ny0zLjIwMS0zLjQzNjggMC0yLjA0MDYgMS40ODIyLTMuNDM2NCAzLjIwMS0zLjQzNjQgMS43MTgxIDAgMy4yMDAzIDEuMzk1OCAzLjIwMDMgMy40MzY0IDAgMi4wMTkxLTEuNDgyMiAzLjQzNjgtMy4yMDAzIDMuNDM2OHptMC05LjEwNzVjLTMuMTM3IDAtNS42OTI3IDIuMzg0Mi01LjY5MjcgNS42NzA3IDAgMy4yNjUgMi41NTU3IDUuNjcwNyA1LjY5MjcgNS42NzA3IDMuMTM1OCAwIDUuNjkyLTIuNDA1NyA1LjY5Mi01LjY3MDcgMC0zLjI4NjUtMi41NTYyLTUuNjcwNy01LjY5Mi01LjY3MDd6bTEyLjQxNyA5LjEwNzVjLTEuNzE3NiAwLTMuMjAwMy0xLjQxNzctMy4yMDAzLTMuNDM2OCAwLTIuMDQwNiAxLjQ4MjgtMy40MzY0IDMuMjAwMy0zLjQzNjQgMS43MTg4IDAgMy4yMDA1IDEuMzk1OCAzLjIwMDUgMy40MzY0IDAgMi4wMTkxLTEuNDgxNyAzLjQzNjgtMy4yMDA1IDMuNDM2OHptMC05LjEwNzVjLTMuMTM1OCAwLTUuNjkxNSAyLjM4NDItNS42OTE1IDUuNjcwNyAwIDMuMjY1IDIuNTU1NyA1LjY3MDcgNS42OTE1IDUuNjcwNyAzLjEzNyAwIDUuNjkyNy0yLjQwNTcgNS42OTI3LTUuNjcwNyAwLTMuMjg2NS0yLjU1NTctNS42NzA3LTUuNjkyNy01LjY3MDciIGZpbGw9IiNmZmYiIHN0cm9rZS13aWR0aD0iLjEzMzMzIi8+PHBhdGggaWQ9InBhdGgzNyIgZD0ibTI3LjYyMiAyNS44OTktMTQuMTk0IDE1LjA2NmM1LjM0ZS00IDAuMDAzMSAwLjAwMTYgMC4wMDU3IDAuMDAyMSAwLjAwODkgMC40MzUzMiAxLjYzNiAxLjkyOTYgMi44NDA2IDMuNzAzIDIuODQwNiAwLjcwODkyIDAgMS4zNzQ1LTAuMTkxNjYgMS45NDUzLTAuNTI4MTJsMC4wNDUzMy0wLjAyNjU2IDE1Ljk3OC05LjIyLTcuNDc5LTguMTQxIiBmaWxsPSIjZWIzMTMxIiBzdHJva2Utd2lkdGg9Ii4xMzMzMyIvPjxwYXRoIGlkPSJwYXRoMzkiIGQ9Im00MS45ODMgMjMuMzM0LTAuMDEzNi0wLjAwOTMtNi44OTgyLTMuOTk5LTcuNzcxNyA2LjkxNTYgNy43OTg3IDcuNzk3NyA2Ljg2MTgtMy45NTkyYzEuMjAzLTAuNjQ5NDUgMi4wMTk3LTEuOTE3NyAyLjAxOTctMy4zODAyIDAtMS40NTItMC44MDU3MS0yLjcxMzktMS45OTY4LTMuMzY1NSIgZmlsbD0iI2Y2YjYwYiIgc3Ryb2tlLXdpZHRoPSIuMTMzMzMiLz48cGF0aCBpZD0icGF0aDQxIiBkPSJtMTMuNDI2IDEyLjM3Yy0wLjA4NTMzIDAuMzE0NjYtMC4xMzAxOCAwLjY0NDI1LTAuMTMwMTggMC45ODY1MXYyNi42MjNjMCAwLjM0MTYyIDAuMDQ0MzIgMC42NzIzMyAwLjEzMDcyIDAuOTg1ODdsMTQuNjg0LTE0LjY4MS0xNC42ODQtMTMuOTE0IiBmaWxsPSIjNTc3OGM1IiBzdHJva2Utd2lkdGg9Ii4xMzMzMyIvPjxwYXRoIGlkPSJwYXRoNDMiIGQ9Im0yNy43MjcgMjYuNjY4IDcuMzQ3My03LjM0NTEtMTUuOTYtOS4yNTM0Yy0wLjU4MDEyLTAuMzQ3NDYtMS4yNTcyLTAuNTQ3OTktMS45ODE3LTAuNTQ3OTktMS43NzM0IDAtMy4yNjk3IDEuMjA2OC0zLjcwNTEgMi44NDQ3LTUuMzRlLTQgMC4wMDE2LTUuMzRlLTQgMC4wMDI3LTUuMzRlLTQgMC4wMDQxbDE0LjMgMTQuMjk4IiBmaWxsPSIjM2JhZDQ5IiBzdHJva2Utd2lkdGg9Ii4xMzMzMyIvPjxwYXRoIGlkPSJwYXRoMzMiIGQ9Im02My4xOTMgMTMuMDQyaC0zLjg4OTV2MC45NjI1MWgyLjkxNDZjLTAuMDc5MiAwLjc4NTQ1LTAuMzkxNzIgMS40MDIxLTAuOTE4NzggMS44NS0wLjUyNzA1IDAuNDQ3OTktMS4yIDAuNjcyOTItMS45OTU4IDAuNjcyOTItMC44NzI5MSAwLTEuNjEyNS0wLjMwNDEzLTIuMjE4Ni0wLjkwODI0LTAuNTkzODUtMC42MTY2NS0wLjg5NTg0LTEuMzc5Mi0wLjg5NTg0LTIuMjk3OSAwLTAuOTE4NjQgMC4zMDE5OS0xLjY4MTIgMC44OTU4NC0yLjI5NzggMC42MDYxMi0wLjYwNDEyIDEuMzQ1Ny0wLjkwNjI0IDIuMjE4Ni0wLjkwNjI0IDAuNDQ3OTkgMCAwLjg3NTA0IDAuMDc3MDcgMS4yNjY2IDAuMjQ1ODYgMC4zOTE3MiAwLjE2ODY2IDAuNzA2MjUgMC40MDQxMiAwLjk1MjExIDAuNzA2MjVsMC43Mzk1OC0wLjczOTU4Yy0wLjMzNTQ2LTAuMzgxMzItMC43NjAzOC0wLjY3MjkyLTEuMjg3Ni0wLjg4NTQ0LTAuNTI3MDUtMC4yMTI1My0xLjA3Ny0wLjMxNDUzLTEuNjcwOC0wLjMxNDUzLTEuMTY0NSAwLTIuMTUxOSAwLjQwNDEyLTIuOTU4MiAxLjIxMDQtMC44MDYyNSAwLjgwODI1LTEuMjEwNCAxLjgwNDEtMS4yMTA0IDIuOTgxMSAwIDEuMTc3IDAuNDA0MTIgMi4xNzUgMS4yMTA0IDIuOTgxMyAwLjgwNjI1IDAuODA2MTEgMS43OTM3IDEuMjEwNCAyLjk1ODIgMS4yMTA0IDEuMjIyOSAwIDIuMTk3OS0wLjM5MTcyIDIuOTQ3OS0xLjE4NzYgMC42NjAzOC0wLjY2MjM4IDAuOTk3ODQtMS41NTgyIDAuOTk3ODQtMi42NzkgMC0wLjE4OTYtMC4wMjI5My0wLjM5MTcyLTAuMDU2MjctMC42MDQyNXptMS41MDY4LTMuNzMzMnY4LjAyNDloNC42ODUydi0wLjk4NTQ0aC0zLjY1NHYtMi41NDU3aDMuMjk1OHYtMC45NjI1MWgtMy4yOTU4di0yLjU0MzdoMy42NTR2LTAuOTg3NTh6bTExLjI1NSAwLjk4NzU4di0wLjk4NzU4aC01LjUxNDV2MC45ODc1OGgyLjI0MTd2Ny4wMzczaDEuMDMxMnYtNy4wMzczem00Ljk5MjUtMC45ODc1OGgtMS4wMzEydjguMDI0OWgxLjAzMTJ6bTYuODA2NiAwLjk4NzU4di0wLjk4NzU4aC01LjUxNDR2MC45ODc1OGgyLjI0MTV2Ny4wMzczaDEuMDMxMnYtNy4wMzczem0xMC40MDYgMC4wNTYyNmMtMC43OTU4NS0wLjgxODc3LTEuNzcwOC0xLjIyMjktMi45MzU0LTEuMjIyOS0xLjE2NjYgMC0yLjE0MTUgMC40MDQxMi0yLjkzNzQgMS4yMTA0LTAuNzk1ODUgMC43OTU4NS0xLjE4NzQgMS43OTM3LTEuMTg3NCAyLjk4MTFzMC4zOTE1OSAyLjE4NTQgMS4xODc0IDIuOTgxM2MwLjc5NTg1IDAuODA2MTEgMS43NzA4IDEuMjEwNCAyLjkzNzQgMS4yMTA0IDEuMTU0MSAwIDIuMTM5NS0wLjQwNDI2IDIuOTM1NC0xLjIxMDQgMC43OTU4NS0wLjc5NTg1IDEuMTg3NC0xLjc5MzggMS4xODc0LTIuOTgxMyAwLTEuMTc3LTAuMzkxNTktMi4xNzI5LTEuMTg3NC0yLjk2ODZ6bS01LjEzMzIgMC42NzA3OGMwLjU5MzcyLTAuNjA0MTIgMS4zMjI5LTAuOTA2MjQgMi4xOTc4LTAuOTA2MjQgMC44NzI5MSAwIDEuNjAyMSAwLjMwMjEzIDIuMTg1NCAwLjkwNjI0IDAuNTkzNzIgMC41OTM3MiAwLjg4NTMxIDEuMzY4NiAwLjg4NTMxIDIuMjk3OCAwIDAuOTMxMzEtMC4yOTE1OSAxLjcwNDEtMC44ODUzMSAyLjI5NzktMC41ODMzMiAwLjYwNDEyLTEuMzEyNSAwLjkwODI0LTIuMTg1NCAwLjkwODI0LTAuODc0OTEgMC0xLjYwNDEtMC4zMDQxMy0yLjE5NzgtMC45MDgyNC0wLjU4MTMyLTAuNjA2MjUtMC44NzI5MS0xLjM2NjYtMC44NzI5MS0yLjI5NzkgMC0wLjkyOTE4IDAuMjkxNTktMS42OTE2IDAuODcyOTEtMi4yOTc4em04Ljc3MDYgMS4zMTI1LTAuMDQzNy0xLjU0OGgwLjA0MzdsNC4wNzkxIDYuNTQ1N2gxLjA3N3YtOC4wMjQ5aC0xLjAzMTJ2NC42OTU3bDAuMDQzNyAxLjU0OGgtMC4wNDM3bC0zLjg5OTktNi4yNDM3aC0xLjI1NjJ2OC4wMjQ5aDEuMDMxMnoiIGZpbGw9IiNmZmYiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2Utd2lkdGg9Ii4yNjY2NiIvPjwvc3ZnPgo=";
let Us = !0;
addEventListener("blur", function() {
  Us = !1;
});
addEventListener("focus", function() {
  Us = !0;
});
function hf(e, t) {
  info("Trigger CTA", e), _("n2i_cta_open", e), ua(100).then(() => {
    location.replace(e), t && setTimeout(function() {
      Us && (info("CTA failed to load, trigger fallback CTA", t), _("n2i_cta_open", t), ua(100).then(() => location.replace(t)));
    }, 1e3);
  });
}
function oA(e, t = "") {
  const n = config.cta;
  e.innerHTML = `
    <div class="w-screen h-screen flex flex-col">
        <a href="#" class="section grow flex justify-center items-center">
          <div class="scale-[1.5] flex flex-col sm-lan:flex-row object-bottom items-center rounded-xl gap-x-3 gap-y-3">
            <div class="w-36 aspect-square flex justify-between items-center mt-2 sm-lan:mt-0">
              <img id="n2i-cta-app-logo" class="object-contain drop-shadow-lg rounded-3xl" alt="application logo"/>
            </div>
            <div class="flex flex-col items-center gap-y-3">
              <div class="">
                <h3 id="n2i-cta-app-name" class="text-white font-bold text-3xl"></h3>
                <div class="flex h-4 gap-x-1 ${n.noStars && "n2i-hidden"}">
                  <img src="${Yn}" alt="star"/>
                  <img src="${Yn}" alt="star"/>
                  <img src="${Yn}" alt="star"/>
                  <img src="${Yn}" alt="star"/>
                  <img src="${nA}" alt="half star"/>
                </div>
                <p id="n2i-cta-app-publisher" class="text-zinc-200 text-sm font-medium"></p>
              </div>
              <div class="">
                <img id="n2i-cta-google-store-img" class="hidden object-contain" src="${rA}" alt="Google Play install logo"/>
                <img id="n2i-cta-apple-store-img" class="hidden object-contain" src="${iA}" alt="App Store install logo"/>
              </div>
            </div>
          </div>
        </a>
    </div>
    `, config.noDynamicAssets || Me("stylesheet", "text/css", `${t}index.css`);
  let i = n.url, r;
  i == "call-to-action/" ? (r = /(Mac|iPhone|iPod|iPad)/i.test(navigator.userAgent), r && n.apple && n.apple.name && n.apple.id ? i = `https://apps.apple.com/us/app/${n.apple.name}/id${n.apple.id}` : (i = `https://play.google.com/store/apps/details?id=${n.android.name}`, r = !1)) : r = i.startsWith("https://apps.apple.com"), e.onclick = () => {
    _("n2i_cta_click"), config.cta.mode == "ad-network" && window.redirectCTAAdNetwork ? redirectCTAAdNetwork() : hf(i, config.cta.fallbackUrl);
  }, r ? document.getElementById("n2i-cta-apple-store-img").classList.remove("hidden") : document.getElementById("n2i-cta-google-store-img").classList.remove("hidden");
  const o = document.getElementById("n2i-cta-app-logo");
  o.src = n.logo;
  const s = document.getElementById("n2i-cta-app-name");
  s.innerHTML = n.name.replace(/\n/g, "</br>");
  const a = document.getElementById("n2i-cta-app-publisher");
  a.textContent = n.publisher, n.gradient ? e.style.background = `linear-gradient(${n.gradient.from}, ${n.gradient.to})` : n.background && (e.style.background = n.background);
}
function sA() {
  config.tutorial.enabled && addEventListener(config.tutorial.startEvent, function() {
    const e = document.getElementById("n2i"), t = ["touchstart", "mousedown"], n = [...config.tutorial.steps];
    let i, r = 0;
    function o(s) {
      if (Date.now() < r) {
        s.stopImmediatePropagation();
        return;
      }
      if (i && Is(s, i)) return;
      const c = n.shift();
      if (!c) {
        for (const u of t)
          e.removeEventListener(u, o, !0);
        mi();
        return;
      }
      c.restrict ? (setTimeout(() => {
        as(c.pointer);
      }, c.restrict * 1e3), mi(), r = Date.now() + c.restrict * 1e3) : as(c.pointer), i = c.pointer;
    }
    for (const s of t)
      e.addEventListener(s, o, !0);
    o();
  }, { once: !0 });
}
const or = "n2i_init_start";
addEventListener(or, () => {
  config.postMessage.includes(or) && mt(or);
  for (const e of config.postMessage)
    addEventListener(e, () => {
      mt(e);
    });
  for (const e of config.postMessage2)
    addEventListener(e, (t) => {
      setTimeout(function() {
        var i, r, o;
        const n = {
          type: t.type,
          detail: t.detail
        };
        mt(n), window.n2iWebView && n2iWebView.onEvent(t.type, typeof t.detail == "object" ? JSON.stringify(t.detail) : t.detail), (o = (r = (i = window.webkit) == null ? void 0 : i.messageHandlers) == null ? void 0 : r.n2iWebView) != null && o.postMessage && webkit.messageHandlers.n2iWebView.postMessage(JSON.stringify({
          type: "event",
          data: n
        }));
      });
    });
});
const yc = "n2i_init_end";
addEventListener(yc, (e) => {
  var n, i;
  (i = (n = config.sendEvent) == null ? void 0 : n.common) != null && i.includes(yc) && Gt(e.type, {
    value: e.detail
  });
  let t = /* @__PURE__ */ new Set();
  for (const [r, o] of Object.entries(config.sendEvent))
    for (const s of o)
      t.add(s);
  for (const r of Array.from(t))
    addEventListener(r, (o) => {
      Gt(o.type, {
        value: o.detail
      });
    });
  if (config.heartbeat.enabled) {
    let r = 0, o = 0, s = 0, a = 0, c, u, d = 0, l = 0;
    addEventListener("mousedown", () => {
      r += 1, c != null || (c = Date.now());
    }), addEventListener("touchstart", (f) => {
      o += f.changedTouches.length, u != null || (u = Date.now());
    }), addEventListener("mouseup", (f) => {
      f.buttons == 0 && (d += c ? Date.now() - c : 0, c = void 0);
    }), addEventListener("touchend", (f) => {
      f.touches.length == 0 && (l += u ? Date.now() - u : 0, u = void 0);
    }), addEventListener("n2i_pip3d_frame", () => {
      s += 1;
    }), addEventListener("n2i_sendevent_failed", () => {
      a += 1;
    });
    let g = setInterval(() => {
      Gt("n2i_heartbeat", {
        value: {
          clicks: r,
          touches: o,
          frames: s,
          sendEventFailed: a,
          visibility: document.visibilityState,
          clicksCumulatedDuration: d + (c ? Date.now() - c : 0),
          touchesCumulatedDuration: l + (u ? Date.now() - u : 0)
        }
      });
    }, config.heartbeat.interval);
    addEventListener("n2i_disconnected", () => {
      setTimeout(() => {
        clearInterval(g);
      }, config.heartbeat.lastBreath);
    });
  }
});
const Ac = "n2i_init_start";
addEventListener(Ac, () => {
  if (config.aliveStartEvent != "") {
    let e = function() {
      setInterval(() => {
        mt("n2i_alive");
      }, config.aliveInterval);
    };
    config.aliveStartEvent == Ac ? e() : addEventListener(config.aliveStartEvent, () => {
      e();
    });
  }
});
var wc = {}, sr, Ec;
function k() {
  if (Ec) return sr;
  Ec = 1;
  var e = function(t) {
    return t && t.Math == Math && t;
  };
  return sr = // eslint-disable-next-line es/no-global-this -- safe
  e(typeof globalThis == "object" && globalThis) || e(typeof window == "object" && window) || // eslint-disable-next-line no-restricted-globals -- safe
  e(typeof self == "object" && self) || e(typeof ra == "object" && ra) || // eslint-disable-next-line no-new-func -- fallback
  /* @__PURE__ */ function() {
    return this;
  }() || Function("return this")(), sr;
}
var ar = {}, cr, Cc;
function De() {
  return Cc || (Cc = 1, cr = function(e) {
    try {
      return !!e();
    } catch (t) {
      return !0;
    }
  }), cr;
}
var ur, Tc;
function Lt() {
  if (Tc) return ur;
  Tc = 1;
  var e = De();
  return ur = !e(function() {
    return Object.defineProperty({}, 1, { get: function() {
      return 7;
    } })[1] != 7;
  }), ur;
}
var dr, _c;
function Ys() {
  if (_c) return dr;
  _c = 1;
  var e = De();
  return dr = !e(function() {
    var t = function() {
    }.bind();
    return typeof t != "function" || t.hasOwnProperty("prototype");
  }), dr;
}
var lr, vc;
function rt() {
  if (vc) return lr;
  vc = 1;
  var e = Ys(), t = Function.prototype.call;
  return lr = e ? t.bind(t) : function() {
    return t.apply(t, arguments);
  }, lr;
}
var fr = {}, Nc;
function aA() {
  if (Nc) return fr;
  Nc = 1;
  var e = {}.propertyIsEnumerable, t = Object.getOwnPropertyDescriptor, n = t && !e.call({ 1: 2 }, 1);
  return fr.f = n ? function(r) {
    var o = t(this, r);
    return !!o && o.enumerable;
  } : e, fr;
}
var gr, Lc;
function mf() {
  return Lc || (Lc = 1, gr = function(e, t) {
    return {
      enumerable: !(e & 1),
      configurable: !(e & 2),
      writable: !(e & 4),
      value: t
    };
  }), gr;
}
var pr, Dc;
function fe() {
  if (Dc) return pr;
  Dc = 1;
  var e = Ys(), t = Function.prototype, n = t.bind, i = t.call, r = e && n.bind(i, i);
  return pr = e ? function(o) {
    return o && r(o);
  } : function(o) {
    return o && function() {
      return i.apply(o, arguments);
    };
  }, pr;
}
var hr, bc;
function If() {
  if (bc) return hr;
  bc = 1;
  var e = fe(), t = e({}.toString), n = e("".slice);
  return hr = function(i) {
    return n(t(i), 8, -1);
  }, hr;
}
var mr, Sc;
function cA() {
  if (Sc) return mr;
  Sc = 1;
  var e = k(), t = fe(), n = De(), i = If(), r = e.Object, o = t("".split);
  return mr = n(function() {
    return !r("z").propertyIsEnumerable(0);
  }) ? function(s) {
    return i(s) == "String" ? o(s, "") : r(s);
  } : r, mr;
}
var Ir, jc;
function Mf() {
  if (jc) return Ir;
  jc = 1;
  var e = k(), t = e.TypeError;
  return Ir = function(n) {
    if (n == null) throw t("Can't call method on " + n);
    return n;
  }, Ir;
}
var Mr, Oc;
function Bs() {
  if (Oc) return Mr;
  Oc = 1;
  var e = cA(), t = Mf();
  return Mr = function(n) {
    return e(t(n));
  }, Mr;
}
var yr, kc;
function ce() {
  return kc || (kc = 1, yr = function(e) {
    return typeof e == "function";
  }), yr;
}
var Ar, xc;
function Dt() {
  if (xc) return Ar;
  xc = 1;
  var e = ce();
  return Ar = function(t) {
    return typeof t == "object" ? t !== null : e(t);
  }, Ar;
}
var wr, zc;
function yn() {
  if (zc) return wr;
  zc = 1;
  var e = k(), t = ce(), n = function(i) {
    return t(i) ? i : void 0;
  };
  return wr = function(i, r) {
    return arguments.length < 2 ? n(e[i]) : e[i] && e[i][r];
  }, wr;
}
var Er, Rc;
function yf() {
  if (Rc) return Er;
  Rc = 1;
  var e = fe();
  return Er = e({}.isPrototypeOf), Er;
}
var Cr, Pc;
function uA() {
  if (Pc) return Cr;
  Pc = 1;
  var e = yn();
  return Cr = e("navigator", "userAgent") || "", Cr;
}
var Tr, Uc;
function dA() {
  if (Uc) return Tr;
  Uc = 1;
  var e = k(), t = uA(), n = e.process, i = e.Deno, r = n && n.versions || i && i.version, o = r && r.v8, s, a;
  return o && (s = o.split("."), a = s[0] > 0 && s[0] < 4 ? 1 : +(s[0] + s[1])), !a && t && (s = t.match(/Edge\/(\d+)/), (!s || s[1] >= 74) && (s = t.match(/Chrome\/(\d+)/), s && (a = +s[1]))), Tr = a, Tr;
}
var _r, Yc;
function Af() {
  if (Yc) return _r;
  Yc = 1;
  var e = dA(), t = De();
  return _r = !!Object.getOwnPropertySymbols && !t(function() {
    var n = Symbol();
    return !String(n) || !(Object(n) instanceof Symbol) || // Chrome 38-40 symbols are not inherited from DOM collections prototypes to instances
    !Symbol.sham && e && e < 41;
  }), _r;
}
var vr, Bc;
function wf() {
  if (Bc) return vr;
  Bc = 1;
  var e = Af();
  return vr = e && !Symbol.sham && typeof Symbol.iterator == "symbol", vr;
}
var Nr, Qc;
function Ef() {
  if (Qc) return Nr;
  Qc = 1;
  var e = k(), t = yn(), n = ce(), i = yf(), r = wf(), o = e.Object;
  return Nr = r ? function(s) {
    return typeof s == "symbol";
  } : function(s) {
    var a = t("Symbol");
    return n(a) && i(a.prototype, o(s));
  }, Nr;
}
var Lr, $c;
function Yi() {
  if ($c) return Lr;
  $c = 1;
  var e = k(), t = e.String;
  return Lr = function(n) {
    try {
      return t(n);
    } catch (i) {
      return "Object";
    }
  }, Lr;
}
var Dr, Fc;
function An() {
  if (Fc) return Dr;
  Fc = 1;
  var e = k(), t = ce(), n = Yi(), i = e.TypeError;
  return Dr = function(r) {
    if (t(r)) return r;
    throw i(n(r) + " is not a function");
  }, Dr;
}
var br, Gc;
function Qs() {
  if (Gc) return br;
  Gc = 1;
  var e = An();
  return br = function(t, n) {
    var i = t[n];
    return i == null ? void 0 : e(i);
  }, br;
}
var Sr, Hc;
function lA() {
  if (Hc) return Sr;
  Hc = 1;
  var e = k(), t = rt(), n = ce(), i = Dt(), r = e.TypeError;
  return Sr = function(o, s) {
    var a, c;
    if (s === "string" && n(a = o.toString) && !i(c = t(a, o)) || n(a = o.valueOf) && !i(c = t(a, o)) || s !== "string" && n(a = o.toString) && !i(c = t(a, o))) return c;
    throw r("Can't convert object to primitive value");
  }, Sr;
}
var jr = { exports: {} }, Or, Wc;
function Cf() {
  return Wc || (Wc = 1, Or = !1), Or;
}
var kr, Zc;
function $s() {
  if (Zc) return kr;
  Zc = 1;
  var e = k(), t = Object.defineProperty;
  return kr = function(n, i) {
    try {
      t(e, n, { value: i, configurable: !0, writable: !0 });
    } catch (r) {
      e[n] = i;
    }
    return i;
  }, kr;
}
var xr, qc;
function Fs() {
  if (qc) return xr;
  qc = 1;
  var e = k(), t = $s(), n = "__core-js_shared__", i = e[n] || t(n, {});
  return xr = i, xr;
}
var Xc;
function Tf() {
  if (Xc) return jr.exports;
  Xc = 1;
  var e = Cf(), t = Fs();
  return (jr.exports = function(n, i) {
    return t[n] || (t[n] = i !== void 0 ? i : {});
  })("versions", []).push({
    version: "3.21.0",
    mode: e ? "pure" : "global",
    copyright: "© 2014-2022 Denis Pushkarev (zloirock.ru)",
    license: "https://github.com/zloirock/core-js/blob/v3.21.0/LICENSE",
    source: "https://github.com/zloirock/core-js"
  }), jr.exports;
}
var zr, Jc;
function fA() {
  if (Jc) return zr;
  Jc = 1;
  var e = k(), t = Mf(), n = e.Object;
  return zr = function(i) {
    return n(t(i));
  }, zr;
}
var Rr, Vc;
function ot() {
  if (Vc) return Rr;
  Vc = 1;
  var e = fe(), t = fA(), n = e({}.hasOwnProperty);
  return Rr = Object.hasOwn || function(r, o) {
    return n(t(r), o);
  }, Rr;
}
var Pr, Kc;
function _f() {
  if (Kc) return Pr;
  Kc = 1;
  var e = fe(), t = 0, n = Math.random(), i = e(1 .toString);
  return Pr = function(r) {
    return "Symbol(" + (r === void 0 ? "" : r) + ")_" + i(++t + n, 36);
  }, Pr;
}
var Ur, eu;
function bt() {
  if (eu) return Ur;
  eu = 1;
  var e = k(), t = Tf(), n = ot(), i = _f(), r = Af(), o = wf(), s = t("wks"), a = e.Symbol, c = a && a.for, u = o ? a : a && a.withoutSetter || i;
  return Ur = function(d) {
    if (!n(s, d) || !(r || typeof s[d] == "string")) {
      var l = "Symbol." + d;
      r && n(a, d) ? s[d] = a[d] : o && c ? s[d] = c(l) : s[d] = u(l);
    }
    return s[d];
  }, Ur;
}
var Yr, tu;
function gA() {
  if (tu) return Yr;
  tu = 1;
  var e = k(), t = rt(), n = Dt(), i = Ef(), r = Qs(), o = lA(), s = bt(), a = e.TypeError, c = s("toPrimitive");
  return Yr = function(u, d) {
    if (!n(u) || i(u)) return u;
    var l = r(u, c), g;
    if (l) {
      if (d === void 0 && (d = "default"), g = t(l, u, d), !n(g) || i(g)) return g;
      throw a("Can't convert object to primitive value");
    }
    return d === void 0 && (d = "number"), o(u, d);
  }, Yr;
}
var Br, nu;
function vf() {
  if (nu) return Br;
  nu = 1;
  var e = gA(), t = Ef();
  return Br = function(n) {
    var i = e(n, "string");
    return t(i) ? i : i + "";
  }, Br;
}
var Qr, iu;
function pA() {
  if (iu) return Qr;
  iu = 1;
  var e = k(), t = Dt(), n = e.document, i = t(n) && t(n.createElement);
  return Qr = function(r) {
    return i ? n.createElement(r) : {};
  }, Qr;
}
var $r, ru;
function Nf() {
  if (ru) return $r;
  ru = 1;
  var e = Lt(), t = De(), n = pA();
  return $r = !e && !t(function() {
    return Object.defineProperty(n("div"), "a", {
      get: function() {
        return 7;
      }
    }).a != 7;
  }), $r;
}
var ou;
function Lf() {
  if (ou) return ar;
  ou = 1;
  var e = Lt(), t = rt(), n = aA(), i = mf(), r = Bs(), o = vf(), s = ot(), a = Nf(), c = Object.getOwnPropertyDescriptor;
  return ar.f = e ? c : function(d, l) {
    if (d = r(d), l = o(l), a) try {
      return c(d, l);
    } catch (g) {
    }
    if (s(d, l)) return i(!t(n.f, d, l), d[l]);
  }, ar;
}
var Fr = {}, Gr, su;
function hA() {
  if (su) return Gr;
  su = 1;
  var e = Lt(), t = De();
  return Gr = e && t(function() {
    return Object.defineProperty(function() {
    }, "prototype", {
      value: 42,
      writable: !1
    }).prototype != 42;
  }), Gr;
}
var Hr, au;
function st() {
  if (au) return Hr;
  au = 1;
  var e = k(), t = Dt(), n = e.String, i = e.TypeError;
  return Hr = function(r) {
    if (t(r)) return r;
    throw i(n(r) + " is not an object");
  }, Hr;
}
var cu;
function Df() {
  if (cu) return Fr;
  cu = 1;
  var e = k(), t = Lt(), n = Nf(), i = hA(), r = st(), o = vf(), s = e.TypeError, a = Object.defineProperty, c = Object.getOwnPropertyDescriptor, u = "enumerable", d = "configurable", l = "writable";
  return Fr.f = t ? i ? function(f, h, m) {
    if (r(f), h = o(h), r(m), typeof f == "function" && h === "prototype" && "value" in m && l in m && !m[l]) {
      var M = c(f, h);
      M && M[l] && (f[h] = m.value, m = {
        configurable: d in m ? m[d] : M[d],
        enumerable: u in m ? m[u] : M[u],
        writable: !1
      });
    }
    return a(f, h, m);
  } : a : function(f, h, m) {
    if (r(f), h = o(h), r(m), n) try {
      return a(f, h, m);
    } catch (M) {
    }
    if ("get" in m || "set" in m) throw s("Accessors not supported");
    return "value" in m && (f[h] = m.value), f;
  }, Fr;
}
var Wr, uu;
function Gs() {
  if (uu) return Wr;
  uu = 1;
  var e = Lt(), t = Df(), n = mf();
  return Wr = e ? function(i, r, o) {
    return t.f(i, r, n(1, o));
  } : function(i, r, o) {
    return i[r] = o, i;
  }, Wr;
}
var Zr = { exports: {} }, qr, du;
function Hs() {
  if (du) return qr;
  du = 1;
  var e = fe(), t = ce(), n = Fs(), i = e(Function.toString);
  return t(n.inspectSource) || (n.inspectSource = function(r) {
    return i(r);
  }), qr = n.inspectSource, qr;
}
var Xr, lu;
function mA() {
  if (lu) return Xr;
  lu = 1;
  var e = k(), t = ce(), n = Hs(), i = e.WeakMap;
  return Xr = t(i) && /native code/.test(n(i)), Xr;
}
var Jr, fu;
function IA() {
  if (fu) return Jr;
  fu = 1;
  var e = Tf(), t = _f(), n = e("keys");
  return Jr = function(i) {
    return n[i] || (n[i] = t(i));
  }, Jr;
}
var Vr, gu;
function bf() {
  return gu || (gu = 1, Vr = {}), Vr;
}
var Kr, pu;
function MA() {
  if (pu) return Kr;
  pu = 1;
  var e = mA(), t = k(), n = fe(), i = Dt(), r = Gs(), o = ot(), s = Fs(), a = IA(), c = bf(), u = "Object already initialized", d = t.TypeError, l = t.WeakMap, g, f, h, m = function(T) {
    return h(T) ? f(T) : g(T, {});
  }, M = function(T) {
    return function(b) {
      var O;
      if (!i(b) || (O = f(b)).type !== T)
        throw d("Incompatible receiver, " + T + " required");
      return O;
    };
  };
  if (e || s.state) {
    var I = s.state || (s.state = new l()), y = n(I.get), w = n(I.has), v = n(I.set);
    g = function(T, b) {
      if (w(I, T)) throw new d(u);
      return b.facade = T, v(I, T, b), b;
    }, f = function(T) {
      return y(I, T) || {};
    }, h = function(T) {
      return w(I, T);
    };
  } else {
    var N = a("state");
    c[N] = !0, g = function(T, b) {
      if (o(T, N)) throw new d(u);
      return b.facade = T, r(T, N, b), b;
    }, f = function(T) {
      return o(T, N) ? T[N] : {};
    }, h = function(T) {
      return o(T, N);
    };
  }
  return Kr = {
    set: g,
    get: f,
    has: h,
    enforce: m,
    getterFor: M
  }, Kr;
}
var eo, hu;
function yA() {
  if (hu) return eo;
  hu = 1;
  var e = Lt(), t = ot(), n = Function.prototype, i = e && Object.getOwnPropertyDescriptor, r = t(n, "name"), o = r && function() {
  }.name === "something", s = r && (!e || e && i(n, "name").configurable);
  return eo = {
    EXISTS: r,
    PROPER: o,
    CONFIGURABLE: s
  }, eo;
}
var mu;
function Sf() {
  if (mu) return Zr.exports;
  mu = 1;
  var e = k(), t = ce(), n = ot(), i = Gs(), r = $s(), o = Hs(), s = MA(), a = yA().CONFIGURABLE, c = s.get, u = s.enforce, d = String(String).split("String");
  return (Zr.exports = function(l, g, f, h) {
    var m = h ? !!h.unsafe : !1, M = h ? !!h.enumerable : !1, I = h ? !!h.noTargetGet : !1, y = h && h.name !== void 0 ? h.name : g, w;
    if (t(f) && (String(y).slice(0, 7) === "Symbol(" && (y = "[" + String(y).replace(/^Symbol\(([^)]*)\)/, "$1") + "]"), (!n(f, "name") || a && f.name !== y) && i(f, "name", y), w = u(f), w.source || (w.source = d.join(typeof y == "string" ? y : ""))), l === e) {
      M ? l[g] = f : r(g, f);
      return;
    } else m ? !I && l[g] && (M = !0) : delete l[g];
    M ? l[g] = f : i(l, g, f);
  })(Function.prototype, "toString", function() {
    return t(this) && c(this).source || o(this);
  }), Zr.exports;
}
var to = {}, no, Iu;
function jf() {
  if (Iu) return no;
  Iu = 1;
  var e = Math.ceil, t = Math.floor;
  return no = function(n) {
    var i = +n;
    return i !== i || i === 0 ? 0 : (i > 0 ? t : e)(i);
  }, no;
}
var io, Mu;
function AA() {
  if (Mu) return io;
  Mu = 1;
  var e = jf(), t = Math.max, n = Math.min;
  return io = function(i, r) {
    var o = e(i);
    return o < 0 ? t(o + r, 0) : n(o, r);
  }, io;
}
var ro, yu;
function wA() {
  if (yu) return ro;
  yu = 1;
  var e = jf(), t = Math.min;
  return ro = function(n) {
    return n > 0 ? t(e(n), 9007199254740991) : 0;
  }, ro;
}
var oo, Au;
function Of() {
  if (Au) return oo;
  Au = 1;
  var e = wA();
  return oo = function(t) {
    return e(t.length);
  }, oo;
}
var so, wu;
function EA() {
  if (wu) return so;
  wu = 1;
  var e = Bs(), t = AA(), n = Of(), i = function(r) {
    return function(o, s, a) {
      var c = e(o), u = n(c), d = t(a, u), l;
      if (r && s != s) {
        for (; u > d; )
          if (l = c[d++], l != l) return !0;
      } else for (; u > d; d++)
        if ((r || d in c) && c[d] === s) return r || d || 0;
      return !r && -1;
    };
  };
  return so = {
    // `Array.prototype.includes` method
    // https://tc39.es/ecma262/#sec-array.prototype.includes
    includes: i(!0),
    // `Array.prototype.indexOf` method
    // https://tc39.es/ecma262/#sec-array.prototype.indexof
    indexOf: i(!1)
  }, so;
}
var ao, Eu;
function CA() {
  if (Eu) return ao;
  Eu = 1;
  var e = fe(), t = ot(), n = Bs(), i = EA().indexOf, r = bf(), o = e([].push);
  return ao = function(s, a) {
    var c = n(s), u = 0, d = [], l;
    for (l in c) !t(r, l) && t(c, l) && o(d, l);
    for (; a.length > u; ) t(c, l = a[u++]) && (~i(d, l) || o(d, l));
    return d;
  }, ao;
}
var co, Cu;
function TA() {
  return Cu || (Cu = 1, co = [
    "constructor",
    "hasOwnProperty",
    "isPrototypeOf",
    "propertyIsEnumerable",
    "toLocaleString",
    "toString",
    "valueOf"
  ]), co;
}
var Tu;
function _A() {
  if (Tu) return to;
  Tu = 1;
  var e = CA(), t = TA(), n = t.concat("length", "prototype");
  return to.f = Object.getOwnPropertyNames || function(r) {
    return e(r, n);
  }, to;
}
var uo = {}, _u;
function vA() {
  return _u || (_u = 1, uo.f = Object.getOwnPropertySymbols), uo;
}
var lo, vu;
function NA() {
  if (vu) return lo;
  vu = 1;
  var e = yn(), t = fe(), n = _A(), i = vA(), r = st(), o = t([].concat);
  return lo = e("Reflect", "ownKeys") || function(a) {
    var c = n.f(r(a)), u = i.f;
    return u ? o(c, u(a)) : c;
  }, lo;
}
var fo, Nu;
function LA() {
  if (Nu) return fo;
  Nu = 1;
  var e = ot(), t = NA(), n = Lf(), i = Df();
  return fo = function(r, o, s) {
    for (var a = t(o), c = i.f, u = n.f, d = 0; d < a.length; d++) {
      var l = a[d];
      !e(r, l) && !(s && e(s, l)) && c(r, l, u(o, l));
    }
  }, fo;
}
var go, Lu;
function DA() {
  if (Lu) return go;
  Lu = 1;
  var e = De(), t = ce(), n = /#|\.prototype\./, i = function(c, u) {
    var d = o[r(c)];
    return d == a ? !0 : d == s ? !1 : t(u) ? e(u) : !!u;
  }, r = i.normalize = function(c) {
    return String(c).replace(n, ".").toLowerCase();
  }, o = i.data = {}, s = i.NATIVE = "N", a = i.POLYFILL = "P";
  return go = i, go;
}
var po, Du;
function kf() {
  if (Du) return po;
  Du = 1;
  var e = k(), t = Lf().f, n = Gs(), i = Sf(), r = $s(), o = LA(), s = DA();
  return po = function(a, c) {
    var u = a.target, d = a.global, l = a.stat, g, f, h, m, M, I;
    if (d ? f = e : l ? f = e[u] || r(u, {}) : f = (e[u] || {}).prototype, f) for (h in c) {
      if (M = c[h], a.noTargetGet ? (I = t(f, h), m = I && I.value) : m = f[h], g = s(d ? h : u + (l ? "." : "#") + h, a.forced), !g && m !== void 0) {
        if (typeof M == typeof m) continue;
        o(M, m);
      }
      (a.sham || m && m.sham) && n(M, "sham", !0), i(f, h, M, a);
    }
  }, po;
}
var ho = {}, bu;
function xf() {
  if (bu) return ho;
  bu = 1;
  var e = An(), t = function(n) {
    var i, r;
    this.promise = new n(function(o, s) {
      if (i !== void 0 || r !== void 0) throw TypeError("Bad Promise constructor");
      i = o, r = s;
    }), this.resolve = e(i), this.reject = e(r);
  };
  return ho.f = function(n) {
    return new t(n);
  }, ho;
}
var mo, Su;
function bA() {
  return Su || (Su = 1, mo = function(e) {
    try {
      return { error: !1, value: e() };
    } catch (t) {
      return { error: !0, value: t };
    }
  }), mo;
}
var Io, ju;
function SA() {
  if (ju) return Io;
  ju = 1;
  var e = fe(), t = An(), n = Ys(), i = e(e.bind);
  return Io = function(r, o) {
    return t(r), o === void 0 ? r : n ? i(r, o) : function() {
      return r.apply(o, arguments);
    };
  }, Io;
}
var Mo, Ou;
function zf() {
  return Ou || (Ou = 1, Mo = {}), Mo;
}
var yo, ku;
function jA() {
  if (ku) return yo;
  ku = 1;
  var e = bt(), t = zf(), n = e("iterator"), i = Array.prototype;
  return yo = function(r) {
    return r !== void 0 && (t.Array === r || i[n] === r);
  }, yo;
}
var Ao, xu;
function OA() {
  if (xu) return Ao;
  xu = 1;
  var e = bt(), t = e("toStringTag"), n = {};
  return n[t] = "z", Ao = String(n) === "[object z]", Ao;
}
var wo, zu;
function Rf() {
  if (zu) return wo;
  zu = 1;
  var e = k(), t = OA(), n = ce(), i = If(), r = bt(), o = r("toStringTag"), s = e.Object, a = i(/* @__PURE__ */ function() {
    return arguments;
  }()) == "Arguments", c = function(u, d) {
    try {
      return u[d];
    } catch (l) {
    }
  };
  return wo = t ? i : function(u) {
    var d, l, g;
    return u === void 0 ? "Undefined" : u === null ? "Null" : typeof (l = c(d = s(u), o)) == "string" ? l : a ? i(d) : (g = i(d)) == "Object" && n(d.callee) ? "Arguments" : g;
  }, wo;
}
var Eo, Ru;
function Pf() {
  if (Ru) return Eo;
  Ru = 1;
  var e = Rf(), t = Qs(), n = zf(), i = bt(), r = i("iterator");
  return Eo = function(o) {
    if (o != null) return t(o, r) || t(o, "@@iterator") || n[e(o)];
  }, Eo;
}
var Co, Pu;
function kA() {
  if (Pu) return Co;
  Pu = 1;
  var e = k(), t = rt(), n = An(), i = st(), r = Yi(), o = Pf(), s = e.TypeError;
  return Co = function(a, c) {
    var u = arguments.length < 2 ? o(a) : c;
    if (n(u)) return i(t(u, a));
    throw s(r(a) + " is not iterable");
  }, Co;
}
var To, Uu;
function xA() {
  if (Uu) return To;
  Uu = 1;
  var e = rt(), t = st(), n = Qs();
  return To = function(i, r, o) {
    var s, a;
    t(i);
    try {
      if (s = n(i, "return"), !s) {
        if (r === "throw") throw o;
        return o;
      }
      s = e(s, i);
    } catch (c) {
      a = !0, s = c;
    }
    if (r === "throw") throw o;
    if (a) throw s;
    return t(s), o;
  }, To;
}
var _o, Yu;
function zA() {
  if (Yu) return _o;
  Yu = 1;
  var e = k(), t = SA(), n = rt(), i = st(), r = Yi(), o = jA(), s = Of(), a = yf(), c = kA(), u = Pf(), d = xA(), l = e.TypeError, g = function(h, m) {
    this.stopped = h, this.result = m;
  }, f = g.prototype;
  return _o = function(h, m, M) {
    var I = M && M.that, y = !!(M && M.AS_ENTRIES), w = !!(M && M.IS_ITERATOR), v = !!(M && M.INTERRUPTED), N = t(m, I), T, b, O, z, B, be, Ye, St = function(te) {
      return T && d(T, "normal", te), new g(!0, te);
    }, jt = function(te) {
      return y ? (i(te), v ? N(te[0], te[1], St) : N(te[0], te[1])) : v ? N(te, St) : N(te);
    };
    if (w)
      T = h;
    else {
      if (b = u(h), !b) throw l(r(h) + " is not iterable");
      if (o(b)) {
        for (O = 0, z = s(h); z > O; O++)
          if (B = jt(h[O]), B && a(f, B)) return B;
        return new g(!1);
      }
      T = c(h, b);
    }
    for (be = T.next; !(Ye = n(be, T)).done; ) {
      try {
        B = jt(Ye.value);
      } catch (te) {
        d(T, "throw", te);
      }
      if (typeof B == "object" && B && a(f, B)) return B;
    }
    return new g(!1);
  }, _o;
}
var Bu;
function RA() {
  if (Bu) return wc;
  Bu = 1;
  var e = kf(), t = rt(), n = An(), i = xf(), r = bA(), o = zA();
  return e({ target: "Promise", stat: !0 }, {
    allSettled: function(a) {
      var c = this, u = i.f(c), d = u.resolve, l = u.reject, g = r(function() {
        var f = n(c.resolve), h = [], m = 0, M = 1;
        o(a, function(I) {
          var y = m++, w = !1;
          M++, t(f, c, I).then(function(v) {
            w || (w = !0, h[y] = { status: "fulfilled", value: v }, --M || d(h));
          }, function(v) {
            w || (w = !0, h[y] = { status: "rejected", reason: v }, --M || d(h));
          });
        }), --M || d(h);
      });
      return g.error && l(g.value), u.promise;
    }
  }), wc;
}
RA();
var Qu = {}, vo, $u;
function PA() {
  if ($u) return vo;
  $u = 1;
  var e = k();
  return vo = e.Promise, vo;
}
var No, Fu;
function UA() {
  if (Fu) return No;
  Fu = 1;
  var e = fe(), t = De(), n = ce(), i = Rf(), r = yn(), o = Hs(), s = function() {
  }, a = [], c = r("Reflect", "construct"), u = /^\s*(?:class|function)\b/, d = e(u.exec), l = !u.exec(s), g = function(m) {
    if (!n(m)) return !1;
    try {
      return c(s, a, m), !0;
    } catch (M) {
      return !1;
    }
  }, f = function(m) {
    if (!n(m)) return !1;
    switch (i(m)) {
      case "AsyncFunction":
      case "GeneratorFunction":
      case "AsyncGeneratorFunction":
        return !1;
    }
    try {
      return l || !!d(u, o(m));
    } catch (M) {
      return !0;
    }
  };
  return f.sham = !0, No = !c || t(function() {
    var h;
    return g(g.call) || !g(Object) || !g(function() {
      h = !0;
    }) || h;
  }) ? f : g, No;
}
var Lo, Gu;
function YA() {
  if (Gu) return Lo;
  Gu = 1;
  var e = k(), t = UA(), n = Yi(), i = e.TypeError;
  return Lo = function(r) {
    if (t(r)) return r;
    throw i(n(r) + " is not a constructor");
  }, Lo;
}
var Do, Hu;
function BA() {
  if (Hu) return Do;
  Hu = 1;
  var e = st(), t = YA(), n = bt(), i = n("species");
  return Do = function(r, o) {
    var s = e(r).constructor, a;
    return s === void 0 || (a = e(s)[i]) == null ? o : t(a);
  }, Do;
}
var bo, Wu;
function QA() {
  if (Wu) return bo;
  Wu = 1;
  var e = st(), t = Dt(), n = xf();
  return bo = function(i, r) {
    if (e(i), t(r) && r.constructor === i) return r;
    var o = n.f(i), s = o.resolve;
    return s(r), o.promise;
  }, bo;
}
var Zu;
function $A() {
  if (Zu) return Qu;
  Zu = 1;
  var e = kf(), t = Cf(), n = PA(), i = De(), r = yn(), o = ce(), s = BA(), a = QA(), c = Sf(), u = !!n && i(function() {
    n.prototype.finally.call({ then: function() {
    } }, function() {
    });
  });
  if (e({ target: "Promise", proto: !0, real: !0, forced: u }, {
    finally: function(l) {
      var g = s(this, r("Promise")), f = o(l);
      return this.then(
        f ? function(h) {
          return a(g, l()).then(function() {
            return h;
          });
        } : l,
        f ? function(h) {
          return a(g, l()).then(function() {
            throw h;
          });
        } : l
      );
    }
  }), !t && o(n)) {
    var d = r("Promise").prototype.finally;
    n.prototype.finally !== d && c(n.prototype, "finally", d, { unsafe: !0 });
  }
  return Qu;
}
$A();
window.objectAssignDeep = re;
window.pip3dFrontendVersion = "3.25.0";
function we(e) {
  config.addons.find((t) => t === e) === void 0 && config.addons.push(e);
}
function FA(e) {
  const t = config.addons.findIndex((n) => n === e);
  t >= 0 && config.addons.splice(t, 1);
}
function GA(e) {
  config.styles.find((t) => t === e) === void 0 && config.styles.push(e);
}
let Ii = !1;
window.n2iDisplayMode = "browser";
function HA() {
  const e = [
    "browser",
    "fullscreen",
    "minimal-ui",
    "picture-in-picture",
    "standalone",
    "window-controls-overlay"
  ];
  for (const t of e)
    if (window.matchMedia(`(display-mode: ${t})`).matches) {
      n2iDisplayMode = t;
      break;
    }
  n2iDisplayMode != "browser" && (Ii = !0);
}
function WA() {
  dbg("query parameters", ei);
  const e = {}, t = sessionStorageImpersonator.getItem("query");
  if (t) {
    const n = JSON.parse(t);
    dbg("session parameters", n), re(e, n);
  }
  re(e, ei), dbg("final query parameters", e);
  for (const n in e) {
    const i = e[n];
    if (config[n] !== void 0 && config[n] !== null)
      switch (typeof config[n]) {
        case "boolean":
          switch (i) {
            case !0:
            case "true":
              config[n] = !0;
              continue;
            case !1:
            case "false":
              config[n] = !1;
              continue;
          }
          break;
        case "number":
          config[n] = Number(i);
          continue;
        case "object":
          if (Array.isArray(config[n]))
            config[n] = i.split(",");
          else {
            let r = i;
            try {
              r = JSON.parse(i);
            } catch (o) {
              err("Error while trying to parse value", i);
            }
            re(config[n], r);
          }
          continue;
      }
    switch (i) {
      case "null":
        config[n] = null;
        break;
      case "undefined":
        delete config[n];
        break;
      default:
        config[n] = e[n];
        break;
    }
  }
  config.clearUrlQuery ? (history.replaceState({}, "", location.href.split("?")[0]), sessionStorageImpersonator.setItem("query", JSON.stringify(e))) : sessionStorageImpersonator.removeItem("query");
}
function ZA() {
  var a, c, u, d, l;
  dbg("original config", config);
  const e = config[A.os];
  delete config.ios, delete config.android, dbg(`${A.os} os config`, e), re(config, e);
  const t = config[A.type];
  delete config.mobile, delete config.tablet, delete config.desktop, dbg(`${A.type} device config`, t), re(config, t);
  const n = Ii ? "pwa" : "browser", i = config[n];
  if (delete config.pwa, delete config.browser, dbg(`${n} web config`, i), re(config, i), Mc("pwa", Ii), tn) {
    const g = config.embed;
    delete config.embed, dbg("embed config", g), re(config, g);
  }
  if (Mc("embed", tn), WA(), !config.titleId && location.pathname != "/" && (config.titleId = location.pathname.match(/.*\//)[0].slice(1, -1)), config.titleIdFromPath === !0 && config.startApp === !0 && ((a = config.titleId) == null ? void 0 : a.length) > 0)
    config.startApp = (c = config.appByTitleId[config.titleId]) != null ? c : config.titleId;
  else if (config.startIntent) {
    let g = function(h) {
      return h.split("/")[0];
    };
    typeof config.startIntent == "string" && (config.startIntent = JSON.parse(config.startIntent));
    const f = config.startIntent.component;
    f && (config.startApp = g(f), info(`derived startApp=${config.startApp} from startIntent`));
  }
  config.costs && (config.graph = !0, config.infos = !0, config.deciles = !0);
  let r = config[config.titleId];
  !r && typeof config.startApp == "string" && (r = config[config.startApp]), r || (r = config[config.deeplinksApp]), dbg("app config", r), re(config, r);
  let s = (l = (d = (u = config.runnerConfig) != null ? u : config.titleId) != null ? d : config.deeplinksApp) != null ? l : config.startApp;
  if (config.customConfigKeyName) {
    const g = config[config.customConfigKeyName], f = config[g];
    delete config[g], dbg(`${g} custom config`, f), re(config, f), s = g;
  }
  for (const g of config.customConfigKeys) {
    const f = config[g];
    delete config[g], dbg(`${g} custom config`, f), re(config, f);
  }
  switch (config.campaignId && config.cta.mode != "ad-network" && (config.campaignId += `-${s}`), !window.TextDecoder || !window.TextEncoder ? we("text-encoding") : FA("text-encoding"), config.clickOnConnectX >= 0 && config.clickOnConnectY >= 0 && (config.clickOnConnect = !0, we("click-on-connect")), config.rootPath && !config.frontendRootPath && (config.frontendRootPath = config.rootPath), config.rootPath && !config.apiRootPath && (config.apiRootPath = config.rootPath), config.rootPath && !config.runnerRootPath && (config.runnerRootPath = config.rootPath), config.graph && (we("graph"), GA("graph")), config.facebook && we("facebook_login"), config.infos && we("infos"), config.googleTags && we("google"), config.speedtest.enabled && we("speedtest"), config.forwardLogs.enabled && we("forward-logs"), (config.a2hs || config.OneSignal.enabled) && (config.serviceWorker = !0), config.miniapps.enabled && we("miniapps"), config.adNetwork) {
    case null:
    case void 0:
    case "h5":
      break;
    case "crazygames":
      config.restorePackageBackupFromCache = !1;
    default:
      config.muteOnBlur = !0, config.noMutedImg = !0;
      break;
  }
  info("config", config);
}
let cs = !1;
function qA() {
  let e = document.getElementById("n2i");
  e || (e = document.createElement("div"), e.id = "n2i", document.body.appendChild(e));
  const t = function(I, y, ...w) {
    const v = ue(e, I, y, ...w), N = config.domStyles[y];
    if (N) {
      const T = {
        IMAGES_COMMON_BASE_URL: config.imagesCommonBaseUrl
      };
      for (let [b, O] of Object.entries(N)) {
        for (const [z, B] of Object.entries(T))
          O = O.replaceAll(z, B);
        v.style[b] = O;
      }
    }
    return v;
  }, n = t("audio", "audio", null, "Your browser does not support HTML5 audio");
  n.autoplay = !0, n.muted = !0;
  const i = t("img", "n2i-muted", ["n2i-hidden"]);
  config.noDynamicAssets || (i.src = (config.frontendRootPath || "") + "muted.png");
  const r = t("div", "n2i-message", ["n2i-hidden", "n2i-absolute"]), o = t("div", "n2i-reload", ["n2i-hidden", "n2i-absolute", "n2i-dark-transparent"]), s = ue(o, "div", "n2i-reload-button", null, config.reloadMessage);
  if (addEventListener("n2i_backend_request_container_start", () => {
    r.classList.add("n2i-hidden"), o.classList.add("n2i-hidden");
  }), s.onclick = Mi, config.offlineStream.enabled || config.tutorial.enabled) {
    const I = t("div", "n2i-pointer", ["n2i-centered"]), y = ue(I, "div", "n2i-pointer-hole", ["n2i-hidden"]), w = ue(y, "div"), v = ue(w, "img");
    v.src = Ag, addEventListener("n2i_canvas_resized", function(N) {
      const { width: T, height: b, scale: O } = N.detail;
      I.style.width = `${T / O}px`, I.style.height = `${b / O}px`, I.style.transform = `translate(-50%, -50%) scale(${O})`;
    });
  }
  if (config.countdown) {
    const I = t("div", "n2i-countdown", ["n2i-hidden"]);
    I.innerHTML = `
          <svg>
            <circle cx="50%" cy="50%" r="40%"/>
            <circle cx="50%" cy="50%" r="40%" pathLength="1" />
            <text x="50%" y="50%" font-weight="bold" text-anchor="middle" alignment-baseline="middle" dominant-baseline="middle">
              <tspan id="n2i-countdown-remaining" text-anchor="middle" alignment-baseline="middle" dominant-baseline="middle"></tspan>
            </text>
          </svg>
        `;
  }
  if (config.cta.enabled && t("div", "n2i-cta", ["n2i-hidden"]), config.networkQuality.enabled) {
    let I = function() {
      B = -1, z.classList.remove("n2i-blink"), z.style.removeProperty("animation-iteration-count");
    }, y = function(U) {
      for (let Be = 0; Be < St; Be += 1)
        jt[Be].style.display = U == Be ? "inherit" : "none";
    }, w = function(U) {
      y(U), z.classList.add("n2i-blink"), z.style.animationIterationCount = U ? "infinite" : B + 3;
    }, v = function(U) {
      U == 0 && config.networkQuality.keepVisible ? (y(U), I(), setTimeout(() => z.classList.add("n2i-not-transparent"))) : z.classList.contains("n2i-not-transparent") ? (z.classList.remove("n2i-not-transparent"), setTimeout(() => w(U), 1e3)) : w(U);
    }, N = function(U) {
      z.classList.remove("n2i-grayscale"), B == -1 ? v(U) : be = U, _("n2i_network_quality", U);
    }, T = function(U) {
      var Js, Vs, Ks;
      const [Be, Ae] = U.detail, Gi = (Ks = (Js = Ae == null ? void 0 : Ae.networkStatus) == null ? void 0 : Js.maxNetworkDelayMs) != null ? Ks : (Vs = Ae == null ? void 0 : Ae.networkStatus) == null ? void 0 : Vs.downJitterMs;
      if (Gi === void 0) return;
      const Ot = Gi <= config.networkQuality.goodThreshold ? 0 : Gi > config.networkQuality.badThreshold ? 2 : 1;
      Ot != Ye && (Ot > Ye && N(Ot), te(Ot), Ye = Ot);
    }, b = function() {
      z.classList.remove("n2i-hidden"), B = -1, config.networkQuality.keepVisible && (N(0), z.classList.add("n2i-grayed", "n2i-grayscale")), Ye = 0, Xs = setTimeout(function() {
        dbg("network quality animation grace perdiod over"), z.classList.remove("n2i-grayed", "n2i-grayscale"), addEventListener("n2i_status", T);
      }, config.networkQuality.gracePeriod);
    }, O = function() {
      clearTimeout(Xs), z.classList.add("n2i-hidden"), removeEventListener("n2i_status", T), be = void 0;
    };
    const z = t("div", "n2i-network-quality", ["n2i-hidden"]);
    let B, be, Ye;
    const St = 3, jt = [];
    for (let U = 0; U < St; U += 1) {
      const Be = ["n2i-network-quality-img"], Ae = jt[U] = ue(z, "img", void 0, Be);
      Ae.style.display = "none", Ae.src = (config.frontendRootPath || "") + `wifi${U}.png`;
    }
    z.addEventListener("animationiteration", () => {
      be !== void 0 && (v(be), be = void 0), B >= 0 && B++;
    }), z.addEventListener("animationstart", (U) => {
      B = 0;
    }), z.addEventListener("animationend", (U) => {
      I();
    });
    const te = an(N, config.networkQuality.throttleDelay);
    let Xs;
    addEventListener("n2i_ready", b), addEventListener("n2i_pip3d_disconnected", O);
  }
  if (config.footerStyle.height) {
    const I = t("div", "n2i-footer");
    for (const [y, w] of Object.entries(config.footerStyle))
      I.style[y] = w;
  }
  if (config.iframe.enabled) {
    const I = t("div", "n2i-iframe-header", ["n2i-hidden", "n2i-absolute"]);
    I.innerHTML = "&Cross;&nbsp;", I.onclick = () => n2iUnloadIframe("cross-click"), I.style.height = `${config.iframe.header.height}vh`;
    for (const [w, v] of Object.entries(config.iframe.header.style))
      I.style[w] = v;
    const y = "n2i-iframe";
    window.n2iLoadIframe = function(w, v = !1) {
      var T;
      const N = (T = document.getElementById(y)) != null ? T : t("iframe", y, ["n2i-hidden", "n2i-absolute"]);
      config.iframe.allow && N.setAttribute("allow", config.iframe.allow), N.style.top = v ? I.style.height : 0, N.style.height = v ? `${100 - config.iframe.header.height}vh` : "100%", N.onload = () => {
        var b;
        (b = N.src) != null && b.startsWith("http") && (info("iframe: url", N.src, "loaded"), N.classList.remove("n2i-hidden"), v && I.classList.remove("n2i-hidden"), Q("n2i_iframe_load", N.src), cs = !0);
      }, info(`iframe: load ${w}`), N.src = w, q("n2i_iframe_load", w), config.iframe.showBeforeLoaded && (N.classList.remove("n2i-hidden"), v && I.classList.remove("n2i-hidden"));
    }, window.n2iUnloadIframe = function(w = "unknown") {
      info(`iframe: unload (${w})`);
      const v = document.getElementById(y);
      v != null && (v.remove(), v.src = "about:blank", v.classList.add("n2i-hidden"), cs = !1, _("n2i_iframe_unload", w)), I.classList.add("n2i-hidden");
    }, config.iframe.closeOnDisconnected && addEventListener("n2i_pip3d_disconnected", () => {
      n2iUnloadIframe("disconnected");
    }), addEventListener("message", (w) => {
      var T;
      const v = (T = w.data) == null ? void 0 : T.callback;
      if (!v) return;
      if (!w.origin.match(location.origin)) {
        err("blocked message from origin", w.origin);
        return;
      }
      const N = v.href;
      if (!N) {
        err("badly formatted message", v);
        return;
      }
      dbg("callback result", N), _("n2i_callback", N);
    });
  }
  const a = t("div", "n2i-toast", ["n2i-absolute", "n2i-hidden", "n2i-hidden-fadeout"]);
  a.addEventListener("transitionend", (I) => {
    a.classList.add("n2i-hidden"), a.innerHTML = "";
    for (const y of a.style)
      a.style.removeProperty(y);
  }), t("canvas", "n2i-canvas", ["n2i-hidden", config.cropCanvas.enabled ? "n2i-absolute" : "n2i-centered"]), t("div", "n2i-player", ["n2i-centered", "n2i-landscape"]), t("mark", "n2i-statusBar", ["n2i-hidden"], " Pip3D "), t("div", "n2i-console", ["n2i-centered"]);
  const c = t("div", "n2i-spinner", ["n2i-dark-transparent"]);
  if (ue(c, "div"), config.splash && (c.classList.add("n2i-splash-visible"), t("div", "n2i-splash")), t("div", "n2i-rotator", ["n2i-hidden"]), t("div", "n2i-menu", ["n2i-hidden", "n2i-movable"]), config.dialog.enabled) {
    const I = t("div", "n2i-dialog", ["n2i-hidden", "n2i-centered"]);
    I.innerText = config.dialog.message;
    const y = ue(I, "div", "n2i-dialog-ok");
    y.innerText = config.dialog.buttonOk;
    const w = ue(I, "div", "n2i-dialog-cancel");
    w.innerText = config.dialog.buttonCancel, w.onclick = () => {
      delete y.onclick, I.classList.add("n2i-hidden");
    };
  }
  let u, d, l, g, f;
  function h(I, y) {
    g = Mt(), f = en(), u = I, I.moved = !1, d = y.clientX - parseInt(getComputedStyle(u).left), l = y.clientY - parseInt(getComputedStyle(u).top);
  }
  function m(I) {
    if (u === void 0) return !1;
    const y = u.getClientRects()[0], w = Math.max(0, Math.min(g - y.width, I.clientX - d)), v = Math.max(0, Math.min(f - y.height, I.clientY - l));
    return u.style.left = w + "px", u.style.top = v + "px", u.moved = !0, !0;
  }
  function M(I) {
    u = void 0;
  }
  addEventListener("n2i_assets_load_end", function() {
    document.querySelectorAll(".n2i-movable").forEach(function(I) {
      I.addEventListener("contextmenu", (y) => {
        y.preventDefault();
      }), I.addEventListener("mousedown", function(y) {
        y.button == 0 && h(I, y);
      }), I.addEventListener("touchstart", function(y) {
        h(I, y.changedTouches[0]);
      });
    }), document.addEventListener("mousemove", m), document.addEventListener("touchmove", function(I) {
      m(I.changedTouches[0]) && I.preventDefault();
    }, { passive: !1 }), addEventListener("mouseup", function(I) {
      I.button == 0 && M();
    }), document.addEventListener("touchend", function(I) {
      M(I.changedTouches[0]);
    });
  });
}
function XA() {
  const e = [];
  if (!config.noDynamicAssets) {
    const s = config.styles;
    for (const a of s) {
      dbg("import style", a);
      try {
        const c = [];
        if (q("n2i_style_" + a + "_init"), fa[a])
          for (const u of fa[a])
            c.push(Me("stylesheet", "text/css", u));
        else
          c.push(Me("stylesheet", "text/css", a + ".css"));
        e.push(Promise.all(c).then(function() {
          Q("n2i_style_" + a + "_init");
        }));
      } catch (c) {
        err("failed importing style", a), dispatchCustomEventFail("n2i_style_" + a + "_init"), ne(c);
      }
    }
  }
  const t = config.addons;
  for (const s of t) {
    dbg("import addon", s);
    try {
      const a = [];
      if (q("n2i_addon_" + s + "_init"), !config.noDynamicAssets)
        if (ga[s])
          for (const c of ga[s])
            a.push(Oe(c));
        else
          a.push(gt(`addons/${s}.js`).then((c) => {
            if (c.init) return c.init();
          }));
      e.push(
        Promise.all(a).then(function() {
          const c = window["n2i_addon_" + s + "_init"];
          if (c) return c();
        }).then(function() {
          Q("n2i_addon_" + s + "_init");
        })
      );
    } catch (a) {
      err("failed importing addon", s), dispatchCustomEventFail("n2i_addon_" + s + "_init"), ne(a);
    }
  }
  const n = config.player;
  if (n) {
    dbg("import player", n);
    try {
      const s = [];
      if (q("n2i_player_init"), pa[n])
        for (const a of pa[n])
          s.push(Oe(a));
      else
        s.push(gt(`player/${n}.js`).then((a) => {
          window.PLAYER = a.PLAYER;
        }));
      e.push(Promise.all(s).then(function() {
        window.PLAYER || (window.PLAYER = window["PLAYER_" + config.player.toUpperCase()].PLAYER), Q("n2i_player_init");
      }));
    } catch (s) {
      err("failed importing player", n), dispatchCustomEventFail("n2i_player_init"), ne(s);
    }
  }
  const i = config.backend;
  if (i) {
    dbg("import backend", i);
    try {
      const s = [];
      q("n2i_backend_init");
      const a = "BACKEND_" + i.toUpperCase();
      if (window[a] === void 0)
        if (ha[i])
          for (const c of ha[i])
            s.push(Oe(c));
        else
          s.push(gt(`backend/${i}.js`).then((c) => {
            window.BACKEND = c.BACKEND;
          }));
      e.push(Promise.all(s).then(function(c) {
        return window.BACKEND || (window.BACKEND = window[a].BACKEND), Promise.resolve(BACKEND.init()).then(function() {
          Q("n2i_backend_init");
        });
      }));
    } catch (s) {
      err("failed importing backend", i), dispatchCustomEventFail("n2i_backend_init"), ne(s);
    }
  }
  const r = config.adNetwork;
  if (r) {
    dbg("import ad network", r);
    try {
      const s = [];
      q("n2i_ad_network_init");
      const a = "AD_NETWORK_" + r.toUpperCase();
      if (window[a] === void 0)
        if (available_ad_networks[r])
          for (const c of available_ad_networks[r])
            s.push(Oe(c));
        else
          s.push(gt(`ad_network/${r}.js`).then((c) => {
            window.AD_NETWORK = c.AD_NETWORK;
          }));
      e.push(Promise.all(s).then(function() {
        return window.AD_NETWORK || (window.AD_NETWORK = window[a].AD_NETWORK), cn(() => AD_NETWORK.init(config.adClientId)).then(function() {
          Q("n2i_ad_network_init");
        }).catch((c) => {
          if (dispatchCustomEventFail("n2i_ad_network_init"), config.adNetworkLoadFatal)
            throw c;
        });
      }));
    } catch (s) {
      err("failed importing ad network", r), dispatchCustomEventFail("n2i_ad_network_init"), ne(s);
    }
  }
  const o = config.favicon;
  if (o && (q("n2i_favicon_init"), e.push(Me("shortcut icon", "image/x-icon", o).then(function() {
    Q("n2i_favicon_init");
  }))), config.preloadImages.length > 0) {
    q("n2i_preload_images");
    const s = [];
    for (let a of config.preloadImages)
      a.startsWith("http") || (a = config.imagesCommonBaseUrl + a), dbg("preload image", a), s.push(cg(a).then(function() {
        dbg("image", a, "preloaded");
      }).catch(function(c) {
        err("failed preloading image", a, c), ne(c);
      }));
    e.push(Promise.all(s).then(function() {
      Q("n2i_preload_images");
    }));
  }
  return Promise.all(e);
}
function JA() {
  return kt(this, null, function* () {
    var e;
    if (navigator.serviceWorker)
      if (config.rootPath && !config.rootPath.startsWith(location.origin))
        info("service worker disabled from cross-origin");
      else {
        const t = absoluteUrl(`${config.OneSignal.enabled ? "OneSignalSDKWorker" : "sw"}.js`);
        let n = yield navigator.serviceWorker.getRegistration();
        if (((e = n == null ? void 0 : n.active) == null ? void 0 : e.state) === "activated") {
          const i = new URL(n.active.scriptURL);
          (!config.serviceWorker || `${i.origin}${i.pathname}` !== t) && (info("unregister service worker", i.toString()), yield n.unregister(), n = void 0);
        }
        config.serviceWorker && !config.OneSignal.enabled && (n ? (info("update service worker"), n.update()) : (info("register service worker", t), navigator.serviceWorker.register(t, {
          type: "module"
        })));
      }
    else
      err("service worker not supported");
  });
}
function wn() {
  var n, i, r, o;
  const e = (i = (n = window.config) == null ? void 0 : n.startApp) != null ? i : window.n2iStartApp, t = ((r = window.config) == null ? void 0 : r.deeplinksApp) || ((o = window.config) == null ? void 0 : o.deeplinkApp);
  if (typeof e == "string")
    return e;
  if (t)
    return t;
}
function us(e = {}) {
  var o;
  let { app: t, infos: n } = e;
  t = t.replace(new RegExp("\\.", "g"), "-");
  const i = new URL(absoluteUrl(`manifests/${t}.webmanifest`)), r = new URL(absoluteUrl(`manifests/${t}-icon.png`));
  if (window.config) {
    if (config.restorePackageBackupFromCache) {
      n.clientId && i.searchParams.append("clientId", n.clientId);
      const a = (o = n == null ? void 0 : n.IMAGES_COMMON_BASE_URL) != null ? o : config.imagesCommonBaseUrl;
      a && i.searchParams.append("backupBaseUrl", a + "backups");
    }
    let s = [];
    Array.isArray(config.a2hsForwardQueries) ? s = config.a2hsForwardQueries : config.a2hsForwardQueries === !0 && (s = Object.keys(ei));
    for (const a of s)
      config[a] !== void 0 && i.searchParams.append(a, config[a]);
  }
  return { manifestURL: i, iconURL: r };
}
var td, nd;
navigator.userAgent.includes("SamsungBrowser") && Me("manifest", void 0, us({ app: (nd = (td = wn()) != null ? td : ei.startApp) != null ? nd : "default" }).manifestURL.toString());
function VA() {
  var s, a;
  if (!config.a2hs) return;
  let e = (a = (s = wn()) != null ? s : config.runnerConfig) != null ? a : "default";
  addEventListener("n2i_backend_request_container_end", (c) => {
    const u = c.detail;
    let { manifestURL: d, iconURL: l } = us({ app: e, infos: u }), { manifestURL: g, iconURL: f } = us({ app: "default", infos: u });
    request("GET", d.href).then(() => {
      Me("manifest", void 0, d.toString());
    }).catch((h) => {
      err(`failed to import ${e} manifest`, h), e !== "default" && (dbg("retry with default manifest"), Me("manifest", void 0, g.toString()));
    }), request("GET", l.href).then(() => {
      Me("apple-touch-icon", void 0, `manifests/${e}-icon.png`);
    }).catch((h) => {
      err(`failed to import ${e} icon`, h), e !== "default" && (dbg("retry with default icon"), Me("apple-touch-icon", void 0, f.toString()));
    });
  });
  const t = /* @__PURE__ */ new Set();
  for (const [c, u] of Object.entries(config.a2hsEvents))
    for (const d of u)
      t.add(d);
  const n = Array.from(t), i = `a2hs-${e}`;
  let r;
  function o(c) {
    if (info("calling promptA2HS"), !Ii && !(!config.a2hsPromptOnClicksAfterClose && !config.a2hsRepeat && localStorageImpersonator.getItem(i) === "dismissed")) {
      if (_("n2i_prompt_a2hs_request", { srcEvent: c.type, data: c.detail }), config.a2hsPromptIframe) {
        const u = new URL(config.a2hsPromptIframe, config.imagesCommonBaseUrl);
        n2iLoadIframe(u.href), A.ios() && localStorageImpersonator.setItem(i, "dismissed");
      }
      r && r.prompt().then(() => {
        if (!config.a2hsRepeat)
          for (const u of n)
            removeEventListener(u, o);
        r.userChoice.then((u) => {
          info(`A2HS choice: ${u.outcome}`), _("n2i_prompt_a2hs", u.outcome), localStorageImpersonator.setItem(i, u.outcome);
        }), r = void 0;
      }).catch((u) => {
        err("failed to prompt A2HS", u);
      });
    }
  }
  for (const c of n)
    addEventListener(c, o);
  config.a2hsPromptOnClicksAfterClose && addEventListener("n2i_close", () => {
    const c = document.getElementById("n2i-canvas");
    c.addEventListener("touchend", o), c.addEventListener("mouseup", o);
  }), addEventListener("beforeinstallprompt", (c) => {
    c.preventDefault(), r = c, info("A2HS ready");
  }), addEventListener("appinstalled", () => {
    info("A2HS installed"), localStorageImpersonator.removeItem(i);
  });
}
function KA() {
  if (!config.cta.enabled) return;
  const e = document.getElementById("n2i-cta");
  function t(o) {
    for (const s of config.cta.events)
      addEventListener(s, o);
  }
  function n(o) {
    for (const s of config.cta.events)
      removeEventListener(s, o);
  }
  function i() {
    _("n2i_cta_show"), e.classList.remove("n2i-hidden");
  }
  function r() {
    return window.redirectCTAAdNetwork ? redirectCTAAdNetwork() : hf(config.cta.url, config.cta.fallbackUrl);
  }
  switch (config.cta.mode != "redirect" && (config.cta.url == "call-to-action/" || !config.cta.logo || !config.cta.name || !config.cta.publisher ? (err("CTA url not configured, switching to CTA mode redirect"), config.cta.mode = "redirect") : oA(e, "call-to-action/")), config.cta.mode) {
    case "overlay":
      t(i);
      break;
    case "redirect":
      t(r);
      break;
    case "auto":
    case "ad-network":
      t(i), addEventListener("n2i_first_input", () => {
        n(i), t(r);
      }, { once: !0 });
      break;
    default:
      err(`unknown CTA mode ${config.cta.mode}`);
      break;
  }
}
function ew() {
  if (!config.api.enabled) return;
  window.n2i = {}, n2i.frontendVersion = pip3dFrontendVersion, n2i.device = A, n2i.connected = function() {
    return sn;
  }, config.api.back && (n2i.back = yd), config.api.mute && (n2i.mute = Xu, n2i.unmute = () => Xu(!1)), config.api.connect && (n2i.connect = yi), config.api.disconnect && (n2i.disconnect = function(t, n) {
    return X = "api", ct = !1, le(t, X);
  });
  function e(t) {
    return (...n) => (sn ? Promise.resolve() : yi()).then(() => t(...n));
  }
  config.api.sendCustomPacket && (n2i.sendCustomPacket = e(yt)), config.api.sendDeeplink && (n2i.sendDeeplink = e(Xf)), config.api.startApp && (n2i.startApp = e(wd)), config.api.unloadIframe && (n2i.unloadIframe = window.n2iUnloadIframe), config.api.ads && (n2i.showAd = ys, n2i.loadAd = Td), addEventListener("message", function(t) {
    var n;
    if (config.messageOrigin && !t.origin.match(new RegExp(config.messageOrigin))) {
      err("blocked message from origin", t.origin);
      return;
    }
    typeof t.data != "object" || !t.data.type || n2i[t.data.type] && n2i[t.data.type](...(n = t.data.detail) != null ? n : []);
  }), _("n2i_api_ready");
}
function tw() {
  if (!config.forwardBack) return;
  function e() {
    history.pushState({}, ""), cs ? n2iUnloadIframe("back") : Dg() || (info("forward back"), yd());
  }
  addEventListener("n2i_connected", function() {
    history.pushState({}, ""), addEventListener("popstate", e);
  }), addEventListener("n2i_disconnected", function() {
    removeEventListener("popstate", e), history.back();
  });
}
function nw() {
  if (window.n2iSkipNPreventExit = 0, !config.preventExit) return;
  function e(t) {
    if (window.n2iSkipNPreventExit > 0) {
      window.n2iSkipNPreventExit--;
      return;
    }
    t.preventDefault(), t.returnValue = !0;
  }
  addEventListener("n2i_pip3d_connected", function() {
    addEventListener("beforeunload", e);
  }), addEventListener("n2i_pip3d_disconnected", function() {
    removeEventListener("beforeunload", e);
  });
}
function iw() {
  if (!(!config.waitVisible || document.visibilityState == "visible"))
    return new Promise(function(e) {
      Jt = () => {
        info("now visible"), e();
      }, info("waiting visibility");
    });
}
function rw() {
  return new Promise(function(e, t) {
    addEventListener("n2i_backend_init_end", function(n) {
      e();
    });
  });
}
function ow() {
  const e = document.getElementById("n2i-statusBar");
  return new Promise(function(t, n) {
    config.status && (e.classList.remove("n2i-hidden"), addEventListener("n2i_status", function(i) {
      e.textContent = i.detail[0];
    })), t();
  });
}
function sw(e, t, n = [], i = []) {
  typeof t == "boolean" && (t ? e.classList.remove("n2i-hidden") : e.classList.add("n2i-hidden"));
  for (let r of n)
    e.classList.add(r);
  for (let r of i)
    e.classList.remove(r);
}
let Se, ke, X, It, Bi = 0;
function aw() {
  const e = document.getElementById("n2i-spinner"), t = document.getElementById("n2i-splash");
  let n = !1;
  function i(r, o, s) {
    sw(e, r, o, s), typeof r == "boolean" && (r === !1 ? n || (n = !0, _("n2i_ready")) : n = !1);
  }
  return new Promise(function(r, o) {
    var s;
    let a, c = "n2i_connection_end";
    config.offlineStream.enabled ? (i(!0, ["n2i-blue-border"], ["n2i-green-border"]), a = "n2i_offline_stream_playing_start", c = "n2i_pip3d_first_frame") : (a = "n2i_connection_end", addEventListener("n2i_backend_request_container_start", function(h) {
      var I, y;
      if (config.beautifulTransition && !((I = h.detail) != null && I.first) && !s) {
        s = document.getElementById("n2i-canvas"), s.id = "old_canvas";
        const w = document.createElement("canvas");
        w.id = "n2i-canvas", w.classList.add("n2i-centered"), w.classList.add("n2i-hidden"), s.parentElement.appendChild(w), Le();
      }
      const M = ["n2i-blue-border"];
      t && ((y = h.detail) != null && y.first) && (t.classList.remove("n2i-hidden"), M.push("n2i-splash-visible")), i(!0, M, ["n2i-green-border"]);
    }));
    function u() {
      const h = document.getElementById("n2i-canvas");
      i(!1, [], ["n2i-splash-visible"]), t == null || t.classList.add("n2i-hidden"), h.classList.remove("n2i-hidden"), Le();
    }
    let d;
    function l() {
      clearTimeout(d), s ? ti(function() {
        var h;
        (h = s.parentElement) == null || h.removeChild(s), s = void 0, u();
      }, config.appRestoreAdditionalDelay) : ti(u, config.appAdditionalDelay);
    }
    addEventListener("n2i_pip3d_disconnected", function() {
      clearTimeout(d);
    }), addEventListener(a, function(h) {
      var m;
      document.getElementById("n2i-canvas"), i(null, ["n2i-green-border"], ["n2i-blue-border"]), _("n2i_green_event"), (Bi > 1 || (m = h.detail) != null && m.restored) && (config.hideUntilAppStarted ? addEventListener("n2i_pip3d_first_frame", l, { once: !0 }) : u());
    }), config.hideUntilAppStarted ? (config.hideUntilAppStartedTimeout > 0 && addEventListener(c, () => {
      d = setTimeout(() => {
        warn("timeout waiting for application started"), l();
      }, config.hideUntilAppStartedTimeout);
    }), addEventListener(config.hideUntilAppStartedEvent, l)) : addEventListener(c, l), config.hideUIWhilePlaying && (addEventListener("n2i_player_playback_start", function() {
      const h = document.getElementById("n2i-canvas");
      e.classList.add("n2i-hidden2"), h.classList.add("n2i-hidden2");
    }), addEventListener("n2i_player_playback_end", function() {
      const h = document.getElementById("n2i-canvas");
      e.classList.remove("n2i-hidden2"), h.classList.remove("n2i-hidden2");
    }));
    let g;
    function f(h) {
      var M, I;
      let m;
      if (config.timeoutMessage && ((I = (M = h.detail) == null ? void 0 : M.code) == null ? void 0 : I.httpStatus) == 408 ? m = config.timeoutMessage : config.disconnectedMessage && (m = ke != null ? ke : config.disconnectedMessage), Ws(m, Yf), (g != null ? g : config.showReloadOnDisconnect) && document.getElementById("n2i-reload").classList.remove("n2i-hidden"), !(It != null ? It : config.keepLastFrameVisible)) {
        document.getElementById("n2i-canvas").classList.add("n2i-hidden");
        const w = document.getElementById("old_canvas");
        w && w.parentElement.removeChild(w), Le();
      }
      n = !0, i(!1);
    }
    addEventListener("n2i_disconnected", f), addEventListener("n2i_init_fail", (h) => {
      var M;
      const m = h.detail;
      ke = `Initialization failure: ${(M = m == null ? void 0 : m.message) != null ? M : m}`, g = !1, f();
    }), r();
  });
}
const Uf = 5, Yf = 10;
function Ws(e, t = 5) {
  if (e && t >= config.messageLevel) {
    const n = document.getElementById("n2i-message");
    n.classList = `n2i-absolute n2i-message-${t}`, n.textContent = e;
  }
}
window.printMessage = Ws;
window.MESSAGE_ERROR = Uf;
window.MESSAGE_USER = Yf;
function cw() {
  const e = document.getElementById("n2i-message");
  return config.showMessages ? new Promise(function(t, n) {
    addEventListener("n2i_connection_fail", function(i) {
      Ws(i.detail.message, Uf);
    }), addEventListener("n2i_connection_end", function(i) {
      e.classList.add("n2i-hidden");
    }), t();
  }) : Promise.resolve();
}
function uw() {
  return q("n2i_assets_load"), XA().then(function() {
    window.utf8Decoder = new TextDecoder("utf-8"), window.utf8Encoder = new TextEncoder("utf-8"), Q("n2i_assets_load"), info("assets loaded");
  }).catch(function(e) {
    throw err("failed to load assets", e), dispatchCustomEventFail("n2i_assets_load"), e;
  });
}
function dw() {
  if (!config.waitValidWindowSize) return Promise.resolve();
  function e() {
    return Mt() && en() ? (info("window size valid"), Promise.resolve()) : (warn("window size not valid, wait resize..."), new Promise((t) => {
      addEventListener("resize", () => {
        e().then(t);
      });
    }));
  }
  return new Promise((t) => {
    const n = setTimeout(() => {
      err("timeout waiting for valid window size"), t();
    }, config.waitValidWindowSizeTimeout);
    e().then((i) => {
      clearTimeout(n), t(i);
    });
  });
}
function lw() {
  var e, t, n, i, r, o, s;
  function a() {
    if (!e || !t) return;
    n || (n = Mt()), i || (i = en()), r || (r = ud()), o || (o = dd()), s || (s = ld());
    const d = document.getElementById("n2i-canvas"), { enabled: l, minX: g, minY: f, maxX: h, maxY: m } = config.cropCanvas, M = n - s * 2, I = i - r - o, y = e / t, w = M / I, v = l ? h - g : 1, N = l ? m - f : 1, T = e * v / (t * N);
    let b, O;
    if (w > T ? (O = I / N, b = O * y) : (b = M / v, O = b / y), l) {
      const z = r - f * O + (I - O * (m - f)) / 2, B = s - g * b + (M - b * (h - g)) / 2;
      d.style.top = `${z}px`, d.style.left = `${B}px`;
    } else
      d.style.marginTop = `${(r - o) / 2}px`;
    d.style.width = `${b}px`, d.style.height = `${O}px`, _("n2i_canvas_resized", { width: b, height: O, scale: b / e });
  }
  const c = Ft();
  function u() {
    n = Mt(), i = en();
    let { width: d, height: l, density: g, orientation: f } = Ft();
    if (config.keepInitialResolution) {
      if (!window.pip3d_ctx) return;
      f == c.orientation ? (d = c.width, l = c.height) : (d = c.height, l = c.width), yt(CustomPacketTypes.DISPLAY_INFO, `-1 -1 ${d} ${l} ${g} ${f} \0`), a();
    } else if (config.autofit) {
      if (!window.pip3d_ctx) return;
      yt(CustomPacketTypes.DISPLAY_INFO, `-1 -1 ${d} ${l} ${g} ${f} \0`);
    }
    a();
  }
  return new Promise(function(d, l) {
    addEventListener("n2i_pip3d_viewport_changed", function(m) {
      [e, t] = m.detail, a();
    });
    function g() {
      if (config.forcedNaturalOrientation && config.naturalOrientation) {
        const { orientation: m } = Ft(), M = document.getElementById("n2i-rotator");
        if (m == 0 != config.invertNaturalOrientation)
          d(), M.classList.add("n2i-hidden");
        else {
          info("incorrect device orientation"), M.classList.remove("n2i-hidden");
          const I = config.naturalOrientation == "portrait" ? "landscape" : "portrait", y = config.invertNaturalOrientation ? I : config.naturalOrientation, w = y == "portrait" ? "landscape" : "portrait";
          M.classList.add(`n2i-rotator-${y}`), M.classList.remove(`n2i-rotator-${w}`), config.waitOrientation || d();
        }
      } else
        d();
      return u();
    }
    const f = A.os == "ios" ? 1e3 : 100, h = an(g, f);
    addEventListener("resize", h), addEventListener("orientationchange", h), config.clickOnConnect ? (addEventListener("n2i_click_on_connect", h), d()) : g();
  });
}
function fw() {
  function e() {
    config.fullscreen && (dbg("request fullscreen"), document.documentElement.requestFullscreen(), document.removeEventListener("mousedown", e), document.removeEventListener("touchend", e));
  }
  return new Promise(function(t, n) {
    function i(r) {
      dbg("fullscreen changed: " + !!document.fullscreenElement), document.fullscreenElement || (document.addEventListener("mousedown", e), document.addEventListener("touchend", e));
    }
    document.addEventListener("fullscreenchange", i), i(), t();
  });
}
function gw() {
  if (localStorageImpersonator.getItem(config.appBackupsName) || !config.restorePackageBackupFromCache || !config.backupBaseUrl || !config.clientId) return;
  info("try to download backups from cloud cache"), q("n2i_restore_backup_from_cache", { backupBaseUrl: config.backupBaseUrl, clientId: config.clientId });
  let e = [];
  config.restorePackageBackupFromCache === !0 ? e.push(wn()) : typeof config.restorePackageBackupFromCache == "object" ? e = config.restorePackageBackupFromCache : e.push(config.restorePackageBackupFromCache);
  const t = [], n = {}, i = { "@pm@": 1 };
  for (const r of e)
    i[r] = 2;
  for (const [r, o] of Object.entries(i))
    t.push(request3("GET", `${config.backupBaseUrl}/${config.clientId}/${r}.${o}`, { responseType: "arraybuffer" })[1].then((s) => {
      if (n[r] = {
        type: o,
        data: Array.from(new Uint8Array(s))
      }, !n[r].data.length)
        throw `failed to restore ${r} data`;
    }));
  return Promise.all(t).then(() => {
    localStorageImpersonator.setItem(config.appBackupsName, JSON.stringify(n)), info("backups restored to local storage"), Q("n2i_restore_backup_from_cache");
  }).catch((r) => {
    warn("failed to restore backups:", r), dispatchCustomEventFail("n2i_restore_backup_from_cache");
  });
}
let Qi = 0, xe = !0, ds = 0, Bf = !0, Qf = 0, Xt = -1, on;
function Mi() {
  const e = {
    first: qu == 0,
    startOnInput: config.offlineStream.enabled
  };
  return Se || (on || (on = Date.now()), ct = It = void 0, Xt == -1 && (Xt = config.maxRetryBeforeConnected), q("n2i_backend_request_container", e), Se = BACKEND.getContainer({
    first: e.first,
    retry: Qi,
    retryRunner: xe
  }).catch(function(t) {
    throw err("failed to get container", t), t.httpStatus == 404 && (xe = !1), Se = void 0, dispatchCustomEventFail("n2i_backend_request_container", t), t;
  }).then(function(t) {
    Q("n2i_backend_request_container", t), q("n2i_connection", t);
    function n() {
      const r = {
        startOnInput: e.startOnInput
      };
      if (t)
        return Md(t, r).then(function(o) {
          window.pip3d_ctx = o, Se = void 0, X = ke = void 0, Bf = config.retryOtherRunner, Xt = config.maxRetry, qu++, Bi++, Q("n2i_connection", t);
          const s = {};
          for (const a of config.connectedEventKeys)
            s[a] = t[a];
          _("n2i_connected", s);
        });
      throw new Error("no available container");
    }
    let i;
    return e.startOnInput ? i = n() : i = le(window.pip3d_ctx, "reconnection").then(n), i.catch(function(r) {
      throw err("failed to connect to container", r), dispatchCustomEventFail("n2i_connection", r), r;
    });
  }).catch(function(t) {
    throw Se = void 0, t;
  }), Se);
}
let qu = 0, at;
function yi() {
  if (config.offlineStream.enabled)
    addEventListener("n2i_offline_stream_playing_start", function() {
      _("n2i_connected"), Mi();
    });
  else
    return Mi();
  return Promise.resolve();
}
try {
  window.n2iNavigationType = performance.getEntriesByType("navigation")[0].type;
} catch (e) {
  err("Could not read navigationType value", e);
}
let Ai = {};
function pw(e, t) {
  if (!Ai) {
    err("too late to set init value");
    return;
  }
  Ai[e] = t;
}
window.n2iSetInitValue = pw;
const hw = {
  referrer: "document.referrer",
  visibility: "document.visibilityState",
  userAgent: "window.navigator.userAgent",
  displayMode: "n2iDisplayMode",
  device: {
    type: "device.type",
    os: "device.os",
    orientation: "device.orientation"
  },
  sizes: {
    screenWidth: "window.screen.width",
    screenHeight: "window.screen.height",
    innerWidth: "window.innerWidth",
    innerHeight: "window.innerHeight",
    outerWidth: "window.outerWidth",
    outerHeight: "window.outerHeight",
    devicePixelRatio: "window.devicePixelRatio"
  },
  navigationType: "n2iNavigationType"
}, Bn = {
  version: "3.25.0",
  iframe: tn
};
function mw() {
  function e(t, n) {
    for (const [i, r] of Object.entries(n))
      if (typeof r == "object")
        t[i] === void 0 && (t[i] = {}), e(t[i], r);
      else
        try {
          t[i] = new Function(`return ${r}`)();
        } catch (o) {
          warn(`failed to evaluate init value ${i} = ${r} with error`, o), t[i] = r;
        }
  }
  return e(Bn, hw), Object.assign(Bn, Ai), Ai = void 0, info("initial values", Bn), Bn;
}
addEventListener("n2i_init_end", function(e) {
  const t = ["touchstart", "mousedown"];
  function n(r) {
    if (!(config.restrictFirstInput.enabled && Is(r, config.restrictFirstInput))) {
      info("first input"), Gf = !0, _("n2i_first_input", getInputInformation(r));
      for (const o of t)
        i.removeEventListener(o, n, !0);
    }
  }
  _("n2i_init_values", mw());
  let i = document.getElementById("n2i");
  for (const r of t)
    i.addEventListener(r, n, !0);
  config.getContainerOnInit && yi(), info("initialization done");
});
let Ee = 0, $t = !1;
function Iw(e, t) {
  if ($t) return;
  Qi++, $t = !0;
  function n() {
    $t = !1, Mi();
  }
  document.visibilityState !== "visible" ? (config.reloadMessage && config.showReloadOnVisible ? (document.getElementById("n2i-reload").classList.remove("n2i-hidden"), $t = !1) : Jt = n, info("document not visible, retry postponed on visible event")) : (Ee = Math.min(config.maxRetryDelay, Math.max(t, Ee)), info(`retry get container in ${Ee} ms`), setTimeout(n, Ee), e !== void 0 ? Ee = e * 1e3 : Ee == 0 ? Ee = 1e3 : Ee *= 2);
}
let $f;
function Ff() {
  clearTimeout($f);
}
function Mw() {
  Ff(), $f = setTimeout(function() {
    info("reset retry delay"), Ee = 0, Qi = 0, xe = !0, ds = 0, Qf = 0, on = void 0;
  }, config.resetRetryDelayAfter);
}
let ct, ls = !1;
addEventListener("n2i_offline_stream_playing_start", function(e) {
  at = e.detail;
});
addEventListener("n2i_offline_stream_playing_end", function(e) {
  ls = !0, at = void 0;
});
addEventListener("n2i_request_new_container", () => yi());
function $i(e) {
  var o, s;
  if ($t) {
    dbg(`ignored disconnected event ${e.type} as already retrying`);
    return;
  }
  mi(), Ff();
  let t = (o = e.detail) != null && o.length ? e.detail[0] : e.detail, n = !ls, i = X;
  Xt > -1 && ds++ >= Xt && (xe = !1), dbg("disconnected event", e.type);
  let r = !1;
  switch (e.type) {
    case "n2i_backend_request_container_fail":
      n && (n = config.retryOnTimeout || (t == null ? void 0 : t.httpStatus) != 408), t != null || (t = "unknown backend request error"), i != null || (i = "network");
      break;
    case "n2i_pip3d_load_error":
      n &= config.retryOnLoadError, t != null || (t = "unknown pip3d load error"), i = "load error";
      break;
    case "n2i_pip3d_connection_timeout":
      n &= config.retryOnConnectionTimeout, t != null || (t = "unexpected pip3d connection timeout"), i = "connection timeout", r = !0;
      break;
    case "n2i_pip3d_disconnected":
      n && (n = config.retryOnDisconnected || config.retryOnDisconnectedReasons.find((c) => c == X)), n && (n = ct !== !1), t != null || (t = "disconnected"), i != null || (i = "network");
      break;
    case "n2i_pip3d_error":
      xe && (xe = Qf++ < config.maxRetryOnError), n && (n = config.retryOnError), t != null || (t = "unknown pip3d error"), i = "error";
      const a = (s = window.PIP3D) == null ? void 0 : s.P3dRetTypes;
      if (a)
        switch (t) {
          // do not capture timeouts
          case a.toString(a.P3D_RET_KEEP_ALIVE_TIMEOUT):
          case a.toString(a.P3D_RET_FRAME_READY_TIMEOUT):
            break;
          default:
            r = !0;
            break;
        }
      else
        r = !0;
  }
  if (n && (n = Qi == 0 || xe || Bf), n && !xe && (info("retry on another runner"), ds = 0, Bi = 0), (r || (t == null ? void 0 : t.httpStatus) > 400 && (t == null ? void 0 : t.httpStatus) != 404 && (t == null ? void 0 : t.httpStatus) != 408) && ne(t), config.connectionGlobalTimeout && on) {
    const a = Date.now() - on;
    info(`connection delay: ${a / 1e3}s / ${config.connectionGlobalTimeout / 1e3}s`), a > config.connectionGlobalTimeout && (n = !1, i = "connection global timeout");
  }
  if (n) {
    let a = config.minRetryDelay;
    e.type == "n2i_backend_request_container_fail" && (t == null ? void 0 : t.httpStatus) == 404 && (a = 0), Iw(t == null ? void 0 : t.retryDelay, a);
  } else
    info(`this is the end (reason: ${i}, error: ${t})`), _("n2i_disconnected", {
      reason: i,
      code: t
    }), (!Se || ls) && i != "navigating" && (config.closeOnDisconnected ? _("n2i_close", "disconnected and closeOnDisconnected set") : config.backOnDisconnected && history.back());
}
addEventListener("n2i_backend_request_container_fail", $i);
addEventListener("n2i_connection_fail", (e) => {
  var t;
  $i((t = e.detail.event) != null ? t : e);
});
addEventListener("n2i_pip3d_disconnected", $i);
addEventListener("n2i_pip3d_error", $i);
addEventListener("n2i_pip3d_notice", (e) => {
  const [t, n] = e.detail;
  _("n2i_notice", { code: t, message: n });
});
addEventListener("n2i_close", function(e) {
  config.overrideDefaultClose || (console.log("closing window"), window.close());
});
let fs, Tt, Gf = !1;
addEventListener("n2i_pip3d_connected", function() {
  X = void 0, Mw(), config.inactivityDisconnectDelay > 0 && !Tt && (Tt = an(function() {
    var t;
    if (config.cancelInactivityOnInput && Gf) return;
    _("n2i_inactivity_timeout");
    const e = (t = window.pip3d_ctx) != null ? t : at;
    e && setTimeout(function() {
      info("disconnect because of inactivity"), ke = config.inactivityDisconnectedMessage, X = "inactivity", ct = !1, It = !0, le(e, X);
    }, config.inactivityDisconnectDelay2);
  }, config.inactivityDisconnectDelay)), fs = 0;
});
let Fi;
addEventListener("n2i_init_end", () => {
  let e = !1;
  const t = an(function() {
    e = !0, _("n2i_idle"), _("n2i_idle2", e), q("n2i_idle");
  }, config.idleDelay);
  Fi = function() {
    e && (e = !1, _("n2i_idle2", e), Q("n2i_idle")), t();
  };
});
let Qn;
addEventListener("n2i_pip3d_frame", function() {
  function e() {
    _("n2i_pip3d_first_frame"), Tt && Tt(), Qn = void 0;
  }
  fs == 0 ? Qn = setTimeout(e, 100) : Qn && (clearTimeout(Qn), e()), fs++, config.idleInputOnly || Fi();
});
function Hf(e) {
  var n;
  document.getElementById("n2i-canvas").focus(), Fi(), Tt && Tt(), (e.buttons === 0 || ((n = e.touches) == null ? void 0 : n.length) === 0) && _("n2i_input");
}
addEventListener("n2i_pip3d_input", Hf);
addEventListener("n2i_offline_stream_input", Hf);
let wi;
function yw() {
  clearTimeout(wi), wi = void 0;
}
function Aw() {
  config.invisibilityDisconnectDelay <= 0 || wi || (wi = setTimeout(function() {
    var t;
    const e = (t = window.pip3d_ctx) != null ? t : at;
    e && (_("n2i_invisibility_timeout"), setTimeout(function() {
      info("disconnect because of invisibility"), ke = config.inactivityDisconnectedMessage, X = "invisibility", It = !0, le(e, X);
    }, config.invisibilityDisconnectDelay2));
  }, config.invisibilityDisconnectDelay));
}
let Ei = !1, je, gs = !1;
function Le() {
  if (!Wf) return;
  const e = document.getElementById("n2i-canvas"), t = document.getElementById("audio"), n = document.visibilityState !== "visible", i = e.classList.contains("n2i-hidden"), r = document.hasFocus(), o = n || i || Ei || config.muteOnBlur && !r || gs, s = document.getElementById("n2i-muted"), a = t.muted;
  o ? je === void 0 && (je = t.muted, t.muted = !0, je === !1 && info(`mute audio (document hidden: ${n}, canvas hidden: ${i}, showing ad: ${Ei}, focus: ${r}, api: ${gs})`)) : je !== void 0 && (je === !1 && info("unmute audio"), t.muted = je, je = void 0), (!a || !t.muted) && s.classList.add("n2i-hidden2");
}
function Xu(e = !0) {
  gs = e, Le();
}
let Wf = !1;
addEventListener("n2i_pip3d_audio_unmute", function(e) {
  Wf = !0, je = void 0, Le();
});
let sn = !1, me, Zf = !0;
function ww() {
  me || (q("n2i_wake_lock"), navigator.wakeLock.request().then((e) => {
    function t() {
      e.removeEventListener("release", t), dbg("Screen Wake Lock released:", me.released), Q("n2i_wake_lock"), me = void 0;
    }
    if (e.addEventListener("release", t), e.released)
      throw "not acquired";
    dbg("Screen Wake Lock acquired"), me = e;
  }).catch((e) => {
    err("failed to acquire Wake Lock:", e), dispatchCustomEventFail("n2i_wake_lock"), me = void 0, e.message && e.message.includes("permissions policy") && (info("disable wake lock because of permissions policy"), Zf = !1);
  }), me = !0);
}
function Ew() {
  if (me != null && me.release)
    return me.release();
}
function Zs() {
  !navigator.wakeLock || !config.wakeLock || !Zf || (document.visibilityState === "visible" && sn ? ww() : Ew());
}
addEventListener("n2i_connected", function(e) {
  sn = !0, Zs(), Fi();
});
addEventListener("n2i_disconnected", function(e) {
  sn = !1, Zs();
});
let Ju = !0;
function qs() {
  Ju != document.hasFocus() && (dbg("Focus changed to: ", document.hasFocus()), Ju = document.hasFocus(), Le());
}
setInterval(qs, 200);
document.addEventListener("focus", qs);
document.addEventListener("blur", qs);
let Jt;
function qf() {
  document.visibilityState === "visible" ? (yw(), Jt && (Jt(), Jt = void 0)) : Aw(), Le(), Zs();
}
setInterval(qf, 1e3);
document.addEventListener("visibilitychange", qf);
document.addEventListener("visibilitychange", () => {
  _("n2i_visibility_change", document.visibilityState);
});
function Cw(e) {
  Ei = !0, Le();
}
function Tw(e) {
  Ei = !1, Le();
}
addEventListener("n2i_ad_start", Cw);
addEventListener("n2i_ad_end", Tw);
let Ut = {};
addEventListener("n2i_pip3d_custom_packet_data", function(e) {
  const t = e.detail.type;
  e.detail.data;
  const n = e.detail.str, i = e.detail.binData;
  switch (t) {
    case CustomPacketTypes.RECENT_TASK: {
      const r = JSON.parse(n);
      switch (r.cmd) {
        case "backup":
          sessionStorageImpersonator.setItem("recentTaskBackup", JSON.stringify(r.data)), info("task backup saved, asking new container"), _("n2i_request_new_container");
          break;
      }
      break;
    }
    case CustomPacketTypes.APP: {
      const r = JSON.parse(n);
      switch (r.cmd) {
        case "backup":
          let o = null;
          if (r.flags !== void 0 ? (r.flags.includes("S") && (Ut[r.package] = {
            type: r.type,
            data: []
          }), Ut[r.package].data = Ut[r.package].data.concat(Array.from(i)), r.flags.includes("E") && (o = {
            [r.package]: Ut[r.package]
          }, delete Ut[r.package])) : o = {
            [r.package]: {
              type: r.type,
              data: Array.from(i)
            }
          }, o) {
            const s = localStorageImpersonator.getItem(config.appBackupsName);
            let a = s ? JSON.parse(s) : {};
            a = p(p({}, a), o);
            const c = JSON.stringify(a);
            localStorageImpersonator.setItem(config.appBackupsName, c), info(`${r.package} backup saved to local storage, total size=${c.length}`), Q("n2i_app_backup", r.package, c.length);
          }
          break;
      }
      switch (r.event) {
        case "started":
          info(`${r.package} started`), Q("n2i_app_start", r.package);
          break;
        case "restored":
          if (info(`${r.package} restored`), r.package) {
            if (Q("n2i_app_restore", r.package), config.autofitOnRestore) {
              const { width: s, height: a, density: c, orientation: u } = Ft();
              yt(CustomPacketTypes.DISPLAY_INFO, `-1 -1 ${s} ${a} ${c} ${u} \0`);
            }
          } else
            dispatchCustomEventFail("n2i_app_restore");
          break;
        case "backup_error":
          err("backup_error", r), dispatchCustomEventFail("n2i_app_backup", r == null ? void 0 : r.error);
          break;
        case "url":
          info(`url opened from app: ${r.url}`), _("n2i_open_url", r.url);
          break;
        case "data":
          info(`data from app: data: ${r.data} extras: ${JSON.stringify(r.extras)}`);
          const o = p(p({}, r.data && { data: r.data }), r.extras && { extras: r.extras });
          _("n2i_data", o), config.dataEventFallback && r.data && _("n2i_open_url", r.data);
          break;
        case "share":
          info(`share opened from app: title=${r.title} text=${r.text}`), _("n2i_share", {
            title: r.title,
            text: r.text
          });
          break;
      }
      break;
    }
  }
  (t & CustomPacketTypes.P3D) != CustomPacketTypes.P3D && t != 4342338 && _("n2i_custom_packet", e.detail);
});
function _w() {
  var e;
  if (config.backupAtConnect) {
    const t = (e = wn()) != null ? e : config.backupAtConnect;
    if (info(`backupAtConnect ${config.backupAtConnect} after ${config.backupAtConnectAfterInputs} inputs`), config.backupAtConnectAfterInputs <= 0)
      backupApp(t);
    else {
      let n = 0;
      const i = function(r) {
        ++n < config.backupAtConnectAfterInputs || (removeEventListener("mouseup", i), removeEventListener("touchend", i), removeEventListener("keyup", i), info(`trigger backup after ${n} inputs`), backupApp(t));
      };
      addEventListener("mouseup", i), addEventListener("touchend", i), addEventListener("keyup", i);
    }
  }
}
addEventListener("n2i_connection_end", function(e) {
  const t = e.detail;
  let n = localStorageImpersonator.getItem(config.appBackupsName);
  function i() {
    _w(), removeEventListener("n2i_app_restore_fail", r), removeEventListener("n2i_app_restore_fail", i);
    const u = sessionStorageImpersonator.getItem("recentTaskBackup");
    if (u) {
      if (n) {
        const d = {
          cmd: "restore",
          data: JSON.parse(u)
        };
        info("restore task backup..."), pip3d_ctx.sendCustomPacket(CustomPacketTypes.RECENT_TASK, JSON.stringify(d) + "\0");
      } else
        err("restore task backup not supported without application backup");
      sessionStorageImpersonator.removeItem("recentTaskBackup");
    }
    if (!config.deeplinksService && Bi == 1) {
      const d = config.deeplinksApp || config.deeplinkApp || config.startApp;
      d && wd(d, config.deeplinksURI, config.startIntent);
    }
  }
  function r() {
    removeEventListener("n2i_app_restore_end", i), err("backup restoration failure"), X = "restore_fail", xe = !1, le(window.pip3d_ctx, X);
  }
  addEventListener("n2i_app_restore_end", i, { once: !0 }), q("n2i_app_restore");
  let o = wn(), s, a;
  n && (dbg("backup exists"), s = JSON.parse(n), a = Object.keys(s).sort(), a.length == 1 && a[0] == "@pm@" ? (dbg("skip backup containing only @pm@"), n = void 0) : a.length == 2 && !o ? o = a[1] : a.length >= 2 && (!o || !a.find((u) => u == o)) && (info(`backup not found (current app: ${o}, entries: ${a})`), n = void 0));
  const c = {
    cmd: "restore",
    clientId: t.clientId
  };
  if (n && o) {
    let u = function(l) {
      const g = s[l];
      if (!g) {
        info(`no backup of ${l}`);
        return;
      }
      info(`restore ${l} backup from local storage`);
      const f = new Uint8Array(g.data);
      let h = 0, m = f.length, M = "S";
      for (; m > 0; ) {
        let I = Math.min(m, d);
        m <= d && (M += "E");
        const y = str2arr(JSON.stringify(D(p({}, c), {
          package: l,
          type: g.type,
          flags: M
        })) + "\0"), w = new Uint8Array(y.length + I);
        w.set(y), w.set(f.slice(h, h + I), y.length), pip3d_ctx.sendCustomPacket(CustomPacketTypes.APP, w), h += I, m -= I, M = "";
      }
    };
    const d = config.backupCustomPacketSplitSize;
    u("@pm@"), u(o), addEventListener("n2i_app_restore_fail", r, { once: !0 });
  } else config.restorePackageBackupFromCache && t.clientId && !t.newClient ? (info("try restore backup from cache"), typeof config.restorePackageBackupFromCache == "object" && o && (c.package = o), pip3d_ctx.sendCustomPacket(CustomPacketTypes.APP, JSON.stringify(c) + "\0"), addEventListener("n2i_app_restore_fail", i, { once: !0 })) : (info("no backup exists"), Q("n2i_app_restore", null));
});
function Xf(e, t) {
  info(`opening deeplinks app ${e} URI ${t}`), pip3d_ctx.sendCustomPacket(CustomPacketTypes.DEEP_LINKS, t + "	" + (e ? e + "	" : "") + "\0");
}
addEventListener("n2i_app_restore_end", function() {
  if (config.deeplinksService) {
    const e = config.deeplinksApp || config.deeplinkApp, t = config.deeplinksURI || "";
    e && Xf(e, t);
  }
});
function vw(e) {
  var n;
  dbg(`handle private url ${e}`);
  const t = new URL(e);
  switch (e) {
    case "https://n2i/close":
    case "n2i://close":
      const i = (n = window.pip3d_ctx) != null ? n : at;
      i && (X = e, ct = !1, le(i, X));
      break;
    case "n2i://gameplay/start":
      q("n2i_game");
      break;
    case "n2i://gameplay/stop":
      Q("n2i_game");
      break;
  }
  switch (!0) {
    case new RegExp(config.a2hsPrivateUrlRegex).test(e):
      _("n2i_show_a2hs_from_url", e);
      break;
    case /^n2i:\/\/custom\/(.*)$/.test(e):
      const i = e.replace(/n2i:\/\/custom\/(.*)$/, "$1");
      _("n2i_custom_event", i);
      break;
    case (t.protocol === "n2i:" && t.host === "onesignal"):
      Vy(t.searchParams);
      break;
  }
}
addEventListener("n2i_open_url", function(e) {
  const t = e.detail;
  if (new URL(t), t.startsWith("n2i:") || t.startsWith("https://n2i/")) {
    vw(t);
    return;
  }
  fd(t, config.urlOpen);
});
addEventListener("n2i_share", function(e) {
  const t = e.detail;
  switch (config.shareMode) {
    case "disable":
      break;
    case "notify":
      _("n2i_share_notify", t);
      break;
    case "open":
      let n = function(i) {
        _("n2i_share_failed", t), err("failed to share:", i);
      };
      try {
        if (!navigator.canShare || !navigator.canShare(t))
          throw "not supported";
        const i = navigator.share(t);
        _("n2i_share_opened", { share: i, shareData: t }), i.catch((r) => {
          r.name == "AbortError" ? _("n2i_share_cancelled", t) : n(r);
        });
      } catch (i) {
        n(i);
      }
      break;
    default:
      err(`unsupported share mode=${config.share.mode}`);
      break;
  }
});
addEventListener("n2i_pip3d_first_frame", function(e) {
  if (config.duration) {
    dbg("setup duration", config.duration);
    const t = setTimeout(() => {
      var i;
      info(`duration (${config.duration}s) end`);
      const n = (i = window.pip3d_ctx) != null ? i : at;
      n && (X = "duration", ct = !1, le(n, X));
    }, config.duration * 1e3);
    if (addEventListener("n2i_pip3d_disconnected", () => {
      clearTimeout(t);
    }), config.countdown.enabled) {
      let n = function() {
        hg(u), o.classList.add("n2i-hidden");
      }, i = config.duration;
      const r = config.countdown.size, o = document.getElementById("n2i-countdown");
      o.style.width = `${r * 3}rem`, o.style.height = `${r * 3}rem`;
      const s = document.getElementById("n2i-countdown-remaining");
      s.style.fill = config.countdown.color, s.style.fontSize = `${r}rem`, o.querySelectorAll("svg > circle").forEach((d) => {
        d.style.stroke = config.countdown.color, d.style.strokeWidth = `${r * 0.3}rem`;
      });
      const c = o.querySelector("svg > circle + circle");
      c.style.strokeDashoffset = 0, o.classList.remove("n2i-hidden");
      const u = pg(function() {
        i > 0 ? (s.innerHTML = i--, c.style.strokeDashoffset = (config.duration - i) / config.duration) : n();
      }, 1e3);
      addEventListener("n2i_pip3d_disconnected", n);
    }
  }
});
window.n2iPageClosedReason = void 0;
let Vu = !1;
function Jf() {
  var t;
  if (Vu) return;
  ke = !1;
  const e = (t = window.pip3d_ctx) != null ? t : at;
  X = n2iPageClosedReason != null ? n2iPageClosedReason : "page closed", ct = !1, le(e, X), Vu = !0, n2iPageClosedReason = void 0, dbg("page closed");
}
addEventListener("unload", Jf);
addEventListener("pagehide", Jf);
gt(
  "config.js"
).then((e) => {
  window.config = re.noMutate(yg, e.default, window.config), document.readyState === "loading" ? (console.log("Document is still loading, setting up DOMContentLoaded listener"), document.addEventListener("DOMContentLoaded", ed)) : (console.log("Document is already parsed, executing code immediately"), ed());
});
let Ku = !1;
function ed() {
  if (Ku) {
    err("main executed again, reloading"), location.reload();
    return;
  }
  Ku = !0, info(`pip3d-frontend version ${pip3dFrontendVersion}`), _("n2i_config_loaded"), qy(), HA(), info(`device type ${A.type} os ${A.os} display mode ${n2iDisplayMode}`), ZA();
  const e = [];
  q("n2i_init"), config.title && (document.title = config.title), qA(), JA(), VA(), KA(), ew(), sA(), tw(), nw(), e.push(iw()), e.push(rw()), e.push(jg()), e.push(ow()), e.push(aw()), e.push(cw()), e.push(_g()), e.push(Ky()), e.push(fw()), e.push(Tg()), e.push(tA()), e.push(gw()), e.push(Xy()), e.push(uw().then(() => {
    const t = [];
    return t.push(Og()), t.push(dw().then(lw)), Promise.all(t);
  })), Promise.all(e).then(function() {
    Q("n2i_init");
  }).catch(function(t) {
    throw err("failed to initialize", t), dispatchCustomEventFail("n2i_init", t), ne(t), t;
  });
}
function Nw() {
  var e = "testKey", t = "testValue";
  try {
    sessionStorage.setItem(e, t);
    let n = sessionStorage.getItem(e);
    if (sessionStorage.removeItem(e), n != t)
      throw dbg("Stored value in sessionStorage is erroneous on get."), new Error("Stored value in sessionStorage is erroneous on get.");
    return dbg("sessionStorage is available"), !0;
  } catch (n) {
    return dbg("sessionStorage not available: ", n), !1;
  }
}
Nw() ? window.sessionStorageImpersonator = sessionStorage : (console.log("Session storage is not available, redefining it"), window.sessionStorageImpersonator = {
  storage: {},
  setItem: function(e, t) {
    this.storage[e] = t;
  },
  getItem: function(e) {
    return this.storage[e];
  },
  removeItem: function(e) {
    delete this.storage[e];
  },
  clear: function() {
    this.storage = {};
  },
  key: function(e) {
    err("calling undefined key method on redefined sessionStorageImpersonator");
  }
});
function Lw() {
  var e = "testKey", t = "testValue";
  try {
    localStorage.setItem(e, t);
    let n = localStorage.getItem(e);
    if (localStorage.removeItem(e), n != t)
      throw dbg("Stored value in localStorage is erroneous on get."), new Error("Stored value in localStorage is erroneous on get.");
    return dbg("LocalStorage is available"), !0;
  } catch (n) {
    return dbg("LocalStorage not available: ", n), !1;
  }
}
Lw() ? window.localStorageImpersonator = localStorage : (console.log("Local storage is not available, redefining it"), window.localStorageImpersonator = {
  storage: {},
  setItem: function(e, t) {
    this.storage[e] = t;
  },
  getItem: function(e) {
    return this.storage[e];
  },
  removeItem: function(e) {
    delete this.storage[e];
  },
  clear: function() {
    this.storage = {};
  },
  key: function(e) {
    error("calling undefined key method on redefined localStorageImpersonator");
  }
});
//# sourceMappingURL=pip3d-frontend.js.map
