/**
 * Mike's Delights — Landing Page Interactions
 * Vanilla JS with progressive enhancement and accessible state updates.
 */

(function () {
  "use strict";

  // -------------------------------------------------------------------------
  // Sticky Header Scroll State
  // -------------------------------------------------------------------------
  const siteHeader = document.getElementById("site-header");
  const updateHeader = () => {
    if (!siteHeader) return;
    siteHeader.classList.toggle("scrolled", window.scrollY > 36);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // -------------------------------------------------------------------------
  // Mobile Navigation Drawer
  // -------------------------------------------------------------------------
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");

  const setDrawerOpen = (isOpen) => {
    if (!mobileToggle || !mobileDrawer) return;
    mobileToggle.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    mobileDrawer.classList.toggle("open", isOpen);
  };

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener("click", () => {
      const expanded = mobileToggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!expanded);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setDrawerOpen(false);
    });
  }

  // -------------------------------------------------------------------------
  // Menu Category Filters
  // -------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll(".filter-btn");
  const menuGroups = document.querySelectorAll(".menu-group[data-category]");
  const sidesSpecialsGrid = document.querySelector(".sides-specials-grid");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      menuGroups.forEach((group) => {
        const match = filter === "all" || group.dataset.category === filter;
        group.classList.toggle("is-hidden", !match);
      });

      if (sidesSpecialsGrid) {
        const onlySidesOrSpecials = filter === "sides" || filter === "specials";
        sidesSpecialsGrid.classList.toggle("single-col", onlySidesOrSpecials);
      }
    });
  });

  // -------------------------------------------------------------------------
  // Inquiry Tab Switcher & Deep Links
  // -------------------------------------------------------------------------
  const inquiryTabs = document.querySelectorAll(".inquiry-tab");
  const inquiryTypeInput = document.getElementById("inquiry-type-input");
  const cateringFields = document.getElementById("catering-fields");
  const communityFields = document.getElementById("community-fields");
  const messageLabel = document.getElementById("message-label");
  const messageInput = document.getElementById("input-message");
  const inquiryForm = document.getElementById("inquiry-form");
  const formSuccess = document.getElementById("form-success");
  const formError = document.getElementById("form-error");
  const submitBtn = document.getElementById("inquiry-submit-btn");

  const tabMeta = {
    catering: {
      label: "Event Details or Message",
      placeholder: "Share your target date, neighborhood, menu questions, or combo ideas...",
      cta: "Submit Catering Inquiry Preview",
    },
    community: {
      label: "How Would You Like to Connect?",
      placeholder: "Tell us about your organization, outreach idea, or how you'd like to support neighbors in Las Vegas...",
      cta: "Submit Partnership Interest Preview",
    },
    updates: {
      label: "Optional Note",
      placeholder: "Let us know what dishes or neighborhoods you'd love to see Mike's Delights visit!",
      cta: "Sign Up for Launch Updates Preview",
    },
  };

  const activateInquiryTab = (tabName) => {
    const meta = tabMeta[tabName] ? tabName : "catering";

    inquiryTabs.forEach((tab) => {
      const isActive = tab.dataset.tab === meta;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    if (inquiryTypeInput) inquiryTypeInput.value = meta;
    if (cateringFields) cateringFields.hidden = meta !== "catering";
    if (communityFields) communityFields.hidden = meta !== "community";
    if (messageLabel) messageLabel.textContent = tabMeta[meta].label;
    if (messageInput) messageInput.placeholder = tabMeta[meta].placeholder;
    if (submitBtn) submitBtn.textContent = tabMeta[meta].cta;
    if (formError) formError.hidden = true;

    // Ensure form is visible if user jumped after previously submitting
    if (inquiryForm && formSuccess && !formSuccess.hidden) {
      formSuccess.hidden = true;
      inquiryForm.hidden = false;
    }
  };

  inquiryTabs.forEach((tab) => {
    tab.addEventListener("click", () => activateInquiryTab(tab.dataset.tab));
  });

  document.querySelectorAll("[data-inquiry-tab]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      activateInquiryTab(trigger.dataset.inquiryTab);
    });
  });

  // -------------------------------------------------------------------------
  // Inquiry Form Validation & Demo Confirmation Summary
  // -------------------------------------------------------------------------
  const successSummary = document.getElementById("success-summary");
  const resetFormBtn = document.getElementById("reset-form-btn");

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (formError) formError.hidden = true;

      const name = document.getElementById("input-name")?.value.trim() || "";
      const email = document.getElementById("input-email")?.value.trim() || "";
      const type = inquiryTypeInput?.value || "catering";
      const message = messageInput?.value.trim() || "";

      if (!name) {
        showError(formError, "Please enter your name so we know who to address.");
        document.getElementById("input-name")?.focus();
        return;
      }

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError(formError, "Please enter a valid email address.");
        document.getElementById("input-email")?.focus();
        return;
      }

      let summaryText = "";
      if (type === "catering") {
        const eventType = document.getElementById("input-event-type")?.value || "Event";
        const guests = document.getElementById("input-guests")?.value;
        summaryText = `We've drafted your ${eventType.toLowerCase()} inquiry for ${name}${guests ? ` (${guests} estimated guests)` : ""} using ${email}.`;
      } else if (type === "community") {
        const role = document.getElementById("input-partner-role")?.value || "Community Mission";
        summaryText = `Thanks for caring about Las Vegas, ${name}! Your ${role.toLowerCase()} note from ${email} is ready in this preview.`;
      } else {
        summaryText = `You're on the preview list, ${name}! We'll remember ${email} for Mike's Delights North Las Vegas launch announcements.`;
      }

      if (message) {
        summaryText += " Your message has been captured below in this session preview.";
      }

      if (successSummary) successSummary.textContent = summaryText;
      const capturedBox = document.getElementById("captured-message-box");
      if (capturedBox) {
        if (message) {
          capturedBox.textContent = message;
          capturedBox.hidden = false;
        } else {
          capturedBox.textContent = "";
          capturedBox.hidden = true;
        }
      }
      inquiryForm.hidden = true;
      if (formSuccess) formSuccess.hidden = false;
    });
  }

  if (resetFormBtn && inquiryForm && formSuccess) {
    resetFormBtn.addEventListener("click", () => {
      inquiryForm.reset();
      const capturedBox = document.getElementById("captured-message-box");
      if (capturedBox) {
        capturedBox.textContent = "";
        capturedBox.hidden = true;
      }
      formSuccess.hidden = true;
      inquiryForm.hidden = false;
      activateInquiryTab(inquiryTypeInput?.value || "catering");
    });
  }

  function showError(el, msg) {
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
  }

  // -------------------------------------------------------------------------
  // Two-Person Combo Builder Modal
  // -------------------------------------------------------------------------
  const comboModal = document.getElementById("combo-modal");
  const openComboBtn = document.getElementById("open-combo-builder-btn");
  const closeComboBtn = document.getElementById("close-combo-modal");
  const applyComboBtn = document.getElementById("apply-combo-btn");
  const meatCounter = document.getElementById("meat-counter");
  const sideCounter = document.getElementById("side-counter");
  const comboError = document.getElementById("combo-error");
  const savedComboNote = document.getElementById("saved-combo-note");

  const updateComboGroup = (groupName, counterEl, maxCount) => {
    const checkboxes = comboModal.querySelectorAll(`input[name="${groupName}"]`);
    const checked = Array.from(checkboxes).filter((cb) => cb.checked);

    checkboxes.forEach((cb) => {
      const label = cb.closest(".combo-option");
      if (label) label.classList.toggle("selected", cb.checked);
    });

    if (counterEl) {
      counterEl.textContent = `${checked.length} / ${maxCount}`;
    }
    return checked;
  };

  if (comboModal) {
    ["meat", "side"].forEach((groupName) => {
      const counter = groupName === "meat" ? meatCounter : sideCounter;
      comboModal.querySelectorAll(`input[name="${groupName}"]`).forEach((cb) => {
        cb.addEventListener("change", () => {
          const checked = Array.from(comboModal.querySelectorAll(`input[name="${groupName}"]:checked`));
          if (checked.length > 2) {
            cb.checked = false;
            showError(comboError, `You can pick up to 2 ${groupName}s for the Two-Person Special.`);
          } else if (comboError) {
            comboError.hidden = true;
          }
          updateComboGroup(groupName, counter, 2);
        });
      });
    });

    if (openComboBtn) {
      openComboBtn.addEventListener("click", () => {
        if (comboError) comboError.hidden = true;
        comboModal.showModal();
      });
    }

    if (closeComboBtn) {
      closeComboBtn.addEventListener("click", () => comboModal.close());
    }

    comboModal.addEventListener("click", (event) => {
      if (event.target === comboModal) comboModal.close();
    });

    if (applyComboBtn) {
      applyComboBtn.addEventListener("click", () => {
        const meats = Array.from(comboModal.querySelectorAll('input[name="meat"]:checked')).map((el) => el.value);
        const sides = Array.from(comboModal.querySelectorAll('input[name="side"]:checked')).map((el) => el.value);

        if (meats.length !== 2 || sides.length !== 2) {
          showError(comboError, "Please select exactly 2 meats and 2 sides to complete your combo.");
          return;
        }

        const comboText = `Two-Person Soul Food Special ($30): ${meats.join(" + ")} with ${sides.join(" + ")}.`;
        if (savedComboNote) {
          savedComboNote.textContent = `Saved combo: ${meats.join(" & ")} + ${sides.join(" & ")}`;
          savedComboNote.hidden = false;
        }

        comboModal.close();
        activateInquiryTab("catering");

        if (messageInput) {
          const existing = messageInput.value.trim();
          messageInput.value = existing ? `${comboText}\n${existing}` : comboText;
        }

        document.getElementById("connect")?.scrollIntoView({ behavior: "smooth" });
      });
    }
  }

  // -------------------------------------------------------------------------
  // Concept Poster Lightbox Modal
  // -------------------------------------------------------------------------
  const posterModal = document.getElementById("poster-modal");
  const openPosterBtn = document.getElementById("open-poster-lightbox-btn");
  const posterThumbBtn = document.getElementById("poster-thumb-btn");
  const closePosterBtn = document.getElementById("close-poster-modal");

  if (posterModal) {
    const openPoster = () => posterModal.showModal();
    openPosterBtn?.addEventListener("click", openPoster);
    posterThumbBtn?.addEventListener("click", openPoster);
    closePosterBtn?.addEventListener("click", () => posterModal.close());
    posterModal.addEventListener("click", (event) => {
      if (event.target === posterModal) posterModal.close();
    });
  }

  // -------------------------------------------------------------------------
  // Subtle Scroll Reveal Animation
  // -------------------------------------------------------------------------
  const revealTargets = document.querySelectorAll(
    ".commitment-card, .value-item, .story-photo-frame, .story-copy, .dish-card, .sides-board, .special-card, .catering-copy, .catering-media, .vision-copy, .vision-poster-wrap, .connect-info, .connect-form-card"
  );

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    revealTargets.forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }
})();
