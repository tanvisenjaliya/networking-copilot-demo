import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Calendar,
  Check,
  ChevronLeft,
  Compass,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import { GOAL_CATEGORIES, INITIAL_UNDERSTANDING } from '../../data/mock';
import { AiBadge } from '../ui/AiBadge';
import { cn } from '../../lib/utils';

interface OnboardingFlowProps {
  step: 1 | 2 | 3;
  goalCategory: string;
  goalText: string;
  timelineMonths: 3 | 6 | 12;
  onChangeStep: (step: 1 | 2 | 3) => void;
  onSelectCategory: (id: string) => void;
  onChangeGoalText: (text: string) => void;
  onChangeTimeline: (months: 3 | 6 | 12) => void;
  onBack: () => void;
  onComplete: () => void;
}

const ICON_MAP = {
  Compass,
  Sparkles,
  Users,
  Briefcase,
};

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({
  step,
  goalCategory,
  goalText,
  timelineMonths,
  onChangeStep,
  onSelectCategory,
  onChangeGoalText,
  onChangeTimeline,
  onBack,
  onComplete,
}) => {
  const [isThinking, setIsThinking] = useState(false);

  const handlePlan = () => {
    setIsThinking(true);
    setTimeout(() => {
      setIsThinking(false);
      onChangeStep(3);
    }, 1250);
  };

  useEffect(() => {
    setIsThinking(false);
  }, [step]);

  return (
    <div className="h-full flex flex-col bg-linkedin-bg">
      {/* Pushed screen top bar with back chevron and step dots */}
      <div className="shrink-0 bg-white border-b border-linkedin-border px-2 py-2 flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            if (step === 1) onBack();
            else onChangeStep((step - 1) as 1 | 2);
          }}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-black/5 active:scale-95 transition"
          aria-label="Back"
        >
          <ChevronLeft className="w-6 h-6 text-linkedin-text" />
        </button>

        {/* Step dots */}
        <div className="flex items-center gap-1.5">
          {[1, 2, 3].map(s => (
            <span
              key={s}
              className={cn(
                'h-2 rounded-full transition-all duration-300',
                step === s ? 'w-6 bg-linkedin-blue' : step > s ? 'w-2 bg-linkedin-blue/50' : 'w-2 bg-black/15'
              )}
            />
          ))}
        </div>

        <div className="w-[44px]" />
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-4 pb-24">
        {isThinking ? (
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-2 text-linkedin-blue">
              <Sparkles className="w-5 h-5 animate-pulse" />
              <p className="text-[16px] font-semibold">Understanding your goal…</p>
            </div>
            <p className="text-[13px] text-linkedin-secondary">
              Mapping Priya’s Kirana Cart analytics experience against PM competencies…
            </p>
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="bg-white rounded-2xl p-4 border border-linkedin-border space-y-2.5">
                <div className="h-4 w-1/3 rounded shimmer-bg" />
                <div className="h-3.5 w-full rounded shimmer-bg" />
                <div className="h-3.5 w-4/5 rounded shimmer-bg" />
              </div>
            ))}
          </div>
        ) : step === 1 ? (
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div>
              <AiBadge label="Copilot Setup · Step 1 of 3" />
              <h1 className="mt-2.5 text-[20px] font-semibold text-linkedin-text leading-snug">
                What's your networking goal?
              </h1>
              <p className="mt-1 text-[14px] text-linkedin-secondary">
                Copilot tailors who you discover, what you say, and when to follow up.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              {GOAL_CATEGORIES.map(cat => {
                const Icon = ICON_MAP[cat.iconName];
                const selected = goalCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className={cn(
                      'relative rounded-2xl p-4 text-left transition active:scale-[0.97] min-h-[126px] flex flex-col justify-between bg-white',
                      selected
                        ? 'border-2 border-linkedin-blue bg-linkedin-blueLight/40 shadow-sm'
                        : 'border border-linkedin-border hover:border-black/20'
                    )}
                  >
                    <div className="flex items-start justify-between">
                      <div
                        className={cn(
                          'w-10 h-10 rounded-xl flex items-center justify-center',
                          selected ? 'bg-linkedin-blue text-white' : 'bg-linkedin-bg text-linkedin-text'
                        )}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      {selected && (
                        <div className="w-5 h-5 rounded-full bg-linkedin-blue text-white flex items-center justify-center">
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        </div>
                      )}
                    </div>
                    <div className="mt-3">
                      <p className="text-[15px] font-semibold text-linkedin-text leading-tight">
                        {cat.label}
                      </p>
                      <p className="text-[12px] text-linkedin-secondary mt-0.5 leading-snug">
                        {cat.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : step === 2 ? (
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div>
              <AiBadge label="Copilot Setup · Step 2 of 3" />
              <h1 className="mt-2.5 text-[20px] font-semibold text-linkedin-text leading-snug">
                Describe your goal in your own words
              </h1>
              <p className="mt-1 text-[14px] text-linkedin-secondary">
                Be specific about the role or outcome you want.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-3.5 border border-linkedin-border">
              <textarea
                value={goalText}
                onChange={e => onChangeGoalText(e.target.value)}
                rows={4}
                className="w-full text-[15px] text-linkedin-text leading-relaxed focus:outline-none resize-none"
              />
              <div className="pt-2 border-t border-linkedin-border flex items-center justify-between text-[12px] text-linkedin-secondary">
                <span>Using profile context: Kirana Cart · 2.5 yrs</span>
                <span>{goalText.length} chars</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-3.5 border border-linkedin-border">
              <p className="text-[13px] font-semibold text-linkedin-text mb-2.5">
                Target timeline
              </p>
              <div className="grid grid-cols-3 gap-2">
                {([3, 6, 12] as const).map(m => {
                  const active = timelineMonths === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => onChangeTimeline(m)}
                      className={cn(
                        'min-h-[44px] rounded-full text-[14px] font-semibold border transition active:scale-95',
                        active
                          ? 'bg-linkedin-blue text-white border-linkedin-blue'
                          : 'bg-white text-linkedin-text border-black/15'
                      )}
                    >
                      {m} months
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-3"
          >
            <div>
              <AiBadge label="Copilot understands" />
              <h1 className="mt-2 text-[20px] font-semibold text-linkedin-text leading-snug">
                Your personalised networking blueprint
              </h1>
            </div>

            {/* Objective & Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="bg-white rounded-2xl p-3.5 ai-gradient-border space-y-2"
            >
              <div className="flex items-start gap-2.5">
                <Target className="w-4 h-4 text-linkedin-blue mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-linkedin-secondary">
                    Objective
                  </p>
                  <p className="text-[15px] font-semibold text-linkedin-text leading-snug">
                    {INITIAL_UNDERSTANDING.objective}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 pt-2 border-t border-linkedin-border">
                <Calendar className="w-4 h-4 text-linkedin-blue mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-linkedin-secondary">
                    Timeline
                  </p>
                  <p className="text-[14px] font-medium text-linkedin-text">
                    {timelineMonths} months (target interviews by Month {Math.max(2, timelineMonths - 2)})
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Strengths & Gaps */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
              className="grid grid-cols-1 gap-2.5"
            >
              <div className="bg-white rounded-2xl p-3.5 border border-linkedin-border">
                <p className="text-[13px] font-semibold text-linkedin-success mb-2 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4" /> 3 Transferable strengths
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {INITIAL_UNDERSTANDING.strengths.map(s => (
                    <span
                      key={s}
                      className="text-[12px] font-medium px-2.5 py-1 rounded-full bg-linkedin-successLight text-linkedin-success"
                    >
                      ✓ {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-3.5 border border-linkedin-border">
                <p className="text-[13px] font-semibold text-[#9A5B04] mb-2">
                  3 Gaps to bridge via conversations
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {INITIAL_UNDERSTANDING.gaps.map(g => (
                    <span
                      key={g}
                      className="text-[12px] font-medium px-2.5 py-1 rounded-full bg-linkedin-goldLight text-[#9A5B04]"
                    >
                      • {g}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Target people types */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.19 }}
              className="bg-white rounded-2xl p-3.5 border border-linkedin-border"
            >
              <p className="text-[13px] font-semibold text-linkedin-text mb-2">
                4 Target people types
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {INITIAL_UNDERSTANDING.targets.map(t => (
                  <div
                    key={t}
                    className="text-[12px] font-medium text-linkedin-text bg-linkedin-bg rounded-xl px-2.5 py-2"
                  >
                    {t}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Weekly plan */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.26 }}
              className="bg-white rounded-2xl p-3.5 border border-linkedin-border"
            >
              <p className="text-[13px] font-semibold text-linkedin-text mb-2">
                Weekly networking rhythm
              </p>
              <ul className="space-y-1.5">
                {INITIAL_UNDERSTANDING.weeklyPlan.map((item, idx) => (
                  <li key={item} className="flex items-center gap-2 text-[13px] text-linkedin-text">
                    <span className="w-5 h-5 rounded-full bg-linkedin-blueLight text-linkedin-blue text-[11px] font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* Sticky bottom action */}
      {!isThinking && (
        <div className="shrink-0 bg-white border-t border-linkedin-border p-3.5">
          {step === 1 && (
            <button
              type="button"
              onClick={() => onChangeStep(2)}
              className="w-full min-h-[46px] rounded-full bg-linkedin-blue text-white text-[15px] font-semibold active:scale-[0.97] transition"
            >
              Continue
            </button>
          )}
          {step === 2 && (
            <button
              type="button"
              onClick={handlePlan}
              className="w-full min-h-[46px] rounded-full bg-linkedin-blue text-white text-[15px] font-semibold flex items-center justify-center gap-2 active:scale-[0.97] transition"
            >
              <Sparkles className="w-4 h-4" />
              <span>Let Copilot plan</span>
            </button>
          )}
          {step === 3 && (
            <button
              type="button"
              onClick={onComplete}
              className="w-full min-h-[46px] rounded-full bg-linkedin-blue text-white text-[15px] font-semibold active:scale-[0.97] transition"
            >
              Show me who to connect with
            </button>
          )}
        </div>
      )}
    </div>
  );
};
