
// Set tahun otomatis
document.getElementById("year").textContent =
  new Date().getFullYear();

// Smooth scroll untuk anchor internal
(function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  const headerOffset = 88;

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");

      if (!id || id === "#") return;

      const el = document.querySelector(id);
      if (!el) return;

      e.preventDefault();

      const y =
        el.getBoundingClientRect().top +
        window.pageYOffset -
        headerOffset;

      window.scrollTo({
        top: y,
        behavior: "smooth"
      });

      history.pushState(null, "", id);
    });
  });
})();

// Highlight navigasi berdasarkan section
(function initActiveSection() {
  const sections = ["tentang", "skill", "portofolio", "kontak"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const navLinks = Array.from(
    document.querySelectorAll(".nav-link")
  );

  function setActive(id) {
    navLinks.forEach((a) => {
      const target = a.getAttribute("data-target");

      if (target === id) {
        a.setAttribute("aria-current", "page");
      } else {
        a.removeAttribute("aria-current");
      }
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort(
          (a, b) =>
            b.intersectionRatio - a.intersectionRatio
        )[0];

      if (visible && visible.target && visible.target.id) {
        setActive(visible.target.id);
      }
    },
    {
      root: null,
      threshold: [0.18, 0.28, 0.38, 0.48]
    }
  );

  sections.forEach((sec) => observer.observe(sec));

  // Set navigasi aktif saat halaman dimuat
  const current = sections.find(
    (sec) =>
      sec.getBoundingClientRect().top <= 120 &&
      sec.getBoundingClientRect().bottom >= 200
  );

  if (current) {
    setActive(current.id);
  }
})();

// Tombol kembali ke atas
(function initBackToTop() {
  const btn = document.getElementById("backToTop");

  function toggleBtn() {
    if (window.scrollY > 600) {
      btn.style.display = "block";
    } else {
      btn.style.display = "none";
    }
  }

  window.addEventListener("scroll", toggleBtn);
  toggleBtn();

  btn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
})();
