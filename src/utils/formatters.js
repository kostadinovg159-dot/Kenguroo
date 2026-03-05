export function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export function formatDate(isoString) {
  return new Date(isoString).toLocaleDateString('bg-BG', {
    day: 'numeric', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

export function formatScore(score, maxScore) {
  const pct = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
  return `${score} / ${maxScore} (${pct}%)`;
}

export function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}
