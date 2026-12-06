import React from 'react';
import {
  BatteryCharging,
  ChevronLeft,
  Home,
  MessageCircle,
  Plus,
  Search,
  User as UserIcon,
  Wifi,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandLogo } from './BrandLogo';

interface PhoneShellProps {
  children: React.ReactNode;
}

const SCREEN_TITLES: Record<string, string> = {
  home: 'TemuKampus',
  search: 'Cari Barang UNJ',
  create: 'Buat Laporan',
  chat: 'Pesan Kampus',
  profile: 'Profil Mahasiswa',
  auth: 'Akses Kampus UNJ',
};

export function PhoneShell({ children }: PhoneShellProps) {
  const {
    currentUser,
    screen,
    activeThreadId,
    setActiveThreadId,
    navigateTo,
    totalUnread,
    topBanner,
    dismissTopBanner,
    openThread,
  } = useApp();

  const isLanding = !currentUser && screen !== 'auth';
  const isAuthenticatedArea =
    Boolean(currentUser) && screen !== 'landing' && screen !== 'auth';

  const showBottomNav =
    isAuthenticatedArea && !(screen === 'chat' && activeThreadId);
  const showStickyHeader = isAuthenticatedArea;

  const handleBack = () => {
    if (screen === 'chat' && activeThreadId) {
      setActiveThreadId(null);
      return;
    }
    navigateTo('home');
  };

  const canGoBack =
    (screen === 'chat' && Boolean(activeThreadId)) ||
    screen === 'create' ||
    screen === 'search';

  return (
    <div className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden bg-[#0d211a] sm:py-4 sm:px-4">
      {/* Desktop Ambient Palette Mesh Backdrop (#A9C7E8, #B9DCC5, #FFE3A3) */}
      <div
        aria-hidden="true"
        className="hidden sm:block pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full bg-[#A9C7E8]/20 blur-[130px] animate-aurora" />
        <div className="absolute bottom-[-120px] right-[-80px] w-[540px] h-[540px] rounded-full bg-[#B9DCC5]/20 blur-[130px]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[560px] h-[280px] rounded-full bg-[#FFE3A3]/10 blur-[140px]" />
      </div>

      {/* iPhone Hardware Simulator Frame (Desktop) / Full-Screen Native Mobile (<640px) */}
      <div
        data-testid="phone-frame"
        className={`relative z-10 w-full h-[100dvh] sm:w-[412px] sm:max-w-[430px] sm:h-[min(864px,94dvh)] sm:min-h-[700px] sm:rounded-[3rem] sm:border-[6px] sm:border-[#243d33]/90 sm:ring-1 sm:ring-[#FFFDF7]/25 sm:shadow-[0_32px_90px_-15px_rgba(19,56,41,0.55),0_20px_50px_rgba(0,0,0,0.65)] flex flex-col overflow-hidden ${
          isLanding
            ? 'bg-gradient-to-b from-[#133829] via-[#1c4a38] to-[#275e48]'
            : 'bg-gradient-to-b from-[#FFFDF7] via-[#F4F8FB] to-[#EEF6F0]'
        }`}
      >
        {/* Subtle internal pastel ambient glows inside phone */}
        {!isLanding && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-12 w-56 h-56 rounded-full bg-[#A9C7E8]/35 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-20 -left-12 w-48 h-48 rounded-full bg-[#FFE3A3]/30 blur-3xl"
            />
          </>
        )}

        {/* iPhone Status Bar & Dynamic Island (Desktop simulator chrome) */}
        <div
          className={`hidden sm:flex items-center justify-between px-7 pt-3 pb-1.5 shrink-0 relative z-30 select-none ${
            isLanding ? 'text-[#FFFDF7]' : 'text-[#122B22]'
          }`}
        >
          <span className="text-[12px] font-semibold font-mono-num tracking-tight">
            09:41
          </span>
          {/* Dynamic Island */}
          <div
            aria-hidden="true"
            className="w-[104px] h-[26px] bg-slate-950 rounded-full flex items-center justify-end pr-2.5 shadow-inner ring-1 ring-white/15"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-slate-800 ring-1 ring-[#B9DCC5]/40" />
          </div>
          <div
            className={`flex items-center gap-1.5 ${
              isLanding ? 'text-[#FFFDF7]' : 'text-[#122B22]'
            }`}
            aria-hidden="true"
          >
            <div className="flex items-end gap-[1.5px] h-2.5">
              <span
                className={`w-[2.5px] h-1 rounded-xs ${
                  isLanding ? 'bg-[#FFFDF7]' : 'bg-[#122B22]'
                }`}
              />
              <span
                className={`w-[2.5px] h-1.5 rounded-xs ${
                  isLanding ? 'bg-[#FFFDF7]' : 'bg-[#122B22]'
                }`}
              />
              <span
                className={`w-[2.5px] h-2 rounded-xs ${
                  isLanding ? 'bg-[#FFFDF7]' : 'bg-[#122B22]'
                }`}
              />
              <span
                className={`w-[2.5px] h-2.5 rounded-xs ${
                  isLanding ? 'bg-[#FFFDF7]' : 'bg-[#122B22]'
                }`}
              />
            </div>
            <Wifi className="w-3.5 h-3.5 stroke-[2.2]" />
            <BatteryCharging className="w-4 h-4 stroke-[2.2]" />
          </div>
        </div>

        {/* iOS Push Notification Top Pop-up Banner */}
        {topBanner && (
          <div
            role="status"
            aria-live="polite"
            className="absolute top-3 sm:top-11 left-3 right-3 z-50 animate-ios-banner"
          >
            <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#133829]/[0.97] backdrop-blur-2xl text-[#FFFDF7] border border-[#B9DCC5]/30 shadow-xl shadow-black/30">
              <button
                type="button"
                onClick={() => {
                  if (topBanner.threadId) {
                    openThread(topBanner.threadId);
                  }
                  dismissTopBanner();
                }}
                className="flex-1 flex items-start gap-2.5 text-left min-w-0"
              >
                <BrandLogo size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#FFE3A3] truncate">
                      {topBanner.title}
                    </p>
                    <span className="text-[10px] text-[#B9DCC5] shrink-0">
                      baru saja
                    </span>
                  </div>
                  <p className="text-xs text-[#FFFDF7] line-clamp-2 mt-0.5 leading-snug">
                    {topBanner.body}
                  </p>
                </div>
              </button>
              <button
                type="button"
                aria-label="Tutup notifikasi"
                onClick={dismissTopBanner}
                className="p-1 rounded-full text-[#B9DCC5] hover:text-[#FFFDF7] hover:bg-white/10 transition-colors shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Sticky Glass Top Header (<= 52px height) */}
        {showStickyHeader && (
          <header className="sticky top-0 z-20 h-[50px] px-4 flex items-center justify-between bg-[#FFFDF7]/85 backdrop-blur-xl border-b border-[#A9C7E8]/35 shadow-[0_1px_12px_rgba(19,56,41,0.06)] shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              {canGoBack ? (
                <button
                  type="button"
                  onClick={handleBack}
                  aria-label="Kembali"
                  className="min-h-[40px] min-w-[40px] -ml-2 flex items-center justify-center rounded-full text-[#133829] hover:bg-[#A9C7E8]/25 active:scale-95 transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              ) : (
                <BrandLogo size="sm" />
              )}
              <div className="min-w-0">
                <h1 className="font-display text-[15px] font-bold text-[#122B22] truncate leading-tight">
                  {screen === 'chat' && activeThreadId
                    ? 'Ruang Obrolan'
                    : SCREEN_TITLES[screen] ?? 'TemuKampus'}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <span className="text-[11px] font-semibold text-[#133829] whitespace-nowrap">
                Kampus UNJ
              </span>
            </div>
          </header>
        )}

        {/* Scrollable Screen Body (non-relative so global dialogs cover full phone-frame) */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar flex flex-col">
          {children}
        </main>

        {/* Floating Glass Bottom Navigation Bar (5 Tabs) */}
        {showBottomNav && (
          <nav
            aria-label="Navigasi Utama"
            className="relative z-30 px-3 pb-2 pt-1 shrink-0"
          >
            <div className="grid grid-cols-5 items-center h-[62px] rounded-[1.5rem] bg-[#FFFDF7]/90 backdrop-blur-xl border border-[#A9C7E8]/40 shadow-[0_8px_28px_rgba(19,56,41,0.12)] px-1">
              <button
                type="button"
                onClick={() => navigateTo('home')}
                aria-label="Beranda"
                aria-current={screen === 'home' ? 'page' : undefined}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-2xl transition-colors ${
                  screen === 'home'
                    ? 'text-[#133829] font-bold bg-[#B9DCC5]/35'
                    : 'text-[#556B62] hover:text-[#122B22]'
                }`}
              >
                <Home
                  className="w-[20px] h-[20px]"
                  strokeWidth={screen === 'home' ? 2.4 : 1.9}
                />
                <span className="text-[10px] leading-none whitespace-nowrap">
                  Beranda
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigateTo('search')}
                aria-label="Cari"
                aria-current={screen === 'search' ? 'page' : undefined}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-2xl transition-colors ${
                  screen === 'search'
                    ? 'text-[#133829] font-bold bg-[#A9C7E8]/40'
                    : 'text-[#556B62] hover:text-[#122B22]'
                }`}
              >
                <Search
                  className="w-[20px] h-[20px]"
                  strokeWidth={screen === 'search' ? 2.4 : 1.9}
                />
                <span className="text-[10px] leading-none whitespace-nowrap">
                  Cari
                </span>
              </button>

              <div className="flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => navigateTo('create')}
                  aria-label="Lapor Barang"
                  aria-current={screen === 'create' ? 'page' : undefined}
                  className={`-mt-5 w-12 h-12 rounded-full flex items-center justify-center text-[#FFFDF7] bg-[#133829] shadow-lg shadow-[#133829]/35 ring-4 ring-[#FFFDF7] active:scale-95 transition-transform ${
                    screen === 'create' ? 'ring-[#FFE3A3]' : ''
                  }`}
                >
                  <Plus className="w-6 h-6" strokeWidth={2.5} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => navigateTo('chat')}
                aria-label={
                  totalUnread > 0 ? `Chat (${totalUnread} belum dibaca)` : 'Chat'
                }
                aria-current={screen === 'chat' ? 'page' : undefined}
                className={`relative min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-2xl transition-colors ${
                  screen === 'chat'
                    ? 'text-[#133829] font-bold bg-[#A9C7E8]/40'
                    : 'text-[#556B62] hover:text-[#122B22]'
                }`}
              >
                <div className="relative">
                  <MessageCircle
                    className="w-[20px] h-[20px]"
                    strokeWidth={screen === 'chat' ? 2.4 : 1.9}
                  />
                  {totalUnread > 0 && (
                    <span className="absolute -top-1.5 -right-2 min-w-[16px] h-[16px] px-1 rounded-full bg-[#FFE3A3] text-[#4A3200] text-[9px] font-bold font-mono-num flex items-center justify-center ring-2 ring-[#FFFDF7]">
                      {totalUnread > 9 ? '9+' : totalUnread}
                    </span>
                  )}
                </div>
                <span className="text-[10px] leading-none whitespace-nowrap">
                  Chat
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigateTo('profile')}
                aria-label="Profil"
                aria-current={screen === 'profile' ? 'page' : undefined}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-2xl transition-colors ${
                  screen === 'profile'
                    ? 'text-[#133829] font-bold bg-[#B9DCC5]/35'
                    : 'text-[#556B62] hover:text-[#122B22]'
                }`}
              >
                <UserIcon
                  className="w-[20px] h-[20px]"
                  strokeWidth={screen === 'profile' ? 2.4 : 1.9}
                />
                <span className="text-[10px] leading-none whitespace-nowrap">
                  Profil
                </span>
              </button>
            </div>
          </nav>
        )}

        {/* iPhone Home Indicator Bar (Desktop simulator chrome) */}
        <div
          aria-hidden="true"
          className="hidden sm:flex items-center justify-center pb-2 pt-0.5 shrink-0"
        >
          <div
            className={`w-32 h-1 rounded-full ${
              isLanding ? 'bg-[#FFFDF7]/45' : 'bg-[#133829]/25'
            }`}
          />
        </div>
      </div>
    </div>
  );
}
