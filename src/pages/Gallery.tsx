import { useTranslation } from "react-i18next"

export default function Gallery() {
  const { t } = useTranslation()

  return (
    <>
      <div className="absolute inset-0 zellij-pattern pointer-events-none" />
      <section className="pt-20 pb-12 text-center px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-4">{t("gallery.title")}</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto italic">
          {t("gallery.subtitle")}
        </p>
        <div className="mt-12 flex flex-wrap justify-center gap-6">
          <button className="px-6 py-2 border-b-2 border-primary text-primary font-label-md uppercase tracking-wider">{t("gallery.all")}</button>
          <button className="px-6 py-2 text-on-surface-variant hover:text-primary transition-colors font-label-md uppercase tracking-wider">{t("gallery.weddings")}</button>
          <button className="px-6 py-2 text-on-surface-variant hover:text-primary transition-colors font-label-md uppercase tracking-wider">{t("gallery.decor")}</button>
          <button className="px-6 py-2 text-on-surface-variant hover:text-primary transition-colors font-label-md uppercase tracking-wider">{t("gallery.cuisine")}</button>
          <button className="px-6 py-2 text-on-surface-variant hover:text-primary transition-colors font-label-md uppercase tracking-wider">{t("gallery.venues")}</button>
        </div>
      </section>

      <section className="px-margin-mobile md:px-margin-desktop py-12 max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="md:col-span-8 group relative overflow-hidden bg-surface-container rounded-lg gallery-item">
            <img alt="" className="w-full h-[500px] object-cover transition-transform duration-700 ease-in-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTOuIOCZxOw3lGA5z-7Ip-lckse-SZFyGjWVnxqtGGlPzYhP9DEpo4_7KFGASlTVgkuwqWfpsJ2I7hPZJHc6TkzGAay-hvqad2U1apKx-3ugM72aMMVLtwM66AK4Ea-q5VAFR4hpttrouqKH59iUNqoI4ffe1GAHHIfhLy0AAgcL0iy2utmwFsozUcTp4oFSGxH9T0alViKc3hGDs2rMiiEgTve05xH3_Ts364U1S-3uVrwsf5lvgg05nVn5uab_czp_uFikXceobO" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 text-white">
              <span className="font-label-md uppercase tracking-widest mb-2 text-primary-fixed-dim">{t("gallery.venues")}</span>
              <h3 className="font-headline-md text-headline-md">{t("gallery.venueTitle")}</h3>
              <p className="font-body-md opacity-80 mt-2">{t("gallery.venueDesc")}</p>
            </div>
          </div>
          <div className="md:col-span-4 group relative overflow-hidden bg-surface-container rounded-lg gallery-item">
            <img alt="" className="w-full h-[500px] object-cover transition-transform duration-700 ease-in-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB29YgnZCZmQ3_-4k1Q0CKJBW6_wJ6sL6g_Mhpp2l4ZBvwgGVck8Cb-Kqk75ewKCEfR3gpyAqF9u72noeXZXLSA-7lTS7xzHDQZG1K4q_PVOhyje2xcxoelNgwTkjNckJh4MhH7wnx3rrTE4GDNM3q2Lo32B5sGuHlgTJshWNQuX5ZdVeJuEC74WfDFGGDoSbmNkKWshfgwcIKIVO-bklc3ESJUHqo55zyfEkRZZSR1d_1oGl8ef3b6FhAOyejiagmrN8WDGLIDFuKQ" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 text-white">
              <span className="font-label-md uppercase tracking-widest mb-2 text-primary-fixed-dim">{t("gallery.decor")}</span>
              <h3 className="font-headline-md text-headline-md">{t("gallery.decorTitle")}</h3>
              <p className="font-body-md opacity-80 mt-2">{t("gallery.decorDesc")}</p>
            </div>
          </div>
          <div className="md:col-span-4 group relative overflow-hidden bg-surface-container rounded-lg gallery-item">
            <img alt="" className="w-full h-[600px] object-cover transition-transform duration-700 ease-in-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAH8qC668uuwxOkhPxRTebf5UzJsO0xKOaeBTQsFjdg2S7FuGlhCNt7HeQRyAPHl0S1NOvd_LXlP_PRW7rUv0qohGTXWP9d58k5WoYMOg-yCF2_u8-5W-njwvpwLOmSFsGqGSwGo7hvcoEHFKgAq0wT-cVGvWoRihjgx5LJzd3HRzrlrsK7LOTHliMX7_RsZV5PIPu6F99jr2AzrqFEe3wsW1O8ykI0GavXk0OKWEaq8WHCNAcuoC1MNEFgcfKiIh5DNKTT6LeibUVS" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 text-white">
              <span className="font-label-md uppercase tracking-widest mb-2 text-primary-fixed-dim">{t("gallery.cuisine")}</span>
              <h3 className="font-headline-md text-headline-md">{t("gallery.cuisineTitle")}</h3>
              <p className="font-body-md opacity-80 mt-2">{t("gallery.cuisineDesc")}</p>
            </div>
          </div>
          <div className="md:col-span-8 group relative overflow-hidden bg-surface-container rounded-lg gallery-item">
            <img alt="" className="w-full h-[600px] object-cover transition-transform duration-700 ease-in-out" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQsRNZDYMj81FHfFDB41GvPUJKItiDz4mcMJBoGmub3f-CwY41RWFCKZscDcbFTXt25o4EEl9mIDyx-SwpnIeCjJxJSmfX35BuoTPOqX215DeY75nVXR3-VgmXhjOkvt1dqQWZWZwBPRcQTtInvvbElAlhj_hImnazWVjnIklcUYb-ZwE4L3TJUsA8kinXVkhtC5_H6qAPylOUq68SuTf_I2ah3t92dd1ApJujVxpi7IiyUbA4tIowmGFfZlQpRdVuChB0aX8YoxVb" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 text-white">
              <span className="font-label-md uppercase tracking-widest mb-2 text-primary-fixed-dim">{t("gallery.heritage")}</span>
              <h3 className="font-headline-md text-headline-md">{t("gallery.heritageTitle")}</h3>
              <p className="font-body-md opacity-80 mt-2">{t("gallery.heritageDesc")}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="flex items-center justify-center py-20 opacity-30">
        <div className="h-[1px] w-24 bg-outline" />
        <span className="material-symbols-outlined mx-4 text-primary">brightness_7</span>
        <div className="h-[1px] w-24 bg-outline" />
      </div>

      <section className="mb-32 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-center">
        <div className="bg-surface-container-low p-16 rounded-lg border border-outline-variant relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 zellij-pattern -translate-y-1/2 translate-x-1/2 rounded-full" />
          <h2 className="font-headline-lg text-headline-lg text-primary mb-6 relative z-10">{t("gallery.ctaTitle")}</h2>
          <p className="font-body-lg text-on-surface-variant max-w-xl mx-auto mb-10 relative z-10">
            {t("gallery.ctaDesc")}
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center relative z-10">
            <button className="bg-primary text-on-primary px-10 py-4 rounded-full font-label-md hover:shadow-lg hover:shadow-primary/20 transition-all uppercase tracking-widest">
              {t("common.bookYourDreamEvent")}
            </button>
            <button className="bg-transparent border border-primary text-primary px-10 py-4 rounded-full font-label-md hover:bg-primary/5 transition-all uppercase tracking-widest">
              {t("common.downloadBrochure")}
            </button>
          </div>
        </div>
      </section>
    </>
  )
}
