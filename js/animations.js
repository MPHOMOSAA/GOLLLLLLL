const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

revealElements.forEach((element) => revealObserver.observe(element));

const floralBg = document.createElement("div");
floralBg.className = "floral-bg";
floralBg.innerHTML = "<span></span><span></span><span></span><span></span>";
document.body.prepend(floralBg);

window.addEventListener("scroll", () => {
  document.documentElement.style.setProperty("--scroll-y", `${window.scrollY * 0.05}px`);
}, { passive: true });

let lastPetalTime = 0;
let petalIndex = 0;

function createCursorPetal(event) {
  const now = performance.now();
  if (now - lastPetalTime < 55 || window.matchMedia("(pointer: coarse)").matches) return;
  lastPetalTime = now;

  const petal = document.createElement("span");
  petal.className = "cursor-petal";
  petal.style.setProperty("--x", `${event.clientX - 9}px`);
  petal.style.setProperty("--y", `${event.clientY - 9}px`);
  petal.style.setProperty("--r", `${(petalIndex * 37) % 180}deg`);
  document.body.appendChild(petal);
  petalIndex += 1;
  setTimeout(() => petal.remove(), 980);
}

window.addEventListener("pointermove", createCursorPetal, { passive: true });
