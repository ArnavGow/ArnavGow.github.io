// Play muted loops only while on screen; respect reduced-motion (poster only).
(() => {
  const videos = document.querySelectorAll("video");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;

  const io = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) {
        if (target.preload === "none") target.preload = "auto";
        target.play().catch(() => {});
      } else {
        target.pause();
      }
    }
  }, { threshold: 0.25 });

  videos.forEach((v) => io.observe(v));
})();
