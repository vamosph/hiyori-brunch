/**
 * 日和食室｜Hiyori Brunch & Coffee
 * 頁面互動邏輯：電子菜單篩選、餐點詳情視窗、純前端線上訂位展示
 */

(function () {
  "use strict";

  const categories = window.HIYORI_CATEGORIES || [];
  const tagMeta = window.HIYORI_TAG_META || {};
  const menuItems = window.HIYORI_MENU || [];

  const state = {
    activeCategory: "all",
    activeTags: new Set(),
    searchQuery: "",
    selectedTimeSlot: "09:00"
  };

  // DOM References
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  const todayGrid = document.getElementById("today-grid");
  const categoryTabsEl = document.getElementById("category-tabs");
  const tagFiltersEl = document.getElementById("tag-filters");
  const searchInput = document.getElementById("menu-search-input");
  const menuGrid = document.getElementById("menu-grid");
  const menuCountEl = document.getElementById("menu-count");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");

  // Dish Modal Elements
  const dishBackdrop = document.getElementById("dish-modal-backdrop");
  const dishImg = document.getElementById("dish-modal-img");
  const dishTags = document.getElementById("dish-modal-tags");
  const dishTitle = document.getElementById("dish-modal-title");
  const dishPrice = document.getElementById("dish-modal-price");
  const dishStory = document.getElementById("dish-modal-story");
  const dishIngredients = document.getElementById("dish-modal-ingredients");
  const dishAllergens = document.getElementById("dish-modal-allergens");
  const dishPairing = document.getElementById("dish-modal-pairing");

  // Reservation Modal Elements
  const resBackdrop = document.getElementById("reservation-modal-backdrop");
  const resFormView = document.getElementById("res-form-view");
  const resSuccessView = document.getElementById("res-success-view");
  const resForm = document.getElementById("reservation-form");
  const resDateInput = document.getElementById("res-date");
  const resGuestsSelect = document.getElementById("res-guests");
  const resNameInput = document.getElementById("res-name");
  const resPhoneInput = document.getElementById("res-phone");
  const resSeatSelect = document.getElementById("res-seat");
  const resNoteInput = document.getElementById("res-note");
  const resErrorEl = document.getElementById("res-error");
  const resSummaryCard = document.getElementById("res-summary-card");
  const resAnotherBtn = document.getElementById("res-another-btn");
  const timeSlotsContainer = document.getElementById("time-slots");

  // Helpers
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatPrice(price) {
    return `NT$ ${price}`;
  }

  function renderBadges(tags) {
    return (tags || [])
      .map((tagKey) => {
        const meta = tagMeta[tagKey];
        if (!meta) return "";
        return `<span class="badge ${meta.className}">${escapeHtml(meta.label)}</span>`;
      })
      .join("");
  }

  // Mobile Navigation Toggle
  function initNav() {
    if (!navToggle || !navLinks) return;

    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Render Today's Picks
  function renderTodayPicks() {
    if (!todayGrid) return;
    const picks = menuItems.filter((item) => item.featuredToday).slice(0, 3);

    todayGrid.innerHTML = picks
      .map(
        (item) => `
        <button type="button" class="pick-card" data-dish-id="${escapeHtml(item.id)}">
          <div class="pick-card__img">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" />
          </div>
          <div class="pick-card__body">
            <span class="pick-card__tag">${escapeHtml(item.todayTag || item.categoryLabel)}</span>
            <h3 class="pick-card__title">${escapeHtml(item.name)}</h3>
            <p class="pick-card__desc">${escapeHtml(item.shortDesc)}</p>
            <div class="pick-card__footer">
              <span>${formatPrice(item.price)}</span>
              <span class="pick-card__link">查看食材與風味 →</span>
            </div>
          </div>
        </button>
      `
      )
      .join("");
  }

  // Render Category Tabs
  function renderCategoryTabs() {
    if (!categoryTabsEl) return;

    categoryTabsEl.innerHTML = categories
      .map((cat) => {
        const count =
          cat.id === "all"
            ? menuItems.length
            : menuItems.filter((item) => item.category === cat.id).length;
        const isActive = state.activeCategory === cat.id;

        return `
          <button
            type="button"
            role="tab"
            class="tab-btn ${isActive ? "is-active" : ""}"
            data-category="${escapeHtml(cat.id)}"
            aria-selected="${String(isActive)}"
          >
            <span>${escapeHtml(cat.label)}</span>
            <span class="tab-btn__count">(${count})</span>
          </button>
        `;
      })
      .join("");
  }

  // Compute Filtered Menu
  function getFilteredItems() {
    const query = state.searchQuery.trim().toLowerCase();

    return menuItems.filter((item) => {
      if (state.activeCategory !== "all" && item.category !== state.activeCategory) {
        return false;
      }

      for (const requiredTag of state.activeTags) {
        if (!item.tags.includes(requiredTag)) {
          return false;
        }
      }

      if (query) {
        const haystack = [item.name, item.shortDesc, item.ingredients, item.categoryLabel]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }

      return true;
    });
  }

  // Render Menu Grid
  function renderMenu() {
    if (!menuGrid) return;
    const filtered = getFilteredItems();
    const hasFilter =
      state.activeCategory !== "all" ||
      state.activeTags.size > 0 ||
      state.searchQuery.trim() !== "";

    if (menuCountEl) {
      menuCountEl.textContent = `顯示 ${filtered.length} / ${menuItems.length} 道餐點`;
    }
    if (resetFiltersBtn) {
      resetFiltersBtn.hidden = !hasFilter;
    }

    if (filtered.length === 0) {
      menuGrid.innerHTML = `
        <div class="menu-empty">
          <p>找不到符合目前條件的餐點，試著放寬標籤或切換其他分類看看吧。</p>
          <button type="button" id="empty-reset-btn" class="btn btn--secondary btn--sm">
            顯示全部餐點
          </button>
        </div>
      `;
      const emptyReset = document.getElementById("empty-reset-btn");
      if (emptyReset) {
        emptyReset.addEventListener("click", resetFilters);
      }
      return;
    }

    menuGrid.innerHTML = filtered
      .map(
        (item) => `
        <button type="button" class="menu-card" data-dish-id="${escapeHtml(item.id)}">
          <div class="menu-card__media">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" />
            <span class="menu-card__category">${escapeHtml(item.categoryLabel)}</span>
          </div>
          <div class="menu-card__body">
            <div class="menu-card__head">
              <h3 class="menu-card__title">${escapeHtml(item.name)}</h3>
              <span class="menu-card__price">${formatPrice(item.price)}</span>
            </div>
            <p class="menu-card__desc">${escapeHtml(item.shortDesc)}</p>
            <div class="menu-card__tags">
              ${renderBadges(item.tags)}
            </div>
          </div>
        </button>
      `
      )
      .join("");
  }

  function resetFilters() {
    state.activeCategory = "all";
    state.activeTags.clear();
    state.searchQuery = "";

    if (searchInput) searchInput.value = "";
    if (tagFiltersEl) {
      tagFiltersEl.querySelectorAll(".filter-chip").forEach((chip) => {
        chip.classList.remove("is-active");
        chip.setAttribute("aria-pressed", "false");
      });
    }

    renderCategoryTabs();
    renderMenu();
  }

  // Bind Menu Controls
  function initMenuEvents() {
    if (categoryTabsEl) {
      categoryTabsEl.addEventListener("click", (e) => {
        const btn = e.target.closest(".tab-btn");
        if (!btn) return;
        state.activeCategory = btn.dataset.category || "all";
        renderCategoryTabs();
        renderMenu();
      });
    }

    if (tagFiltersEl) {
      tagFiltersEl.addEventListener("click", (e) => {
        const chip = e.target.closest(".filter-chip");
        if (!chip) return;
        const tag = chip.dataset.tag;
        if (!tag) return;

        if (state.activeTags.has(tag)) {
          state.activeTags.delete(tag);
          chip.classList.remove("is-active");
          chip.setAttribute("aria-pressed", "false");
        } else {
          state.activeTags.add(tag);
          chip.classList.add("is-active");
          chip.setAttribute("aria-pressed", "true");
        }

        renderMenu();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value || "";
        renderMenu();
      });
    }

    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener("click", resetFilters);
    }

    // Event delegation for opening Dish Detail Modal from Today's Picks & Menu Grid
    document.addEventListener("click", (e) => {
      const card = e.target.closest("[data-dish-id]");
      if (!card) return;
      openDishModal(card.dataset.dishId);
    });
  }

  // Modal Utilities
  function openModal(backdrop) {
    if (!backdrop) return;
    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeAllModals() {
    [dishBackdrop, resBackdrop].forEach((backdrop) => {
      if (!backdrop) return;
      backdrop.classList.remove("is-open");
      backdrop.setAttribute("aria-hidden", "true");
    });
    document.body.style.overflow = "";
  }

  function openDishModal(dishId) {
    const item = menuItems.find((m) => m.id === dishId);
    if (!item || !dishBackdrop) return;

    dishImg.src = item.image;
    dishImg.alt = item.name;
    dishTags.innerHTML = renderBadges(item.tags);
    dishTitle.textContent = item.name;
    dishPrice.textContent = formatPrice(item.price);
    dishStory.textContent = item.story;
    dishIngredients.textContent = item.ingredients;
    dishAllergens.textContent = item.allergens;
    dishPairing.textContent = item.pairing;

    openModal(dishBackdrop);
  }

  // Reservation Modal Logic
  function initReservationModal() {
    if (!resBackdrop || !resForm) return;

    // Set min/max/default date
    const today = new Date();
    const maxDate = new Date();
    maxDate.setDate(today.getDate() + 14);

    const formatDateInput = (d) => {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      return `${y}-${m}-${day}`;
    };

    if (resDateInput) {
      const todayStr = formatDateInput(today);
      resDateInput.min = todayStr;
      resDateInput.max = formatDateInput(maxDate);
      resDateInput.value = todayStr;
    }

    document.querySelectorAll("[data-open-reservation]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navLinks?.classList.remove("is-open");
        navToggle?.setAttribute("aria-expanded", "false");
        openModal(resBackdrop);
      });
    });

    if (timeSlotsContainer) {
      timeSlotsContainer.addEventListener("click", (e) => {
        const slot = e.target.closest(".time-slot");
        if (!slot) return;
        timeSlotsContainer.querySelectorAll(".time-slot").forEach((s) => s.classList.remove("is-selected"));
        slot.classList.add("is-selected");
        state.selectedTimeSlot = slot.dataset.time || "09:00";
      });
    }

    resForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (resErrorEl) resErrorEl.textContent = "";

      const dateVal = resDateInput?.value || "";
      const guestsVal = resGuestsSelect?.value || "2 位";
      const nameVal = (resNameInput?.value || "").trim();
      const phoneVal = (resPhoneInput?.value || "").trim();
      const seatVal = resSeatSelect?.value || "不指定座位";
      const noteVal = (resNoteInput?.value || "").trim();

      if (!dateVal) {
        resErrorEl.textContent = "請選擇預約日期。";
        resDateInput?.focus();
        return;
      }
      if (!nameVal) {
        resErrorEl.textContent = "請填寫聯絡人姓名。";
        resNameInput?.focus();
        return;
      }
      if (!phoneVal || phoneVal.replace(/\D/g, "").length < 8) {
        resErrorEl.textContent = "請填寫有效的聯絡電話（至少 8 碼數字）。";
        resPhoneInput?.focus();
        return;
      }

      const bookingCode = `HY-${dateVal.replace(/-/g, "").slice(2)}-${Math.floor(100 + Math.random() * 900)}`;

      resSummaryCard.innerHTML = `
        <div class="res-success__row"><span>預約編號</span><strong>${escapeHtml(bookingCode)}</strong></div>
        <div class="res-success__row"><span>日期與時段</span><strong>${escapeHtml(dateVal)} · ${escapeHtml(state.selectedTimeSlot)}</strong></div>
        <div class="res-success__row"><span>人數與座位</span><strong>${escapeHtml(guestsVal)}（${escapeHtml(seatVal)}）</strong></div>
        <div class="res-success__row"><span>訂位貴賓</span><strong>${escapeHtml(nameVal)}（${escapeHtml(phoneVal)}）</strong></div>
        ${noteVal ? `<div class="res-success__row"><span>備註需求</span><strong>${escapeHtml(noteVal)}</strong></div>` : ""}
      `;

      resFormView.hidden = true;
      resSuccessView.hidden = false;
    });

    if (resAnotherBtn) {
      resAnotherBtn.addEventListener("click", () => {
        resSuccessView.hidden = true;
        resFormView.hidden = false;
      });
    }
  }

  function initModalCloseHandlers() {
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", closeAllModals);
    });

    [dishBackdrop, resBackdrop].forEach((backdrop) => {
      if (!backdrop) return;
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
          closeAllModals();
        }
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllModals();
        navLinks?.classList.remove("is-open");
        navToggle?.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Bootstrap
  initNav();
  renderTodayPicks();
  renderCategoryTabs();
  renderMenu();
  initMenuEvents();
  initReservationModal();
  initModalCloseHandlers();
})();
