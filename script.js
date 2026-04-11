const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  }
);

document.querySelectorAll(
  [
    ".section",
    ".hero-copy",
    ".hero-card",
    ".project-card",
    ".blog-post",
    ".work-row",
    ".service-card",
    ".testimonial",
    ".blog-preview-card",
    ".newsletter-strip",
    ".footer-cta",
    ".marquee-wrap",
  ].join(", ")
).forEach((element) => {
  element.classList.add("reveal");
  observer.observe(element);
});
