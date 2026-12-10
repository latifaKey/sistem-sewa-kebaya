import React, { useState } from 'react';
import {
  Edit2,
  Eye,
  ImagePlus,
  Plus,
  Search,
  Star,
  Trash2,
  X
} from 'lucide-react';
import { CATEGORIES } from '../../data/kebayaData';

const DEFAULT_FALLBACK_IMAGE = '/images/qatalog/jbq_02_minang_maroon_couple_studio.jpg';

const EMPTY_FORM = {
  code: '',
  name: '',
  category: 'Adat Minang',
  color: '',
  price: '0',
  deposit: '200000',
  bust: '96',
  waist: '76',
  hips: '98',
  description: '',
  includedText: '1 Set Busana Utama, Rok Songket / Bawahan, Selendang, Perawatan Terima Bersih Studio',
  images: []
};

export function KebayaCatalogAdmin({
  kebayas,
  onToggleStatus,
  onAddKebaya,
  onUpdateKebaya,
  onDeleteKebaya,
  onQuickRecordRental
}) {
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('Semua Koleksi');

  // Detail modal state
  const [detailKebayaId, setDetailKebayaId] = useState(null);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  // Add / Edit modal state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingKebayaId, setEditingKebayaId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const detailKebaya = detailKebayaId
    ? kebayas.find((k) => k.id === detailKebayaId) || null
    : null;

  const filtered = kebayas.filter((k) => {
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      k.name.toLowerCase().includes(q) ||
      (k.code || k.id).toLowerCase().includes(q) ||
      (k.color || '').toLowerCase().includes(q);
    const matchCat = selectedCat === 'Semua Koleksi' || k.category === selectedCat;
    return matchSearch && matchCat;
  });

  const openAddModal = () => {
    const nextNum = String(kebayas.length + 1).padStart(2, '0');
    setEditingKebayaId(null);
    setForm({
      ...EMPTY_FORM,
      code: `JBQ-${nextNum}`
    });
    setIsFormModalOpen(true);
  };

  const openEditModal = (k) => {
    setDetailKebayaId(null);
    setEditingKebayaId(k.id);
    setForm({
      code: k.code || k.id,
      name: k.name || '',
      category: k.category || 'Adat Minang',
      color: k.color || '',
      price: String(k.rentalPrice ?? 390000),
      deposit: String(k.deposit ?? 150000),
      bust: String(k.measurements?.bust ?? 98),
      waist: String(k.measurements?.waist ?? 76),
      hips: String(k.measurements?.hips ?? 100),
      description: k.description || '',
      includedText: Array.isArray(k.includedItems) ? k.includedItems.join(', ') : '',
      images: Array.isArray(k.images) ? [...k.images] : []
    });
    setIsFormModalOpen(true);
  };

  const openDetailModal = (k) => {
    setDetailKebayaId(k.id);
    setActivePhotoIdx(0);
  };

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setForm((prev) => ({
            ...prev,
            images: [...prev.images, reader.result]
          }));
        }
      };
      reader.readAsDataURL(file);
    });

    // Allow re-selecting the same file later if removed
    e.target.value = '';
  };

  const handleSetMainPhoto = (index) => {
    setForm((prev) => {
      if (index <= 0 || index >= prev.images.length) return prev;
      const next = [...prev.images];
      const [chosen] = next.splice(index, 1);
      return { ...prev, images: [chosen, ...next] };
    });
  };

  const handleRemovePhoto = (index) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, idx) => idx !== index)
    }));
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.code.trim()) return;

    const cleanImages = form.images.length > 0 ? form.images : [DEFAULT_FALLBACK_IMAGE];
    const parsedIncludes = form.includedText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (editingKebayaId && onUpdateKebaya) {
      const existing = kebayas.find((k) => k.id === editingKebayaId);
      const updated = {
        ...(existing || {}),
        id: editingKebayaId,
        code: form.code.trim().toUpperCase(),
        name: form.name.trim(),
        brand: 'Jahitbaju Qatalog',
        category: form.category,
        color: form.color.trim() || 'Custom',
        rentalPrice: parseInt(form.price, 10) || 350000,
        deposit: parseInt(form.deposit, 10) || 150000,
        measurements: {
          ...(existing?.measurements || { armLength: 56, armpit: 44, wrist: 18 }),
          bust: parseInt(form.bust, 10) || 98,
          waist: parseInt(form.waist, 10) || 76,
          hips: parseInt(form.hips, 10) || 100
        },
        images: cleanImages,
        description:
          form.description.trim() ||
          `Koleksi kebaya ${form.name.trim()} warna ${form.color.trim() || 'eksklusif'} dari Jahitbaju Qatalog.`,
        includedItems:
          parsedIncludes.length > 0
            ? parsedIncludes
            : ['Kebaya Atasan', 'Selendang / Tile', 'Rok Songket / Batik']
      };
      onUpdateKebaya(updated);
    } else {
      const newCode = form.code.trim().toUpperCase();
      const newK = {
        id: newCode,
        code: newCode,
        name: form.name.trim(),
        brand: 'Jahitbaju Qatalog',
        category: form.category,
        color: form.color.trim() || 'Custom',
        rentalPrice: parseInt(form.price, 10) || 350000,
        deposit: parseInt(form.deposit, 10) || 150000,
        additionalDayPrice: 50000,
        rentalDurationDays: 3,
        status: 'Available',
        timesRented: 0,
        measurements: {
          bust: parseInt(form.bust, 10) || 98,
          waist: parseInt(form.waist, 10) || 76,
          hips: parseInt(form.hips, 10) || 100,
          armLength: 56,
          armpit: 44,
          wrist: 18
        },
        images: cleanImages,
        description:
          form.description.trim() ||
          `Koleksi kebaya ${form.name.trim()} warna ${form.color.trim() || 'eksklusif'} dari Jahitbaju Qatalog.`,
        includedItems:
          parsedIncludes.length > 0
            ? parsedIncludes
            : ['Kebaya Atasan', 'Selendang / Tile', 'Rok Songket / Batik'],
        bookedDates: []
      };
      onAddKebaya(newK);
    }

    setIsFormModalOpen(false);
    setEditingKebayaId(null);
  };

  const handleDelete = (k) => {
    if (!onDeleteKebaya) return;
    if (window.confirm(`Yakin ingin menghapus koleksi "${k.name} (${k.code || k.id})" dari katalog?`)) {
      onDeleteKebaya(k.id);
      if (detailKebayaId === k.id) setDetailKebayaId(null);
    }
  };

  const categoryOptions = CATEGORIES.filter((c) => c !== 'Semua Koleksi');

  return (
    <div className="p-4 sm:p-8 space-y-5 sm:space-y-6">

      {/* Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
            Katalog Kebaya
          </h2>
          <p className="text-xs text-stone-500 mt-0.5">
            {kebayas.length} kebaya terdaftar — klik kartu atau tombol Detail untuk lihat galeri, edit, atau hapus
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="px-5 py-2.5 rounded-full btn-glass-primary text-xs font-bold uppercase tracking-wider shadow-md flex items-center justify-center gap-2 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Kebaya</span>
        </button>
      </div>

      {/* Filter Row */}
      <div className="bg-white p-3.5 rounded-2xl border border-stone-200 shadow-xs flex flex-wrap items-center gap-3 text-xs">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama, kode, atau warna..."
            className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-stone-200 outline-hidden focus:border-[#7A1C30]"
          />
        </div>

        <select
          value={selectedCat}
          onChange={(e) => setSelectedCat(e.target.value)}
          className="p-1.5 rounded-lg border border-stone-200 bg-white outline-hidden focus:border-[#7A1C30]"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Grid of Kebaya Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filtered.map((k) => {
          const isMaint = k.status === 'Maintenance';
          const photoCount = Array.isArray(k.images) ? k.images.length : 0;

          return (
            <div
              key={k.id}
              className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Clickable Photo */}
                <div
                  onClick={() => openDetailModal(k)}
                  className="relative aspect-4/3 overflow-hidden bg-stone-100 cursor-pointer group"
                >
                  <img
                    src={k.images?.[0] || DEFAULT_FALLBACK_IMAGE}
                    alt={k.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />

                  {photoCount > 1 && (
                    <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-full text-[9.5px] font-bold bg-stone-900/65 text-white backdrop-blur-xs">
                      {photoCount} foto
                    </span>
                  )}

                  <div className="absolute top-2.5 right-2.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleStatus(k.id);
                      }}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-medium uppercase tracking-widest bg-white/85 backdrop-blur-md border border-white/60 shadow-2xs transition-all hover:bg-white cursor-pointer ${
                        isMaint ? 'text-amber-800' : 'text-stone-700'
                      }`}
                      title="Klik untuk ubah status Available / Maintenance"
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${isMaint ? 'bg-amber-500' : 'bg-emerald-500/80'}`} />
                      {k.status}
                    </button>
                  </div>
                </div>

                {/* Card Body */}
                <div
                  onClick={() => openDetailModal(k)}
                  className="p-4 space-y-1.5 cursor-pointer"
                >
                  <div className="flex justify-between items-center text-[10px] text-stone-400">
                    <span className="font-mono font-bold text-[#7A1C30]">{k.code || k.id}</span>
                    <span>{k.timesRented || 0}x disewa</span>
                  </div>

                  <h4 className="font-serif font-bold text-base text-stone-900 line-clamp-1">
                    {k.name}
                  </h4>

                  <p className="text-[11px] text-stone-500 truncate">
                    {k.category} &bull; {k.color} &bull; LD {k.measurements?.bust ?? 96} cm
                  </p>
                </div>
              </div>

              {/* Price & Quick Actions */}
              <div className="p-4 pt-0">
                <div className="border-t border-stone-100 pt-3 flex items-center justify-between gap-2">
                  <p className="font-bold text-sm text-[#7A1C30] tabular-nums">
                    {(k.rentalPrice || 0) > 0 ? (
                      <>
                        Rp{(k.rentalPrice || 0).toLocaleString('id-ID')}
                        <span className="text-[10px] text-stone-400 font-normal"> /3hr</span>
                      </>
                    ) : (
                      <span className="text-xs font-semibold text-stone-500">Tanya Admin (Edit harga)</span>
                    )}
                  </p>

                  <div className="flex items-center gap-1.5">
                    {onQuickRecordRental && (
                      <button
                        type="button"
                        onClick={() => onQuickRecordRental(k)}
                        title="Catat sewa kebaya ini ke Laporan Keuangan (harga otomatis dari katalog)"
                        className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-[11px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Catat Sewa</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => openDetailModal(k)}
                      className="px-2.5 py-1 rounded-lg bg-[#FAF0F3] hover:bg-[#F3DCE3] text-[#7A1C30] border border-[#E5C3CE] text-[11px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Eye className="w-3 h-3" />
                      <span>Detail</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* DETAIL KOLEKSI MODAL (Galeri Multi-Foto + Info Lengkap + Edit & Hapus) */}
      {detailKebaya && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-6 animate-fadeIn">
          <div className="relative bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto p-5 sm:p-7 shadow-2xl border border-rose-100 space-y-5">
            <button
              type="button"
              onClick={() => setDetailKebayaId(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-stone-100 flex items-center justify-center text-stone-500 hover:text-stone-900 transition-colors cursor-pointer"
              aria-label="Tutup detail"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
              {/* Left: Photo Gallery */}
              <div className="md:col-span-5 space-y-2.5">
                <div className="aspect-3/4 rounded-2xl overflow-hidden bg-stone-100 border border-stone-200">
                  <img
                    src={detailKebaya.images?.[activePhotoIdx] || detailKebaya.images?.[0] || DEFAULT_FALLBACK_IMAGE}
                    alt={detailKebaya.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {Array.isArray(detailKebaya.images) && detailKebaya.images.length > 1 && (
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {detailKebaya.images.map((imgSrc, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActivePhotoIdx(idx)}
                        className={`w-14 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 cursor-pointer transition-all ${
                          activePhotoIdx === idx
                            ? 'border-[#7A1C30] shadow-xs'
                            : 'border-stone-200 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={imgSrc} alt={`Foto ${idx + 1}`} className="w-full h-full object-cover object-top" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right: Details & Actions */}
              <div className="md:col-span-7 space-y-4 text-xs pr-0 sm:pr-6">
                <div>
                  <div className="flex items-center flex-wrap gap-2">
                    <span className="font-mono font-bold text-[#7A1C30] text-xs">{detailKebaya.code || detailKebaya.id}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      detailKebaya.status === 'Available'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-amber-50 text-amber-800 border border-amber-200'
                    }`}>
                      {detailKebaya.status}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-stone-100 text-stone-600">
                      {detailKebaya.category}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-stone-900 mt-1.5">
                    {detailKebaya.name}
                  </h3>
                  <p className="text-stone-500 mt-0.5">
                    Warna: <strong className="text-stone-800">{detailKebaya.color}</strong> &bull; Disewa {detailKebaya.timesRented || 0}x
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80">
                  <div>
                    <span className="text-[10.5px] text-stone-500 block">Harga Sewa / 3 Hari</span>
                    <strong className="font-serif text-xl text-[#7A1C30] tabular-nums">
                      Rp{(detailKebaya.rentalPrice || 0).toLocaleString('id-ID')}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[10.5px] text-stone-500 block">Deposit Jaminan</span>
                    <strong className="font-serif text-xl text-stone-900 tabular-nums">
                      Rp{(detailKebaya.deposit || 150000).toLocaleString('id-ID')}
                    </strong>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-stone-500 block">
                    Detail Ukuran
                  </span>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2 rounded-xl bg-stone-50 border border-stone-100">
                      <span className="text-[10px] text-stone-400 block">Lingkar Dada</span>
                      <strong className="text-stone-800">{detailKebaya.measurements?.bust ?? '-'} cm</strong>
                    </div>
                    <div className="p-2 rounded-xl bg-stone-50 border border-stone-100">
                      <span className="text-[10px] text-stone-400 block">Pinggang</span>
                      <strong className="text-stone-800">{detailKebaya.measurements?.waist ?? '-'} cm</strong>
                    </div>
                    <div className="p-2 rounded-xl bg-stone-50 border border-stone-100">
                      <span className="text-[10px] text-stone-400 block">Pinggul</span>
                      <strong className="text-stone-800">{detailKebaya.measurements?.hips ?? '-'} cm</strong>
                    </div>
                  </div>
                </div>

                {detailKebaya.description && (
                  <div>
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-stone-500 block mb-1">
                      Deskripsi
                    </span>
                    <p className="text-stone-600 leading-relaxed">{detailKebaya.description}</p>
                  </div>
                )}

                {Array.isArray(detailKebaya.includedItems) && detailKebaya.includedItems.length > 0 && (
                  <div>
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-stone-500 block mb-1.5">
                      Paket Termasuk
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {detailKebaya.includedItems.map((it, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-full bg-rose-50/70 text-[#7A1C30] border border-rose-200/70 text-[10.5px] font-semibold"
                        >
                          {it}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Footer: Edit, Toggle Status, Delete */}
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-stone-200">
                  <button
                    type="button"
                    onClick={() => openEditModal(detailKebaya)}
                    className="px-4 py-2 rounded-full bg-[#FAF0F3] hover:bg-[#F3DCE3] text-[#7A1C30] border border-[#E5C3CE] font-semibold text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Edit Koleksi</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleStatus(detailKebaya.id)}
                    className="px-4 py-2 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-semibold text-xs transition-colors cursor-pointer"
                  >
                    {detailKebaya.status === 'Available' ? 'Set Maintenance' : 'Tandai Available'}
                  </button>

                  {onDeleteKebaya && (
                    <button
                      type="button"
                      onClick={() => handleDelete(detailKebaya)}
                      className="px-3.5 py-2 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-semibold text-xs inline-flex items-center gap-1 ml-auto transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAMBAH / EDIT KOLEKSI MODAL (Multi-Foto Upload + Lengkap) */}
      {isFormModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-6 animate-fadeIn">
          <div className="relative bg-white rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto p-5 sm:p-6 shadow-2xl border border-rose-100">
            <button
              type="button"
              onClick={() => setIsFormModalOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-500 hover:text-stone-900 cursor-pointer"
              aria-label="Tutup form"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="font-serif text-xl font-bold text-stone-900 mb-1 pr-8">
              {editingKebayaId ? 'Edit Koleksi Kebaya' : 'Tambah Koleksi Kebaya Baru'}
            </h3>
            <p className="text-[11px] text-stone-500 mb-4">
              Lengkapi foto galeri, ukuran tubuh, harga sewa, dan deskripsi untuk tampil di katalog publik &amp; admin.
            </p>

            <form onSubmit={handleSubmitForm} className="space-y-3.5 text-xs">
              {/* Multi-Photo Upload Section */}
              <div className="p-3.5 rounded-2xl bg-stone-50 border border-dashed border-[#DEC7CE] space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="font-bold text-stone-800 block">
                      Foto Koleksi Kebaya ({form.images.length} foto)
                    </span>
                    <span className="text-[10.5px] text-stone-500">
                      Bisa pilih beberapa foto sekaligus. Klik bintang untuk jadikan foto utama.
                    </span>
                  </div>
                  <label className="px-3 py-1.5 rounded-full bg-[#FAF0F3] hover:bg-[#F3DCE3] text-[#7A1C30] border border-[#E5C3CE] font-bold text-[11px] inline-flex items-center gap-1.5 cursor-pointer flex-shrink-0">
                    <ImagePlus className="w-3.5 h-3.5" />
                    <span>Upload Foto</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {form.images.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 pt-1">
                    {form.images.map((imgSrc, idx) => (
                      <div
                        key={idx}
                        className={`relative aspect-3/4 rounded-xl overflow-hidden border-2 bg-white ${
                          idx === 0 ? 'border-[#7A1C30]' : 'border-stone-200'
                        }`}
                      >
                        <img src={imgSrc} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover object-top" />
                        {idx === 0 ? (
                          <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded-md bg-[#7A1C30] text-white text-[9px] font-bold">
                            Utama
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleSetMainPhoto(idx)}
                            title="Jadikan foto utama"
                            className="absolute bottom-1 left-1 p-1 rounded-md bg-white/90 text-amber-600 hover:bg-white shadow-xs cursor-pointer"
                          >
                            <Star className="w-3 h-3" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleRemovePhoto(idx)}
                          title="Hapus foto"
                          className="absolute top-1 right-1 p-1 rounded-full bg-stone-900/70 text-white hover:bg-rose-600 cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-stone-600 font-semibold block mb-1">Kode Kebaya *</label>
                  <input
                    type="text"
                    required
                    value={form.code}
                    onChange={(e) => setForm({ ...form, code: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-stone-200 font-mono font-bold outline-hidden focus:border-[#7A1C30]"
                  />
                </div>
                <div>
                  <label className="text-stone-600 font-semibold block mb-1">Kategori</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-stone-200 bg-white outline-hidden focus:border-[#7A1C30]"
                  >
                    {categoryOptions.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-stone-600 font-semibold block mb-1">Nama Model Kebaya *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Royal Peplum Emerald"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-stone-200 outline-hidden focus:border-[#7A1C30]"
                  />
                </div>
                <div>
                  <label className="text-stone-600 font-semibold block mb-1">Warna</label>
                  <input
                    type="text"
                    placeholder="Contoh: Rose Gold / Burgundy"
                    value={form.color}
                    onChange={(e) => setForm({ ...form, color: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-stone-200 outline-hidden focus:border-[#7A1C30]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-stone-600 font-semibold block mb-1">Harga Sewa / 3hr (Rp)</label>
                  <input
                    type="number"
                    min={0}
                    step={10000}
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-stone-200 font-bold outline-hidden focus:border-[#7A1C30]"
                  />
                </div>
                <div>
                  <label className="text-stone-600 font-semibold block mb-1">Deposit Jaminan (Rp)</label>
                  <input
                    type="number"
                    min={0}
                    step={10000}
                    value={form.deposit}
                    onChange={(e) => setForm({ ...form, deposit: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-stone-200 font-bold outline-hidden focus:border-[#7A1C30]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="text-stone-600 font-semibold block mb-1">LD (cm)</label>
                  <input
                    type="number"
                    value={form.bust}
                    onChange={(e) => setForm({ ...form, bust: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-stone-200 outline-hidden focus:border-[#7A1C30]"
                  />
                </div>
                <div>
                  <label className="text-stone-600 font-semibold block mb-1">Pinggang (cm)</label>
                  <input
                    type="number"
                    value={form.waist}
                    onChange={(e) => setForm({ ...form, waist: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-stone-200 outline-hidden focus:border-[#7A1C30]"
                  />
                </div>
                <div>
                  <label className="text-stone-600 font-semibold block mb-1">Pinggul (cm)</label>
                  <input
                    type="number"
                    value={form.hips}
                    onChange={(e) => setForm({ ...form, hips: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-stone-200 outline-hidden focus:border-[#7A1C30]"
                  />
                </div>
              </div>

              <div>
                <label className="text-stone-600 font-semibold block mb-1">Paket Termasuk (pisahkan koma)</label>
                <input
                  type="text"
                  value={form.includedText}
                  onChange={(e) => setForm({ ...form, includedText: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-stone-200 outline-hidden focus:border-[#7A1C30]"
                />
              </div>

              <div>
                <label className="text-stone-600 font-semibold block mb-1">Deskripsi Singkat</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Ceritakan bahan brokat, detail payet, atau rekomendasi acara..."
                  className="w-full p-2.5 rounded-xl border border-stone-200 outline-hidden focus:border-[#7A1C30]"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-full btn-glass-primary font-bold text-xs uppercase cursor-pointer"
                >
                  {editingKebayaId ? 'Simpan Perubahan' : 'Simpan Kebaya'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsFormModalOpen(false)}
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
