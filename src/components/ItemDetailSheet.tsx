import React, { useState } from 'react';
import {
  Clock,
  MapPin,
  MessageCircle,
  PackageSearch,
  Tag,
  UserCheck,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getStatusVisual } from './ItemCard';

export function ItemDetailSheet() {
  const {
    reports,
    selectedReportId,
    setSelectedReportId,
    openChatForItem,
    currentUser,
  } = useApp();
  const [imgError, setImgError] = useState(false);

  const item = reports.find((r) => r.id === selectedReportId);
  if (!item) return null;

  const statusInfo = getStatusVisual(item.status);
  const StatusIcon = statusInfo.Icon;
  const isOwn = currentUser?.id === item.reporterId;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Detail ${item.title}`}
      className="absolute inset-0 z-50 flex flex-col justify-end bg-[#122B22]/50 backdrop-blur-[3px]"
    >
      <button
        type="button"
        aria-label="Tutup detail barang"
        onClick={() => setSelectedReportId(null)}
        className="flex-1 w-full cursor-default"
      />

      <div className="relative w-full max-h-[86%] bg-[#FFFDF7]/98 backdrop-blur-2xl rounded-t-[2rem] border-t border-[#A9C7E8]/50 shadow-[0_-16px_48px_rgba(18,43,34,0.28)] flex flex-col overflow-hidden animate-sheet-up">
        {/* iOS Drag Handle */}
        <div className="pt-2.5 pb-1 flex items-center justify-center shrink-0">
          <div className="w-10 h-1.5 rounded-full bg-[#B9DCC5]" />
        </div>

        {/* Sheet Top Bar */}
        <div className="px-4 pb-2.5 flex items-center justify-between border-b border-[#A9C7E8]/30 shrink-0">
          <div
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${statusInfo.softBgClass}`}
          >
            <StatusIcon className="w-3.5 h-3.5" />
            <span>
              {item.type === 'hilang' ? 'Barang Hilang' : 'Barang Temuan'} ·{' '}
              {statusInfo.label}
            </span>
          </div>
          <button
            type="button"
            aria-label="Tutup panel"
            onClick={() => setSelectedReportId(null)}
            className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-full bg-[#A9C7E8]/25 text-[#122B22] hover:bg-[#A9C7E8]/45 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Sheet Body */}
        <div className="flex-1 overflow-y-auto px-4 py-3.5 space-y-4 no-scrollbar">
          <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-[#A9C7E8]/35 to-[#B9DCC5]/35">
            {item.imageUrl && !imgError ? (
              <img
                src={item.imageUrl}
                alt={item.title}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#133829]">
                <PackageSearch className="w-10 h-10" />
                <span className="text-xs font-medium">{item.title}</span>
              </div>
            )}
          </div>

          <div>
            <h2 className="font-display text-lg font-bold text-[#122B22] leading-snug">
              {item.title}
            </h2>
            <p className="mt-1.5 text-sm text-[#475D54] leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Structured Info List */}
          <div className="rounded-2xl bg-[#A9C7E8]/20 border border-[#A9C7E8]/40 divide-y divide-[#A9C7E8]/30">
            <div className="p-3 flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#133829] mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#556B62]">
                  {item.zoneLabel}
                </p>
                <p className="text-xs font-semibold text-[#122B22]">
                  {item.locationName}
                </p>
              </div>
            </div>
            <div className="p-3 flex items-center gap-3">
              <Clock className="w-4 h-4 text-[#133829] shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#556B62]">
                  Waktu Kejadian
                </p>
                <p className="text-xs font-semibold text-[#122B22]">
                  {item.incidentTime}
                </p>
              </div>
            </div>
            <div className="p-3 flex items-center gap-3">
              <Tag className="w-4 h-4 text-[#133829] shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#556B62]">Kategori</p>
                <p className="text-xs font-semibold text-[#122B22]">
                  {item.category}
                </p>
              </div>
            </div>
            <div className="p-3 flex items-center gap-3">
              <UserCheck className="w-4 h-4 text-[#133829] shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#556B62]">Pelapor</p>
                <p className="text-xs font-semibold text-[#122B22]">
                  {item.reporterName} ·{' '}
                  <span className="font-mono-num text-[#475D54]">
                    {item.reporterNim}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Bottom CTA */}
        <div className="p-4 pt-3 bg-[#FFFDF7] border-t border-[#A9C7E8]/30 shrink-0">
          <button
            type="button"
            onClick={() => openChatForItem(item)}
            className="w-full h-12 rounded-2xl bg-[#133829] text-[#FFFDF7] font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#133829]/25 hover:bg-[#1b4b38] active:scale-[0.98] transition-all"
          >
            <MessageCircle className="w-4 h-4 text-[#FFE3A3]" />
            <span>
              {isOwn
                ? 'Hubungi Admin Pos Terpadu'
                : 'Chat Pelapor / Klaim Barang'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
