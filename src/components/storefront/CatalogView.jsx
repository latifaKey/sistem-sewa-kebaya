import React, { useState } from 'react';
import { Search, Eye, ArrowLeft } from 'lucide-react';
import { CATEGORIES, SIZES } from '../../data/kebayaData';

export function CatalogView({ kebayas, onSelectKebaya, onBackToHome }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua Koleksi');
  const [selectedSize, setSelectedSize] = useState('Semua Ukuran');
  const [sortBy, setSortBy] = useState('popular'); // popular, price-asc, price-desc

  // Filter kebayas
  const filteredKebayas = kebayas.filter((k) => {
    const matchSearch =
      k.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      k.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      k.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      k.color.toLowerCase().includes(searchQuery.toLowerCase());

    const matchCat =
      selectedCategory === 'Semua Koleksi' ||
      k.category.toLowerCase() === selectedCategory.toLowerCase() ||
      (k.subcategory && k.subcategory.toLowerCase().includes(selectedCategory.toLowerCase()));

    let matchSize = true;
    if (selectedSize.includes('S (')) matchSize = k.measurements.bust <= 92;
    else if (selectedSize.includes('M (')) matchSize = k.measurements.bust >= 94 && k.measurements.bust <= 98;
    else if (selectedSize.includes('L (')) matchSize = k.measurements.bust >= 100 && k.measurements.bust <= 104;
    else if (selectedSize.includes('XL/')) matchSize = k.measurements.bust >= 106;

    return matchSearch && matchCat && matchSize;
  });

  // Sort
  filteredKebayas.sort((a, b) => {
    if (sortBy === 'price-asc') return a.rentalPrice - b.rentalPrice;
    if (sortBy === 'price-desc') return b.rentalPrice - a.rentalPrice;
    return (b.timesRented || 0) - (a.timesRented || 0);
  });

  return (
    <section className="pt-8 sm:pt-12 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {onBackToHome && (
        <button
          type="button"
          onClick={onBackToHome}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-[#7A1C30] mb-5 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Beranda</span>
        </button>
      )}
      
      {/* Title & Stats */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-[#EBDCE0] gap-4">
        <div>
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#7A1C30]">
            Katalog Kebaya Pilihan
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-1">
            CATALOG KOLEKSI
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Menampilkan <strong>{filteredKebayas.length}</strong> dari {kebayas.length} koleksi kebaya &mdash; klik produk untuk lihat panduan ukuran, salin link, atau chat WhatsApp Admin.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar matching video */}
      <div className="space-y-4 mb-8">
        
        {/* Search & Sort Input */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-8 relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama baju, kode, warna (cth: JBQ-02, Maroon, Adat Minang)..."
              className="w-full pl-11 pr-4 py-3 bg-white rounded-2xl border border-[#E4D2D8] text-sm focus:outline-hidden focus:ring-1 focus:ring-[#7A1C30] focus:border-[#7A1C30] shadow-2xs"
            />
          </div>

          <div className="sm:col-span-4 flex gap-2">
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="w-1/2 px-3 py-3 bg-white rounded-2xl border border-[#E4D2D8] text-xs font-medium text-stone-700 outline-hidden"
            >
              {SIZES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-1/2 px-3 py-3 bg-white rounded-2xl border border-[#E4D2D8] text-xs font-medium text-stone-700 outline-hidden"
            >
              <option value="popular">Terpopuler</option>
              <option value="price-asc">Harga Terendah</option>
              <option value="price-desc">Harga Tertinggi</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'btn-glass-primary shadow-xs'
                  : 'btn-glass text-stone-700 hover:text-[#7A1C30]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* Kebaya Cards Grid (2-col Boutique Mobile, 4-col Desktop) */}
      {filteredKebayas.length > 0 ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {filteredKebayas.map((kebaya) => {
            const isMaintenance = kebaya.status === 'Maintenance';

            return (
              <div
                key={kebaya.id}
                onClick={() => onSelectKebaya(kebaya)}
                className="group bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-[#ECD9DF] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
              >
                {/* Image Container with Badges */}
                <div className="relative aspect-3/4 overflow-hidden bg-stone-100">
                  <img
                    src={kebaya.images[0]}
                    alt={kebaya.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Badges — Frosted Glass Boutique Style */}
                  <div className="absolute top-2 left-2 right-2 sm:top-3 sm:left-3 sm:right-3 flex flex-wrap items-center gap-1">
                    {isMaintenance && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] font-medium uppercase tracking-wider sm:tracking-widest bg-white/85 backdrop-blur-md text-amber-800 border border-white/60 shadow-2xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        Maintenance
                      </span>
                    )}

                    {!isMaintenance && kebaya.isNew && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] font-medium uppercase tracking-wider sm:tracking-widest bg-white/85 backdrop-blur-md text-stone-700 border border-white/60 shadow-2xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80" />
                        New In
                      </span>
                    )}

                    {kebaya.timesRented >= 30 && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] font-medium uppercase tracking-wider sm:tracking-widest bg-white/85 backdrop-blur-md text-[#7A1C30] border border-white/60 shadow-2xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#9E3B50]/80" />
                        Favorite
                      </span>
                    )}
                  </div>

                  {/* Size chip */}
                  <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 bg-stone-900/75 backdrop-blur-xs text-white text-[10px] sm:text-[11px] px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full font-medium">
                    LD {kebaya.measurements.bust} cm
                  </div>

                  {/* Hover Quick View Overlay (Desktop) */}
                  <div className="hidden sm:flex absolute inset-0 bg-[#7A1C30]/20 opacity-0 group-hover:opacity-100 transition-opacity items-center justify-center">
                    <span className="bg-white text-[#7A1C30] font-semibold text-xs px-4 py-2 rounded-full shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                      <Eye className="w-3.5 h-3.5" />
                      Lihat Detail Kebaya
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-1 text-[10px] sm:text-[11px] text-stone-500 mb-0.5 sm:mb-1">
                      <span className="font-mono text-[#7A1C30] font-semibold truncate">{kebaya.code}</span>
                      <span className="capitalize truncate text-stone-400">{kebaya.category}</span>
                    </div>

                    <h3 className="font-serif text-sm sm:text-lg font-bold text-stone-900 group-hover:text-[#7A1C30] transition-colors line-clamp-2 sm:line-clamp-1 leading-snug">
                      {kebaya.name}
                    </h3>

                    <p className="hidden sm:line-clamp-2 text-xs text-stone-500 mt-1">
                      {kebaya.description}
                    </p>
                  </div>

                  {/* Price & Action */}
                  <div className="mt-2.5 sm:mt-4 pt-2 sm:pt-3 border-t border-rose-100/60 flex items-center justify-between gap-1.5">
                    <div className="min-w-0">
                      <p className="font-serif text-sm sm:text-base font-bold text-[#7A1C30] truncate">
                        {kebaya.rentalPrice > 0
                          ? `Rp${kebaya.rentalPrice.toLocaleString('id-ID')}`
                          : 'Tanya Admin'}
                      </p>
                      <p className="text-[9.5px] sm:text-[10px] text-stone-400 truncate">
                        {kebaya.rentalPrice > 0 ? '/ 3 hari sewa' : 'Info via WA'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectKebaya(kebaya);
                      }}
                      className="px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-full btn-glass text-[#7A1C30] text-[10.5px] sm:text-xs font-semibold transition-all cursor-pointer whitespace-nowrap flex-shrink-0"
                    >
                      <span className="sm:hidden">Detail</span>
                      <span className="hidden sm:inline">Lihat Detail</span>
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-3xl border border-stone-200 p-8">
          <Search className="w-12 h-12 text-stone-300 mx-auto mb-3" />
          <h3 className="font-serif text-xl font-bold text-stone-800">
            Tidak Ada Kebaya yang Cocok
          </h3>
          <p className="text-xs text-stone-500 mt-1 max-w-sm mx-auto">
            Coba ubah kata kunci pencarian, kategori acara, atau ukuran LD untuk melihat koleksi lainnya.
          </p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedCategory('Semua Koleksi'); setSelectedSize('Semua Ukuran'); }}
            className="mt-4 px-5 py-2 rounded-full bg-[#7A1C30] text-white text-xs font-semibold cursor-pointer"
          >
            Reset Semua Filter
          </button>
        </div>
      )}

    </section>
  );
}
