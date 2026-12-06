import React from 'react';
import {
  ArrowRight,
  BellRing,
  Compass,
  Info,
  MapPin,
  MessageCircleHeart,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useApp } from '../context/AppContext';

export function LandingPage() {
  const { openAuth, setInfoSheetOpen } = useApp();

  return (
    <div className="relative flex-1 flex flex-col justify-between px-5 pt-4 pb-5 overflow-y-auto no-scrollbar text-[#FFFDF7]">
      {/* Animated Pastel Aurora Blobs (#A9C7E8, #B9DCC5, #FFE3A3) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-16 w-64 h-64 rounded-full bg-[#B9DCC5]/25 blur-3xl animate-aurora"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-20 w-72 h-72 rounded-full bg-[#A9C7E8]/25 blur-3xl"
      />

      {/* Hero Pop-up Logo & Tagline */}
      <div className="relative z-10 flex flex-col items-center text-center pt-2">
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2rem] bg-[#FFE3A3]/25 blur-xl"
          />
          <BrandLogo size="lg" animated />
        </div>

        <h1 className="animate-fade-up-1 mt-4 font-display text-[28px] font-extrabold tracking-tight text-[#FFFDF7]">
          TemuKampus
        </h1>
        <p className="animate-fade-up-2 mt-1 text-sm font-medium text-[#FFE3A3] max-w-[260px] leading-snug">
          Hilang Dicari, Ditemukan Kembali
        </p>

        {/* Floating iOS Notification Preview Widget */}
        <div className="animate-fade-up-2 w-full mt-5 p-3 rounded-2xl bg-[#FFFDF7]/15 backdrop-blur-xl border border-[#FFFDF7]/25 shadow-[0_12px_32px_rgba(10,25,18,0.28)] text-left">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 rounded-lg bg-[#FFE3A3] flex items-center justify-center shrink-0">
                <BellRing className="w-3.5 h-3.5 text-[#4A3200]" />
              </div>
              <span className="text-[11px] font-semibold text-[#FFE3A3] truncate">
                Info Kampus UNJ
              </span>
            </div>
            <span className="text-[10px] text-[#B9DCC5] shrink-0">
              Baru saja
            </span>
          </div>
          <p className="mt-1.5 text-xs font-medium text-[#FFFDF7] leading-snug">
            Charger MacBook USB-C ditemukan di UPT Perpustakaan UNJ Lt. 2
          </p>
        </div>
      </div>

      {/* 3 Vertical Glass Feature Cards */}
      <div className="relative z-10 space-y-2.5 my-5 animate-fade-up-3">
        <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#FFFDF7]/12 backdrop-blur-lg border border-[#FFFDF7]/20">
          <div className="w-9 h-9 rounded-xl bg-[#A9C7E8]/25 flex items-center justify-center shrink-0">
            <MapPin className="w-4 h-4 text-[#A9C7E8]" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-xs font-bold text-[#FFFDF7]">
              4 Zona · 16 Titik Lokasi UNJ
            </h2>
            <p className="text-[11px] text-[#FFFDF7]/85 leading-snug mt-0.5">
              Lapor dan cari barang terstruktur dari Fakultas, Gedung SFD,
              Kantin, hingga Parkir Spiral.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#FFFDF7]/12 backdrop-blur-lg border border-[#FFFDF7]/20">
          <div className="w-9 h-9 rounded-xl bg-[#FFE3A3]/25 flex items-center justify-center shrink-0">
            <MessageCircleHeart className="w-4 h-4 text-[#FFE3A3]" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-xs font-bold text-[#FFFDF7]">
              Chat Langsung &amp; Pos Terpadu
            </h2>
            <p className="text-[11px] text-[#FFFDF7]/85 leading-snug mt-0.5">
              Hubungi pelapor atau Admin CS kampus dengan kirim bukti foto dan
              balasan cepat.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#FFFDF7]/12 backdrop-blur-lg border border-[#FFFDF7]/20">
          <div className="w-9 h-9 rounded-xl bg-[#B9DCC5]/25 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4 text-[#B9DCC5]" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-xs font-bold text-[#FFFDF7]">
              Identitas Civitas Terverifikasi
            </h2>
            <p className="text-[11px] text-[#FFFDF7]/85 leading-snug mt-0.5">
              Terhubung dengan NIM mahasiswa UNJ agar proses klaim barang lebih
              aman dan tepercaya.
            </p>
          </div>
        </div>
      </div>

      {/* Primary Action Buttons */}
      <div className="relative z-10 space-y-2.5 animate-fade-up-3">
        <button
          type="button"
          onClick={() => openAuth('login')}
          className="w-full h-12 rounded-2xl bg-[#FFFDF7] text-[#133829] font-display font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-black/25 hover:bg-[#FFE3A3] active:scale-[0.98] transition-all"
        >
          <span>Masuk / Login</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => openAuth('register')}
            className="h-11 rounded-2xl bg-[#FFFDF7]/15 backdrop-blur-md border border-[#FFFDF7]/30 text-[#FFFDF7] font-semibold text-xs flex items-center justify-center gap-1.5 hover:bg-[#FFFDF7]/25 active:scale-[0.98] transition-all"
          >
            <UserPlus className="w-3.5 h-3.5 text-[#B9DCC5]" />
            <span>Daftar Akun</span>
          </button>

          <button
            type="button"
            onClick={() => setInfoSheetOpen(true)}
            className="h-11 rounded-2xl bg-[#FFFDF7]/15 backdrop-blur-md border border-[#FFFDF7]/30 text-[#FFFDF7] font-semibold text-xs flex items-center justify-center gap-1.5 hover:bg-[#FFFDF7]/25 active:scale-[0.98] transition-all"
          >
            <Info className="w-3.5 h-3.5 text-[#A9C7E8]" />
            <span>Info / Admin</span>
          </button>
        </div>

        <div className="pt-1 flex items-center justify-center gap-1.5 text-[11px] text-[#B9DCC5]">
          <Compass className="w-3.5 h-3.5" />
          <span>Portal Lost &amp; Found Universitas Negeri Jakarta</span>
        </div>
      </div>
    </div>
  );
}
