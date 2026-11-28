try {
  let e = typeof window != "undefined" ? window : typeof global != "undefined" ? global : typeof globalThis != "undefined" ? globalThis : typeof self != "undefined" ? self : {}, d = new e.Error().stack;
  d && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[d] = "dddb752b-ac79-4961-ac19-9a4ef761b3e5", e._sentryDebugIdIdentifier = "sentry-dbid-dddb752b-ac79-4961-ac19-9a4ef761b3e5");
} catch (e) {
}
var n = typeof globalThis != "undefined" ? globalThis : typeof window != "undefined" ? window : typeof global != "undefined" ? global : typeof self != "undefined" ? self : {};
function o(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
export {
  n as c,
  o as g
};
//# sourceMappingURL=_commonjsHelpers-BgTTSxw9.js.map
