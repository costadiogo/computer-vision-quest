export function setCurrentView(state, viewName) {
  state.currentView = viewName;
  if (viewName !== 'casa') state.selectedCasaId = null;
}
