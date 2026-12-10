import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  Sparkles,
  Scissors,
  ShieldCheck,
  Truck,
  CheckCircle2,
  ArrowRight,
  Eye,
  MapPin,
  Star,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  MessageCircle,
  ExternalLink
} from 'lucide-react';
import {
  INITIAL_FAQS,
  INITIAL_TESTIMONIALS,
  STUDIO_CONFIG
} from '../../data/studioData';

const FACILITY_ICONS = {
  freeResize: Scissors,
  freeLaundry: Sparkles,
  outOfTownShipping: Truck,
  requireKtp: ShieldCheck
};

export function AdvantagesSection({ studioConfig = STUDIO_CONFIG, onOpenAppointment }) {
  const cfg = { ...STUDIO_CONFIG, ...studioConfig };
  const activeFacilities = (
    Array.isArray(cfg.facilities) ? cfg.facilities : STUDIO_CONFIG.facilities
  ).filter((f) => f.enabled);

  return (
    <section
      id="keunggulan-section"
      className="scroll-mt-24 py-14 sm:py-20 bg-white border-b border-[#F0E2E5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#7A1C30] bg-[#FAF0F3] border border-[#E5C3CE] px-3.5 py-1 rounded-full mb-3">
            Kenapa {cfg.name}?
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
            KEUNGGULAN LAYANAN STUDIO
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 mt-2.5 leading-relaxed">
            Setiap kebaya dirawat dengan standar butik agar nyaman dikenakan, pas di badan, dan siap tampil elegan di momen spesial Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {activeFacilities.map((fac) => {
            const Icon = FACILITY_ICONS[fac.id] || CheckCircle2;
            return (
              <div
                key={fac.id}
                className="bg-[#FDFBFC] rounded-3xl p-6 border border-[#ECD9DF] hover:border-[#7A1C30]/40 hover:shadow-sm transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-[#FAF0F3] border border-[#E5C3CE] text-[#7A1C30] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-stone-900 mb-2">
                    {fac.title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {fac.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-[#FAF6F7] rounded-3xl p-5 sm:p-7 border border-[#ECD9DF] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#7A1C30] block">
              Private Fitting Studio 1-on-1
            </span>
            <h3 className="font-serif text-xl font-bold text-stone-900">
              Ingin Coba Kebaya Langsung Sebelum Sewa?
            </h3>
            <p className="text-xs text-stone-600 flex items-start gap-1.5 pt-0.5">
              <MapPin className="w-3.5 h-3.5 text-[#7A1C30] flex-shrink-0 mt-0.5" />
              <span>
                {cfg.address} &bull; {cfg.openingHours}
              </span>
            </p>
          </div>
          {onOpenAppointment && (
            <button
              type="button"
              onClick={onOpenAppointment}
              className="px-6 py-3 rounded-full bg-emerald-50/90 hover:bg-emerald-100/90 text-emerald-800 border border-emerald-200/90 font-semibold text-xs inline-flex items-center justify-center gap-2 transition-all cursor-pointer self-start md:self-center whitespace-nowrap shadow-xs"
            >
              <MessageCircle className="w-4 h-4 text-[#1FA855]" />
              <span>Jadwalkan Fitting via WhatsApp</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export function FeaturedCatalogSection({
  kebayas = [],
  onSelectKebaya,
  onOpenFullCatalog
}) {
  const [quickCat, setQuickCat] = useState('Semua');
  const [virtualIdx, setVirtualIdx] = useState(0);
  const [silentJump, setSilentJump] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const sliderRef = useRef(null);
  const cardRefs = useRef([]);
  const virtualIdxRef = useRef(0);
  const programmaticScrollUntilRef = useRef(0);
  const recenterTimerRef = useRef(null);
  const scrollIdleTimerRef = useRef(null);

  const categories = ['Semua', 'Adat Minang', 'Kebaya Akad', 'Prewedding', 'Couple Set'];

  const displayedKebayas = useMemo(() => {
    if (quickCat === 'Semua') return kebayas;
    const target = quickCat.toLowerCase();
    return kebayas.filter(
      (k) =>
        (k.category || '').toLowerCase() === target ||
        (k.subcategory || '').toLowerCase().includes(target)
    );
  }, [kebayas, quickCat]);

  const itemCount = displayedKebayas.length;
  const isLooping = itemCount > 1;
  // Use 5 copies for small filtered sets (2-3 items) and 3 copies for larger sets so edges are always filled
  const copyCount = !isLooping ? 1 : itemCount <= 3 ? 5 : 3;
  const middleCopy = Math.floor(copyCount / 2);
  const middleStart = middleCopy * itemCount;
  const middleEnd = middleStart + itemCount - 1;

  const loopedItems = useMemo(() => {
    if (itemCount === 0) return [];
    const list = [];
    for (let copy = 0; copy < copyCount; copy += 1) {
      for (let i = 0; i < itemCount; i += 1) {
        list.push({
          item: displayedKebayas[i],
          realIdx: i,
          vIdx: copy * itemCount + i,
          copy
        });
      }
    }
    return list;
  }, [displayedKebayas, itemCount, copyCount]);

  const totalVirtual = loopedItems.length;
  const safeVirtualIdx =
    totalVirtual > 0 ? Math.min(Math.max(0, virtualIdx), totalVirtual - 1) : 0;
  const realActiveIdx =
    itemCount > 0 ? ((safeVirtualIdx % itemCount) + itemCount) % itemCount : 0;

  const clearPendingTimers = () => {
    if (recenterTimerRef.current) {
      clearTimeout(recenterTimerRef.current);
      recenterTimerRef.current = null;
    }
    if (scrollIdleTimerRef.current) {
      clearTimeout(scrollIdleTimerRef.current);
      scrollIdleTimerRef.current = null;
    }
  };

  const getCenteredScrollLeft = (targetVIdx) => {
    const container = sliderRef.current;
    const card = cardRefs.current[targetVIdx];
    if (!container || !card) return null;
    return Math.max(0, card.offsetLeft - container.clientWidth / 2 + card.offsetWidth / 2);
  };

  const triggerSilentRecenter = (fromVIdx) => {
    if (!isLooping) return;
    if (fromVIdx >= middleStart && fromVIdx <= middleEnd) return;
    const normalizedReal = ((fromVIdx % itemCount) + itemCount) % itemCount;
    const targetMiddle = middleStart + normalizedReal;
    virtualIdxRef.current = targetMiddle;
    setSilentJump(true);
    setVirtualIdx(targetMiddle);
  };

  const animateToVirtualIdx = (targetVIdx) => {
    if (totalVirtual === 0) return;
    clearPendingTimers();

    let resolvedTarget = targetVIdx;
    // Guard against rapid clicks hitting the outer edges of the virtual track
    if (isLooping && (resolvedTarget < 1 || resolvedTarget > totalVirtual - 2)) {
      const container = sliderRef.current;
      const currentV = virtualIdxRef.current;
      const normalizedCurrent = middleStart + (((currentV % itemCount) + itemCount) % itemCount);
      const delta = targetVIdx - currentV;
      if (container && cardRefs.current[currentV] && cardRefs.current[normalizedCurrent]) {
        const shiftPx =
          cardRefs.current[normalizedCurrent].offsetLeft - cardRefs.current[currentV].offsetLeft;
        container.style.scrollSnapType = 'none';
        container.scrollLeft += shiftPx;
        container.style.scrollSnapType = '';
      }
      resolvedTarget = Math.min(Math.max(0, normalizedCurrent + delta), totalVirtual - 1);
    }

    const targetLeft = getCenteredScrollLeft(resolvedTarget);
    if (targetLeft === null) return;

    virtualIdxRef.current = resolvedTarget;
    setVirtualIdx(resolvedTarget);
    programmaticScrollUntilRef.current = Date.now() + 560;

    sliderRef.current?.scrollTo({
      left: targetLeft,
      behavior: 'smooth'
    });

    if (isLooping && (resolvedTarget < middleStart || resolvedTarget > middleEnd)) {
      recenterTimerRef.current = setTimeout(() => {
        triggerSilentRecenter(resolvedTarget);
      }, 540);
    }
  };

  const goByDelta = (delta) => {
    if (!isLooping) return;
    animateToVirtualIdx(virtualIdxRef.current + delta);
  };

  const goToRealIndex = (targetRealIdx) => {
    if (itemCount === 0) return;
    if (!isLooping) {
      animateToVirtualIdx(0);
      return;
    }
    // Choose the shortest visual glide path (can seamlessly wrap forward or backward)
    const currentV = virtualIdxRef.current;
    let bestVIdx = middleStart + targetRealIdx;
    let bestDist = Infinity;
    for (let c = 0; c < copyCount; c += 1) {
      const candidate = c * itemCount + targetRealIdx;
      const dist = Math.abs(candidate - currentV);
      if (dist < bestDist) {
        bestDist = dist;
        bestVIdx = candidate;
      }
    }
    animateToVirtualIdx(bestVIdx);
  };

  // Perform invisible teleport BEFORE browser paint so loop wrap has zero flicker
  useLayoutEffect(() => {
    if (!silentJump) return undefined;
    const container = sliderRef.current;
    const targetLeft = getCenteredScrollLeft(safeVirtualIdx);
    if (container && targetLeft !== null) {
      programmaticScrollUntilRef.current = Date.now() + 140;
      container.style.scrollSnapType = 'none';
      container.scrollLeft = targetLeft;
    }
    const raf = requestAnimationFrame(() => {
      if (sliderRef.current) {
        sliderRef.current.style.scrollSnapType = '';
      }
      setSilentJump(false);
    });
    return () => cancelAnimationFrame(raf);
  }, [silentJump, safeVirtualIdx]);

  // Sync active spotlight card when user manually drags/swipes the slider
  const handleSliderScroll = () => {
    if (Date.now() < programmaticScrollUntilRef.current) return;
    const container = sliderRef.current;
    if (!container || totalVirtual === 0) return;
    const centerX = container.scrollLeft + container.clientWidth / 2;

    let closestIdx = safeVirtualIdx;
    let closestDist = Infinity;
    for (let idx = 0; idx < totalVirtual; idx += 1) {
      const card = cardRefs.current[idx];
      if (!card) continue;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(cardCenter - centerX);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    }

    if (closestIdx !== virtualIdxRef.current) {
      virtualIdxRef.current = closestIdx;
      setVirtualIdx(closestIdx);
    }

    // Once manual swipe settles outside the middle copy, silently recenter so user can keep swiping forever
    if (isLooping) {
      if (scrollIdleTimerRef.current) clearTimeout(scrollIdleTimerRef.current);
      scrollIdleTimerRef.current = setTimeout(() => {
        if (Date.now() < programmaticScrollUntilRef.current) return;
        const settledV = virtualIdxRef.current;
        if (settledV < middleStart || settledV > middleEnd) {
          triggerSilentRecenter(settledV);
        }
      }, 180);
    }
  };

  // Center the initial spotlight card in the middle copy on mount or category change
  useEffect(() => {
    clearPendingTimers();
    cardRefs.current = [];
    if (itemCount === 0) return undefined;
    const initialVIdx = isLooping ? middleStart : 0;
    virtualIdxRef.current = initialVIdx;
    const raf = requestAnimationFrame(() => {
      setSilentJump(true);
      setVirtualIdx(initialVIdx);
    });
    return () => {
      cancelAnimationFrame(raf);
      clearPendingTimers();
    };
  }, [quickCat, itemCount, isLooping, middleStart]);

  // Gentle seamless auto-slide 1 card forward at a time (pauses on hover/touch)
  useEffect(() => {
    if (isPaused || !isLooping) return undefined;
    const timer = setInterval(() => {
      animateToVirtualIdx(virtualIdxRef.current + 1);
    }, 4500);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPaused, isLooping, quickCat, itemCount]);

  const handleSelectCat = (cat) => {
    setQuickCat(cat);
  };

  return (
    <section
      id="koleksi-preview-section"
      className="scroll-mt-24 py-14 sm:py-20 bg-white border-t border-b border-[#F0E2E5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#7A1C30] bg-[#FAF0F3] border border-[#E5C3CE] px-3.5 py-1 rounded-full mb-2.5">
              Katalog Studio
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
              KOLEKSI KEBAYA &amp; PENGANTIN
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 mt-1.5">
              Geser atau klik kartu samping untuk menyorot koleksi ({displayedKebayas.length} kebaya), lalu klik kartu utama untuk melihat detail ukuran &amp; chat WA.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => goByDelta(-1)}
              aria-label="Koleksi sebelumnya"
              className="w-9 h-9 rounded-full bg-white hover:bg-[#FAF0F3] text-stone-700 hover:text-[#7A1C30] border border-stone-200 hover:border-[#E5C3CE] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => goByDelta(1)}
              aria-label="Koleksi berikutnya"
              className="w-9 h-9 rounded-full bg-white hover:bg-[#FAF0F3] text-stone-700 hover:text-[#7A1C30] border border-stone-200 hover:border-[#E5C3CE] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenFullCatalog}
              className="px-4 py-2 rounded-full bg-[#FAF0F3] hover:bg-[#F3DCE3] text-[#7A1C30] border border-[#E5C3CE] font-semibold text-xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Lihat Semua ({kebayas.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Quick Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap mb-5 sm:mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleSelectCat(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border whitespace-nowrap flex-shrink-0 transition-colors cursor-pointer ${
                quickCat === cat
                  ? 'bg-[#FAF0F3] text-[#7A1C30] border-[#E5C3CE]'
                  : 'bg-white text-stone-600 border-stone-200 hover:border-[#7A1C30]/40 hover:text-[#7A1C30]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Smooth Center-Spotlight Carousel */}
        {displayedKebayas.length > 0 ? (
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
            className="relative"
          >
            <div
              ref={sliderRef}
              onScroll={handleSliderScroll}
              className="flex items-center gap-2.5 sm:gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar py-5 -mx-4 sm:-mx-6 lg:mx-0 px-[18vw] sm:px-[16vw] lg:px-[24%]"
            >
              {loopedItems.map(({ item: k, vIdx, copy }) => {
                const isReady = k.status === 'Available';
                const isSpotlight = vIdx === safeVirtualIdx;

                return (
                  <div
                    key={`${copy}-${k.id}`}
                    ref={(el) => {
                      cardRefs.current[vIdx] = el;
                    }}
                    onClick={() => {
                      if (isSpotlight) {
                        onSelectKebaya(k);
                      } else {
                        animateToVirtualIdx(vIdx);
                      }
                    }}
                    className={`snap-center flex-shrink-0 w-[64vw] max-w-[260px] sm:max-w-none sm:w-[285px] lg:w-[310px] group bg-white rounded-3xl overflow-hidden cursor-pointer flex flex-col ${
                      silentJump
                        ? 'transition-none'
                        : 'transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
                    } ${
                      isSpotlight
                        ? 'scale-100 opacity-100 border-2 border-[#7A1C30]/45 shadow-xl ring-4 ring-[#7A1C30]/8 z-10'
                        : 'scale-[0.88] opacity-65 hover:opacity-90 border border-[#ECD9DF] shadow-xs'
                    }`}
                  >
                    <div className="relative aspect-4/5 sm:aspect-3/4 overflow-hidden bg-[#F5F0EE]">
                      <img
                        src={k.images?.[0] || k.image}
                        alt={k.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-3 left-3 flex items-center gap-1.5">
                        <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[10px] font-bold text-[#7A1C30] border border-[#E5C3CE]">
                          {k.category}
                        </span>
                        {isSpotlight && (
                          <span className="px-2.5 py-1 rounded-full bg-[#7A1C30] text-white text-[9.5px] font-bold tracking-wider uppercase shadow-xs">
                            Sorotan
                          </span>
                        )}
                      </div>
                      <div className="absolute top-3 right-3">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                            isReady
                              ? 'bg-emerald-50/95 text-emerald-800 border-emerald-200'
                              : 'bg-amber-50/95 text-amber-800 border-amber-200'
                          }`}
                        >
                          {isReady ? 'Ready' : k.status}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex items-center justify-between text-[10.5px] text-stone-400 font-semibold">
                          <span className="font-mono text-[#7A1C30]">{k.code}</span>
                          <span>LD {k.measurements?.bust || '-'} cm</span>
                        </div>
                        <h3 className="font-serif text-base sm:text-lg font-bold text-stone-900 mt-1 group-hover:text-[#7A1C30] transition-colors line-clamp-1">
                          {k.name}
                        </h3>
                        <p className="text-[11px] text-stone-500 line-clamp-1 mt-0.5">
                          {k.color}
                          {k.subcategory ? ` • ${k.subcategory}` : ''}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-stone-100 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-stone-400 block">Harga Sewa</span>
                          <strong className="font-serif text-base sm:text-lg font-bold text-[#7A1C30] tabular-nums">
                            {k.rentalPrice > 0 ? `Rp${k.rentalPrice.toLocaleString('id-ID')}` : 'Tanya Admin'}
                          </strong>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectKebaya(k);
                          }}
                          className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                            isSpotlight
                              ? 'bg-[#7A1C30] text-white hover:bg-[#611525] shadow-xs'
                              : 'bg-[#FAF0F3] text-[#7A1C30] border border-[#E5C3CE] hover:bg-[#7A1C30] hover:text-white'
                          }`}
                        >
                          <Eye className="w-3 h-3" />
                          <span>Detail</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Smooth Clickable Pagination Dots */}
            {displayedKebayas.length > 1 && (
              <div className="flex items-center justify-center gap-1.5 mt-2">
                {displayedKebayas.map((k, idx) => {
                  const isActive = idx === realActiveIdx;
                  return (
                    <button
                      key={k.id}
                      type="button"
                      onClick={() => goToRealIndex(idx)}
                      aria-label={`Sorot ${k.name}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'w-7 bg-[#7A1C30]'
                          : 'w-2 bg-stone-300 hover:bg-[#C05C71]'
                      }`}
                    />
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="py-10 text-center text-xs text-stone-400 bg-stone-50 rounded-2xl border border-stone-200">
            Belum ada kebaya pada kategori {quickCat}. Coba kategori lain atau buka Katalog Lengkap.
          </div>
        )}

        {/* Bottom CTA to Dedicated Full Catalog Page */}
        <div className="text-center mt-7 space-y-2">
          <button
            type="button"
            onClick={onOpenFullCatalog}
            className="px-6 py-3 rounded-full btn-glass-primary font-semibold text-xs sm:text-sm shadow-sm inline-flex items-center justify-center gap-2 group cursor-pointer whitespace-nowrap"
          >
            <span>Lihat Semua Katalog ({kebayas.length})</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <p className="text-[11px] text-stone-400">
            Filter kategori acara, ukuran LD, &amp; cari nama kebaya.
          </p>
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection({ studioConfig = STUDIO_CONFIG }) {
  return (
    <section className="py-14 sm:py-20 bg-[#FAF6F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#7A1C30] bg-white border border-[#E5C3CE] px-3.5 py-1 rounded-full mb-3">
            Testimoni Penyewa
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
            CERITA PELANGGAN {studioConfig.name.toUpperCase()}
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 mt-2">
            Dipercaya pengantin &amp; penyewa busana adat Minang, kebaya akad, hingga wisuda di Padang dan luar kota.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INITIAL_TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-3xl p-6 border border-[#ECD9DF] shadow-2xs flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-0.5 text-amber-500">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-stone-600 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="pt-3 border-t border-stone-100">
                <p className="font-serif text-base font-bold text-stone-900">{t.name}</p>
                <p className="text-[11px] text-stone-500">{t.event}</p>
                <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full bg-[#FAF0F3] text-[#7A1C30] text-[10px] font-semibold">
                  {t.kebaya}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqAndLocationSection({ studioConfig = STUDIO_CONFIG }) {
  const [openFaqId, setOpenFaqId] = useState(INITIAL_FAQS[0]?.id || null);
  const cfg = { ...STUDIO_CONFIG, ...studioConfig };
  const admin1Phone = cfg.whatsappNumber || STUDIO_CONFIG.whatsappNumber;
  const admin2Phone = cfg.whatsappNumber2 || STUDIO_CONFIG.whatsappNumber2 || admin1Phone;
  const admin1Name = cfg.admin1Name || 'Admin 1';
  const admin1Role = cfg.admin1Role || 'Pemesanan & Fitting Studio';
  const admin2Name = cfg.admin2Name || 'Admin 2';
  const admin2Role = cfg.admin2Role || 'Sewa Luar Kota & Ekspedisi';

  const makeConsultUrl = (phone, label) =>
    `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(
      `Halo ${label} ${cfg.name}, saya ingin konsultasi sewa kebaya / jadwal fitting studio. Mohon infonya ya!`
    )}`;

  const mapsQuery1 = encodeURIComponent(cfg.studio1 || cfg.address || cfg.city);
  const mapsQuery2 = cfg.studio2 ? encodeURIComponent(cfg.studio2) : null;

  return (
    <section
      id="faq-lokasi-section"
      className="scroll-mt-24 py-14 sm:py-20 bg-white border-t border-[#F0E2E5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#7A1C30] bg-[#FAF0F3] border border-[#E5C3CE] px-3.5 py-1 rounded-full mb-3">
            Bantuan &amp; Lokasi
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
            PERTANYAAN UMUM &amp; LOKASI STUDIO
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 mt-2">
            Temukan jawaban cepat seputar ukuran, pengiriman luar kota, dan alamat studio fitting kami.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive FAQ Accordion */}
          <div className="lg:col-span-7 space-y-3">
            {INITIAL_FAQS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-[#FDFBFC] rounded-2xl border border-[#ECD9DF] overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer"
                  >
                    <span className="font-semibold text-xs sm:text-sm text-stone-900">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#7A1C30] flex-shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs text-stone-600 leading-relaxed border-t border-rose-100/70 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Studio Location & Direct WA Consultation Card */}
          <div className="lg:col-span-5 bg-[#FAF6F7] rounded-3xl p-6 sm:p-7 border border-[#ECD9DF] space-y-5">
            <div>
              <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#7A1C30] block">
                Kunjungi Studio Kami
              </span>
              <h3 className="font-serif text-2xl font-bold text-stone-900 mt-1">
                Alamat &amp; Jam Fitting
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-white p-4 rounded-2xl border border-rose-100 space-y-1.5">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#7A1C30] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-stone-900">Studio Utama</p>
                    <p className="text-stone-600 leading-relaxed mt-0.5">
                      {cfg.studio1 || cfg.address}
                    </p>
                  </div>
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery1}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7A1C30] hover:underline pl-6"
                >
                  <span>Buka di Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {cfg.studio2 && (
                <div className="bg-white p-4 rounded-2xl border border-rose-100 space-y-1.5">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#7A1C30] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-stone-900">Studio Cabang</p>
                      <p className="text-stone-600 leading-relaxed mt-0.5">{cfg.studio2}</p>
                    </div>
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery2}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7A1C30] hover:underline pl-6"
                  >
                    <span>Buka di Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}

              <div className="bg-white p-4 rounded-2xl border border-rose-100 flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#7A1C30] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-stone-900">Jam Operasional</p>
                  <p className="text-stone-600 mt-0.5">{cfg.openingHours}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <a
                href={makeConsultUrl(admin1Phone, admin1Name)}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 px-5 rounded-2xl bg-emerald-50/90 hover:bg-emerald-100/90 text-emerald-900 border border-emerald-200 font-semibold text-xs shadow-2xs flex items-center justify-center gap-2 transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#1FA855]" />
                <span>Chat {admin1Name} ({admin1Role})</span>
              </a>
              <a
                href={makeConsultUrl(admin2Phone, admin2Name)}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 px-5 rounded-2xl bg-white hover:bg-emerald-50/80 text-emerald-900 border border-emerald-200/90 font-semibold text-xs shadow-2xs flex items-center justify-center gap-2 transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#1FA855]" />
                <span>Chat {admin2Name} ({admin2Role})</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
