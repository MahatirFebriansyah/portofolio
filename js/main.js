(() => {
  // =========================================
  // 1. Theme Toggle (Light / Dark)
  // =========================================
  const themeToggle = document.getElementById("themeToggle");
  const root = document.documentElement;

  const setTheme = (theme) => {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    localStorage.setItem("theme", theme);
  };

  themeToggle?.addEventListener("click", () => {
    const isDark = root.getAttribute("data-theme") === "dark";
    setTheme(isDark ? "light" : "dark");
  });

  // =========================================
  // 2. Mobile Navigation Drawer
  // =========================================
  const burgerBtn = document.getElementById("burgerBtn");
  const navMenu = document.getElementById("navMenu");
  const navBackdrop = document.getElementById("navBackdrop");
  const navLinks = document.querySelectorAll(".nav-link");

  const closeNav = () => {
    if (!navMenu || !burgerBtn) return;
    navMenu.classList.remove("nav-active");
    burgerBtn.classList.remove("active");
    burgerBtn.setAttribute("aria-expanded", "false");
    navBackdrop?.classList.remove("active");
    document.body.classList.remove("nav-open");
  };

  const toggleNav = () => {
    if (!navMenu || !burgerBtn) return;
    const isOpen = navMenu.classList.toggle("nav-active");
    burgerBtn.classList.toggle("active", isOpen);
    burgerBtn.setAttribute("aria-expanded", String(isOpen));
    navBackdrop?.classList.toggle("active", isOpen);
    document.body.classList.toggle("nav-open", isOpen);
  };

  burgerBtn?.addEventListener("click", toggleNav);
  navBackdrop?.addEventListener("click", closeNav);
  navLinks.forEach((link) => link.addEventListener("click", closeNav));

  // =========================================
  // 3. Sticky Header & Scroll Progress
  // =========================================
  const siteHeader = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");

  const handleScroll = () => {
    const scrollY = window.scrollY;
    siteHeader?.classList.toggle("scrolled", scrollY > 18);
    if (scrollProgress) {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // =========================================
  // 4. Scrollspy for Active Nav Link
  // =========================================
  const sections = document.querySelectorAll("main section[id]");
  const spyObserver = new IntersectionObserver(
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
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((section) => spyObserver.observe(section));

  // =========================================
  // 5. Scroll Reveal Animation
  // =========================================
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  // =========================================
  // 6. Portfolio Category Filter
  // =========================================
  const filterBtns = document.querySelectorAll(".filter-btn");
  const portfolioCards = document.querySelectorAll(".portfolio-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle("active", isCurrent);
        b.setAttribute("aria-selected", String(isCurrent));
      });

      portfolioCards.forEach((card) => {
        const shouldShow = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !shouldShow);
        if (shouldShow) {
          card.classList.add("is-visible");
        }
      });
    });
  });

  // =========================================
  // 7. Project Detail & Multi-Image Gallery Modal
  // =========================================
  const modal = document.getElementById("portfolioModal");
  const modalCover = document.getElementById("modalCover");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalTags = document.getElementById("modalTags");
  const modalText = document.getElementById("modalText");
  const modalLink = document.getElementById("modalLink");
  const modalLinkLabel = document.getElementById("modalLinkLabel");
  const modalPrev = document.getElementById("modalPrev");
  const modalNext = document.getElementById("modalNext");
  const modalCounter = document.getElementById("modalCounter");
  const modalThumbsWrap = document.getElementById("modalThumbsWrap");
  const modalThumbs = document.getElementById("modalThumbs");
  const modalClose = document.getElementById("modalClose");
  const modalDismiss = document.getElementById("modalDismiss");

  let activeImages = [];
  let activeIndex = 0;

  const renderSlide = (index) => {
    if (!activeImages.length || !modalCover) return;
    activeIndex = (index + activeImages.length) % activeImages.length;
    modalCover.src = activeImages[activeIndex];

    if (modalCounter && activeImages.length > 1) {
      modalCounter.textContent = `${activeIndex + 1} / ${activeImages.length}`;
    }

    if (modalThumbs) {
      modalThumbs.querySelectorAll(".modal-thumb").forEach((thumb, idx) => {
        thumb.classList.toggle("active", idx === activeIndex);
        if (idx === activeIndex) {
          thumb.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
        }
      });
    }
  };

  const openModalFromCard = (card) => {
    if (!modal || !card) return;

    const {
      title = "",
      categoryLabel = "",
      cover = "",
      tags = "",
      description = "",
      link = "",
      linkLabel = "Buka Proyek",
      gallery = "",
    } = card.dataset;

    // Build image list: cover + extra gallery items (deduplicated)
    const galleryList = gallery
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    activeImages = Array.from(new Set([cover, ...galleryList].filter(Boolean)));
    activeIndex = 0;

    modalTitle.textContent = title;
    modalCategory.textContent = categoryLabel;
    modalText.textContent = description;
    modalCover.alt = title;

    // Render tags
    modalTags.innerHTML = "";
    tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .forEach((tag) => {
        const span = document.createElement("span");
        span.textContent = tag;
        modalTags.appendChild(span);
      });

    // External link
    if (link) {
      modalLink.href = link;
      modalLinkLabel.textContent = linkLabel || "Buka Proyek";
      modalLink.hidden = false;
    } else {
      modalLink.hidden = true;
    }

    // Multi-image controls & thumbnails
    const hasMultiple = activeImages.length > 1;
    modalPrev.hidden = !hasMultiple;
    modalNext.hidden = !hasMultiple;
    modalCounter.hidden = !hasMultiple;
    modalThumbsWrap.hidden = !hasMultiple;

    modalThumbs.innerHTML = "";
    if (hasMultiple) {
      activeImages.forEach((imgSrc, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `modal-thumb${idx === 0 ? " active" : ""}`;
        btn.setAttribute("aria-label", `Lihat gambar ${idx + 1}`);
        const img = document.createElement("img");
        img.src = imgSrc;
        img.alt = `${title} - preview ${idx + 1}`;
        img.loading = "lazy";
        btn.appendChild(img);
        btn.addEventListener("click", () => renderSlide(idx));
        modalThumbs.appendChild(btn);
      });
    }

    renderSlide(0);
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modalClose?.focus();
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
  };

  modalPrev?.addEventListener("click", () => renderSlide(activeIndex - 1));
  modalNext?.addEventListener("click", () => renderSlide(activeIndex + 1));

  portfolioCards.forEach((card) => {
    card.querySelectorAll(".js-open-modal").forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        openModalFromCard(card);
      });
    });

    card.querySelector(".portfolio-title")?.addEventListener("click", () => {
      openModalFromCard(card);
    });

    card.querySelector(".portfolio-cover")?.addEventListener("click", (e) => {
      if (!e.target.closest("a") && !e.target.closest("button")) {
        openModalFromCard(card);
      }
    });
  });

  modalClose?.addEventListener("click", closeModal);
  modalDismiss?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeNav();
    } else if (modal && !modal.hidden && activeImages.length > 1) {
      if (e.key === "ArrowLeft") renderSlide(activeIndex - 1);
      if (e.key === "ArrowRight") renderSlide(activeIndex + 1);
    }
  });

  // =========================================
  // 8. Copy Email Button
  // =========================================
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  copyEmailBtn?.addEventListener("click", async () => {
    const text = copyEmailBtn.dataset.copy;
    if (!text) return;
    const labelSpan = copyEmailBtn.querySelector("span");
    try {
      await navigator.clipboard.writeText(text);
      copyEmailBtn.classList.add("copied");
      if (labelSpan) labelSpan.textContent = "Tersalin!";
      setTimeout(() => {
        copyEmailBtn.classList.remove("copied");
        if (labelSpan) labelSpan.textContent = "Salin";
      }, 2000);
    } catch {
      window.location.href = `mailto:${text}`;
    }
  });

  // =========================================
  // 9. Back to Top & Form Cleanup
  // =========================================
  const backToTop = document.getElementById("backToTop");
  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("beforeunload", () => {
    for (const form of document.getElementsByTagName("form")) {
      form.reset();
    }
  });
})();
