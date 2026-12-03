const supportedLanguage = value => value === 'zh' || value === 'en';

function languageContext(environment) {
  try {
    const params = new URLSearchParams(environment.window?.location?.search || '');
    return { query: params.get('lang'), preview: params.get('studio_preview') === '1' };
  } catch { return { query: null, preview: false }; }
}

function storedLanguage(environment) {
  try {
    const value = (environment.localStorage || environment.window?.localStorage)?.getItem('lw-language');
    return supportedLanguage(value) ? value : null;
  } catch { return null; }
}

function storeLanguage(language, environment) {
  try { (environment.localStorage || environment.window?.localStorage)?.setItem('lw-language', language); }
  catch { /* A blocked preference store must not block reading or switching. */ }
}

function browserLanguage(environment) {
  try {
    const browser = environment.navigator || environment.window?.navigator;
    const languages = browser?.languages?.length ? browser.languages : [browser?.language];
    for (const locale of languages) {
      if (typeof locale !== 'string') continue;
      if (/^zh(?:-|$)/i.test(locale)) return 'zh';
      if (/^en(?:-|$)/i.test(locale)) return 'en';
    }
  } catch { /* Server rendering and restricted browsers can omit navigator. */ }
  return null;
}

export function initialLanguage(environment = globalThis) {
  const { query, preview } = languageContext(environment);
  if (supportedLanguage(query)) {
    if (!preview) storeLanguage(query, environment);
    return query;
  }
  return storedLanguage(environment) || browserLanguage(environment) || 'zh';
}

export function rememberLanguage(language, environment = globalThis) {
  if (!supportedLanguage(language)) return;
  if (!languageContext(environment).preview) storeLanguage(language, environment);
  try {
    const browserWindow = environment.window;
    if (!browserWindow?.location?.href) return;
    const url = new URL(browserWindow.location.href);
    url.searchParams.set('lang', language);
    browserWindow.history?.replaceState?.(browserWindow.history.state, '', url.pathname + url.search + url.hash);
  } catch { /* URL/history restrictions must not prevent the UI language change. */ }
}
