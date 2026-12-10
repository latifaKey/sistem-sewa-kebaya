import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ShieldCheck, Menu, X } from 'lucide-react';
import { STUDIO_CONFIG } from '../../data/studioData';

const NAV_ITEMS = [
  { id: 'hero', label: 'Beranda', sectionId: null },
  { id: 'keunggulan', label: 'Keunggulan', sectionId: 'keunggulan-section' },
  { id: 'cara-sewa', label: 'Cara Sewa', sectionId: 'cara-sewa-section' },
  { id: 'koleksi', label: 'Koleksi', sectionId: 'koleksi-preview-section' },
  { id: 'faq-lokasi', label: 'FAQ & Lokasi', sectionId: 'faq-lokasi-section' }
];

export function Navbar({
  activeTab,
  activeSection,
  onNavigateHomeSection,
  currentMode,
  setCurrentMode,
  studioConfig = STUDIO_CONFIG
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef(null);
  const itemRefs = useRef({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  const resolvedActiveId =
    activeTab === 'catalog' ? 'koleksi' : activeSection || 'hero';

  const updateIndicator = () => {
    const navEl = navRef.current;
    const btnEl = itemRefs.current[resolvedActiveId];
    if (!navEl || !btnEl) return;
    setIndicator({
      left: btnEl.offsetLeft,
      width: btnEl.offsetWidth,
      ready: true
    });
  };

  useLayoutEffect(() => {
    if (currentMode !== 'client') return;
    updateIndicator();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resolvedActiveId, currentMode]);

  useEffect(() => {
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resolvedActiveId]);

  const handleNavClick = (item) => {
    onNavigateHomeSection(item.sectionId, item.id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/75 backdrop-blur-xl border-b border-stone-200/70 shadow-2xs transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2">

          {/* Brand Logo & Name (Left) */}
          <div
            onClick={() => {
              if (currentMode !== 'client') setCurrentMode('client');
              onNavigateHomeSection(null, 'hero');
            }}
            className="cursor-pointer group flex items-center gap-2.5 sm:gap-3.5 select-none min-w-0"
          >
            <div className="relative flex-shrink-0 w-11 h-11 sm:w-14 sm:h-14 rounded-xl overflow-hidden ring-1 ring-[#E5C3CE]/80 shadow-xs bg-white p-0.5">
              <img
                src={studioConfig.logoUrl || '/images/qatalog/logo_qkp.jpg'}
                alt={studioConfig.name}
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-serif text-[15px] sm:text-xl lg:text-[24px] font-semibold tracking-normal sm:tracking-wider text-stone-900 group-hover:text-[#7A1C30] transition-colors leading-tight truncate">
                {studioConfig.name}
              </span>
              <span className="text-[8.5px] sm:text-[10px] tracking-normal sm:tracking-[0.12em] text-[#7A1C30]/80 sm:text-stone-400 font-sans font-medium mt-0.5 truncate">
                {studioConfig.tagline}
              </span>
            </div>
          </div>

          {/* Center Navigation - Clean 5-Link Bar with Smooth Sliding Underline */}
          {currentMode === 'client' && (
            <nav ref={navRef} className="hidden lg:flex items-center gap-7 relative">
              {NAV_ITEMS.map((item) => {
                const isActive = resolvedActiveId === item.id;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      if (el) itemRefs.current[item.id] = el;
                    }}
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className={`py-2 text-[13.5px] tracking-wide transition-colors duration-300 cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'text-[#7A1C30] font-semibold'
                        : 'text-stone-700 hover:text-[#7A1C30] font-medium'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              {/* Single Sliding Active Indicator */}
              <span
                aria-hidden="true"
                style={{
                  transform: `translateX(${indicator.left}px)`,
                  width: `${indicator.width}px`
                }}
                className={`pointer-events-none absolute left-0 -bottom-0.5 h-[2px] rounded-full bg-[#7A1C30] transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  indicator.ready ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </nav>
          )}

          {/* Right Area - Studio Admin Switch */}
          <div className="flex items-center gap-1 sm:gap-3 flex-shrink-0">
            <button
              type="button"
              onClick={() => setCurrentMode('admin')}
              className="btn-glass px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-semibold text-stone-700 hover:text-[#7A1C30] flex items-center gap-1.5 border border-stone-200/90 shadow-2xs hover:shadow-xs transition-all cursor-pointer group whitespace-nowrap"
              title="Beralih ke Dashboard Web Admin Studio"
            >
              <ShieldCheck className="w-4 h-4 text-[#7A1C30] group-hover:scale-110 transition-transform flex-shrink-0" />
              <span><span className="hidden sm:inline">Studio </span>Admin</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            {currentMode === 'client' && (
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-full text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors cursor-pointer"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            )}
          </div>

        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && currentMode === 'client' && (
        <div className="lg:hidden border-t border-stone-200 bg-white/95 backdrop-blur-xl px-4 py-3 space-y-1 animate-fadeIn">
          {NAV_ITEMS.map((item) => {
            const isActive = resolvedActiveId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-[#FAF0F3] text-[#7A1C30] font-semibold border border-[#E5C3CE]'
                    : 'text-stone-700 hover:bg-stone-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <div className="pt-2 border-t border-stone-100">
            <button
              type="button"
              onClick={() => {
                setCurrentMode('admin');
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 px-4 rounded-xl border border-[#7A1C30]/30 text-[#7A1C30] bg-rose-50/80 text-xs font-semibold flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-[#7A1C30]" />
              <span>Buka Dashboard Studio Admin</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
