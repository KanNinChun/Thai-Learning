(function () {
  "use strict";
  if (!("serviceWorker" in navigator)) return;
  if (window.location.protocol === "file:") return;
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").catch(function () {
      // 離線快取非必要功能；註冊失敗時維持一般線上瀏覽。
    });
  });
})();
