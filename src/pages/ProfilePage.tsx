import React, { useMemo } from 'react';
import {
  CheckCircle2,
  GraduationCap,
  LogOut,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { getStatusVisual } from '../components/ItemCard';
import { useApp } from '../context/AppContext';
import { DEMO_USER } from '../data/seedData';

export function ProfilePage() {
  const {
    currentUser,
    reports,
    updateReportStatus,
    deleteReport,
    setSelectedReportId,
    logout,
  } = useApp();

  const user = currentUser ?? DEMO_USER;

  const myReports = useMemo(
    () => reports.filter((r) => r.reporterId === user.id),
    [reports, user.id],
  );

  const completedCount = useMemo(
    () => myReports.filter((r) => r.status === 'selesai').length,
    [myReports],
  );

  return (
    <div className="px-4 pt-3 pb-6 space-y-4">
      {/* Digital Student Card (KTM Digital UNJ) */}
      <section
        aria-label="Kartu Mahasiswa Digital"
        className="relative overflow-hidden p-4 rounded-3xl bg-gradient-to-br from-[#133829] via-[#1d4e3a] to-[#27634b] text-[#FFFDF7] shadow-xl shadow-[#133829]/25"
      >
        <div
          aria-hidden="true"
          className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-[#B9DCC5]/20 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-[#FFE3A3]/15 blur-2xl"
        />

        <div className="relative z-10 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-[#FFE3A3] text-[#4A3200] flex items-center justify-center font-display text-lg font-extrabold shrink-0">
              {user.fullName
                .split(' ')
                .slice(0, 2)
                .map((p) => p[0])
                .join('')}
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-[#B9DCC5]">
                Kartu Mahasiswa UNJ
              </p>
              <h2 className="font-display text-base font-bold truncate text-[#FFFDF7]">
                {user.fullName}
              </h2>
            </div>
          </div>
          <GraduationCap className="w-6 h-6 text-[#FFE3A3] shrink-0" />
        </div>

        <div className="relative z-10 mt-4 pt-3 border-t border-[#FFFDF7]/20 space-y-1.5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#B9DCC5]">NIM</span>
            <span className="font-mono-num font-semibold text-[#FFFDF7]">
              {user.nim}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#B9DCC5] flex items-center gap-1">
              <Phone className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </span>
            <span className="font-mono-num font-semibold text-[#FFFDF7]">
              {user.phone}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#B9DCC5] flex items-center gap-1">
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </span>
            <span className="font-medium text-[#FFFDF7] truncate">
              {user.email}
            </span>
          </div>
        </div>

        <div className="relative z-10 mt-3.5 pt-2.5 border-t border-[#FFFDF7]/20 flex items-center justify-between text-xs text-[#FFFDF7]/90">
          <span>
            <strong className="font-mono-num text-[#A9C7E8]">
              {myReports.length}
            </strong>{' '}
            Laporan Saya
          </span>
          <span aria-hidden="true" className="text-[#FFFDF7]/35">
            ·
          </span>
          <span>
            <strong className="font-mono-num text-[#B9DCC5]">
              {completedCount}
            </strong>{' '}
            Selesai Dikembalikan
          </span>
        </div>
      </section>

      {/* Kelola Laporan Saya */}
      <section aria-label="Kelola Laporan Saya" className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-sm font-bold text-[#122B22]">
            Kelola Laporan Saya
          </h3>
          <span className="text-xs font-mono-num text-[#556B62]">
            {myReports.length} item
          </span>
        </div>

        {myReports.length === 0 ? (
          <div className="p-5 rounded-3xl bg-[#FFFDF7]/85 backdrop-blur-xl border border-[#A9C7E8]/45 text-center space-y-1">
            <p className="text-sm font-semibold text-[#122B22]">
              Belum ada laporan yang dibuat
            </p>
            <p className="text-xs text-[#556B62]">
              Gunakan tombol (+) di navigasi bawah untuk membuat laporan baru.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5" data-testid="my-reports-list">
            {myReports.map((item) => {
              const st = getStatusVisual(item.status);
              const StIcon = st.Icon;
              const isDone = item.status === 'selesai';

              return (
                <div
                  key={item.id}
                  className="p-3.5 rounded-3xl bg-[#FFFDF7]/90 backdrop-blur-xl border border-[#A9C7E8]/45 shadow-sm space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedReportId(item.id)}
                      className="text-left min-w-0 flex-1"
                    >
                      <h4 className="font-display text-sm font-bold text-[#122B22] truncate">
                        {item.title}
                      </h4>
                      <div className="flex items-center gap-1 text-[11px] text-[#556B62] mt-0.5">
                        <MapPin className="w-3 h-3 text-[#133829] shrink-0" />
                        <span className="truncate">{item.locationName}</span>
                      </div>
                    </button>

                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border shrink-0 ${st.softBgClass}`}
                    >
                      <StIcon className="w-3 h-3" />
                      <span>{st.label}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        updateReportStatus(
                          item.id,
                          isDone
                            ? item.type === 'hilang'
                              ? 'dicari'
                              : 'ditemukan'
                            : 'selesai',
                        )
                      }
                      className={`flex-1 h-9 px-3 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${
                        isDone
                          ? 'bg-[#A9C7E8]/35 text-[#122B22] hover:bg-[#A9C7E8]/55'
                          : 'bg-[#B9DCC5] text-[#123321] hover:bg-[#a6d1b5]'
                      }`}
                    >
                      {isDone ? (
                        <>
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Aktifkan Lagi</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Sudah Dikembalikan / Selesai</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      aria-label={`Hapus laporan ${item.title}`}
                      onClick={() => deleteReport(item.id)}
                      className="min-h-[36px] min-w-[36px] rounded-xl bg-[#FFE3A3]/60 text-[#4A3200] hover:bg-[#FFE3A3] flex items-center justify-center transition-colors shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Logout Button */}
      <button
        type="button"
        onClick={logout}
        className="w-full h-12 rounded-2xl bg-[#FFFDF7]/90 backdrop-blur-xl border border-[#FFE3A3] text-[#4A3200] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#FFE3A3]/45 active:scale-[0.98] transition-all"
      >
        <LogOut className="w-4 h-4" />
        <span>Keluar (Logout)</span>
      </button>
    </div>
  );
}
