import React, { useState } from 'react';
import { ChevronLeft, RotateCcw, ShieldCheck, Sparkles } from 'lucide-react';
import { DEMO_GUIDE_STEPS } from '../../data/mock';
import { cn } from '../../lib/utils';

interface MobileDemoGuideScreenProps {
  currentStepId: string;
  onJump: (target: string) => void;
  onReset: () => void;
  onBack: () => void;
}

export const MobileDemoGuideScreen: React.FC<MobileDemoGuideScreenProps> = ({
  currentStepId,
  onJump,
  onReset,
  onBack,
}) => {
  return (
    <div className="h-full flex flex-col bg-linkedin-bg">
      <div className="shrink-0 bg-white border-b border-linkedin-border px-2 py-2 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-black/5"
          aria-label="Back"
        >
          <ChevronLeft className="w-6 h-6 text-linkedin-text" />
        </button>
        <h1 className="text-[16px] font-semibold text-linkedin-text">Demo guide</h1>
        <button
          type="button"
          onClick={onReset}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center text-linkedin-blue"
          aria-label="Reset demo"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-3 space-y-2">
        {DEMO_GUIDE_STEPS.map(step => {
          const active = currentStepId === step.id;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => onJump(step.target)}
              className={cn(
                'w-full text-left p-3.5 rounded-2xl border bg-white flex flex-col gap-0.5 active:scale-[0.98] transition',
                active ? 'border-linkedin-blue bg-linkedin-blueLight/40' : 'border-linkedin-border'
              )}
            >
              <span className="text-[14px] font-semibold text-linkedin-text">
                {step.label}
              </span>
              <span className="text-[12px] text-linkedin-secondary">{step.desc}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

interface SettingsScreenProps {
  onBack: () => void;
  onShowToast: (text: string, variant?: 'success' | 'ai' | 'info') => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  onBack,
  onShowToast,
}) => {
  const [dailyCapEnabled, setDailyCapEnabled] = useState(true);
  const [followUpNudges, setFollowUpNudges] = useState(true);
  const [reviewBeforeSend, setReviewBeforeSend] = useState(true);

  const toggleSetting = (
    setter: React.Dispatch<React.SetStateAction<boolean>>,
    val: boolean,
    label: string
  ) => {
    setter(!val);
    onShowToast(`${label} ${!val ? 'enabled' : 'paused'}`, 'info');
  };

  return (
    <div className="h-full flex flex-col bg-linkedin-bg">
      <div className="shrink-0 bg-white border-b border-linkedin-border px-2 py-2 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-black/5"
          aria-label="Back"
        >
          <ChevronLeft className="w-6 h-6 text-linkedin-text" />
        </button>
        <h1 className="text-[16px] font-semibold text-linkedin-text">Copilot Settings</h1>
        <div className="w-[44px]" />
      </div>

      <div className="p-3 space-y-3">
        <div className="bg-white rounded-2xl border border-linkedin-border divide-y divide-linkedin-border">
          <div className="p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[14px] font-semibold text-linkedin-text flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-linkedin-success" />
                Inbox protection cap (10/day)
              </p>
              <p className="text-[12px] text-linkedin-secondary mt-0.5">
                Prevents automated spam and protects sender reputation
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleSetting(setDailyCapEnabled, dailyCapEnabled, 'Inbox protection cap')}
              className={cn(
                'w-12 h-7 rounded-full p-1 transition',
                dailyCapEnabled ? 'bg-linkedin-success' : 'bg-black/20'
              )}
            >
              <div
                className={cn(
                  'w-5 h-5 rounded-full bg-white transition-transform',
                  dailyCapEnabled ? 'translate-x-5' : 'translate-x-0'
                )}
              />
            </button>
          </div>

          <div className="p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[14px] font-semibold text-linkedin-text flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-linkedin-blue" />
                Smart follow-up reminders
              </p>
              <p className="text-[12px] text-linkedin-secondary mt-0.5">
                Nudge after acceptance without reply (days 3–5)
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleSetting(setFollowUpNudges, followUpNudges, 'Follow-up reminders')}
              className={cn(
                'w-12 h-7 rounded-full p-1 transition',
                followUpNudges ? 'bg-linkedin-blue' : 'bg-black/20'
              )}
            >
              <div
                className={cn(
                  'w-5 h-5 rounded-full bg-white transition-transform',
                  followUpNudges ? 'translate-x-5' : 'translate-x-0'
                )}
              />
            </button>
          </div>

          <div className="p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[14px] font-semibold text-linkedin-text">
                Always review AI drafts before sending
              </p>
              <p className="text-[12px] text-linkedin-secondary mt-0.5">
                Human-in-the-loop confirmation required
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleSetting(setReviewBeforeSend, reviewBeforeSend, 'Review before sending')}
              className={cn(
                'w-12 h-7 rounded-full p-1 transition',
                reviewBeforeSend ? 'bg-linkedin-blue' : 'bg-black/20'
              )}
            >
              <div
                className={cn(
                  'w-5 h-5 rounded-full bg-white transition-transform',
                  reviewBeforeSend ? 'translate-x-5' : 'translate-x-0'
                )}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
