window.PropertyCard = function PropertyCard(apartment, options = {}) {
  const compact = options.compact === true;
  const saved = window.StayStore?.isSaved(apartment.id);

  return `
    <article class="property-card ${compact ? "property-card--compact" : ""}" data-property-id="${apartment.id}">
      <button class="property-card__image-wrap" data-action="open-property" data-id="${apartment.id}" aria-label="Open ${apartment.title}">
        <img class="property-card__image" src="${apartment.images[0]}" alt="${apartment.title}" loading="lazy" />
        ${apartment.badge ? `<span class="property-card__badge">${apartment.badge}</span>` : ""}
      </button>

      <button class="heart-button ${saved ? "is-saved" : ""}"
              data-action="toggle-save"
              data-id="${apartment.id}"
              aria-label="${saved ? "Remove from saved" : "Save property"}">
        ${window.Icons.heart(saved)}
      </button>

      <button class="property-card__body" data-action="open-property" data-id="${apartment.id}">
        <div class="property-card__title-row">
          <h3>${apartment.shortTitle}</h3>
          <span class="rating">${window.Icons.star()} ${apartment.rating.toFixed(2)}</span>
        </div>
        <p>${apartment.location}</p>
        <p class="property-card__meta">${apartment.bedrooms} bedroom${apartment.bedrooms > 1 ? "s" : ""} · ${apartment.guests} guests</p>
        <p class="property-card__price">${window.formatNaira(apartment.price)} <span>/ night</span></p>
      </button>
    </article>
  `;
};
