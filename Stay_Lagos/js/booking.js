window.Booking = {
  draft: {
    propertyId: null,
    checkIn: null,
    checkOut: null,
    guests: 2
  },

  setProperty(id) {
    this.draft.propertyId = id;
    this.draft.checkIn = null;
    this.draft.checkOut = null;
  },

  setDates(checkIn, checkOut) {
    this.draft.checkIn = checkIn;
    this.draft.checkOut = checkOut;
  },

  getNights() {
    if (!this.draft.checkIn || !this.draft.checkOut) return 0;
    const start = new Date(this.draft.checkIn + "T12:00:00");
    const end = new Date(this.draft.checkOut + "T12:00:00");
    return Math.max(0, Math.round((end - start) / 86400000));
  },

  calculate(apartment) {
    const nights = this.getNights();
    const stay = apartment.price * nights;
    const cleaning = nights ? 10000 : 0;
    const service = nights ? Math.round(stay * 0.05) : 0;
    return { nights, stay, cleaning, service, total: stay + cleaning + service };
  },

  confirm(apartment, paymentMethod = "Card ending in 4242") {
    const totals = this.calculate(apartment);
    const booking = {
      id: "SL-" + Date.now().toString().slice(-8),
      propertyId: apartment.id,
      checkIn: this.draft.checkIn,
      checkOut: this.draft.checkOut,
      guests: this.draft.guests,
      paymentMethod,
      total: totals.total,
      createdAt: new Date().toISOString()
    };

    const bookings = JSON.parse(localStorage.getItem("stayLagosBookings") || "[]");
    bookings.unshift(booking);
    localStorage.setItem("stayLagosBookings", JSON.stringify(bookings));

    return booking;
  },

  list() {
    return JSON.parse(localStorage.getItem("stayLagosBookings") || "[]");
  }
};
