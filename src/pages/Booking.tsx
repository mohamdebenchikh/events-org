import { useState } from "react"
import { useTranslation } from "react-i18next"

const MAP_EMBED = "https://www.openstreetmap.org/export/embed.html?bbox=-5.0143%2C34.0033%2C-4.9443%2C34.0733&layer=mapnik&marker=34.0383%2C-4.9793"

export default function Booking() {
  const { t } = useTranslation()
  const [phone, setPhone] = useState("")

  return (
    <div className="zellij-pattern">
      <section className="max-w-container-max mx-auto px-margin-desktop pt-20 pb-12 text-center">
        <h1 className="font-display-lg text-display-lg text-primary mb-6">{t("booking.title")}</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
          {t("booking.subtitle")}
        </p>
      </section>

      <section className="max-w-container-max mx-auto px-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-16 py-12">
        <div className="lg:col-span-7 bg-white p-12 shadow-sm border border-outline-variant/30">
          <form className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
              <div className="relative">
                <label className="block font-label-md text-label-md text-primary mb-2">{t("booking.eventType")}</label>
                <select className="w-full bg-transparent border-0 border-b border-outline py-3 px-0 focus:ring-0 form-input-focus text-on-surface">
                  <option>{t("booking.wedding")}</option>
                  <option>{t("booking.birthday")}</option>
                  <option>{t("booking.corporate")}</option>
                  <option>{t("booking.engagement")}</option>
                  <option>{t("booking.other")}</option>
                </select>
              </div>
              <div className="relative">
                <label className="block font-label-md text-label-md text-primary mb-2">{t("booking.guests")}</label>
                <input className="w-full bg-transparent border-0 border-b border-outline py-3 px-0 focus:ring-0 form-input-focus" placeholder={t("booking.guestsPlaceholder")} type="number" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
              <div className="relative">
                <label className="block font-label-md text-label-md text-primary mb-2">{t("booking.date")}</label>
                <input className="w-full bg-transparent border-0 border-b border-outline py-3 px-0 focus:ring-0 form-input-focus" type="date" />
              </div>
              <div className="relative">
                <label className="block font-label-md text-label-md text-primary mb-2">{t("booking.fullName")}</label>
                <input className="w-full bg-transparent border-0 border-b border-outline py-3 px-0 focus:ring-0 form-input-focus" placeholder={t("booking.namePlaceholder")} type="text" />
              </div>
            </div>
            <div className="relative">
              <label className="block font-label-md text-label-md text-primary mb-2">{t("booking.phone")}</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-transparent border-0 border-b border-outline py-3 px-0 focus:ring-0 form-input-focus"
                placeholder={t("booking.phonePlaceholder")}
                type="tel"
                dir="ltr"
              />
            </div>
            <div className="space-y-6">
              <label className="block font-label-md text-label-md text-primary">{t("booking.services")}</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {["hallDecoration", "catering", "photography", "music", "flowers", "tailoring"].map((key) => (
                  <label key={key} className="flex items-center gap-3 cursor-pointer group">
                    <input className="rounded-sm border-outline text-primary focus:ring-primary w-5 h-5" type="checkbox" />
                    <span className="font-body-md text-on-surface group-hover:text-primary transition-colors">{t(`booking.${key}`)}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="relative">
              <label className="block font-label-md text-label-md text-primary mb-2">{t("booking.message")}</label>
              <textarea className="w-full bg-transparent border-0 border-b border-outline py-3 px-0 focus:ring-0 form-input-focus resize-none" placeholder={t("booking.messagePlaceholder")} rows={4} />
            </div>
            <button className="w-full bg-secondary text-white py-5 rounded-full font-label-md text-label-md hover:bg-primary transition-colors duration-500 shadow-lg shadow-secondary/20" type="submit">
              {t("booking.submit")}
            </button>
          </form>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-12">
          <div className="space-y-8">
            <div className="flex items-start gap-6 group">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary-container/10 border border-primary/20 text-primary">
                <span className="material-symbols-outlined">location_on</span>
              </div>
              <div>
                <h3 className="font-headline-md text-headline-md mb-2">{t("booking.address")}</h3>
                <p className="font-body-md text-on-surface-variant leading-relaxed">
                  {t("booking.addressLine1")}<br />{t("booking.addressLine2")}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-6 group">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary-container/10 border border-primary/20 text-primary">
                <span className="material-symbols-outlined">call</span>
              </div>
              <div>
                <h3 className="font-headline-md text-headline-md mb-2">{t("booking.callUs")}</h3>
                <p className="font-body-md text-on-surface-variant">+212 535 000 000</p>
              </div>
            </div>
            <div className="flex items-start gap-6 group">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary-container/10 border border-primary/20 text-primary">
                <span className="material-symbols-outlined">mail</span>
              </div>
              <div>
                <h3 className="font-headline-md text-headline-md mb-2">{t("booking.email")}</h3>
                <p className="font-body-md text-on-surface-variant">contact@leclatdefes.com</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6 justify-center lg:justify-start">
            <a className="w-14 h-14 flex items-center justify-center rounded-full border border-outline-variant hover:border-primary hover:text-primary transition-all duration-300 cursor-pointer">
              <span className="material-symbols-outlined">share</span>
            </a>
            <a className="font-label-md text-label-md text-on-surface hover:text-primary transition-colors cursor-pointer">Instagram</a>
            <a className="font-label-md text-label-md text-on-surface hover:text-primary transition-colors cursor-pointer">Facebook</a>
            <a className="bg-primary-container text-on-primary-container px-6 py-3 rounded-full font-label-md text-label-md flex items-center gap-2 hover:opacity-90 transition-opacity cursor-pointer">
              <span className="material-symbols-outlined text-[18px]">chat</span>
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-container-max mx-auto px-margin-desktop py-12 flex items-center gap-4">
        <div className="flex-grow h-[1px] bg-outline-variant" />
        <span className="material-symbols-outlined text-primary">token</span>
        <div className="flex-grow h-[1px] bg-outline-variant" />
      </div>

      <section className="max-w-container-max mx-auto px-margin-desktop pb-24">
        <h2 className="font-headline-md text-headline-md text-center mb-16">{t("booking.findUs")}</h2>
        <div className="rounded-2xl overflow-hidden shadow-xl border border-outline-variant">
          <iframe
            src={MAP_EMBED}
            width="100%"
            height="450"
            className="w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={t("booking.findUs")}
          />
        </div>
      </section>
    </div>
  )
}
