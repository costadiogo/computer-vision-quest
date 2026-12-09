import { createInitialState, loadState, saveState } from './storage.js';
import { createProgressService } from './progress.js';
import { initStarfield } from './animations.js';
import { setCurrentView } from './navigation.js';
import { renderMarkup, refreshIcons } from './render.js';

const [MUNDOS_DATA, worldOne] = await Promise.all([
  fetch('./src/assets/data/worlds.json').then(assertResponse).then((r) => r.json()),
  fetch('./src/assets/data/world-01.json').then(assertResponse).then((r) => r.json()),
]);
const CASAS_MUNDO_1 = worldOne.casas;

function assertResponse(response) {
  if (!response.ok) throw new Error(`Falha ao carregar dados: ${response.url}`);
  return response;
}

// =========================================================================
// CARTAS VERTICAIS DE CAVALEIROS DE OURO (ESTILO REFERÊNCIA COM ARMADURA
// DOURADA BRILHANTE, ORNAMENTOS/ASAS, HEXÁGONOS E PARTÍCULAS DOURADAS)
// =========================================================================
function buildGoldSaintCardSvg(opts) {
  const {
    uid,
    auraPrimary,
    auraSecondary,
    hairColor,
    eyeColor,
    gemColor,
    wingStyle = "wings",
    hornType = "aries",
    closedEyes = false,
    dualTone = false,
    isPope = false,
  } = opts;

  return `
  <svg viewBox="0 0 400 560" class="w-full h-full object-cover" preserveAspectRatio="xMidYMin slice">
    <defs>
      <radialGradient id="bg-${uid}" cx="50%" cy="32%" r="72%">
        <stop offset="0%" stop-color="${auraPrimary}" stop-opacity="0.72"/>
        <stop offset="48%" stop-color="${auraSecondary}" stop-opacity="0.88"/>
        <stop offset="100%" stop-color="#050814" stop-opacity="1"/>
      </radialGradient>
      <linearGradient id="gold-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fef9c3"/>
        <stop offset="22%" stop-color="#facc15"/>
        <stop offset="52%" stop-color="#f59e0b"/>
        <stop offset="82%" stop-color="#b45309"/>
        <stop offset="100%" stop-color="#fef08a"/>
      </linearGradient>
      <linearGradient id="gold-dark-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#d97706"/>
        <stop offset="55%" stop-color="#78350f"/>
        <stop offset="100%" stop-color="#451a03"/>
      </linearGradient>
      <linearGradient id="hair-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#f8fafc"/>
        <stop offset="35%" stop-color="${hairColor}"/>
        <stop offset="100%" stop-color="#1e1b4b"/>
      </linearGradient>
      <pattern id="hex-${uid}" width="44" height="38" patternUnits="userSpaceOnUse">
        <path d="M22 2 L40 12.5 L40 33.5 L22 44 L4 33.5 L4 12.5 Z" fill="none" stroke="#fbbf24" stroke-opacity="0.08" stroke-width="1"/>
      </pattern>
    </defs>

    <!-- Fundo Escuro Cósmico + Hexágonos Sutis -->
    <rect width="400" height="560" fill="url(#bg-${uid})"/>
    <rect width="400" height="560" fill="url(#hex-${uid})"/>

    <!-- Raios de Cosmo e Partículas Douradas -->
    <g stroke="#fde68a" stroke-opacity="0.14" stroke-width="1.5">
      <line x1="200" y1="210" x2="25" y2="50"/>
      <line x1="200" y1="210" x2="375" y2="50"/>
      <line x1="200" y1="210" x2="10" y2="230"/>
      <line x1="200" y1="210" x2="390" y2="230"/>
    </g>
    <g fill="#fef08a">
      <circle cx="48" cy="72" r="2.2" opacity="0.85"/>
      <circle cx="352" cy="84" r="2.6" opacity="0.8"/>
      <circle cx="36" cy="185" r="1.6" opacity="0.65"/>
      <circle cx="364" cy="198" r="2" opacity="0.7"/>
      <circle cx="88" cy="42" r="1.5" opacity="0.75"/>
      <circle cx="312" cy="46" r="1.8" opacity="0.75"/>
      <circle cx="290" cy="365" r="2.2" opacity="0.6"/>
      <circle cx="110" cy="375" r="1.8" opacity="0.6"/>
    </g>

    <!-- Asas / Ornamentos Volumosos nas Costas da Armadura -->
    ${
      wingStyle === "wings"
        ? `
      <g fill="url(#gold-${uid})" stroke="#fef9c3" stroke-width="1.4" opacity="0.95">
        <path d="M150 215 C75 155, 22 145, 8 185 C38 195, 72 215, 138 250 Z"/>
        <path d="M145 248 C65 205, 14 205, 4 248 C38 252, 75 268, 136 292 Z"/>
        <path d="M142 282 C68 258, 22 268, 12 308 C46 306, 82 318, 138 334 Z"/>
        <path d="M250 215 C325 155, 378 145, 392 185 C362 195, 328 215, 262 250 Z"/>
        <path d="M255 248 C335 205, 386 205, 396 248 C362 252, 325 268, 264 292 Z"/>
        <path d="M258 282 C332 258, 378 268, 388 308 C354 306, 318 318, 262 334 Z"/>
      </g>
    `
        : `
      <g fill="url(#gold-dark-${uid})" stroke="#fde68a" stroke-width="1.5" opacity="0.92">
        <path d="M145 200 C78 135, 35 125, 22 165 C55 182, 92 212, 138 255 Z"/>
        <path d="M142 252 C72 205, 28 210, 18 252 C52 260, 88 282, 136 312 Z"/>
        <path d="M255 200 C322 135, 365 125, 378 165 C345 182, 308 212, 262 255 Z"/>
        <path d="M258 252 C328 205, 372 210, 382 252 C348 260, 312 282, 264 312 Z"/>
      </g>
    `
    }

    <!-- Cabelos Longos Fluindo Atrás dos Ombros -->
    <path d="M156 125 C128 190, 120 295, 136 390 L170 365 L170 155 Z" fill="url(#hair-${uid})" opacity="0.92"/>
    <path d="M244 125 C272 190, 280 295, 264 390 L230 365 L230 155 Z" fill="url(#hair-${uid})" opacity="0.92"/>

    <!-- Braços e Manoplas Douradas -->
    <g fill="url(#gold-${uid})" stroke="#fef9c3" stroke-width="1.5">
      <path d="M108 232 L78 338 L108 350 L138 248 Z"/>
      <path d="M74 342 L62 396 L88 404 L106 352 Z"/>
      <path d="M292 232 L322 338 L292 350 L262 248 Z"/>
      <path d="M326 342 L338 396 L312 404 L294 352 Z"/>
    </g>

    <!-- Brilho de Cosmo na Mão Direita -->
    <circle cx="326" cy="402" r="14" fill="#fef9c3" opacity="0.45"/>
    <path d="M326 380 L329 399 L348 402 L329 405 L326 424 L323 405 L304 402 L323 399 Z" fill="#fef08a"/>

    <!-- Ombreiras Esculpidas -->
    <path d="M95 215 C112 178, 152 178, 170 202 L158 264 L96 254 Z" fill="url(#gold-${uid})" stroke="#fef9c3" stroke-width="2"/>
    <path d="M305 215 C288 178, 248 178, 230 202 L242 264 L304 254 Z" fill="url(#gold-${uid})" stroke="#fef9c3" stroke-width="2"/>

    <!-- Chifres / Ornamentos Superiores das Ombreiras -->
    ${
      hornType === "aries"
        ? `
      <path d="M155 206 C102 178, 84 120, 122 98 C144 86, 162 114, 150 136" fill="none" stroke="url(#gold-${uid})" stroke-width="18" stroke-linecap="round"/>
      <path d="M245 206 C298 178, 316 120, 278 98 C256 86, 238 114, 250 136" fill="none" stroke="url(#gold-${uid})" stroke-width="18" stroke-linecap="round"/>
    `
        : `
      <path d="M135 195 L105 142 L132 152 L152 188 Z" fill="url(#gold-${uid})" stroke="#fef9c3" stroke-width="1.5"/>
      <path d="M265 195 L295 142 L268 152 L248 188 Z" fill="url(#gold-${uid})" stroke="#fef9c3" stroke-width="1.5"/>
    `
    }

    <!-- Peitoral, Cintura e Saiote da Armadura de Ouro -->
    <path d="M142 204 L200 188 L258 204 L244 332 L200 352 L156 332 Z" fill="url(#gold-${uid})" stroke="#fef9c3" stroke-width="2.2"/>
    <path d="M166 220 L200 250 L234 220 L224 302 L200 320 L176 302 Z" fill="url(#gold-dark-${uid})" opacity="0.65"/>
    <polygon points="200,232 214,252 200,274 186,252" fill="${gemColor}" stroke="#fef9c3" stroke-width="1.6"/>

    <!-- Cinturão e Saiote / Grevas Inferiores -->
    <rect x="154" y="328" width="92" height="24" rx="6" fill="url(#gold-${uid})" stroke="#fef9c3" stroke-width="1.8"/>
    <polygon points="200,336 218,412 200,432 182,412" fill="url(#gold-${uid})" stroke="#fef9c3" stroke-width="1.8"/>
    <path d="M154 352 L134 422 L176 422 L184 352 Z" fill="url(#gold-${uid})" stroke="#fef9c3" stroke-width="1.6"/>
    <path d="M246 352 L266 422 L224 422 L216 352 Z" fill="url(#gold-${uid})" stroke="#fef9c3" stroke-width="1.6"/>
    <path d="M148 422 L138 560 L182 560 L188 422 Z" fill="url(#gold-${uid})" stroke="#fef9c3" stroke-width="1.8"/>
    <path d="M252 422 L262 560 L218 560 L212 422 Z" fill="url(#gold-${uid})" stroke="#fef9c3" stroke-width="1.8"/>

    <!-- Pescoço, Rosto e Elmo / Diadema Dourada -->
    <rect x="187" y="168" width="26" height="28" rx="8" fill="#fed7aa"/>
    <path d="M168 120 C168 88, 232 88, 232 120 C232 154, 216 174, 200 176 C184 174, 168 154, 168 120 Z" fill="#ffedd5"/>

    <!-- Elmo / Ornamento na Cabeça -->
    <path d="M162 114 C166 72, 234 72, 238 114 L222 102 L200 116 L178 102 Z" fill="url(#gold-${uid})" stroke="#fef9c3" stroke-width="1.8"/>
    <path d="M192 78 L200 44 L208 78 Z" fill="url(#gold-${uid})" stroke="#fef9c3" stroke-width="1.5"/>
    ${isPope ? `<rect x="178" y="114" width="44" height="14" rx="4" fill="#0f172a" stroke="#fde047" stroke-width="1.4"/>` : ""}

    <!-- Olhos e Expressão -->
    ${
      closedEyes
        ? `
      <path d="M177 132 Q185 137 193 132" stroke="#78350f" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M207 132 Q215 137 223 132" stroke="#78350f" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    `
        : `
      <ellipse cx="185" cy="131" rx="7" ry="4.5" fill="#ffffff"/>
      <ellipse cx="215" cy="131" rx="7" ry="4.5" fill="#ffffff"/>
      <circle cx="185" cy="131" r="3.4" fill="${eyeColor}"/>
      <circle cx="215" cy="131" r="3.4" fill="${dualTone ? "#dc2626" : eyeColor}"/>
      <circle cx="183.8" cy="129.8" r="1.2" fill="#ffffff"/>
      <circle cx="213.8" cy="129.8" r="1.2" fill="#ffffff"/>
    `
    }
    <path d="M194 153 Q200 157 206 153" stroke="#9a3412" stroke-width="2" fill="none" stroke-linecap="round"/>
  </svg>
`;
}

const GOLD_SAINT_CARD_ARTS = {
  "casa-01": buildGoldSaintCardSvg({
    uid: "aries",
    auraPrimary: "#6d28d9",
    auraSecondary: "#1e1b4b",
    hairColor: "#e9d5ff",
    eyeColor: "#06b6d4",
    gemColor: "#e9d5ff",
    wingStyle: "wings",
    hornType: "aries",
  }),
  "casa-02": buildGoldSaintCardSvg({
    uid: "taurus",
    auraPrimary: "#b45309",
    auraSecondary: "#291509",
    hairColor: "#fde68a",
    eyeColor: "#d97706",
    gemColor: "#fde047",
    wingStyle: "darkWings",
    hornType: "crest",
  }),
  "casa-03": buildGoldSaintCardSvg({
    uid: "gemini",
    auraPrimary: "#1d4ed8",
    auraSecondary: "#0f172a",
    hairColor: "#7dd3fc",
    eyeColor: "#0284c7",
    gemColor: "#38bdf8",
    wingStyle: "wings",
    hornType: "crest",
    dualTone: true,
  }),
  "casa-04": buildGoldSaintCardSvg({
    uid: "cancer",
    auraPrimary: "#7e22ce",
    auraSecondary: "#1e1b4b",
    hairColor: "#93c5fd",
    eyeColor: "#6366f1",
    gemColor: "#c084fc",
    wingStyle: "darkWings",
    hornType: "crest",
  }),
  "casa-05": buildGoldSaintCardSvg({
    uid: "leo",
    auraPrimary: "#ea580c",
    auraSecondary: "#431407",
    hairColor: "#fcd34d",
    eyeColor: "#ea580c",
    gemColor: "#ef4444",
    wingStyle: "wings",
    hornType: "crest",
  }),
  "casa-06": buildGoldSaintCardSvg({
    uid: "virgo",
    auraPrimary: "#059669",
    auraSecondary: "#1e1b4b",
    hairColor: "#fef08a",
    eyeColor: "#10b981",
    gemColor: "#34d399",
    wingStyle: "wings",
    hornType: "crest",
    closedEyes: true,
  }),
  "templo-mestre": buildGoldSaintCardSvg({
    uid: "pope",
    auraPrimary: "#ca8a04",
    auraSecondary: "#1e1b4b",
    hairColor: "#fef9c3",
    eyeColor: "#facc15",
    gemColor: "#dc2626",
    wingStyle: "wings",
    hornType: "crest",
    isPope: true,
  }),
};

// URL padrão oficial da carta de Mu de Áries (Casa 01) com fallback automático
const DEFAULT_CARD_IMAGES = {
  "casa-01": "./src/assets/img/mu_de_aries.webp",
  "casa-02": "./src/assets/img/aldebaran_de_touro.webp",
  "casa-03": "./src/assets/img/saga_de_gemeos.webp",
  "casa-04": "./src/assets/img/mascara_da_morte_de_cancer.webp",
  "casa-05": "./src/assets/img/aiolia_de_leao.jpg",
  "casa-06": "./src/assets/img/shaka_de_virgem.jpg",
  "templo-mestre": "./src/assets/img/deusa_atenas.webp",
};

const WORLD_WALLPAPERS = {
  "mundo-1": new URL("../img/mundo_01_wallpaper.jpg", import.meta.url).href,
  "mundo-2": new URL("../img/mundo_02_wallpaper.jpg", import.meta.url).href,
  "mundo-3": new URL("../img/mundo_03_wallpaper.jpg", import.meta.url).href,
  "mundo-4": new URL("../img/mundo_04_wallpaper.webp", import.meta.url).href,
  "mundo-5": new URL("../img/mundo_05_wallpaper.jpg", import.meta.url).href,
  "mundo-6": new URL("../img/mundo_06_wallpaper.jpg", import.meta.url).href,
};

// =========================================================================
// DADOS ESTRUTURADOS EXTRAÍDOS FIELMENTE DO ROADMAP.MD (MUNDO 01 + MAPA)
// =========================================================================
const appState = createInitialState();
loadState(appState);

function renderSaintCardArtwork(casa) {
  const customEntry = appState.customCardImages[casa.id];
  const hasCustomEntry = Object.prototype.hasOwnProperty.call(
    appState.customCardImages,
    casa.id,
  );
  const imageUrl = hasCustomEntry
    ? (customEntry || "").trim()
    : DEFAULT_CARD_IMAGES[casa.id] || "";
  const fallbackSvg = GOLD_SAINT_CARD_ARTS[casa.id] || "";
  if (imageUrl) {
    return `
    <div class="w-full h-full relative">
      <img src="${imageUrl}" alt="${casa.cavaleiroNome}" referrerpolicy="no-referrer" class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
           onerror="this.style.display='none'; if (this.nextElementSibling) this.nextElementSibling.style.display='block';" />
      <div style="display:none" class="w-full h-full">${fallbackSvg}</div>
    </div>
  `;
  }
  return `<div class="w-full h-full group-hover:scale-105 transition-transform duration-700">${fallbackSvg}</div>`;
}

function openCustomizeCardModal(casaId, event) {
  if (event) event.stopPropagation();
  const casa = CASAS_MUNDO_1.find((c) => c.id === casaId);
  if (!casa) return;

  const hasCustomEntry = Object.prototype.hasOwnProperty.call(
    appState.customCardImages,
    casaId,
  );
  const currentUrl = hasCustomEntry
    ? appState.customCardImages[casaId] || ""
    : DEFAULT_CARD_IMAGES[casaId] || "";
  const modal = document.getElementById("custom-modal");
  document.getElementById("modal-title").textContent =
    `Arte da Carta — ${casa.cavaleiroNome}`;
  document.getElementById("modal-body").textContent =
    "Cole abaixo uma URL direta de imagem para testar ou substituir o fundo desta carta (ou deixe em branco para usar a ilustração dourada padrão):";

  const extra = document.getElementById("modal-extra");
  extra.classList.remove("hidden");
  extra.innerHTML = `
  <input id="custom-card-url-input" type="url" value="${currentUrl}"
         placeholder="https://exemplo.com/imagem-cavaleiro.jpg"
         class="w-full bg-cosmos-950 border border-amber-500/40 rounded-xl p-3 text-xs text-amber-100 placeholder-slate-500 focus:outline-none focus:border-amber-400" />
  <div class="mt-2 flex justify-between items-center">
    <button id="btn-restore-default-art" type="button" class="text-xs px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 transition">
      Limpar / Usar Ilustração Padrão
    </button>
    <span class="text-[11px] text-slate-400">Salvo no navegador</span>
  </div>
`;

  document.getElementById("btn-restore-default-art").onclick = () => {
    document.getElementById("custom-card-url-input").value = "";
  };

  const confirmBtn = document.getElementById("modal-confirm");
  confirmBtn.textContent = "Salvar Arte da Carta";
  confirmBtn.onclick = () => {
    const val = document
      .getElementById("custom-card-url-input")
      .value.trim();
    appState.customCardImages[casaId] = val;
    saveState(appState);
    closeModal();
    renderCurrentView();
    showToast(
      "Carta Atualizada!",
      `Arte de ${casa.cavaleiroNome} salva no Santuário.`,
    );
  };

  document.getElementById("modal-cancel").onclick = closeModal;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

const { getCasaStats, getMundo1Stats, getRankByPercentage, getNextPendingBattle } = createProgressService(CASAS_MUNDO_1, appState);

// =========================================================================
// INTERAÇÕES E TOASTS
// =========================================================================
let toastTimeout = null;
function showToast(title, message) {
  const toast = document.getElementById("cosmo-toast");
  document.getElementById("toast-title").textContent = title;
  document.getElementById("toast-msg").textContent = message;
  toast.classList.remove("translate-y-24", "opacity-0");
  toast.classList.add("translate-y-0", "opacity-100");

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("translate-y-0", "opacity-100");
    toast.classList.add("translate-y-24", "opacity-0");
  }, 2800);
}

function toggleBattle(battleId) {
  const wasDone = !!appState.completedBattles[battleId];
  if (wasDone) {
    delete appState.completedBattles[battleId];
    showToast(
      "Batalha Reaberta",
      "Status atualizado no registro do Santuário.",
    );
  } else {
    appState.completedBattles[battleId] = true;
    showToast("Cosmo Elevado!", "Batalha concluída com sucesso!");
  }
  saveState(appState);
  updateHUD();
  renderCurrentView();
}

function saveHouseNote(casaId, value) {
  appState.houseNotes[casaId] = value;
  saveState(appState);
}

function setFilterMode(mode) {
  appState.filterMode = mode;
  renderCurrentView();
}

function openCasa(casaId) {
  appState.selectedCasaId = casaId;
  setCurrentView(appState, "casa");
  window.scrollTo({ top: 0, behavior: "smooth" });
  renderCurrentView();
}

function showView(viewName) {
  setCurrentView(appState, viewName);
  window.scrollTo({ top: 0, behavior: "smooth" });
  renderCurrentView();
}

// =========================================================================
// MODAL CUSTOMIZADO (RESET E BACKUP JSON)
// =========================================================================
function closeModal() {
  const modal = document.getElementById("custom-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function confirmResetProgress() {
  const modal = document.getElementById("custom-modal");
  document.getElementById("modal-title").textContent =
    "Resetar Todo o Progresso?";
  document.getElementById("modal-body").textContent =
    "Isso apagará todas as batalhas concluídas e anotações salvas no navegador para o Mundo 01. Deseja continuar?";
  const extra = document.getElementById("modal-extra");
  extra.classList.add("hidden");
  extra.innerHTML = "";

  const confirmBtn = document.getElementById("modal-confirm");
  confirmBtn.textContent = "Sim, Resetar";
  confirmBtn.onclick = () => {
    appState.completedBattles = {};
    appState.houseNotes = {};
    saveState(appState);
    closeModal();
    updateHUD();
    renderCurrentView();
    showToast("Santuário Reiniciado", "Todo o progresso foi zerado.");
  };

  document.getElementById("modal-cancel").onclick = closeModal;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function openBackupModal() {
  const modal = document.getElementById("custom-modal");
  document.getElementById("modal-title").textContent =
    "Backup do Progresso (JSON)";
  document.getElementById("modal-body").textContent =
    "Copie o código abaixo para guardar seu progresso ou cole um backup anterior para restaurar:";

  const payload = JSON.stringify(
    {
      completedBattles: appState.completedBattles,
      houseNotes: appState.houseNotes,
      customCardImages: appState.customCardImages,
    },
    null,
    2,
  );

  const extra = document.getElementById("modal-extra");
  extra.classList.remove("hidden");
  extra.innerHTML = `
  <textarea id="backup-textarea" rows="6" class="w-full bg-cosmos-950 border border-amber-500/30 rounded-xl p-3 text-xs font-mono text-amber-200 focus:outline-none focus:border-amber-400">${payload}</textarea>
  <div class="mt-2 flex justify-between items-center">
    <button id="btn-copy-backup" type="button" class="text-xs px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 transition">
      Copiar JSON
    </button>
    <span class="text-[11px] text-slate-400">Cole um JSON válido e clique em Restaurar</span>
  </div>
`;

  document.getElementById("btn-copy-backup").onclick = () => {
    const ta = document.getElementById("backup-textarea");
    ta.select();
    document.execCommand("copy");
    showToast(
      "Backup Copiado!",
      "JSON copiado para a área de transferência.",
    );
  };

  const confirmBtn = document.getElementById("modal-confirm");
  confirmBtn.textContent = "Restaurar JSON";
  confirmBtn.onclick = () => {
    try {
      const raw = document.getElementById("backup-textarea").value;
      const parsed = JSON.parse(raw);
      appState.completedBattles = parsed.completedBattles || {};
      appState.houseNotes = parsed.houseNotes || {};
      appState.customCardImages = parsed.customCardImages || {};
      saveState(appState);
      closeModal();
      updateHUD();
      renderCurrentView();
      showToast("Progresso Restaurado!", "Dados carregados com sucesso.");
    } catch (e) {
      showToast(
        "JSON Inválido",
        "Verifique a formatação do texto colado.",
      );
    }
  };

  document.getElementById("modal-cancel").onclick = closeModal;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

// =========================================================================
// ATUALIZAÇÃO DO HUD & BREADCRUMB
// =========================================================================
function updateHUD() {
  const stats = getMundo1Stats();
  document.getElementById("global-progress-text").textContent =
    `${stats.pct}% (${stats.done}/${stats.total})`;
  document.getElementById("global-progress-bar").style.width =
    `${stats.pct}%`;
  document.getElementById("cosmos-rank-label").innerHTML =
    `Patente: <span class="text-amber-200 font-medium">${getRankByPercentage(stats.pct)}</span>`;

  const btnWorlds = document.getElementById("btn-nav-worlds");
  const btnMundo1 = document.getElementById("btn-nav-mundo1");

  if (appState.currentView === "worlds") {
    btnWorlds.className =
      "px-3 py-1.5 rounded-xl text-xs font-semibold border transition flex items-center gap-1.5 bg-amber-500/20 border-amber-400/60 text-amber-200";
    btnMundo1.className =
      "px-3 py-1.5 rounded-xl text-xs font-semibold border transition flex items-center gap-1.5 bg-slate-800/80 border-slate-700 text-slate-300 hover:border-amber-400/50 hover:text-amber-200";
  } else {
    btnWorlds.className =
      "px-3 py-1.5 rounded-xl text-xs font-semibold border transition flex items-center gap-1.5 bg-slate-800/80 border-slate-700 text-slate-300 hover:border-amber-400/50 hover:text-amber-200";
    btnMundo1.className =
      "px-3 py-1.5 rounded-xl text-xs font-semibold border transition flex items-center gap-1.5 bg-amber-500/20 border-amber-400/60 text-amber-200";
  }

  const bc = document.getElementById("breadcrumb");
  let html = `
  <button type="button" onclick="showView('worlds')" class="text-slate-400 hover:text-amber-300 transition flex items-center gap-1">
    <i data-lucide="compass" class="w-3.5 h-3.5 text-amber-400"></i>
    Mapa dos Mundos
  </button>
`;

  if (
    appState.currentView === "mundo1" ||
    appState.currentView === "casa"
  ) {
    html += `
    <span class="text-slate-600">/</span>
    <button type="button" onclick="showView('mundo1')" class="${appState.currentView === "mundo1" ? "text-amber-300 font-semibold" : "text-slate-400 hover:text-amber-300"} transition">
      Mundo 01: Fundamentos Matemáticos
    </button>
  `;
  }

  if (appState.currentView === "casa" && appState.selectedCasaId) {
    const casa = CASAS_MUNDO_1.find(
      (c) => c.id === appState.selectedCasaId,
    );
    if (casa) {
      html += `
      <span class="text-slate-600">/</span>
      <span class="text-amber-300 font-semibold">${casa.ordem} — ${casa.titulo}</span>
    `;
    }
  }

    renderMarkup(bc, html);
    refreshIcons();
}

// =========================================================================
// RENDERIZAÇÃO DAS TELAS (VIEWS)
// =========================================================================
function renderCurrentView() {
  updateHUD();
  const container = document.getElementById("app-content");

  if (appState.currentView === "worlds") {
    renderMarkup(container, renderWorldsView());
  } else if (appState.currentView === "casa" && appState.selectedCasaId) {
    const casa = CASAS_MUNDO_1.find(
      (c) => c.id === appState.selectedCasaId,
    );
    renderMarkup(container, casa
      ? renderCasaDetailView(casa)
      : renderMundo1View());
  } else {
    renderMarkup(container, renderMundo1View());
  }

  refreshIcons();
}

// VIEW 1: MAPA DOS MUNDOS (6 FASES)
function renderWorldsView() {
  const m1Stats = getMundo1Stats();

  return `
  <section class="space-y-6">
    <div class="bg-cosmos-900/80 gold-border rounded-2xl p-6">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span class="text-xs font-bold uppercase tracking-widest text-amber-400">Visão Geral da Jornada · 24 Meses</span>
          <h2 class="font-saint text-2xl sm:text-3xl font-bold text-slate-100 mt-1">Mapa dos Seis Mundos do Santuário</h2>
          <p class="text-sm text-slate-300 mt-1 max-w-3xl">
            A jornada é sequencial. Conclua os critérios de saída e o Marco de cada Mundo para despertar o próximo Cosmo. Clique no <strong class="text-amber-300">Mundo 01</strong> para entrar nas Casas do Zodíaco.
          </p>
        </div>
        <button type="button" onclick="showView('mundo1')" class="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/25 flex items-center gap-2 self-start md:self-center transition">
          <i data-lucide="swords" class="w-4 h-4"></i>
          Entrar no Mundo 01
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      ${MUNDOS_DATA.map((mundo) => {
        const wallpaper = WORLD_WALLPAPERS[mundo.id];
        if (mundo.unlocked) {
          return `
            <div onclick="showView('mundo1')" class="cursor-pointer house-card world-card-background gold-border-strong rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group" style="background-image: linear-gradient(180deg, rgba(5, 8, 20, 0.66) 0%, rgba(5, 8, 20, 0.9) 72%, rgba(5, 8, 20, 0.98) 100%), url('${wallpaper}')">
              <div class="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-amber-500/15 blur-2xl cosmos-aura"></div>
              <div>
                <div class="flex items-center justify-between gap-2 mb-3">
                  <span class="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 flex items-center gap-1.5">
                    <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    DESBLOQUEADO · ATIVO
                  </span>
                  <span class="font-saint text-xs font-bold text-amber-300">${mundo.numero}</span>
                </div>

                <h3 class="font-saint text-xl font-bold text-amber-200 group-hover:text-amber-300 transition">${mundo.titulo}</h3>
                <p class="text-xs text-amber-400/90 font-medium mt-0.5">${mundo.subtitulo}</p>
                <p class="text-xs text-slate-400 mt-2 flex items-center gap-1.5">
                  <i data-lucide="calendar" class="w-3.5 h-3.5 text-amber-400"></i>
                  ${mundo.semanas}
                </p>
                <p class="text-sm text-slate-300 mt-3 leading-relaxed">${mundo.resumo}</p>
              </div>

              <div class="mt-6 pt-4 border-t border-amber-500/20">
                <div class="flex justify-between text-xs mb-1.5">
                  <span class="text-slate-300 font-medium">${mundo.casasCount}</span>
                  <span class="text-amber-300 font-bold">${m1Stats.pct}%</span>
                </div>
                <div class="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-4">
                  <div class="h-full gold-shimmer" style="width: ${m1Stats.pct}%"></div>
                </div>
                <div class="w-full py-2.5 rounded-xl bg-amber-500/20 group-hover:bg-amber-500 group-hover:text-slate-950 border border-amber-400/50 text-amber-200 font-bold text-xs text-center transition flex items-center justify-center gap-2">
                  Explorar Casas do Mundo 01
                  <i data-lucide="arrow-right" class="w-4 h-4"></i>
                </div>
              </div>
            </div>
          `;
        } else {
          return `
            <div class="world-card-background border border-slate-700/90 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden" style="background-image: linear-gradient(180deg, rgba(5, 8, 20, 0.76) 0%, rgba(5, 8, 20, 0.92) 70%, rgba(5, 8, 20, 0.98) 100%), url('${wallpaper}')">
              <div>
                <div class="flex items-center justify-between gap-2 mb-3">
                  <span class="px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-400 border border-slate-700 flex items-center gap-1.5">
                    <i data-lucide="lock" class="w-3 h-3 text-slate-400"></i>
                    BLOQUEADO
                  </span>
                  <span class="font-saint text-xs font-bold text-slate-500">${mundo.numero}</span>
                </div>
                <h3 class="font-saint text-lg font-bold text-slate-300">${mundo.titulo}</h3>
                <p class="text-xs text-slate-500 mt-0.5">${mundo.subtitulo}</p>
                <p class="text-xs text-slate-500 mt-2 flex items-center gap-1.5">
                  <i data-lucide="calendar" class="w-3.5 h-3.5"></i>
                  ${mundo.semanas}
                </p>
                <p class="text-sm text-slate-400 mt-3 leading-relaxed">${mundo.resumo}</p>
              </div>

              <div class="mt-6 pt-4 border-t border-slate-800">
                <p class="text-xs text-amber-400/70 flex items-center gap-1.5">
                  <i data-lucide="shield-ban" class="w-4 h-4 shrink-0"></i>
                  Complete o Marco do Mundo anterior para despertar este Cosmo.
                </p>
              </div>
            </div>
          `;
        }
      }).join("")}
    </div>
  </section>
`;
}

// VIEW 2: MUNDO 01 — AS 6 CASAS DO ZODÍACO + TEMPLO DO GRANDE MESTRE
function renderMundo1View() {
  const m1 = MUNDOS_DATA[0];
  const nextBattle = getNextPendingBattle();

  return `
  <section class="space-y-6">
    <!-- Banner de Apresentação do Mundo 01 -->
    <div class="bg-gradient-to-br from-cosmos-800/95 via-cosmos-900/95 to-cosmos-950/95 gold-border rounded-2xl p-6 relative overflow-hidden">
      <div class="absolute right-0 top-0 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div class="space-y-2 max-w-3xl">
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-400/40">
              MUNDO 01 · FASE 1 ATIVA
            </span>
            <span class="text-xs text-slate-300 flex items-center gap-1">
              <i data-lucide="calendar" class="w-3.5 h-3.5 text-amber-400"></i>
              ${m1.semanas}
            </span>
          </div>
          <h2 class="font-saint text-2xl sm:text-3xl font-black text-white">
            ${m1.numero} — ${m1.titulo}
          </h2>
          <p class="text-sm text-slate-300 leading-relaxed">${m1.resumo}</p>
          <div class="pt-1 text-xs text-amber-200/90 bg-amber-500/10 border border-amber-400/25 rounded-xl p-3">
            <strong class="text-amber-300">Objetivo de saída:</strong> ${m1.objetivoSaida}
          </div>
        </div>

        <!-- Card de Próxima Batalha Recomendada -->
        <div class="bg-cosmos-950/90 border border-amber-400/35 rounded-2xl p-4 lg:w-96 shrink-0 flex flex-col justify-between">
          <div>
            <span class="text-[11px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
              <i data-lucide="zap" class="w-3.5 h-3.5"></i>
              Próxima Batalha no Cronograma
            </span>
            ${
              nextBattle
                ? `
              <p class="text-xs font-bold text-slate-200 mt-2">${nextBattle.casaOrdem} · ${nextBattle.semanaTitulo}</p>
              <p class="text-xs text-amber-300 font-semibold mt-1">${nextBattle.dia}</p>
              <p class="text-xs text-slate-300 mt-1 leading-relaxed line-clamp-3">${nextBattle.texto}</p>
            `
                : `
              <p class="text-sm font-bold text-emerald-300 mt-2">Todas as 46 batalhas do Mundo 01 foram concluídas!</p>
            `
            }
          </div>
          ${
            nextBattle
              ? `
            <button type="button" onclick="openCasa('${nextBattle.casaId}')" class="mt-4 w-full py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition flex items-center justify-center gap-1.5">
              Ir para ${nextBattle.casaOrdem}
              <i data-lucide="chevron-right" class="w-4 h-4"></i>
            </button>
          `
              : ""
          }
        </div>
      </div>
    </div>

    <!-- Grid das 6 Casas + Templo do Grande Mestre (Cartas Verticais de Cavaleiros de Ouro) -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      ${CASAS_MUNDO_1.map((casa) => {
        const stats = getCasaStats(casa);
        const isCompleted = stats.pct === 100;
        const isGrandMaster = casa.id === "templo-mestre";

        return `
          <article onclick="openCasa('${casa.id}')" class="cursor-pointer house-card saint-card-frame bg-cosmos-950 ${isGrandMaster ? "gold-border-strong md:col-span-2 lg:col-span-3 min-h-[380px]" : "gold-border min-h-[470px]"} rounded-2xl overflow-hidden flex flex-col justify-between relative group">
            <!-- Arte Vertical em Tela Cheia da Carta do Cavaleiro -->
            <div class="absolute inset-0 z-0 pointer-events-none">
              ${renderSaintCardArtwork(casa)}
              <!-- Gradiente Escuro Inferior para Máxima Legibilidade -->
              <div class="absolute inset-0 bg-gradient-to-t from-[#050814] via-[#050814]/85 to-transparent"></div>
              <div class="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#050814]/85 to-transparent"></div>
            </div>

            <!-- Camada Holográfica Dourada de Carta Colecionável -->
            <div class="saint-card-foil absolute inset-0 z-10 pointer-events-none"></div>

            <!-- Topo da Carta: Selo da Casa/Constelação + Botão Personalizar + Status -->
            <div class="relative z-20 p-4 flex items-start justify-between gap-2">
              <div class="flex flex-col gap-1.5">
                <span class="px-3 py-1 rounded-full text-xs font-saint font-bold border backdrop-blur-md shadow-lg ${casa.badgeColor}">
                  ${casa.ordem} · ${casa.constelacao}
                </span>
                <span class="text-[11px] font-saint font-bold tracking-wider text-amber-200 drop-shadow px-1">
                  ★ ${casa.cavaleiroNome}
                </span>
              </div>

              <div class="flex items-center gap-1.5">
                <button type="button" onclick="openCustomizeCardModal('${casa.id}', event)"
                        class="p-2 rounded-full bg-slate-950/80 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-400/40 backdrop-blur-md transition shadow-md"
                        title="Personalizar imagem de fundo desta carta">
                  <i data-lucide="image-plus" class="w-3.5 h-3.5"></i>
                </button>

                ${
                  isCompleted
                    ? `
                  <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/25 text-emerald-300 border border-emerald-400/50 backdrop-blur-md flex items-center gap-1">
                    <i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i>
                    Conquistada
                  </span>
                `
                    : `
                  <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-950/85 text-amber-200 border border-amber-400/40 backdrop-blur-md">
                    ${stats.done}/${stats.total} batalhas
                  </span>
                `
                }
              </div>
            </div>

            <!-- Espaço Central para Exibir a Armadura do Cavaleiro -->
            <div class="${isGrandMaster ? "h-24" : "h-40"} relative z-10 pointer-events-none"></div>

            <!-- Base da Carta: Título da Disciplina, Semanas, Progresso e Botão de Entrada -->
            <div class="relative z-20 p-5 pt-3 flex flex-col justify-end">
              <div class="flex items-end justify-between gap-3 mb-2">
                <div>
                  <p class="text-[11px] font-semibold uppercase tracking-wider text-amber-400">${casa.guardiao}</p>
                  <h3 class="font-saint text-xl sm:text-2xl font-black text-white group-hover:text-amber-300 transition drop-shadow">
                    ${casa.titulo}
                  </h3>
                </div>
                <div class="w-11 h-11 rounded-xl bg-cosmos-950/90 border border-amber-400/40 flex items-center justify-center shrink-0 backdrop-blur-md shadow-lg">
                  ${casa.svgSymbol}
                </div>
              </div>

              <p class="text-xs text-amber-300/90 font-medium flex items-center gap-1.5 mb-2">
                <i data-lucide="calendar-days" class="w-3.5 h-3.5 text-amber-400 shrink-0"></i>
                ${casa.semanasLabel}
              </p>

              <p class="text-xs sm:text-sm text-slate-200/95 leading-relaxed line-clamp-3 mb-4">
                ${casa.resumoCurto}
              </p>

              <div class="pt-3 border-t border-amber-500/25">
                <div class="flex items-center justify-between text-xs mb-1.5">
                  <span class="text-slate-300 font-medium">Cosmo da Casa</span>
                  <span class="font-bold ${isCompleted ? "text-emerald-300" : "text-amber-300"}">${stats.pct}%</span>
                </div>
                <div class="w-full h-2 bg-slate-800/90 rounded-full overflow-hidden mb-3.5">
                  <div class="h-full ${isCompleted ? "bg-emerald-400" : "gold-shimmer"} transition-all duration-500" style="width: ${stats.pct}%"></div>
                </div>

                <div class="w-full py-2.5 px-4 rounded-xl bg-amber-500/20 group-hover:bg-amber-500 group-hover:text-slate-950 border border-amber-400/50 text-amber-200 font-bold text-xs text-center transition flex items-center justify-center gap-2 shadow-lg">
                  <i data-lucide="swords" class="w-4 h-4"></i>
                  Desafiar ${casa.cavaleiroNome} & Ver Batalhas
                </div>
              </div>
            </div>
          </article>
        `;
      }).join("")}
    </div>
  </section>
`;
}

// VIEW 3: DENTRO DE CADA CASA (MISSÕES, COMPANHEIROS DE BATALHA & CHECKLIST DIÁRIA)
function renderCasaDetailView(casa) {
  const stats = getCasaStats(casa);
  const casaIndex = CASAS_MUNDO_1.findIndex((c) => c.id === casa.id);
  const prevCasa = casaIndex > 0 ? CASAS_MUNDO_1[casaIndex - 1] : null;
  const nextCasa =
    casaIndex < CASAS_MUNDO_1.length - 1
      ? CASAS_MUNDO_1[casaIndex + 1]
      : null;
  const savedNote = appState.houseNotes[casa.id] || "";

  return `
  <section class="space-y-6">
    <!-- Barra Superior de Navegação da Casa -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <button type="button" onclick="showView('mundo1')" class="px-4 py-2 rounded-xl bg-cosmos-900 hover:bg-cosmos-800 gold-border text-xs sm:text-sm font-semibold text-amber-200 flex items-center gap-2 transition">
        <i data-lucide="arrow-left" class="w-4 h-4 text-amber-400"></i>
        Voltar às Casas do Mundo 01
      </button>

      <div class="flex flex-wrap items-center gap-2">
        <button type="button" onclick="openCustomizeCardModal('${casa.id}', event)" class="px-3 py-1.5 rounded-xl text-xs font-semibold border bg-cosmos-900 hover:bg-cosmos-800 border-amber-500/40 text-amber-200 flex items-center gap-1.5 transition">
          <i data-lucide="image-plus" class="w-3.5 h-3.5 text-amber-400"></i>
          Personalizar Arte da Carta
        </button>
        <button type="button" onclick="setFilterMode('all')" class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${appState.filterMode === "all" ? "bg-amber-500/20 border-amber-400 text-amber-200" : "bg-cosmos-900 border-slate-700 text-slate-400 hover:text-slate-200"}">
          Todas as Batalhas
        </button>
        <button type="button" onclick="setFilterMode('pending')" class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${appState.filterMode === "pending" ? "bg-amber-500/20 border-amber-400 text-amber-200" : "bg-cosmos-900 border-slate-700 text-slate-400 hover:text-slate-200"}">
          Apenas Pendentes
        </button>
      </div>
    </div>

    <!-- Banner Principal da Casa com Carta do Cavaleiro Guardião -->
    <div class="bg-cosmos-900/95 gold-border-strong rounded-2xl overflow-hidden">
      <div class="p-5 sm:p-6 flex flex-col md:flex-row items-center md:items-stretch gap-6 bg-gradient-to-r from-cosmos-950 via-cosmos-900 to-cosmos-950">
        <!-- Mini-Carta Colecionável do Guardião -->
        <div class="w-44 sm:w-48 h-60 rounded-2xl saint-card-frame overflow-hidden relative shrink-0 shadow-2xl group">
          ${renderSaintCardArtwork(casa)}
          <div class="absolute inset-0 bg-gradient-to-t from-cosmos-950 via-transparent to-transparent"></div>
          <div class="absolute bottom-2.5 left-2.5 right-2.5 text-center">
            <span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-saint font-bold border ${casa.badgeColor} backdrop-blur-md">
              ${casa.constelacao}
            </span>
            <p class="font-saint text-xs font-bold text-amber-200 mt-1 drop-shadow">${casa.cavaleiroNome}</p>
          </div>
        </div>

        <!-- Informações & Diálogo do Cavaleiro -->
        <div class="flex-1 flex flex-col justify-between gap-4">
          <div>
            <div class="flex flex-wrap items-center gap-2 mb-1">
              <span class="px-3 py-0.5 rounded-full text-xs font-saint font-bold border ${casa.badgeColor}">
                ${casa.ordem} · ${casa.constelacao}
              </span>
              <span class="text-xs text-slate-400">${casa.semanasLabel}</span>
            </div>
            <h2 class="font-saint text-2xl sm:text-3xl font-black text-white">${casa.titulo}</h2>
            <p class="text-xs sm:text-sm text-amber-300 font-medium mt-0.5">${casa.guardiao}</p>

            <!-- Balão de Diálogo Temático -->
            <div class="mt-3 bg-cosmos-950/90 border-l-4 border-amber-400 rounded-r-xl p-3.5 text-xs sm:text-sm text-slate-200 italic">
              ${casa.falaGuardiao}
            </div>
          </div>

          <!-- Barra de Progresso da Casa -->
          <div class="bg-cosmos-950/90 border border-amber-400/30 rounded-xl p-3.5">
            <div class="flex justify-between text-xs mb-1.5">
              <span class="text-slate-300 font-medium">Progresso de Conquista da ${casa.ordem}</span>
              <span class="font-bold text-amber-300">${stats.pct}% (${stats.done}/${stats.total} batalhas)</span>
            </div>
            <div class="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
              <div class="h-full ${stats.pct === 100 ? "bg-emerald-400" : "gold-shimmer"} transition-all duration-500" style="width: ${stats.pct}%"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Escopo & Regras do Roadmap.md -->
      <div class="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-3 gap-4 border-t border-slate-800/80">
        <div class="bg-cosmos-950/75 border border-emerald-500/25 rounded-xl p-4">
          <h3 class="text-xs font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5 mb-2">
            <i data-lucide="check-square" class="w-4 h-4"></i>
            Missões Essenciais (Foco)
          </h3>
          <ul class="space-y-1.5 text-xs text-slate-300">
            ${casa.escopoEssencial
              .map(
                (item) => `
              <li class="flex items-start gap-2">
                <span class="text-amber-400 mt-0.5">✦</span>
                <span>${item}</span>
              </li>
            `,
              )
              .join("")}
          </ul>
        </div>

        <div class="bg-cosmos-950/75 border border-sky-500/25 rounded-xl p-4">
          <h3 class="text-xs font-bold uppercase tracking-wider text-sky-300 flex items-center gap-1.5 mb-2">
            <i data-lucide="info" class="w-4 h-4"></i>
            Complementar (Sem Exigir Domínio)
          </h3>
          <p class="text-xs text-slate-300 leading-relaxed">${casa.escopoComplementar}</p>
        </div>

        <div class="bg-cosmos-950/75 border border-rose-500/25 rounded-xl p-4">
          <h3 class="text-xs font-bold uppercase tracking-wider text-rose-300 flex items-center gap-1.5 mb-2">
            <i data-lucide="shield-off" class="w-4 h-4"></i>
            Adiar / Fora do Escopo Agora
          </h3>
          <p class="text-xs text-slate-300 leading-relaxed">${casa.escopoAdiar}</p>
        </div>
      </div>
    </div>

    <!-- Semanas & Batalhas da Casa -->
    <div class="space-y-6">
      ${casa.semanas
        .map((sem) => {
          const batalhasVisiveis =
            appState.filterMode === "pending"
              ? sem.batalhas.filter(
                  (b) => !appState.completedBattles[b.id],
                )
              : sem.batalhas;

          const semDone = sem.batalhas.filter(
            (b) => appState.completedBattles[b.id],
          ).length;

          return `
          <div class="bg-cosmos-900/90 gold-border rounded-2xl p-5 sm:p-6 space-y-5">
            <!-- Cabeçalho da Semana -->
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-800">
              <div>
                <span class="text-xs font-bold uppercase tracking-wider text-amber-400">Cronograma Semanal</span>
                <h3 class="font-saint text-lg sm:text-xl font-bold text-white mt-0.5">${sem.titulo}</h3>
              </div>
              <span class="px-3 py-1 rounded-full text-xs font-bold bg-cosmos-950 border border-amber-500/30 text-amber-300 self-start md:self-center">
                ${semDone}/${sem.batalhas.length} batalhas concluídas
              </span>
            </div>

            <!-- Foco da Semana -->
            <div class="bg-cosmos-950/70 rounded-xl p-4 border border-slate-800 space-y-2 text-xs sm:text-sm">
              <p class="text-slate-200"><strong class="text-amber-300">Tópicos — essencial:</strong> ${sem.focoEssencial}</p>
              <p class="text-slate-300"><strong class="text-sky-300">Nota / Complementar:</strong> ${sem.focoComplementar}</p>
              <p class="text-slate-400 italic"><strong class="text-amber-400/90 not-italic">Como estudar:</strong> ${sem.orientacao}</p>
            </div>

            <!-- Companheiros de Batalha (Links exatos do Roadmap.md) -->
            <div>
              <h4 class="font-saint text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-300 flex items-center gap-2 mb-3">
                <i data-lucide="users" class="w-4 h-4 text-amber-400"></i>
                Companheiros de Batalha (Recursos Oficiais do Roadmap)
              </h4>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                ${sem.companheiros
                  .map(
                    (comp) => `
                  <a href="${comp.url}" target="_blank" rel="noopener noreferrer"
                     class="group bg-cosmos-950/90 hover:bg-cosmos-800 border border-amber-500/30 hover:border-amber-400 rounded-xl p-3.5 flex items-start justify-between gap-3 transition shadow-sm">
                    <div>
                      <span class="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 mb-1.5">
                        ${comp.tipo}
                      </span>
                      <p class="text-xs sm:text-sm font-semibold text-slate-100 group-hover:text-amber-200 transition leading-snug">
                        ${comp.titulo}
                      </p>
                    </div>
                    <div class="w-8 h-8 rounded-lg bg-amber-500/10 group-hover:bg-amber-500 group-hover:text-slate-950 text-amber-300 flex items-center justify-center shrink-0 transition">
                      <i data-lucide="external-link" class="w-4 h-4"></i>
                    </div>
                  </a>
                `,
                  )
                  .join("")}
              </div>
            </div>

            <!-- Lista de Batalhas Diárias (Segunda a Sexta) -->
            <div>
              <h4 class="font-saint text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-300 flex items-center gap-2 mb-3">
                <i data-lucide="swords" class="w-4 h-4 text-amber-400"></i>
                Batalhas da Semana (Marque ao concluir cada sessão de estudo)
              </h4>

              ${
                batalhasVisiveis.length === 0
                  ? `
                <div class="bg-emerald-950/30 border border-emerald-500/30 rounded-xl p-4 text-center text-xs text-emerald-300">
                  Nenhuma batalha pendente nesta semana! Todas foram concluídas.
                </div>
              `
                  : `
                <div class="space-y-2.5">
                  ${batalhasVisiveis
                    .map((bat) => {
                      const checked = !!appState.completedBattles[bat.id];
                      const isMarco = bat.id.includes("marco");
                      return `
                      <label onclick="toggleBattle('${bat.id}')"
                             class="cursor-pointer flex items-start gap-3.5 p-3.5 rounded-xl border transition select-none ${
                               checked
                                 ? "bg-emerald-950/30 border-emerald-500/40 text-slate-400"
                                 : isMarco
                                   ? "bg-amber-950/30 border-amber-400/60 hover:border-amber-300 text-amber-100"
                                   : "bg-cosmos-950/85 border-slate-800 hover:border-amber-400/50 text-slate-200"
                             }">
                        <div class="mt-0.5 w-5 h-5 rounded-md flex items-center justify-center border shrink-0 transition ${
                          checked
                            ? "bg-emerald-500 border-emerald-400 text-slate-950"
                            : "bg-slate-900 border-amber-400/60 text-transparent"
                        }">
                          <i data-lucide="check" class="w-3.5 h-3.5 stroke-[3]"></i>
                        </div>
                        <div class="flex-1">
                          <span class="text-xs font-bold uppercase tracking-wider ${checked ? "text-emerald-400" : "text-amber-300"}">
                            ${bat.dia}
                          </span>
                          <p class="text-xs sm:text-sm mt-0.5 leading-relaxed ${checked ? "line-through opacity-75" : ""}">
                            ${bat.texto}
                          </p>
                        </div>
                      </label>
                    `;
                    })
                    .join("")}
                </div>
              `
              }
            </div>
          </div>
        `;
        })
        .join("")}
    </div>

    <!-- Diário de Bordo / Caderno Rápido da Casa -->
    <div class="bg-cosmos-900/90 gold-border rounded-2xl p-5 sm:p-6">
      <div class="flex items-center justify-between mb-2">
        <h3 class="font-saint text-sm sm:text-base font-bold text-amber-300 flex items-center gap-2">
          <i data-lucide="book-open" class="w-4 h-4 text-amber-400"></i>
          Diário de Treinamento — ${casa.ordem}
        </h3>
        <span class="text-[11px] text-slate-400">Salvo automaticamente</span>
      </div>
      <p class="text-xs text-slate-400 mb-3">
        Registre aqui suas dúvidas de sexta-feira, fórmulas importantes, links de notebooks no GitHub ou insights da semana.
      </p>
      <textarea
        oninput="saveHouseNote('${casa.id}', this.value)"
        rows="4"
        placeholder="Ex.: Dúvida na regra da cadeia multivariável; revisar notebook de gradiente no VS Code..."
        class="w-full bg-cosmos-950 border border-slate-700 focus:border-amber-400 rounded-xl p-3.5 text-xs sm:text-sm text-slate-200 placeholder-slate-600 focus:outline-none transition"
      >${savedNote}</textarea>
    </div>

    <!-- Navegação entre Casas (Anterior / Próxima) -->
    <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
      ${
        prevCasa
          ? `
        <button type="button" onclick="openCasa('${prevCasa.id}')" class="px-4 py-3 rounded-xl bg-cosmos-900 hover:bg-cosmos-800 gold-border text-xs sm:text-sm font-semibold text-slate-200 flex items-center justify-center sm:justify-start gap-2 transition">
          <i data-lucide="chevron-left" class="w-4 h-4 text-amber-400"></i>
          Casa Anterior: ${prevCasa.ordem} (${prevCasa.titulo})
        </button>
      `
          : "<div></div>"
      }

      ${
        nextCasa
          ? `
        <button type="button" onclick="openCasa('${nextCasa.id}')" class="px-4 py-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 text-xs sm:text-sm font-bold flex items-center justify-center sm:justify-end gap-2 transition shadow-lg shadow-amber-500/20">
          Próxima Casa: ${nextCasa.ordem} (${nextCasa.titulo})
          <i data-lucide="chevron-right" class="w-4 h-4"></i>
        </button>
      `
          : `
        <button type="button" onclick="showView('worlds')" class="px-4 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition">
          <i data-lucide="trophy" class="w-4 h-4"></i>
          Voltar ao Mapa dos Mundos
        </button>
      `
      }
    </div>
  </section>
`;
}

// =========================================================================
// INICIALIZAÇÃO
// =========================================================================
function initializeApp() {
  initStarfield();
  renderCurrentView();
}

if (document.readyState === "loading") {
  window.addEventListener("DOMContentLoaded", initializeApp, { once: true });
} else {
  initializeApp();
}

Object.assign(window, { closeModal, confirmResetProgress, openBackupModal, openCasa, openCustomizeCardModal, saveHouseNote, setFilterMode, showView, toggleBattle });
