(function () {
  "use strict";

  const config = window.PORTFOLIO_CONFIG || {};
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Page Loader
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById("preloader");
  function hidePreloader() {
    if (!preloader || preloader.classList.contains("is-hidden")) return;
    preloader.classList.add("is-hidden");
    preloader.setAttribute("aria-hidden", "true");
  }
  window.addEventListener("load", () => setTimeout(hidePreloader, 280));
  setTimeout(hidePreloader, 1600);

  /* ------------------------------------------------------------------------
     2. Dark / Light Theme Toggle
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const THEME_KEY = "sastha-portfolio-theme";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeToggle) {
      const next = theme === "dark" ? "light" : "dark";
      themeToggle.setAttribute("aria-label", `Switch to ${next} mode`);
      themeToggle.setAttribute("aria-pressed", String(theme === "light"));
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY);
  applyTheme(savedTheme === "light" ? "light" : "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem(THEME_KEY, next);
    });
  }

  /* ------------------------------------------------------------------------
     3. Sticky Navbar, Animated Hamburger & Scroll Spy
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const navLinks = Array.from(document.querySelectorAll(".nav-link, .mobile-drawer-link"));

  function setDrawerOpen(open) {
    if (!hamburger || !mobileDrawer) return;
    hamburger.setAttribute("aria-expanded", String(open));
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("nav-open", open);
  }

  if (hamburger && mobileDrawer) {
    hamburger.addEventListener("click", () => {
      const isOpen = hamburger.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
        setDrawerOpen(false);
        hamburger.focus();
      }
    });

    document.addEventListener("click", (e) => {
      if (
        mobileDrawer.classList.contains("is-open") &&
        !mobileDrawer.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        setDrawerOpen(false);
      }
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (navbar) {
        navbar.classList.toggle("is-scrolled", window.scrollY > 18);
      }
    },
    { passive: true }
  );

  // Scroll Spy for Section Links
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  if ("IntersectionObserver" in window && sections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("is-active", matches);
          });
        });
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: 0 }
    );
    sections.forEach((sec) => spyObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     4. Typing Text Animation
     ------------------------------------------------------------------------ */
  const typingTarget = document.getElementById("typing-text");
  const roles = Array.isArray(config.typingRoles) && config.typingRoles.length
    ? config.typingRoles
    : ["AI & Web Developer", "Computer Science Engineering"];

  if (typingTarget) {
    if (prefersReducedMotion) {
      typingTarget.textContent = roles[0];
    } else {
      let roleIndex = 0;
      let charIndex = 0;
      let deleting = false;

      function tickTyping() {
        const currentRole = roles[roleIndex];
        if (!deleting) {
          charIndex += 1;
          typingTarget.textContent = currentRole.slice(0, charIndex);
          if (charIndex === currentRole.length) {
            deleting = true;
            setTimeout(tickTyping, 1750);
            return;
          }
          setTimeout(tickTyping, 68);
        } else {
          charIndex -= 1;
          typingTarget.textContent = currentRole.slice(0, charIndex);
          if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(tickTyping, 340);
            return;
          }
          setTimeout(tickTyping, 38);
        }
      }
      tickTyping();
    }
  }

  /* ------------------------------------------------------------------------
     5. Resume Button Configuration
     ------------------------------------------------------------------------ */
  const resumeBtn = document.getElementById("download-resume-btn");
  if (resumeBtn && config.resumeUrl) {
    resumeBtn.setAttribute("href", config.resumeUrl);
  }

  /* ------------------------------------------------------------------------
     6. Configurable Skills Progress Indicators
     ------------------------------------------------------------------------ */
  const skillCards = Array.from(document.querySelectorAll(".skill-card[data-skill]"));

  function configureSkillCard(card) {
    const key = card.getAttribute("data-skill");
    const skillCfg = (config.skills && config.skills[key]) || {};
    const badge = card.querySelector(".skill-badge");
    const stageEl = card.querySelector(".skill-stage");
    const fillEl = card.querySelector(".skill-fill");
    const footLeft = card.querySelector(".skill-foot-left");
    const footRight = card.querySelector(".skill-foot-right");

    if (stageEl && skillCfg.stage) {
      stageEl.textContent = skillCfg.stage;
    }

    const pct = typeof skillCfg.percentage === "number"
      ? Math.max(0, Math.min(100, skillCfg.percentage))
      : null;

    if (pct !== null) {
      if (badge) badge.textContent = `${pct}%`;
      if (footLeft) footLeft.textContent = "Configured Proficiency";
      if (footRight) footRight.textContent = `${pct} / 100`;
      if (fillEl) {
        fillEl.classList.remove("skill-fill--configurable");
        fillEl.dataset.targetWidth = `${pct}%`;
      }
    } else {
      if (badge) badge.textContent = skillCfg.stage || "Active Stack";
      if (footLeft) footLeft.textContent = "Percentage configurable in js/config.js";
      if (footRight) footRight.textContent = "Verified skill";
      if (fillEl) {
        fillEl.classList.add("skill-fill--configurable");
        fillEl.dataset.targetWidth = "100%";
      }
    }
  }

  skillCards.forEach(configureSkillCard);

  function animateSkillFill(card) {
    const fillEl = card.querySelector(".skill-fill");
    if (!fillEl || fillEl.dataset.animated === "true") return;
    fillEl.dataset.animated = "true";
    fillEl.style.width = fillEl.dataset.targetWidth || "100%";
  }

  /* ------------------------------------------------------------------------
     7. Scroll-Triggered Reveals (GSAP + ScrollTrigger with IO Fallback)
     ------------------------------------------------------------------------ */
  const revealNodes = Array.from(document.querySelectorAll(".reveal-up"));

  function revealImmediately(el) {
    el.classList.add("is-visible");
    if (el.classList.contains("skill-card")) {
      animateSkillFill(el);
    }
  }

  if (prefersReducedMotion) {
    revealNodes.forEach(revealImmediately);
  } else if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);

    window.gsap.from(".hero-stagger", {
      y: 24,
      opacity: 0,
      duration: 0.75,
      stagger: 0.08,
      ease: "power3.out",
      clearProps: "transform,opacity"
    });

    revealNodes.forEach((node) => {
      window.gsap.to(node, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: node,
          start: "top 88%",
          once: true,
          onEnter: () => {
            node.classList.add("is-visible");
            if (node.classList.contains("skill-card")) {
              animateSkillFill(node);
            }
          }
        }
      });
    });
  } else if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          revealImmediately(entry.target);
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.14 }
    );
    revealNodes.forEach((node) => revealObserver.observe(node));
  } else {
    revealNodes.forEach(revealImmediately);
  }

  /* ------------------------------------------------------------------------
     8. Project Filtering, 3D Card Tilt & Live Demo Modal
     ------------------------------------------------------------------------ */
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";
      filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));

      projectCards.forEach((card) => {
        const cats = (card.dataset.category || "").split(" ");
        const visible = filter === "all" || cats.includes(filter);
        card.hidden = !visible;
        if (visible) {
          card.classList.add("is-visible");
          card.style.opacity = "1";
          card.style.transform = "";
        }
      });
    });
  });

  // 3D Tilt on Pointer Devices
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (canHover && !prefersReducedMotion) {
    projectCards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const rotateX = (-y * 8).toFixed(2);
        const rotateY = (x * 8).toFixed(2);
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  // Bind Project GitHub URLs & Live Demo Actions
  const modal = document.getElementById("project-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalCat = document.getElementById("modal-cat");
  const modalImg = document.getElementById("modal-img");
  const modalDesc = document.getElementById("modal-desc");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalTech = document.getElementById("modal-tech");
  const modalGithub = document.getElementById("modal-github");
  const modalCloseBtn = document.getElementById("modal-close");

  function openProjectModal(card) {
    if (!modal) return;
    const title = card.querySelector(".project-title")?.textContent || "";
    const cat = card.querySelector(".project-tag")?.textContent || "";
    const desc = card.querySelector(".project-desc")?.textContent || "";
    const img = card.querySelector(".project-media img");
    const highlights = (card.dataset.highlights || "").split("|").filter(Boolean);
    const pills = Array.from(card.querySelectorAll(".tech-pill")).map((p) => p.textContent);
    const id = card.dataset.projectId;
    const projectCfg = (config.projects && config.projects[id]) || {};

    if (modalTitle) modalTitle.textContent = title;
    if (modalCat) modalCat.textContent = cat;
    if (modalDesc) modalDesc.textContent = desc;
    if (modalImg && img) {
      modalImg.src = img.src;
      modalImg.alt = img.alt;
    }
    if (modalHighlights) {
      modalHighlights.innerHTML = "";
      highlights.forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        modalHighlights.appendChild(li);
      });
    }
    if (modalTech) {
      modalTech.innerHTML = "";
      pills.forEach((label) => {
        const span = document.createElement("span");
        span.className = "tech-pill";
        span.textContent = label;
        modalTech.appendChild(span);
      });
    }
    if (modalGithub) {
      modalGithub.href = projectCfg.githubUrl || "https://github.com/maharajasastha888-ai";
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  projectCards.forEach((card) => {
    const id = card.dataset.projectId;
    const projectCfg = (config.projects && config.projects[id]) || {};
    const ghBtn = card.querySelector("[data-role='github']");
    const demoBtn = card.querySelector("[data-role='demo']");

    if (ghBtn && projectCfg.githubUrl) {
      ghBtn.href = projectCfg.githubUrl;
    }

    if (demoBtn) {
      if (projectCfg.liveUrl) {
        demoBtn.href = projectCfg.liveUrl;
        demoBtn.target = "_blank";
        demoBtn.rel = "noopener noreferrer";
      } else {
        demoBtn.addEventListener("click", (e) => {
          e.preventDefault();
          openProjectModal(card);
        });
      }
    }
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProjectModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProjectModal();
    });
  }

  /* ------------------------------------------------------------------------
     9. Contact Form Email Draft & Copy Email Button
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");
  const copyEmailBtn = document.getElementById("copy-email-btn");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contact-name").value.trim();
      const subject = document.getElementById("contact-subject").value.trim();
      const message = document.getElementById("contact-message").value.trim();
      if (!name || !subject || !message) return;

      const mailto =
        `mailto:maharajasastha888@gmail.com?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(`${message}\n\nBest regards,\n${name}`)}`;
      if (formFeedback) {
        formFeedback.textContent = "Opening your default email app with the drafted message...";
      }
      window.location.href = mailto;
    });
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = "maharajasastha888@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        if (formFeedback) formFeedback.textContent = "Email address copied to clipboard.";
      } catch {
        if (formFeedback) formFeedback.textContent = `Email: ${email}`;
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. Moving Particle & Subtle Starfield Canvas
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("starfield");
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    let stars = [];
    let rafId = null;

    function buildScene() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const particleCount = Math.min(54, Math.max(22, Math.floor(width / 26)));
      const starCount = Math.min(70, Math.max(30, Math.floor(width / 20)));

      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 2 + 1
      }));

      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.3 + 0.4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.015 + Math.random() * 0.025
      }));
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      const isLight = root.getAttribute("data-theme") === "light";
      const particleColor = isLight ? "37, 99, 235" : "0, 191, 255";
      const starColor = isLight ? "2, 132, 199" : "248, 250, 252";

      // Subtle twinkling stars
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        s.phase += s.speed;
        const alpha = (isLight ? 0.16 : 0.35) + Math.sin(s.phase) * 0.2;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${starColor}, ${Math.max(0.06, alpha)})`;
        ctx.fill();
      }

      // Moving particles & proximity lines
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${particleColor}, ${isLight ? 0.35 : 0.6})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 125) {
            const lineAlpha = (1 - dist / 125) * (isLight ? 0.12 : 0.18);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${particleColor}, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      rafId = window.requestAnimationFrame(drawFrame);
    }

    buildScene();
    drawFrame();

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(buildScene, 150);
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        drawFrame();
      }
    });
  }
})();

