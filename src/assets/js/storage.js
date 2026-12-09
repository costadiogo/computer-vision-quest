export const STORAGE_KEY = 'cv_quest_santuario_v1';

export function createInitialState() {
  return { completedBattles: {}, houseNotes: {}, customCardImages: {}, currentView: 'worlds', selectedCasaId: null, filterMode: 'all' };
}

export function loadState(state) {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return state;
    const parsed = JSON.parse(saved);
    state.completedBattles = parsed.completedBattles || {};
    state.houseNotes = parsed.houseNotes || {};
    state.customCardImages = parsed.customCardImages || {};
  } catch (error) { console.error('Erro ao ler progresso do localStorage:', error); }
  return state;
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ completedBattles: state.completedBattles, houseNotes: state.houseNotes, customCardImages: state.customCardImages }));
  } catch (error) { console.error('Erro ao salvar progresso no localStorage:', error); }
}
