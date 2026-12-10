import React, { useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Ruler,
  MessageCircle,
  Link2,
  Check
} from 'lucide-react';
import { STUDIO_CONFIG } from '../../data/studioData';

export function ProductDetailModal({
  kebaya,
  studioConfig = STUDIO_CONFIG,
  onClose
}) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  if (!kebaya) return null;

  const cfg = { ...STUDIO_CONFIG, ...studioConfig };
  const standardDays = Math.max(1, cfg.rentalDurationDays || 3);
  const extraDayRate = kebaya.additionalDayPrice || cfg.extraDayPrice || 50000;
  const isFixedDp = cfg.dpType === 'fixed';
  const dpPercent = cfg.dpPercent ?? 50;
  const dpAmount = isFixedDp
    ? Math.min(kebaya.rentalPrice || 0, cfg.downPaymentDefault ?? 150000)
    : Math.round((kebaya.rentalPrice || 0) * (dpPercent / 100));

  const getProductShareUrl = () => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('kebaya', kebaya.code || kebaya.id);
      return url.toString();
    } catch {
      return `?kebaya=${encodeURIComponent(kebaya.code || kebaya.id)}`;
    }
  };

  const handleCopyProductLink = () => {
    const shareUrl = getProductShareUrl();
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2200);
  };

  const buildAdminWaUrl = (adminPhone, adminLabel) => {
    const shareUrl = getProductShareUrl();
    const priceLine =
      kebaya.rentalPrice > 0
        ? `*Harga Sewa:* Rp${kebaya.rentalPrice.toLocaleString('id-ID')} / ${standardDays} hari`
        : `*Harga Sewa:* Mohon info harga paket (${standardDays} hari)`;
    const message =
      `Halo ${adminLabel} ${cfg.name},\n` +
      `Saya tertarik menyewa / tanya ketersediaan busana ini:\n\n` +
      `*Model:* ${kebaya.name}\n` +
      `*Kode:* ${kebaya.code} (${kebaya.color})\n` +
      `*LD:* ${kebaya.measurements?.bust || '-'} cm\n` +
      `${priceLine}\n` +
      `*Link Produk:* ${shareUrl}\n\n` +
      `Mohon info harga & ketersediaan untuk tanggal acara saya ya. Terima kasih!`;

    return `https://api.whatsapp.com/send?phone=${adminPhone}&text=${encodeURIComponent(message)}`;
  };

  const admin1Phone = cfg.whatsappNumber || STUDIO_CONFIG.whatsappNumber;
  const admin2Phone = cfg.whatsappNumber2 || STUDIO_CONFIG.whatsappNumber2 || admin1Phone;
  const admin1Name = cfg.admin1Name || 'Admin 1';
  const admin1Role = cfg.admin1Role || 'Pemesanan & Fitting';
  const admin2Name = cfg.admin2Name || 'Admin 2';
  const admin2Role = cfg.admin2Role || 'Luar Kota & Ekspedisi';

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-stone-900/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-6 animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onScroll={(e) => setIsScrolled(e.currentTarget.scrollTop > 8)}
        className="relative bg-white rounded-t-3xl sm:rounded-3xl max-w-4xl w-full max-h-[94vh] sm:max-h-[90vh] overflow-y-auto shadow-2xl border border-[#ECD9DF]"
      >
        {/* Minimalist Sticky Frosted-Blur Header */}
        <div
          className={`sticky top-0 z-20 flex items-center justify-between gap-2 px-4 sm:px-6 py-3 transition-all duration-300 ${
            isScrolled
              ? 'bg-white/65 backdrop-blur-xl border-b border-[#ECD9DF]/80 shadow-xs'
              : 'bg-white/95 border-b border-stone-100'
          }`}
        >
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 text-xs font-semibold text-stone-600 hover:text-[#7A1C30] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Kembali</span>
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleCopyProductLink}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-all cursor-pointer ${
                copiedLink
                  ? 'bg-emerald-50/90 text-emerald-800 border-emerald-200'
                  : 'bg-white/80 text-stone-700 border-stone-200 hover:border-[#7A1C30] hover:text-[#7A1C30]'
              }`}
              title="Salin link produk"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Tersalin' : 'Salin Link'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-stone-100/90 hover:bg-stone-200 flex items-center justify-center text-stone-500 hover:text-stone-900 transition-colors cursor-pointer"
              aria-label="Tutup"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Clean Minimalist Body */}
        <div className="p-4 sm:p-6 pb-7">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7">

            {/* Left: Photo & Compact Thumbnails */}
            <div className="md:col-span-5 space-y-3">
              <div className="relative aspect-4/5 sm:aspect-3/4 rounded-2xl overflow-hidden bg-stone-100">
                <img
                  src={kebaya.images?.[activeImageIdx] || kebaya.images?.[0] || kebaya.image}
                  alt={kebaya.name}
                  className="w-full h-full object-cover object-top"
                />

                <span
                  className={`absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-white/85 backdrop-blur-md ${
                    kebaya.status === 'Available' ? 'text-emerald-800' : 'text-amber-800'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      kebaya.status === 'Available' ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}
                  />
                  {kebaya.status === 'Available' ? 'Ready' : 'Maintenance'}
                </span>

                {kebaya.images?.length > 1 && (
                  <>
                    <span className="absolute top-3 right-3 bg-stone-900/65 text-white text-[10px] px-2 py-0.5 rounded-full font-medium">
                      {activeImageIdx + 1}/{kebaya.images.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIdx((prev) =>
                          prev === 0 ? kebaya.images.length - 1 : prev - 1
                        )
                      }
                      aria-label="Foto sebelumnya"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 hover:bg-white text-stone-700 hover:text-[#7A1C30] shadow-sm flex items-center justify-center transition-all cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIdx((prev) => (prev + 1) % kebaya.images.length)
                      }
                      aria-label="Foto berikutnya"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 hover:bg-white text-stone-700 hover:text-[#7A1C30] shadow-sm flex items-center justify-center transition-all cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>

              {kebaya.images?.length > 1 && (
                <div className="flex gap-2 overflow-x-auto no-scrollbar">
                  {kebaya.images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className={`w-14 h-16 sm:w-16 sm:h-20 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all cursor-pointer ${
                        activeImageIdx === idx
                          ? 'border-[#7A1C30]'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover object-top" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Essential Product Details + Direct 2-Admin WhatsApp */}
            <div className="md:col-span-7 flex flex-col justify-between gap-4">
              <div className="space-y-4">
                {/* Title & Price */}
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-stone-500 mb-1">
                    <span className="font-mono font-bold text-[#7A1C30] bg-[#FAF0F3] px-2 py-0.5 rounded-full">
                      {kebaya.code}
                    </span>
                    <span>{kebaya.category} &bull; {kebaya.color}</span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 leading-tight">
                    {kebaya.name}
                  </h2>

                  <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    {kebaya.rentalPrice > 0 ? (
                      <>
                        <span className="font-serif text-2xl font-bold text-[#7A1C30] tabular-nums">
                          Rp{kebaya.rentalPrice.toLocaleString('id-ID')}
                        </span>
                        <span className="text-[11px] text-stone-500 tabular-nums">
                          / {standardDays} hr &bull; DP Rp{dpAmount.toLocaleString('id-ID')} &bull; +Rp{extraDayRate.toLocaleString('id-ID')}/hr
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="font-serif text-xl sm:text-2xl font-bold text-[#7A1C30]">
                          Tanya Harga via WA Admin
                        </span>
                        <span className="text-[11px] text-stone-500">
                          Paket standar {standardDays} hari &bull; Bisa fitting di studio
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Short Description */}
                <p className="text-xs sm:text-[13px] text-stone-600 leading-relaxed">
                  {kebaya.description}
                </p>

                {kebaya.instagramUrl && (
                  <a
                    href={kebaya.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#7A1C30] hover:underline"
                  >
                    <span>Lihat video/postingan asli di Instagram {cfg.instagram} &rarr;</span>
                  </a>
                )}

                {/* Compact 2x2 Fitting Size Grid */}
                <div className="bg-[#FAF6F7] rounded-2xl p-3.5 border border-[#ECD9DF]/80 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold text-[#7A1C30] uppercase tracking-wider inline-flex items-center gap-1.5">
                      <Ruler className="w-3.5 h-3.5" />
                      <span>Ukuran Kebaya</span>
                    </span>
                    <span className="text-[10px] font-semibold text-emerald-700">
                      Free Resize
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    <div className="bg-white px-2.5 py-2 rounded-xl border border-stone-100">
                      <span className="text-[10px] text-stone-400 block">Lingkar Dada</span>
                      <strong className="text-stone-900">{kebaya.measurements?.bust || '-'} cm</strong>
                    </div>
                    <div className="bg-white px-2.5 py-2 rounded-xl border border-stone-100">
                      <span className="text-[10px] text-stone-400 block">Pinggang</span>
                      <strong className="text-stone-900">{kebaya.measurements?.waist || '-'} cm</strong>
                    </div>
                    <div className="bg-white px-2.5 py-2 rounded-xl border border-stone-100">
                      <span className="text-[10px] text-stone-400 block">Pinggul</span>
                      <strong className="text-stone-900">{kebaya.measurements?.hips || '-'} cm</strong>
                    </div>
                    <div className="bg-white px-2.5 py-2 rounded-xl border border-stone-100">
                      <span className="text-[10px] text-stone-400 block">Lengan</span>
                      <strong className="text-stone-900">{kebaya.measurements?.armLength || '-'} cm</strong>
                    </div>
                  </div>
                </div>

                {/* Compact Included Items */}
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-2">
                    Paket Termasuk
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-stone-600">
                    {(kebaya.includedItems || []).map((item, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Compact 2-Column WhatsApp Green Buttons (Side-by-side even on HP!) */}
              <div className="pt-3 border-t border-stone-100 space-y-2">
                <p className="text-[11px] text-stone-500">
                  Pilih admin untuk cek ketersediaan &amp; pesan via WhatsApp:
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={buildAdminWaUrl(admin1Phone, admin1Name)}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3 px-3 sm:px-4 rounded-2xl bg-emerald-50/90 hover:bg-emerald-100/90 text-emerald-900 border border-emerald-200/90 shadow-2xs hover:shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 text-[#1FA855] flex-shrink-0" />
                    <div className="text-left leading-tight min-w-0">
                      <span className="block font-bold text-xs truncate">{admin1Name}</span>
                      <span className="block text-[9.5px] text-emerald-700/85 truncate">{admin1Role}</span>
                    </div>
                  </a>

                  <a
                    href={buildAdminWaUrl(admin2Phone, admin2Name)}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3 px-3 sm:px-4 rounded-2xl bg-white hover:bg-emerald-50/80 text-emerald-900 border border-emerald-200/90 shadow-2xs hover:shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 text-[#1FA855] flex-shrink-0" />
                    <div className="text-left leading-tight min-w-0">
                      <span className="block font-bold text-xs truncate">{admin2Name}</span>
                      <span className="block text-[9.5px] text-emerald-700/85 truncate">{admin2Role}</span>
                    </div>
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
