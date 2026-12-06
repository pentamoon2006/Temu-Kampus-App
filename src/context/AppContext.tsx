import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  DEMO_USER,
  INITIAL_CHAT_THREADS,
  INITIAL_REPORTS,
} from '../data/seedData';
import type {
  AppScreen,
  AuthMode,
  ChatMessage,
  ChatThread,
  ItemStatus,
  ReportItem,
  TopNotificationBanner,
  User,
} from '../types';
import {
  authenticateUser,
  computeTotalUnread,
  formatTimeHHMM,
  generateSimulatedReply,
  getOrCreateItemThread,
  validateAndBuildReport,
  validateRegistration,
  type CreateReportInput,
  type RegisterInput,
} from '../utils/appLogic';

const STORAGE_KEYS = {
  users: 'temukampus_users_v1',
  currentUserId: 'temukampus_current_user_v1',
  reports: 'temukampus_reports_v1',
  threads: 'temukampus_threads_v1',
};

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

interface AppContextValue {
  users: User[];
  currentUser: User | null;
  screen: AppScreen;
  authMode: AuthMode;
  reports: ReportItem[];
  threads: ChatThread[];
  activeThreadId: string | null;
  selectedReportId: string | null;
  infoSheetOpen: boolean;
  typingThreadId: string | null;
  topBanner: TopNotificationBanner | null;
  totalUnread: number;
  searchPresetZone: string;
  setSearchPresetZone: (zone: string) => void;
  navigateTo: (screen: AppScreen) => void;
  openAuth: (mode: AuthMode) => void;
  setInfoSheetOpen: (open: boolean) => void;
  setSelectedReportId: (id: string | null) => void;
  setActiveThreadId: (id: string | null) => void;
  dismissTopBanner: () => void;
  loginDemoUser: () => void;
  loginWithCredentials: (identifier: string, password: string) => { ok: boolean; error?: string };
  registerUser: (input: RegisterInput) => { ok: boolean; error?: string };
  logout: () => void;
  createReport: (input: CreateReportInput) => { ok: boolean; error?: string; report?: ReportItem };
  updateReportStatus: (reportId: string, status: ItemStatus) => void;
  deleteReport: (reportId: string) => void;
  openChatForItem: (item: ReportItem) => void;
  openAdminSupportChat: () => void;
  openThread: (threadId: string) => void;
  sendMessage: (threadId: string, text: string, imageUrl?: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[]>(() => {
    const stored = safeReadStorage<User[]>(STORAGE_KEYS.users, []);
    const hasDemo = stored.some((u) => u.id === DEMO_USER.id);
    return hasDemo ? stored : [DEMO_USER, ...stored];
  });

  const [currentUserId, setCurrentUserId] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return DEMO_USER.id;
      }
    }
    return safeReadStorage<string | null>(STORAGE_KEYS.currentUserId, null);
  });

  const [screen, setScreen] = useState<AppScreen>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'home';
      }
    }
    return currentUserId ? 'home' : 'landing';
  });

  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [reports, setReports] = useState<ReportItem[]>(() =>
    safeReadStorage<ReportItem[]>(STORAGE_KEYS.reports, INITIAL_REPORTS),
  );
  const [threads, setThreads] = useState<ChatThread[]>(() =>
    safeReadStorage<ChatThread[]>(STORAGE_KEYS.threads, INITIAL_CHAT_THREADS),
  );
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [infoSheetOpen, setInfoSheetOpen] = useState(false);
  const [typingThreadId, setTypingThreadId] = useState<string | null>(null);
  const [topBanner, setTopBanner] = useState<TopNotificationBanner | null>(null);
  const [searchPresetZone, setSearchPresetZone] = useState<string>('all');

  const replyTimerRef = useRef<number | null>(null);
  const bannerTimerRef = useRef<number | null>(null);

  const currentUser = useMemo(
    () => users.find((u) => u.id === currentUserId) ?? null,
    [users, currentUserId],
  );

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.users, users);
  }, [users]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.currentUserId, currentUserId);
  }, [currentUserId]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.reports, reports);
  }, [reports]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.threads, threads);
  }, [threads]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
      if (bannerTimerRef.current) window.clearTimeout(bannerTimerRef.current);
    };
  }, []);

  const totalUnread = useMemo(() => computeTotalUnread(threads), [threads]);

  const dismissTopBanner = useCallback(() => {
    setTopBanner(null);
  }, []);

  const showTopBanner = useCallback((banner: TopNotificationBanner) => {
    setTopBanner(banner);
    if (bannerTimerRef.current) window.clearTimeout(bannerTimerRef.current);
    bannerTimerRef.current = window.setTimeout(() => {
      setTopBanner(null);
    }, 4500);
  }, []);

  const navigateTo = useCallback(
    (next: AppScreen) => {
      if (!currentUser && next !== 'landing' && next !== 'auth') {
        setScreen('auth');
        return;
      }
      if (next !== 'chat') {
        setActiveThreadId(null);
      }
      setScreen(next);
    },
    [currentUser],
  );

  const openAuth = useCallback((mode: AuthMode) => {
    setAuthMode(mode);
    setInfoSheetOpen(false);
    setScreen('auth');
  }, []);

  const loginDemoUser = useCallback(() => {
    setUsers((prev) =>
      prev.some((u) => u.id === DEMO_USER.id) ? prev : [DEMO_USER, ...prev],
    );
    setCurrentUserId(DEMO_USER.id);
    setScreen('home');
  }, []);

  const loginWithCredentials = useCallback(
    (identifier: string, password: string) => {
      const res = authenticateUser(users, identifier, password);
      if (!res.ok) {
        return { ok: false, error: res.error };
      }
      setCurrentUserId(res.user.id);
      setScreen('home');
      return { ok: true };
    },
    [users],
  );

  const registerUser = useCallback(
    (input: RegisterInput) => {
      const res = validateRegistration(input, users);
      if (!res.ok) {
        return { ok: false, error: res.error };
      }
      setUsers((prev) => [...prev, res.user]);
      setCurrentUserId(res.user.id);
      setScreen('home');
      return { ok: true };
    },
    [users],
  );

  const logout = useCallback(() => {
    setCurrentUserId(null);
    setActiveThreadId(null);
    setSelectedReportId(null);
    setScreen('landing');
  }, []);

  const createReport = useCallback(
    (input: CreateReportInput) => {
      const actor = currentUser ?? DEMO_USER;
      const res = validateAndBuildReport(input, actor);
      if (!res.ok) {
        return { ok: false, error: res.error };
      }
      setReports((prev) => [res.report, ...prev]);
      setScreen('home');
      showTopBanner({
        id: `banner-${Date.now()}`,
        title: 'Laporan Terpublikasi',
        body: `"${res.report.title}" berhasil diposting di ${res.report.locationName}.`,
      });
      return { ok: true, report: res.report };
    },
    [currentUser, showTopBanner],
  );

  const updateReportStatus = useCallback((reportId: string, status: ItemStatus) => {
    setReports((prev) =>
      prev.map((item) => (item.id === reportId ? { ...item, status } : item)),
    );
  }, []);

  const deleteReport = useCallback((reportId: string) => {
    setReports((prev) => prev.filter((item) => item.id !== reportId));
  }, []);

  const openThread = useCallback((threadId: string) => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              unreadCount: 0,
              messages: t.messages.map((m) => ({ ...m, isRead: true })),
            }
          : t,
      ),
    );
    setActiveThreadId(threadId);
    setScreen('chat');
  }, []);

  const openChatForItem = useCallback(
    (item: ReportItem) => {
      const actor = currentUser ?? DEMO_USER;
      const result = getOrCreateItemThread(threads, item, actor);
      setThreads(
        result.threads.map((t) =>
          t.id === result.targetThreadId ? { ...t, unreadCount: 0 } : t,
        ),
      );
      setSelectedReportId(null);
      setActiveThreadId(result.targetThreadId);
      setScreen('chat');
    },
    [currentUser, threads],
  );

  const openAdminSupportChat = useCallback(() => {
    if (!currentUser) {
      setUsers((prev) =>
        prev.some((u) => u.id === DEMO_USER.id) ? prev : [DEMO_USER, ...prev],
      );
      setCurrentUserId(DEMO_USER.id);
    }
    setInfoSheetOpen(false);
    const adminThread = threads.find((t) => t.kind === 'admin');
    if (adminThread) {
      openThread(adminThread.id);
    } else {
      setScreen('chat');
    }
  }, [currentUser, openThread, threads]);

  const sendMessage = useCallback(
    (threadId: string, text: string, imageUrl?: string) => {
      const trimmed = text.trim();
      if (!trimmed && !imageUrl) return;
      const actor = currentUser ?? DEMO_USER;
      const timestamp = formatTimeHHMM(new Date());

      const userMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        threadId,
        senderId: actor.id,
        senderName: actor.fullName,
        text: trimmed || 'Mengirim foto bukti kepemilikan barang.',
        imageUrl,
        timestamp,
        isRead: false,
      };

      const targetThread = threads.find((t) => t.id === threadId);
      if (!targetThread) return;

      setThreads((prev) =>
        prev.map((t) =>
          t.id === threadId
            ? {
                ...t,
                unreadCount: 0,
                messages: [...t.messages, userMsg],
              }
            : t,
        ),
      );

      setTypingThreadId(threadId);
      if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);

      replyTimerRef.current = window.setTimeout(() => {
        const replyText = generateSimulatedReply(targetThread, trimmed);
        const replyMsg: ChatMessage = {
          id: `msg-reply-${Date.now()}`,
          threadId,
          senderId: targetThread.participantId,
          senderName: targetThread.participantName,
          text: replyText,
          timestamp: formatTimeHHMM(new Date()),
          isRead: true,
        };

        setThreads((prev) =>
          prev.map((t) => {
            if (t.id !== threadId) return t;
            const markedReadMessages = t.messages.map((m) =>
              m.senderId === actor.id ? { ...m, isRead: true } : m,
            );
            return {
              ...t,
              messages: [...markedReadMessages, replyMsg],
            };
          }),
        );
        setTypingThreadId(null);

        showTopBanner({
          id: `banner-${Date.now()}`,
          title: targetThread.participantName,
          body: replyText,
          threadId,
        });
      }, 950);
    },
    [currentUser, showTopBanner, threads],
  );

  const value: AppContextValue = {
    users,
    currentUser,
    screen,
    authMode,
    reports,
    threads,
    activeThreadId,
    selectedReportId,
    infoSheetOpen,
    typingThreadId,
    topBanner,
    totalUnread,
    searchPresetZone,
    setSearchPresetZone,
    navigateTo,
    openAuth,
    setInfoSheetOpen,
    setSelectedReportId,
    setActiveThreadId,
    dismissTopBanner,
    loginDemoUser,
    loginWithCredentials,
    registerUser,
    logout,
    createReport,
    updateReportStatus,
    deleteReport,
    openChatForItem,
    openAdminSupportChat,
    openThread,
    sendMessage,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
