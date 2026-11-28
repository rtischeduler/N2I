try{let e=typeof window<`u`?window:typeof global<`u`?global:typeof globalThis<`u`?globalThis:typeof self<`u`?self:{},t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]=`b1c94c29-befd-4aa7-9b77-92bcd7c6031c`,e._sentryDebugIdIdentifier=`sentry-dbid-b1c94c29-befd-4aa7-9b77-92bcd7c6031c`)}catch(e){}function e(){importScript(`https://cdnjs.cloudflare.com/ajax/libs/preact/10.11.3/preact.min.js`,{},!1).then(()=>{importScript(`https://cdnjs.cloudflare.com/ajax/libs/htm/3.1.1/htm.js`,{},!1).then(()=>{let{h:e,Component:t,render:n}=preact,r=htm.bind(e),i=document.getElementById(`n2i`),a=n2iCreateHtmlElement(i,`div`,`n2i-infos`,[]),o=n2iCreateHtmlElement(a,`div`,`infos`),s={},c=()=>{n(r`<div>
                    ${Object.entries(s).map(([e,t])=>r`<details id=${e}>
                                <summary>${e}</summary>
                                ${typeof t==`string`?r`<pre>${t}</pre>`:t}
                            </details>`)}
                </div>`,o)},l=(e,t)=>{t===void 0||t==null||t==``?delete s[e]:s[e]=t,c()};addEventListener(`n2i_backend_request_container_end`,e=>{l(`containerInfos`,r`<ul>
                        ${Object.entries(e==null?void 0:e.detail).map(([e,t])=>(typeof t==`string`&&t.startsWith(`http`)?t=r`<a href="${t}">${t}</a>`:typeof t!=`string`&&(t=t==null?void 0:t.toString()),r`<li><span>${e}:</span> <span>${t}</span></li>`))}
                    </ul>`)}),addEventListener(`n2i_pip3d_app_config`,e=>{try{var t,n;l(`appId`,(t=e.detail)==null?void 0:t[0]),l(`config`,(n=e.detail)==null?void 0:n[1])}catch(t){dbg(`infos err`,e,t)}}),addEventListener(`n2i_pip3d_custom_packet_data`,function(e){let t=e.detail.str;switch(e.detail.type){case 51914:let e=JSON.parse(t);for(let[t,n]of Object.entries(e))l(t,n);break}}),window.n2iInfos={set:l};function u(){let e=Object.keys(globalThis.config.drawDetectors),t={},n=()=>{var i;let a=[];for(let n of e)if(t[n]!==void 0){let e=t[n].en,i=t[n].n;a.push(r`<div style="${e?`font-weight: bold;`:``}">${n}: ${i}</div>`)}a.push(r`<button
                            onClick=${()=>{t={},n()}}
                        >
                            clear
                        </button>`),(i=window)==null||(i=i.n2iInfos)==null||i.set(`draw`,a)},i=e=>{t[e]===void 0&&(t[e]={en:!1,n:0})};for(let r of e)addEventListener(`n2i_pip3d_draw_${r}_start`,()=>{i(r),t[r].en=!0,t[r].n++,n()}),addEventListener(`n2i_pip3d_draw_${r}_end`,()=>{i(r),t[r].en=!1,n()})}function d(){let e=document.getElementById(`n2i-canvas`),t=1,n=1;addEventListener(`n2i_pip3d_display_info_update`,e=>{let{width:r,height:i,density:a,rotation:o}=e.detail[0];t=r,n=i});let i=!1,a=``,o=null,s=1.5;function c(e,t){return e>t?e:t}function l(e,t){return e<t?e:t}function u(t,n){let r=e.getClientRects()[0];return t=(t-r.left)/(r.right-r.left),n=(n-r.top)/(r.bottom-r.top),t=c(0,l(1,t)),n=c(0,l(1,n)),[t,n]}let d=(e,r)=>{[e,r]=u(e,r);let i=Date.now();o&&(a+=`sleep ${(s*(i-o)/1e3).toFixed(1)}\n`),a+=`click ${Math.round(e*t)} ${Math.round(r*n)}\n`,o=i,g()},f=e=>{d(e.clientX,e.clientY)},p=e=>{for(var t=0;t<e.changedTouches.length;t++){var n=e.changedTouches.item(t);d(n.clientX,n.clientY)}},m=()=>{e.addEventListener(`mousedown`,f),e.addEventListener(`touchstart`,p),i=!0,a=``,o=null},h=()=>{e.removeEventListener(`mousedown`,f),e.removeEventListener(`touchstart`,p),i=!1},g=()=>{var e;let t=[];t.push(r`<button
                            onClick=${()=>{i?h():m(),g()}}
                        >
                            ${i?`stop`:`start`}
                        </button>`),t.push(r`<button
                            onClick=${()=>{navigator.clipboard.writeText(a)}}
                        >
                            copy
                        </button>`),t.push(r`<input
                            id="n2i-recorder-factor"
                            type="number"
                            step="0.1"
                            value=${s}
                            onInput=${e=>{s=parseFloat(e.target.value)}}
                        />`),t.push(r`<pre>${a}</pre>`),(e=window)==null||(e=e.n2iInfos)==null||e.set(`recorder`,t)};g()}u(),d()})})}export{e as init};
//# sourceMappingURL=infos-ByBriRL_.js.map