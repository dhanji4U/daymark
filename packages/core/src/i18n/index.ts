import i18next from "i18next";
import { initReactI18next, useTranslation } from "react-i18next";

import en from "./locales/en.json";
import es from "./locales/es.json";

export const SUPPORTED_LANGUAGES = ["en", "es"] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

const DEFAULT_LANGUAGE: SupportedLanguage = "en";
const STORAGE_KEY = "daymark-language";

/**
 * Get the stored language preference securely.
 * Falls back to browser language or default if not found.
 */
function getInitialLanguage(): SupportedLanguage {
    if (typeof window === "undefined") return DEFAULT_LANGUAGE;

    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && SUPPORTED_LANGUAGES.includes(stored as SupportedLanguage)) {
        return stored as SupportedLanguage;
    }

    const browserLang = navigator.language.split("-")[0];
    if (
        browserLang &&
        SUPPORTED_LANGUAGES.includes(browserLang as SupportedLanguage)
    ) {
        return browserLang as SupportedLanguage;
    }

    return DEFAULT_LANGUAGE;
}

/**
 * Initialize i18next with React bindings.
 * This should be called once at app startup.
 */
export async function initI18n(): Promise<typeof i18next> {
    await i18next.use(initReactI18next).init({
        resources: {
            en: { translation: en },
            es: { translation: es },
        },
        lng: getInitialLanguage(),
        fallbackLng: DEFAULT_LANGUAGE,
        interpolation: {
            escapeValue: true, // Security: escape interpolated values
        },
        returnNull: false,
        returnEmptyString: false,
    });

    return i18next;
}

/**
 * Change the current language and persist preference.
 */
export function changeLanguage(lang: SupportedLanguage): void {
    if (!SUPPORTED_LANGUAGES.includes(lang)) {
        console.warn(`Unsupported language: ${lang}`);
        return;
    }
    localStorage.setItem(STORAGE_KEY, lang);
    i18next.changeLanguage(lang);
}

/**
 * Get the current language.
 */
export function getCurrentLanguage(): SupportedLanguage {
    return (i18next.language as SupportedLanguage) || DEFAULT_LANGUAGE;
}

export { useTranslation };
export { i18next };
