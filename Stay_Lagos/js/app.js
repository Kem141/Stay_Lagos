window.Icons = {
  search: () => `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.8-3.8"></path></svg>`,
  heart: (filled = false) => `<svg viewBox="0 0 24 24" aria-hidden="true" class="${filled ? "filled" : ""}"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"></path></svg>`,
  star: () => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.7 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.5 6.3-.9Z"></path></svg>`,
  user: () => `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"></circle><path d="M4.5 21a7.5 7.5 0 0 1 15 0"></path></svg>`,
  message: () => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z"></path></svg>`,
  suitcase: () => `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="3"></rect><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18"></path></svg>`,
  home: () => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"></path></svg>`,
  building: () => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V5l8-3v19M12 8h8v13M7 7h2M7 11h2M7 15h2M15 11h2M15 15h2M15 19h2"></path></svg>`,
  arrow: () => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>`,
  back: () => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>`,
  sliders: () => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"></path><circle cx="16" cy="7" r="2"></circle><circle cx="8" cy="17" r="2"></circle></svg>`,
  close: () => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"></path></svg>`,
  check: () => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"></path></svg>`,
  share: () => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M8 7l4-4 4 4"></path><path d="M5 11v8h14v-8"></path></svg>`,
  map: () => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18-6 3V6l6-3 6 3 6-3v15l-6 3-6-3Z"></path><path d="M9 3v15M15 6v15"></path></svg>`,
  play: () => `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="m10 8 6 4-6 4Z"></path></svg>`,
  sparkles: () => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 1.4 4.2L18 9l-4.6 1.8L12 15l-1.4-4.2L6 9l4.6-1.8Z"></path><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8Z"></path></svg>`,
  bolt: () => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m13 2-8 12h7l-1 8 8-12h-7Z"></path></svg>`
};

window.formatNaira = (value) => "₦" + Number(value).toLocaleString("en-NG");
window.formatDate = (date) => new Intl.DateTimeFormat("en-NG", { month: "short", day: "numeric" }).format(new Date(date + "T12:00:00"));

window.StayStore = {
  getSaved() {
    return JSON.parse(localStorage.getItem("stayLagosSaved") || "[]");
  },
  isSaved(id) {
    return this.getSaved().includes(id);
  },
  toggleSaved(id) {
    const saved = this.getSaved();
    const next = saved.includes(id) ? saved.filter(x => x !== id) : [...saved, id];
    localStorage.setItem("stayLagosSaved", JSON.stringify(next));
    return next.includes(id);
  }
};

const App = {
  state: {
    page: "explore",
    selectedPropertyId: null,
    category: "All",
    searchQuery: "",
    searchFilters: { maxPrice: 300000, guests: 0 },
    lastBooking: null,
    mapUserLocation: null
  },

  init() {
    this.preventMobileZoom();
    this.bindEvents();
    this.render();
    this.finishSplash();
  },

  finishSplash() {
    const splash = document.getElementById("splash-screen");
    const app = document.getElementById("app");

    setTimeout(() => {
      splash?.classList.add("is-hidden");
      app?.classList.add("is-entering");
      setTimeout(() => app?.classList.remove("is-entering"), 500);
    }, 1250);
  },

  preventMobileZoom() {
    // Prevent Safari pinch zoom.
    ["gesturestart", "gesturechange", "gestureend"].forEach((eventName) => {
      document.addEventListener(eventName, (event) => {
        event.preventDefault();
      }, { passive: false });
    });

    // Prevent multi-touch pinch zoom while preserving one-finger scrolling.
    document.addEventListener("touchmove", (event) => {
      if (event.touches && event.touches.length > 1) {
        event.preventDefault();
      }
    }, { passive: false });

    // Prevent double-tap zoom.
    let lastTouchEnd = 0;
    document.addEventListener("touchend", (event) => {
      const now = Date.now();

      if (now - lastTouchEnd <= 320) {
        event.preventDefault();
      }

      lastTouchEnd = now;
    }, { passive: false });

    // Desktop/iPad fallback.
    document.addEventListener("dblclick", (event) => {
      event.preventDefault();
    }, { passive: false });

    // Prevent browser zoom shortcuts when used in a desktop preview.
    document.addEventListener("keydown", (event) => {
      const zoomKey = event.key === "+" || event.key === "-" || event.key === "=" || event.key === "0";

      if ((event.ctrlKey || event.metaKey) && zoomKey) {
        event.preventDefault();
      }
    });
  },

  bindEvents() {
    document.addEventListener("click", (event) => {
      const target = event.target.closest("[data-action]");
      if (!target) return;

      const action = target.dataset.action;

      if (action === "navigate") this.navigate(target.dataset.page);
      if (action === "set-category") this.setCategory(target.dataset.category);
      if (action === "open-property") this.openProperty(target.dataset.id);
      if (action === "toggle-save") this.toggleSave(target.dataset.id);
      if (action === "back") this.back();
      if (action === "open-search") this.openSearch();
      if (action === "run-search") this.runSearch();
      if (action === "open-filters") this.openFilters();
      if (action === "apply-filters") this.applyFilters();
      if (action === "close-modal") Modal.close();
      if (action === "start-booking") this.openDatePicker(target.dataset.id);
      if (action === "pick-date") this.pickDate(target.dataset.date);
      if (action === "continue-booking") this.continueBooking();
      if (action === "pay") this.pay();
      if (action === "view-trips") this.navigate("trips");
      if (action === "sign-in") this.signIn();
      if (action === "sign-out") this.signOut();
      if (action === "share") this.shareProperty(target.dataset.id);
      if (action === "message-support") this.showToast("A support conversation has been opened.");
      if (action === "open-navigation") this.openNavigation(target.dataset.id);
      if (action === "open-arrival-video") this.openArrivalVideo(target.dataset.id);
      if (action === "open-concierge") this.openConcierge();
      if (action === "ask-concierge") this.askConcierge();
      if (action === "set-mood") this.setMood(target.dataset.mood);
      if (action === "open-arrival-mode") this.openArrivalMode(target.dataset.id);
      if (action === "locate-user") this.locateUser(target.dataset.id);
      if (action === "simulate-route") this.simulateRoute(target.dataset.id);
    });

    document.addEventListener("input", (event) => {
      if (event.target.id === "search-input") {
        this.state.searchQuery = event.target.value;
        this.renderSearchResultsInline();
      }
    });
  },

  navigate(page) {
    this.state.page = page;
    this.state.selectedPropertyId = null;
    window.scrollTo({ top: 0, behavior: "smooth" });
    this.render();
  },

  back() {
    if (this.state.page === "details") this.state.page = "explore";
    else if (["search", "checkout", "success"].includes(this.state.page)) this.state.page = "details";
    else this.state.page = "explore";
    this.render();
  },

  setCategory(category) {
    this.state.category = category;
    this.state.page = "search";
    this.render();
  },

  openProperty(id) {
    this.state.selectedPropertyId = id;
    this.state.page = "details";
    Booking.setProperty(id);
    window.scrollTo({ top: 0, behavior: "instant" });
    this.render();
  },

  toggleSave(id) {
    const isSaved = StayStore.toggleSaved(id);
    this.showToast(isSaved ? "Saved to your wishlist" : "Removed from saved");
    this.render();
  },

  openSearch() {
    this.state.page = "search";
    this.render();
    setTimeout(() => document.getElementById("search-input")?.focus(), 80);
  },

  runSearch() {
    this.state.searchQuery = document.getElementById("search-input")?.value || "";
    this.render();
  },

  openFilters() {
    Modal.open(`
      <div class="modal-content">
        <div class="modal-heading">
          <button class="icon-button" data-action="close-modal">${Icons.close()}</button>
          <h2>Filters</h2>
          <span></span>
        </div>

        <label class="field-label" for="filter-price">Maximum nightly price</label>
        <div class="range-value" id="range-value">${formatNaira(this.state.searchFilters.maxPrice)}</div>
        <input id="filter-price" class="price-range" type="range" min="50000" max="300000" step="5000"
               value="${this.state.searchFilters.maxPrice}"
               oninput="document.getElementById('range-value').textContent = window.formatNaira(this.value)" />

        <label class="field-label" for="filter-guests">Minimum guests</label>
        <select id="filter-guests" class="select-field">
          ${[0,2,4,6].map(value => `<option value="${value}" ${this.state.searchFilters.guests === value ? "selected" : ""}>${value === 0 ? "Any" : value + "+ guests"}</option>`).join("")}
        </select>

        <button class="primary-button" data-action="apply-filters">Show stays</button>
      </div>
    `, { label: "Search filters" });
  },

  applyFilters() {
    this.state.searchFilters.maxPrice = Number(document.getElementById("filter-price").value);
    this.state.searchFilters.guests = Number(document.getElementById("filter-guests").value);
    Modal.close();
    this.render();
  },

  openDatePicker(id) {
    Booking.setProperty(id);
    const apartment = APARTMENTS.find(item => item.id === id);
    const available = apartment.availableDates;

    Modal.open(`
      <div class="modal-content date-modal">
        <div class="modal-heading">
          <button class="icon-button" data-action="close-modal">${Icons.close()}</button>
          <h2>Select dates</h2>
          <span></span>
        </div>

        <div class="date-summary">
          <div>
            <small>Check in</small>
            <strong id="date-checkin">Add date</strong>
          </div>
          <div>
            <small>Check out</small>
            <strong id="date-checkout">Add date</strong>
          </div>
        </div>

        <div class="calendar-heading">
          <button class="icon-button">${Icons.back()}</button>
          <strong>July 2026</strong>
          <button class="icon-button">${Icons.arrow()}</button>
        </div>

        <div class="calendar-grid calendar-grid--days">
          ${["S","M","T","W","T","F","S"].map(day => `<span>${day}</span>`).join("")}
        </div>

        <div class="calendar-grid">
          ${Array.from({ length: 35 }, (_, index) => {
            const day = index - 2;
            if (day < 1 || day > 31) return `<span></span>`;
            const date = `2026-07-${String(day).padStart(2, "0")}`;
            const enabled = available.includes(date);
            return `<button class="calendar-day ${enabled ? "" : "is-disabled"}"
                            ${enabled ? `data-action="pick-date" data-date="${date}"` : "disabled"}>
                      ${day}
                    </button>`;
          }).join("")}
        </div>

        <p class="helper-text">Select a check-in date, then a check-out date.</p>
        <button id="continue-booking-button" class="primary-button" data-action="continue-booking" disabled>Continue</button>
      </div>
    `, { large: true, label: "Select booking dates" });
  },

  pickDate(date) {
    if (!Booking.draft.checkIn || Booking.draft.checkOut) {
      Booking.setDates(date, null);
    } else {
      if (new Date(date) <= new Date(Booking.draft.checkIn)) {
        Booking.setDates(date, null);
      } else {
        Booking.setDates(Booking.draft.checkIn, date);
      }
    }

    document.querySelectorAll(".calendar-day").forEach(button => {
      button.classList.remove("is-selected", "is-range");
      const buttonDate = button.dataset.date;
      if (!buttonDate) return;

      if (buttonDate === Booking.draft.checkIn || buttonDate === Booking.draft.checkOut) {
        button.classList.add("is-selected");
      } else if (Booking.draft.checkOut &&
                 new Date(buttonDate) > new Date(Booking.draft.checkIn) &&
                 new Date(buttonDate) < new Date(Booking.draft.checkOut)) {
        button.classList.add("is-range");
      }
    });

    document.getElementById("date-checkin").textContent = Booking.draft.checkIn ? formatDate(Booking.draft.checkIn) : "Add date";
    document.getElementById("date-checkout").textContent = Booking.draft.checkOut ? formatDate(Booking.draft.checkOut) : "Add date";
    document.getElementById("continue-booking-button").disabled = !Booking.draft.checkOut;
  },

  continueBooking() {
    if (!Booking.draft.checkIn || !Booking.draft.checkOut) return;
    Modal.close();
    this.state.page = "checkout";
    this.render();
  },

  async pay() {
    const apartment = APARTMENTS.find(item => item.id === Booking.draft.propertyId);
    const totals = Booking.calculate(apartment);
    const button = document.querySelector('[data-action="pay"]');
    button.disabled = true;
    button.innerHTML = `<span class="spinner"></span> Processing`;

    const result = await Payment.process(totals.total);
    if (!result.success) return;

    this.state.lastBooking = Booking.confirm(apartment, Payment.method);
    this.state.page = "success";
    this.render();
  },

  signIn() {
    Auth.signIn("Matthew Ekemini");
    this.showToast("Signed in successfully");
    this.render();
  },

  signOut() {
    Auth.signOut();
    this.showToast("Signed out");
    this.render();
  },

  async shareProperty(id) {
    const apartment = APARTMENTS.find(item => item.id === id);
    const data = { title: apartment.title, text: `Take a look at ${apartment.title} on Stay Lagos.` };

    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(data.text);
        this.showToast("Property link copied");
      }
    } catch (_) {}
  },


  setMood(mood) {
    this.state.searchQuery = mood;
    this.state.page = "search";
    this.render();
  },

  openNavigation(id) {
    const apartment = APARTMENTS.find(item => item.id === id);
    if (!apartment) return;

    const destinationX = 73;
    const destinationY = 34;

    Modal.open(`
      <div class="modal-content in-app-map-modal">
        <div class="modal-heading">
          <button class="icon-button" data-action="close-modal">${Icons.close()}</button>
          <h2>Stay Map</h2>
          <span></span>
        </div>

        <div class="navigation-card">
          <div class="navigation-card__icon">${Icons.map()}</div>
          <div>
            <strong>${apartment.shortTitle}</strong>
            <p>${apartment.location}, Lagos</p>
          </div>
        </div>

        <div class="stay-map" id="stay-map" aria-label="In-app map preview">
          <svg class="stay-map__roads" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M-5 74 C16 55 28 62 43 45 S69 22 106 31"></path>
            <path d="M7 5 C20 23 22 42 16 101"></path>
            <path d="M45 -5 C49 21 61 47 105 72"></path>
            <path d="M-5 25 C28 31 48 22 106 9"></path>
            <path d="M-5 91 C28 78 56 89 105 95"></path>
            <line id="route-line" class="stay-map__route" x1="26" y1="76" x2="${destinationX}" y2="${destinationY}"></line>
          </svg>

          <div class="map-water map-water--one"></div>
          <div class="map-water map-water--two"></div>

          <div id="user-map-marker" class="map-user-marker" style="left:26%;top:76%;">
            <span></span>
          </div>

          <div class="map-destination-marker" style="left:${destinationX}%;top:${destinationY}%;">
            ${Icons.home()}
          </div>

          <div class="map-area-label map-area-label--one">Victoria Island</div>
          <div class="map-area-label map-area-label--two">Lekki</div>
          <div class="map-area-label map-area-label--three">Ikoyi</div>

          <div class="map-distance-card" id="map-distance-card">
            <small>Demo route</small>
            <strong>Locating you…</strong>
            <span>Tap “Use my location” for an estimate.</span>
          </div>
        </div>

        <div class="map-actions">
          <button class="primary-button" data-action="locate-user" data-id="${apartment.id}">
            ${Icons.map()} Use my location
          </button>
          <button class="secondary-button" data-action="simulate-route" data-id="${apartment.id}">
            Preview arrival
          </button>
        </div>

        <div class="map-note">
          ${Icons.check()}
          <p><strong>Everything stays inside Stay Lagos.</strong><span>This portfolio version displays location, distance and an animated route without opening another app.</span></p>
        </div>
      </div>
    `, { large: true, label: "Stay Map" });

    setTimeout(() => this.simulateRoute(id, false), 100);
  },

  locateUser(id) {
    const apartment = APARTMENTS.find(item => item.id === id);
    const card = document.getElementById("map-distance-card");

    if (!navigator.geolocation) {
      if (card) card.innerHTML = `<small>Location unavailable</small><strong>Browser location is unsupported</strong><span>Use the preview route instead.</span>`;
      return;
    }

    if (card) card.innerHTML = `<small>Finding current location</small><strong>One moment…</strong><span>Your browser may request permission.</span>`;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const user = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };

        this.state.mapUserLocation = user;
        const distance = this.calculateDistanceKm(
          user.lat,
          user.lng,
          apartment.coordinates.lat,
          apartment.coordinates.lng
        );
        const minutes = Math.max(4, Math.round((distance / 28) * 60));

        const userMarker = document.getElementById("user-map-marker");
        if (userMarker) {
          userMarker.style.left = "18%";
          userMarker.style.top = "79%";
          userMarker.classList.add("is-live");
        }

        const line = document.getElementById("route-line");
        if (line) {
          line.setAttribute("x1", "18");
          line.setAttribute("y1", "79");
          line.classList.remove("is-animated");
          requestAnimationFrame(() => line.classList.add("is-animated"));
        }

        if (card) {
          card.innerHTML = `
            <small>Estimated from your location</small>
            <strong>${distance.toFixed(1)} km · about ${minutes} mins</strong>
            <span>Traffic time is a visual estimate for this frontend demo.</span>
          `;
        }
      },
      () => {
        if (card) {
          card.innerHTML = `
            <small>Location permission not granted</small>
            <strong>Preview route active</strong>
            <span>The hosted HTTPS version can request location permission.</span>
          `;
        }
        this.simulateRoute(id);
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
    );
  },

  simulateRoute(id, showMessage = true) {
    const apartment = APARTMENTS.find(item => item.id === id);
    const line = document.getElementById("route-line");
    const marker = document.getElementById("user-map-marker");
    const card = document.getElementById("map-distance-card");

    if (line) {
      line.classList.remove("is-animated");
      requestAnimationFrame(() => line.classList.add("is-animated"));
    }

    if (marker) marker.classList.add("is-live");

    if (card) {
      card.innerHTML = `
        <small>Arrival preview</small>
        <strong>12.6 km · about 27 mins</strong>
        <span>Host notified · Apartment preparing for check-in.</span>
      `;
    }

    if (showMessage) this.showToast(`Arrival preview started for ${apartment.shortTitle}`);
  },

  calculateDistanceKm(lat1, lng1, lat2, lng2) {
    const radius = 6371;
    const toRadians = value => value * Math.PI / 180;
    const dLat = toRadians(lat2 - lat1);
    const dLng = toRadians(lng2 - lng1);

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLng / 2) ** 2;

    return radius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  },

  openArrivalVideo(id) {
    const apartment = APARTMENTS.find(item => item.id === id);
    if (!apartment) return;

    Modal.open(`
      <div class="modal-content">
        <div class="modal-heading">
          <button class="icon-button" data-action="close-modal">${Icons.close()}</button>
          <h2>Arrival video</h2>
          <span></span>
        </div>

        <div class="arrival-video">
          <img src="${apartment.images[1]}" alt="${apartment.shortTitle} arrival preview">
          <div class="arrival-video__overlay">
            <span>${Icons.play()}</span>
            <strong>Arrival walkthrough</strong>
            <small>Demo preview</small>
          </div>
        </div>

        <p class="helper-text">In the production version, this video would show the street approach, gate, parking and apartment entrance.</p>
      </div>
    `, { large: true, label: "Arrival video" });
  },

  openConcierge() {
    Modal.open(`
      <div class="modal-content">
        <div class="modal-heading">
          <button class="icon-button" data-action="close-modal">${Icons.close()}</button>
          <h2>Stay Assistant</h2>
          <span></span>
        </div>

        <div class="concierge-hero">
          ${Icons.sparkles()}
          <h3>What kind of stay do you need?</h3>
          <p>Try: “Quiet apartment under ₦100,000 near Victoria Island with 24/7 power.”</p>
        </div>

        <textarea id="concierge-input" class="concierge-input" rows="4" placeholder="Example: Quiet apartment under ₦100k in Lekki with 24/7 power..."></textarea>
        <button class="primary-button primary-button--full" data-action="ask-concierge">Find my stay</button>
        <div id="concierge-result"></div>
      </div>
    `, { large: true, label: "Stay Assistant" });
  },

  askConcierge() {
    const field = document.getElementById("concierge-input");
    const root = document.getElementById("concierge-result");
    if (!field || !root) return;

    const original = field.value.trim();
    const input = original.toLowerCase();

    root.innerHTML = `
      <div class="assistant-thinking">
        <span class="spinner spinner--dark"></span>
        <strong>Matching your preferences…</strong>
      </div>
    `;

    const normalised = input
      .replace(/₦/g, "")
      .replace(/naira/g, "")
      .replace(/\s+/g, " ")
      .trim();

    const amountMatch =
      normalised.match(/(?:under|below|less than|max(?:imum)?|budget(?: of)?)[^\d]*(\d[\d,.]*)(k)?/) ||
      normalised.match(/(\d[\d,.]*)(k)\b/);

    let maximumPrice = Infinity;
    if (amountMatch) {
      maximumPrice = Number(amountMatch[1].replace(/,/g, ""));
      if (amountMatch[2]) maximumPrice *= 1000;
    }

    const locations = ["lekki", "victoria island", "vi", "ikoyi", "oniru", "ikeja", "ajah"];
    const requestedLocation = locations.find(location => normalised.includes(location));

    const preferences = [
      "quiet", "luxury", "business", "family", "romantic",
      "beach", "airport", "weekend", "power", "wifi",
      "pool", "workspace", "security"
    ].filter(word => normalised.includes(word));

    const scored = APARTMENTS.map(item => {
      const text = [
        item.title,
        item.location,
        item.area,
        item.category,
        item.description,
        ...(item.mood || []),
        ...(item.amenities || []),
        item.power?.type || "",
        item.power?.backup || "",
        item.noise?.label || "",
        item.noise?.bestFor || ""
      ].join(" ").toLowerCase();

      let score = 0;
      const reasons = [];

      if (item.price <= maximumPrice) {
        score += maximumPrice === Infinity ? 0 : 5;
        if (maximumPrice !== Infinity) reasons.push(`within ${formatNaira(maximumPrice)} budget`);
      } else if (maximumPrice !== Infinity) {
        score -= 10;
      }

      if (requestedLocation) {
        const exactLocation =
          requestedLocation === "vi"
            ? item.area.toLowerCase().includes("victoria island")
            : text.includes(requestedLocation);

        if (exactLocation) {
          score += 8;
          reasons.push(`in ${item.location}`);
        } else {
          score -= 3;
        }
      }

      preferences.forEach(preference => {
        if (text.includes(preference)) {
          score += 3;
          reasons.push(preference === "power" ? "reliable power" : preference);
        }
      });

      if (normalised.includes("24/7") && text.includes("24/7")) {
        score += 4;
        reasons.push("24/7 power");
      }

      score += item.stayScore / 5;

      return { item, score, reasons: [...new Set(reasons)].slice(0, 3) };
    })
    .filter(result => result.item.price <= maximumPrice || maximumPrice === Infinity)
    .sort((a, b) => b.score - a.score);

    const results = scored.length ? scored.slice(0, 3) : APARTMENTS
      .slice()
      .sort((a, b) => b.stayScore - a.stayScore)
      .slice(0, 3)
      .map(item => ({ item, score: item.stayScore, reasons: ["high StayScore", "verified stay"] }));

    setTimeout(() => {
      root.innerHTML = `
        <div class="assistant-summary">
          ${Icons.sparkles()}
          <div>
            <strong>${original ? "I found the closest demo matches." : "Here are the strongest verified stays."}</strong>
            <p>${original || "Based on StayScore, verification and reliability."}</p>
          </div>
        </div>

        <div class="concierge-result">
          <p class="eyebrow">Recommended for you</p>
          ${results.map(({ item, reasons }, index) => `
            <button data-action="open-property" data-id="${item.id}">
              <span class="assistant-rank">${index + 1}</span>
              <img src="${item.images[0]}" alt="${item.shortTitle}">
              <span class="assistant-property-copy">
                <strong>${item.shortTitle}</strong>
                <small>${item.location} · ${formatNaira(item.price)} / night</small>
                <em>${reasons.length ? reasons.join(" · ") : `StayScore ${item.stayScore}`}</em>
              </span>
              ${Icons.arrow()}
            </button>
          `).join("")}
        </div>
      `;
    }, 550);
  },

  openArrivalMode(id) {
    const apartment = APARTMENTS.find(item => item.id === id);
    if (!apartment) return;

    Modal.open(`
      <div class="modal-content arrival-mode">
        <div class="modal-heading">
          <button class="icon-button" data-action="close-modal">${Icons.close()}</button>
          <h2>Arrival Mode</h2>
          <span></span>
        </div>

        <div class="arrival-status">
          <span class="live-dot"></span>
          <p class="eyebrow">Preparing for your arrival</p>
          <h3>${apartment.shortTitle}</h3>
          <p>Host notified · Apartment ready · Check-in available</p>
        </div>

        <div class="arrival-grid">
          <div><small>Parking</small><strong>${apartment.arrival.parking}</strong></div>
          <div><small>Gate access</small><strong>${apartment.arrival.gateCode}</strong></div>
          <div><small>Wi-Fi</small><strong>${apartment.arrival.wifi}</strong></div>
          <div><small>Entry</small><strong>${apartment.arrival.instructions}</strong></div>
        </div>

        <button class="primary-button primary-button--full" data-action="open-navigation" data-id="${apartment.id}">Start navigation</button>
      </div>
    `, { large: true, label: "Arrival Mode" });
  },

  showToast(message) {
    const root = document.getElementById("toast-root");
    root.innerHTML = `<div class="toast">${message}</div>`;
    setTimeout(() => root.innerHTML = "", 2400);
  },

  render() {
    const root = document.getElementById("app");

    if (this.state.page === "explore") root.innerHTML = this.renderHome();
    if (this.state.page === "search") root.innerHTML = this.renderSearch();
    if (this.state.page === "details") root.innerHTML = this.renderDetails();
    if (this.state.page === "saved") root.innerHTML = this.renderSaved();
    if (this.state.page === "trips") root.innerHTML = this.renderTrips();
    if (this.state.page === "messages") root.innerHTML = this.renderMessages();
    if (this.state.page === "profile") root.innerHTML = this.renderProfile();
    if (this.state.page === "checkout") root.innerHTML = this.renderCheckout();
    if (this.state.page === "success") root.innerHTML = this.renderSuccess();
  },

  renderHome() {
    const popular = APARTMENTS.slice(0, 4);
    const weekend = APARTMENTS.slice(2, 6);
    const user = Auth.getUser();

    return `
      <main class="page page--with-nav">
        <header class="home-header">
          <div>
            <p class="eyebrow">Good evening${user ? `, ${user.name}` : ""}</p>
            <h1>Find your Lagos stay.</h1>
          </div>
          <button class="avatar-button" data-action="navigate" data-page="profile" aria-label="Open profile">
            ${user ? user.initials : Icons.user()}
          </button>
        </header>

        <button class="search-pill" data-action="open-search">
          <span class="search-pill__icon">${Icons.search()}</span>
          <span>
            <strong>Start your search</strong>
            <small>Location · Dates · Guests</small>
          </span>
          <span class="search-pill__filter">${Icons.sliders()}</span>
        </button>

        <section class="category-strip" aria-label="Categories">
          ${[
            ["All", Icons.home()],
            ["Apartments", Icons.building()],
            ["Homes", Icons.home()],
            ["Studios", Icons.building()]
          ].map(([name, icon]) => `
            <button data-action="set-category" data-category="${name}" class="category-chip ${name === "All" ? "is-active" : ""}">
              ${icon}<span>${name}</span>
            </button>
          `).join("")}
        </section>

        <section class="mood-section">
          <div class="section-heading">
            <h2>Search by mood</h2>
          </div>
          <div class="mood-grid">
            ${["Romantic","Business","Family","Weekend Escape","Luxury","Quiet"].map(mood => `
              <button data-action="set-mood" data-mood="${mood}">
                <span>${mood}</span>
              </button>
            `).join("")}
          </div>
        </section>

        <button class="concierge-button" data-action="open-concierge">
          <span>${Icons.sparkles()}</span>
          <div>
            <strong>Ask Stay Assistant</strong>
            <small>Describe your perfect stay in one sentence.</small>
          </div>
          ${Icons.arrow()}
        </button>

        <section class="trust-banner">
          <div class="trust-banner__icon">${Icons.check()}</div>
          <div>
            <strong>Only verified stays</strong>
            <p>Availability checked before you pay.</p>
          </div>
        </section>

        ${this.renderHorizontalSection("Popular homes in Lagos", popular)}
        ${this.renderHorizontalSection("Available this weekend", weekend)}
        ${this.renderHorizontalSection("Perfect for a quick escape", APARTMENTS.slice().reverse().slice(0, 4))}

        <section class="story-card">
          <p class="eyebrow">Why Stay Lagos exists</p>
          <h2>Arrive with certainty.</h2>
          <p>Inspired by a real eight-hour search for accommodation after a long road trip to Lagos. Every part of this concept is designed around verified availability, safer payments and dependable check-in.</p>
        </section>
      </main>

      ${BottomNav("explore")}
    `;
  },

  renderHorizontalSection(title, items) {
    return `
      <section class="home-section">
        <div class="section-heading">
          <h2>${title}</h2>
          <button data-action="navigate" data-page="search" aria-label="See all">${Icons.arrow()}</button>
        </div>
        <div class="horizontal-scroller">
          ${items.map(item => PropertyCard(item, { compact: true })).join("")}
        </div>
      </section>
    `;
  },

  getFilteredApartments() {
    return SearchEngine.filter(APARTMENTS, {
      query: this.state.searchQuery,
      category: this.state.category,
      ...this.state.searchFilters
    });
  },

  renderSearch() {
    const results = this.getFilteredApartments();

    return `
      <main class="page page--with-nav search-page">
        <header class="compact-header">
          <button class="icon-button" data-action="back">${Icons.back()}</button>
          <div class="search-input-wrap">
            ${Icons.search()}
            <input id="search-input" value="${this.state.searchQuery}" placeholder="Search Lekki, Ikoyi, pool..." />
          </div>
          <button class="icon-button" data-action="open-filters">${Icons.sliders()}</button>
        </header>

        <div class="filter-pills">
          ${["All", "Apartments", "Homes", "Studios"].map(name => `
            <button class="${this.state.category === name ? "is-active" : ""}"
                    data-action="set-category"
                    data-category="${name}">${name}</button>
          `).join("")}
        </div>

        <div class="results-heading">
          <div>
            <p class="eyebrow">Lagos, Nigeria</p>
            <h1>${results.length} verified stays</h1>
          </div>
          <span>Demo listings</span>
        </div>

        <div id="search-results" class="results-grid">
          ${results.length
            ? results.map(item => PropertyCard(item)).join("")
            : this.renderEmptyState("No stays match those filters", "Try increasing your price range or searching another Lagos area.")
          }
        </div>
      </main>

      ${BottomNav("explore")}
    `;
  },

  renderSearchResultsInline() {
    const root = document.getElementById("search-results");
    if (!root) return;
    const results = this.getFilteredApartments();
    root.innerHTML = results.length
      ? results.map(item => PropertyCard(item)).join("")
      : this.renderEmptyState("No stays found", "Try another location or amenity.");
  },

  renderDetails() {
    const apartment = APARTMENTS.find(item => item.id === this.state.selectedPropertyId);
    if (!apartment) return this.renderHome();

    return `
      <main class="details-page">
        <section class="details-gallery">
          <img src="${apartment.images[0]}" alt="${apartment.title}" />
          <div class="details-gallery__top">
            <button class="floating-icon" data-action="back">${Icons.back()}</button>
            <div>
              <button class="floating-icon" data-action="share" data-id="${apartment.id}">${Icons.share()}</button>
              <button class="floating-icon ${StayStore.isSaved(apartment.id) ? "is-saved" : ""}" data-action="toggle-save" data-id="${apartment.id}">
                ${Icons.heart(StayStore.isSaved(apartment.id))}
              </button>
            </div>
          </div>
          <span class="image-count">1 / ${apartment.images.length}</span>
        </section>

        <div class="details-content">
          <div class="details-title">
            <p class="eyebrow">${apartment.verified ? "Verified stay" : apartment.category}</p>
            <h1>${apartment.title}</h1>
            <p>${apartment.location}, Lagos</p>
            <div class="details-rating">${Icons.star()} <strong>${apartment.rating}</strong> · <u>${apartment.reviews} reviews</u> · ${apartment.host.type}</div>
          </div>

          <div class="feature-row">
            <div>${Icons.home()}<span><strong>${apartment.bedrooms}</strong> Bedrooms</span></div>
            <div>${Icons.user()}<span><strong>${apartment.guests}</strong> Guests</span></div>
            <div>${Icons.check()}<span><strong>Verified</strong> Property</span></div>
          </div>

          <section class="host-row">
            <div class="host-avatar">${apartment.host.name.slice(0,1)}</div>
            <div>
              <strong>Hosted by ${apartment.host.name}</strong>
              <p>${apartment.host.type} · ${apartment.host.years} years hosting</p>
            </div>
          </section>

          <section class="details-section">
            <h2>About this place</h2>
            <p>${apartment.description}</p>
          </section>

          <section class="details-section">
            <h2>What this place offers</h2>
            <div class="amenities-grid">
              ${apartment.amenities.map(item => `<div>${Icons.check()}<span>${item}</span></div>`).join("")}
            </div>
          </section>

          <section class="premium-feature-grid">
            <article class="score-card">
              <div>
                <p class="eyebrow">StayScore</p>
                <h2>${apartment.stayScore}</h2>
                <span>out of 10</span>
              </div>
              <div class="score-bars">
                ${Object.entries(apartment.scoreBreakdown).slice(0,4).map(([label, value]) => `
                  <div><span>${label}</span><strong>${value}</strong></div>
                `).join("")}
              </div>
            </article>

            <article class="power-card">
              <div class="power-card__icon">${Icons.bolt()}</div>
              <div>
                <p class="eyebrow">Power reliability</p>
                <h3>${apartment.power.type}</h3>
                <p>${apartment.power.backup}</p>
                <small>${apartment.power.outage}</small>
              </div>
            </article>
          </section>

          <section class="details-section">
            <h2>Stay Verified™</h2>
            <p class="section-copy">A transparent verification timeline, not just a badge.</p>
            <div class="verification-timeline">
              ${apartment.verification.map((item, index) => `
                <div>
                  <span>${Icons.check()}</span>
                  <p><strong>${item}</strong><small>${index === apartment.verification.length - 1 ? "Updated today" : "Verified"}</small></p>
                </div>
              `).join("")}
            </div>
          </section>

          <section class="stay-guarantee">
            <div>${Icons.check()}</div>
            <div>
              <p class="eyebrow">Stay Guarantee</p>
              <h3>You will not be left stranded.</h3>
              <p>If a confirmed stay becomes unavailable, the platform concept immediately surfaces comparable verified alternatives.</p>
            </div>
          </section>

          <section class="details-section">
            <h2>Arrival experience</h2>
            <div class="action-grid">
              <button data-action="open-arrival-video" data-id="${apartment.id}">${Icons.play()}<span>Arrival video</span></button>
              <button data-action="open-arrival-mode" data-id="${apartment.id}">${Icons.sparkles()}<span>Arrival Mode</span></button>
              <button data-action="open-navigation" data-id="${apartment.id}">${Icons.map()}<span>Navigate</span></button>
            </div>
          </section>

          <section class="details-section">
            <h2>Neighbourhood essentials</h2>
            <div class="nearby-list">
              ${apartment.nearby.map(item => `<div>${Icons.map()}<span>${item}</span></div>`).join("")}
            </div>
          </section>

          <section class="availability-card">
            <div>
              <strong>${apartment.instantBook ? "Instant booking" : "Request to book"}</strong>
              <p>Availability checked before payment.</p>
            </div>
            ${Icons.check()}
          </section>

          <section class="details-section">
            <h2>Where you'll be</h2>
            <button class="map-placeholder" data-action="open-navigation" data-id="${apartment.id}">
              <div class="map-pin">${Icons.home()}</div>
              <span>${apartment.location}</span>
            </button>
          </section>
        </div>

        <div class="booking-bar">
          <div>
            <strong>${formatNaira(apartment.price)}</strong> <span>/ night</span>
            <small>${apartment.instantBook ? "Instant confirmation" : "Host confirmation required"}</small>
          </div>
          <button class="primary-button" data-action="start-booking" data-id="${apartment.id}">Select dates</button>
        </div>
      </main>
    `;
  },

  renderSaved() {
    const savedIds = StayStore.getSaved();
    const saved = APARTMENTS.filter(item => savedIds.includes(item.id));

    return `
      <main class="page page--with-nav">
        <header class="page-heading">
          <p class="eyebrow">Your collection</p>
          <h1>Saved stays</h1>
        </header>
        <div class="results-grid">
          ${saved.length
            ? saved.map(item => PropertyCard(item)).join("")
            : this.renderEmptyState("Nothing saved yet", "Tap the heart on any apartment to keep it here.")
          }
        </div>
      </main>
      ${BottomNav("saved")}
    `;
  },

  renderTrips() {
    const bookings = Booking.list();

    return `
      <main class="page page--with-nav">
        <header class="page-heading">
          <p class="eyebrow">Your bookings</p>
          <h1>Trips</h1>
        </header>

        ${bookings.length ? `
          <div class="trip-list">
            ${bookings.map(booking => {
              const apartment = APARTMENTS.find(item => item.id === booking.propertyId);
              return `
                <article class="trip-card">
                  <img src="${apartment.images[0]}" alt="${apartment.title}" />
                  <div>
                    <span class="status-pill">Confirmed</span>
                    <h2>${apartment.shortTitle}</h2>
                    <p>${formatDate(booking.checkIn)} – ${formatDate(booking.checkOut)} · ${booking.guests} guests</p>
                    <strong>${booking.id}</strong>
                  </div>
                </article>
              `;
            }).join("")}
          </div>
        ` : this.renderEmptyState("No trips yet", "When you book a stay, your trip details will appear here.")}
      </main>
      ${BottomNav("trips")}
    `;
  },

  renderMessages() {
    return `
      <main class="page page--with-nav">
        <header class="page-heading">
          <p class="eyebrow">Stay connected</p>
          <h1>Messages</h1>
        </header>

        <div class="message-card" data-action="message-support">
          <div class="message-avatar">SL</div>
          <div>
            <div class="message-card__top">
              <strong>Stay Lagos Support</strong>
              <span>Now</span>
            </div>
            <p>Hi Matthew Ekemini, we are here to help with any booking question.</p>
          </div>
        </div>
      </main>
      ${BottomNav("messages")}
    `;
  },

  renderProfile() {
    const user = Auth.getUser();

    return `
      <main class="page page--with-nav">
        <header class="page-heading">
          <p class="eyebrow">Account</p>
          <h1>Profile</h1>
        </header>

        <section class="profile-card">
          <div class="profile-avatar">${user ? user.initials : Icons.user()}</div>
          <div>
            <h2>${user ? user.name : "Welcome to Stay Lagos"}</h2>
            <p>${user ? "Portfolio demo account" : "Sign in to save stays and view bookings."}</p>
          </div>
        </section>

        <section class="settings-list">
          <button>${Icons.user()}<span>Personal information</span>${Icons.arrow()}</button>
          <button>${Icons.suitcase()}<span>Payments and payouts</span>${Icons.arrow()}</button>
          <button>${Icons.message()}<span>Help and support</span>${Icons.arrow()}</button>
          <button>${Icons.check()}<span>Safety centre</span>${Icons.arrow()}</button>
        </section>

        <button class="${user ? "secondary-button danger-text" : "primary-button"}" data-action="${user ? "sign-out" : "sign-in"}">
          ${user ? "Sign out" : "Sign in"}
        </button>

        <section class="about-credit">
          <p class="eyebrow">Portfolio Edition · Version 1.0</p>
          <h2>Stay Lagos</h2>
          <p>Created to demonstrate product thinking, frontend architecture and premium mobile-first interaction design.</p>
          <small>Designed &amp; Developed by</small>
          <span class="credit-name">Matthew Ekemini</span>
          <div class="about-credit__tech">
            <span>HTML5</span><span>CSS3</span><span>JavaScript</span><span>LocalStorage</span><span>Responsive UI</span>
          </div>
        </section>

        <p class="demo-note">Stay Lagos is a frontend portfolio concept. All apartments, bookings and payments shown are demo data.</p>
      </main>
      ${BottomNav("profile")}
    `;
  },

  renderCheckout() {
    const apartment = APARTMENTS.find(item => item.id === Booking.draft.propertyId);
    const totals = Booking.calculate(apartment);

    return `
      <main class="page checkout-page">
        <header class="checkout-header">
          <button class="icon-button" data-action="back">${Icons.back()}</button>
          <h1>Confirm and pay</h1>
          <span></span>
        </header>

        <section class="checkout-property">
          <img src="${apartment.images[0]}" alt="${apartment.title}" />
          <div>
            <span>${apartment.category}</span>
            <h2>${apartment.shortTitle}</h2>
            <p>${apartment.location}</p>
            <small>${Icons.star()} ${apartment.rating} · ${apartment.reviews} reviews</small>
          </div>
        </section>

        <section class="checkout-section">
          <h2>Your trip</h2>
          <div class="checkout-line">
            <div><strong>Dates</strong><p>${formatDate(Booking.draft.checkIn)} – ${formatDate(Booking.draft.checkOut)}</p></div>
            <button data-action="start-booking" data-id="${apartment.id}">Edit</button>
          </div>
          <div class="checkout-line">
            <div><strong>Guests</strong><p>${Booking.draft.guests} guests</p></div>
            <button>Edit</button>
          </div>
        </section>

        <section class="checkout-section">
          <h2>Price details</h2>
          <div class="price-line"><span>${formatNaira(apartment.price)} × ${totals.nights} nights</span><strong>${formatNaira(totals.stay)}</strong></div>
          <div class="price-line"><span>Cleaning fee</span><strong>${formatNaira(totals.cleaning)}</strong></div>
          <div class="price-line"><span>Service fee</span><strong>${formatNaira(totals.service)}</strong></div>
          <div class="price-line price-line--total"><span>Total</span><strong>${formatNaira(totals.total)}</strong></div>
        </section>

        <section class="checkout-section">
          <h2>Pay with</h2>
          <button class="payment-method">
            <span class="card-symbol">●●</span>
            <span><strong>Card ending in 4242</strong><small>Demo payment method</small></span>
            ${Icons.arrow()}
          </button>
        </section>

        <section class="payment-protection">
          ${Icons.check()}
          <div>
            <strong>Payment protection</strong>
            <p>This demo illustrates a flow where availability is confirmed before payment.</p>
          </div>
        </section>

        <button class="primary-button primary-button--full" data-action="pay">Pay ${formatNaira(totals.total)}</button>
        <p class="helper-text center">This is a portfolio demo. No real payment will be charged.</p>
      </main>
    `;
  },

  renderSuccess() {
    const booking = this.state.lastBooking;
    const apartment = APARTMENTS.find(item => item.id === booking.propertyId);

    return `
      <main class="page success-page">
        <div class="success-icon">${Icons.check()}</div>
        <p class="eyebrow">Booking confirmed</p>
        <h1>Your Lagos stay is ready.</h1>
        <p class="success-copy">Your reservation details have been saved to Trips. No real payment was processed.</p>

        <section class="confirmation-card">
          <img src="${apartment.images[0]}" alt="${apartment.title}" />
          <div>
            <h2>${apartment.shortTitle}</h2>
            <p>${apartment.location}, Lagos</p>
            <strong>${formatDate(booking.checkIn)} – ${formatDate(booking.checkOut)}</strong>
            <span>${booking.guests} guests</span>
          </div>
        </section>

        <div class="confirmation-code">
          <span>Booking ID</span>
          <strong>${booking.id}</strong>
        </div>

        <button class="primary-button primary-button--full" data-action="view-trips">View my trips</button>
        <button class="text-button" data-action="navigate" data-page="explore">Explore more stays</button>
      </main>
    `;
  },

  renderEmptyState(title, copy) {
    return `
      <section class="empty-state">
        <div>${Icons.home()}</div>
        <h2>${title}</h2>
        <p>${copy}</p>
      </section>
    `;
  }
};

document.addEventListener("DOMContentLoaded", () => App.init());
