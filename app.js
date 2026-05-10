const fallbackCases = [
  {
    id: "az-2025",
    state: "Arizona",
    title: "Arizona recent hantavirus reports",
    lat: 34.2744,
    lng: -111.6602,
    recent: 26,
    y2025: 6,
    yearRange: "2020-2025",
    date: "2025",
    severity: "high",
    summary: "Recent state surveillance counts remain among the highest in this tracker layer.",
    detail: "High historic burden in the Four Corners region.",
    sourceLabel: "CDC cumulative context",
    sourceUrl: "https://www.cdc.gov/hantavirus/data-research/cases/index.html"
  },
  {
    id: "ca-2025",
    state: "California",
    title: "California recent hantavirus reports",
    lat: 36.7783,
    lng: -119.4179,
    recent: 12,
    y2025: 6,
    yearRange: "2020-2025",
    date: "2025",
    severity: "medium",
    summary: "Recent reports are visible in the state feed, with 2025 activity included.",
    detail: "CDC lists California among states with more U.S. cases.",
    sourceLabel: "CDC cumulative context",
    sourceUrl: "https://www.cdc.gov/hantavirus/data-research/cases/index.html"
  },
  {
    id: "co-2025",
    state: "Colorado",
    title: "Colorado recent hantavirus reports",
    lat: 39.5501,
    lng: -105.7821,
    recent: 13,
    y2025: 4,
    yearRange: "2020-2025",
    date: "2025",
    severity: "medium",
    summary: "A Four Corners state with continued recent case activity.",
    detail: "Four Corners state with longstanding HPS surveillance.",
    sourceLabel: "CDC cumulative context",
    sourceUrl: "https://www.cdc.gov/hantavirus/data-research/cases/index.html"
  },
  {
    id: "id-2025",
    state: "Idaho",
    title: "Idaho recent hantavirus reports",
    lat: 44.0682,
    lng: -114.742,
    recent: 4,
    y2025: 2,
    yearRange: "2020-2025",
    date: "2025",
    severity: "low",
    summary: "Recent cases reported in NNDSS-derived counts.",
    detail: "Western state with lower recent count than the highest-burden states.",
    sourceLabel: "CDC reporting context",
    sourceUrl: "https://www.cdc.gov/hantavirus/php/surveillance/index.html"
  },
  {
    id: "il-2025",
    state: "Illinois",
    title: "Illinois recent hantavirus report",
    lat: 40.6331,
    lng: -89.3985,
    recent: 1,
    y2025: 1,
    yearRange: "2020-2025",
    date: "2025",
    severity: "low",
    summary: "Rare recent report outside the western concentration.",
    detail: "Rare recent case outside the western concentration.",
    sourceLabel: "CDC reporting context",
    sourceUrl: "https://www.cdc.gov/hantavirus/php/surveillance/index.html"
  },
  {
    id: "ky-2025",
    state: "Kentucky",
    title: "Kentucky recent hantavirus report",
    lat: 37.8393,
    lng: -84.27,
    recent: 1,
    y2025: 1,
    yearRange: "2020-2025",
    date: "2025",
    severity: "low",
    summary: "Rare recent report outside the western concentration.",
    detail: "Rare recent case outside the western concentration.",
    sourceLabel: "CDC reporting context",
    sourceUrl: "https://www.cdc.gov/hantavirus/php/surveillance/index.html"
  },
  {
    id: "la-2024",
    state: "Louisiana",
    title: "Louisiana recent hantavirus report",
    lat: 30.9843,
    lng: -91.9623,
    recent: 1,
    y2025: 0,
    yearRange: "2020-2025",
    date: "2020-2024",
    severity: "low",
    summary: "Recent case reported during the tracker period.",
    detail: "Recent case reported during 2020-2025.",
    sourceLabel: "CDC reporting context",
    sourceUrl: "https://www.cdc.gov/hantavirus/php/surveillance/index.html"
  },
  {
    id: "me-2025",
    state: "Maine",
    title: "Maine recent hantavirus report",
    lat: 45.2538,
    lng: -69.4455,
    recent: 1,
    y2025: 1,
    yearRange: "2020-2025",
    date: "2025",
    severity: "low",
    summary: "Rare recent report outside the western concentration.",
    detail: "Rare recent case outside the western concentration.",
    sourceLabel: "CDC reporting context",
    sourceUrl: "https://www.cdc.gov/hantavirus/php/surveillance/index.html"
  },
  {
    id: "mt-2024",
    state: "Montana",
    title: "Montana recent hantavirus reports",
    lat: 46.8797,
    lng: -110.3626,
    recent: 3,
    y2025: 0,
    yearRange: "2020-2025",
    date: "2020-2024",
    severity: "low",
    summary: "Western state with recent cases in the tracker period.",
    detail: "Western state with recent cases.",
    sourceLabel: "CDC reporting context",
    sourceUrl: "https://www.cdc.gov/hantavirus/php/surveillance/index.html"
  },
  {
    id: "nv-2025",
    state: "Nevada",
    title: "Nevada recent hantavirus reports",
    lat: 38.8026,
    lng: -116.4194,
    recent: 12,
    y2025: 5,
    yearRange: "2020-2025",
    date: "2025",
    severity: "medium",
    summary: "Recent western surveillance counts show continued activity.",
    detail: "Recent cases reported in western surveillance counts.",
    sourceLabel: "CDC reporting context",
    sourceUrl: "https://www.cdc.gov/hantavirus/php/surveillance/index.html"
  },
  {
    id: "nm-2025",
    state: "New Mexico",
    title: "New Mexico recent hantavirus reports",
    lat: 34.5199,
    lng: -105.8701,
    recent: 25,
    y2025: 7,
    yearRange: "2020-2025",
    date: "2025",
    severity: "high",
    summary: "One of the strongest recent signals in the tracker layer.",
    detail: "CDC map has historically shown New Mexico among the highest-burden states.",
    sourceLabel: "CDC cumulative context",
    sourceUrl: "https://www.cdc.gov/hantavirus/data-research/cases/index.html"
  },
  {
    id: "nd-2024",
    state: "North Dakota",
    title: "North Dakota recent hantavirus reports",
    lat: 47.5515,
    lng: -101.002,
    recent: 3,
    y2025: 0,
    yearRange: "2020-2025",
    date: "2020-2024",
    severity: "low",
    summary: "Recent cases reported during the tracker period.",
    detail: "Recent cases reported during 2020-2025.",
    sourceLabel: "CDC reporting context",
    sourceUrl: "https://www.cdc.gov/hantavirus/php/surveillance/index.html"
  },
  {
    id: "ok-2024",
    state: "Oklahoma",
    title: "Oklahoma recent hantavirus report",
    lat: 35.0078,
    lng: -97.0929,
    recent: 1,
    y2025: 0,
    yearRange: "2020-2025",
    date: "2020-2024",
    severity: "low",
    summary: "Recent case reported during the tracker period.",
    detail: "Recent case reported during 2020-2025.",
    sourceLabel: "CDC reporting context",
    sourceUrl: "https://www.cdc.gov/hantavirus/php/surveillance/index.html"
  },
  {
    id: "or-2025",
    state: "Oregon",
    title: "Oregon recent hantavirus reports",
    lat: 43.8041,
    lng: -120.5542,
    recent: 6,
    y2025: 3,
    yearRange: "2020-2025",
    date: "2025",
    severity: "medium",
    summary: "Recent western surveillance counts show continued activity.",
    detail: "Recent cases reported in western surveillance counts.",
    sourceLabel: "CDC reporting context",
    sourceUrl: "https://www.cdc.gov/hantavirus/php/surveillance/index.html"
  },
  {
    id: "sd-2024",
    state: "South Dakota",
    title: "South Dakota recent hantavirus reports",
    lat: 43.9695,
    lng: -99.9018,
    recent: 2,
    y2025: 0,
    yearRange: "2020-2025",
    date: "2020-2024",
    severity: "low",
    summary: "Recent cases reported during the tracker period.",
    detail: "Recent cases reported during 2020-2025.",
    sourceLabel: "CDC reporting context",
    sourceUrl: "https://www.cdc.gov/hantavirus/php/surveillance/index.html"
  },
  {
    id: "tx-2024",
    state: "Texas",
    title: "Texas recent hantavirus report",
    lat: 31.9686,
    lng: -99.9018,
    recent: 1,
    y2025: 0,
    yearRange: "2020-2025",
    date: "2020-2024",
    severity: "low",
    summary: "Recent count is low in this tracker layer.",
    detail: "State health reporting has documented historic cases, but recent counts are low.",
    sourceLabel: "CDC cumulative context",
    sourceUrl: "https://www.cdc.gov/hantavirus/data-research/cases/index.html"
  },
  {
    id: "ut-2024",
    state: "Utah",
    title: "Utah recent hantavirus reports",
    lat: 39.321,
    lng: -111.0937,
    recent: 3,
    y2025: 0,
    yearRange: "2020-2025",
    date: "2020-2024",
    severity: "low",
    summary: "Four Corners state with recent tracker-period reports.",
    detail: "Four Corners state with historic HPS relevance.",
    sourceLabel: "CDC cumulative context",
    sourceUrl: "https://www.cdc.gov/hantavirus/data-research/cases/index.html"
  },
  {
    id: "wa-2025",
    state: "Washington",
    title: "Washington recent hantavirus reports",
    lat: 47.7511,
    lng: -120.7401,
    recent: 4,
    y2025: 1,
    yearRange: "2020-2025",
    date: "2025",
    severity: "low",
    summary: "Recent cases reported in the Pacific Northwest.",
    detail: "CDC lists Washington among states with more U.S. cases.",
    sourceLabel: "CDC cumulative context",
    sourceUrl: "https://www.cdc.gov/hantavirus/data-research/cases/index.html"
  },
  {
    id: "wv-2025",
    state: "West Virginia",
    title: "West Virginia recent hantavirus report",
    lat: 38.5976,
    lng: -80.4549,
    recent: 1,
    y2025: 1,
    yearRange: "2020-2025",
    date: "2025",
    severity: "low",
    summary: "Rare recent report outside the western concentration.",
    detail: "Rare recent case outside the western concentration.",
    sourceLabel: "CDC reporting context",
    sourceUrl: "https://www.cdc.gov/hantavirus/php/surveillance/index.html"
  },
  {
    id: "wy-2024",
    state: "Wyoming",
    title: "Wyoming recent hantavirus reports",
    lat: 43.076,
    lng: -107.2903,
    recent: 2,
    y2025: 0,
    yearRange: "2020-2025",
    date: "2020-2024",
    severity: "low",
    summary: "Recent cases reported during the tracker period.",
    detail: "Recent cases reported during 2020-2025.",
    sourceLabel: "CDC reporting context",
    sourceUrl: "https://www.cdc.gov/hantavirus/php/surveillance/index.html"
  }
];

const outbreakData = [
  {
    id: "mv-hondius-2026",
    name: "MV Hondius outbreak area",
    lat: 16.5,
    lng: -25.1,
    status: "CDC response active",
    note: "Deadly Andes-virus outbreak reported May 2, 2026, on a cruise ship in the Atlantic. CDC says no U.S. cases have been reported from this outbreak.",
    source: "CDC current situation, May 8, 2026",
    sourceUrl: "https://www.cdc.gov/hantavirus/situation-summary/index.html"
  },
  {
    id: "us-no-linked-cases-2026",
    name: "United States",
    lat: 39.5,
    lng: -98.35,
    status: "No outbreak-linked U.S. cases",
    note: "CDC says the overall risk to travelers and the American public remains extremely low.",
    source: "CDC current situation, May 8, 2026",
    sourceUrl: "https://www.cdc.gov/hantavirus/situation-summary/index.html"
  }
];

const themeTiles = {
  light: {
    url: "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
  },
  dark: {
    url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
  }
};

const CASE_FEED_URL = "data/cases.json";
const FEED_REFRESH_MS = 5 * 60 * 1000;

const savedTheme = localStorage.getItem("hantavirusTheme") || "light";
document.documentElement.dataset.theme = savedTheme;

const map = L.map("map", {
  scrollWheelZoom: false,
  minZoom: 2,
  zoomControl: false
}).setView([38, -96], 4);

L.control.zoom({ position: "bottomright" }).addTo(map);

let baseLayer = L.tileLayer(themeTiles[savedTheme].url, {
  maxZoom: 8,
  attribution: themeTiles[savedTheme].attribution
}).addTo(map);

const stateLayer = L.layerGroup().addTo(map);
const outbreakLayer = L.layerGroup().addTo(map);
const markersByState = new Map();
const caseMarkers = new Map();
const rows = document.querySelector("#stateRows");
const liveFeedStatus = document.querySelector("#liveFeedStatus");
let activeCaseData = fallbackCases;

function severityLabel(severity) {
  return {
    low: "Recent state point",
    medium: "Elevated activity",
    high: "Highest activity"
  }[severity] || "Recent state point";
}

function popupForCase(item) {
  return `
    <article class="case-popup">
      <span class="case-kicker">${severityLabel(item.severity)}</span>
      <strong class="popup-title">${item.title}</strong>
      <p class="popup-meta">${item.summary}</p>
      <dl>
        <div><dt>Location</dt><dd>${item.state}</dd></div>
        <div><dt>Period</dt><dd>${item.yearRange}</dd></div>
        <div><dt>Recent cases</dt><dd>${item.recent}</dd></div>
        <div><dt>2025 cases</dt><dd>${item.y2025}</dd></div>
      </dl>
      <p class="popup-meta">${item.detail}</p>
      <p class="popup-meta"><a href="${item.sourceUrl}" target="_blank" rel="noreferrer">${item.sourceLabel}</a></p>
    </article>
  `;
}

function popupForOutbreak(item) {
  return `
    <article class="case-popup">
      <span class="case-kicker">Situation note</span>
      <strong class="popup-title">${item.name}</strong>
      <p class="popup-meta"><b>${item.status}</b></p>
      <p class="popup-meta">${item.note}</p>
      <p class="popup-meta"><a href="${item.sourceUrl}" target="_blank" rel="noreferrer">${item.source}</a></p>
    </article>
  `;
}

function markerIcon(kind, severity = "low") {
  return L.divIcon({
    className: `case-marker ${kind} ${severity}`,
    html: '<span class="marker-pulse"></span><span class="marker-core"></span>',
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -13]
  });
}

function renderCaseMarkers(cases) {
  stateLayer.clearLayers();
  markersByState.clear();
  caseMarkers.clear();

  cases.forEach((item) => {
    const marker = L.marker([item.lat, item.lng], {
      icon: markerIcon("state", item.severity),
      riseOnHover: true
    }).bindPopup(popupForCase(item), {
      className: "case-popup-shell",
      maxWidth: 320
    });

    marker.addTo(stateLayer);
    caseMarkers.set(item.id, marker);
    markersByState.set(item.state.toLowerCase(), marker);
  });
}

function renderOutbreakMarkers() {
  outbreakLayer.clearLayers();
  outbreakData.forEach((item) => {
    L.marker([item.lat, item.lng], {
      icon: markerIcon("outbreak", "high"),
      riseOnHover: true
    })
      .bindPopup(popupForOutbreak(item), {
        className: "case-popup-shell",
        maxWidth: 320
      })
      .addTo(outbreakLayer);
  });
}

function renderRows(cases) {
  rows.innerHTML = "";
  cases
    .slice()
    .sort((a, b) => b.recent - a.recent || a.state.localeCompare(b.state))
    .forEach((item) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td>${item.state}</td><td>${item.recent}</td><td>${item.y2025}</td>`;
      rows.appendChild(tr);
    });
}

function setFeedStatus(message, mode = "neutral") {
  liveFeedStatus.textContent = message;
  liveFeedStatus.dataset.mode = mode;
}

function normalizeFeed(payload) {
  const cases = Array.isArray(payload) ? payload : payload.cases;
  if (!Array.isArray(cases)) return fallbackCases;
  return cases.filter((item) => item.id && Number.isFinite(item.lat) && Number.isFinite(item.lng));
}

function updateCases(cases, statusMessage, statusMode) {
  activeCaseData = cases;
  renderCaseMarkers(cases);
  renderRows(cases);
  setFeedStatus(statusMessage, statusMode);
}

async function refreshCaseFeed() {
  if (window.location.protocol === "file:") {
    updateCases(
      fallbackCases,
      "Preview snapshot loaded",
      "preview"
    );
    return;
  }

  try {
    const response = await fetch(`${CASE_FEED_URL}?v=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) throw new Error(`Feed returned ${response.status}`);
    const payload = await response.json();
    const cases = normalizeFeed(payload);
    const newCount = cases.filter((item) => !caseMarkers.has(item.id)).length;
    updateCases(
      cases,
      newCount ? `Updated: ${newCount} new point${newCount === 1 ? "" : "s"}` : "Map data current",
      "live"
    );
  } catch (error) {
    updateCases(fallbackCases, "Snapshot loaded", "warning");
  }
}

renderOutbreakMarkers();
refreshCaseFeed();
setInterval(refreshCaseFeed, FEED_REFRESH_MS);

document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => {
    const selectedView = button.dataset.view;
    document.querySelectorAll("[data-view]").forEach((tab) => tab.classList.remove("active"));
    document.querySelectorAll("[data-view-panel]").forEach((panel) => {
      const active = panel.dataset.viewPanel === selectedView;
      panel.hidden = !active;
      panel.classList.toggle("active", active);
    });
    button.classList.add("active");

    if (selectedView === "tracker") {
      requestAnimationFrame(() => map.invalidateSize());
    }
  });
});

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("hantavirusTheme", theme);
  document.querySelectorAll('input[name="theme"]').forEach((input) => {
    input.checked = input.value === theme;
  });

  map.removeLayer(baseLayer);
  baseLayer = L.tileLayer(themeTiles[theme].url, {
    maxZoom: 8,
    attribution: themeTiles[theme].attribution
  }).addTo(map);
  baseLayer.bringToBack();
}

document.querySelectorAll('input[name="theme"]').forEach((input) => {
  input.addEventListener("change", () => setTheme(input.value));
});

setTheme(savedTheme);
