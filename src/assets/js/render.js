export function renderMarkup(container, markup) {
  container.innerHTML = markup;
}

export function refreshIcons() {
  if (window.lucide) window.lucide.createIcons();
}
