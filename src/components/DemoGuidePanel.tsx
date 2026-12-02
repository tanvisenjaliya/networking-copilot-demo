import React from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { DEMO_GUIDE_STEPS } from '../data/mock';
import { cn } from '../lib/utils';

interface DemoGuidePanelProps {
  currentStepId: string;
  onJump: (target: string) => void;
  onReset: () => void;
}

export const DemoGuidePanel: React.FC<DemoGuidePanelProps> = ({
  currentStepId,
  onJump,
  onReset,
}) => {
  return (
    <aside className="hidden lg:flex flex-col w-[272px] shrink-0 bg-white/90 backdrop-blur-md rounded-2xl border border-black/10 shadow-sm p-4 max-h-[844px]">
      <div className="flex items-center justify-between pb-3 border-b border-linkedin-border">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg ai-gradient-bg flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-[#0A66C2]" />
          </div>
          <div>
            <h2 className="text-[14px] font-semibold text-linkedin-text leading-tight">
              Demo guide
            </h2>
            <p className="text-[11px] text-linkedin-secondary">Click any step to jump</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onReset}
          title="Reset demo state"
          className="px-2 py-1 rounded-lg text-[11px] font-medium text-linkedin-secondary hover:bg-black/5 flex items-center gap-1 active:scale-95 transition"
        >
          <RotateCcw className="w-3 h-3" />
          Reset
        </button>
      </div>

      <ol className="mt-3 space-y-1 overflow-y-auto no-scrollbar flex-1">
        {DEMO_GUIDE_STEPS.map(step => {
          const active = currentStepId === step.id;
          return (
            <li key={step.id}>
              <button
                type="button"
                onClick={() => onJump(step.target)}
                className={cn(
                  'w-full text-left px-2.5 py-2 rounded-xl transition flex flex-col gap-0.5 active:scale-[0.98]',
                  active
                    ? 'bg-linkedin-blueLight border border-linkedin-blue/25'
                    : 'hover:bg-black/[0.03] border border-transparent'
                )}
              >
                <span
                  className={cn(
                    'text-[13px] font-semibold leading-tight',
                    active ? 'text-linkedin-blue' : 'text-linkedin-text'
                  )}
                >
                  {step.label}
                </span>
                <span className="text-[11px] text-linkedin-secondary leading-snug">
                  {step.desc}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="pt-3 mt-2 border-t border-linkedin-border text-[11px] text-linkedin-secondary leading-snug">
        Interactive iOS walkthrough · All actions simulated locally.
      </div>
    </aside>
  );
};
