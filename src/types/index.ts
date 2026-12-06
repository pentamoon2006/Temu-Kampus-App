export type UnjZoneId =
  | 'fakultas'
  | 'gedung_perpustakaan'
  | 'kantin'
  | 'parkir';

export interface UnjLocation {
  id: string;
  name: string;
  shortName: string;
  zoneId: UnjZoneId;
  zoneLabel: string;
}

export interface UnjZoneGroup {
  id: UnjZoneId;
  label: string;
  shortLabel: string;
  locations: UnjLocation[];
}

export type ReportType = 'hilang' | 'temuan';

export type ItemStatus = 'dicari' | 'ditemukan' | 'selesai';

export type ItemCategory =
  | 'Elektronik'
  | 'Dokumen/KTM'
  | 'Kunci'
  | 'Aksesoris'
  | 'Lainnya';

export interface User {
  id: string;
  fullName: string;
  nim: string;
  phone: string;
  email: string;
  password: string;
  faculty?: string;
  isDemo?: boolean;
}

export interface ReportItem {
  id: string;
  type: ReportType;
  status: ItemStatus;
  title: string;
  category: ItemCategory;
  locationId: string;
  locationName: string;
  zoneId: UnjZoneId;
  zoneLabel: string;
  incidentTime: string;
  createdAt: string;
  description: string;
  imageUrl?: string;
  reporterId: string;
  reporterName: string;
  reporterNim: string;
  reporterPhone: string;
}

export interface ChatMessage {
  id: string;
  threadId: string;
  senderId: string;
  senderName: string;
  text: string;
  imageUrl?: string;
  timestamp: string;
  isRead: boolean;
}

export interface ChatThread {
  id: string;
  kind: 'user' | 'admin';
  participantId: string;
  participantName: string;
  participantSubtitle: string;
  relatedItemId?: string;
  relatedItemTitle?: string;
  relatedItemLocation?: string;
  relatedItemStatus?: ItemStatus;
  relatedItemImage?: string;
  unreadCount: number;
  messages: ChatMessage[];
}

export type AppScreen =
  | 'landing'
  | 'auth'
  | 'home'
  | 'search'
  | 'create'
  | 'chat'
  | 'profile';

export type AuthMode = 'login' | 'register';

export interface TopNotificationBanner {
  id: string;
  title: string;
  body: string;
  threadId?: string;
}
