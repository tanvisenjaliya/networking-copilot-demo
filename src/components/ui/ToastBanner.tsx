import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, Sparkles } from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  variant?: 'success' | 'ai' | 'info';
}

interface ToastBannerProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export const ToastBanner: React.FC<ToastBannerProps> = ({ toast, onDismiss }) => {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ y: -64, opacity: 0, scale: 0.96 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -64, opacity: 0, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          onClick={onDismiss}
          className="absolute top-[52px] left-3 right-3 z-50 cursor-pointer"
        >
          <div className="bg-white/95 backdrop-blur-md shadow-lg rounded-2xl px-3.5 py-2.5 border border-black/10 flex items-center gap-2.5">
            {toast.variant === 'ai' ? (
              <div className="w-6 h-6 rounded-full ai-gradient-bg flex items-center justify-center shrink-0">
                <Sparkles className="w-3.5 h-3.5 text-[#6366F1]" />
              </div>
            ) : toast.variant === 'info' ? (
              <div className="w-6 h-6 rounded-full bg-linkedin-blueLight flex items-center justify-center shrink-0">
                <Info className="w-3.5 h-3.5 text-linkedin-blue" />
              </div>
            ) : (
              <div className="w-6 h-6 rounded-full bg-linkedin-successLight flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5 text-linkedin-success" />
              </div>
            )}
            <p className="text-[13px] font-medium text-linkedin-text leading-snug flex-1">
              {toast.text}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
