import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  MapPin,
  PackageSearch,
  Sparkles,
} from 'lucide-react';
import type { ItemStatus, ReportItem } from '../types';

export function getStatusVisual(status: ItemStatus) {
  switch (status) {
    case 'dicari':
      return {
        label: 'Dicari',
        bgClass: 'bg-[#FFE3A3]/95 text-[#4A3200] border border-[#EBC56D]',
        textClass: 'text-[#8C5B00]',
        softBgClass: 'bg-[#FFE3A3]/70 border-[#EBC56D] text-[#4A3200]',
        Icon: AlertCircle,
      };
    case 'ditemukan':
      return {
        label: 'Ditemukan',
        bgClass: 'bg-[#A9C7E8]/95 text-[#102A43] border border-[#84AEDB]',
        textClass: 'text-[#1E4E79]',
        softBgClass: 'bg-[#A9C7E8]/55 border-[#84AEDB] text-[#102A43]',
        Icon: Sparkles,
      };
    case 'selesai':
      return {
        label: 'Selesai',
        bgClass: 'bg-[#B9DCC5]/95 text-[#123321] border border-[#8FC3A1]',
        textClass: 'text-[#1C5738]',
        softBgClass: 'bg-[#B9DCC5]/65 border-[#8FC3A1] text-[#123321]',
        Icon: CheckCircle2,
      };
  }
}

interface ItemCardProps {
  item: ReportItem;
  onSelect: (item: ReportItem) => void;
}

export function ItemCard({ item, onSelect }: ItemCardProps) {
  const [imgError, setImgError] = useState(false);
  const statusInfo = getStatusVisual(item.status);
  const StatusIcon = statusInfo.Icon;

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className="w-full text-left rounded-3xl bg-[#FFFDF7]/90 backdrop-blur-xl border border-[#A9C7E8]/40 shadow-[0_8px_24px_-6px_rgba(19,56,41,0.1)] overflow-hidden hover:bg-[#FFFDF7] active:scale-[0.99] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#133829]"
    >
      {/* Photo Thumbnail with scrim & status indicator */}
      <div className="relative w-full aspect-[4/3] bg-gradient-to-br from-[#A9C7E8]/35 via-[#FFFDF7] to-[#B9DCC5]/40 overflow-hidden">
        {item.imageUrl && !imgError ? (
          <img
            src={item.imageUrl}
            alt={item.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#133829]/70 p-4">
            <PackageSearch className="w-10 h-10 stroke-[1.6]" />
            <span className="text-xs font-medium text-center">{item.title}</span>
          </div>
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#122B22]/65 via-transparent to-[#122B22]/15 pointer-events-none"
        />

        {/* Semantic Status Indicator (Icon + Label) */}
        <div
          className={`absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md shadow-sm ${statusInfo.bgClass}`}
        >
          <StatusIcon className="w-3.5 h-3.5" />
          <span>{statusInfo.label}</span>
        </div>

        {/* Location overlay inside scrim */}
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center gap-1.5 text-[#FFFDF7] text-xs font-medium">
          <MapPin className="w-3.5 h-3.5 text-[#FFE3A3] shrink-0" />
          <span className="truncate">{item.locationName}</span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-3.5 space-y-1.5">
        <h3 className="font-display text-[15px] font-bold text-[#122B22] leading-snug line-clamp-1">
          {item.title}
        </h3>

        <p className="text-xs text-[#475D54] line-clamp-2 leading-relaxed">
          {item.description}
        </p>

        {/* Clean Unboxed Metadata */}
        <div className="pt-1 flex items-center justify-between gap-2 text-[11px] text-[#556B62]">
          <div className="flex items-center gap-1.5 min-w-0 truncate">
            <span className="font-medium text-[#122B22] truncate">
              {item.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{item.incidentTime}</span>
          </div>
          <span className="font-semibold text-[#133829] shrink-0">
            {item.reporterName.split(' ')[0]}
          </span>
        </div>
      </div>
    </button>
  );
}
