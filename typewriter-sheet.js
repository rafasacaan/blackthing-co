/* blackthing&co — faded typewriter strike variation (inspired by le bateleur)
   Deterministic PRNG so every character always lands identically: a printed sheet, not an animation. */
(function () {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var seed = 7;
  function rnd() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }
  function between(a, b) {
    return a + (b - a) * rnd();
  }

  function strike(node) {
    if (node.nodeType === 3) {
      var text = node.nodeValue;
      if (!text.trim()) return;
      var frag = document.createDocumentFragment();
      var word = null;
      for (var i = 0; i < text.length; i++) {
        var ch = text.charAt(i);
        if (ch === " " || ch === "\n" || ch === "\t") {
          word = null;
          frag.appendChild(document.createTextNode(ch));
          continue;
        }
        if (!word) {
          word = document.createElement("span");
          word.className = "w";
          frag.appendChild(word);
        }
        var g = document.createElement("span");
        g.className = "g";
        g.textContent = ch;
        var r = rnd();
        var weight = r < 0.16 ? between(0.3, 0.6) : r > 0.86 ? 0 : between(0, 0.14);
        var opac = r > 0.86 ? between(0.62, 0.82) : between(0.88, 1);
        g.style.setProperty("--dy", between(-0.26, 0.26).toFixed(2) + "px");
        g.style.setProperty("--rot", between(-0.35, 0.35).toFixed(2) + "deg");
        g.style.setProperty("--w", weight.toFixed(2) + "px");
        g.style.setProperty("--op", opac.toFixed(2));
        word.appendChild(g);
      }
      node.parentNode.replaceChild(frag, node);
    } else if (node.nodeType === 1 && node.tagName !== "SCRIPT" && node.tagName !== "SVG") {
      Array.prototype.slice.call(node.childNodes).forEach(strike);
    }
  }

  function init() {
    var nodes = document.querySelectorAll(".type-scan");
    for (var i = 0; i < nodes.length; i++) strike(nodes[i]);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
