// UI language shared by the landing and the account page (English only).
export type Lang = 'en';

export function detectLang(): Lang {
  return 'en';
}

export function persistLang(lang: Lang) {
  void lang;
}

/** Keeps <html lang> in sync for screen readers. */
export function applyDocumentLang(lang: Lang) {
  document.documentElement.lang = lang;
}
