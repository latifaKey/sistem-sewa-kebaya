import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ArrowUp, MessageCircle, Send, X } from 'lucide-react';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { FloatingWhatsapp } from './components/common/FloatingWhatsapp';
import { RevealOnScroll } from './components/common/RevealOnScroll';

// Public Storefront Components (WhatsApp-first, Showcase without calendar)
import { HeroBanner } from './components/storefront/HeroBanner';
import {
  AdvantagesSection,
  FeaturedCatalogSection,
  TestimonialsSection,
  FaqAndLocationSection
} from './components/storefront/HomeSections';
import { HowToRentView } from './components/storefront/HowToRentView';
import { CatalogView } from './components/storefront/CatalogView';
import { ProductDetailModal } from './components/storefront/ProductDetailModal';

// Streamlined 3-Menu Admin Backoffice Components
import { AdminLoginView } from './components/admin/AdminLoginView';
import { AdminLayout } from './components/admin/AdminLayout';
import { AdminDashboardView } from './components/admin/AdminDashboardView';
import { KebayaCatalogAdmin } from './components/admin/KebayaCatalogAdmin';
import { FinancialReportView } from './components/admin/FinancialReportView';
import { SettingsView } from './components/admin/SettingsView';

// Initial Data
import { INITIAL_KEBAYA_LIST } from './data/kebayaData';
import { INITIAL_FINANCE_ENTRIES, STUDIO_CONFIG } from './data/studioData';

const STORAGE_KEYS = {
  config: 'jahitbaju_qatalog_config_v9',
  kebayas: 'jahitbaju_qatalog_kebayas_v7',
  finance: 'jahitbaju_qatalog_finance_v2',
  auth: 'qatalog_kebaya_padang_admin_auth_v2'
};

function readJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJsonStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota / storage errors
  }
}

// Custom easeInOutCubic smooth scroll (no jitter, consistent speed across browsers)
function animateWindowScrollTo(targetY, duration = 680) {
  const startY = window.scrollY;
  const distance = Math.max(0, targetY) - startY;
  if (Math.abs(distance) < 4) return;

  const startTime = performance.now();
  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const nextY = startY + distance * easeInOutCubic(progress);
    window.scrollTo({ top: nextY, behavior: 'auto' });
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };
  requestAnimationFrame(step);
}

function findInitialSharedKebaya(kebayaList) {
  try {
    const params = new URLSearchParams(window.location.search);
    const codeParam = params.get('kebaya');
    if (!codeParam) return null;
    const normalized = codeParam.trim().toLowerCase();
    return (
      kebayaList.find(
        (k) =>
          (k.code || '').toLowerCase() === normalized ||
          (k.id || '').toLowerCase() === normalized
      ) || null
    );
  } catch {
    return null;
  }
}

function syncProductUrlParam(kebaya) {
  try {
    const url = new URL(window.location.href);
    if (kebaya) {
      url.searchParams.set('kebaya', kebaya.code || kebaya.id);
    } else {
      url.searchParams.delete('kebaya');
    }
    window.history.replaceState({}, '', url.toString());
  } catch {
    // ignore history errors
  }
}

export default function App() {
  // Mode: 'client' (Public Web) vs 'admin' (Streamlined Studio Admin)
  const [currentMode, setCurrentMode] = useState('client');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEYS.auth) === 'true';
    } catch {
      return false;
    }
  });

  // Client view: 'home' (1-page Beranda) vs 'catalog' (Dedicated Full Catalog page)
  const [activeClientTab, setActiveClientTab] = useState('home');
  const [activeHomeSection, setActiveHomeSection] = useState('hero');

  // Streamlined 3-Menu Admin page: 'dashboard', 'catalog-admin', 'settings'
  const [activeAdminPage, setActiveAdminPage] = useState('dashboard');

  // Persisted Core State
  const [studioConfig, setStudioConfig] = useState(() => ({
    ...STUDIO_CONFIG,
    ...readJsonStorage(STORAGE_KEYS.config, {})
  }));
  const [kebayas, setKebayas] = useState(() =>
    readJsonStorage(STORAGE_KEYS.kebayas, INITIAL_KEBAYA_LIST)
  );
  const [financeEntries, setFinanceEntries] = useState(() =>
    readJsonStorage(STORAGE_KEYS.finance, INITIAL_FINANCE_ENTRIES)
  );

  // Active Product Detail Modal (auto-opens if URL contains ?kebaya=FKB-xx)
  const [detailKebaya, setDetailKebaya] = useState(() =>
    findInitialSharedKebaya(readJsonStorage(STORAGE_KEYS.kebayas, INITIAL_KEBAYA_LIST))
  );

  // 2-Admin WhatsApp Chooser Modal (for Hero & Fitting Studio CTAs)
  const [waPickerContext, setWaPickerContext] = useState(null);

  const [showBackToTop, setShowBackToTop] = useState(false);
  const scrollSpyLockUntilRef = useRef(0);

  const handleSelectKebaya = (kebaya) => {
    setDetailKebaya(kebaya);
    syncProductUrlParam(kebaya);
  };

  const handleCloseKebayaDetail = () => {
    setDetailKebaya(null);
    syncProductUrlParam(null);
  };

  // Smooth scroll-spy for active Navbar indicator + Back-to-Top button
  useEffect(() => {
    if (currentMode !== 'client') return undefined;

    const handleScroll = () => {
      const y = window.scrollY;
      setShowBackToTop(y > 420);

      if (activeClientTab !== 'home') return;
      if (Date.now() < scrollSpyLockUntilRef.current) return;

      const sections = [
        { key: 'faq-lokasi', id: 'faq-lokasi-section' },
        { key: 'koleksi', id: 'koleksi-preview-section' },
        { key: 'cara-sewa', id: 'cara-sewa-section' },
        { key: 'keunggulan', id: 'keunggulan-section' }
      ];

      let matched = 'hero';
      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            matched = sec.key;
            break;
          }
        }
      }
      setActiveHomeSection((prev) => (prev === matched ? prev : matched));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentMode, activeClientTab]);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState(null);
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  // Storefront Navigation Helpers
  const handleNavigateHomeSection = (sectionId, navKey = 'hero') => {
    const switchingFromCatalog = activeClientTab !== 'home';
    setActiveClientTab('home');
    setActiveHomeSection(navKey);
    scrollSpyLockUntilRef.current = Date.now() + 900;

    const performScroll = () => {
      if (!sectionId) {
        animateWindowScrollTo(0, 650);
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        const headerOffset = 84;
        const targetY = el.getBoundingClientRect().top + window.scrollY - headerOffset;
        animateWindowScrollTo(targetY, 680);
      }
    };

    if (switchingFromCatalog) {
      requestAnimationFrame(() => requestAnimationFrame(performScroll));
    } else {
      performScroll();
    }
  };

  const handleOpenFullCatalog = () => {
    setActiveClientTab('catalog');
    setActiveHomeSection('koleksi');
    scrollSpyLockUntilRef.current = Date.now() + 700;
    animateWindowScrollTo(0, 500);
  };

  const buildPickerWaUrl = (phone, adminLabel, contextType) => {
    const text =
      contextType === 'fitting'
        ? `Halo ${adminLabel} ${studioConfig.name},\nSaya ingin menjadwalkan *Fitting Studio 1-on-1*.\nLokasi: ${studioConfig.studio1 || studioConfig.address}\n\nMohon info hari & jam kosong yang tersedia ya. Terima kasih!`
        : `Halo ${adminLabel} ${studioConfig.name},\nSaya ingin tanya seputar koleksi sewa kebaya & ketersediaan untuk acara saya. Mohon infonya ya. Terima kasih!`;
    return `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(text)}`;
  };

  // Admin Auth Handlers
  const handleAdminLoginSuccess = () => {
    setIsAdminAuthenticated(true);
    try {
      sessionStorage.setItem(STORAGE_KEYS.auth, 'true');
    } catch {
      // ignore storage errors
    }
    showToast(`Selamat datang di Admin ${studioConfig.name}!`);
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    setCurrentMode('client');
    try {
      sessionStorage.removeItem(STORAGE_KEYS.auth);
    } catch {
      // ignore storage errors
    }
    showToast('Anda telah keluar dari sesi Admin Studio.');
  };

  // Studio Settings Handlers
  const handleSaveStudioConfig = (nextConfig) => {
    setStudioConfig(nextConfig);
    writeJsonStorage(STORAGE_KEYS.config, nextConfig);
    showToast('Pengaturan website & kontak WA berhasil diperbarui!');
  };

  const handleResetStudioConfig = () => {
    setStudioConfig(STUDIO_CONFIG);
    try {
      localStorage.removeItem(STORAGE_KEYS.config);
    } catch {
      // ignore storage errors
    }
    showToast('Pengaturan dikembalikan ke konfigurasi awal.');
  };

  // Catalog CRUD Handlers
  const handleToggleKebayaStatus = (kebayaId) => {
    setKebayas((prev) => {
      const updated = prev.map((k) =>
        k.id === kebayaId
          ? { ...k, status: k.status === 'Available' ? 'Maintenance' : 'Available' }
          : k
      );
      writeJsonStorage(STORAGE_KEYS.kebayas, updated);
      return updated;
    });
    showToast('Status kebaya diperbarui.');
  };

  const handleAddKebaya = (newK) => {
    setKebayas((prev) => {
      const updated = [newK, ...prev];
      writeJsonStorage(STORAGE_KEYS.kebayas, updated);
      return updated;
    });
    showToast(`Koleksi ${newK.code} berhasil ditambahkan ke katalog publik!`);
  };

  const handleUpdateKebaya = (updatedK) => {
    setKebayas((prev) => {
      const updated = prev.map((k) => (k.id === updatedK.id ? updatedK : k));
      writeJsonStorage(STORAGE_KEYS.kebayas, updated);
      return updated;
    });
    showToast(`Koleksi ${updatedK.code} berhasil diperbarui!`);
  };

  const handleDeleteKebaya = (kebayaId) => {
    setKebayas((prev) => {
      const updated = prev.filter((k) => k.id !== kebayaId);
      writeJsonStorage(STORAGE_KEYS.kebayas, updated);
      return updated;
    });
    showToast('Koleksi kebaya dihapus dari katalog.');
  };

  // Pure Catalog-Driven Financial Report Handlers
  const [quickRecordKebayaId, setQuickRecordKebayaId] = useState(null);

  const handleQuickRecordRental = (kebaya) => {
    setQuickRecordKebayaId(kebaya.id);
    setActiveAdminPage('finance');
  };

  const handleAddFinanceEntry = (entry) => {
    setFinanceEntries((prev) => {
      const updated = [entry, ...prev];
      writeJsonStorage(STORAGE_KEYS.finance, updated);
      return updated;
    });
    if (entry.kebayaId) {
      setKebayas((prev) => {
        const updated = prev.map((k) =>
          k.id === entry.kebayaId ? { ...k, timesRented: (k.timesRented || 0) + 1 } : k
        );
        writeJsonStorage(STORAGE_KEYS.kebayas, updated);
        return updated;
      });
    }
    showToast(`Sewa ${entry.itemCode} (Rp${entry.amount.toLocaleString('id-ID')}) tercatat di laporan!`);
  };

  const handleDeleteFinanceEntry = (entryId) => {
    setFinanceEntries((prev) => {
      const updated = prev.filter((e) => e.id !== entryId);
      writeJsonStorage(STORAGE_KEYS.finance, updated);
      return updated;
    });
    showToast('Catatan keuangan dihapus.');
  };

  const pricedKebayas = kebayas.filter((k) => (k.rentalPrice || 0) > 0);
  const startingPrice = pricedKebayas.length
    ? Math.min(...pricedKebayas.map((k) => k.rentalPrice))
    : 0;

  const admin1Phone = studioConfig.whatsappNumber || STUDIO_CONFIG.whatsappNumber;
  const admin2Phone = studioConfig.whatsappNumber2 || STUDIO_CONFIG.whatsappNumber2 || admin1Phone;
  const admin1Name = studioConfig.admin1Name || 'Admin 1';
  const admin1Role = studioConfig.admin1Role || 'Pemesanan & Fitting Studio';
  const admin2Name = studioConfig.admin2Name || 'Admin 2';
  const admin2Role = studioConfig.admin2Role || 'Sewa Luar Kota & Ekspedisi';

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#FAF8F6] text-stone-800">

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-stone-900/90 backdrop-blur-md text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-2.5 text-xs font-semibold border border-white/10">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* PUBLIC STOREFRONT (WHATSAPP-FIRST SHOWCASE) */}
      {currentMode === 'client' && (
        <>
          <Navbar
            activeTab={activeClientTab}
            activeSection={activeHomeSection}
            onNavigateHomeSection={handleNavigateHomeSection}
            currentMode={currentMode}
            setCurrentMode={setCurrentMode}
            studioConfig={studioConfig}
          />

          <main className="flex-1">
            {activeClientTab === 'home' && (
              <>
                <HeroBanner
                  studioConfig={studioConfig}
                  kebayasCount={kebayas.length}
                  startingPrice={startingPrice}
                  onExploreCatalog={() => handleNavigateHomeSection('koleksi-preview-section', 'koleksi')}
                  onOpenAppointment={() => setWaPickerContext('general')}
                />

                <RevealOnScroll>
                  <AdvantagesSection
                    studioConfig={studioConfig}
                    onOpenAppointment={() => setWaPickerContext('fitting')}
                  />
                </RevealOnScroll>

                <RevealOnScroll>
                  <HowToRentView studioConfig={studioConfig} />
                </RevealOnScroll>

                <RevealOnScroll>
                  <FeaturedCatalogSection
                    kebayas={kebayas}
                    onSelectKebaya={handleSelectKebaya}
                    onOpenFullCatalog={handleOpenFullCatalog}
                  />
                </RevealOnScroll>

                <RevealOnScroll>
                  <TestimonialsSection studioConfig={studioConfig} />
                </RevealOnScroll>

                <RevealOnScroll>
                  <FaqAndLocationSection studioConfig={studioConfig} />
                </RevealOnScroll>
              </>
            )}

            {activeClientTab === 'catalog' && (
              <CatalogView
                kebayas={kebayas}
                onSelectKebaya={handleSelectKebaya}
                onBackToHome={() => handleNavigateHomeSection(null, 'hero')}
              />
            )}
          </main>

          <Footer studioConfig={studioConfig} />
          <FloatingWhatsapp studioConfig={studioConfig} />

          {/* Smooth Back-to-Top Button */}
          <button
            type="button"
            onClick={() => {
              scrollSpyLockUntilRef.current = Date.now() + 800;
              setActiveHomeSection('hero');
              animateWindowScrollTo(0, 650);
            }}
            aria-label="Kembali ke atas"
            className={`fixed bottom-20 right-4 sm:bottom-22 sm:right-6 z-40 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 backdrop-blur-md border border-[#E5C3CE] text-[#7A1C30] shadow-md hover:bg-[#FAF0F3] flex items-center justify-center transition-all duration-300 cursor-pointer ${
              showBackToTop
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 translate-y-3 pointer-events-none'
            }`}
          >
            <ArrowUp className="w-4 h-4" />
          </button>

          {/* Product Detail Modal (No calendar, Prominent WA Admin 1 & 2 + Copy Link) */}
          {detailKebaya && (
            <ProductDetailModal
              kebaya={detailKebaya}
              studioConfig={studioConfig}
              onClose={handleCloseKebayaDetail}
            />
          )}

          {/* 2-Admin WhatsApp Chooser Modal (for Hero & Fitting buttons) */}
          {waPickerContext && (
            <div
              onClick={() => setWaPickerContext(null)}
              className="fixed inset-0 z-50 bg-stone-900/55 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-emerald-200"
              >
                <div className="bg-emerald-50 text-emerald-950 border-b border-emerald-200/70 px-5 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <MessageCircle className="w-5 h-5 text-[#1FA855]" />
                    <div>
                      <h3 className="font-serif text-lg font-bold leading-tight">
                        Pilih Admin WhatsApp
                      </h3>
                      <p className="text-[11px] text-emerald-800/80">
                        {waPickerContext === 'fitting'
                          ? 'Jadwalkan fitting studio 1-on-1 bersama admin kami'
                          : `Hubungi admin ${studioConfig.name} untuk konsultasi & sewa`}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setWaPickerContext(null)}
                    className="p-1.5 rounded-full hover:bg-emerald-100 text-emerald-800 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5 space-y-3 text-xs">
                  <a
                    href={buildPickerWaUrl(admin1Phone, admin1Name, waPickerContext)}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setWaPickerContext(null)}
                    className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-emerald-50/75 hover:bg-emerald-100/85 text-emerald-950 border border-emerald-200/90 shadow-2xs transition-all"
                  >
                    <div>
                      <p className="font-bold text-sm">{admin1Name}</p>
                      <p className="text-[11px] text-emerald-800/85">{admin1Role}</p>
                      <p className="text-[10.5px] font-mono text-emerald-700/80 mt-0.5">
                        {studioConfig.whatsappDisplay || admin1Phone}
                      </p>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-white text-[#1FA855] border border-emerald-200 flex items-center justify-center flex-shrink-0">
                      <Send className="w-4 h-4" />
                    </span>
                  </a>

                  <a
                    href={buildPickerWaUrl(admin2Phone, admin2Name, waPickerContext)}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setWaPickerContext(null)}
                    className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-white hover:bg-emerald-50/80 text-emerald-950 border border-emerald-200/90 shadow-2xs transition-all"
                  >
                    <div>
                      <p className="font-bold text-sm">{admin2Name}</p>
                      <p className="text-[11px] text-emerald-800/85">{admin2Role}</p>
                      <p className="text-[10.5px] font-mono text-emerald-700/80 mt-0.5">
                        {studioConfig.whatsappDisplay2 || admin2Phone}
                      </p>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-emerald-50 text-[#1FA855] border border-emerald-200 flex items-center justify-center flex-shrink-0">
                      <Send className="w-4 h-4" />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* ADMIN LOGIN GATE */}
      {currentMode === 'admin' && !isAdminAuthenticated && (
        <AdminLoginView
          studioConfig={studioConfig}
          onLoginSuccess={handleAdminLoginSuccess}
          onBackToClient={() => setCurrentMode('client')}
        />
      )}

      {/* STREAMLINED 3-MENU ADMIN BACKOFFICE */}
      {currentMode === 'admin' && isAdminAuthenticated && (
        <AdminLayout
          activePage={activeAdminPage}
          setActivePage={setActiveAdminPage}
          onExitToClient={() => setCurrentMode('client')}
          onLogoutAdmin={handleAdminLogout}
          studioConfig={studioConfig}
        >
          {activeAdminPage === 'dashboard' && (
            <AdminDashboardView
              kebayas={kebayas}
              financeEntries={financeEntries}
              studioConfig={studioConfig}
              onNavigate={setActiveAdminPage}
              onOpenPublicWeb={() => setCurrentMode('client')}
            />
          )}

          {activeAdminPage === 'catalog-admin' && (
            <KebayaCatalogAdmin
              kebayas={kebayas}
              onToggleStatus={handleToggleKebayaStatus}
              onAddKebaya={handleAddKebaya}
              onUpdateKebaya={handleUpdateKebaya}
              onDeleteKebaya={handleDeleteKebaya}
              onQuickRecordRental={handleQuickRecordRental}
            />
          )}

          {activeAdminPage === 'finance' && (
            <FinancialReportView
              key={quickRecordKebayaId || 'finance-view'}
              entries={financeEntries}
              kebayas={kebayas}
              studioConfig={studioConfig}
              initialKebayaId={quickRecordKebayaId}
              onClearInitialKebaya={() => setQuickRecordKebayaId(null)}
              onAddEntry={handleAddFinanceEntry}
              onDeleteEntry={handleDeleteFinanceEntry}
              onNavigateCatalog={() => setActiveAdminPage('catalog-admin')}
            />
          )}

          {activeAdminPage === 'settings' && (
            <SettingsView
              studioConfig={studioConfig}
              onSaveConfig={handleSaveStudioConfig}
              onResetConfig={handleResetStudioConfig}
            />
          )}
        </AdminLayout>
      )}
    </div>
  );
}
