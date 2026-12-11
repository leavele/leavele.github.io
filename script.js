// Typing effect
const phrases = ["Networking & Distributed Computing", "Python · Hadoop · Spark", "Welcome to my GitHub Page!"];
let p = 0, c = 0, deleting = false;
const typed = document.getElementById("typed");
(function type() {
  const word = phrases[p];
  typed.textContent = word.slice(0, c);
  if (!deleting && c < word.length) c++;
  else if (deleting && c > 0) c--;
  else { deleting = !deleting; if (!deleting) p = (p + 1) % phrases.length; }
  setTimeout(type, deleting ? 40 : (c === word.length ? 1500 : 90));
})();

// Dark mode
const toggle = document.getElementById("themeToggle");
if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark");
toggle.onclick = () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
  toggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
};

// Scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("visible")),
  { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();

// Network timing info (Navigation Timing Level 2)
window.addEventListener("load", () => {
  setTimeout(() => {
    const n = performance.getEntriesByType("navigation")[0];
    const ms = v => v.toFixed(1) + " ms";
    document.getElementById("host").textContent = location.hostname;
    document.getElementById("proto").textContent = location.protocol.replace(":", "").toUpperCase();
    document.getElementById("httpv").textContent = n ? (n.nextHopProtocol || "n/a") : "n/a";
    if (n) {
      document.getElementById("dns").textContent = ms(n.domainLookupEnd - n.domainLookupStart);
      document.getElementById("tcp").textContent = ms(n.connectEnd - n.connectStart);
      document.getElementById("ttfb").textContent = ms(n.responseStart - n.requestStart);
      document.getElementById("load").textContent = ms(n.loadEventStart - n.startTime);
    }
  }, 0);
});
