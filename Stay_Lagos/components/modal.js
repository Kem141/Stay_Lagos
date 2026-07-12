window.Modal = {
  open(content, options = {}) {
    const root = document.getElementById("modal-root");
    root.innerHTML = `
      <div class="modal-backdrop" onclick="if (event.target === this) window.Modal.close()">
        <section class="modal-sheet ${options.large ? "modal-sheet--large" : ""}"
                 role="dialog"
                 aria-modal="true"
                 aria-label="${options.label || "Dialog"}">
          <div class="modal-sheet__handle"></div>
          ${content}
        </section>
      </div>
    `;
    document.body.classList.add("modal-open");
  },

  close() {
    document.getElementById("modal-root").innerHTML = "";
    document.body.classList.remove("modal-open");
  }
};
