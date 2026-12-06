import React from 'react';
import { Building2, Clock, MessageCircle, ShieldCheck, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function InfoAdminSheet() {
  const { infoSheetOpen, setInfoSheetOpen, openAdminSupportChat } = useApp();

  if (!infoSheetOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Info dan Hubungi Admin TemuKampus"
      className="absolute inset-0 z-50 flex flex-col justify-end bg-[#122B22]/55 backdrop-blur-[3px]"
    >
      <button
        type="button"
        aria-label="Tutup panel info"
        onClick={() => setInfoSheetOpen(false)}
        className="flex-1 w-full cursor-default"
      />

      <div className="w-full max-h-[84%] bg-[#FFFDF7]/98 backdrop-blur-2xl rounded-t-[2rem] border-t border-[#A9C7E8]/50 shadow-[0_-16px_48px_rgba(18,43,34,0.28)] flex flex-col overflow-hidden animate-sheet-up">
        <div className="pt-2.5 pb-1 flex items-center justify-center">
          <div className="w-10 h-1.5 rounded-full bg-[#B9DCC5]" />
        </div>

        <div className="px-4 pb-3 flex items-center justify-between border-b border-[#A9C7E8]/30">
          <h2 className="font-display text-base font-bold text-[#122B22]">
            Info &amp; Pos Terpadu UNJ
          </h2>
          <button
            type="button"
            aria-label="Tutup info"
            onClick={() => setInfoSheetOpen(false)}
            className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-full bg-[#A9C7E8]/25 text-[#122B22] hover:bg-[#A9C7E8]/45 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 text-sm no-scrollbar">
          <div className="p-3.5 rounded-2xl bg-[#B9DCC5]/35 border border-[#B9DCC5] space-y-1.5">
            <div className="flex items-center gap-2 text-[#133829] font-semibold text-xs">
              <ShieldCheck className="w-4 h-4" />
              <span>Verifikasi Klaim Aman</span>
            </div>
            <p className="text-xs text-[#2E473D] leading-relaxed">
              Setiap serah terima barang di TemuKampus UNJ disarankan dilakukan
              di titik ramai kampus atau dititipkan di Pos Keamanan / Layanan
              Mahasiswa sambil menunjukkan KTM aktif.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#A9C7E8]/25 border border-[#A9C7E8]/60 space-y-2">
            <div className="flex items-center gap-2 text-[#122B22] font-semibold text-xs">
              <Building2 className="w-4 h-4 text-[#133829]" />
              <span>Titik Pos Penitipan Resmi</span>
            </div>
            <ul className="text-xs text-[#2E473D] space-y-1.5 leading-relaxed">
              <li>1. Lobi Keamanan Gedung SFD Tower A</li>
              <li>2. Meja Sirkulasi Lt. 1 UPT Perpustakaan UNJ</li>
              <li>3. Pos Utama Gerbang Parkir Pemuda</li>
            </ul>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#FFE3A3]/45 border border-[#EBC56D]/70 flex items-center gap-3">
            <Clock className="w-4 h-4 text-[#4A3200] shrink-0" />
            <div>
              <p className="text-xs font-semibold text-[#4A3200]">
                Jam Layanan Admin Kampus
              </p>
              <p className="text-xs text-[#5E4206]">
                Senin – Jumat · 08.00 – 17.00 WIB
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 pt-3 border-t border-[#A9C7E8]/30 bg-[#FFFDF7]">
          <button
            type="button"
            onClick={openAdminSupportChat}
            className="w-full h-12 rounded-2xl bg-[#133829] text-[#FFFDF7] font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#133829]/25 hover:bg-[#1b4b38] active:scale-[0.98] transition-all"
          >
            <MessageCircle className="w-4 h-4 text-[#FFE3A3]" />
            <span>Chat Admin Pos Terpadu</span>
          </button>
        </div>
      </div>
    </div>
  );
}
