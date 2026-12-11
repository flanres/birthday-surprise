document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("footerYear").textContent = new Date().getFullYear();

// Scroll reveal: content gently appears as the page is explored.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

// Gallery lightbox.
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
document.querySelectorAll(".photo-button").forEach(button => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    if (!image || !image.complete || image.naturalWidth === 0) return;
    lightboxImage.src = button.dataset.full;
    lightbox.showModal();
  });
});
document.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) lightbox.close();
});

// Surprise reveal and a small burst of decorative particles.
document.getElementById("surpriseButton").addEventListener("click", event => {
  const message = document.getElementById("surpriseMessage");
  message.classList.add("show");
  event.currentTarget.textContent = "Happy Birthday ✦";
  for (let i = 0; i < 22; i++) {
    const particle = document.createElement("span");
    particle.className = "confetti";
    particle.textContent = ["✦", "✧", "♥"][i % 3];
    particle.style.left = `${10 + Math.random() * 80}%`;
    particle.style.setProperty("--drift", `${(Math.random() - .5) * 150}px`);
    particle.style.animationDelay = `${Math.random() * .5}s`;
    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 2400);
  }
});
