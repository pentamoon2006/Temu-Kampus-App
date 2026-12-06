import { findUnjLocationById } from '../data/unjLocations';
import type {
  ChatMessage,
  ChatThread,
  ItemCategory,
  ItemStatus,
  ReportItem,
  ReportType,
  UnjZoneId,
  User,
} from '../types';

export interface ReportFilterCriteria {
  query?: string;
  category?: ItemCategory | 'all';
  status?: ItemStatus | 'all';
  zoneId?: UnjZoneId | 'all';
  locationId?: string | 'all';
}

export function filterReports(
  reports: ReportItem[],
  criteria: ReportFilterCriteria,
): ReportItem[] {
  const q = (criteria.query ?? '').trim().toLowerCase();
  const category = criteria.category ?? 'all';
  const status = criteria.status ?? 'all';
  const zoneId = criteria.zoneId ?? 'all';
  const locationId = criteria.locationId ?? 'all';

  return reports.filter((item) => {
    if (category !== 'all' && item.category !== category) return false;
    if (status !== 'all' && item.status !== status) return false;
    if (zoneId !== 'all' && item.zoneId !== zoneId) return false;
    if (locationId !== 'all' && item.locationId !== locationId) return false;

    if (q.length > 0) {
      const haystack = [
        item.title,
        item.description,
        item.locationName,
        item.zoneLabel,
        item.category,
        item.reporterName,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  });
}

export type AuthResult =
  | { ok: true; user: User }
  | { ok: false; error: string };

export function authenticateUser(
  users: User[],
  identifier: string,
  password: string,
): AuthResult {
  const trimmedId = identifier.trim().toLowerCase();
  const trimmedPass = password.trim();

  if (!trimmedId || !trimmedPass) {
    return { ok: false, error: 'NIM/Email kampus dan kata sandi wajib diisi.' };
  }

  const matched = users.find(
    (u) =>
      u.nim.toLowerCase() === trimmedId || u.email.toLowerCase() === trimmedId,
  );

  if (!matched) {
    return { ok: false, error: 'Akun dengan NIM atau email tersebut tidak ditemukan.' };
  }

  if (matched.password !== trimmedPass) {
    return { ok: false, error: 'Kata sandi yang dimasukkan belum sesuai.' };
  }

  return { ok: true, user: matched };
}

export interface RegisterInput {
  fullName: string;
  nim: string;
  email: string;
  phone: string;
  password: string;
}

export function validateRegistration(
  input: RegisterInput,
  existingUsers: User[],
): AuthResult {
  const fullName = input.fullName.trim();
  const nim = input.nim.trim();
  const email = input.email.trim().toLowerCase();
  const phone = input.phone.trim();
  const password = input.password.trim();

  if (fullName.length < 3) {
    return { ok: false, error: 'Nama lengkap minimal 3 karakter.' };
  }
  if (!/^\d{6,14}$/.test(nim)) {
    return { ok: false, error: 'NIM/NIP harus berupa angka 6–14 digit.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: 'Format email kampus tidak valid.' };
  }
  if (!/^0\d{8,13}$/.test(phone.replace(/[\s-]/g, ''))) {
    return { ok: false, error: 'Nomor HP/WhatsApp harus diawali 0 dan minimal 9 digit.' };
  }
  if (password.length < 6) {
    return { ok: false, error: 'Kata sandi minimal 6 karakter.' };
  }

  const duplicate = existingUsers.find(
    (u) => u.nim === nim || u.email.toLowerCase() === email,
  );
  if (duplicate) {
    return { ok: false, error: 'NIM atau email kampus sudah terdaftar sebelumnya.' };
  }

  const newUser: User = {
    id: `user-${Date.now()}`,
    fullName,
    nim,
    phone,
    email,
    password,
    faculty: 'Civitas Akademika UNJ',
  };

  return { ok: true, user: newUser };
}

export interface CreateReportInput {
  type: ReportType;
  title: string;
  category: ItemCategory;
  locationId: string;
  incidentTime: string;
  description: string;
  imageUrl?: string;
}

export type CreateReportResult =
  | { ok: true; report: ReportItem }
  | { ok: false; error: string };

export function validateAndBuildReport(
  input: CreateReportInput,
  currentUser: User,
): CreateReportResult {
  const title = input.title.trim();
  const incidentTime = input.incidentTime.trim();
  const description = input.description.trim();
  const location = findUnjLocationById(input.locationId);

  if (title.length < 3) {
    return { ok: false, error: 'Nama barang minimal 3 karakter.' };
  }
  if (!location) {
    return { ok: false, error: 'Pilih titik lokasi kampus UNJ yang valid.' };
  }
  if (!incidentTime) {
    return { ok: false, error: 'Waktu kejadian wajib diisi.' };
  }
  if (description.length < 10) {
    return {
      ok: false,
      error: 'Deskripsi atau ciri-ciri barang minimal 10 karakter.',
    };
  }

  const status: ItemStatus = input.type === 'hilang' ? 'dicari' : 'ditemukan';

  const report: ReportItem = {
    id: `rep-${Date.now()}`,
    type: input.type,
    status,
    title,
    category: input.category,
    locationId: location.id,
    locationName: location.name,
    zoneId: location.zoneId,
    zoneLabel: location.zoneLabel,
    incidentTime,
    createdAt: new Date().toISOString(),
    description,
    imageUrl: input.imageUrl?.trim() || undefined,
    reporterId: currentUser.id,
    reporterName: currentUser.fullName,
    reporterNim: currentUser.nim,
    reporterPhone: currentUser.phone,
  };

  return { ok: true, report };
}

export function computeTotalUnread(threads: ChatThread[]): number {
  return threads.reduce((acc, thread) => acc + Math.max(0, thread.unreadCount), 0);
}

export function getOrCreateItemThread(
  threads: ChatThread[],
  item: ReportItem,
  currentUser: User,
): { threads: ChatThread[]; targetThreadId: string } {
  const isOwnReport = item.reporterId === currentUser.id;
  if (isOwnReport) {
    const adminThread = threads.find((t) => t.kind === 'admin');
    if (adminThread) {
      return { threads, targetThreadId: adminThread.id };
    }
  }

  const existing = threads.find(
    (t) => t.relatedItemId === item.id && t.participantId === item.reporterId,
  );
  if (existing) {
    return { threads, targetThreadId: existing.id };
  }

  const newThreadId = `thread-${item.id}-${Date.now()}`;
  const nowLabel = formatTimeHHMM(new Date());
  const introMsg: ChatMessage = {
    id: `msg-init-${Date.now()}`,
    threadId: newThreadId,
    senderId: item.reporterId,
    senderName: item.reporterName,
    text:
      item.type === 'temuan'
        ? `Halo! Saya melaporkan temuan "${item.title}" di ${item.locationName}. Silakan kirim ciri khusus untuk verifikasi.`
        : `Halo! Saya sedang mencari "${item.title}" yang hilang di ${item.locationName}. Terima kasih jika ada info.`,
    timestamp: nowLabel,
    isRead: true,
  };

  const newThread: ChatThread = {
    id: newThreadId,
    kind: 'user',
    participantId: item.reporterId,
    participantName: item.reporterName,
    participantSubtitle: `Mahasiswa UNJ · NIM ${item.reporterNim}`,
    relatedItemId: item.id,
    relatedItemTitle: item.title,
    relatedItemLocation: item.locationName,
    relatedItemStatus: item.status,
    relatedItemImage: item.imageUrl,
    unreadCount: 0,
    messages: [introMsg],
  };

  return {
    threads: [newThread, ...threads],
    targetThreadId: newThreadId,
  };
}

export function formatTimeHHMM(date: Date): string {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function generateSimulatedReply(
  thread: ChatThread,
  userMessageText: string,
): string {
  const lower = userMessageText.toLowerCase();
  const location = thread.relatedItemLocation ?? 'area kampus UNJ';

  if (thread.kind === 'admin') {
    return `Terima kasih infonya! Tim Pos Terpadu UNJ sudah mencatat pembaruan untuk laporan "${thread.relatedItemTitle ?? 'barang Anda'}" di ${location}. Anda bisa datang ke lobi keamanan atau tunggu kabar lanjutan di chat ini.`;
  }

  if (lower.includes('masih ada') || lower.includes('ada')) {
    return `Masih ada kak! Barang masih saya simpan aman. Nanti kita bisa ketemuan di sekitar ${location}.`;
  }
  if (lower.includes('ketemuan') || lower.includes('lokasi') || lower.includes('dekat')) {
    return `Bisa banget kak. Saya standby di ${location} sekitar jam istirahat nanti, kabari aja kalau sudah dekat ya.`;
  }
  if (lower.includes('ciri') || lower.includes('bukti')) {
    return `Oke sip, ciri-ciri yang kakak sebut cocok! Silakan ambil barangnya di ${location} ya kak.`;
  }

  return `Siap kak, pesan diterima. Untuk "${thread.relatedItemTitle ?? 'barang tersebut'}", nanti kita koordinasikan serah terimanya di ${location} ya.`;
}
