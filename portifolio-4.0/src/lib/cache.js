/**
 * Cache estático no localStorage para otimizar carregamento.
 * Salva dados (projetos, tecnologias, faq, etc.) e evita re-buscar
 * arquivos JSON em visitas subsequentes.
 */

const CACHE_VERSION = 'v1';

function getCacheKey(key) {
  return `ea_static_${CACHE_KEY_VERSION || CACHE_VERSION}_${key}`;
}

export function saveStaticData(key, data) {
  if (typeof window === 'undefined') return;
  try {
    const payload = { data, ts: Date.now() };
    window.localStorage.setItem(getCacheKey(key), JSON.stringify(payload));
  } catch (e) {
    // Ignora se localStorage estiver cheio ou desativado
    console.warn('localStorage cache write failed:', e);
  }
}

export function loadStaticData(key, maxAgeMs = 7 * 24 * 60 * 60 * 1000) {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(getCacheKey(key));
    if (!raw) return null;
    const { data, ts } = JSON.parse(raw);
    if (!data || !ts) return null;
    if (Date.now() - ts > maxAgeMs) return null;
    return data;
  } catch {
    return null;
  }
}

export function clearStaticData() {
  if (typeof window === 'undefined') return;
  try {
    const keys = Object.keys(window.localStorage).filter((k) =>
      k.startsWith(`ea_static_${CACHE_VERSION}_`)
    );
    keys.forEach((k) => window.localStorage.removeItem(k));
  } catch {
    // ignora
  }
}
