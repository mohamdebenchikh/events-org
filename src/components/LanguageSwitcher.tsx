import { useTranslation } from "react-i18next"

export default function LanguageSwitcher() {
  const { i18n } = useTranslation()

  const toggleLanguage = () => {
    const next = i18n.language === "ar" ? "fr" : "ar"
    i18n.changeLanguage(next)
  }

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary transition-all font-label-md text-label-md"
    >
      <span className="material-symbols-outlined text-base">translate</span>
      {i18n.language === "ar" ? "FR" : "AR"}
    </button>
  )
}
