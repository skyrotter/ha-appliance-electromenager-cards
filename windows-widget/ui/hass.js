/* Objet « hass » attendu par les cartes et leurs éditeurs. Un nouvel objet à chaque changement, comme dans Home Assistant. */
export function makeHass({ states, info = {}, dark, ws }) {
  const { config = {}, user, entities = {} } = info;
  const language = config.language || "fr";
  return {
    states, config, user, entities, language,
    callWS: ws,
    locale: { language, number_format: "language", time_format: "language" },
    themes: { darkMode: dark },
    localize: () => "",
    // images de Home Assistant (/api/…, /local/…) : relayées par l'app, voir protocol.handle dans main.js
    hassUrl: (p = "") => p,
    callService: (domain, service, service_data = {}, target) => ws({ type: "call_service", domain, service, service_data, ...(target ? { target } : {}) }),
  };
}
