import React, { useState } from 'react';
import {
  AlertCircle,
  ChevronLeft,
  IdCard,
  KeyRound,
  Mail,
  Phone,
  Sparkles,
  User as UserIcon,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useApp } from '../context/AppContext';
import { DEMO_USER } from '../data/seedData';

export function AuthPage() {
  const {
    authMode,
    openAuth,
    navigateTo,
    loginDemoUser,
    loginWithCredentials,
    registerUser,
  } = useApp();

  const [identifier, setIdentifier] = useState(DEMO_USER.nim);
  const [password, setPassword] = useState(DEMO_USER.password);

  const [fullName, setFullName] = useState('');
  const [nim, setNim] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const res = loginWithCredentials(identifier, password);
    if (!res.ok) {
      setErrorMsg(res.error ?? 'Gagal masuk.');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const res = registerUser({
      fullName,
      nim,
      email,
      phone,
      password: regPassword,
    });
    if (!res.ok) {
      setErrorMsg(res.error ?? 'Gagal mendaftar.');
    }
  };

  return (
    <div className="flex-1 flex flex-col px-4 pt-3 pb-6 overflow-y-auto no-scrollbar">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={() => navigateTo('landing')}
          className="min-h-[44px] px-2 -ml-2 inline-flex items-center gap-1 text-sm font-semibold text-[#133829] hover:opacity-80 transition-opacity"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Kembali</span>
        </button>
        <BrandLogo size="sm" />
      </div>

      {/* Heading */}
      <div className="mb-4">
        <h1 className="font-display text-2xl font-extrabold text-[#122B22]">
          {authMode === 'login' ? 'Masuk ke TemuKampus' : 'Daftar Akun UNJ'}
        </h1>
        <p className="text-xs text-[#475D54] mt-1">
          {authMode === 'login'
            ? 'Gunakan NIM atau email kampus UNJ untuk mengakses laporan & chat.'
            : 'Lengkapi identitas civitas akademika UNJ untuk melapor dan mengklaim barang.'}
        </p>
      </div>

      {/* Segmented Control */}
      <div className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-[#A9C7E8]/25 backdrop-blur-md border border-[#A9C7E8]/45 shadow-sm mb-4">
        <button
          type="button"
          onClick={() => {
            setErrorMsg(null);
            openAuth('login');
          }}
          className={`h-10 rounded-xl text-xs font-semibold transition-all ${
            authMode === 'login'
              ? 'bg-[#133829] text-[#FFFDF7] shadow-sm'
              : 'text-[#475D54] hover:text-[#122B22]'
          }`}
        >
          Masuk
        </button>
        <button
          type="button"
          onClick={() => {
            setErrorMsg(null);
            openAuth('register');
          }}
          className={`h-10 rounded-xl text-xs font-semibold transition-all ${
            authMode === 'register'
              ? 'bg-[#133829] text-[#FFFDF7] shadow-sm'
              : 'text-[#475D54] hover:text-[#122B22]'
          }`}
        >
          Daftar Akun
        </button>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mb-3 p-3 rounded-2xl bg-[#FFE3A3]/70 border border-[#EBC56D] text-[#4A3200] text-xs flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {authMode === 'login' ? (
        <div className="space-y-4">
          {/* 1-Click Demo Login Card */}
          <div className="p-3.5 rounded-3xl bg-gradient-to-br from-[#B9DCC5]/45 via-[#FFFDF7] to-[#A9C7E8]/45 backdrop-blur-xl border border-[#B9DCC5] shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold text-[#133829] mb-1.5">
              <Sparkles className="w-4 h-4 text-[#133829]" />
              <span>Akses Instan Presentasi / Demo</span>
            </div>
            <p className="text-[11px] text-[#475D54] mb-3 leading-relaxed">
              Masuk otomatis sebagai{' '}
              <strong className="text-[#122B22]">Naufal Putra Pratama</strong>{' '}
              (NIM <span className="font-mono-num">1414425024</span>).
            </p>
            <button
              type="button"
              onClick={loginDemoUser}
              className="w-full h-11 rounded-2xl bg-[#133829] text-[#FFFDF7] font-semibold text-xs shadow-md shadow-[#133829]/20 hover:bg-[#1b4b38] active:scale-[0.98] transition-all"
            >
              Masuk Cepat: Naufal Putra Pratama (Demo)
            </button>
          </div>

          <form
            onSubmit={handleLoginSubmit}
            className="p-4 rounded-3xl bg-[#FFFDF7]/90 backdrop-blur-xl border border-[#A9C7E8]/45 shadow-sm space-y-3.5"
          >
            <div>
              <label
                htmlFor="login-identifier"
                className="block text-xs font-semibold text-[#122B22] mb-1.5"
              >
                NIM atau Email Kampus
              </label>
              <div className="relative">
                <IdCard className="w-4 h-4 text-[#556B62] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-identifier"
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="1414425024 atau email@mhs.unj.ac.id"
                  className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#FFFDF7] border border-[#A9C7E8]/60 text-sm text-[#122B22] placeholder:text-[#7D9189] focus:outline-none focus:ring-2 focus:ring-[#133829]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold text-[#122B22] mb-1.5"
              >
                Kata Sandi
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-[#556B62] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#FFFDF7] border border-[#A9C7E8]/60 text-sm text-[#122B22] placeholder:text-[#7D9189] focus:outline-none focus:ring-2 focus:ring-[#133829]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full h-11 rounded-2xl bg-[#A9C7E8] text-[#122B22] font-bold text-sm hover:bg-[#95B9E0] active:scale-[0.98] transition-all"
            >
              Masuk dengan Akun
            </button>
          </form>
        </div>
      ) : (
        <form
          onSubmit={handleRegisterSubmit}
          className="p-4 rounded-3xl bg-[#FFFDF7]/90 backdrop-blur-xl border border-[#A9C7E8]/45 shadow-sm space-y-3"
        >
          <div>
            <label
              htmlFor="reg-name"
              className="block text-xs font-semibold text-[#122B22] mb-1"
            >
              Nama Lengkap
            </label>
            <div className="relative">
              <UserIcon className="w-4 h-4 text-[#556B62] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="reg-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Contoh: Nadia Kusuma"
                className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#FFFDF7] border border-[#A9C7E8]/60 text-sm text-[#122B22] focus:outline-none focus:ring-2 focus:ring-[#133829]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="reg-nim"
              className="block text-xs font-semibold text-[#122B22] mb-1"
            >
              NIM / NIP
            </label>
            <div className="relative">
              <IdCard className="w-4 h-4 text-[#556B62] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="reg-nim"
                type="text"
                inputMode="numeric"
                value={nim}
                onChange={(e) => setNim(e.target.value)}
                placeholder="Contoh: 1512625088"
                className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#FFFDF7] border border-[#A9C7E8]/60 text-sm font-mono-num text-[#122B22] focus:outline-none focus:ring-2 focus:ring-[#133829]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="reg-email"
              className="block text-xs font-semibold text-[#122B22] mb-1"
            >
              Email Kampus
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#556B62] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@mhs.unj.ac.id"
                className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#FFFDF7] border border-[#A9C7E8]/60 text-sm text-[#122B22] focus:outline-none focus:ring-2 focus:ring-[#133829]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="reg-phone"
              className="block text-xs font-semibold text-[#122B22] mb-1"
            >
              No. HP / WhatsApp
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-[#556B62] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="reg-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="08xxxxxxxxxx"
                className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#FFFDF7] border border-[#A9C7E8]/60 text-sm font-mono-num text-[#122B22] focus:outline-none focus:ring-2 focus:ring-[#133829]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="reg-pass"
              className="block text-xs font-semibold text-[#122B22] mb-1"
            >
              Kata Sandi (min. 6 karakter)
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-[#556B62] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="reg-pass"
                type="password"
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
                placeholder="Buat kata sandi"
                className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#FFFDF7] border border-[#A9C7E8]/60 text-sm text-[#122B22] focus:outline-none focus:ring-2 focus:ring-[#133829]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-12 mt-1 rounded-2xl bg-[#133829] text-[#FFFDF7] font-semibold text-sm shadow-lg shadow-[#133829]/20 active:scale-[0.98] transition-all"
          >
            Daftar &amp; Masuk Sekarang
          </button>
        </form>
      )}
    </div>
  );
}
