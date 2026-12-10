import React from 'react';
import { STUDIO_CONFIG } from '../../data/studioData';
import { Phone, MapPin, Camera, Video } from 'lucide-react';

export function Footer({ studioConfig = STUDIO_CONFIG }) {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-stone-800">
          
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <img
                src={studioConfig.logoUrl || '/images/qatalog/logo_qkp.jpg'}
                alt={`Logo ${studioConfig.name}`}
                className="w-14 h-14 object-contain rounded-xl bg-white p-1 ring-1 ring-white/25 flex-shrink-0"
              />
              <div className="min-w-0">
                <h3 className="font-serif text-2xl font-bold tracking-wider text-white leading-tight">
                  {studioConfig.name}
                </h3>
                <p className="text-[11px] text-rose-200/85 font-medium truncate">
                  {studioConfig.tagline}
                </p>
              </div>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed font-light">
              {studioConfig.heroDesc}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-stone-400">
              <a
                href={studioConfig.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-rose-300 transition-colors flex items-center gap-1.5 text-xs"
                title={`Instagram ${studioConfig.instagram}`}
              >
                <Camera className="w-4 h-4 text-rose-300" />
                <span>{studioConfig.instagram}</span>
              </a>
              {studioConfig.tiktok && (
                <a
                  href={studioConfig.tiktokUrl || `https://www.tiktok.com/${studioConfig.tiktok}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-rose-300 transition-colors flex items-center gap-1.5 text-xs"
                  title={`TikTok ${studioConfig.tiktok}`}
                >
                  <Video className="w-4 h-4 text-rose-300" />
                  <span>{studioConfig.tiktok}</span>
                </a>
              )}
              <a
                href={`https://api.whatsapp.com/send?phone=${studioConfig.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-emerald-400 transition-colors flex items-center gap-1 text-xs"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Studio Location */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-rose-200">
              Studio & Fitting
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                <span>{studioConfig.address}</span>
              </li>
              <li>{studioConfig.openingHours}</li>
              <li className="text-emerald-400 font-medium">Jahit Custom &amp; Terima Bersih</li>
              <li>Admin Fast 1: {studioConfig.whatsappDisplay}</li>
              {studioConfig.whatsappDisplay2 && (
                <li>Admin Fast 2: {studioConfig.whatsappDisplay2}</li>
              )}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-rose-200">
              Koleksi Unggulan
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>Baju Adat Minang &amp; Suntiang</li>
              <li>Kebaya Akad &amp; Couple Pengantin</li>
              <li>Prewedding Adat &amp; Gown Putih</li>
              <li>Jahit Baju Wisuda &amp; Bridesmaid</li>
            </ul>
          </div>

          {/* Layanan Unggulan */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-rose-200">
              Layanan Unggulan
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>Free Fitting 1-on-1 di Studio</li>
              <li>Free Penyesuaian Ukuran Badan (Resize)</li>
              <li>Free Laundry & Dry Clean Pasca Sewa</li>
              <li>Pengiriman Kilat Paxel & JNE YES</li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>&copy; 2026 {studioConfig.name}. Seluruh Hak Cipta Dilindungi.</p>
          <p className="text-stone-500">{studioConfig.city}</p>
        </div>
      </div>
    </footer>
  );
}
