import * as React from "react";
import { cn } from "../lib/utils";
import {
    SUPPORTED_LANGUAGES,
    changeLanguage,
    getCurrentLanguage,
    type SupportedLanguage,
} from "@repo/core/i18n";

const LANGUAGE_LABELS: Record<SupportedLanguage, string> = {
    en: "English",
    es: "Español",
};

interface LanguageSwitcherProps {
    className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
    className,
}) => {
    const [currentLang, setCurrentLang] = React.useState<SupportedLanguage>("en");

    React.useEffect(() => {
        setCurrentLang(getCurrentLanguage());
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const lang = e.target.value as SupportedLanguage;
        changeLanguage(lang);
        setCurrentLang(lang);
    };

    return (
        <select
            value={currentLang}
            onChange={handleChange}
            className={cn(
                "rounded-lg border bg-background px-3 py-2 text-sm font-medium transition-colors",
                "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                "hover:bg-accent",
                className
            )}
            aria-label="Select language"
        >
            {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                    {LANGUAGE_LABELS[lang]}
                </option>
            ))}
        </select>
    );
};
