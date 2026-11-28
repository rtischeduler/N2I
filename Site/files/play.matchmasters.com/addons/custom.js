window.n2iGetLogger = function(curHost) {
    let host;
    switch (curHost) {
        case "https://play-eu.matchmasters.com/":
            host = "pinger.candivore-off.k8s.n2i.io";
            break;
        case "https://play-is.matchmasters.com/":
            host = "pinger.candivore-ojs.k8s.n2i.io";
            break;
        case "https://play-us-west.matchmasters.com/":
            host = "pinger.candivore-osj.k8s.n2i.io";
            break;
        case "https://play-us-east.matchmasters.com/":
            host = "pinger.candivore-oab.k8s.n2i.io";
            break;
        case "https://play-seoul.matchmasters.com/":
            host = "pinger.shared-ose.k8s.n2i.io";
            break;
        case "https://play-mumbai.matchmasters.com/":
            host = "pinger.shared-omu.k8s.n2i.io";
            break;
        case "https://play-singapore.matchmasters.com/":
            host = "pinger.shared-osg.k8s.n2i.io";
            break;
        case "https://play-saopaulo.matchmasters.com/":
            host = "pinger.shared-osp.k8s.n2i.io";
            break;
        default:
            host = (new URL(`https://pinger${curHost.slice(curHost.indexOf('.'))}`)).host;
            break;
    }
    return host;
}

export function init() {
    let referrer = null;
    addEventListener("n2i_init_values", (e) => {
        referrer = e?.detail?.referrer;
    });

    addEventListener("n2i_backend_request_container_end", (infos) => {
        if (config.configSet == "default") {
            const sessionId = window.n2iGetSessionId();
            if (sessionId) {
                dbg("save sessionId to url");
                n2iAddParamToLocation("sessionId", sessionId);
            }
        }
    });

    const waitActivityEvent = "n2i_pip3d_draw_wait_activity_start"

    const closePayment = () => {
        const data = JSON.stringify('{"event":"close","data":{}}');
        n2i.sendDeeplink("com.funtomic.matchmasters", `acnative-matchmasters://action?data=${data}`);
    }

    const waitActivityHandler = () => {
        dbg("wait_activity start");
        removeEventListener(waitActivityEvent, waitActivityHandler);

        closePayment();
    }
    addEventListener(waitActivityEvent, waitActivityHandler);

    // "n2i_connected"
    addEventListener("n2i_pip3d_connected", function() {
        setTimeout(() => {
            dbg("remove wait_activity listener");

            removeEventListener(waitActivityEvent, waitActivityHandler);
        }, 3000);
    })

    addEventListener("n2i_iframe_load_end", (ev) => {
        const url = ev.detail;
        if (url.includes("appchargestore.com")) {
            addEventListener("n2i_iframe_unload", (ev) => {
                const reason = ev.detail;
                if (reason == "back") {
                    dbg("frame unload because of back: closePayment");
                    closePayment();
                }
            }, { once: true });
        }
    });


    addEventListener("n2i_pip3d_connected", function(e) {
        const deeplinkURL = new URL("matchmasters://n2i/clientInfos")
        const pip3d = (e.detail[0] ?? {});

        let ip = pip3d?.connectInfos?.remoteAddr;
        if (ip) {
            ip = ip.split(":")[0]; // remove port if there is one
            dbg("ip", ip);
            deeplinkURL.searchParams.set("ip", ip);
        }

        const lang = navigator.language;
        if (lang) {
            deeplinkURL.searchParams.set("lang", lang);
        }

        // iframe
        const iframe = window.self !== window.top;
        deeplinkURL.searchParams.set("iframe", iframe);
        if (iframe) {
            const yoyoo = document.referrer.includes("yo-yoo.co.il");
            deeplinkURL.searchParams.set("disable_joinus", true);
            deeplinkURL.searchParams.set("disable_support", !yoyoo);
            deeplinkURL.searchParams.set("disable_invite_ua", true);
        }

        const domain = new URL(window.location.href).host;
        deeplinkURL.searchParams.set("domain", domain);
        if (referrer) {
            let url = new URL(referrer);
            if (iframe) {
                deeplinkURL.searchParams.set("domain", url.host);
                deeplinkURL.searchParams.set("iframe_domain", domain);
            } else {
                deeplinkURL.searchParams.set("referrer", url.host);
            }
        }

        const roomCode = window.CrazyGames?.SDK.game.getInviteParam("roomCode") ?? config?.roomCode;
        if (roomCode) {
            deeplinkURL.searchParams.set("room_code", roomCode);
        }
        if (window.CrazyGames?.SDK.game.isInstantMultiplayer) {
            deeplinkURL.searchParams.set("start_multiplayer", true);
        }
        config.deeplinksURI = deeplinkURL.href;
    });

    let sendGameInviteLink = true;
    let clickInterval = 30;
    const handleRoomCode = debounce(roomCode => {
        dispatchCustomEvent("n2i_game_invite", roomCode);
        sendGameInviteLink = true;
    }, clickInterval * 10);
    addEventListener('n2i_share_notify', function (event) {
      const shareData = event.detail;
      const roomCode = shareData?.text?.match(/.*\/(.*?) .*/);
      if (roomCode?.length > 0) {
        info("RoomCode ", roomCode[1]);
        if (sendGameInviteLink)
          dispatchCustomEvent("n2i_game_invite_link", roomCode[1]);
        else
          handleRoomCode(roomCode[1]);
      } else {
        info("RoomCode not found in custom packet ", event.detail)
      }
    });

    if (config.adNetwork == "crazygames") {
        function click(x, y) {
            return new Promise(resolve => {
                pip3d_ctx?.injectMouseEvent(1, x, y);
                pip3d_ctx?.injectMouseEvent(0, x, y);
                setTimeout(resolve, clickInterval);
            });
        }
        addEventListener("n2i_pip3d_draw_invite_start", function() {
            sendGameInviteLink = false;
            const ys = [
                0.68, 0.71, 0.74,
                // tournaments
                0.38, 0.41, 0.44,
            ];
            let p = Promise.resolve();
            for (const y of ys)
                p = p.then(() => { return click(0.58, y); });
            p.then(() => {
                setTimeout(() => {
                    sendGameInviteLink = true;
                }, 1000);
            });
        });
        addEventListener("n2i_pip3d_draw_invite_end", function() {
            window.CrazyGames.SDK.game.hideInviteButton();
        });
    }

    addEventListener("n2i_assets_load_end", function() {
        if (!localStorageImpersonator.getItem(config.appBackupsName))
            BACKEND.reset();
    });

    if (window.self == window.parent && config.adNetwork == "h5" && device.desktop()) {
        setBanners();
    }
}

function setBanners () {
    // var leftBannerUrl = config.imagesCommonBaseUrl + "static/banner-left-bird-qr-code.png";
    var rightBannerUrl = config.imagesCommonBaseUrl + "static/banner-right-alpha.png";

    var src = document.querySelector("body");
    // src.style["background-image"] = (
    //     "url(" + leftBannerUrl + "),"
    //     + "url(" + rightBannerUrl + ")"
    // );
    // src.style["background-repeat"] = "no-repeat, no-repeat";
    // src.style["background-position"] = "left, right";

    src.style["background-image"] = (
        "url(" + rightBannerUrl + ")"
    );
    src.style["background-repeat"] = "no-repeat";
    src.style["background-position"] = "right";

    // var leftBanner = new Image();
    // leftBanner.src = leftBannerUrl;
    // leftBanner.onload = function () {
    //     window.leftBannerWidth = leftBanner.width;
    //     window.leftBannerHeight = leftBanner.height;
    //     resizeBanners();
    // };
    var rightBanner = new Image();
    rightBanner.src = rightBannerUrl;
    rightBanner.onload = function () {
        window.rightBannerWidth = rightBanner.width;
        window.rightBannerHeight = rightBanner.height;
        resizeBanners();
    };

    resizeBanners();
    addEventListener("n2i_ready", (event) => {
        resizeBanners();
    });
    addEventListener("resize", (event) => {
        resizeBanners();
        setTimeout(resizeBanners, 500);
        setTimeout(resizeBanners, 1000);
        setTimeout(resizeBanners, 1500);
    });
}

function resizeBanners() {
    var src = document.querySelector("body");

    var blackSpaceSeparator = 8; // px
    var canvasWidth = parseInt(document.getElementById("n2i-canvas").style.width);
    var blackBorderWidth = (window.innerWidth - canvasWidth) / 2;

    if (blackBorderWidth < 100) {
        src.style["background-size"] = "0%, 0%";
        return;
    }

    // var newLeftBannerWidth = Math.min(
    //         blackBorderWidth,
    //         window.leftBannerWidth ?? 0
    // ) / window.leftBannerWidth;
    // var newLeftBannerHeight = Math.min(
    //     window.innerHeight,
    //     window.leftBannerHeight ?? 0
    // ) / window.leftBannerHeight;
    var newrightBannerWidth = Math.min(
       blackBorderWidth,
        window.rightBannerWidth ?? 0
    ) / window.rightBannerWidth;
    var newrightBannerHeight = Math.min(
        window.innerHeight,
        window.rightBannerHeight ?? 0
    ) / window.rightBannerHeight;
    // var leftBannerResize = Math.min(newLeftBannerWidth, newLeftBannerHeight);
    var rightBannerResize = Math.min(newrightBannerWidth, newrightBannerHeight);
    src.style["background-size"] = [
        // ((leftBannerResize * window.leftBannerWidth) - blackSpaceSeparator) + "px " + leftBannerResize * window.leftBannerHeight + "px",
        ((rightBannerResize * window.rightBannerWidth) - blackSpaceSeparator) + "px " + rightBannerResize * window.rightBannerHeight + "px"
    ].join(", ");
    // src.style["background-position"] = (
    //     "left " + (blackBorderWidth - leftBannerResize * window.leftBannerWidth)+"px center"
    //     + ", right " + (blackBorderWidth - rightBannerResize * window.rightBannerWidth)+"px center"
    // );
    src.style["background-position"] = (
        "right " + (blackBorderWidth - rightBannerResize * window.rightBannerWidth)+"px bottom"
    );
}
