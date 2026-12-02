import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Send, Sparkles } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { AiBadge } from '../ui/AiBadge';
import { ChatThread } from '../../types';
import { cn } from '../../lib/utils';

interface MessagingScreenProps {
  threads: ChatThread[];
  activeThreadId: string | null;
  onSelectThread: (id: string | null) => void;
  onBack: () => void;
  onSendMessage: (threadId: string, text: string, mockReply?: string) => void;
  isReplyTyping: boolean;
}

export const MessagingScreen: React.FC<MessagingScreenProps> = ({
  threads,
  activeThreadId,
  onSelectThread,
  onBack,
  onSendMessage,
  isReplyTyping,
}) => {
  const [composer, setComposer] = useState('');
  const [pendingMockReply, setPendingMockReply] = useState<string | undefined>(undefined);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const activeThread = threads.find(t => t.id === activeThreadId) || null;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeThread?.messages.length, isReplyTyping]);

  const handleTapSuggestion = (text: string, mockReply: string) => {
    setComposer(text);
    setPendingMockReply(mockReply);
  };

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!activeThread || !composer.trim()) return;
    onSendMessage(activeThread.id, composer.trim(), pendingMockReply);
    setComposer('');
    setPendingMockReply(undefined);
  };

  if (!activeThread) {
    // Inbox list
    return (
      <div className="h-full flex flex-col bg-white">
        <div className="shrink-0 px-2 py-2 border-b border-linkedin-border flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-black/5 active:scale-95 transition"
            aria-label="Back"
          >
            <ChevronLeft className="w-6 h-6 text-linkedin-text" />
          </button>
          <h1 className="text-[17px] font-semibold text-linkedin-text">Messaging</h1>
          <div className="w-[44px]" />
        </div>

        <div className="px-4 py-2.5 bg-linkedin-bg border-b border-linkedin-border flex items-center justify-between">
          <AiBadge label="Copilot Conversation Coach active" compact />
          <span className="text-[11px] text-linkedin-secondary">Tap a thread</span>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar divide-y divide-linkedin-border">
          {threads.map(thread => {
            const lastMsg = thread.messages[thread.messages.length - 1];
            return (
              <button
                key={thread.id}
                type="button"
                onClick={() => onSelectThread(thread.id)}
                className="w-full px-4 py-3.5 flex items-start gap-3 hover:bg-black/[0.02] active:bg-black/[0.04] transition text-left"
              >
                <Avatar
                  name={thread.name}
                  bg={thread.avatarBg}
                  textColor={thread.avatarText}
                  size="md"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[15px] font-semibold text-linkedin-text truncate">
                      {thread.name}
                    </p>
                    <span className="text-[11px] text-linkedin-secondary shrink-0">
                      {thread.lastActive}
                    </span>
                  </div>
                  <p className="text-[12px] text-linkedin-secondary truncate">
                    {thread.headline}
                  </p>
                  <p
                    className={cn(
                      'text-[13px] truncate mt-1',
                      thread.unread
                        ? 'font-semibold text-linkedin-text'
                        : 'text-linkedin-secondary'
                    )}
                  >
                    {lastMsg?.sender === 'me' ? 'You: ' : ''}
                    {lastMsg?.text}
                  </p>
                </div>
                {thread.unread && (
                  <span className="w-2.5 h-2.5 rounded-full bg-linkedin-blue mt-2 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Active Chat Screen
  return (
    <div className="h-full flex flex-col bg-[#F8FAFC]">
      {/* Chat header */}
      <div className="shrink-0 bg-white border-b border-linkedin-border px-2 py-2 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onSelectThread(null)}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-black/5 active:scale-95 transition"
          aria-label="Back to inbox"
        >
          <ChevronLeft className="w-6 h-6 text-linkedin-text" />
        </button>
        <Avatar
          name={activeThread.name}
          bg={activeThread.avatarBg}
          textColor={activeThread.avatarText}
          size="sm"
        />
        <div className="min-w-0 flex-1">
          <h2 className="text-[15px] font-semibold text-linkedin-text leading-tight truncate">
            {activeThread.name}
          </h2>
          <p className="text-[11px] text-linkedin-secondary truncate">
            {activeThread.headline}
          </p>
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-3.5 py-3 space-y-3">
        <div className="flex justify-center">
          <AiBadge label="Copilot Conversation Coach · Review before sending" compact />
        </div>

        {activeThread.messages.map(msg => {
          const isMe = msg.sender === 'me';
          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.2 }}
              className={cn('flex flex-col', isMe ? 'items-end' : 'items-start')}
            >
              <div
                className={cn(
                  'max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[14px] leading-snug shadow-xs',
                  isMe
                    ? 'bg-linkedin-blue text-white rounded-br-sm'
                    : 'bg-white text-linkedin-text border border-linkedin-border rounded-bl-sm'
                )}
              >
                {msg.text}
              </div>
              <span className="text-[10px] text-linkedin-secondary mt-1 px-1">
                {msg.time}
              </span>
            </motion.div>
          );
        })}

        {isReplyTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-start"
          >
            <div className="bg-white border border-linkedin-border rounded-2xl rounded-bl-sm px-3.5 py-2.5 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-linkedin-secondary animate-bounce" />
              <span
                className="w-1.5 h-1.5 rounded-full bg-linkedin-secondary animate-bounce"
                style={{ animationDelay: '0.15s' }}
              />
              <span
                className="w-1.5 h-1.5 rounded-full bg-linkedin-secondary animate-bounce"
                style={{ animationDelay: '0.3s' }}
              />
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Copilot suggestion chips above composer */}
      <div className="shrink-0 bg-white border-t border-linkedin-border pt-2 pb-2.5">
        <div className="px-3 mb-1.5 flex items-center gap-1 text-[11px] font-semibold text-[#6366F1]">
          <Sparkles className="w-3 h-3" />
          <span>Copilot reply suggestions</span>
        </div>
        <div className="px-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2">
          {activeThread.suggestions.map(s => (
            <button
              key={s.label}
              type="button"
              onClick={() => handleTapSuggestion(s.text, s.mockReply)}
              className="shrink-0 ai-gradient-border rounded-full px-3 py-1.5 text-[12px] font-medium text-linkedin-text bg-white active:scale-95 transition"
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Composer */}
        <form onSubmit={handleSubmit} className="px-3 flex items-end gap-2">
          <textarea
            value={composer}
            onChange={e => setComposer(e.target.value)}
            rows={2}
            placeholder="Write a message or tap a Copilot suggestion…"
            className="flex-1 rounded-2xl bg-linkedin-bg px-3.5 py-2 text-[14px] text-linkedin-text focus:outline-none focus:ring-1 focus:ring-linkedin-blue resize-none"
          />
          <button
            type="submit"
            disabled={!composer.trim()}
            className="min-w-[44px] min-h-[44px] rounded-full bg-linkedin-blue text-white flex items-center justify-center disabled:opacity-40 active:scale-90 transition"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
