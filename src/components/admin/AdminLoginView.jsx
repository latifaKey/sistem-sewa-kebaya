import React, { useState } from 'react';
import {
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowLeft,
  ShieldCheck,
  AlertCircle,
  Sparkles
} from 'lucide-react';
import { STUDIO_CONFIG } from '../../data/studioData';

const DEMO_USERNAME = 'admin';
const DEMO_PASSWORD = '1234';
const CURRENT_YEAR = new Date().getFullYear();

export function AdminLoginView({
  studioConfig = STUDIO_CONFIG,
  onLoginSuccess,
  onBackToClient
}) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const u = username.trim().toLowerCase();
    const p = password.trim();

    if (u === DEMO_USERNAME && p === DEMO_PASSWORD) {
      setError('');
      onLoginSuccess({
        username: DEMO_USERNAME,
        role: 'Owner / Studio Admin'
      });
    } else {
      setError('Username atau password salah. Gunakan akun admin / 1234.');
    }
  };

  const handleQuickFill = () => {
    setUsername(DEMO_USERNAME);
    setPassword(DEMO_PASSWORD);
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#FAF6F7] flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md space-y-5">
        {/* Top Back Link */}
        <button
          type="button"
          onClick={onBackToClient}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-[#7A1C30] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Katalog Publik</span>
        </button>

        {/* Login Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#ECD9DF] shadow-sm space-y-6">
          {/* Brand Header */}
          <div className="text-center space-y-2.5">
            <div className="w-28 h-28 rounded-2xl bg-white border border-[#E5C3CE]/80 shadow-xs flex items-center justify-center mx-auto overflow-hidden p-1.5">
              <img
                src={studioConfig.logoFullUrl || '/images/qatalog/logo_qkp.jpg'}
                alt={`${studioConfig.name} Logo`}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-widest text-[#7A1C30] bg-[#FAF0F3] border border-[#E5C3CE] px-3 py-0.5 rounded-full">
                <ShieldCheck className="w-3 h-3" />
                <span>Studio Backoffice</span>
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-2">
                Login Admin {studioConfig.name}
              </h1>
              <p className="text-xs text-stone-500 mt-1">
                Masuk untuk mengelola katalog kebaya, nomor WA admin, laporan keuangan, dan info web publik.
              </p>
            </div>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-stone-700 mb-1.5">
                Username Admin
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  autoComplete="username"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Masukkan username (admin)"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 focus:border-[#7A1C30] focus:ring-1 focus:ring-[#7A1C30] outline-hidden text-sm text-stone-900"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-stone-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Masukkan password (1234)"
                  className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-stone-200 focus:border-[#7A1C30] focus:ring-1 focus:ring-[#7A1C30] outline-hidden text-sm text-stone-900"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 p-1 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full btn-glass-primary font-bold text-xs uppercase tracking-wider shadow-md cursor-pointer mt-1"
            >
              Masuk ke Dashboard Admin
            </button>
          </form>

          {/* Subtle Prototype Credential Helper */}
          <div className="p-3.5 rounded-2xl bg-[#FAF6F7] border border-rose-100 flex items-center justify-between gap-3 text-xs">
            <div className="space-y-0.5">
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-stone-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#7A1C30]" />
                <span>Akun Demo Admin</span>
              </p>
              <p className="text-stone-700">
                User: <strong className="font-mono text-[#7A1C30]">{DEMO_USERNAME}</strong> &bull; PW:{' '}
                <strong className="font-mono text-[#7A1C30]">{DEMO_PASSWORD}</strong>
              </p>
            </div>
            <button
              type="button"
              onClick={handleQuickFill}
              className="px-3 py-1.5 rounded-xl bg-white hover:bg-[#FAF0F3] text-[#7A1C30] border border-[#E5C3CE] text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Isi Otomatis
            </button>
          </div>
        </div>

        <p className="text-center text-[11px] text-stone-400">
          &copy; {CURRENT_YEAR} {studioConfig.name} &bull; Sistem Manajemen Studio
        </p>
      </div>
    </div>
  );
}
