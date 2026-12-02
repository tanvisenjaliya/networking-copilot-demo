import React from 'react';
import { Check, ChevronLeft, Crown, Sparkles, Target, TrendingUp } from 'lucide-react';
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PREMIUM_CHART_DATA } from '../../data/mock';

interface PremiumScreenProps {
  onBack: () => void;
  onStartTrial: () => void;
}

const COMPARISON_ROWS = [
  { feature: 'Goal-based people discovery', free: '5/week', premium: 'Unlimited' },
  { feature: 'AI personalised note drafts', free: '10/day cap', premium: '10/day + tone memory' },
  { feature: 'Outreach acceptance analytics', free: '—', premium: 'Full funnel' },
  { feature: '1:1 AI interview & chat coaching', free: 'Basic chips', premium: 'Custom role prep' },
  { feature: 'Follow-up & gone-quiet alerts', free: 'Weekly', premium: 'Real-time smart timing' },
];

export const PremiumScreen: React.FC<PremiumScreenProps> = ({
  onBack,
  onStartTrial,
}) => {
  return (
    <div className="h-full flex flex-col bg-linkedin-bg">
      {/* Header */}
      <div className="shrink-0 bg-white border-b border-linkedin-border px-2 py-2 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-black/5 active:scale-95 transition"
          aria-label="Back"
        >
          <ChevronLeft className="w-6 h-6 text-linkedin-text" />
        </button>
        <div className="flex items-center gap-1.5">
          <Crown className="w-4 h-4 text-linkedin-gold" />
          <span className="text-[16px] font-semibold text-linkedin-text">
            Copilot Premium
          </span>
        </div>
        <div className="w-[44px]" />
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-3.5 space-y-3 pb-24">
        {/* Hero */}
        <div className="rounded-2xl p-4 bg-gradient-to-br from-[#FFF9EE] via-white to-[#FEF4E6] border border-linkedin-gold/35">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-linkedin-gold">
            <Crown className="w-3.5 h-3.5" /> Career Accelerator
          </span>
          <h1 className="mt-1.5 text-[19px] font-semibold text-linkedin-text leading-snug">
            Turn every connection into a warm career conversation
          </h1>
          <p className="mt-1 text-[13px] text-linkedin-secondary leading-snug">
            Built for active job switchers like Priya aiming to land PM interviews faster.
          </p>
        </div>

        {/* Outreach Analytics Chart */}
        <div className="bg-white rounded-2xl p-4 border border-linkedin-border">
          <div className="flex items-center justify-between mb-1">
            <div>
              <h2 className="text-[15px] font-semibold text-linkedin-text">
                Outreach acceptance rate
              </h2>
              <p className="text-[12px] text-linkedin-secondary">
                Copilot Premium vs standard outreach
              </p>
            </div>
            <span className="text-[13px] font-bold text-linkedin-success bg-linkedin-successLight px-2.5 py-0.5 rounded-full">
              49% (+23pp)
            </span>
          </div>

          <div className="h-[145px] mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={PREMIUM_CHART_DATA} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                <defs>
                  <linearGradient id="goldFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C37D16" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#C37D16" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#666' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#666' }} axisLine={false} tickLine={false} unit="%" />
                <Tooltip
                  contentStyle={{ borderRadius: 12, fontSize: 12 }}
                  formatter={(value: number) => [`${value}%`, '']}
                />
                <Area
                  type="monotone"
                  dataKey="free"
                  name="Free"
                  stroke="#9CA3AF"
                  strokeWidth={2}
                  fill="none"
                />
                <Area
                  type="monotone"
                  dataKey="copilot"
                  name="Copilot Premium"
                  stroke="#C37D16"
                  strokeWidth={2.5}
                  fill="url(#goldFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Feature highlights */}
        <div className="bg-white rounded-2xl p-4 border border-linkedin-border space-y-3">
          <h2 className="text-[15px] font-semibold text-linkedin-text">
            Included with Premium
          </h2>
          <div className="flex items-start gap-2.5">
            <Target className="w-4 h-4 text-linkedin-gold mt-0.5 shrink-0" />
            <div>
              <p className="text-[14px] font-semibold text-linkedin-text">
                Advanced candidate ranking
              </p>
              <p className="text-[12px] text-linkedin-secondary">
                Prioritises hiring managers with active team openings & warm alumni links.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-linkedin-gold mt-0.5 shrink-0" />
            <div>
              <p className="text-[14px] font-semibold text-linkedin-text">
                1:1 coaching prompts
              </p>
              <p className="text-[12px] text-linkedin-secondary">
                Custom coffee-chat agendas & APM mock prep questions per contact.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <TrendingUp className="w-4 h-4 text-linkedin-gold mt-0.5 shrink-0" />
            <div>
              <p className="text-[14px] font-semibold text-linkedin-text">
                Tone & hook A/B insights
              </p>
              <p className="text-[12px] text-linkedin-secondary">
                Learn which opening hook gets highest replies from Senior PMs.
              </p>
            </div>
          </div>
        </div>

        {/* Free vs Premium Comparison */}
        <div className="bg-white rounded-2xl border border-linkedin-border overflow-hidden">
          <div className="grid grid-cols-3 bg-[#F8FAFC] px-3.5 py-2.5 text-[11px] font-semibold text-linkedin-secondary border-b border-linkedin-border">
            <span>Capability</span>
            <span className="text-center">Free</span>
            <span className="text-center text-linkedin-gold">Premium</span>
          </div>
          <div className="divide-y divide-linkedin-border">
            {COMPARISON_ROWS.map(row => (
              <div key={row.feature} className="grid grid-cols-3 px-3.5 py-2.5 items-center text-[12px]">
                <span className="font-medium text-linkedin-text pr-2 leading-tight">
                  {row.feature}
                </span>
                <span className="text-center text-linkedin-secondary">{row.free}</span>
                <span className="text-center font-semibold text-linkedin-text flex items-center justify-center gap-1">
                  <Check className="w-3.5 h-3.5 text-linkedin-gold shrink-0" />
                  <span>{row.premium}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky bottom CTA */}
      <div className="shrink-0 bg-white border-t border-linkedin-border p-3.5">
        <button
          type="button"
          onClick={onStartTrial}
          className="w-full min-h-[46px] rounded-full bg-gradient-to-r from-[#C37D16] to-[#D97706] text-white text-[15px] font-semibold shadow-sm active:scale-[0.97] transition"
        >
          Try free for 1 month
        </button>
      </div>
    </div>
  );
};
