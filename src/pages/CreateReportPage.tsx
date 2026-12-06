import React, { useState } from 'react';
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  ImagePlus,
  MapPin,
  Send,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ITEM_CATEGORIES, SAMPLE_UPLOAD_PHOTOS } from '../data/seedData';
import { UNJ_ZONE_GROUPS } from '../data/unjLocations';
import type { ItemCategory, ReportType } from '../types';

export function CreateReportPage() {
  const { createReport } = useApp();

  const [type, setType] = useState<ReportType>('hilang');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ItemCategory>('Elektronik');
  const [locationId, setLocationId] = useState('upt_perpus');
  const [incidentTime, setIncidentTime] = useState('Hari ini, baru saja');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const res = createReport({
      type,
      title,
      category,
      locationId,
      incidentTime,
      description,
      imageUrl: imageUrl || undefined,
    });
    if (!res.ok) {
      setErrorMsg(res.error ?? 'Mohon lengkapi data laporan.');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="px-4 pt-3 pb-6 space-y-4"
      noValidate
    >
      {/* Type Selector: Kehilangan vs Menemukan */}
      <div className="p-1 rounded-2xl bg-[#FFFDF7]/90 backdrop-blur-xl border border-[#A9C7E8]/45 shadow-sm grid grid-cols-2 gap-1">
        <button
          type="button"
          onClick={() => setType('hilang')}
          className={`h-11 rounded-xl text-xs font-bold transition-all ${
            type === 'hilang'
              ? 'bg-[#FFE3A3] text-[#4A3200] shadow-sm'
              : 'text-[#475D54] hover:text-[#122B22]'
          }`}
        >
          Saya Kehilangan
        </button>
        <button
          type="button"
          onClick={() => setType('temuan')}
          className={`h-11 rounded-xl text-xs font-bold transition-all ${
            type === 'temuan'
              ? 'bg-[#A9C7E8] text-[#102A43] shadow-sm'
              : 'text-[#475D54] hover:text-[#122B22]'
          }`}
        >
          Saya Menemukan
        </button>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="p-3 rounded-2xl bg-[#FFE3A3]/75 border border-[#EBC56D] text-[#4A3200] text-xs flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="p-4 rounded-3xl bg-[#FFFDF7]/90 backdrop-blur-xl border border-[#A9C7E8]/45 shadow-sm space-y-3.5">
        <div>
          <label
            htmlFor="report-title"
            className="block text-xs font-semibold text-[#122B22] mb-1"
          >
            Nama Barang
          </label>
          <input
            id="report-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Contoh: Flashdisk Sandisk 64GB Hitam"
            className="w-full h-11 px-3.5 rounded-xl bg-[#FFFDF7] border border-[#A9C7E8]/60 text-sm text-[#122B22] placeholder:text-[#7D9189] focus:outline-none focus:ring-2 focus:ring-[#133829]"
          />
        </div>

        <div>
          <label
            htmlFor="report-category"
            className="block text-xs font-semibold text-[#122B22] mb-1"
          >
            Kategori
          </label>
          <select
            id="report-category"
            value={category}
            onChange={(e) => setCategory(e.target.value as ItemCategory)}
            className="w-full h-11 px-3.5 rounded-xl bg-[#FFFDF7] border border-[#A9C7E8]/60 text-sm text-[#122B22] focus:outline-none focus:ring-2 focus:ring-[#133829]"
          >
            {ITEM_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="report-location"
            className="block text-xs font-semibold text-[#122B22] mb-1"
          >
            Lokasi Kejadian (16 Titik UNJ)
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-[#133829] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              id="report-location"
              value={locationId}
              onChange={(e) => setLocationId(e.target.value)}
              className="w-full h-11 pl-9 pr-3.5 rounded-xl bg-[#FFFDF7] border border-[#A9C7E8]/60 text-sm text-[#122B22] focus:outline-none focus:ring-2 focus:ring-[#133829]"
            >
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

        <div>
          <label
            htmlFor="report-time"
            className="block text-xs font-semibold text-[#122B22] mb-1"
          >
            Waktu Kejadian
          </label>
          <input
            id="report-time"
            type="text"
            value={incidentTime}
            onChange={(e) => setIncidentTime(e.target.value)}
            placeholder="Contoh: Hari ini, 14:30 WIB"
            className="w-full h-11 px-3.5 rounded-xl bg-[#FFFDF7] border border-[#A9C7E8]/60 text-sm text-[#122B22] focus:outline-none focus:ring-2 focus:ring-[#133829]"
          />
          <div className="flex items-center gap-1.5 mt-1.5 overflow-x-auto no-scrollbar">
            {['Hari ini, baru saja', 'Hari ini, pagi', 'Kemarin sore'].map(
              (preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setIncidentTime(preset)}
                  className="px-2.5 py-1 rounded-lg bg-[#A9C7E8]/35 text-[#122B22] text-[11px] font-medium whitespace-nowrap shrink-0 hover:bg-[#A9C7E8]/55"
                >
                  {preset}
                </button>
              ),
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="report-desc"
            className="block text-xs font-semibold text-[#122B22] mb-1"
          >
            Deskripsi &amp; Ciri-Ciri Khusus
          </label>
          <textarea
            id="report-desc"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Jelaskan warna, stiker, merek, atau posisi terakhir barang terlihat..."
            className="w-full p-3 rounded-xl bg-[#FFFDF7] border border-[#A9C7E8]/60 text-sm text-[#122B22] placeholder:text-[#7D9189] focus:outline-none focus:ring-2 focus:ring-[#133829]"
          />
        </div>

        {/* Photo Upload & Preview */}
        <div className="space-y-2">
          <span className="block text-xs font-semibold text-[#122B22]">
            Foto Barang (Opsional)
          </span>

          {imageUrl ? (
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#FFFDF7] border border-[#A9C7E8]/50">
              <img
                src={imageUrl}
                alt="Preview barang"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setImageUrl('')}
                className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-[#133829]/85 text-[#FFFDF7] text-[11px] font-semibold"
              >
                Ganti Foto
              </button>
            </div>
          ) : (
            <label
              htmlFor="report-photo-upload"
              className="flex flex-col items-center justify-center gap-1.5 h-28 rounded-2xl border-2 border-dashed border-[#A9C7E8] bg-[#A9C7E8]/15 text-[#133829] cursor-pointer hover:bg-[#A9C7E8]/25 transition-colors"
            >
              <ImagePlus className="w-6 h-6" />
              <span className="text-xs font-semibold">
                Unggah Foto dari Perangkat
              </span>
              <span className="text-[11px] text-[#556B62]">
                JPG, PNG, atau pilih contoh di bawah
              </span>
              <input
                id="report-photo-upload"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>
          )}

          {/* Quick sample thumbnails for easy demo */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1">
            <span className="inline-flex items-center gap-1 text-[11px] text-[#556B62] shrink-0">
              <Camera className="w-3.5 h-3.5" />
              <span>Contoh:</span>
            </span>
            {SAMPLE_UPLOAD_PHOTOS.slice(0, 4).map((sample) => (
              <button
                key={sample.url}
                type="button"
                onClick={() => setImageUrl(sample.url)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap shrink-0 border transition-colors ${
                  imageUrl === sample.url
                    ? 'bg-[#B9DCC5]/65 border-[#8FC3A1] text-[#123321]'
                    : 'bg-[#FFFDF7] border-[#A9C7E8]/50 text-[#475D54] hover:bg-[#A9C7E8]/20'
                }`}
              >
                {sample.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="w-full h-12 rounded-2xl bg-[#133829] text-[#FFFDF7] font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#133829]/25 hover:bg-[#1b4b38] active:scale-[0.98] transition-all"
      >
        <Send className="w-4 h-4 text-[#FFE3A3]" />
        <span>Publikasikan Laporan</span>
      </button>

      <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#556B62] pb-2">
        <CheckCircle2 className="w-3.5 h-3.5 text-[#133829]" />
        <span>Laporan langsung tampil di Beranda Kampus UNJ</span>
      </div>
    </form>
  );
}
