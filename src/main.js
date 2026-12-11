const motionButton = document.querySelector("#motion-toggle");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const shapes = [...document.querySelectorAll(".shape")];
const animations = [];

const movement = [
  { x: 18, y: -12, rotation: 4, scale: 1, duration: 4.8 },
  { x: -20, y: 16, rotation: -12, scale: 0.94, duration: 5.4 },
  { x: -14, y: 20, rotation: -8, scale: 1.06, duration: 5.8 },
  { x: 24, y: -10, rotation: 3, scale: 1, duration: 4.6 },
  { x: -20, y: -18, rotation: 55, scale: 0.9, duration: 6.2 },
  { x: 28, y: 12, rotation: 0, scale: 1.3, duration: 4.2 }
];

let isPlaying = false;

function updateMotionButton() {
  motionButton.textContent = isPlaying ? "Pause motion" : "Play motion";
  motionButton.setAttribute("aria-pressed", String(!isPlaying));
}

function createAnimations() {
  if (animations.length || !window.gsap) return;

  shapes.forEach((shape, index) => {
    const tween = window.gsap.to(shape, {
      ...movement[index],
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
    animations.push(tween);
  });
}

function playMotion() {
  createAnimations();
  animations.forEach((animation) => animation.play());
  isPlaying = true;
  updateMotionButton();
}

function pauseMotion() {
  animations.forEach((animation) => animation.pause());
  isPlaying = false;
  updateMotionButton();
}

if (!window.gsap) {
  motionButton.hidden = true;
} else if (reducedMotion.matches) {
  pauseMotion();
} else {
  playMotion();
}

motionButton.addEventListener("click", () => {
  if (isPlaying) pauseMotion();
  else playMotion();
});

reducedMotion.addEventListener("change", (event) => {
  if (event.matches) pauseMotion();
});

const sections = [...document.querySelectorAll("main section[id]")];
const navigationLinks = [...document.querySelectorAll(".navigation a")];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navigationLinks.forEach((link) => {
      const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
      if (isCurrent) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  });
}, { rootMargin: "-20% 0px -65% 0px", threshold: 0 });

sections.forEach((section) => sectionObserver.observe(section));
document.querySelector("#year").textContent = new Date().getFullYear();
