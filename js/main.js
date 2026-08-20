const TECH_ICON_MAP = {
  "HTML5": ["fa-brands fa-html5", "#E34F26"],
  "HTML": ["fa-brands fa-html5", "#E34F26"],
  "CSS3": ["fa-brands fa-css3-alt", "#3B82C4"],
  "CSS": ["fa-brands fa-css3-alt", "#3B82C4"],
  "JavaScript": ["fa-brands fa-js", "#F0DB4F"],
  "TypeScript": ["fa-solid fa-code", "#3178C6"],
  "Angular": ["fa-brands fa-angular", "#DD0031"],
  "Bootstrap": ["fa-brands fa-bootstrap", "#8A6FDF"],
  "Tailwind CSS": ["fa-solid fa-wind", "#38BDF8"],
  "Responsive UI": ["fa-solid fa-mobile-screen-button", "#A78BFA"],
  "WordPress": ["fa-brands fa-wordpress", "#4C9EC4"],
  "Elementor": ["fa-solid fa-pen-ruler", "#FF5A9E"],
  "WooCommerce": ["fa-solid fa-cart-shopping", "#B37FCF"],
  "Shopify": ["fa-brands fa-shopify", "#95BF47"],
  "Shopify Liquid": ["fa-brands fa-shopify", "#95BF47"],
  "Node.js": ["fa-brands fa-node-js", "#6CC24A"],
  "REST APIs": ["fa-solid fa-plug", "#38BDF8"],
  "GraphQL": ["fa-solid fa-diagram-project", "#E10098"],
  "API Integrations": ["fa-solid fa-plug", "#38BDF8"],
  "APIs": ["fa-solid fa-plug", "#38BDF8"],
  "Webhooks": ["fa-solid fa-bolt", "#FBBF24"],
  "Brevo": ["fa-solid fa-envelope-open-text", "#1FD3A0"],
  "Mailchimp": ["fa-brands fa-mailchimp", "#FFE01B"],
  "Klaviyo": ["fa-solid fa-bullhorn", "#6DECB9"],
  "Gravity Forms": ["fa-solid fa-clipboard-list", "#FF8A3D"],
  "Gravity Form": ["fa-solid fa-clipboard-list", "#FF8A3D"],
  "Forms": ["fa-solid fa-clipboard-list", "#FF8A3D"],
  "Razorpay": ["fa-solid fa-credit-card", "#3395FF"],
  "PhonePe": ["fa-solid fa-mobile-screen", "#9B6FE0"],
  "Freshdesk": ["fa-solid fa-headset", "#5C8DEB"],
  "HubSpot": ["fa-brands fa-hubspot", "#FF7A59"],
  "n8n": ["fa-solid fa-diagram-project", "#EA4B71"],
  "Git": ["fa-brands fa-git-alt", "#F05032"],
  "GitHub": ["fa-brands fa-github", "#E6E6E6"],
  "SVN": ["fa-solid fa-code-branch", "#8A9BA8"],
  "AWS EC2": ["fa-brands fa-aws", "#FF9900"],
  "SFTP/FTP": ["fa-solid fa-server", "#8A9BA8"],
  "Docker": ["fa-brands fa-docker", "#2CA5E0"],
  "UI/UX": ["fa-solid fa-pen-ruler", "#F472B6"],
  "UX Design": ["fa-solid fa-pen-ruler", "#F472B6"],
  "Adobe Photoshop": ["fa-brands fa-adobe", "#4AB2FF"],
  "Photoshop": ["fa-brands fa-adobe", "#4AB2FF"],
  "Adobe Illustrator": ["fa-solid fa-bezier-curve", "#FFA53D"],
  "Responsive Design Systems": ["fa-solid fa-object-group", "#A78BFA"],
  "MySQL": ["fa-solid fa-database", "#5B9BD5"],
  "WAMP": ["fa-solid fa-server", "#8A9BA8"],
  "XAMPP": ["fa-solid fa-server", "#FB8332"],
  "MS Office": ["fa-brands fa-microsoft", "#EF6C3C"],
  "Avada Builder": ["fa-solid fa-layer-group", "#F4B740"],
  "wpBakery": ["fa-solid fa-layer-group", "#5AC8E0"],
  "Google Analytics": ["fa-brands fa-google", "#F4A93E"],
  "Gokwik Payment Gateway": ["fa-solid fa-credit-card", "#6D5EF0"],
  "Hulk Form Builder": ["fa-solid fa-clipboard-list", "#FF8A3D"],
  "Logo Design": ["fa-solid fa-paintbrush", "#F472B6"],
  "Branding": ["fa-solid fa-bullhorn", "#F472B6"],
  "Case Study": ["fa-solid fa-book-open", "#A78BFA"],
  "Reddit RSS": ["fa-brands fa-reddit-alien", "#FF4500"],
  "Slack": ["fa-brands fa-slack", "#36C5F0"],
  "OpenAI": ["fa-solid fa-robot", "#10A37F"],
  "Instagram": ["fa-brands fa-instagram", "#E1306C"],
  "YouTube": ["fa-brands fa-youtube", "#FF0000"],
  "Branding": ["fa-solid fa-bullhorn", "#F472B6"],
};

document.addEventListener("DOMContentLoaded", () => {
  // ---------- Tech tag icons + brand colors (Skills + Projects share this) ----------
  document.querySelectorAll(".tech-tag").forEach((tag) => {
    if (tag.querySelector("i")) return;
    const label = tag.textContent.trim();
    const [iconClass, color] = TECH_ICON_MAP[label] || ["fa-solid fa-tag", null];
    const icon = document.createElement("i");
    icon.className = iconClass;
    tag.textContent = "";
    tag.appendChild(icon);
    tag.appendChild(document.createTextNode(" " + label));
    if (color) {
      tag.style.color = color;
      tag.style.borderColor = color + "40";
      tag.style.background = color + "14";
    }
  });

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

  // ---------- Contact form (Web3Forms) ----------
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const submitBtn = document.getElementById("contact-submit");
  const submitLabel = document.getElementById("contact-submit-label");

  function showStatus(message, isError) {
    if (!status) return;
    status.textContent = message;
    status.classList.remove("hidden", "text-secondary", "text-red-400");
    status.classList.add(isError ? "text-red-400" : "text-secondary");
  }

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const accessKey = form.querySelector('input[name="access_key"]')?.value || "";
    if (!accessKey || accessKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
      showStatus("Form isn't configured yet — add a Web3Forms access key to start receiving messages.", true);
      return;
    }

    submitBtn && (submitBtn.disabled = true);
    submitLabel && (submitLabel.textContent = "Sending...");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();

      if (result.success) {
        showStatus("Thanks! Your message has been sent — I'll get back to you soon.", false);
        form.reset();
      } else {
        showStatus("Something went wrong sending your message. Please try again or email me directly.", true);
      }
    } catch (err) {
      showStatus("Network error — please check your connection and try again.", true);
    } finally {
      submitBtn && (submitBtn.disabled = false);
      submitLabel && (submitLabel.textContent = "Send Message");
      setTimeout(() => status?.classList.add("hidden"), 6000);
    }
  });
});
