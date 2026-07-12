window.SearchEngine = {
  filter(apartments, filters = {}) {
    const query = (filters.query || "").trim().toLowerCase();
    const category = filters.category || "All";
    const maxPrice = Number(filters.maxPrice || Infinity);
    const guests = Number(filters.guests || 0);

    return apartments.filter((item) => {
      const matchesQuery = !query || [
        item.title,
        item.location,
        item.area,
        item.category,
        item.description,
        ...item.amenities
      ].join(" ").toLowerCase().includes(query);

      const matchesCategory = category === "All" || item.category === category;
      const matchesPrice = item.price <= maxPrice;
      const matchesGuests = item.guests >= guests;

      return matchesQuery && matchesCategory && matchesPrice && matchesGuests;
    });
  }
};
