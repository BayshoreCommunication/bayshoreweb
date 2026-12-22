"use client";
import { useEffect } from "react";

const Facebook = () => {
  useEffect(() => {
    let aosCancelled = false;
    const initAos = () => {
      if (aosCancelled) return;
      import("./AosInit")
        .then(({ initAos: runAos }) => {
          if (!aosCancelled) {
            runAos();
          }
        })
        .catch(() => {});
    };

    let idleId: number | undefined;
    let aosTimer: ReturnType<typeof setTimeout> | undefined;
    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      idleId = (window as any).requestIdleCallback(initAos, { timeout: 2500 });
    } else {
      aosTimer = setTimeout(initAos, 1500);
    }

    let fbLoaded = false;
    const loadFacebookChat = () => {
      if (fbLoaded || typeof document === "undefined") return;
      fbLoaded = true;

      const chatbox = document.getElementById("fb-customer-chat");
      if (chatbox) {
        chatbox.setAttribute("page_id", "102729218222643");
        chatbox.setAttribute("attribution", "biz_inbox");
      }

      (window as any).fbAsyncInit = function () {
        if ((window as any).FB) {
          (window as any).FB.init({
            xfbml: true,
            version: "v15.0",
          });
        }
      };

      if (!document.getElementById("facebook-jssdk")) {
        const js = document.createElement("script");
        js.id = "facebook-jssdk";
        js.async = true;
        js.defer = true;
        js.src = "https://connect.facebook.net/en_US/sdk/xfbml.customerchat.js";
        const fjs = document.getElementsByTagName("script")[0];
        if (fjs?.parentNode) {
          fjs.parentNode.insertBefore(js, fjs);
        } else {
          document.body.appendChild(js);
        }
      }
    };

    const interactionEvents = [
      "scroll",
      "pointerdown",
      "keydown",
      "touchstart",
    ];
    const onFirstInteraction = () => {
      loadFacebookChat();
      interactionEvents.forEach((evt) =>
        window.removeEventListener(evt, onFirstInteraction)
      );
    };
    interactionEvents.forEach((evt) =>
      window.addEventListener(evt, onFirstInteraction, {
        once: true,
        passive: true,
      })
    );
    const fbTimer = setTimeout(loadFacebookChat, 6000);

    return () => {
      aosCancelled = true;
      if (idleId !== undefined && "cancelIdleCallback" in window) {
        (window as any).cancelIdleCallback(idleId);
      }
      if (aosTimer) clearTimeout(aosTimer);
      clearTimeout(fbTimer);
      interactionEvents.forEach((evt) =>
        window.removeEventListener(evt, onFirstInteraction)
      );
    };
  }, []);

  return (
    <div>
      <div id="fb-root"></div>
      <div id="fb-customer-chat" className="fb-customerchat"></div>
    </div>
  );
};

export default Facebook;
