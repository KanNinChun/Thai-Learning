(function () {
  "use strict";
  if (window.location.protocol !== "file:") return;

  function show() {
    if (document.getElementById("fileProtocolGuard")) return;
    var box = document.createElement("div");
    box.id = "fileProtocolGuard";
    box.setAttribute("role", "alert");
    box.style.cssText = [
      "position:fixed",
      "inset:0",
      "z-index:2147483647",
      "display:flex",
      "align-items:center",
      "justify-content:center",
      "padding:24px",
      "background:rgba(2,6,23,.88)",
      "color:#0f172a",
      "font-family:system-ui,-apple-system,'Noto Sans TC',sans-serif",
    ].join(";");

    var card = document.createElement("div");
    card.style.cssText = [
      "max-width:640px",
      "width:100%",
      "background:#ffffff",
      "border:1px solid #f59e0b",
      "border-radius:20px",
      "padding:24px",
      "box-shadow:0 24px 60px rgba(0,0,0,.35)",
      "line-height:1.65",
    ].join(";");

    card.innerHTML =
      '<h2 style="margin:0 0 8px;font-size:19px">請用本機伺服器開啟</h2>' +
      '<p style="margin:0 0 12px;font-size:14px">這個專案使用 ES Modules，瀏覽器基於安全限制，不允許直接以 <code>file://</code> 載入模組。</p>' +
      '<p style="margin:0 0 12px;font-size:14px">請回到專案資料夾，<strong>雙擊 <code>start.bat</code></strong>，它會啟動內建靜態伺服器並自動開啟瀏覽器。</p>' +
      '<p style="margin:0;font-size:13px;color:#475569">也可以手動執行：<code>powershell -ExecutionPolicy Bypass -File tools\\serve.ps1</code></p>';

    box.appendChild(card);
    document.body.appendChild(box);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", show);
  } else {
    show();
  }
})();
