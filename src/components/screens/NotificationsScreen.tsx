import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Sparkles } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { NotificationItem } from '../../types';
import { cn } from '../../lib/utils';

interface NotificationsScreenProps {
  notifications: NotificationItem[];
  onTapNotification: (item: NotificationItem) => void;
  onMarkAllRead: () => void;
}

export const NotificationsScreen: React.FC<NotificationsScreenProps> = ({
  notifications,
  onTapNotification,
  onMarkAllRead,
}) => {
  return (
    <div className="pb-4">
      <div className="bg-white border-b border-linkedin-border px-4 py-2.5 flex items-center justify-between">
        <h1 className="text-[17px] font-semibold text-linkedin-text">Notifications</h1>
        <button
          type="button"
          onClick={onMarkAllRead}
          className="text-[12px] font-semibold text-linkedin-blue active:scale-95 transition"
        >
          Mark all read
        </button>
      </div>

      <div className="divide-y divide-linkedin-border bg-white">
        {notifications.map((n, idx) => (
          <motion.button
            key={n.id}
            type="button"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.04 }}
            onClick={() => onTapNotification(n)}
            className={cn(
              'w-full px-4 py-3.5 flex items-start gap-3 text-left transition active:bg-black/[0.04]',
              n.unread ? 'bg-linkedin-blueLight/35' : 'bg-white'
            )}
          >
            <Avatar
              name={n.title}
              bg={n.avatarBg}
              textColor={n.avatarText}
              size="md"
              badge={
                n.isCopilot ? (
                  <span className="w-5 h-5 rounded-full bg-white shadow-sm border border-[#6366F1]/30 flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-[#6366F1]" />
                  </span>
                ) : undefined
              }
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                {n.isCopilot ? (
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-[#6366F1]">
                    Copilot nudge
                  </span>
                ) : (
                  <span className="text-[10px] font-medium text-linkedin-secondary">
                    Activity
                  </span>
                )}
                <span className="text-[11px] text-linkedin-secondary">{n.time}</span>
              </div>
              <p className="text-[14px] font-semibold text-linkedin-text leading-snug mt-0.5">
                {n.title}
              </p>
              <p className="text-[13px] text-linkedin-secondary leading-snug mt-0.5">
                {n.subtitle}
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-linkedin-secondary mt-3 shrink-0" />
          </motion.button>
        ))}
      </div>
    </div>
  );
};
