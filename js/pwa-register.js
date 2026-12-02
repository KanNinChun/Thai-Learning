(function () {
  "use strict";
  if (!("serviceWorker" in navigator)) return;
  if (window.location.protocol === "file:") return;

  var reloading = false;
  var hadController = Boolean(navigator.serviceWorker.controller);

  navigator.serviceWorker.addEventListener("controllerchange", function () {
    if (!hadController || reloading) return;
    reloading = true;
    window.location.reload();
  });

  window.addEventListener("load", function () {
    navigator.serviceWorker
      .register("sw.js")
      .then(function (registration) {
        if (registration.waiting) {
          registration.waiting.postMessage({ type: "SKIP_WAITING" });
        }
        registration.addEventListener("updatefound", function () {
          var installing = registration.installing;
          if (!installing) return;
          installing.addEventListener("statechange", function () {
            if (installing.state === "installed" && navigator.serviceWorker.controller) {
              installing.postMessage({ type: "SKIP_WAITING" });
            }
          });
        });
        registration.update().catch(function () {});
      })
      .catch(function () {
        // 離線快取非必要功能；註冊失敗時維持一般線上瀏覽。
      });
  });
})();
