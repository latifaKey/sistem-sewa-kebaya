import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { STUDIO_CONFIG } from '../../data/studioData';

export function HeroBanner({
  onExploreCatalog,
  onOpenAppointment,
  kebayasCount = 11,
  startingPrice = 0,
  studioConfig = STUDIO_CONFIG
}) {
  const startLabel = startingPrice > 0 ? `Rp${Math.round(startingPrice / 1000)}rb` : '16.6K+';
  const startSubLabel =
    startingPrice > 0
      ? `Mulai / Paket ${studioConfig.rentalDurationDays || 3} Hari`
      : 'Pengikut @jahitbaju_qatalog';
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FDF9F8] via-[#FAF3F2] to-[#FAF7F5] pt-8 pb-14 sm:pt-12 sm:pb-20 border-b border-[#F0E2E5]">
      {/* Subtle Background Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-rose-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-amber-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full btn-glass text-[#7A1C30] text-[10px] sm:text-[11px] font-semibold tracking-normal sm:tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7A1C30] flex-shrink-0" />
              <span>@jahitbaju_qatalog &times; @sewa_kebayapadang &bull; Padang</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-stone-900 leading-[1.15]">
              {studioConfig.heroTitle} <br className="hidden sm:inline" />
              <span className="italic font-normal text-[#7A1C30]">{studioConfig.heroHighlight}</span> {studioConfig.heroTitleSuffix}
            </h1>

            <p className="text-base sm:text-lg text-stone-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
              {studioConfig.heroDesc}
            </p>

            {/* CTA Buttons with Glassmorphism */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <button
                onClick={onExploreCatalog}
                className="w-full sm:w-auto px-6 py-3 sm:px-7 sm:py-3.5 rounded-full btn-glass-primary font-semibold text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Jelajahi Katalog</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenAppointment}
                className="w-full sm:w-auto px-6 py-3 sm:px-7 sm:py-3.5 rounded-full bg-emerald-50/90 hover:bg-emerald-100/90 text-emerald-800 border border-emerald-200/90 font-semibold text-xs sm:text-sm shadow-xs hover:shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#1FA855]" />
                <span>Chat WhatsApp Admin</span>
              </button>
            </div>

            {/* Informative Trust Strip */}
            <div className="pt-5 sm:pt-6 grid grid-cols-3 gap-2 sm:gap-4 border-t border-rose-200/60 max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
              <div>
                <p className="font-sans text-lg sm:text-2xl font-bold text-[#7A1C30] tabular-nums">{kebayasCount}+</p>
                <p className="text-[10px] sm:text-xs text-stone-500 font-medium mt-0.5">Koleksi Katalog IG</p>
              </div>
              <div>
                <p className="font-sans text-lg sm:text-2xl font-bold text-[#7A1C30] tabular-nums">{startLabel}</p>
                <p className="text-[10px] sm:text-xs text-stone-500 font-medium mt-0.5">{startSubLabel}</p>
              </div>
              <div>
                <p className="font-sans text-lg sm:text-2xl font-bold text-[#7A1C30]">Custom</p>
                <p className="text-[10px] sm:text-xs text-stone-500 font-medium mt-0.5">Sewa &amp; Jahit Kebaya</p>
              </div>
            </div>

          </div>

          {/* Right Visual Column */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md">

              {/* Main Visual Image Card */}
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/80 bg-white group">
                <div className="relative aspect-4/5 overflow-hidden">
                  <img
                    src="/images/qatalog/jbq_02_minang_maroon_couple_studio.jpg"
                    alt="Koleksi Adat Minang Jahitbaju Qatalog × Sewa Kebaya Padang by @eragumala"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/65 via-transparent to-transparent" />

                  {/* Floating Tags - Glass style */}
                  <div className="absolute top-4 left-4 btn-glass px-3 py-1 rounded-full text-[10.5px] font-semibold text-[#7A1C30] tracking-wide">
                    @jahitbaju_qatalog &times; @sewa_kebayapadang
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-xs uppercase tracking-widest text-rose-200 font-medium">Koleksi Unggulan</p>
                    <h3 className="font-serif text-xl font-bold">Couple Adat Minang &bull; JBQ-02</h3>
                    <p className="text-xs text-stone-200 mt-1">Sewa Pengantin &bull; Adat Minang &bull; Jahit Wisuda</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
