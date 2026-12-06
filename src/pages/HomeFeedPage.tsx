import React, { useMemo, useState } from 'react';
import {
  Building2,
  Car,
  GraduationCap,
  Layers,
  PlusCircle,
  Utensils,
} from 'lucide-react';
import { ItemCard } from '../components/ItemCard';
import { useApp } from '../context/AppContext';
import { UNJ_ZONE_GROUPS } from '../data/unjLocations';
import type { UnjZoneId } from '../types';
import { filterReports } from '../utils/appLogic';

const ZONE_ICONS: Record<UnjZoneId, React.ComponentType<{ className?: string }>> = {
  fakultas: GraduationCap,
  gedung_perpustakaan: Building2,
  kantin: Utensils,
  parkir: Car,
};

export function HomeFeedPage() {
  const { reports, currentUser, setSelectedReportId, navigateTo } = useApp();
  const [activeZone, setActiveZone] = useState<UnjZoneId | 'all'>('all');

  const visibleReports = useMemo(
    () => filterReports(reports, { zoneId: activeZone }),
    [reports, activeZone],
  );

  const counts = useMemo(() => {
    const dicari = reports.filter((r) => r.status === 'dicari').length;
    const ditemukan = reports.filter((r) => r.status === 'ditemukan').length;
    const selesai = reports.filter((r) => r.status === 'selesai').length;
    return { dicari, ditemukan, selesai };
  }, [reports]);

  return (
    <div className="px-4 pt-3 pb-6 space-y-4">
      {/* Greeting & Compact Summary */}
      <div className="p-3.5 rounded-3xl bg-gradient-to-br from-[#133829] via-[#1c4a38] to-[#28634b] text-[#FFFDF7] shadow-lg shadow-[#133829]/20">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] text-[#B9DCC5] font-medium">
              Halo, {currentUser?.fullName.split(' ')[0] ?? 'Sobat UNJ'}
            </p>
            <h2 className="font-display text-base font-bold leading-tight truncate">
              Pantau Barang Kampus UNJ
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigateTo('create')}
            className="h-9 px-3 rounded-xl bg-[#FFE3A3] text-[#4A3200] text-xs font-bold inline-flex items-center gap-1.5 hover:bg-[#ffd982] active:scale-95 transition-all shrink-0 shadow-sm"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Lapor</span>
          </button>
        </div>

        <div className="mt-3 pt-2.5 border-t border-[#FFFDF7]/20 flex items-center justify-between text-xs text-[#FFFDF7]/90">
          <span>
            <strong className="font-mono-num text-[#FFE3A3]">
              {counts.dicari}
            </strong>{' '}
            Dicari
          </span>
          <span aria-hidden="true" className="text-[#FFFDF7]/35">
            ·
          </span>
          <span>
            <strong className="font-mono-num text-[#A9C7E8]">
              {counts.ditemukan}
            </strong>{' '}
            Ditemukan
          </span>
          <span aria-hidden="true" className="text-[#FFFDF7]/35">
            ·
          </span>
          <span>
            <strong className="font-mono-num text-[#B9DCC5]">
              {counts.selesai}
            </strong>{' '}
            Selesai
          </span>
        </div>
      </div>

      {/* Story / Highlight Zona Kampus UNJ */}
      <section aria-label="Sorotan Zona Kampus UNJ">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-display text-xs font-bold text-[#122B22]">
            Zona Kampus UNJ
          </h3>
          <button
            type="button"
            onClick={() => navigateTo('search')}
            className="text-[11px] font-semibold text-[#133829] hover:underline"
          >
            Lihat 16 Titik
          </button>
        </div>

        <div className="flex items-start gap-3 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setActiveZone('all')}
            className="flex flex-col items-center gap-1.5 shrink-0 w-16 group"
          >
            <div
              className={`w-13 h-13 rounded-2xl flex items-center justify-center transition-all ${
                activeZone === 'all'
                  ? 'bg-[#133829] text-[#FFFDF7] shadow-md shadow-[#133829]/25 ring-2 ring-[#B9DCC5]'
                  : 'bg-[#FFFDF7]/90 text-[#475D54] border border-[#A9C7E8]/45 shadow-sm'
              }`}
            >
              <Layers className="w-5 h-5" />
            </div>
            <span
              className={`text-[11px] leading-tight text-center ${
                activeZone === 'all'
                  ? 'font-bold text-[#133829]'
                  : 'font-medium text-[#475D54]'
              }`}
            >
              Semua
            </span>
          </button>

          {UNJ_ZONE_GROUPS.map((zone) => {
            const Icon = ZONE_ICONS[zone.id];
            const isSelected = activeZone === zone.id;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => setActiveZone(zone.id)}
                className="flex flex-col items-center gap-1.5 shrink-0 w-16 group"
              >
                <div
                  className={`w-13 h-13 rounded-2xl flex items-center justify-center transition-all ${
                    isSelected
                      ? 'bg-[#133829] text-[#FFE3A3] shadow-md shadow-[#133829]/25 ring-2 ring-[#FFE3A3]'
                      : 'bg-[#FFFDF7]/90 text-[#133829] border border-[#A9C7E8]/45 shadow-sm'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span
                  className={`text-[11px] leading-tight text-center line-clamp-2 ${
                    isSelected
                      ? 'font-bold text-[#133829]'
                      : 'font-medium text-[#475D54]'
                  }`}
                >
                  {zone.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Feed Barang Hilang & Temuan */}
      <section aria-label="Feed Barang Hilang dan Temuan" className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-sm font-bold text-[#122B22]">
            Laporan Terbaru
          </h3>
          <span className="text-[11px] text-[#556B62] font-mono-num">
            {visibleReports.length} barang
          </span>
        </div>

        {visibleReports.length === 0 ? (
          <div className="p-6 rounded-3xl bg-[#FFFDF7]/85 backdrop-blur-xl border border-[#A9C7E8]/45 text-center space-y-2">
            <p className="text-sm font-semibold text-[#122B22]">
              Belum ada laporan di zona ini
            </p>
            <p className="text-xs text-[#556B62]">
              Coba pilih zona kampus lainnya atau buat laporan baru.
            </p>
            <button
              type="button"
              onClick={() => setActiveZone('all')}
              className="mt-1 px-4 py-2 rounded-xl bg-[#A9C7E8]/45 text-[#122B22] text-xs font-semibold"
            >
              Tampilkan Semua Zona
            </button>
          </div>
        ) : (
          <div className="space-y-3.5" data-testid="home-feed-list">
            {visibleReports.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                onSelect={(selected) => setSelectedReportId(selected.id)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
