export function showLoading(show: boolean) {
  document.getElementById('loading')?.classList.toggle('show', show);
}

export function showEmptyState(show: boolean) {
  document.getElementById('emptyState')?.classList.toggle('show', show);
}

export function showError(message: string) {
  const el = document.getElementById('errorMessage');
  if (!el) return;
  el.textContent = message;
  el.classList.add('show');
}

export function downloadPoster(canvas: HTMLCanvasElement, orientation: string) {
  const link = document.createElement('a');
  link.download = `claude-code-wrapped-${orientation}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
