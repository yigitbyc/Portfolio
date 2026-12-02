(() => {
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");
  const setMenu = open => {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  // Smooth scroll + close mobile menu
  document.querySelectorAll("[data-nav]").forEach(a => {
    a.addEventListener("click", e => {
      const id = a.getAttribute("href");
      const target = id && id.startsWith("#") && document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      setMenu(false);
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", id);
    });
  });

  // Prevent inactive (unconfigured) links from jumping
  document.querySelectorAll(".is-pending").forEach(a => a.addEventListener("click", e => e.preventDefault()));

  // Entrance animations
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { threshold: .12 });
    items.forEach(i => io.observe(i));
  } else items.forEach(i => i.classList.add("in"));

  // Active nav link
  const links = [...document.querySelectorAll(".nav__links a[href^='#']:not(.btn)")];
  const map = { home: "#home", about: "#about", work: "#work", contact: "#contact" };
  const spy = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === map[en.target.id]));
  }), { rootMargin: "-45% 0px -50% 0px" });
  Object.keys(map).forEach(id => spy.observe(document.getElementById(id)));
})();
