// Start page helpers. No tracking, nothing stored beyond this tab.
(function () {
  var ua = navigator.userAgent || "";
  var touch = navigator.maxTouchPoints > 1;
  var isMac = /Macintosh/.test(ua) && !touch;              // an iPad also says "Macintosh", but it has touch
  var isPhone = /iPhone|iPad|iPod|Android/.test(ua) || (/Macintosh/.test(ua) && touch);
  var here = location.host + location.pathname.replace(/index\.html$/, "").replace(/\/$/, "");
  var addr = document.getElementById("addr");
  if (addr && location.protocol.indexOf("http") === 0) addr.textContent = here;

  if (isPhone) {
    document.getElementById("onPhone").hidden = false;
    var share = document.getElementById("share");
    if (navigator.share) {
      share.hidden = false;
      share.addEventListener("click", function () {
        navigator.share({ title: "TT°NN bench: start here", url: location.href.split("#")[0] }).catch(function () {});
      });
    }
  }

  // On a Mac the download starts by itself, once per tab. The button always works as well.
  var dl = document.getElementById("dl");
  var seen = false;
  try { seen = sessionStorage.getItem("ttnn-dl") === "1"; } catch (e) {}
  if (isMac && dl && !seen && !/[?&]noauto\b/.test(location.search)) {
    document.getElementById("autoNote").hidden = false;
    try { sessionStorage.setItem("ttnn-dl", "1"); } catch (e) {}
    setTimeout(function () { location.href = dl.href; }, 1800);
  }
})();
