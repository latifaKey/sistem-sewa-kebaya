import React from 'react';
import {
  Shirt,
  CheckCircle2,
  Wrench,
  MessageCircle,
  Wallet,
  Settings,
  ExternalLink,
  Sparkles,
  ArrowRight,
  ArrowDownLeft,
  ArrowUpRight,
  MapPin
} from 'lucide-react';
import { STUDIO_CONFIG } from '../../data/studioData';

export function AdminDashboardView({
  kebayas = [],
  financeEntries = [],
  studioConfig = STUDIO_CONFIG,
  onNavigate,
  onOpenPublicWeb
}) {
  const cfg = { ...STUDIO_CONFIG, ...studioConfig };
  const readyCount = kebayas.filter((k) => k.status === 'Available').length;
  const maintCount = kebayas.filter((k) => k.status !== 'Available').length;
  const activeFacilities = (cfg.facilities || []).filter((f) => f.enabled);

  const totalIncome = financeEntries
    .filter((e) => e.kind === 'income')
    .reduce((sum, e) => sum + (e.amount || 0), 0);
  const totalExpense = financeEntries
    .filter((e) => e.kind === 'expense')
    .reduce((sum, e) => sum + (e.amount || 0), 0);
  const netProfit = totalIncome - totalExpense;

  const recentKebayas = kebayas.slice(0, 4);
  const recentFinance = financeEntries.slice(0, 4);

  return (
    <div className="p-4 sm:p-8 space-y-6 max-w-6xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl sm:text-3xl font-bold text-stone-900">
            Ringkasan Studio {cfg.name}
          </h2>
          <p className="text-xs text-stone-500 mt-0.5">
            Kelola katalog kebaya, laporan keuangan internal, nomor WhatsApp Admin 1 &amp; 2, serta info web publik.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenPublicWeb}
          className="hidden lg:inline-flex px-4 py-2.5 rounded-full bg-white hover:bg-[#FAF0F3] text-[#7A1C30] border border-[#E5C3CE] text-xs font-semibold items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Pratinjau Web Publik</span>
        </button>
      </div>

      {/* 4 Compact Summary Cards (2x2 on HP, 4-Col on Desktop) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-stone-200/80 shadow-xs">
          <div className="flex items-center justify-between gap-1 mb-1.5">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-stone-500 truncate">
              Koleksi
            </span>
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-rose-50 text-[#7A1C30] flex items-center justify-center flex-shrink-0">
              <Shirt className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </span>
          </div>
          <p className="font-sans text-2xl sm:text-3xl font-bold text-stone-900 tabular-nums leading-none">
            {kebayas.length}
          </p>
          <p className="text-[10.5px] text-stone-500 mt-1.5">Tampil di katalog publik</p>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-stone-200/80 shadow-xs">
          <div className="flex items-center justify-between gap-1 mb-1.5">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-stone-500 truncate">
              Ready
            </span>
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </span>
          </div>
          <p className="font-sans text-2xl sm:text-3xl font-bold text-emerald-700 tabular-nums leading-none">
            {readyCount}
          </p>
          <p className="text-[10.5px] text-stone-500 mt-1.5">Siap disewa</p>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-stone-200/80 shadow-xs">
          <div className="flex items-center justify-between gap-1 mb-1.5">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-stone-500 truncate">
              Maintenance
            </span>
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center flex-shrink-0">
              <Wrench className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </span>
          </div>
          <p className="font-sans text-2xl sm:text-3xl font-bold text-amber-800 tabular-nums leading-none">
            {maintCount}
          </p>
          <p className="text-[10.5px] text-stone-500 mt-1.5">Dry clean / payet</p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('finance')}
          className="text-left bg-white hover:bg-[#FDFBFC] p-4 sm:p-5 rounded-2xl border border-stone-200/80 hover:border-[#E5C3CE] shadow-xs transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between gap-1 mb-1.5">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-stone-500 truncate">
              Laba Bersih
            </span>
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-rose-50 text-[#7A1C30] flex items-center justify-center flex-shrink-0">
              <Wallet className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </span>
          </div>
          <p
            className={`font-sans text-xl sm:text-2xl font-bold tabular-nums leading-none truncate ${
              netProfit >= 0 ? 'text-[#7A1C30]' : 'text-red-700'
            }`}
          >
            {netProfit < 0 ? '-' : ''}Rp{Math.abs(netProfit).toLocaleString('id-ID')}
          </p>
          <p className="text-[10.5px] text-stone-500 mt-1.5">
            {financeEntries.length} catatan &bull; Lihat &rarr;
          </p>
        </button>
      </div>

      {/* Dedicated Full-Width Large Card: Laporan Keuangan Internal */}
      <div className="bg-white rounded-3xl border border-stone-200/80 shadow-xs p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-xl font-bold text-stone-900 flex items-center gap-2">
              <Wallet className="w-5 h-5 text-[#7A1C30]" />
              <span>Laporan Keuangan Studio (Internal)</span>
            </h3>
            <p className="text-[11px] text-stone-500 mt-0.5">
              Rekap pemasukan sewa/jahit &amp; pengeluaran operasional admin (tidak terhubung langsung ke web luar)
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('finance')}
            className="px-4 py-2 rounded-full bg-[#FAF0F3] hover:bg-[#F3DCE3] text-[#7A1C30] border border-[#E5C3CE] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
          >
            <span>Buka Laporan Lengkap</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 3 Prominent Finance Summary Strip inside the Big Card */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/80">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-emerald-800/80 block">
              Total Pemasukan
            </span>
            <p className="font-sans text-xl sm:text-2xl font-bold text-emerald-700 tabular-nums mt-1">
              +Rp{totalIncome.toLocaleString('id-ID')}
            </p>
            <span className="text-[10.5px] text-emerald-800/75">
              {financeEntries.filter((e) => e.kind === 'income').length} transaksi sewa &amp; jahit
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/80">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-amber-800/80 block">
              Total Pengeluaran
            </span>
            <p className="font-sans text-xl sm:text-2xl font-bold text-amber-800 tabular-nums mt-1">
              -Rp{totalExpense.toLocaleString('id-ID')}
            </p>
            <span className="text-[10.5px] text-amber-800/75">
              {financeEntries.filter((e) => e.kind === 'expense').length} beban operasional
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF6F7] border border-rose-200/70">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#7A1C30]/80 block">
              Saldo / Laba Bersih
            </span>
            <p
              className={`font-sans text-xl sm:text-2xl font-bold tabular-nums mt-1 ${
                netProfit >= 0 ? 'text-stone-900' : 'text-red-700'
              }`}
            >
              {netProfit < 0 ? '-' : ''}Rp{Math.abs(netProfit).toLocaleString('id-ID')}
            </p>
            <span className="text-[10.5px] text-stone-500">
              Akumulasi bersih tercatat
            </span>
          </div>
        </div>

        {/* Recent Financial Transactions Preview */}
        {recentFinance.length > 0 && (
          <div className="divide-y divide-stone-100 text-xs border-t border-stone-100 pt-1">
            {recentFinance.map((item) => {
              const isIncome = item.kind === 'income';
              return (
                <div
                  key={item.id}
                  className="py-2.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 border ${
                        isIncome
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}
                    >
                      {isIncome ? <ArrowDownLeft className="w-3.5 h-3.5" /> : <ArrowUpRight className="w-3.5 h-3.5" />}
                    </span>
                    <div className="min-w-0">
                      <p className="font-bold text-stone-900 truncate">
                        {item.itemCode && item.itemCode !== '-' ? `${item.itemCode} • ` : ''}
                        {item.itemName}
                      </p>
                      <p className="text-[10.5px] text-stone-500 truncate">
                        {item.category} &bull; {item.partyName} &bull; {item.date}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`font-sans font-bold text-xs sm:text-sm tabular-nums whitespace-nowrap flex-shrink-0 ${
                      isIncome ? 'text-emerald-700' : 'text-amber-800'
                    }`}
                  >
                    {isIncome ? '+' : '-'}Rp{(item.amount || 0).toLocaleString('id-ID')}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 2-Column Overview: Info Web Publik + Preview Katalog */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Info Web Publik Aktif */}
        <div className="lg:col-span-6 bg-white rounded-3xl border border-stone-200/80 shadow-xs p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-serif text-lg font-bold text-stone-900">
                Info Aktif di Web Publik
              </h3>
              <p className="text-[11px] text-stone-500">
                Semua perubahan langsung tampil ke calon penyewa
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('settings')}
              className="px-3 py-1.5 rounded-xl bg-[#FAF0F3] hover:bg-[#F3DCE3] text-[#7A1C30] border border-[#E5C3CE] text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Edit Info</span>
            </button>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 space-y-2">
              <div className="flex items-center gap-2 font-bold text-emerald-900">
                <MessageCircle className="w-4 h-4 text-[#1FA855]" />
                <span>2 Nomor WhatsApp Admin Aktif</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="bg-white p-2.5 rounded-xl border border-emerald-200/60">
                  <span className="text-[10px] font-bold uppercase text-emerald-700 block">
                    {cfg.admin1Name || 'Admin 1'}
                  </span>
                  <p className="font-mono font-bold text-stone-900">
                    {cfg.whatsappDisplay || cfg.whatsappNumber}
                  </p>
                  <p className="text-[10.5px] text-stone-500 truncate">
                    {cfg.admin1Role || 'Pemesanan & Cek Tanggal'}
                  </p>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-emerald-200/60">
                  <span className="text-[10px] font-bold uppercase text-emerald-700 block">
                    {cfg.admin2Name || 'Admin 2'}
                  </span>
                  <p className="font-mono font-bold text-stone-900">
                    {cfg.whatsappDisplay2 || cfg.whatsappNumber2}
                  </p>
                  <p className="text-[10.5px] text-stone-500 truncate">
                    {cfg.admin2Role || 'Fitting & Jahit Custom'}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/70 flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#7A1C30] flex-shrink-0 mt-0.5" />
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block">
                  Lokasi &amp; Sosial Media
                </span>
                <p className="font-semibold text-stone-800">{cfg.address}</p>
                <p className="text-[11px] text-stone-500 mt-0.5">
                  IG: {cfg.instagram} &bull; TikTok: {cfg.tiktok || '@sewa_kebayapadang'}
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/70 flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-[#7A1C30] flex-shrink-0 mt-0.5" />
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block">
                  Fasilitas &amp; Syarat Aktif
                </span>
                <p className="font-semibold text-stone-800">
                  {activeFacilities.length} fasilitas aktif &bull; {(cfg.terms || []).length} poin syarat sewa
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Koleksi Terbaru di Katalog */}
        <div className="lg:col-span-6 bg-white rounded-3xl border border-stone-200/80 shadow-xs p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-serif text-lg font-bold text-stone-900">
                Koleksi Kebaya di Web Publik
              </h3>
              <p className="text-[11px] text-stone-500">
                Tambah foto, ubah harga, atau atur status Ready/Maintenance
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('catalog-admin')}
              className="px-3 py-1.5 rounded-xl bg-[#FAF0F3] hover:bg-[#F3DCE3] text-[#7A1C30] border border-[#E5C3CE] text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Kelola Katalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-stone-100 text-xs">
            {recentKebayas.map((k) => (
              <div key={k.id} className="py-2.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={k.images?.[0] || k.image}
                    alt={k.name}
                    className="w-11 h-14 rounded-xl object-cover object-top border border-stone-200 flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] font-bold text-[#7A1C30] block">
                      {k.code} &bull; LD {k.measurements?.bust || '-'} cm
                    </span>
                    <p className="font-bold text-stone-900 truncate">{k.name}</p>
                    <p className="text-[11px] text-stone-500 tabular-nums">
                      {k.rentalPrice > 0 ? `Rp${k.rentalPrice.toLocaleString('id-ID')}` : 'Tanya Admin (Belum diisi)'}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border flex-shrink-0 ${
                    k.status === 'Available'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-amber-50 text-amber-800 border-amber-200'
                  }`}
                >
                  {k.status === 'Available' ? 'Ready' : k.status}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-stone-100 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('catalog-admin')}
              className="px-4 py-2 rounded-full btn-glass-primary text-xs font-semibold cursor-pointer"
            >
              + Kelola &amp; Tambah Kebaya
            </button>
            <button
              type="button"
              onClick={() => onNavigate('settings')}
              className="px-4 py-2 rounded-full bg-stone-100 hover:bg-stone-200/70 text-stone-700 text-xs font-semibold cursor-pointer"
            >
              Atur WA Admin 1 &amp; 2
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
