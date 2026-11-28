try{let e=typeof window<`u`?window:typeof global<`u`?global:typeof globalThis<`u`?globalThis:typeof self<`u`?self:{},t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`cecdc699-4a36-4fc2-9749-e371fc104312`,e._sentryDebugIdIdentifier=`sentry-dbid-cecdc699-4a36-4fc2-9749-e371fc104312`)}catch(e){}import{t as e}from"../asyncToGenerator-Bk94tbTh.js";function t(){return n.apply(this,arguments)}function n(){return n=e(function*(){r();let e;e=globalThis.config.miniapps.storeUrl?yield a(globalThis.config.miniapps.storeUrl):Array(globalThis.config.miniapps.returnApp),i(e)}),n.apply(this,arguments)}var r=()=>{let e=new CSSStyleSheet;e.replaceSync(`
    .miniapps-banner {
      display: flex;
      flex-direction: column;
      flex-wrap: nowrap;
      align-content: center;
      justify-content: center;
      align-items: center;
      position: fixed;
      top: 10vh;
      width: 100%;
      background-color: DeepPink;
      color: white;
      font-size: 20px;
    }
    .miniapps-list {
      display: flex;
      list-style-type: none;
    }
    .miniapps-item {
    }
    .miniapps-item a img {
      height: max(8vh, 8vw);
      width: max(8vh, 8vw);
      margin: 4px 8px !important;
      display: flex;
    }`),document.adoptedStyleSheets.push(e)},i=e=>{let t=document.getElementById(`n2i`),n=document.createElement(`div`);n.classList.add(`miniapps-banner`);let r;globalThis.config.miniapps.storeUrl?r=`Try out our games, no install!`:(r=`Back to ${globalThis.config.miniapps.returnApp.label.replace(`+`,` `)}`,n.style.setProperty(`flex-direction`,`row`),n.style.setProperty(`justify-content`,`space-around`)),n.appendChild(document.createTextNode(r));let i=document.createElement(`ul`);i.classList.add(`miniapps-list`);let a=e.map(e=>{let t=document.createElement(`li`),n=document.createElement(`a`),r=document.createElement(`img`);return t.classList.add(`miniapps-item`),n.href=`#`,n.addEventListener(`click`,()=>location.replace(e.href)),r.src=e.icon,n.appendChild(r),t.appendChild(n),t});a.length>1?i.append(...a.slice(2,6)):i.append(...a.slice(0,4)),n.appendChild(i),t.appendChild(n)},a=function(){var t=e(function*(e){let t=yield fetch(e);if(!t.ok)throw Error(`Could not fetch store URLs for miniapps`);return(yield t.json()).categories[0].apps.map(t=>{var n;let r=new URL(t.href);return globalThis.config.miniapps.returnApp.href=(n=globalThis.config.miniapps.returnApp.href)==null?window.location.href:n,r.searchParams.append(`miniapps`,JSON.stringify({enabled:!0,returnApp:globalThis.config.miniapps.returnApp})),{label:t.label,icon:e+`/../`+t.icon,href:r.toString()}})});return function(e){return t.apply(this,arguments)}}();export{t as init};
//# sourceMappingURL=miniapps-ZKIlia1M.js.map