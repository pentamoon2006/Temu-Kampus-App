import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCheck,
  ImagePlus,
  MapPin,
  Search,
  Send,
  ShieldCheck,
  User as UserIcon,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { QUICK_REPLIES } from '../data/seedData';
import { getStatusVisual } from '../components/ItemCard';

export function ChatPage() {
  const {
    threads,
    activeThreadId,
    openThread,
    sendMessage,
    typingThreadId,
    currentUser,
  } = useApp();

  const [tab, setTab] = useState<'user' | 'admin'>('user');
  const [searchQuery, setSearchQuery] = useState('');
  const [draft, setDraft] = useState('');
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const activeThread = useMemo(
    () => threads.find((t) => t.id === activeThreadId) ?? null,
    [threads, activeThreadId],
  );

  const filteredThreads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return threads.filter((t) => {
      if (t.kind !== tab) return false;
      if (!q) return true;
      return (
        t.participantName.toLowerCase().includes(q) ||
        (t.relatedItemTitle ?? '').toLowerCase().includes(q)
      );
    });
  }, [threads, tab, searchQuery]);

  const userUnread = useMemo(
    () =>
      threads
        .filter((t) => t.kind === 'user')
        .reduce((acc, t) => acc + t.unreadCount, 0),
    [threads],
  );
  const adminUnread = useMemo(
    () =>
      threads
        .filter((t) => t.kind === 'admin')
        .reduce((acc, t) => acc + t.unreadCount, 0),
    [threads],
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeThread?.messages.length, typingThreadId]);

  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThread || !draft.trim()) return;
    sendMessage(activeThread.id, draft);
    setDraft('');
  };

  const handlePhotoProof = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !activeThread) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        sendMessage(
          activeThread.id,
          'Berikut foto bukti kepemilikan barang.',
          reader.result,
        );
      }
    };
    reader.readAsDataURL(file);
  };

  // CHAT ROOM VIEW
  if (activeThread) {
    const isTyping = typingThreadId === activeThread.id;
    const statusVisual = activeThread.relatedItemStatus
      ? getStatusVisual(activeThread.relatedItemStatus)
      : null;

    return (
      <div className="flex-1 flex flex-col min-h-0 bg-gradient-to-b from-[#FFFDF7]/60 to-[#EEF6F0]/70">
        {/* Participant Strip & Sticky Item Card */}
        <div className="px-3.5 pt-2.5 pb-2.5 bg-[#FFFDF7]/92 backdrop-blur-xl border-b border-[#A9C7E8]/35 shadow-sm space-y-2 shrink-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-[#133829] text-[#FFFDF7] flex items-center justify-center shrink-0">
                {activeThread.kind === 'admin' ? (
                  <ShieldCheck className="w-4 h-4 text-[#FFE3A3]" />
                ) : (
                  <UserIcon className="w-4 h-4 text-[#B9DCC5]" />
                )}
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-xs font-bold text-[#122B22] truncate">
                  {activeThread.participantName}
                </h2>
                <p className="text-[11px] text-[#556B62] truncate">
                  {isTyping
                    ? 'Sedang mengetik...'
                    : activeThread.participantSubtitle}
                </p>
              </div>
            </div>
          </div>

          {activeThread.relatedItemTitle && (
            <div className="flex items-center gap-2.5 p-2 rounded-2xl bg-[#A9C7E8]/25 border border-[#A9C7E8]/45">
              {activeThread.relatedItemImage && (
                <img
                  src={activeThread.relatedItemImage}
                  alt={activeThread.relatedItemTitle}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-xl object-cover shrink-0 bg-[#FFFDF7]"
                />
              )}
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-[#122B22] truncate">
                  {activeThread.relatedItemTitle}
                </p>
                <div className="flex items-center gap-1.5 text-[11px] text-[#475D54] mt-0.5">
                  <MapPin className="w-3 h-3 text-[#133829] shrink-0" />
                  <span className="truncate">
                    {activeThread.relatedItemLocation}
                  </span>
                  {statusVisual && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className={`font-semibold ${statusVisual.textClass}`}>
                        {statusVisual.label}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Messages Thread */}
        <div
          className="flex-1 overflow-y-auto px-3.5 py-3 space-y-2.5 no-scrollbar"
          data-testid="chat-messages-list"
        >
          {activeThread.messages.map((msg) => {
            const isMine = msg.senderId === currentUser?.id;
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  isMine ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                    isMine
                      ? 'bg-[#133829] text-[#FFFDF7] rounded-br-sm'
                      : 'bg-[#FFFDF7] text-[#122B22] border border-[#A9C7E8]/45 rounded-bl-sm'
                  }`}
                >
                  {msg.imageUrl && (
                    <img
                      src={msg.imageUrl}
                      alt="Lampiran bukti"
                      referrerPolicy="no-referrer"
                      className="w-44 h-32 object-cover rounded-xl mb-2"
                    />
                  )}
                  <p>{msg.text}</p>
                  <div
                    className={`mt-1 flex items-center justify-end gap-1 text-[10px] font-mono-num ${
                      isMine ? 'text-[#B9DCC5]' : 'text-[#7D9189]'
                    }`}
                  >
                    <span>{msg.timestamp}</span>
                    {isMine &&
                      (msg.isRead ? (
                        <CheckCheck className="w-3.5 h-3.5 text-[#A9C7E8]" />
                      ) : (
                        <Check className="w-3.5 h-3.5 text-[#B9DCC5]" />
                      ))}
                  </div>
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-start">
              <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-[#FFFDF7] border border-[#A9C7E8]/45 shadow-sm flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#133829] animate-typing-dot-1" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#133829] animate-typing-dot-2" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#133829] animate-typing-dot-3" />
                <span className="text-[11px] text-[#556B62] ml-1">
                  Mengetik...
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Horizontal Scrollable Quick Replies */}
        <div className="px-3 pt-2 pb-1.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar bg-[#FFFDF7]/85 border-t border-[#A9C7E8]/35 shrink-0">
          {QUICK_REPLIES.map((qr) => (
            <button
              key={qr}
              type="button"
              onClick={() => sendMessage(activeThread.id, qr)}
              className="h-8 px-3 rounded-full bg-[#FFFDF7] border border-[#A9C7E8] text-[#133829] text-[11px] font-semibold whitespace-nowrap shrink-0 hover:bg-[#A9C7E8]/25 active:scale-95 transition-all"
            >
              {qr}
            </button>
          ))}
        </div>

        {/* Chat Input Bar */}
        <form
          onSubmit={handleSendText}
          className="px-3 py-2.5 bg-[#FFFDF7]/95 backdrop-blur-xl border-t border-[#A9C7E8]/35 flex items-center gap-2 shrink-0"
        >
          <label
            htmlFor="chat-proof-upload"
            aria-label="Lampirkan foto bukti"
            className="min-h-[42px] min-w-[42px] rounded-xl bg-[#A9C7E8]/30 text-[#133829] flex items-center justify-center cursor-pointer hover:bg-[#A9C7E8]/50 transition-colors shrink-0"
          >
            <ImagePlus className="w-4 h-4" />
            <input
              id="chat-proof-upload"
              type="file"
              accept="image/*"
              onChange={handlePhotoProof}
              className="sr-only"
            />
          </label>

          <input
            type="text"
            aria-label="Tulis pesan"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Tulis pesan atau konfirmasi..."
            className="flex-1 h-10 px-3.5 rounded-xl bg-[#A9C7E8]/20 text-xs text-[#122B22] placeholder:text-[#6B8077] focus:outline-none focus:ring-2 focus:ring-[#133829]"
          />

          <button
            type="submit"
            aria-label="Kirim pesan"
            disabled={!draft.trim()}
            className="min-h-[42px] min-w-[42px] rounded-xl bg-[#133829] text-[#FFFDF7] flex items-center justify-center disabled:opacity-45 active:scale-95 transition-all shrink-0"
          >
            <Send className="w-4 h-4 text-[#FFE3A3]" />
          </button>
        </form>
      </div>
    );
  }

  // INBOX LIST VIEW
  return (
    <div className="px-4 pt-3 pb-6 space-y-3.5">
      {/* Search Conversations */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#556B62] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          aria-label="Cari obrolan atau barang"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari nama pengguna atau barang..."
          className="w-full h-10 pl-10 pr-3.5 rounded-2xl bg-[#FFFDF7]/95 backdrop-blur-xl border border-[#A9C7E8]/50 text-xs text-[#122B22] placeholder:text-[#7D9189] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#133829]"
        />
      </div>

      {/* Tabs: Chat Pengguna vs Chat Admin/CS */}
      <div className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-[#FFFDF7]/85 backdrop-blur-xl border border-[#A9C7E8]/45 shadow-sm">
        <button
          type="button"
          onClick={() => setTab('user')}
          className={`h-10 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
            tab === 'user'
              ? 'bg-[#133829] text-[#FFFDF7] shadow-sm'
              : 'text-[#475D54] hover:text-[#122B22]'
          }`}
        >
          <span>Chat Pengguna</span>
          {userUnread > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-[#FFE3A3] text-[#4A3200] text-[10px] font-mono-num leading-none">
              {userUnread}
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={() => setTab('admin')}
          className={`h-10 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
            tab === 'admin'
              ? 'bg-[#133829] text-[#FFFDF7] shadow-sm'
              : 'text-[#475D54] hover:text-[#122B22]'
          }`}
        >
          <span>Chat Admin/CS</span>
          {adminUnread > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-[#FFE3A3] text-[#4A3200] text-[10px] font-mono-num leading-none">
              {adminUnread}
            </span>
          )}
        </button>
      </div>

      {/* Conversation List */}
      {filteredThreads.length === 0 ? (
        <div className="p-6 rounded-3xl bg-[#FFFDF7]/85 backdrop-blur-xl border border-[#A9C7E8]/45 text-center space-y-1.5">
          <p className="text-sm font-bold text-[#122B22]">Belum ada obrolan</p>
          <p className="text-xs text-[#556B62]">
            Pilih barang di Beranda lalu tekan &ldquo;Chat Pelapor / Klaim
            Barang&rdquo;.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5" data-testid="chat-thread-list">
          {filteredThreads.map((thread) => {
            const lastMsg = thread.messages[thread.messages.length - 1];
            return (
              <button
                key={thread.id}
                type="button"
                onClick={() => openThread(thread.id)}
                className="w-full text-left p-3 rounded-3xl bg-[#FFFDF7]/90 backdrop-blur-xl border border-[#A9C7E8]/45 shadow-sm hover:bg-[#FFFDF7] transition-all flex items-center gap-3 active:scale-[0.99]"
              >
                <div className="relative w-12 h-12 rounded-2xl bg-[#133829] text-[#FFFDF7] flex items-center justify-center shrink-0">
                  {thread.kind === 'admin' ? (
                    <ShieldCheck className="w-5 h-5 text-[#FFE3A3]" />
                  ) : (
                    <UserIcon className="w-5 h-5 text-[#B9DCC5]" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-[#122B22] truncate">
                      {thread.participantName}
                    </h3>
                    <span className="text-[11px] font-mono-num text-[#7D9189] shrink-0">
                      {lastMsg?.timestamp ?? ''}
                    </span>
                  </div>

                  {thread.relatedItemTitle && (
                    <p className="text-[11px] font-semibold text-[#133829] truncate">
                      {thread.relatedItemTitle}
                    </p>
                  )}

                  <div className="flex items-center justify-between gap-2 mt-0.5">
                    <p className="text-xs text-[#475D54] truncate">
                      {lastMsg?.text ?? 'Mulai percakapan'}
                    </p>
                    {thread.unreadCount > 0 && (
                      <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#FFE3A3] text-[#4A3200] text-[10px] font-bold font-mono-num flex items-center justify-center shrink-0">
                        {thread.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
