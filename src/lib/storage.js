export function saveGeminiKey(key) {
  if (typeof window === 'undefined') return;
  if (!window.localStorage) return;
  window.localStorage.setItem('gemini_api_key', key);
}

export function getGeminiKey() {
  if (typeof window === 'undefined') return null;
  if (!window.localStorage) return null;
  return window.localStorage.getItem('gemini_api_key');
}
