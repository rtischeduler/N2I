export function init() {
  dbg("custom addon init");

  if (config?.runnerConfig == "wot") {
    addEventListener("n2i_first_input", () => {
      dbg("setup trigger by interval");
      setInterval(() => {
        dbg("trigger cta by interval");
        dispatchCustomEvent("n2i_cta_trigger", "custom_addon");
      }, 2*60*1000);
    });
  }
}
