'use client';

// Lets a visitor change their advertising-cookie choice: clears the stored
// choice and reloads, so the consent banner asks again (everything stays denied until they answer).
const KEY = 'ava_consent';

export function CookieSettingsButton() {
  function reset() {
    try { localStorage.removeItem(KEY); } catch { /* storage blocked: nothing saved to clear */ }
    window.location.reload();
  }
  return (
    <button type="button" onClick={reset} className="h-10 rounded-full border border-primary px-5 font-medium text-primary hover:bg-wash">
      Change my cookie choice
    </button>
  );
}
