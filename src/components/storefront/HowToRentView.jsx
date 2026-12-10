import React from 'react';
import {
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  MapPin
} from 'lucide-react';
import { STUDIO_CONFIG } from '../../data/studioData';

export function HowToRentView({ studioConfig = STUDIO_CONFIG }) {
  const cfg = { ...STUDIO_CONFIG, ...studioConfig };
  const standardDays = Math.max(1, cfg.rentalDurationDays || 3);
  const extraDayRate = cfg.extraDayPrice || 50000;
  const lateFeeRate = cfg.lateFeePerDay || 50000;
  const isFixedDp = cfg.dpType === 'fixed';
  const dpDesc = isFixedDp
    ? `DP Keep Rp${(cfg.downPaymentDefault || 150000).toLocaleString('id-ID')}`
    : `DP ${cfg.dpPercent ?? 50}% dari harga sewa`;

  const activeFacilities = (
    Array.isArray(cfg.facilities) ? cfg.facilities : STUDIO_CONFIG.facilities
  ).filter((f) => f.enabled);

  const termsList =
    Array.isArray(cfg.terms) && cfg.terms.length > 0 ? cfg.terms : STUDIO_CONFIG.terms;

  const steps = [
    {
      num: '01',
      title: 'Pilih Kebaya & Cek Detail Ukuran',
      desc: 'Jelajahi katalog koleksi, lihat detail foto, deskripsi, panduan ukuran (LD), & paket termasuk. Anda juga bisa menyalin link produk untuk dibagikan.'
    },
    {
      num: '02',
      title: 'Hubungi Admin 1 / Admin 2 via WA',
      desc: 'Klik tombol WhatsApp Admin Fast 1 atau Admin Fast 2 pada produk pilihan Anda. Format pesan + link produk otomatis terisi untuk cek ketersediaan tanggal.'
    },
    {
      num: '03',
      title: 'Konfirmasi & Pembayaran DP via WA',
      desc: `Setelah admin memastikan ketersediaan jadwal, selesaikan konfirmasi ${dpDesc} sesuai arahan admin melalui WhatsApp untuk mengunci jadwal.`
    },
    {
      num: '04',
      title: 'Pengambilan, Acara & Terima Bersih',
      desc: `Ambil busana di ${cfg.name} (${cfg.city || 'Padang'}) pada H-1 acara. Kembalikan H+1 sebelum jam 17:00 WIB tanpa perlu dicuci sendiri.`
    }
  ];

  return (
    <section
      id="cara-sewa-section"
      className="scroll-mt-24 py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
        <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#7A1C30] bg-[#FAF0F3] border border-[#E5C3CE] px-3.5 py-1 rounded-full mb-3">
          Panduan Praktis
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
          CARA SEWA &amp; KETENTUAN STUDIO
        </h2>
        <p className="text-xs sm:text-sm text-stone-500 mt-2.5 leading-relaxed">
          Cek detail koleksi &amp; panduan ukuran di website, lalu selesaikan pemesanan dengan cepat dan personal bersama Admin Fast 1 atau Admin Fast 2 via WhatsApp.
        </p>
      </div>

      {/* 4 Steps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mb-10">
        {steps.map((st) => (
          <div
            key={st.num}
            className="bg-white rounded-3xl p-6 border border-[#ECD9DF] shadow-xs relative"
          >
            <span className="font-serif text-4xl font-bold text-[#E2BAC4] block mb-3">
              {st.num}
            </span>
            <h3 className="font-serif text-lg font-bold text-stone-900 mb-2">
              {st.title}
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              {st.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Clean 2-Column Info Grid: Ketentuan Durasi & Fasilitas + Syarat & Ketentuan (No Bank Account Info) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-6xl mx-auto">
        {/* Left: Durasi, Tarif & Fasilitas Aktif */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-[#ECD9DF] shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#7A1C30]" />
            <h3 className="font-serif text-xl font-bold text-stone-900">
              Ketentuan Durasi &amp; Fasilitas
            </h3>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-2.5 text-center">
            <div className="p-2.5 sm:p-3 rounded-2xl bg-stone-50 border border-stone-200/70">
              <span className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-stone-400 block">
                Paket Dasar
              </span>
              <strong className="font-sans text-sm sm:text-base font-bold text-stone-900 block mt-0.5 tabular-nums">
                {standardDays} Hari
              </strong>
            </div>
            <div className="p-2.5 sm:p-3 rounded-2xl bg-stone-50 border border-stone-200/70">
              <span className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-stone-400 block">
                Tambah Hari
              </span>
              <strong className="font-sans text-sm sm:text-base font-bold text-[#7A1C30] block mt-0.5 tabular-nums">
                Rp{extraDayRate.toLocaleString('id-ID')}
              </strong>
            </div>
            <div className="p-2.5 sm:p-3 rounded-2xl bg-stone-50 border border-stone-200/70">
              <span className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-stone-400 block">
                Denda Telat
              </span>
              <strong className="font-sans text-xs sm:text-base font-bold text-red-700 block mt-0.5 tabular-nums">
                Rp{lateFeeRate.toLocaleString('id-ID')}/hr
              </strong>
            </div>
          </div>

          {activeFacilities.length > 0 && (
            <div className="space-y-2 pt-1">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-stone-400 block">
                Fasilitas Layanan Aktif
              </span>
              <div className="space-y-2">
                {activeFacilities.map((fac) => (
                  <div
                    key={fac.id}
                    className="p-2.5 rounded-xl bg-emerald-50/60 border border-emerald-200/70 flex items-start gap-2 text-xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 flex-shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="font-bold text-stone-800 leading-tight">{fac.title}</p>
                      {fac.desc && (
                        <p className="text-[10.5px] text-stone-500 mt-0.5 leading-snug">{fac.desc}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {cfg.openingHours && (
            <div className="pt-2 border-t border-stone-100 flex items-start gap-2 text-[11px] text-stone-500">
              <MapPin className="w-3.5 h-3.5 text-[#7A1C30] flex-shrink-0 mt-0.5" />
              <span>
                <strong className="text-stone-700">{cfg.openingHours}</strong> &bull; {cfg.address}
              </span>
            </div>
          )}
        </div>

        {/* Right: Syarat & Ketentuan Umum Sewa */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 border border-[#ECD9DF] shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <h3 className="font-serif text-xl font-bold text-stone-900 mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#7A1C30]" />
              <span>Syarat &amp; Ketentuan Umum Sewa</span>
            </h3>
            <ul className="space-y-3 text-xs text-stone-600 leading-relaxed">
              {termsList.map((term, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#FAF0F3] text-[#7A1C30] border border-[#E5C3CE] text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{term}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#FAF6F7] border border-rose-100 text-[11px] text-stone-600 leading-relaxed">
            <strong className="text-[#7A1C30]">Info Pembayaran:</strong> Seluruh informasi transaksi &amp; pembayaran DP disampaikan secara resmi oleh Admin Fast 1 / Admin Fast 2 melalui WhatsApp setelah ketersediaan jadwal dikonfirmasi.
          </div>
        </div>
      </div>
    </section>
  );
}
