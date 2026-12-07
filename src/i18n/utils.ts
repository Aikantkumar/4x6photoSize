import { ui, defaultLang, showDefaultLang, localeList, type Lang } from './ui';

/**
 * Get the current language based on the URL pathname.
 */
export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang && lang in ui) return lang as Lang;
  return defaultLang;
}

/**
 * Provides a translation function `t(key)` for a given language.
 */
export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
    return ui[lang][key] || ui[defaultLang][key];
  };
}

/**
 * Handles localized paths depending on whether the default language prefix is shown.
 */
export function useTranslatedPath(lang: Lang) {
  return function translatePath(path: string, l: Lang = lang): string {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const hasNoPrefix = !showDefaultLang && l === defaultLang;
    if (hasNoPrefix) return cleanPath;
    if (cleanPath === '/') return `/${l}/`;
    return `/${l}${cleanPath}`;
  };
}

/**
 * Strip the locale prefix from a pathname to get the canonical unlocalized path.
 */
export function stripLangFromPath(pathname: string): string {
  const parts = pathname.split('/');
  const maybeLang = parts[1];
  if (maybeLang && maybeLang in ui && maybeLang !== defaultLang) {
    const rest = '/' + parts.slice(2).join('/');
    return rest === '/' ? '/' : rest;
  }
  return pathname || '/';
}

/**
 * Shared getStaticPaths for [...lang] routes.
 */
export function getLocaleStaticPaths() {
  return localeList.map((lang) => ({
    params: { lang: lang === defaultLang && !showDefaultLang ? undefined : lang },
  }));
}

/**
 * Helper to resolve a per-page localized dictionary with automatic key-level fallback to English.
 */
export function getDict<T extends Record<string, any>>(
  dict: Record<Lang, T> | (Partial<Record<Lang, Partial<T>>> & { en: T }),
  lang: Lang
): T {
  if (lang === defaultLang || !dict[lang]) return dict.en;
  const base = dict.en;
  const override = dict[lang] as Partial<T>;
  const merged = { ...base, ...override } as T;
  if (base.meta && override.meta) {
    (merged as any).meta = { ...base.meta, ...override.meta };
  }
  return merged;
}
