// While the photos scroll, the details stay in view on the side.
// If they are taller than the window they stick by their bottom edge.
const info = document.querySelector(".info");
function place() {
  info.style.top = Math.min(112, window.innerHeight - info.offsetHeight - 24) + "px";
}
window.addEventListener("resize", place);
window.addEventListener("load", place);
place();

// On the phone the details are below the photos: their arrival would play
// out of sight, so each block rises when it is scrolled into view.
const oneColumn = getComputedStyle(document.querySelector(".product")).flexDirection === "column";
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (oneColumn && !calm && "IntersectionObserver" in window) {
  const seenBlock = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      seenBlock.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".shot, .info > *").forEach((el) => {
    el.classList.add("reveal");
    seenBlock.observe(el);
  });
  document.body.classList.add("scroll-in");
}
