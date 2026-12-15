/* Remplaçants des éléments de Home Assistant utilisés par les cartes. */

// les ha-card vivent dans le shadow DOM des cartes, hors de portée de widget.css : fond et bordure en ligne
customElements.define("ha-card", class extends HTMLElement {
  connectedCallback() {
    const s = this.style;
    s.background = "var(--card-background-color)"; s.border = "1px solid var(--line)"; s.borderRadius = "12px"; s.boxSizing = "border-box";
  }
});

// icône mdi locale, appliquée en masque pour suivre la couleur du texte
customElements.define("ha-icon", class extends HTMLElement {
  static get observedAttributes() { return ["icon"]; }
  connectedCallback() { this.render(); }
  attributeChangedCallback() { this.render(); }
  get icon() { return this.getAttribute("icon"); }
  set icon(v) { this.setAttribute("icon", v); }
  render() {
    const name = /^mdi:([a-z0-9-]+)$/.exec(this.icon || ""), s = this.style;
    s.display = "inline-block"; s.width = s.height = "var(--mdc-icon-size, 24px)"; s.verticalAlign = "middle";
    s.backgroundColor = name ? "currentColor" : "transparent";
    s.mask = name ? `url("app://widget/mdi/${name[1]}.svg") center / contain no-repeat` : "none";
  }
});
