import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  BookOpen,
  ChevronRight,
  Crown,
  Settings,
  X,
} from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { PERSONA } from '../../data/mock';

interface SideDrawerProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (target: 'premium' | 'dashboard' | 'demo-guide' | 'settings') => void;
}

export const SideDrawer: React.FC<SideDrawerProps> = ({
  open,
  onClose,
  onNavigate,
}) => {
  return (
    <AnimatePresence>
      {open && (
        <div className="absolute inset-0 z-50 flex">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/45"
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 35 }}
            className="relative z-10 w-[82%] max-w-[310px] h-full bg-white shadow-2xl flex flex-col justify-between"
          >
            <div>
              {/* Profile header */}
              <div className="p-4 border-b border-linkedin-border">
                <div className="flex items-start justify-between">
                  <Avatar
                    name={PERSONA.name}
                    bg={PERSONA.avatarBg}
                    textColor={PERSONA.avatarText}
                    size="lg"
                  />
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-9 h-9 rounded-full flex items-center justify-center text-linkedin-secondary hover:bg-black/5"
                    aria-label="Close drawer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <h2 className="mt-3 text-[18px] font-semibold text-linkedin-text">
                  {PERSONA.name}
                </h2>
                <p className="text-[13px] text-linkedin-secondary leading-snug">
                  {PERSONA.headline} · {PERSONA.education}
                </p>
                <p className="text-[12px] text-linkedin-secondary mt-1">
                  {PERSONA.location} · <span className="font-semibold text-linkedin-blue">{PERSONA.connections} connections</span>
                </p>
                <div className="flex flex-wrap gap-1 mt-2.5">
                  {PERSONA.skills.map(skill => (
                    <span
                      key={skill}
                      className="text-[11px] px-2 py-0.5 rounded-full bg-linkedin-bg text-linkedin-secondary font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Drawer links */}
              <div className="py-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('premium');
                  }}
                  className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-linkedin-goldLight/60 active:scale-[0.98] transition text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-linkedin-goldLight flex items-center justify-center">
                      <Crown className="w-4 h-4 text-linkedin-gold" />
                    </div>
                    <div>
                      <p className="text-[15px] font-semibold text-linkedin-text">
                        Copilot Premium
                      </p>
                      <p className="text-[12px] text-linkedin-gold font-medium">
                        Try free for 1 month
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-linkedin-secondary" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('dashboard');
                  }}
                  className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-black/5 active:scale-[0.98] transition text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-linkedin-blueLight flex items-center justify-center">
                      <BarChart3 className="w-4 h-4 text-linkedin-blue" />
                    </div>
                    <div>
                      <p className="text-[15px] font-semibold text-linkedin-text">
                        PM view: Growth Dashboard
                      </p>
                      <p className="text-[12px] text-linkedin-secondary">
                        North Star, Experiments & KPIs
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-linkedin-secondary" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('demo-guide');
                  }}
                  className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-black/5 active:scale-[0.98] transition text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                      <BookOpen className="w-4 h-4 text-linkedin-text" />
                    </div>
                    <div>
                      <p className="text-[15px] font-medium text-linkedin-text">
                        Demo guide
                      </p>
                      <p className="text-[12px] text-linkedin-secondary">
                        10-step walkthrough checklist
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-linkedin-secondary" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('settings');
                  }}
                  className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-black/5 active:scale-[0.98] transition text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                      <Settings className="w-4 h-4 text-linkedin-secondary" />
                    </div>
                    <p className="text-[15px] font-medium text-linkedin-text">Settings</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-linkedin-secondary" />
                </button>
              </div>
            </div>

            {/* Footer credit */}
            <div className="px-4 py-3 border-t border-linkedin-border">
              <p className="text-[11px] text-linkedin-secondary">
                Concept demo · Tanvi Senjaliya
              </p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
