import React, { useMemo, useState } from 'react';
import { MapPin, RotateCcw, Search, X } from 'lucide-react';
import { ItemCard } from '../components/ItemCard';
import { useApp } from '../context/AppContext';
import { ITEM_CATEGORIES } from '../data/seedData';
import { UNJ_ZONE_GROUPS } from '../data/unjLocations';
import type { ItemCategory, ItemStatus, UnjZoneId } from '../types';
import { filterReports } from '../utils/appLogic';

export function SearchPage() {
  const { reports, setSelectedReportId } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ItemCategory | 'all'>('all');
  const [status, setStatus] = useState<ItemStatus | 'all'>('all');
  const [zoneId, setZoneId] = useState<UnjZoneId | 'all'>('all');
  const [locationId, setLocationId] = useState<string>('all');

  const results = useMemo(
    () =>
      filterReports(reports, {
        query,
        category,
        status,
        zoneId,
        locationId,
      }),
    [reports, query, category, status, zoneId, locationId],
  );

  const hasFilters =
    query.trim() !== '' ||
    category !== 'all' ||
    status !== 'all' ||
    zoneId !== 'all' ||
    locationId !== 'all';

  const resetFilters = () => {
    setQuery('');
    setCategory('all');
    setStatus('all');
    setZoneId('all');
    setLocationId('all');
  };

  return (
    <div className="px-4 pt-3 pb-6 space-y-3.5">
      {/* Instant Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#556B62] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          aria-label="Cari barang hilang atau temuan"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari nama barang, ciri, atau lokasi..."
          className="w-full h-11 pl-10 pr-10 rounded-2xl bg-[#FFFDF7]/95 backdrop-blur-xl border border-[#A9C7E8]/55 text-sm text-[#122B22] placeholder:text-[#7D9189] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#133829]"
        />
        {query && (
          <button
            type="button"
            aria-label="Hapus kata kunci pencarian"
            onClick={() => setQuery('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-[#556B62] hover:text-[#122B22] hover:bg-[#A9C7E8]/30"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Scrollable Category Filter */}
      <div className="space-y-2">
        <div
          role="group"
          aria-label="Filter Kategori Barang"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
        >
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={`h-9 px-3.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
              category === 'all'
                ? 'bg-[#133829] text-[#FFFDF7] shadow-sm'
                : 'bg-[#FFFDF7]/85 text-[#475D54] border border-[#A9C7E8]/45 hover:bg-[#FFFDF7]'
            }`}
          >
            Semua Kategori
          </button>
          {ITEM_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`h-9 px-3.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                category === cat
                  ? 'bg-[#133829] text-[#FFFDF7] shadow-sm'
                  : 'bg-[#FFFDF7]/85 text-[#475D54] border border-[#A9C7E8]/45 hover:bg-[#FFFDF7]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Scrollable Status Filter */}
        <div
          role="group"
          aria-label="Filter Status Barang"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
        >
          {(
            [
              { id: 'all', label: 'Semua Status', activeCls: 'bg-[#133829] text-[#FFFDF7]' },
              { id: 'dicari', label: 'Dicari', activeCls: 'bg-[#FFE3A3] text-[#4A3200]' },
              { id: 'ditemukan', label: 'Ditemukan', activeCls: 'bg-[#A9C7E8] text-[#102A43]' },
              { id: 'selesai', label: 'Selesai', activeCls: 'bg-[#B9DCC5] text-[#123321]' },
            ] as const
          ).map((st) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setStatus(st.id)}
              className={`h-8 px-3 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                status === st.id
                  ? `${st.activeCls} shadow-sm`
                  : 'bg-[#FFFDF7]/85 text-[#475D54] border border-[#A9C7E8]/45 hover:bg-[#FFFDF7]'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      {/* 4-Zone & 16-Point UNJ Location Dropdown + Zone Tiered Chips */}
      <div className="p-3 rounded-2xl bg-[#FFFDF7]/90 backdrop-blur-xl border border-[#A9C7E8]/45 shadow-sm space-y-2.5">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => {
              setZoneId('all');
              setLocationId('all');
            }}
            className={`h-8 px-3 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
              zoneId === 'all'
                ? 'bg-[#B9DCC5]/70 text-[#123321]'
                : 'text-[#475D54] hover:bg-[#A9C7E8]/25'
            }`}
          >
            Semua Zona
          </button>
          {UNJ_ZONE_GROUPS.map((z) => (
            <button
              key={z.id}
              type="button"
              onClick={() => {
                setZoneId(z.id);
                setLocationId('all');
              }}
              className={`h-8 px-3 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                zoneId === z.id
                  ? 'bg-[#B9DCC5]/70 text-[#123321]'
                  : 'text-[#475D54] hover:bg-[#A9C7E8]/25'
              }`}
            >
              {z.shortLabel}
            </button>
          ))}
        </div>

        <div className="relative">
          <label htmlFor="search-location-select" className="sr-only">
            Pilih Titik Lokasi Kampus UNJ
          </label>
          <MapPin className="w-4 h-4 text-[#133829] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <select
            id="search-location-select"
            value={locationId}
            onChange={(e) => {
              const nextLoc = e.target.value;
              setLocationId(nextLoc);
              if (nextLoc !== 'all') {
                setZoneId('all');
              }
            }}
            className="w-full h-10 pl-9 pr-3 rounded-xl bg-[#A9C7E8]/20 border border-[#A9C7E8]/50 text-xs font-medium text-[#122B22] focus:outline-none focus:ring-2 focus:ring-[#133829]"
          >
            <option value="all">Semua 16 Titik Lokasi Kampus UNJ</option>
            {UNJ_ZONE_GROUPS.map((group) => (
              <optgroup key={group.id} label={group.label}>
                {group.locations.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    {loc.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between pt-0.5">
        <p className="text-xs font-semibold text-[#122B22]">
          Hasil Pencarian{' '}
          <span className="font-mono-num text-[#133829]">
            ({results.length})
          </span>
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#133829] hover:underline"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Filter</span>
          </button>
        )}
      </div>

      {/* Results List */}
      {results.length === 0 ? (
        <div className="p-6 rounded-3xl bg-[#FFFDF7]/85 backdrop-blur-xl border border-[#A9C7E8]/45 text-center space-y-2">
          <p className="text-sm font-bold text-[#122B22]">
            Barang tidak ditemukan
          </p>
          <p className="text-xs text-[#556B62]">
            Coba ubah kata kunci, kategori, atau pilih titik lokasi UNJ lainnya.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-1 px-4 py-2 rounded-xl bg-[#133829] text-[#FFFDF7] text-xs font-semibold"
          >
            Reset Semua Filter
          </button>
        </div>
      ) : (
        <div className="space-y-3.5" data-testid="search-results-list">
          {results.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              onSelect={(selected) => setSelectedReportId(selected.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
