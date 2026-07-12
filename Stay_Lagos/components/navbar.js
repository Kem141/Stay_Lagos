window.BottomNav = function BottomNav(active = "explore") {
  const items = [
    ["explore", "Explore", window.Icons.search()],
    ["saved", "Saved", window.Icons.heart(false)],
    ["trips", "Trips", window.Icons.suitcase()],
    ["messages", "Messages", window.Icons.message()],
    ["profile", "Profile", window.Icons.user()]
  ];

  return `
    <nav class="bottom-nav" aria-label="Primary navigation">
      ${items.map(([key, label, icon]) => `
        <button class="bottom-nav__item ${active === key ? "is-active" : ""}"
                data-action="navigate"
                data-page="${key}">
          <span class="bottom-nav__icon">${icon}</span>
          <span>${label}</span>
        </button>
      `).join("")}
    </nav>
  `;
};
