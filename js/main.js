const gallery = document.querySelector(".gallery");
const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (gallery && !reducedMotion && "IntersectionObserver" in window) {
  const photos = gallery.querySelectorAll("figure");

  const photoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          photoObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 },
  );

  gallery.classList.add("is-animated");

  photos.forEach((photo, index) => {
    photo.style.transitionDelay = `${(index % 4) * 120}ms`;
    photoObserver.observe(photo);
  });
}
