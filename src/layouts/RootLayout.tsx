import { useEffect } from "react"
import { Link, Outlet, useLocation } from "react-router"
import { useTranslation } from "react-i18next"
import LanguageSwitcher from "../components/LanguageSwitcher"
import Logo from "../components/Logo"
import WhatsAppFab from "../components/WhatsAppFab"

const navLinks = [
  { href: "/", labelKey: "nav.home" },
  { href: "/services", labelKey: "nav.services" },
  { href: "/gallery", labelKey: "nav.gallery" },
  { href: "/booking", labelKey: "nav.contact" },
]

export default function RootLayout() {
  const { t, i18n } = useTranslation()
  const location = useLocation()
  const isRtl = i18n.language === "ar"

  useEffect(() => {
    document.documentElement.dir = isRtl ? "rtl" : "ltr"
    document.documentElement.lang = i18n.language
  }, [i18n.language, isRtl])

  return (
    <div className="bg-background text-on-surface font-body-md">
      <header className="w-full top-0 sticky z-50 bg-background/95 backdrop-blur-sm border-b border-outline-variant">
        <nav className="max-w-container-max mx-auto px-margin-desktop flex justify-between items-center h-24">
          <Link to="/" className="inline-flex items-center gap-3">
            <Logo />
          </Link>
          <div className="hidden md:flex gap-6 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`font-label-md text-label-md transition-colors duration-300 ${
                  location.pathname === link.href
                    ? "text-primary border-b-2 border-primary pb-1"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {t(link.labelKey)}
              </Link>
            ))}
            <LanguageSwitcher />
            <Link
              to="/booking"
              className="bg-primary text-on-primary px-8 py-3 rounded-full font-label-md text-label-md hover:opacity-90 active:scale-95 transition-all duration-200"
            >
              {t("common.bookNow")}
            </Link>
          </div>
          <button className="md:hidden text-primary">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <WhatsAppFab />

      <footer className="w-full py-20 bg-surface-container-low">
        <div className="max-w-container-max mx-auto px-margin-desktop grid grid-cols-1 md:grid-cols-4 gap-gutter">
          <div className="space-y-6">
            <Logo />
            <p className="font-body-md text-body-md text-on-surface-variant">
              {t("footer.copyright")}
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-label-md text-label-md text-on-surface font-bold">{t("footer.explore")}</h4>
            <ul className="space-y-3">
              {[
                { label: t("nav.services"), to: "/services" },
                { label: t("nav.about"), to: "#" },
                { label: t("nav.portfolio"), to: "#" },
                { label: t("nav.contact"), to: "/booking" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="font-body-md text-body-md text-on-surface-variant hover:text-secondary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-label-md text-label-md text-on-surface font-bold">{t("footer.legal")}</h4>
            <ul className="space-y-3">
              {[t("footer.privacy"), t("footer.terms"), t("footer.pressKit"), t("footer.sustainability")].map((item) => (
                <li key={item}>
                  <a className="font-body-md text-body-md text-on-surface-variant hover:text-secondary transition-colors cursor-pointer">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-label-md text-label-md text-on-surface font-bold">{t("footer.connect")}</h4>
            <p className="font-body-md text-body-md text-on-surface-variant">{t("footer.location")}</p>
          </div>
        </div>
        <div className="max-w-container-max mx-auto px-margin-desktop mt-16 pt-8 border-t border-outline-variant">
          <p className="font-body-md text-body-md text-on-surface-variant text-center">
            {t("footer.copyrightAlt")}
          </p>
        </div>
      </footer>
    </div>
  )
}
