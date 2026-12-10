import React, { useState } from 'react';
import {
  Globe,
  MapPin,
  ShieldCheck,
  FileText,
  CheckCircle2,
  RotateCcw,
  Plus,
  Trash2,
  Save,
  Sparkles
} from 'lucide-react';
import { STUDIO_CONFIG } from '../../data/studioData';

export function SettingsView({ studioConfig, onSaveConfig, onResetConfig }) {
  const [activeTab, setActiveTab] = useState('brand');
  const normalizeConfig = (cfg) => {
    const baseFacilities = Array.isArray(cfg?.facilities)
      ? cfg.facilities
      : STUDIO_CONFIG.facilities.map((item) => ({
          ...item,
          enabled: cfg?.policies?.[item.id] ?? item.enabled
        }));
    return { ...cfg, facilities: baseFacilities };
  };

  const [form, setForm] = useState(() => normalizeConfig(studioConfig));
  const [prevConfigRef, setPrevConfigRef] = useState(studioConfig);
  const [newTerm, setNewTerm] = useState('');
  const [newFacilityTitle, setNewFacilityTitle] = useState('');
  const [newFacilityDesc, setNewFacilityDesc] = useState('');
  const [editingFacilityId, setEditingFacilityId] = useState(null);
  const [savedBanner, setSavedBanner] = useState(false);

  if (prevConfigRef !== studioConfig) {
    setPrevConfigRef(studioConfig);
    setForm(normalizeConfig(studioConfig));
  }

  const hasChanges = JSON.stringify(form) !== JSON.stringify(normalizeConfig(studioConfig));

  const tabs = [
    { id: 'brand', label: 'Identitas & Tampilan Web', icon: Globe },
    { id: 'contact', label: 'Kontak & Lokasi', icon: MapPin },
    { id: 'rental', label: 'Aturan Sewa', icon: ShieldCheck },
    { id: 'terms', label: 'Panduan & Syarat', icon: FileText }
  ];

  const handleField = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleToggleFacility = (facilityId) => {
    setForm(prev => {
      const updatedFacilities = (prev.facilities || []).map(f =>
        f.id === facilityId ? { ...f, enabled: !f.enabled } : f
      );
      const updatedPolicies = { ...(prev.policies || {}) };
      const toggled = updatedFacilities.find(f => f.id === facilityId);
      if (toggled && Object.prototype.hasOwnProperty.call(updatedPolicies, facilityId)) {
        updatedPolicies[facilityId] = toggled.enabled;
      }
      return { ...prev, facilities: updatedFacilities, policies: updatedPolicies };
    });
  };

  const handleUpdateFacility = (facilityId, field, value) => {
    setForm(prev => ({
      ...prev,
      facilities: (prev.facilities || []).map(f =>
        f.id === facilityId ? { ...f, [field]: value } : f
      )
    }));
  };

  const handleAddFacility = () => {
    const title = newFacilityTitle.trim();
    if (!title) return;
    const desc = newFacilityDesc.trim() || 'Fasilitas layanan tambahan untuk pelanggan studio.';
    const created = {
      id: `fac-${Date.now()}`,
      title,
      desc,
      enabled: true
    };
    setForm(prev => ({
      ...prev,
      facilities: [...(prev.facilities || []), created]
    }));
    setNewFacilityTitle('');
    setNewFacilityDesc('');
  };

  const handleRemoveFacility = (facilityId) => {
    setForm(prev => ({
      ...prev,
      facilities: (prev.facilities || []).filter(f => f.id !== facilityId)
    }));
    if (editingFacilityId === facilityId) setEditingFacilityId(null);
  };

  const handleTermChange = (index, value) => {
    const updated = [...(form.terms || [])];
    updated[index] = value;
    handleField('terms', updated);
  };

  const handleAddTerm = () => {
    const trimmed = newTerm.trim();
    if (!trimmed) return;
    handleField('terms', [...(form.terms || []), trimmed]);
    setNewTerm('');
  };

  const handleRemoveTerm = (index) => {
    handleField('terms', (form.terms || []).filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanedWa = (form.whatsappNumber || '').replace(/[^0-9]/g, '');
    const cleanedWa2 = (form.whatsappNumber2 || '').replace(/[^0-9]/g, '');
    const normalized = {
      ...form,
      whatsappNumber: cleanedWa || STUDIO_CONFIG.whatsappNumber,
      whatsappNumber2: cleanedWa2 || STUDIO_CONFIG.whatsappNumber2,
      address: form.studio2 ? `${form.studio1} & ${form.studio2}` : form.studio1
    };
    onSaveConfig(normalized);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3500);
  };

  const handleReset = () => {
    onResetConfig();
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  const facilitiesList = form.facilities || [];

  return (
    <div className="p-4 sm:p-8 space-y-6 w-full">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
            Pengaturan Website &amp; Studio
          </h2>
          <p className="text-xs text-stone-500 mt-0.5">
            Kelola informasi brand, kontak WhatsApp Admin 1 &amp; 2, media sosial, lokasi studio, aturan sewa, serta panduan. Perubahan langsung tampil di website publik.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium text-stone-600 bg-white border border-stone-200 hover:border-[#7A1C30] hover:text-[#7A1C30] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Default</span>
        </button>
      </div>

      {/* Saved Confirmation Toast */}
      {savedBanner && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>Pengaturan berhasil disimpan dan langsung diperbarui ke tampilan website publik!</span>
        </div>
      )}

      {/* Horizontal Section Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                isActive
                  ? 'btn-glass-primary border-transparent shadow-xs'
                  : 'bg-white text-stone-600 border-stone-200 hover:border-[#7A1C30]/40 hover:text-[#7A1C30]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Form Container */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white p-5 sm:p-7 rounded-3xl border border-stone-200/80 shadow-2xs space-y-6 text-xs">

          {/* TAB 1: IDENTITAS & TAMPILAN WEB */}
          {activeTab === 'brand' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif font-bold text-lg text-stone-900">
                  Identitas Brand &amp; Halaman Depan
                </h3>
                <p className="text-[11px] text-stone-500 mt-0.5">
                  Teks di bawah ini akan tampil pada navbar, banner utama (Hero), dan footer website publik.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold text-stone-700 block mb-1.5">Nama Brand / Usaha</label>
                  <input
                    type="text"
                    value={form.name || ''}
                    onChange={(e) => handleField('name', e.target.value)}
                    placeholder="Contoh: Qatalog Kebaya Padang"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-[#7A1C30] outline-hidden"
                  />
                </div>
                <div>
                  <label className="font-semibold text-stone-700 block mb-1.5">Kota / Wilayah</label>
                  <input
                    type="text"
                    value={form.city || ''}
                    onChange={(e) => handleField('city', e.target.value)}
                    placeholder="Contoh: Padang, Sumatera Barat"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-[#7A1C30] outline-hidden"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="font-semibold text-stone-700 block mb-1.5">Tagline / Sub-Judul Website</label>
                  <input
                    type="text"
                    value={form.tagline || ''}
                    onChange={(e) => handleField('tagline', e.target.value)}
                    placeholder="Contoh: Sewa Pengantin, Adat Minang & Jahit Custom Padang"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-[#7A1C30] outline-hidden"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-stone-100 space-y-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A1C30] block">
                  Teks Banner Utama (Hero Section)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="font-semibold text-stone-700 block mb-1.5">Judul Baris 1</label>
                    <input
                      type="text"
                      value={form.heroTitle || ''}
                      onChange={(e) => handleField('heroTitle', e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-[#7A1C30] outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-stone-700 block mb-1.5">Kata Sorotan (Miring)</label>
                    <input
                      type="text"
                      value={form.heroHighlight || ''}
                      onChange={(e) => handleField('heroHighlight', e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-[#7A1C30] outline-hidden italic"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-stone-700 block mb-1.5">Lanjutan Judul</label>
                    <input
                      type="text"
                      value={form.heroTitleSuffix || ''}
                      onChange={(e) => handleField('heroTitleSuffix', e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-[#7A1C30] outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-stone-700 block mb-1.5">Deskripsi Singkat Banner</label>
                  <textarea
                    rows={3}
                    value={form.heroDesc || ''}
                    onChange={(e) => handleField('heroDesc', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-[#7A1C30] outline-hidden leading-relaxed"
                  />
                </div>

                {/* Live Mini Preview */}
                <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/70 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#7A1C30]">
                    <Sparkles className="w-3 h-3" />
                    <span>Pratinjau Tampilan Banner</span>
                  </div>
                  <p className="font-serif text-xl font-bold text-stone-900 leading-snug">
                    {form.heroTitle}{' '}
                    <span className="italic font-normal text-[#7A1C30]">{form.heroHighlight}</span>{' '}
                    {form.heroTitleSuffix}
                  </p>
                  <p className="text-[11px] text-stone-500 leading-relaxed">
                    {form.heroDesc}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: KONTAK & LOKASI STUDIO */}
          {activeTab === 'contact' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif font-bold text-lg text-stone-900">
                  Kontak, Media Sosial &amp; Lokasi Studio
                </h3>
                <p className="text-[11px] text-stone-500 mt-0.5">
                  Atur 2 nomor WhatsApp (Admin 1 &amp; Admin 2) yang langsung tampil pada tombol chat di halaman produk &amp; tombol WhatsApp melayang.
                </p>
              </div>

              {/* Admin 1 & Admin 2 WhatsApp Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200/80 space-y-3">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-emerald-800 block">
                    WhatsApp Admin 1 (Utama)
                  </span>
                  <div>
                    <label className="font-semibold text-stone-700 block mb-1">Label / Nama Admin 1</label>
                    <input
                      type="text"
                      value={form.admin1Name || 'Admin 1'}
                      onChange={(e) => handleField('admin1Name', e.target.value)}
                      placeholder="Admin 1"
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-white focus:border-[#7A1C30] outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-stone-700 block mb-1">Keterangan Peran</label>
                    <input
                      type="text"
                      value={form.admin1Role || ''}
                      onChange={(e) => handleField('admin1Role', e.target.value)}
                      placeholder="Pemesanan & Fitting Studio"
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-white focus:border-[#7A1C30] outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-stone-700 block mb-1">Nomor WhatsApp (628...)</label>
                    <input
                      type="text"
                      value={form.whatsappNumber || ''}
                      onChange={(e) => handleField('whatsappNumber', e.target.value)}
                      placeholder="6281312193765"
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-white focus:border-[#7A1C30] outline-hidden font-mono"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-stone-700 block mb-1">Format Tampilan Nomor</label>
                    <input
                      type="text"
                      value={form.whatsappDisplay || ''}
                      onChange={(e) => handleField('whatsappDisplay', e.target.value)}
                      placeholder="+62 813-1219-3765"
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-white focus:border-[#7A1C30] outline-hidden font-mono"
                    />
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200/80 space-y-3">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-emerald-800 block">
                    WhatsApp Admin 2
                  </span>
                  <div>
                    <label className="font-semibold text-stone-700 block mb-1">Label / Nama Admin 2</label>
                    <input
                      type="text"
                      value={form.admin2Name || 'Admin 2'}
                      onChange={(e) => handleField('admin2Name', e.target.value)}
                      placeholder="Admin 2"
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-white focus:border-[#7A1C30] outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-stone-700 block mb-1">Keterangan Peran</label>
                    <input
                      type="text"
                      value={form.admin2Role || ''}
                      onChange={(e) => handleField('admin2Role', e.target.value)}
                      placeholder="Sewa Luar Kota & Ekspedisi"
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-white focus:border-[#7A1C30] outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-stone-700 block mb-1">Nomor WhatsApp (628...)</label>
                    <input
                      type="text"
                      value={form.whatsappNumber2 || ''}
                      onChange={(e) => handleField('whatsappNumber2', e.target.value)}
                      placeholder="6285713003249"
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-white focus:border-[#7A1C30] outline-hidden font-mono"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-stone-700 block mb-1">Format Tampilan Nomor</label>
                    <input
                      type="text"
                      value={form.whatsappDisplay2 || ''}
                      onChange={(e) => handleField('whatsappDisplay2', e.target.value)}
                      placeholder="+62 857-1300-3249"
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-white focus:border-[#7A1C30] outline-hidden font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold text-stone-700 block mb-1.5">Username Instagram</label>
                  <input
                    type="text"
                    value={form.instagram || ''}
                    onChange={(e) => handleField('instagram', e.target.value)}
                    placeholder="@jahitbaju_qatalog"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-[#7A1C30] outline-hidden"
                  />
                </div>
                <div>
                  <label className="font-semibold text-stone-700 block mb-1.5">Link Profil Instagram</label>
                  <input
                    type="url"
                    value={form.instagramUrl || ''}
                    onChange={(e) => handleField('instagramUrl', e.target.value)}
                    placeholder="https://www.instagram.com/jahitbaju_qatalog"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-[#7A1C30] outline-hidden"
                  />
                </div>
                <div>
                  <label className="font-semibold text-stone-700 block mb-1.5">Username TikTok</label>
                  <input
                    type="text"
                    value={form.tiktok || ''}
                    onChange={(e) => handleField('tiktok', e.target.value)}
                    placeholder="@sewa_kebayapadang"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-[#7A1C30] outline-hidden"
                  />
                </div>
                <div>
                  <label className="font-semibold text-stone-700 block mb-1.5">Link Profil TikTok</label>
                  <input
                    type="url"
                    value={form.tiktokUrl || ''}
                    onChange={(e) => handleField('tiktokUrl', e.target.value)}
                    placeholder="https://www.tiktok.com/@sewa_kebayapadang"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-[#7A1C30] outline-hidden"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-stone-100 space-y-4">
                <div>
                  <label className="font-semibold text-stone-700 block mb-1.5">Alamat Studio 1 (Utama)</label>
                  <input
                    type="text"
                    value={form.studio1 || ''}
                    onChange={(e) => handleField('studio1', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-[#7A1C30] outline-hidden"
                  />
                </div>
                <div>
                  <label className="font-semibold text-stone-700 block mb-1.5">Alamat Studio 2 (Opsional)</label>
                  <input
                    type="text"
                    value={form.studio2 || ''}
                    onChange={(e) => handleField('studio2', e.target.value)}
                    placeholder="Kosongkan jika hanya 1 lokasi studio"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-[#7A1C30] outline-hidden"
                  />
                </div>
                <div>
                  <label className="font-semibold text-stone-700 block mb-1.5">Jam Operasional Fitting</label>
                  <input
                    type="text"
                    value={form.openingHours || ''}
                    onChange={(e) => handleField('openingHours', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-[#7A1C30] outline-hidden"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ATURAN SEWA & KEBIJAKAN */}
          {activeTab === 'rental' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif font-bold text-lg text-stone-900">
                  Aturan Sewa &amp; Fasilitas Layanan
                </h3>
                <p className="text-[11px] text-stone-500 mt-0.5">
                  Atur nominal DP standar, durasi sewa, serta aktif/nonaktifkan fasilitas layanan studio.
                </p>
              </div>

              {/* Aturan DP Keep (Pilih Persentase % atau Nominal Tetap Rp) */}
              <div className="p-4 rounded-2xl border border-stone-200/80 bg-stone-50/70 space-y-3 overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="min-w-0 flex-1">
                    <label className="font-bold text-stone-800 block text-xs">
                      Skema Uang Muka (DP Keep)
                    </label>
                    <p className="text-[11px] text-stone-500">
                      Pilih apakah DP dihitung berdasarkan persentase harga (misal 50%) atau nominal tetap (Rp).
                    </p>
                  </div>
                  <div className="inline-flex flex-shrink-0 rounded-xl border border-stone-200 bg-white p-0.5">
                    <button
                      type="button"
                      onClick={() => handleField('dpType', 'percent')}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                        (form.dpType || 'percent') === 'percent'
                          ? 'bg-[#7A1C30] text-white'
                          : 'text-stone-600 hover:text-[#7A1C30]'
                      }`}
                    >
                      Persentase (%)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleField('dpType', 'fixed')}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                        form.dpType === 'fixed'
                          ? 'bg-[#7A1C30] text-white'
                          : 'text-stone-600 hover:text-[#7A1C30]'
                      }`}
                    >
                      Nominal Tetap (Rp)
                    </button>
                  </div>
                </div>

                {(form.dpType || 'percent') === 'percent' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                    <div>
                      <label className="font-semibold text-stone-700 block mb-1">Persentase DP (% dari Total)</label>
                      <div className="relative">
                        <input
                          type="number"
                          min={5}
                          max={100}
                          step={5}
                          value={form.dpPercent ?? 50}
                          onChange={(e) => handleField('dpPercent', Math.min(100, Math.max(5, Number(e.target.value) || 50)))}
                          className="w-full px-3.5 py-2 rounded-xl border border-stone-200 bg-white focus:border-[#7A1C30] outline-hidden font-mono"
                        />
                        <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 font-bold">%</span>
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-stone-200/80 text-[11px] text-stone-600">
                      <span className="font-semibold text-[#7A1C30] block">Simulasi di Form Booking:</span>
                      Harga sewa Rp390.000 &rarr; DP{' '}
                      <strong className="text-stone-900">
                        Rp{Math.round(390000 * ((form.dpPercent ?? 50) / 100)).toLocaleString('id-ID')}
                      </strong>{' '}
                      ({form.dpPercent ?? 50}%)
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                    <div>
                      <label className="font-semibold text-stone-700 block mb-1">Nominal DP Tetap (Rp)</label>
                      <input
                        type="number"
                        min={0}
                        step={10000}
                        value={form.downPaymentDefault ?? 150000}
                        onChange={(e) => handleField('downPaymentDefault', Math.max(0, Number(e.target.value) || 0))}
                        className="w-full px-3.5 py-2 rounded-xl border border-stone-200 bg-white focus:border-[#7A1C30] outline-hidden font-mono"
                      />
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-stone-200/80 text-[11px] text-stone-600">
                      <span className="font-semibold text-[#7A1C30] block">Simulasi di Form Booking:</span>
                      Semua kebaya dikenakan DP tetap{' '}
                      <strong className="text-stone-900">
                        Rp{(form.downPaymentDefault ?? 150000).toLocaleString('id-ID')}
                      </strong>{' '}
                      untuk kunci tanggal
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="min-w-0">
                  <label className="font-semibold text-stone-700 block mb-1.5">Durasi Paket Dasar (Hari)</label>
                  <input
                    type="number"
                    min={1}
                    max={14}
                    value={form.rentalDurationDays || 3}
                    onChange={(e) => handleField('rentalDurationDays', Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-[#7A1C30] outline-hidden font-mono"
                  />
                  <p className="text-[10px] text-stone-400 mt-1">
                    Batas hari harga dasar. Penyewa bebas pilih rentang tanggal lebih lama &amp; otomatis kena Biaya Tambah Hari.
                  </p>
                </div>
                <div className="min-w-0">
                  <label className="font-semibold text-stone-700 block mb-1.5">Biaya Tambah Hari (Rp / hari)</label>
                  <input
                    type="number"
                    value={form.extraDayPrice || 0}
                    onChange={(e) => handleField('extraDayPrice', Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-[#7A1C30] outline-hidden font-mono"
                  />
                </div>
                <div className="min-w-0">
                  <label className="font-semibold text-stone-700 block mb-1.5">Denda Terlambat (Rp / hari)</label>
                  <input
                    type="number"
                    min={0}
                    step={5000}
                    value={form.lateFeePerDay ?? 50000}
                    onChange={(e) => handleField('lateFeePerDay', Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-[#7A1C30] outline-hidden font-mono"
                  />
                  <p className="text-[10px] text-stone-400 mt-1">
                    Dipakai otomatis di Kalender, Data Booking &amp; Detail Booking
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-100 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A1C30] block">
                      Fasilitas &amp; Kebijakan Aktif ({facilitiesList.filter(f => f.enabled).length}/{facilitiesList.length})
                    </span>
                    <p className="text-[11px] text-stone-500 mt-0.5">
                      Owner dapat menambah, mengedit, mengaktifkan/nonaktifkan, atau menghapus fasilitas layanan studio secara bebas.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {facilitiesList.map((item) => {
                    const checked = Boolean(item.enabled);
                    const isEditing = editingFacilityId === item.id;

                    return (
                      <div
                        key={item.id}
                        className={`p-4 rounded-2xl border transition-colors ${
                          checked
                            ? 'border-stone-200/80 bg-stone-50 hover:border-[#7A1C30]/40'
                            : 'border-stone-200/60 bg-stone-50/40 opacity-75'
                        }`}
                      >
                        {isEditing ? (
                          <div className="space-y-2">
                            <input
                              type="text"
                              value={item.title}
                              onChange={(e) => handleUpdateFacility(item.id, 'title', e.target.value)}
                              placeholder="Nama fasilitas..."
                              className="w-full px-3 py-1.5 rounded-xl border border-stone-200 bg-white text-xs font-semibold outline-hidden focus:border-[#7A1C30]"
                            />
                            <textarea
                              rows={2}
                              value={item.desc}
                              onChange={(e) => handleUpdateFacility(item.id, 'desc', e.target.value)}
                              placeholder="Deskripsi singkat fasilitas..."
                              className="w-full px-3 py-1.5 rounded-xl border border-stone-200 bg-white text-[11px] outline-hidden focus:border-[#7A1C30]"
                            />
                            <div className="flex justify-end">
                              <button
                                type="button"
                                onClick={() => setEditingFacilityId(null)}
                                className="px-3 py-1 rounded-lg bg-[#FAF0F3] text-[#7A1C30] border border-[#E5C3CE] text-[11px] font-bold cursor-pointer"
                              >
                                Selesai Edit
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-start justify-between gap-3">
                            <div
                              onClick={() => handleToggleFacility(item.id)}
                              className="space-y-0.5 flex-1 min-w-0 cursor-pointer"
                            >
                              <p className="font-semibold text-stone-800 text-xs">{item.title}</p>
                              <p className="text-[11px] text-stone-500 leading-relaxed">{item.desc}</p>
                            </div>

                            <div className="flex items-center gap-1.5 flex-shrink-0">
                              <button
                                type="button"
                                onClick={() => handleToggleFacility(item.id)}
                                role="switch"
                                aria-checked={checked}
                                title={checked ? 'Nonaktifkan fasilitas' : 'Aktifkan fasilitas'}
                                className={`w-10 h-6 rounded-full transition-colors p-0.5 cursor-pointer ${
                                  checked ? 'bg-[#7A1C30]' : 'bg-stone-300'
                                }`}
                              >
                                <span
                                  className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                                    checked ? 'translate-x-4' : 'translate-x-0'
                                  }`}
                                />
                              </button>
                            </div>
                          </div>
                        )}

                        {!isEditing && (
                          <div className="flex items-center justify-end gap-3 mt-2.5 pt-2 border-t border-stone-200/60">
                            <button
                              type="button"
                              onClick={() => setEditingFacilityId(item.id)}
                              className="text-[11px] font-semibold text-stone-500 hover:text-[#7A1C30] cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRemoveFacility(item.id)}
                              className="inline-flex items-center gap-1 text-[11px] font-semibold text-stone-400 hover:text-rose-600 cursor-pointer"
                              title="Hapus fasilitas"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Hapus</span>
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Add New Custom Facility Box */}
                <div className="p-4 rounded-2xl border border-dashed border-[#DEC7CE] bg-[#FAF6F7]/70 space-y-3">
                  <span className="text-[11px] font-bold text-[#7A1C30] block">
                    + Tambah Fasilitas / Kebijakan Baru
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                    <input
                      type="text"
                      value={newFacilityTitle}
                      onChange={(e) => setNewFacilityTitle(e.target.value)}
                      placeholder="Nama fasilitas (misal: Free Selendang & Bros)"
                      className="sm:col-span-4 px-3 py-2 rounded-xl border border-stone-200 bg-white text-xs outline-hidden focus:border-[#7A1C30]"
                    />
                    <input
                      type="text"
                      value={newFacilityDesc}
                      onChange={(e) => setNewFacilityDesc(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddFacility();
                        }
                      }}
                      placeholder="Deskripsi singkat untuk pelanggan..."
                      className="sm:col-span-6 px-3 py-2 rounded-xl border border-stone-200 bg-white text-xs outline-hidden focus:border-[#7A1C30]"
                    />
                    <button
                      type="button"
                      onClick={handleAddFacility}
                      disabled={!newFacilityTitle.trim()}
                      className="sm:col-span-2 px-3 py-2 rounded-xl bg-[#FAF0F3] hover:bg-[#F3DCE3] text-[#7A1C30] border border-[#E5C3CE] disabled:opacity-45 font-bold text-xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Tambah</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: PANDUAN & SYARAT SEWA */}
          {activeTab === 'terms' && (
            <div className="space-y-5">
              <div>
                <h3 className="font-serif font-bold text-lg text-stone-900">
                  Syarat &amp; Ketentuan Sewa (Halaman Panduan)
                </h3>
                <p className="text-[11px] text-stone-500 mt-0.5">
                  Pemilik bisa langsung mengubah, menambah, atau menghapus poin aturan yang ditampilkan kepada pelanggan.
                </p>
              </div>

              <div className="space-y-2.5">
                {(form.terms || []).map((term, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <span className="w-6 h-9 flex items-center justify-center text-[11px] font-bold text-[#7A1C30] flex-shrink-0">
                      {idx + 1}.
                    </span>
                    <input
                      type="text"
                      value={term}
                      onChange={(e) => handleTermChange(idx, e.target.value)}
                      className="flex-1 px-3.5 py-2 rounded-xl border border-stone-200 focus:border-[#7A1C30] outline-hidden"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveTerm(idx)}
                      title="Hapus poin ini"
                      className="p-2.5 rounded-xl border border-stone-200 text-stone-400 hover:text-rose-600 hover:border-rose-200 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add New Term */}
              <div className="pt-3 border-t border-stone-100 flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={newTerm}
                  onChange={(e) => setNewTerm(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTerm();
                    }
                  }}
                  placeholder="Tulis poin aturan baru lalu klik Tambah..."
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-stone-200 focus:border-[#7A1C30] outline-hidden"
                />
                <button
                  type="button"
                  onClick={handleAddTerm}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-50 text-[#7A1C30] hover:bg-[#7A1C30] hover:text-white font-semibold transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Poin</span>
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Bottom Save Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 sm:px-6 rounded-2xl border border-stone-200/80 shadow-2xs">
          <p className="text-[11px] text-stone-500">
            {hasChanges
              ? 'Ada perubahan yang belum disimpan. Klik Simpan Perubahan untuk menerapkan ke website.'
              : 'Semua pengaturan sudah tersimpan dan aktif di website.'}
          </p>
          <button
            type="submit"
            className="w-full sm:w-auto btn-glass-primary px-6 py-2.5 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer shadow-md"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Simpan Perubahan</span>
          </button>
        </div>
      </form>
    </div>
  );
}
