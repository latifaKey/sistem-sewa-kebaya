import React, { useMemo, useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Plus,
  Search,
  Trash2,
  Printer,
  X,
  ArrowDownLeft,
  ArrowUpRight,
  Info
} from 'lucide-react';

const INCOME_CATEGORIES = ['Sewa Busana', 'Jahit Custom', 'Fitting / Resize', 'Lainnya'];
const EXPENSE_CATEGORIES = [
  'Laundry & Dry Clean',
  'Bahan & Payet',
  'Ongkos Jahit',
  'Operasional Studio',
  'Lainnya'
];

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
  onAddEntry,
  onDeleteEntry
}) {
  const [search, setSearch] = useState('');
  const [kindFilter, setKindFilter] = useState('ALL'); // ALL | income | expense
  const [monthFilter, setMonthFilter] = useState('ALL');
  const [modalKind, setModalKind] = useState(null); // null | 'income' | 'expense'

  // Form state for manual record modal
  const [date, setDate] = useState(() => getTodayYmd());
  const [category, setCategory] = useState('Sewa Busana');
  const [selectedKebayaId, setSelectedKebayaId] = useState('');
  const [itemName, setItemName] = useState('');
  const [partyName, setPartyName] = useState('');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');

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
      if (kindFilter !== 'ALL' && e.kind !== kindFilter) return false;
      if (monthFilter !== 'ALL' && !(e.date || '').startsWith(monthFilter)) return false;
      if (!q) return true;
      return (
        (e.itemName || '').toLowerCase().includes(q) ||
        (e.itemCode || '').toLowerCase().includes(q) ||
        (e.partyName || '').toLowerCase().includes(q) ||
        (e.category || '').toLowerCase().includes(q) ||
        (e.note || '').toLowerCase().includes(q)
      );
    });
  }, [entries, kindFilter, monthFilter, search]);

  const totalIncome = filtered
    .filter((e) => e.kind === 'income')
    .reduce((sum, e) => sum + (e.amount || 0), 0);
  const totalExpense = filtered
    .filter((e) => e.kind === 'expense')
    .reduce((sum, e) => sum + (e.amount || 0), 0);
  const netProfit = totalIncome - totalExpense;

  const openRecordModal = (kind) => {
    setModalKind(kind);
    setDate(getTodayYmd());
    setCategory(kind === 'income' ? 'Sewa Busana' : 'Laundry & Dry Clean');
    setSelectedKebayaId('');
    setItemName('');
    setPartyName('');
    setAmount('');
    setNote('');
  };

  const handleSelectCatalogKebaya = (nextId) => {
    setSelectedKebayaId(nextId);
    const chosen = kebayas.find((k) => k.id === nextId);
    if (chosen) {
      setItemName(chosen.name);
      if (chosen.rentalPrice > 0) {
        setAmount(String(chosen.rentalPrice));
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const numericAmount = parseInt(String(amount).replace(/[^0-9]/g, ''), 10) || 0;
    if (!itemName.trim() || numericAmount <= 0) return;

    const chosenKebaya = kebayas.find((k) => k.id === selectedKebayaId);

    onAddEntry({
      id: `FIN-${Date.now().toString().slice(-5)}`,
      date,
      kind: modalKind,
      category,
      itemCode: chosenKebaya ? chosenKebaya.code || chosenKebaya.id : '-',
      itemName: itemName.trim(),
      partyName: partyName.trim() || (modalKind === 'income' ? 'Pelanggan WA' : 'Operasional'),
      amount: numericAmount,
      note: note.trim()
    });

    setModalKind(null);
  };

  return (
    <div className="p-4 sm:p-8 space-y-5 sm:space-y-6 max-w-6xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
            Laporan Keuangan Studio
          </h2>
          <p className="text-xs text-stone-500 mt-0.5">
            Pencatatan internal pemasukan sewa/jahit &amp; pengeluaran operasional {studioConfig?.name || 'studio'} (terpisah dari web publik).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 no-print">
          <button
            type="button"
            onClick={() => openRecordModal('income')}
            className="px-4 py-2.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Plus className="w-3.5 h-3.5 text-emerald-700" />
            <span>Catat Pemasukan</span>
          </button>

          <button
            type="button"
            onClick={() => openRecordModal('expense')}
            className="px-4 py-2.5 rounded-full bg-[#FAF0F3] hover:bg-[#F3DCE3] text-[#7A1C30] border border-[#E5C3CE] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Catat Pengeluaran</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="px-3.5 py-2.5 rounded-full bg-white hover:bg-stone-50 text-stone-700 border border-stone-200 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Cetak</span>
          </button>
        </div>
      </div>

      {/* Info Banner explaining decoupled design */}
      <div className="p-3.5 rounded-2xl bg-[#FAF6F7] border border-rose-100 flex items-start gap-2.5 text-xs text-stone-600 no-print">
        <Info className="w-4 h-4 text-[#7A1C30] flex-shrink-0 mt-0.5" />
        <p>
          Laporan ini bersifat <strong>pencatatan internal admin</strong> (tidak memengaruhi tampilan web luar). Saat mencatat pemasukan sewa, Anda dapat memilih produk dari katalog agar harga sewanya muncul otomatis dan tetap bisa disesuaikan dengan harga deal WA.
        </p>
      </div>

      {/* 3-Card Financial KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-stone-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
              Total Pemasukan
            </span>
            <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </span>
          </div>
          <p className="font-sans text-2xl sm:text-3xl font-bold text-emerald-700 tabular-nums">
            Rp{totalIncome.toLocaleString('id-ID')}
          </p>
          <p className="text-[11px] text-stone-500 mt-1">
            {filtered.filter((e) => e.kind === 'income').length} transaksi masuk ({formatMonthLabel(monthFilter)})
          </p>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-stone-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
              Total Pengeluaran
            </span>
            <span className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <TrendingDown className="w-4 h-4" />
            </span>
          </div>
          <p className="font-sans text-2xl sm:text-3xl font-bold text-amber-800 tabular-nums">
            Rp{totalExpense.toLocaleString('id-ID')}
          </p>
          <p className="text-[11px] text-stone-500 mt-1">
            {filtered.filter((e) => e.kind === 'expense').length} catatan beban operasional
          </p>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-stone-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
              Laba Bersih
            </span>
            <span className="w-8 h-8 rounded-xl bg-rose-50 text-[#7A1C30] flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </span>
          </div>
          <p
            className={`font-sans text-2xl sm:text-3xl font-bold tabular-nums ${
              netProfit >= 0 ? 'text-stone-900' : 'text-red-700'
            }`}
          >
            {netProfit < 0 ? '-' : ''}Rp{Math.abs(netProfit).toLocaleString('id-ID')}
          </p>
          <p className="text-[11px] text-stone-500 mt-1">
            Pemasukan dikurangi pengeluaran
          </p>
        </div>
      </div>

      {/* Filters Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 no-print">
        <div className="bg-white p-2.5 rounded-2xl border border-stone-200 shadow-xs flex-1 max-w-md relative">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama pelanggan, busana, kode, atau catatan..."
            className="w-full pl-9 pr-3 py-1 text-xs outline-hidden"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <select
            value={monthFilter}
            onChange={(e) => setMonthFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-stone-200 bg-white text-xs font-medium text-stone-700 outline-hidden focus:border-[#7A1C30]"
          >
            <option value="ALL">Semua Bulan</option>
            {availableMonths.map((ym) => (
              <option key={ym} value={ym}>
                {formatMonthLabel(ym)}
              </option>
            ))}
          </select>

          {[
            { id: 'ALL', label: 'Semua' },
            { id: 'income', label: 'Pemasukan' },
            { id: 'expense', label: 'Pengeluaran' }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setKindFilter(tab.id)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                kindFilter === tab.id
                  ? 'bg-[#FAF0F3] text-[#7A1C30] border-[#E5C3CE]'
                  : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Stacked Cards */}
      <div className="md:hidden space-y-3">
        {filtered.map((item) => {
          const isIncome = item.kind === 'income';
          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-stone-200/80 shadow-xs p-4 space-y-2 text-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center flex-wrap gap-1.5">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-bold border ${
                        isIncome
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-amber-50 text-amber-800 border-amber-200'
                      }`}
                    >
                      {isIncome ? <ArrowDownLeft className="w-2.5 h-2.5" /> : <ArrowUpRight className="w-2.5 h-2.5" />}
                      {item.category}
                    </span>
                    {item.itemCode && item.itemCode !== '-' && (
                      <span className="font-mono text-[10px] font-bold text-[#7A1C30]">
                        {item.itemCode}
                      </span>
                    )}
                  </div>
                  <p className="font-bold text-stone-900 mt-1">{item.itemName}</p>
                  <p className="text-[11px] text-stone-500">
                    {item.partyName} &bull; {item.date}
                  </p>
                </div>
                <p
                  className={`font-sans font-bold text-sm tabular-nums whitespace-nowrap ${
                    isIncome ? 'text-emerald-700' : 'text-amber-800'
                  }`}
                >
                  {isIncome ? '+' : '-'}Rp{(item.amount || 0).toLocaleString('id-ID')}
                </p>
              </div>

              {(item.note || onDeleteEntry) && (
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-stone-100">
                  <span className="text-[11px] text-stone-400 truncate">{item.note || '-'}</span>
                  <button
                    type="button"
                    onClick={() => onDeleteEntry(item.id)}
                    className="px-2 py-1 rounded-lg bg-red-50 text-red-700 border border-red-200 text-[10.5px] font-semibold inline-flex items-center gap-1 cursor-pointer flex-shrink-0 no-print"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Hapus</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="bg-white rounded-2xl border border-stone-200 p-8 text-center text-xs text-stone-400">
            Belum ada catatan keuangan yang cocok.
          </div>
        )}
      </div>

      {/* Desktop Financial Table */}
      <div className="hidden md:block bg-white rounded-3xl border border-stone-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF6F7] text-stone-600 font-bold uppercase tracking-wider text-[10px] border-b border-rose-100">
              <tr>
                <th className="py-4 px-4 text-left">TANGGAL</th>
                <th className="py-4 px-3 text-center">KATEGORI</th>
                <th className="py-4 px-4 text-left">ITEM / KETERANGAN</th>
                <th className="py-4 px-4 text-left">PELANGGAN / PIHAK</th>
                <th className="py-4 px-4 text-right">NOMINAL</th>
                <th className="py-4 px-3 text-center no-print">AKSI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-stone-700">
              {filtered.map((item) => {
                const isIncome = item.kind === 'income';
                return (
                  <tr key={item.id} className="hover:bg-rose-50/35 transition-colors">
                    <td className="py-3.5 px-4 font-mono text-stone-600 whitespace-nowrap">
                      {item.date}
                    </td>
                    <td className="py-3.5 px-3 text-center whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                          isIncome
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : 'bg-amber-50 text-amber-800 border-amber-200'
                        }`}
                      >
                        {isIncome ? <ArrowDownLeft className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />}
                        {item.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5">
                        {item.itemCode && item.itemCode !== '-' && (
                          <span className="font-mono text-[10.5px] font-bold text-[#7A1C30]">
                            {item.itemCode}
                          </span>
                        )}
                        <span className="font-bold text-stone-900">{item.itemName}</span>
                      </div>
                      {item.note && (
                        <span className="text-[10.5px] text-stone-400 block">{item.note}</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-stone-700">{item.partyName}</td>
                    <td
                      className={`py-3.5 px-4 text-right font-sans font-bold tabular-nums whitespace-nowrap ${
                        isIncome ? 'text-emerald-700' : 'text-amber-800'
                      }`}
                    >
                      {isIncome ? '+' : '-'}Rp{(item.amount || 0).toLocaleString('id-ID')}
                    </td>
                    <td className="py-3.5 px-3 text-center no-print">
                      <button
                        type="button"
                        onClick={() => onDeleteEntry(item.id)}
                        className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                        title="Hapus catatan"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-stone-400">
                    Belum ada catatan keuangan untuk filter ini.
                  </td>
                </tr>
              )}
            </tbody>
            <tfoot className="bg-stone-50/90 border-t border-stone-200 text-xs">
              <tr>
                <td colSpan={4} className="py-3.5 px-4 font-bold text-stone-700">
                  Ringkasan ({filtered.length} catatan ditampilkan) &bull; Masuk: Rp{totalIncome.toLocaleString('id-ID')} &bull; Keluar: Rp{totalExpense.toLocaleString('id-ID')}
                </td>
                <td
                  className={`py-3.5 px-4 text-right font-sans font-bold tabular-nums whitespace-nowrap ${
                    netProfit >= 0 ? 'text-emerald-700' : 'text-red-700'
                  }`}
                >
                  Saldo: {netProfit < 0 ? '-' : ''}Rp{Math.abs(netProfit).toLocaleString('id-ID')}
                </td>
                <td className="no-print" />
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Add Income / Expense Modal */}
      {modalKind && (
        <div
          onClick={() => setModalKind(null)}
          className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn no-print"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-md w-full max-h-[92vh] overflow-y-auto p-6 shadow-2xl border border-rose-100 relative"
          >
            <button
              type="button"
              onClick={() => setModalKind(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-500 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="font-serif text-xl font-bold text-stone-900 mb-1">
              {modalKind === 'income' ? 'Catat Pemasukan Sewa / Jahit' : 'Catat Pengeluaran Studio'}
            </h3>
            <p className="text-[11px] text-stone-500 mb-4">
              {modalKind === 'income'
                ? 'Pilih produk dari katalog (opsional) agar harga sewanya otomatis terisi.'
                : 'Catat biaya operasional, laundry, bahan payet, atau ongkos jahit.'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-stone-700 font-semibold block mb-1">Tanggal *</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-stone-200 outline-hidden focus:border-[#7A1C30]"
                  />
                </div>
                <div>
                  <label className="text-stone-700 font-semibold block mb-1">Kategori *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-stone-200 bg-white outline-hidden focus:border-[#7A1C30]"
                  >
                    {(modalKind === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES).map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {modalKind === 'income' && kebayas.length > 0 && (
                <div>
                  <label className="text-stone-700 font-semibold block mb-1">
                    Ambil dari Katalog (Opsional)
                  </label>
                  <select
                    value={selectedKebayaId}
                    onChange={(e) => handleSelectCatalogKebaya(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-stone-200 bg-white outline-hidden focus:border-[#7A1C30]"
                  >
                    <option value="">-- Tulis manual / Jahit Custom --</option>
                    {kebayas.map((k) => (
                      <option key={k.id} value={k.id}>
                        {k.code} — {k.name}
                        {k.rentalPrice > 0 ? ` (Rp${k.rentalPrice.toLocaleString('id-ID')})` : ''}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="text-stone-700 font-semibold block mb-1">
                  {modalKind === 'income' ? 'Nama Busana / Jasa *' : 'Keterangan Pengeluaran *'}
                </label>
                <input
                  type="text"
                  required
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  placeholder={
                    modalKind === 'income'
                      ? 'Contoh: Couple Adat Minang / Jahit Kebaya Wisuda'
                      : 'Contoh: Dry Clean 3 Set Busana Adat'
                  }
                  className="w-full p-2.5 rounded-xl border border-stone-200 outline-hidden focus:border-[#7A1C30]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-stone-700 font-semibold block mb-1">
                    {modalKind === 'income' ? 'Nama Pelanggan' : 'Pihak / Toko'}
                  </label>
                  <input
                    type="text"
                    value={partyName}
                    onChange={(e) => setPartyName(e.target.value)}
                    placeholder={modalKind === 'income' ? 'Nama penyewa' : 'Nama toko/laundry'}
                    className="w-full p-2.5 rounded-xl border border-stone-200 outline-hidden focus:border-[#7A1C30]"
                  />
                </div>
                <div>
                  <label className="text-stone-700 font-semibold block mb-1">Nominal (Rp) *</label>
                  <input
                    type="number"
                    required
                    min={1000}
                    step={5000}
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Contoh: 750000"
                    className="w-full p-2.5 rounded-xl border border-stone-200 font-bold outline-hidden focus:border-[#7A1C30]"
                  />
                </div>
              </div>

              <div>
                <label className="text-stone-700 font-semibold block mb-1">Catatan (Opsional)</label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Contoh: Deal via Admin Fast 1 — Lunas"
                  className="w-full p-2.5 rounded-xl border border-stone-200 outline-hidden focus:border-[#7A1C30]"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-full btn-glass-primary font-bold text-xs uppercase cursor-pointer"
                >
                  Simpan Catatan
                </button>
                <button
                  type="button"
                  onClick={() => setModalKind(null)}
                  className="px-4 py-3 rounded-full border border-stone-200 text-stone-600 hover:bg-stone-50 text-xs font-semibold cursor-pointer"
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
