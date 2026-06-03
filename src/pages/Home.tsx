import { useTranslation } from "react-i18next"

export default function Home() {
  const { t } = useTranslation()

  return (
    <>
      <section className="relative h-[921px] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover"
            alt=""
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5tH9EDfFKbGMT2UsWnMGuPqN4REjFZVrSWkyXLHSxHIiJBjOaVF2ZqA4soMO0goHw2jHD6q7DPp8FMwMbK9rKQbKhoZvYLuHjN5dYzPAXNUCKvt0GLnT-NanNx0Qed3EhxnEGqyoQQUqaU-fkEE-Pspom4gHbMnZNp-nor3OwyWoA6zLtduSwRTXN-fev6s8aNTSPA5_BHDA8JOW7tzTZIgKW3pQQYDXXQ-4zDdrkLKipaJbbCQ11IAO9kcbItETcsOksGehJ9qM_"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="font-display-lg text-5xl md:text-7xl lg:text-8xl text-white font-bold leading-tight mb-8">
            {t("hero.title")}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto">
            {t("hero.subtitle")}
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <button className="bg-primary-container text-on-primary-container px-10 py-4 rounded-full font-label-md text-label-md hover:bg-primary transition-all duration-300">
              {t("common.bookYourDreamEvent")}
            </button>
            <button className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-full font-label-md text-label-md hover:bg-white/20 transition-all duration-300">
              {t("common.explorePortfolio")}
            </button>
          </div>
        </div>
      </section>

      <section className="py-32 bg-background relative overflow-hidden">
        <div className="absolute inset-0 zellij-pattern pointer-events-none" />
        <div className="max-w-container-max mx-auto px-margin-desktop grid md:grid-cols-2 gap-20 items-center relative z-10">
          <div className="order-2 md:order-1">
            <div className="inline-block px-4 py-1 border-l-4 border-primary mb-6">
              <span className="font-label-md text-label-md text-primary tracking-widest uppercase">{t("about.badge")}</span>
            </div>
            <h2 className="font-display-lg text-headline-lg text-on-surface mb-8">{t("about.title")}</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 leading-relaxed">
              {t("about.body")}
            </p>
            <div className="grid grid-cols-2 gap-8 border-t border-outline-variant pt-10">
              <div>
                <span className="block font-display-lg text-4xl text-primary mb-2">15+</span>
                <span className="font-label-md text-label-md text-on-surface-variant">{t("about.yearsLabel")}</span>
              </div>
              <div>
                <span className="block font-display-lg text-4xl text-primary mb-2">500+</span>
                <span className="font-label-md text-label-md text-on-surface-variant">{t("about.eventsLabel")}</span>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="relative">
              <div className="absolute -top-4 -right-4 w-full h-full border border-primary/30 rounded-xl" />
              <img
                className="rounded-xl shadow-2xl relative z-10 w-full aspect-[4/5] object-cover"
                alt=""
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbabN3BG93w6L303Ktjmo-f1fwnfO-imhX2-Yi-u0hSbPi_2wlhd0Q4yqgRM2G37u1XBFamgN4nKqPsfkSVHSGr3p5CR3A4ZURa7o3D4MDbuQC_o5k-LYWK1OZznoHuyUht12bJ1DkSwgO6X1M00j0tNn9Kz4sYe5il58A9Cpz_f1_U4NEUxuNZ04BC56plp7IBveAZGcVw7U2JQM7M95JysCdlsuS04TeWSlZOhKvgG5pD1CmFKo3NL8hAQRW4ACQWo32cGLIMrtm"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-surface-container-low">
        <div className="max-w-container-max mx-auto px-margin-desktop">
          <div className="text-center mb-24">
            <h2 className="font-display-lg text-headline-lg text-on-surface mb-6">{t("services.title")}</h2>
            <div className="w-24 h-1 bg-primary-container mx-auto" />
          </div>
          <div className="grid md:grid-cols-3 gap-gutter">
            <div className="group bg-background p-4 border border-outline-variant hover:border-primary transition-all duration-500">
              <div className="service-card-arch overflow-hidden mb-8">
                <img
                  className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-700"
                  alt=""
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQaBe5vI4ICFgq__zCysnwk7O18sWLkNeQlqzFOTO5K5kRfrFuT734zhwCcpucHfjy3_ZAcgCcmCgqpXZG7DG7ryjzYHC9iKYQCFmKiWA72d-vGHkFBqrqkMS0ZCdzJS2JZJ5Ly69N1-3yh9nZY_f_lSd5TsBOAbULZkSxVMEAu_cdks5xBKNfMnfA9uIciHycP2slqy_OFzT8LHDoIfsAxzkq30-Uey5b7T1yF-ydTl4M3ynmmEPCQ9VExwQ3EQ57fTsip3u2NbTa"
                />
              </div>
              <h3 className="font-display-lg text-headline-md text-center mb-4">{t("services.weddingTitle")}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant text-center mb-8">{t("services.weddingDesc")}</p>
              <div className="text-center">
                <a className="font-label-md text-label-md text-primary border-b border-primary-container pb-1 cursor-pointer">{t("common.discoverMore")}</a>
              </div>
            </div>
            <div className="group bg-background p-4 border border-outline-variant hover:border-primary transition-all duration-500">
              <div className="service-card-arch overflow-hidden mb-8">
                <img
                  className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-700"
                  alt=""
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_Wjf19Ck-K5wXtfPoUvDJIvCJmt5VCCUOt7rTsKYt67i6vJ1w1-LCUIgT1CBLHFeLZo9KmmoN8rGCydEQfIc9AWxx9FiCoD8PCE4f7P5TfBxEJnxmH9bs-nJSDse5LTEB7kCmpVkgUV-K17XGy9kE8axALpS9pfKkZhCGTLukMNU0MHi6GjaO4JWuqtaaR0lpPZ9-nAHDaO0_T_deExwGpw9bE5WZSElzCp0THQhLMb8ljbgk8_X8fVIg5LTeziwRZTjul5Bp-w0I"
                />
              </div>
              <h3 className="font-display-lg text-headline-md text-center mb-4">{t("services.personalTitle")}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant text-center mb-8">{t("services.personalDesc")}</p>
              <div className="text-center">
                <a className="font-label-md text-label-md text-primary border-b border-primary-container pb-1 cursor-pointer">{t("common.discoverMore")}</a>
              </div>
            </div>
            <div className="group bg-background p-4 border border-outline-variant hover:border-primary transition-all duration-500">
              <div className="service-card-arch overflow-hidden mb-8">
                <img
                  className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-700"
                  alt=""
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYdSzJpVS6JaNKa97gQPiNdAANDaViM6Zvkc-F5q5WLwfqlKBKbCojhLvV8oxiKiqW1G97vrmkzxuuE8qDEeqyktZIgQgzwY3_G2UNEzE16ybkzMoLjOGuURTMSRoHH-GMbd0fu8IvAr9DGy7RRJL4BJZYquD0hsR96NDm2CTVR3AZYKLQ__ATZvmJzI9P_gc0qoevf5lyAD-V2RLi74HTA7UpUN3NqkD206J7P1suIYSillKvpvoMqwFMKmx5iGAaD-kkZSgNjkAq"
                />
              </div>
              <h3 className="font-display-lg text-headline-md text-center mb-4">{t("services.corporateTitle")}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant text-center mb-8">{t("services.corporateDesc")}</p>
              <div className="text-center">
                <a className="font-label-md text-label-md text-primary border-b border-primary-container pb-1 cursor-pointer">{t("common.discoverMore")}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-background">
        <div className="max-w-container-max mx-auto px-margin-desktop">
          <div className="flex justify-between items-end mb-16">
            <div className="max-w-xl">
              <h2 className="font-display-lg text-headline-lg text-on-surface mb-4">{t("gallery.title")}</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">{t("gallery.subtitle")}</p>
            </div>
            <a className="hidden md:block font-label-md text-label-md text-primary border-b-2 border-primary-container pb-1 cursor-pointer">{t("common.viewFullGallery")}</a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="col-span-2 row-span-2 relative group overflow-hidden">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2JsWIO25KOL7X8V-_HF8d0MhY7pWs_P5jt97dMY4WchywurXc5PPxdPtPE4bGifNmOSIAd-yyAaZ2jFf6IoHALJDbichVRdrq8YOvxcKVYC2fwibuGEekoOtEFhJkEvTAJDSvgFaQAa1vh4PB8h67Y9V1MgkhaukS4R8NRqLWOfrWo7DPjv-d6zFdU_PgSOCQQWtgzLLB5_gt9qESF1jYVR6Fx6yjNTqAJR_D-wA8BWp69onxytoc4AUpxkKNONnkCUaTVQQaLXo_" />
            </div>
            <div className="relative group overflow-hidden aspect-square">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGIq8jRLFJ6wiMgdwdDrXUOCPtLLWctNNhfZLEhZ6Wk1KhnMezjmvc5-5BwtBKw0VxjLAS1Mk9EKVOtjWRmOrXexglzJm7Als0liewgkxIaenruqJS3vH_JQNLK78PerG-J883YICliEnDwn3TVuhYHve_Ls0Ku0ti2YodDRQjRq3pOB5wQZC3mAgvgcVJrD4u0EkKv1wI_5Nl1D8EAcrM5msftpq7yfnHZBFzHbX5vL1H_9oGVYohu0XamMsnEIDlmtXEPJxlOUdg" />
            </div>
            <div className="relative group overflow-hidden aspect-square">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGNfs1QVLsPwllrXrdRPRGjHqPXoOf5K2bKsg6J0ogw02FdBP__Y5baRlIG8wDXOuc8fuIyeb3leCvR029HUVv0BDAzaaCScTbkEBeX2yUE89w7iJM1pwQ5XfjTP5Tvr0lv4WtKvmzMWopIKS7D783sIfGMNbzcbklGLPK5KO6ba4fd0EX9DT0soDDW6NPuOrXTPuhJ39l0TYsVFOUXp-ZZznkTKAcLTVWiA4RcVc3QJoClOJPYMqNK5DN8tYLyxSVqAjbf4N3nmhE" />
            </div>
            <div className="col-span-2 relative group overflow-hidden aspect-[2/1]">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPzfBquckqcNhzrr7sk2npRVSj2bW13h8PO2fKplojDj62heS5X4s69zXOmZNHCe7moR2pClEiGdyrOFzw9BIt1ndAOqpZFKOqCco-fDOB6hAi6vdCneaabJTG3HaavaRbE5kknedASRe-hDrLuMbzJGz0BVTKvboOEtMybSF-PvZj0eiFW5e8oTSlN0UUOqhzKbaf6zFfNP7sKRMSYQMrYfchFjAWl8n6xX64CbyaUDmBA3f2CHoGcv9gPmydbbrEY-j0uenFyqc-" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-surface-container relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-margin-mobile text-center">
          <span className="material-symbols-outlined text-primary text-6xl mb-8 opacity-40">format_quote</span>
          <div>
            <p className="font-display-lg text-3xl md:text-4xl text-on-surface mb-10 leading-snug">
              {t("testimonials.text")}
            </p>
            <div className="flex flex-col items-center">
              <span className="font-label-md text-label-md text-primary font-bold">{t("testimonials.author")}</span>
              <span className="text-on-surface-variant text-sm mt-1">{t("testimonials.subtitle")}</span>
            </div>
          </div>
          <div className="flex justify-center gap-4 mt-12">
            <button className="w-3 h-3 rounded-full bg-primary" />
            <button className="w-3 h-3 rounded-full bg-outline-variant" />
            <button className="w-3 h-3 rounded-full bg-outline-variant" />
          </div>
        </div>
      </section>

      <section className="py-32 bg-background">
        <div className="max-w-container-max mx-auto px-margin-desktop">
          <div className="bg-primary-container/10 p-16 md:p-24 rounded-3xl border border-primary-container/20 flex flex-col items-center text-center">
            <h2 className="font-display-lg text-5xl md:text-6xl text-primary mb-8">{t("cta.title")}</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-12 max-w-2xl">
              {t("cta.desc")}
            </p>
            <form className="w-full max-w-lg space-y-8">
              <div className="relative">
                <input
                  className="w-full bg-transparent border-0 border-b border-outline text-on-surface py-4 px-0 focus:ring-0 focus:border-primary placeholder:text-on-surface-variant/50"
                  placeholder={t("cta.namePlaceholder")}
                  type="text"
                />
              </div>
              <div className="relative">
                <input
                  className="w-full bg-transparent border-0 border-b border-outline text-on-surface py-4 px-0 focus:ring-0 focus:border-primary placeholder:text-on-surface-variant/50"
                  placeholder={t("cta.emailPlaceholder")}
                  type="email"
                />
              </div>
              <button className="bg-primary text-on-primary w-full py-5 rounded-full font-label-md text-label-md hover:bg-primary/90 transition-all">
                {t("common.requestConsultation")}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
