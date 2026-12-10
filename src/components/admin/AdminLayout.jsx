import React, { useMemo, useState } from 'react';
import {
  LayoutDashboard,
  Shirt,
  Wallet,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Store,
  Globe,
  LogOut
} from 'lucide-react';
import { STUDIO_CONFIG } from '../../data/studioData';

const MENU_GROUPS = [
  {
    id: 'utama',
    category: 'Ringkasan',
    items: [
      { id: 'dashboard', label: 'Ringkasan Studio', icon: LayoutDashboard }
    ]
  },
  {
    id: 'katalog',
    category: 'Katalog & Keuangan',
    items: [
      { id: 'catalog-admin', label: 'Katalog Kebaya', icon: Shirt },
      { id: 'finance', label: 'Laporan Keuangan', icon: Wallet }
    ]
  },
  {
    id: 'web',
    category: 'Informasi Web Luar',
    items: [
      { id: 'settings', label: 'Pengaturan Web & WA', icon: Settings }
    ]
  }
];

export function AdminLayout({
  activePage,
  setActivePage,
  onExitToClient,
  onLogoutAdmin,
  studioConfig = STUDIO_CONFIG,
  children
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  const activeGroupId = useMemo(() => {
    const found = MENU_GROUPS.find((g) => g.items.some((item) => item.id === activePage));
    return found ? found.id : MENU_GROUPS[0].id;
  }, [activePage]);

  // All 3 compact groups open by default (multi-expand accordion)
  const [openGroupIds, setOpenGroupIds] = useState(() => MENU_GROUPS.map((g) => g.id));
  const [trackedActiveGroup, setTrackedActiveGroup] = useState(activeGroupId);

  if (trackedActiveGroup !== activeGroupId) {
    setTrackedActiveGroup(activeGroupId);
    if (!openGroupIds.includes(activeGroupId)) {
      setOpenGroupIds([...openGroupIds, activeGroupId]);
    }
  }

  const [sidebarTheme, setSidebarTheme] = useState(() => {
    try {
      return localStorage.getItem('sewakebaya_lite_theme') || 'dusty-rose';
    } catch {
      return 'dusty-rose';
    }
  });

  const handleSelectTheme = (themeId) => {
    setSidebarTheme(themeId);
    try {
      localStorage.setItem('sewakebaya_lite_theme', themeId);
    } catch {
      // ignore storage errors
    }
  };

  const themes = {
    'dusty-rose': {
      asideBg: 'bg-[#F4EAED] border-[#E2CED4]',
      textColor: 'text-[#2D1B22]',
      mutedText: 'text-[#7A5E67]',
      brandAccent: 'text-[#7A1C30]',
      cardBg: 'bg-white/75 border-[#E2CED4]',
      cardIconBg: 'bg-[#7A1C30]/10 text-[#7A1C30]',
      groupActiveText: 'text-[#7A1C30]',
      groupInactiveText: 'text-[#7A5E67] hover:text-[#2D1B22]',
      groupDivider: 'border-[#E2CED4]/80',
      itemActiveBg: 'bg-[#7A1C30]/10 text-[#7A1C30]',
      itemActiveBar: 'bg-[#7A1C30]',
      itemActiveIcon: 'text-[#7A1C30]',
      itemInactive: 'text-[#443138] hover:text-[#7A1C30] hover:bg-white/60',
      itemInactiveIcon: 'text-[#7A5E67] group-hover:text-[#7A1C30]',
      badgeActive: 'bg-[#7A1C30] text-white',
      badgeInactive: 'bg-white/90 text-[#7A1C30] border border-[#E2CED4]',
      footerBg: 'bg-[#EDE0E4]/75 border-[#E2CED4]',
      footerAction: 'text-[#443138] hover:text-[#7A1C30] hover:bg-white/65',
      footerActionIcon: 'text-[#7A5E67] group-hover:text-[#7A1C30]',
      collapseBtn: 'text-[#6B5058] hover:text-[#7A1C30] hover:bg-white/60',
      iconRailActive: 'bg-[#7A1C30]/12 text-[#7A1C30]'
    },
    espresso: {
      asideBg: 'bg-[#221B1E] border-[#362B30]',
      textColor: 'text-[#F5ECF0]',
      mutedText: 'text-[#9F8B93]',
      brandAccent: 'text-[#F2A2B5]',
      cardBg: 'bg-[#2D2428] border-[#3F3238]',
      cardIconBg: 'bg-[#F2A2B5]/15 text-[#F2A2B5]',
      groupActiveText: 'text-[#F2A2B5]',
      groupInactiveText: 'text-[#9F8B93] hover:text-[#F5ECF0]',
      groupDivider: 'border-[#362B30]',
      itemActiveBg: 'bg-[#F2A2B5]/14 text-[#F9C6D2]',
      itemActiveBar: 'bg-[#F2A2B5]',
      itemActiveIcon: 'text-[#F2A2B5]',
      itemInactive: 'text-[#C9B9C0] hover:text-white hover:bg-[#2F2529]',
      itemInactiveIcon: 'text-[#8F7C84] group-hover:text-[#F2A2B5]',
      badgeActive: 'bg-[#F2A2B5] text-[#221B1E]',
      badgeInactive: 'bg-[#362B30] text-[#F2A2B5]',
      footerBg: 'bg-[#1B1518]/80 border-[#362B30]',
      footerAction: 'text-[#C9B9C0] hover:text-white hover:bg-[#2F2529]',
      footerActionIcon: 'text-[#8F7C84] group-hover:text-[#F2A2B5]',
      collapseBtn: 'text-[#9F8B93] hover:text-white hover:bg-[#32282C]',
      iconRailActive: 'bg-[#F2A2B5]/15 text-[#F2A2B5]'
    },
    cashmere: {
      asideBg: 'bg-[#F4EDE6] border-[#E0D1C4]',
      textColor: 'text-[#2C231C]',
      mutedText: 'text-[#7F6D60]',
      brandAccent: 'text-[#7A1C30]',
      cardBg: 'bg-white/80 border-[#E0D1C4]',
      cardIconBg: 'bg-[#7A1C30]/10 text-[#7A1C30]',
      groupActiveText: 'text-[#7A1C30]',
      groupInactiveText: 'text-[#766457] hover:text-[#2C231C]',
      groupDivider: 'border-[#E0D1C4]/80',
      itemActiveBg: 'bg-[#7A1C30]/10 text-[#7A1C30]',
      itemActiveBar: 'bg-[#7A1C30]',
      itemActiveIcon: 'text-[#7A1C30]',
      itemInactive: 'text-[#42352C] hover:text-[#7A1C30] hover:bg-white/65',
      itemInactiveIcon: 'text-[#766457] group-hover:text-[#7A1C30]',
      badgeActive: 'bg-[#7A1C30] text-white',
      badgeInactive: 'bg-white/90 text-[#7A1C30] border border-[#DAC9BC]',
      footerBg: 'bg-[#EDE4DB]/80 border-[#E0D1C4]',
      footerAction: 'text-[#42352C] hover:text-[#7A1C30] hover:bg-white/70',
      footerActionIcon: 'text-[#766457] group-hover:text-[#7A1C30]',
      collapseBtn: 'text-[#6E5C50] hover:text-[#7A1C30] hover:bg-white/70',
      iconRailActive: 'bg-[#7A1C30]/12 text-[#7A1C30]'
    }
  };

  const currentTheme = themes[sidebarTheme] || themes['dusty-rose'];

  const menuGroups = MENU_GROUPS;

  const allItems = menuGroups.flatMap((g) => g.items);
  const currentItem = allItems.find((m) => m.id === activePage) || allItems[0];

  const handleToggleGroup = (groupId) => {
    setOpenGroupIds((prev) =>
      prev.includes(groupId) ? prev.filter((id) => id !== groupId) : [...prev, groupId]
    );
  };

  const renderSidebarInner = (isExpanded, isMobile = false) => (
    <>
      {/* Top Brand Logo + Identity Card */}
      <div className={`flex-shrink-0 select-none ${isExpanded ? 'px-3.5 pt-3.5 pb-2.5 space-y-3' : 'py-3.5 px-2'}`}>
        {isExpanded ? (
          <>
            <div className="flex items-center justify-between gap-2 px-0.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={studioConfig.logoUrl || '/images/qatalog/logo_qkp.jpg'}
                  alt={`Logo ${studioConfig.name}`}
                  className="w-10 h-10 rounded-xl object-contain ring-1 ring-[#E5C3CE]/80 shadow-2xs flex-shrink-0 bg-white p-0.5"
                />
                <div className="min-w-0 leading-tight">
                  <span className={`font-serif text-[18px] font-bold tracking-wide block truncate ${currentTheme.textColor}`}>
                    {studioConfig.name}
                  </span>
                  <span className={`text-[10px] font-semibold uppercase tracking-[0.14em] block truncate ${currentTheme.brandAccent}`}>
                    Admin Ringkas
                  </span>
                </div>
              </div>

              {isMobile ? (
                <button
                  type="button"
                  onClick={() => setIsMobileDrawerOpen(false)}
                  aria-label="Tutup menu"
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${currentTheme.collapseBtn}`}
                >
                  <X className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsSidebarOpen(false)}
                  title="Perkecil Sidebar"
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${currentTheme.collapseBtn}`}
                >
                  <PanelLeftClose className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Identity Card */}
            <div className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border ${currentTheme.cardBg}`}>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${currentTheme.cardIconBg}`}>
                <Store className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1 leading-tight">
                <span className={`text-[12px] font-bold block truncate ${currentTheme.textColor}`}>
                  Pengelola Katalog
                </span>
                <span className={`text-[10.5px] font-medium block truncate ${currentTheme.mutedText}`}>
                  Order Langsung via WA
                </span>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center gap-2.5">
            <img
              src={studioConfig.logoUrl || '/images/qatalog/logo_qkp.jpg'}
              alt={`Logo ${studioConfig.name}`}
              className="w-10 h-10 rounded-xl object-contain ring-1 ring-[#E5C3CE]/80 shadow-2xs bg-white p-0.5"
            />
            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              title="Perlebar Sidebar"
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${currentTheme.collapseBtn}`}
            >
              <PanelLeftOpen className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className={`flex-1 overflow-y-auto ${isExpanded ? 'px-3 py-1 space-y-1' : 'px-2 py-2 space-y-3'}`}>
        {isExpanded ? (
          menuGroups.map((group, groupIdx) => {
            const isOpen = openGroupIds.includes(group.id);
            const hasActiveChild = group.items.some((item) => item.id === activePage);

            return (
              <div
                key={group.id}
                className={groupIdx > 0 ? `pt-2 mt-1.5 border-t ${currentTheme.groupDivider}` : ''}
              >
                <button
                  type="button"
                  onClick={() => handleToggleGroup(group.id)}
                  className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-[10.5px] font-bold uppercase tracking-[0.11em] transition-colors cursor-pointer ${
                    hasActiveChild ? currentTheme.groupActiveText : currentTheme.groupInactiveText
                  }`}
                >
                  <span className="truncate">{group.category}</span>
                  {isOpen ? (
                    <ChevronDown className="w-3.5 h-3.5 opacity-75" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 opacity-75" />
                  )}
                </button>

                {isOpen && (
                  <div className="mt-1 space-y-0.5 pb-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const isActive = activePage === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setActivePage(item.id);
                            if (isMobile) setIsMobileDrawerOpen(false);
                          }}
                          className={`w-full relative flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-[13px] transition-all cursor-pointer group ${
                            isActive
                              ? `${currentTheme.itemActiveBg} font-semibold`
                              : `${currentTheme.itemInactive} font-medium`
                          }`}
                        >
                          {isActive && (
                            <span
                              className={`absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full ${currentTheme.itemActiveBar}`}
                            />
                          )}
                          <div className="flex items-center gap-3 min-w-0">
                            <Icon
                              className={`w-[17px] h-[17px] flex-shrink-0 transition-colors ${
                                isActive ? currentTheme.itemActiveIcon : currentTheme.itemInactiveIcon
                              }`}
                            />
                            <span className="truncate">{item.label}</span>
                          </div>
                          {item.badge > 0 && (
                            <span
                              className={`px-1.5 py-0.5 text-[10px] font-bold rounded-full leading-none flex-shrink-0 ${
                                isActive ? currentTheme.badgeActive : currentTheme.badgeInactive
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })
        ) : (
          menuGroups.map((group, groupIdx) => (
            <div
              key={group.id}
              className={`flex flex-col items-center gap-1 ${
                groupIdx > 0 ? `pt-2.5 border-t ${currentTheme.groupDivider}` : ''
              }`}
            >
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    title={item.label}
                    onClick={() => setActivePage(item.id)}
                    className={`relative p-2.5 rounded-xl transition-all cursor-pointer group ${
                      isActive ? currentTheme.iconRailActive : currentTheme.itemInactive
                    }`}
                  >
                    <Icon
                      className={`w-[18px] h-[18px] ${
                        isActive ? currentTheme.itemActiveIcon : currentTheme.itemInactiveIcon
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          ))
        )}
      </nav>

      {/* Bottom Footer */}
      <div className={`flex-shrink-0 border-t ${currentTheme.footerBg} ${isExpanded ? 'px-3.5 py-2.5 space-y-1' : 'p-2 flex flex-col items-center gap-1.5'}`}>
        {isExpanded ? (
          <>
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <span className={`text-[11px] font-semibold ${currentTheme.mutedText}`}>Tema Tampilan</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleSelectTheme('dusty-rose')}
                  title="Dusty Rose Silk"
                  className={`w-4 h-4 rounded-full bg-[#EDE1E4] border-2 transition-transform cursor-pointer ${
                    sidebarTheme === 'dusty-rose' ? 'border-[#7A1C30] scale-120' : 'border-stone-400/60'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => handleSelectTheme('espresso')}
                  title="Velvet Espresso (Dark)"
                  className={`w-4 h-4 rounded-full bg-[#221B1E] border-2 transition-transform cursor-pointer ${
                    sidebarTheme === 'espresso' ? 'border-[#F2A2B5] scale-120' : 'border-stone-400/60'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => handleSelectTheme('cashmere')}
                  title="Warm Cashmere"
                  className={`w-4 h-4 rounded-full bg-[#EFE7E0] border-2 transition-transform cursor-pointer ${
                    sidebarTheme === 'cashmere' ? 'border-[#7A1C30] scale-120' : 'border-stone-400/60'
                  }`}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onExitToClient();
                if (isMobile) setIsMobileDrawerOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-xl text-[13px] font-semibold transition-colors cursor-pointer group ${currentTheme.footerAction}`}
            >
              <Globe className={`w-[17px] h-[17px] flex-shrink-0 ${currentTheme.footerActionIcon}`} />
              <span className="truncate">Lihat Web Publik</span>
            </button>

            {onLogoutAdmin && (
              <button
                type="button"
                onClick={() => {
                  onLogoutAdmin();
                  if (isMobile) setIsMobileDrawerOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-xl text-[13px] font-semibold transition-colors cursor-pointer group ${currentTheme.footerAction}`}
              >
                <LogOut className={`w-[17px] h-[17px] flex-shrink-0 ${currentTheme.footerActionIcon}`} />
                <span className="truncate">Logout Admin</span>
              </button>
            )}
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={onExitToClient}
              title="Lihat Web Publik"
              className={`p-2.5 rounded-xl transition-colors cursor-pointer ${currentTheme.footerAction}`}
            >
              <Globe className="w-[18px] h-[18px]" />
            </button>
            {onLogoutAdmin && (
              <button
                type="button"
                onClick={onLogoutAdmin}
                title="Logout Admin"
                className={`p-2.5 rounded-xl transition-colors cursor-pointer ${currentTheme.footerAction}`}
              >
                <LogOut className="w-[18px] h-[18px]" />
              </button>
            )}
          </>
        )}
      </div>
    </>
  );

  return (
    <div
      data-admin-theme={sidebarTheme}
      className="admin-themed-root min-h-screen lg:h-screen lg:overflow-hidden flex transition-colors duration-300"
    >
      {isMobileDrawerOpen && (
        <div
          onClick={() => setIsMobileDrawerOpen(false)}
          className="fixed inset-0 z-40 bg-stone-900/50 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Mobile Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[264px] max-w-[85vw] border-r flex flex-col shadow-2xl transform transition-transform duration-300 lg:hidden ${
          isMobileDrawerOpen ? 'translate-x-0' : '-translate-x-full'
        } ${currentTheme.asideBg}`}
      >
        {renderSidebarInner(true, true)}
      </aside>

      {/* Fixed Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col border-r flex-shrink-0 h-screen overflow-hidden transition-[width] duration-300 ${
          isSidebarOpen ? 'w-[264px]' : 'w-[72px]'
        } ${currentTheme.asideBg}`}
      >
        {renderSidebarInner(isSidebarOpen, false)}
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 lg:h-screen lg:overflow-hidden">
        <header className={`lg:hidden sticky top-0 z-30 border-b px-4 h-14 flex items-center justify-between ${currentTheme.asideBg}`}>
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setIsMobileDrawerOpen(true)}
              aria-label="Buka menu navigasi"
              className={`p-2 rounded-xl transition-colors cursor-pointer ${currentTheme.collapseBtn}`}
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <span className={`font-serif font-bold text-base block truncate ${currentTheme.textColor}`}>
                {currentItem?.label || 'Admin Studio'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onExitToClient}
            className="px-3 py-1.5 rounded-full text-[11px] font-semibold bg-white/80 text-[#7A1C30] border border-[#E5C3CE] cursor-pointer"
          >
            Web Publik
          </button>
        </header>

        <main className="flex-1 lg:overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
