(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function o(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(n){if(n.ep)return;n.ep=!0;const r=o(n);fetch(n.href,r)}})();const D=t=>{localStorage.setItem("status",JSON.stringify(t))},S=()=>JSON.parse(localStorage.getItem("status")||!1),R=t=>{localStorage.setItem("graph",JSON.stringify(t))},T=()=>JSON.parse(localStorage.getItem("graph")||!1),U=(t,e)=>{const{categories:o,carousel:s}=t,n=[],r=o.map(i=>i.apps).flat().concat(()=>{if(s&&s.apps&&s.apps.length>0)return s.apps});for(let i=0;i<e.length;i++){const a=e[i];r.findIndex(l=>l.href===a.href&&l.label===a.label&&l.icon===a.icon)>=0&&n.push(a)}return localStorage.setItem("lastPlayed",JSON.stringify(n)),n},B=t=>{let e=localStorage.getItem("lastPlayed");e?e=JSON.parse(e):e=[],e.findIndex(o=>o.href===t.href)<0&&(e.length===3&&e.pop(),e.unshift(t)),localStorage.setItem("lastPlayed",JSON.stringify(e))},h=new URLSearchParams(window.location.search).get("customer"),W=new URLSearchParams(window.location.search).get("deeplinksapp")||new URLSearchParams(window.location.search).get("deeplinksApp"),_=(t,e)=>{var o;if(t){const s=new URL(t);if(s){s.searchParams.set("backOnDisconnected",!0),s.searchParams.set("disconnectedMessage",null),S(),S()&&s.searchParams.set("status",!0),T()&&s.searchParams.set("graph",!0),new URLSearchParams(window.location.search).get("miniapps")!=null&&s.searchParams.set("miniapps",JSON.stringify({enabled:!0,storeUrl:f("store.json"),returnApp:{label:e.label,icon:f(e.icon)}})),s.searchParams.set("api",JSON.stringify({back:!1})),e&&e.label&&s.searchParams.set("title",e.label);for(const[n,r]of Object.entries(((o=e==null?void 0:e.options)==null?void 0:o.searchParams)??{}))r==null?s.searchParams.delete(n):s.searchParams.set(n,r);return s.toString().replace(/=([$&])/g,"$1")}}return t},V=t=>`../${h||"n2i"}/${t}`,f=t=>new URL(V(t),import.meta.url).href,O=async()=>{const t=f(`store.json?id=${Date.now()}`);return fetch(t).then(e=>{if(!e.ok)throw new Error(`HTTP error! Status: ${e.status}`);if(!e.headers.get("Content-Type").includes("application/json"))throw new Error("Not a valid JSON");return e.json()}).then(e=>e||[]).catch(e=>{throw"Error while loading json"})},J=()=>["iPad Simulator","iPhone Simulator","iPod Simulator","iPad","iPhone","iPod"].includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"ontouchend"in document,M=()=>"standalone"in window.navigator&&window.navigator.standalone,H=()=>{const t={debug:0,warn:1,error:2},e={...window.console},o=n=>{const r=i=>t[i]>=t[n];window.console={log:(...i)=>{r("debug")&&e.log("[Log]",...i)},warn:(...i)=>{r("warn")&&e.warn("[Warn]",...i)},error:(...i)=>{r("error")&&e.error("[Error]",...i)},info:e.info,debug:(...i)=>{r("debug")&&e.debug("[Debug]",...i)},table:e.table,trace:e.trace}},s=new Proxy({value:window.LOG_LEVEL},{set(n,r,i){if(r==="value"&&t.hasOwnProperty(i))return n[r]=i,o(i),e.log(`[LOG_LEVEL updated to: ${i}]`),!0;throw new Error(`Invalid LOG_LEVEL: ${i}`)},get(n,r){return n[r]}});Object.defineProperty(window,"LOG_LEVEL",{get(){return s.value},set(n){s.value=n}}),o(window.LOG_LEVEL)};let u,g;const G=(t,e)=>{const o=document.querySelector("#server");o&&(o.textContent=`server: ${t} (${e}ms)`)},C=(t,e)=>{G(t,e)},x=async t=>{console.log("determine server"),g=t;let e=0;const o=g.replace.findIndex(d=>d==u);console.log("previous bestLatency",e,"bestReplace",u,"bestIndex",o),o>=0&&e>0?C(u,e):(u="searching",e=0);let s;const n=Date.now(),r=[],i=[];let a=!1;const c=d=>{if(!a){console.log(`finish by ${d}`);for(const p of i)p.close();a=!0}},l=new RegExp(g.match);for(const d of g.replace){const p=new URL(g.pinger.replace(l,d));if(a)break;r.push(new Promise((j,me)=>{const m=new WebSocket(p);i.push(m),m.onclose=function(q){console.log("closed: "+p.hostname),c(p.hostname),j()},m.onopen=function(){console.log("opened: "+p.hostname),m.send(""+Date.now()),s||(s=setTimeout(()=>{console.log("timeout"),c("timeout")},3e3))},m.onmessage=function(q){const w=Date.now()-Number(q.data);m.latency=w,console.log("latency: "+w+"ms for "+p.hostname),(!e||w<e)&&(e=w,u=d,C(u,e)),m.send(""+Date.now())}}))}return await Promise.allSettled(r),console.log("Best server settled with ",u,e," in ",Date.now()-n,"ms"),{bestReplace:u,bestLatency:e}},K=(t,e)=>{if(e&&JSON.parse(e)){const o=U(t,JSON.parse(e));o&&o.length&&document.querySelector("#lastPlayed")&&X("lastPlayed",{label:"Jump back in",apps:o})}};let y=!1;const E=async(t,e,o)=>{var s,n;if(t&&((s=t.preventDefault)==null||s.call(t),(n=t.stopPropagation)==null||n.call(t),e)){if(console.log("href = ",e),y)return;for(y=!0;u==="searching";)await new Promise((a,c)=>setTimeout(a,10));if(y=!1,u){const a=new RegExp(g.match);e=e.replace(a,u)}o&&B(o);const r=document.body.querySelector("#app");r&&(r.style.opacity="0",r.classList.add("hide"));const i=document.body.querySelector("#splash");i&&(i.classList.remove("hide"),i.querySelector("img").className="hide"),window.location.href=_(e,o)}},I=`5f93d96
`;let b;const F=()=>{const t=document.querySelector("#version");if(t){const e=window.SUPERAPP_APK_VERSION||null;let o=`version webapp: ${I}`;e&&(o=`version store: ${I} | version apk: ${e}`),t.textContent=o}},Y=(t,e)=>{if(e){const o=document.querySelector(".header-logo");if(o){const s=f(e);s&&(o.src=s);let n=0;o.addEventListener("click",r=>{if(setTimeout(()=>{n=0},500),n+=1,console.log("CLICK HEADER",n),r.preventDefault(),n>=3){const i=document.querySelector("footer");i&&i.classList.toggle("opened"),n=0}})}}if(t){const o=document.querySelector(".header-text");o&&(o.textContent=t)}},z=t=>{if(t){const e=f(t),o=document.querySelector("#splashImg");o&&(o.src=e)}},Q=t=>{if(t){const{textColor:e,backgroundColor:o,headerBackgroundColor:s,headerTextColor:n}=t;e&&document.documentElement.style.setProperty("--textColor",e),o&&document.documentElement.style.setProperty("--backgroundColor",o),n&&document.documentElement.style.setProperty("--headerTextColor",n),s&&document.documentElement.style.setProperty("--headerBackgroundColor",s)}},A=(t,e)=>{const o=document.querySelector("#appTemplate");if(o&&t&&t.length){const s=o.content.querySelector("li");e&&(e.innerHTML="");for(let n=0;n<t.length;n++){const r=t[n];if(r){const i=document.importNode(s,!0);if(i){const a=f(r.icon);a&&(i.querySelector(".icon").src=a),i.querySelector(".label").textContent=r.label,i.addEventListener("click",c=>E(c,r.href,r)),e&&e.appendChild(i)}}}}},X=(t,e)=>{const{label:o,apps:s}=e,n="#"+t,r=document.querySelector(n);o!==r.querySelector("header").textContent&&(r.querySelector("header").textContent=o||""),A(s,r.querySelector(".grid"))},Z=(t,e,o)=>{const s=document.querySelector("#categoryTemplate");if(s){const n=s.content.querySelector("section");if(n){const r=document.importNode(n,!0);r&&(r.id=o,r.querySelector("header").textContent=t||"",A(e,r.querySelector(".grid")),document.body.querySelector(".content").appendChild(r))}}},ee=t=>{if(t&&t.length)for(let e=0;e<t.length;e++){const o=t[e];if(o){const{apps:s,label:n,id:r}=o;Z(n,s,r)}}},te=(t,e)=>{const o=document.querySelector("#carouselItemTemplate");if(o&&t&&t.length){const s=o.content.querySelector(".item");if(s)for(let n=0;n<t.length;n++){const r=t[n];if(r){const i=f(r.icon),a=document.importNode(s,!0);a.querySelector(".carousel-img").src=i,a.querySelector(".carousel-label").textContent=r.label,a.addEventListener("click",c=>E(c,r.href,r)),e&&e.appendChild(a)}}}},ne=t=>{if(t&&t.apps&&t.apps.length){const{apps:e,label:o}=t,s=document.querySelector("#owlCarouselTemplate");if(e&&e.length&&s){const n=s.content.querySelector("section");if(n){const r=document.importNode(n,!0);r.querySelector("header").textContent=o||"",te(e,r.querySelector(".owl-carousel"));const i=document.body.querySelector(".content");i.insertBefore(r,i.firstChild),$(".owl-carousel").owlCarousel({margin:16,responsiveClass:!0,autoplay:!0,autoplayTimeout:5e3,autoplayHoverPause:!0,nav:!1,responsive:{200:{items:1,loop:!0,mouseDrag:!1,touchDrag:!0},425:{items:3,loop:t.apps.length>3,mouseDrag:!1,touchDrag:!0},768:{items:5},1440:{items:8}}})}}}},oe=()=>{const t=document.querySelector("#statusCheckbox"),e=document.querySelector("#graphCheckbox");t&&e&&(t.checked=S(),e.checked=T(),t.addEventListener("click",()=>{t&&D(t.checked)}),e.addEventListener("click",()=>{e&&R(e.checked)}))},se=t=>{let e=`[${t}] Web App`;document.title=e},re=(t,e)=>{se(t),e.alternatives&&x(e.alternatives),e.carousel&&ne(e.carousel),e.categories&&ee(e.categories),(e.name||e.logo||e.version)&&Y(e.name,e.logo),e.logo&&z(e.logo),F(),e.theme&&Q(e.theme),oe();const o=localStorage.getItem("lastPlayed");o&&K(e,o),b&&clearTimeout(b);const s=document.body.querySelector("#app");s&&s.classList.remove("hide"),b=setTimeout(()=>{const n=document.body.querySelector("#app");n&&(n.style.opacity="1");const r=document.body.querySelector("#splash");r&&r.classList.add("hide")},300)},ie=t=>{console.log("Set Up PWA banner");const e=`a2hs-webapp-${t}`,o=document.querySelector("#banner-pwa");if(o){const s=()=>{const a=o.querySelector("#button-install-pwa"),c=o.querySelector(".install-text"),l=document.querySelector("#modal-wrapper");if(a&&c&&l){l.classList.remove("hidden"),c.classList.add("hidden"),a.classList.add("hidden"),o.classList.add("hidden");const d=l.querySelector("#closeiOS");d&&(d.onclick=()=>{r()})}},n=()=>{console.log("showInstallText");const a=o.querySelector("#button-install-pwa"),c=o.querySelector(".install-text"),l=document.querySelector("#modal-wrapper");a&&c&&l&&(l.classList.add("hidden"),c.classList.remove("hidden"),a.classList.remove("hidden"))},r=()=>{const a=new Date().getTime();localStorage.setItem(e,"closed"),localStorage.setItem(`${e}-timestamp`,a),n(),o.classList.add("hidden")},i=o.querySelector("#close");if(i&&(console.log("closeIcon exists"),i.onclick=()=>{r()}),J()&&!M()){console.log("Set up pwa for ios"),new Swiper(".swiper",{pagination:{el:".swiper-pagination",clickable:!1},navigation:{nextEl:".swiper-button-next",prevEl:".swiper-button-prev"}}),o.classList.remove("hidden"),n();const a=o.querySelector("#button-install-pwa");a&&a.addEventListener("click",()=>{s()});const c=document.querySelector("#modal-wrapper");if(c){const l=c.querySelector("#continue");l&&l.addEventListener("click",d=>{c.classList.add("hidden"),console.log("log continue"),r()})}}else{console.log("Set up pwa for android and chrome");let a=null;o.classList.add("hidden"),window.addEventListener("beforeinstallprompt",l=>{console.log("------ beforeinstallprompt ------"),l.preventDefault(),a=l,localStorage.getItem(e)!=="dismissed"&&(o.classList.remove("hidden"),n())});const c=o.querySelector("#button-install-pwa");c&&c.addEventListener("click",async l=>{if(!a)return;const d=await a.prompt();console.log(`Install prompt was: ${d.outcome}`),localStorage.setItem(e,d.outcome),a=null,document.querySelector("#banner-pwa").classList.add("hidden")})}}};var ae=function(){return!!(window.location.hostname==="localhost"||window.location.hostname==="[::1]"||window.location.hostname.match(/^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/))},L;typeof window<"u"&&(typeof Promise<"u"?L=new Promise(function(t){return window.addEventListener("load",t)}):L={then:function(t){return window.addEventListener("load",t)}});function ce(t,e){e===void 0&&(e={});var o=e.registrationOptions;o===void 0&&(o={}),delete e.registrationOptions;var s=function(n){for(var r=[],i=arguments.length-1;i-- >0;)r[i]=arguments[i+1];e&&e[n]&&e[n].apply(e,r)};"serviceWorker"in navigator&&L.then(function(){ae()?(le(t,s,o),navigator.serviceWorker.ready.then(function(n){s("ready",n)}).catch(function(n){return v(s,n)})):(N(t,s,o),navigator.serviceWorker.ready.then(function(n){s("ready",n)}).catch(function(n){return v(s,n)}))})}function v(t,e){navigator.onLine||t("offline"),t("error",e)}function N(t,e,o){navigator.serviceWorker.register(t,o).then(function(s){if(e("registered",s),s.waiting){e("updated",s);return}s.onupdatefound=function(){e("updatefound",s);var n=s.installing;n.onstatechange=function(){n.state==="installed"&&(navigator.serviceWorker.controller?e("updated",s):e("cached",s))}}}).catch(function(s){return v(e,s)})}function le(t,e,o){fetch(t).then(function(s){s.status===404?(e("error",new Error("Service worker not found at "+t)),k()):s.headers.get("content-type").indexOf("javascript")===-1?(e("error",new Error("Expected "+t+" to have javascript content-type, but received "+s.headers.get("content-type"))),k()):N(t,e,o)}).catch(function(s){return v(e,s)})}function k(){"serviceWorker"in navigator&&navigator.serviceWorker.ready.then(function(t){t.unregister()}).catch(function(t){return v(emit,t)})}const de=`<div id="splash">
  <div class="blob">
    <img id="splashImg" />
  </div>
</div>
<div id="app" class="hide">
  <header class="header">
  <div class="logo-and-title">
    <div class="container">
      <img class="header-logo" />
      <span class="header-text"></span>
    </div>
  </div>
</header>

  <div class="content">
    <div id="pwa">
      <div id="banner-pwa" class="hidden">
        <div class="dl-banner flx-a-c">
          <p class="text install-text hidden">Install the app on your device to get the best browsing
            experience!</p>

          <div class="flx-a-c">
            <button id="button-install-pwa" class="button white ripple">Install</button>
            <span id="close" class="icon-close js-modal-close-standalone"></span>
          </div>

        </div>
      </div>
    </div>
    <section id="carousel"></section>
    <section class="category" id="lastPlayed">
      <header class="category-header"></header>
      <ul class="grid"></ul>
    </section>
  </div>
  <footer>
    <div>
      <div id="version"></div>
      <div id="server"></div>
      <div id="queryParams">
        <input type="checkbox" id="statusCheckbox" name="status" />
        <label for="statusCheckbox">Status</label>

        <input type="checkbox" id="graphCheckbox" name="graph" />
        <label for="graphCheckbox">graph</label>
      </div>
    </div>
  </footer>
</div>
<div class="page hidden" id="modal-wrapper">
  <div class="main-content flx-column">
    <div class="modal flx-c open display-up js-modal">
      <div class="modal-box">
        <div class="modal-container flx-column">
          <div class="swiper">
            <span id="closeiOS" class="icon-close js-modal-close-standalone"></span>

            <div class="swiper-wrapper">
              <div class="swiper-slide">
                <img src="./banner-ios/slide-1.png" alt="">
                <!-- <picture class="js-skin-img">
                  <source srcset="./banner-ios/slide-1.avif" type="image/avif">
                  <source srcset="./banner-ios/slide-1.webp" type="image/webp">
                  <img src="./banner-ios/slide-1.png" alt="">
                </picture> -->
              </div>
              <div class="swiper-slide">

                <img src="./banner-ios/slide-2.png" alt="">
                <!-- <picture class="js-skin-img">
                  <source srcset="./banner-ios/slide-2.avif" type="image/avif">
                  <source srcset="./banner-ios/slide-2.webp" type="image/webp">
                  <img src="./banner-ios/slide-2.png" alt="">
                </picture> -->
              </div>
              <div class="swiper-slide">
                <img src="./banner-ios/slide-3.png" alt="">
                <!-- <picture class="js-skin-img">
                  <source srcset="./banner-ios/slide-3.avif" type="image/avif">
                  <source srcset="./banner-ios/slide-3.webp" type="image/webp">
                  <img src="./banner-ios/slide-3.png" alt="">
                </picture> -->
              </div>
              <div class="swiper-slide">
                <img src="./banner-ios/slide-4.png" alt="">
                <!-- <picture class="js-skin-img">
                  <source srcset="./banner-ios/slide-4.avif" type="image/avif">
                  <source srcset="./banner-ios/slide-4.webp" type="image/webp">
                  <img src="./banner-ios/slide-4.png" alt="">
                </picture> -->
              </div>
              <div class="swiper-slide">
                <img src="./banner-ios/slide-5.png" alt="">
                <!-- <picture class="js-skin-img">
                  <source srcset="./banner-ios/slide-5.avif" type="image/avif">
                  <source srcset="./banner-ios/slide-5.webp" type="image/webp">
                  <img src="./banner-ios/slide-5.png" alt="">
                </picture> -->
              </div>
            </div>
            <div class="swiper-pagination flx-c"></div>
            <div class="swiper-button-prev navigation"><i class="arrow-lines left"></i></div>
            <div class="swiper-button-next navigation"><i class="arrow-lines right"></i></div>
          </div>
        </div>
        
        <button id="continue" class="modal-button outlined white ripple js-modal-close-standalone">Continue
          to Store</button>
      </div>
    </div>
    <div class="overlay js-overlay open"></div>
  </div>
</div>

<template id="owlCarouselTemplate">
  <section id="owl-carousel">
    <header class="category-header"></header>
    <div class="owl-carousel owl-theme"></div>
  </section>
</template>
<template id="carouselItemTemplate">
  <div class="item">
    <div class="icon-container ripple">
      <img class="carousel-img" />
      <div class="carousel-label"></div>
    </div>
  </div>
</template>

<template id="errorTemplate">
  <section class="error">
    <div class="message"></div>
  </section>
</template>

<template id="categoryTemplate">
  <section class="category">
    <header class="category-header"></header>
    <ul class="grid"></ul>
  </section>
</template>

<template id="appTemplate">
  <li class="app">
    <a class="href">
      <div class="icon-container ripple">
        <img class="icon" onerror="if (this.src !== 'default.svg') this.src = 'default.svg';"
          alt="add alternative text here" />
      </div>
      <div class="label"></div>
    </a>
  </li>
</template>`;h&&ce("service-worker.js");window.LOG_LEVEL="debug";H();const ue=t=>{const o=new URLSearchParams(window.location.search).get("start");if(o)P("Loading"),x(t.alternatives).then(()=>{for(const s of(t==null?void 0:t.categories)??[])for(const n of(s==null?void 0:s.apps)??[])if(o==n.label)return E({},n.href,n),{}});else{document.querySelector("#main").innerHTML=de;const s=(t==null?void 0:t.jumpBack)??!0,n=(t==null?void 0:t.pwaBanner)??!0;s||localStorage.removeItem("lastPlayed"),re(h,t),n&&ie(h)}},pe=async()=>{document.querySelector("#main").innerHTML=`
    <div id="splash">
      <div class="blob">
        <img id="splashImg" src="n2i/icons/n2i.png"/>
      </div>
      <div class="card missing-customer">Loading data</div>
    </div>
  `;const t=document.querySelector("#splash"),e=t.querySelector(".card"),o=await O();if(o&&o.alternatives){const s=document.createElement("span");s.classList.add("loading"),e.textContent="Searching best server",e.appendChild(s);const n=await x(o.alternatives);if(n){const r=`https://${n.bestReplace}/${window.location.search}`;e.textContent="Redirect to";const i=document.createElement("a");i.href=r,i.className="redirect-link",i.textContent=r,t.appendChild(i),document.location=r}}},P=t=>{document.querySelector("#main").innerHTML=`
    <div id="splash">
      <div class="blob">
        <img id="splashImg" src="n2i/icons/n2i.png"/>
      </div>
      <p class="card missing-customer">${t}</p>
    </div>
  `};window.addEventListener("pageshow",()=>{if(W){pe();return}if(!h){P("Customer not specified");return}O().then(ue).catch(()=>{P(`Issue while loading store from customer <br>${h}</br>`)})});
