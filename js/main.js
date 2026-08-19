document.addEventListener("DOMContentLoaded", () => {
  // ---------- Preloader ----------
  const preloader = document.getElementById("preloader");
  window.addEventListener("load", () => {
    setTimeout(() => {
      preloader?.classList.add("loaded");
    }, 300);
  });

  // ---------- Footer year ----------
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---------- Navbar scroll state ----------
  const navbar = document.getElementById("navbar");
  const backToTop = document.getElementById("back-to-top");

  function handleScrollState() {
    const scrolled = window.scrollY > 40;
    navbar?.classList.toggle("scrolled", scrolled);

    if (backToTop) {
      backToTop.classList.toggle("opacity-0", !scrolled);
      backToTop.classList.toggle("pointer-events-none", !scrolled);
      backToTop.classList.toggle("translate-y-4", !scrolled);
    }
  }
  document.addEventListener("scroll", handleScrollState, { passive: true });
  handleScrollState();

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ---------- Mobile menu ----------
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  function closeMenu() {
    menuBtn?.classList.remove("open");
    mobileMenu?.classList.remove("open");
    mobileMenu?.classList.add("translate-x-full");
    document.body.classList.remove("overflow-hidden");
  }

  function openMenu() {
    menuBtn?.classList.add("open");
    mobileMenu?.classList.remove("translate-x-full");
    mobileMenu?.classList.add("open");
    document.body.classList.add("overflow-hidden");
  }

  menuBtn?.addEventListener("click", () => {
    const isOpen = mobileMenu?.classList.contains("open");
    isOpen ? closeMenu() : openMenu();
  });

  document.querySelectorAll('[data-link]').forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // ---------- Active nav link on scroll ----------
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );
  sections.forEach((section) => sectionObserver.observe(section));

  // ---------- Scroll reveal ----------
  const revealEls = document.querySelectorAll("[data-reveal]");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute("data-reveal-delay") || 0;
          setTimeout(() => entry.target.classList.add("revealed"), Number(delay));
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  // ---------- Typing effect ----------
  const typedEl = document.getElementById("typed-role");
  const roles = [
    "Software Developer",
    "UI/UX Designer",
    "WordPress & Shopify Developer",
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeLoop() {
    if (!typedEl) return;
    const current = roles[roleIndex];

    if (!deleting) {
      charIndex++;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(typeLoop, 1600);
        return;
      }
    } else {
      charIndex--;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(typeLoop, deleting ? 40 : 80);
  }
  typeLoop();

  // ---------- Counter animation ----------
  const counters = document.querySelectorAll(".counter");
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.getAttribute("data-target")) || 0;
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 60));

        function tick() {
          current += step;
          if (current >= target) {
            el.textContent = target;
          } else {
            el.textContent = current;
            requestAnimationFrame(tick);
          }
        }
        tick();
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((c) => counterObserver.observe(c));

  // ---------- Tilt effect on project cards (desktop only) ----------
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (canHover) {
    document.querySelectorAll(".tilt-card").forEach((card) => {
      const inner = card.querySelector(".tilt-card-inner");
      if (!inner) return;

      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateX = ((y / rect.height) - 0.5) * -10;
        const rotateY = ((x / rect.width) - 0.5) * 10;
        inner.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      });

      card.addEventListener("mouseleave", () => {
        inner.style.transform = "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";
      });
    });

    // ---------- Cursor glow ----------
    const glow = document.getElementById("cursor-glow");
    if (glow) {
      window.addEventListener("mousemove", (e) => {
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
      });

      document.querySelectorAll("a, button, .skill-card, .tilt-card").forEach((el) => {
        el.addEventListener("mouseenter", () => {
          glow.style.transform = "translate(-50%, -50%) scale(1.8)";
        });
        el.addEventListener("mouseleave", () => {
          glow.style.transform = "translate(-50%, -50%) scale(1)";
        });
      });
    }
  }

  // ---------- Project filter tabs ----------
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll("#project-grid .tilt-card");
  const noResults = document.getElementById("no-results");

  function applyFilter(filter) {
    let visibleCount = 0;
    projectCards.forEach((card) => {
      const match = filter === "all" || card.getAttribute("data-category") === filter;
      if (match) {
        visibleCount++;
        card.classList.remove("hidden");
        card.classList.remove("filter-pop");
        void card.offsetWidth;
        card.classList.add("filter-pop");
      } else {
        card.classList.add("hidden");
      }
    });
    noResults?.classList.toggle("hidden", visibleCount !== 0);
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      applyFilter(btn.getAttribute("data-filter"));
    });
  });

  // ---------- Contact form (placeholder submit) ----------
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    status?.classList.remove("hidden");
    form.reset();
    setTimeout(() => status?.classList.add("hidden"), 5000);
  });
});
