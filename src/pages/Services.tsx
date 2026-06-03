import { useTranslation } from "react-i18next"

export default function Services() {
  const { t } = useTranslation()

  return (
    <>
      <header className="relative py-24 px-margin-desktop max-w-container-max mx-auto text-center">
        <div className="space-y-6 max-w-3xl mx-auto">
          <span className="text-primary font-label-md tracking-widest uppercase">{t("servicesPage.badge")}</span>
          <h2 className="font-display-lg text-display-lg leading-tight">{t("servicesPage.title")}</h2>
          <div className="w-24 h-px bg-primary mx-auto opacity-50" />
          <p className="font-body-lg text-body-lg text-on-surface-variant">{t("servicesPage.subtitle")}</p>
        </div>
      </header>

      <section className="max-w-container-max mx-auto px-margin-desktop space-y-32 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <div className="md:col-span-7 relative group overflow-hidden rounded-xl">
            <img className="w-full h-[600px] object-cover transition-transform duration-700 group-hover:scale-105" alt="" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCb1ogxWq5R2QaiBV8dthzJORbDlx-qLv_p4bLc6C60bRdwHKREgcAnem6-3IJvxtAl-mKdt-ej0Ckck2_DypGKnf2dP3v-QxnZdhgIB7oPTZcwfT8M7GWO8gjeLvGbo-f7t9eHIan38b92YOeSRj1cnUc-SZIaJqJjOyueVk21HK1JEyZeqQ-5zHqmQQN7wZNxVwvjOm7dQUDIGg8FjkE09ZmMTV0N5dY7lB2xIgkhyb_x4p52bFTEn7C-kCVbDPitTafUSARkdKra" />
          </div>
          <div className="md:col-span-5 md:pr-12 space-y-6">
            <span className="text-primary font-label-md tracking-widest">{t("servicesPage.venueBadge")}</span>
            <h3 className="font-headline-lg text-headline-lg">{t("servicesPage.venueTitle")}</h3>
            <p className="text-on-surface-variant leading-relaxed">{t("servicesPage.venueDesc")}</p>
            <ul className="space-y-4 pt-4">
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                <span>{t("servicesPage.venueFeature1")}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                <span>{t("servicesPage.venueFeature2")}</span>
              </li>
            </ul>
            <button className="border-b border-primary text-primary font-label-md pt-8 hover:opacity-70 transition-opacity">
              {t("servicesPage.venueCta")}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <div className="md:col-span-5 md:pl-12 order-2 md:order-1 space-y-6">
            <span className="text-primary font-label-md tracking-widest">{t("servicesPage.staffBadge")}</span>
            <h3 className="font-headline-lg text-headline-lg">{t("servicesPage.staffTitle")}</h3>
            <p className="text-on-surface-variant leading-relaxed">{t("servicesPage.staffDesc")}</p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-6 bg-surface-container-low rounded-lg">
                <h4 className="font-bold mb-2">{t("servicesPage.staffCard1Title")}</h4>
                <p className="text-sm opacity-70">{t("servicesPage.staffCard1Desc")}</p>
              </div>
              <div className="p-6 bg-surface-container-low rounded-lg">
                <h4 className="font-bold mb-2">{t("servicesPage.staffCard2Title")}</h4>
                <p className="text-sm opacity-70">{t("servicesPage.staffCard2Desc")}</p>
              </div>
            </div>
            <button className="bg-primary text-on-primary px-10 py-4 rounded-full font-label-md mt-6 hover:bg-primary-container transition-colors">
              {t("servicesPage.staffCta")}
            </button>
          </div>
          <div className="md:col-span-7 relative order-1 md:order-2">
            <img className="w-full h-[600px] object-cover rounded-xl shadow-2xl shadow-primary/5" alt="" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwnODFDn3jdGfGXwaOgibn3c7_xHuKiaRXuOy_Sgu_AmREKdhi-FmsY3FcQ9JVob5iWHCw8NkCK2i76LgQZYyeo8koWI__L2ryw73jeagsntfql2sAr7H0BfXSuFHQ1hMiADt7TaecLwHjrwa2QegbMZnUTxo2GqE3uG29mxJBfdu789PieEzt21Mvk9bNHAf4PPEM1S6tLExTwBLVaYmTdHyqhyrXySP7UI_sAPj-qvDfxRdS2Wd0kGYlANfCoKXAcw9f_BCjbCZ8" />
          </div>
        </div>

        <div className="bg-surface-container-low rounded-3xl p-12 overflow-hidden relative">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <span className="text-primary font-label-md tracking-widest">{t("servicesPage.cateringBadge")}</span>
              <h3 className="font-headline-lg text-headline-lg">{t("servicesPage.cateringTitle")}</h3>
              <p className="text-on-surface-variant text-lg">{t("servicesPage.cateringDesc")}</p>
              <div className="flex flex-wrap gap-4">
                {["cateringTag1", "cateringTag2", "cateringTag3", "cateringTag4"].map((key) => (
                  <span key={key} className="px-4 py-2 bg-white rounded-full border border-outline-variant text-sm">{t(`servicesPage.${key}`)}</span>
                ))}
              </div>
              <button className="bg-secondary text-on-secondary px-10 py-4 rounded-full font-label-md hover:opacity-90 transition-opacity">
                {t("servicesPage.cateringCta")}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img className="w-full h-64 object-cover rounded-2xl shadow-lg" alt="" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPScubPqhUQBuMghTjCJPZGR2d0uU4_s-fQ_6_b7gupKkpjJNrf6A_F8vl-LIs3kps4LfZbwOmfkO-jORoEx9Wm3i8RSmFOCakwbfkSN8uO--7Jy4n_838XuIz08_OWyQckEnfEiGc6OtDmijxy_9hbS6kgIPWjojk9-mc8hr2zlVaTjoXUkyvqw6QP7dAbtR_vUwYYFjUSgg1M3OVSVCJ4Q6gvB_y_meSinTcP7VuflBiZ0jKcYvSNrzqmvF9YZJcXd8y6XozccBj" />
              <img className="w-full h-80 object-cover rounded-2xl mt-8 shadow-lg" alt="" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAW9Utmp6Wyqgt8yoLXG6MK9fB1tHwW4s7JI4Bk7C4IHz9bE8yuPE5KszQ38WLqfyNhGP0AJBz-jHtjKH4CGa5BpVfptIxeyz4hl8GpsOY9KpSmXqpPHHhgYDVefXojKG7hjDQmuxk0G91TonxXGrLhNdFpCBr2BTSHL4CX4x8DKZCGkCDsds2bd0vKu7mt8VnzQAhSmq1BJXpuISHi4bnLQ3EtbyJ21AybCr9rFhtq9_NPdw14Ouqx0PsnO9-HbjrNvADKfCkJJZzZ" />
            </div>
          </div>
          <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-[300px] text-primary">restaurant_menu</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <div className="md:col-span-7 relative group">
            <div className="absolute -inset-4 border border-primary/20 rounded-2xl -z-10 transition-all group-hover:scale-105" />
            <img className="w-full h-[550px] object-cover rounded-xl" alt="" src="https://lh3.googleusercontent.com/aida-public/AB6AXuARRkamPV7LETX7sGkWL_lGJEm413TvAhVtGHPx1FJAd3Y5URpRK54_eG9Ta5SjtZOOcs9C3g7BfCtfsDrdikF695EjSkpfNfeXTkWEzquXvgdxwOuxl-rLqv7Aa10QgZ7YYfIBA6d3UtkRvfBXdAEEJnA6lktEglqrpp1ie-1qD7ZsDDIkNdAI3DeUBnjL1uQIfZd39MeBCI4C4rIM27X0asHNryalBlTZA1M_0UWpYoRa6CogkNkGZ2j9Z7OvOY9WApmu75Aib7cz" />
          </div>
          <div className="md:col-span-5 md:pr-12 space-y-6">
            <span className="text-primary font-label-md tracking-widest">{t("servicesPage.decorBadge")}</span>
            <h3 className="font-headline-lg text-headline-lg">{t("servicesPage.decorTitle")}</h3>
            <p className="text-on-surface-variant leading-relaxed">{t("servicesPage.decorDesc")}</p>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 border-l-4 border-primary bg-white shadow-sm">
                <span className="material-symbols-outlined text-primary">auto_awesome</span>
                <div>
                  <h5 className="font-bold">{t("servicesPage.decorFeature1Title")}</h5>
                  <p className="text-sm opacity-70">{t("servicesPage.decorFeature1Desc")}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 border-l-4 border-secondary bg-white shadow-sm">
                <span className="material-symbols-outlined text-secondary">light_mode</span>
                <div>
                  <h5 className="font-bold">{t("servicesPage.decorFeature2Title")}</h5>
                  <p className="text-sm opacity-70">{t("servicesPage.decorFeature2Desc")}</p>
                </div>
              </div>
            </div>
            <button className="bg-transparent border border-primary text-primary px-8 py-3 rounded-full font-label-md hover:bg-primary hover:text-on-primary transition-all mt-6">
              {t("servicesPage.decorCta")}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center pt-16">
          <div className="md:col-span-5 md:pl-12 order-2 md:order-1 space-y-6">
            <span className="text-primary font-label-md tracking-widest">{t("servicesPage.entertainmentBadge")}</span>
            <h3 className="font-headline-lg text-headline-lg">{t("servicesPage.entertainmentTitle")}</h3>
            <p className="text-on-surface-variant leading-relaxed">{t("servicesPage.entertainmentDesc")}</p>
            <ul className="grid grid-cols-1 gap-4">
              {["entertainmentItem1", "entertainmentItem2", "entertainmentItem3"].map((key, i) => (
                <li key={key} className="flex items-center gap-3 bg-surface-container rounded-lg p-4">
                  <span className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">{i + 1}</span>
                  <span>{t(`servicesPage.${key}`)}</span>
                </li>
              ))}
            </ul>
            <button className="bg-primary text-on-primary px-10 py-4 rounded-full font-label-md mt-6 hover:scale-105 transition-transform active:scale-95 shadow-xl shadow-primary/20">
              {t("servicesPage.entertainmentCta")}
            </button>
          </div>
          <div className="md:col-span-7 overflow-hidden rounded-3xl">
            <img className="w-full h-[600px] object-cover hover:scale-110 transition-transform duration-1000 cursor-pointer" alt="" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-bS5Ch6aXgYOPZj31EGXMh7MuHp_VbB2opas_DkOcsl1zv22C3YoPmDWUzXHbS3v4vz6H-w0taLdj9FHkFAVNbTxH1scyYPnMGAGmi00HWIor2PLtcSQwqHZwfD6B0vYc6g2dr9R9EU9b2RE_frDoxLaqp42zyqMVdVoEz3WX9v5LPXKh_ZyqnGq68eG_i_PeV1Ah6tHijEz4NG7KmaSGwhfWGCLo8czneQNpAe0fhshytalSJ3wFbVBTNkNMFofXKZYx65qQXq5T" />
          </div>
        </div>
      </section>

      <section className="bg-primary-container text-on-primary-container py-24 text-center">
        <div className="max-w-3xl mx-auto px-margin-mobile space-y-8">
          <h2 className="font-headline-lg text-headline-lg">{t("servicesPage.ctaTitle")}</h2>
          <p className="font-body-lg text-body-lg opacity-90">{t("servicesPage.ctaDesc")}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button className="bg-on-primary-container text-primary-container px-12 py-5 rounded-full font-bold text-lg hover:shadow-2xl transition-all">{t("servicesPage.ctaBtn")}</button>
            <button className="bg-transparent border-2 border-on-primary-container text-on-primary-container px-12 py-5 rounded-full font-bold text-lg hover:bg-on-primary-container/10 transition-all">{t("servicesPage.ctaBtn2")}</button>
          </div>
        </div>
      </section>
    </>
  )
}
