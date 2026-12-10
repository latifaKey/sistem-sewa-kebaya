import React, { useMemo, useState } from 'react';
import {
  Wallet,
  Plus,
  Search,
  Trash2,
  Printer,
  X,
  Shirt,
  TrendingUp,
  Calendar,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

function getTodayYmd() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function formatMonthLabel(ym) {
  if (!ym || ym === 'ALL') return 'Semua Bulan';
  const [y, m] = ym.split('-').map(Number);
  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  return `${months[(m || 1) - 1] || m} ${y}`;
}

export function FinancialReportView({
  entries = [],
  kebayas = [],
  studioConfig,
  initialKebayaId = null,
  onClearInitialKebaya,
  onAddEntry,
  onDeleteEntry,
  onNavigateCatalog
}) {
  const [search, setSearch] = useState('');
  const [monthFilter, setMonthFilter] = useState('ALL');
  const [isModalOpen, setIsModalOpen] = useState(Boolean(initialKebayaId));

  // Pure catalog-driven rental record form
  const [selectedKebayaId, setSelectedKebayaId] = useState(initialKebayaId || '');
  const [date, setDate] = useState(() => getTodayYmd());
  const [renterName, setRenterName] = useState('');
  const [extraDays, setExtraDays] = useState(0);
  const [note, setNote] = useState('');

  const standardDays = Math.max(1, studioConfig?.rentalDurationDays || 3);
  const defaultExtraRate = studioConfig?.extraDayPrice || 50000;

  const closeModal = () => {
    setIsModalOpen(false);
    if (onClearInitialKebaya) onClearInitialKebaya();
  };

  const availableMonths = useMemo(() => {
    const set = new Set();
    entries.forEach((e) => {
      if (e.date && e.date.length >= 7) set.add(e.date.slice(0, 7));
    });
    return Array.from(set).sort((a, b) => b.localeCompare(a));
  }, [entries]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return entries.filter((e) => {
      if (monthFilter !== 'ALL' && !(e.date || '').startsWith(monthFilter)) return false;
      if (!q) return true;
      return (
        (e.itemName || '').toLowerCase().includes(q) ||
        (e.itemCode || '').toLowerCase().includes(q) ||
        (e.renterName || e.partyName || '').toLowerCase().includes(q) ||
        (e.category || '').toLowerCase().includes(q) ||
        (e.note || '').toLowerCase().includes(q)
      );
    });
  }, [entries, monthFilter, search]);

  const totalRevenue = filtered.reduce((sum, e) => sum + (e.amount || 0), 0);
  const totalRentals = filtered.length;
  const averagePerRental = totalRentals > 0 ? Math.round(totalRevenue / totalRentals) : 0;

  // Per-kebaya revenue summary for selected period
  const perKebayaSummary = useMemo(() => {
    const map = new Map();
    filtered.forEach((e) => {
      const key = e.itemCode || e.kebayaId || e.itemName;
      const existing = map.get(key) || {
        code: e.itemCode || '-',
        name: e.itemName,
        count: 0,
        total: 0
      };
      existing.count += 1;
      existing.total += e.amount || 0;
      map.set(key, existing);
    });
    return Array.from(map.values()).sort((a, b) => b.total - a.total);
  }, [filtered]);

  const selectedKebaya = kebayas.find((k) => k.id === selectedKebayaId) || null;
  const basePrice = selectedKebaya ? Number(selectedKebaya.rentalPrice || 0) : 0;
  const extraRate = selectedKebaya?.additionalDayPrice || defaultExtraRate;
  const extraFee = Math.max(0, extraDays) * extraRate;
  const computedTotal = basePrice + extraFee;

  const openModal = (presetId = '') => {
    const fallbackId = presetId || kebayas[0]?.id || '';
    setSelectedKebayaId(fallbackId);
    setDate(getTodayYmd());
    setRenterName('');
    setExtraDays(0);
    setNote('');
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedKebaya || basePrice <= 0) return;

    onAddEntry({
      id: `SEWA-${Date.now().toString().slice(-5)}`,
      date,
      kebayaId: selectedKebaya.id,
      itemCode: selectedKebaya.code || selectedKebaya.id,
      itemName: selectedKebaya.name,
      category: selectedKebaya.category || 'Sewa Busana',
      renterName: renterName.trim() || 'Pelanggan WA',
      basePrice,
      extraDays: Math.max(0, extraDays),
      extraFee,
      amount: computedTotal,
      note:
        note.trim() ||
        (extraDays > 0
          ? `Paket ${standardDays} hari + ${extraDays} hari tambahan`
          : `Paket standar ${standardDays} hari`)
    });

    closeModal();
  };

  return (
    <div className="p-4 sm:p-8 space-y-5 sm:space-y-6 max-w-6xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
            Laporan Keuangan Bulanan
          </h2>
          <p className="text-xs text-stone-500 mt-0.5">
            Rekap sewa bulanan yang nominalnya ditarik otomatis dari harga Katalog Kebaya setelah deal di WhatsApp.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 no-print">
          <button
            type="button"
            onClick={() => openModal('')}
            className="px-4 py-2.5 rounded-full bg-[#FAF0F3] hover:bg-[#F3DCE3] text-[#7A1C30] border border-[#E5C3CE] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Catat Kebaya Disewa</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2.5 rounded-full bg-white hover:bg-stone-50 text-stone-700 border border-stone-200 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Cetak</span>
          </button>
        </div>
      </div>

      {/* Pure Catalog Logic Info Banner */}
      <div className="p-3.5 sm:p-4 rounded-2xl bg-[#FAF6F7] border border-[#ECD9DF] flex items-start gap-2.5 text-xs text-stone-600 no-print">
        <CheckCircle2 className="w-4 h-4 text-[#7A1C30] flex-shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-stone-900">Pure Harga Katalog:</strong> Klik pengunjung ke WhatsApp tidak langsung masuk laporan (karena belum tentu deal). Begitu penyewa deal &amp; bayar via WA, cukup klik <strong>Catat Kebaya Disewa</strong> (atau tombol <strong>Catat Sewa</strong> di kartu katalog) — harga langsung tertarik otomatis dari katalog!
        </p>
      </div>

      {/* 3 Crisp KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-emerald-200/80 shadow-xs">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-stone-500">
              Total Omzet Sewa
            </span>
            <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </span>
          </div>
          <p className="font-sans text-2xl sm:text-3xl font-bold text-emerald-700 tabular-nums leading-none">
            Rp{totalRevenue.toLocaleString('id-ID')}
          </p>
          <p className="text-[11px] text-stone-500 mt-2">
            Periode: {formatMonthLabel(monthFilter)}
          </p>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#ECD9DF] shadow-xs">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-stone-500">
              Total Kebaya Disewa
            </span>
            <span className="w-8 h-8 rounded-xl bg-rose-50 text-[#7A1C30] flex items-center justify-center">
              <Shirt className="w-4 h-4" />
            </span>
          </div>
          <p className="font-sans text-2xl sm:text-3xl font-bold text-stone-900 tabular-nums leading-none">
            {totalRentals} <span className="text-sm font-medium text-stone-500">transaksi</span>
          </p>
          <p className="text-[11px] text-stone-500 mt-2">
            Dari {perKebayaSummary.length} koleksi berbeda
          </p>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-stone-200/80 shadow-xs">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-stone-500">
              Rata-Rata per Sewa
            </span>
            <span className="w-8 h-8 rounded-xl bg-stone-100 text-stone-700 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </span>
          </div>
          <p className="font-sans text-2xl sm:text-3xl font-bold text-[#7A1C30] tabular-nums leading-none">
            Rp{averagePerRental.toLocaleString('id-ID')}
          </p>
          <p className="text-[11px] text-stone-500 mt-2">
            Berdasarkan harga katalog + tambah hari
          </p>
        </div>
      </div>

      {/* Compact Per-Kebaya Breakdown Strip */}
      {perKebayaSummary.length > 0 && (
        <div className="bg-white rounded-2xl border border-stone-200/80 shadow-xs p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-serif text-base sm:text-lg font-bold text-stone-900">
              Rekap Pendapatan per Koleksi ({formatMonthLabel(monthFilter)})
            </h3>
            <span className="text-[11px] text-stone-400">Urut tertinggi</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {perKebayaSummary.map((item) => (
              <div
                key={item.code + item.name}
                className="p-3 rounded-xl bg-[#FAF8F7] border border-stone-200/70 space-y-1"
              >
                <div className="flex items-center justify-between text-[10.5px]">
                  <span className="font-mono font-bold text-[#7A1C30]">{item.code}</span>
                  <span className="px-2 py-0.5 rounded-full bg-white border border-stone-200 text-stone-600 font-semibold">
                    {item.count}x sewa
                  </span>
                </div>
                <p className="text-xs font-semibold text-stone-800 line-clamp-1">{item.name}</p>
                <p className="font-sans text-sm font-bold text-emerald-700 tabular-nums">
                  Rp{item.total.toLocaleString('id-ID')}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filter Bar */}
      <div className="bg-white p-3.5 rounded-2xl border border-stone-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center gap-3 text-xs no-print">
        <div className="relative flex-1 min-w-[180px]">
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari kode/nama kebaya, nama penyewa, atau catatan..."
            className="w-full pl-8 pr-3 py-2 rounded-xl border border-stone-200 outline-hidden focus:border-[#7A1C30]"
          />
        </div>

        <div className="flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5 text-stone-400 flex-shrink-0" />
          <select
            value={monthFilter}
            onChange={(e) => setMonthFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-stone-200 bg-white text-stone-700 font-medium outline-hidden focus:border-[#7A1C30] cursor-pointer"
          >
            <option value="ALL">Semua Bulan</option>
            {availableMonths.map((ym) => (
              <option key={ym} value={ym}>
                {formatMonthLabel(ym)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Records List: Mobile Cards + Desktop Table */}
      <div className="bg-white rounded-3xl border border-stone-200/80 shadow-xs overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <p className="font-serif text-lg font-bold text-stone-700">
              Belum ada catatan sewa di periode ini
            </p>
            <p className="text-xs text-stone-500">
              Klik <strong>Catat Kebaya Disewa</strong> untuk menambahkan kebaya yang sudah deal via WA.
            </p>
          </div>
        ) : (
          <>
            {/* Mobile Cards */}
            <div className="divide-y divide-stone-100 md:hidden">
              {filtered.map((item) => (
                <div key={item.id} className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-[10.5px]">
                        <span className="font-mono font-bold text-[#7A1C30] bg-[#FAF0F3] px-2 py-0.5 rounded-full">
                          {item.itemCode}
                        </span>
                        <span className="text-stone-400">{item.date}</span>
                      </div>
                      <p className="font-bold text-sm text-stone-900 mt-1">{item.itemName}</p>
                      <p className="text-[11px] text-stone-500">
                        Penyewa: <strong className="text-stone-700">{item.renterName || item.partyName}</strong>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteEntry(item.id)}
                      aria-label="Hapus catatan"
                      className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer no-print"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-stone-100 text-xs">
                    <span className="text-[11px] text-stone-500 truncate pr-2">
                      {item.extraDays > 0
                        ? `Katalog Rp${(item.basePrice || 0).toLocaleString('id-ID')} + ${item.extraDays} hr`
                        : item.note || `Paket ${standardDays} hari`}
                    </span>
                    <span className="font-sans font-bold text-sm text-emerald-700 tabular-nums whitespace-nowrap">
                      Rp{(item.amount || 0).toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="bg-[#FAF6F7] border-b border-[#ECD9DF] text-[10.5px] uppercase tracking-wider text-stone-500">
                  <tr>
                    <th className="py-3.5 px-4 text-center font-bold">Tanggal</th>
                    <th className="py-3.5 px-4 text-center font-bold">Koleksi Kebaya</th>
                    <th className="py-3.5 px-4 text-center font-bold">Penyewa</th>
                    <th className="py-3.5 px-4 text-center font-bold">Harga Katalog</th>
                    <th className="py-3.5 px-4 text-center font-bold">Tambahan</th>
                    <th className="py-3.5 px-4 text-center font-bold">Total Sewa</th>
                    <th className="py-3.5 px-4 text-center font-bold no-print">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {filtered.map((item) => (
                    <tr key={item.id} className="hover:bg-[#FDFBFC] transition-colors">
                      <td className="py-3.5 px-4 text-center text-stone-600 whitespace-nowrap tabular-nums">
                        {item.date}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-[10.5px] text-[#7A1C30] bg-[#FAF0F3] px-2 py-0.5 rounded-full flex-shrink-0">
                            {item.itemCode}
                          </span>
                          <div className="min-w-0">
                            <p className="font-bold text-stone-900 truncate max-w-[230px]">
                              {item.itemName}
                            </p>
                            {item.note && (
                              <p className="text-[10.5px] text-stone-400 truncate max-w-[230px]">
                                {item.note}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-center font-medium text-stone-700">
                        {item.renterName || item.partyName}
                      </td>
                      <td className="py-3.5 px-4 text-center font-sans text-stone-700 tabular-nums whitespace-nowrap">
                        Rp{(item.basePrice ?? item.amount ?? 0).toLocaleString('id-ID')}
                      </td>
                      <td className="py-3.5 px-4 text-center text-stone-500 tabular-nums whitespace-nowrap">
                        {item.extraDays > 0
                          ? `+${item.extraDays} hr (Rp${(item.extraFee || 0).toLocaleString('id-ID')})`
                          : '—'}
                      </td>
                      <td className="py-3.5 px-4 text-center font-sans font-bold text-emerald-700 tabular-nums whitespace-nowrap">
                        Rp{(item.amount || 0).toLocaleString('id-ID')}
                      </td>
                      <td className="py-3.5 px-4 text-center no-print">
                        <button
                          type="button"
                          onClick={() => onDeleteEntry(item.id)}
                          title="Hapus catatan sewa"
                          className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* Modal: Catat Kebaya Disewa (100% Pure Harga Katalog) */}
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 z-50 bg-stone-900/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-t-3xl sm:rounded-3xl max-w-md w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#ECD9DF]"
          >
            <div className="px-5 py-4 border-b border-stone-100 flex items-center justify-between">
              <div>
                <h3 className="font-serif text-xl font-bold text-stone-900">
                  Catat Kebaya Disewa
                </h3>
                <p className="text-[11px] text-stone-500">
                  Harga ditarik otomatis dari Katalog Kebaya
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
              {/* Select Kebaya from Catalog */}
              <div>
                <label className="font-semibold text-stone-700 block mb-1.5">
                  Pilih Kebaya dari Katalog *
                </label>
                <select
                  required
                  value={selectedKebayaId}
                  onChange={(e) => setSelectedKebayaId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white focus:border-[#7A1C30] outline-hidden"
                >
                  <option value="">-- Pilih koleksi kebaya --</option>
                  {kebayas.map((k) => (
                    <option key={k.id} value={k.id}>
                      [{k.code || k.id}] {k.name} —{' '}
                      {(k.rentalPrice || 0) > 0
                        ? `Rp${k.rentalPrice.toLocaleString('id-ID')}`
                        : 'Harga belum diatur'}
                    </option>
                  ))}
                </select>
              </div>

              {/* Auto-pulled Catalog Price Box (Read-only Pure) */}
              {selectedKebaya && (
                basePrice > 0 ? (
                  <div className="p-3.5 rounded-2xl bg-[#FAF6F7] border border-[#ECD9DF] space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-stone-600">
                        Harga Katalog (Paket {standardDays} hari)
                      </span>
                      <strong className="font-sans text-sm font-bold text-stone-900 tabular-nums">
                        Rp{basePrice.toLocaleString('id-ID')}
                      </strong>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-rose-200/50">
                      <div>
                        <span className="text-[11px] font-semibold text-stone-700 block">
                          Tambahan Hari (Opsional)
                        </span>
                        <span className="text-[10px] text-stone-400">
                          +Rp{extraRate.toLocaleString('id-ID')} / hari
                        </span>
                      </div>
                      <div className="inline-flex items-center gap-2 bg-white rounded-full border border-stone-200 px-2 py-1">
                        <button
                          type="button"
                          onClick={() => setExtraDays((d) => Math.max(0, d - 1))}
                          className="w-6 h-6 rounded-full hover:bg-stone-100 font-bold text-stone-700 cursor-pointer"
                        >
                          -
                        </button>
                        <span className="font-sans font-bold text-stone-900 w-5 text-center tabular-nums">
                          {extraDays}
                        </span>
                        <button
                          type="button"
                          onClick={() => setExtraDays((d) => d + 1)}
                          className="w-6 h-6 rounded-full hover:bg-stone-100 font-bold text-stone-700 cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-rose-200/70">
                      <span className="text-xs font-bold text-[#7A1C30]">
                        Total Masuk Laporan
                      </span>
                      <strong className="font-sans text-base font-bold text-emerald-700 tabular-nums">
                        Rp{computedTotal.toLocaleString('id-ID')}
                      </strong>
                    </div>
                  </div>
                ) : (
                  <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-2 text-amber-900">
                    <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div className="space-y-1.5">
                      <p className="font-semibold">Harga kebaya ini belum diatur di Katalog.</p>
                      <p className="text-[11px] text-amber-800/90">
                        Karena laporan keuangan menarik harga pure dari katalog, silakan isi harga sewanya dulu di menu Katalog Kebaya.
                      </p>
                      {onNavigateCatalog && (
                        <button
                          type="button"
                          onClick={() => {
                            closeModal();
                            onNavigateCatalog();
                          }}
                          className="px-3 py-1 rounded-full bg-white border border-amber-300 text-[11px] font-semibold text-amber-900 cursor-pointer"
                        >
                          Buka Katalog Kebaya &rarr;
                        </button>
                      )}
                    </div>
                  </div>
                )
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-stone-700 block mb-1.5">
                    Nama Penyewa (WA) *
                  </label>
                  <input
                    type="text"
                    required
                    value={renterName}
                    onChange={(e) => setRenterName(e.target.value)}
                    placeholder="Contoh: Kak Rina"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-[#7A1C30] outline-hidden"
                  />
                </div>
                <div>
                  <label className="font-semibold text-stone-700 block mb-1.5">
                    Tanggal Sewa *
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-[#7A1C30] outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-stone-700 block mb-1.5">
                  Catatan Singkat (Opsional)
                </label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Contoh: Deal via Admin Fast 1 — Lunas"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-[#7A1C30] outline-hidden"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={!selectedKebaya || basePrice <= 0}
                  className="px-5 py-2.5 rounded-full bg-[#FAF0F3] hover:bg-[#F3DCE3] text-[#7A1C30] border border-[#E5C3CE] font-bold cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                >
                  Simpan ke Laporan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
