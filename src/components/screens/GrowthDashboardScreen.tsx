import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  FlaskConical,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Line, LineChart, ResponsiveContainer } from 'recharts';
import {
  EXPERIMENTS_DATA,
  KPI_GROUPS,
  METRIC_CHAIN,
  PRODUCT_ROADMAP,
} from '../../data/mock';
import { cn } from '../../lib/utils';

interface GrowthDashboardScreenProps {
  onBack: () => void;
}

export const GrowthDashboardScreen: React.FC<GrowthDashboardScreenProps> = ({
  onBack,
}) => {
  const [selectedExp, setSelectedExp] = useState<'exp1' | 'exp2' | 'exp3'>('exp1');
  const [northStarVal, setNorthStarVal] = useState(124000);
  const [litChainIdx, setLitChainIdx] = useState(0);

  // Count-up North Star animation
  useEffect(() => {
    const target = 184200;
    const steps = 24;
    let current = 124000;
    const stepVal = (target - current) / steps;
    const timer = setInterval(() => {
      current += stepVal;
      if (current >= target) {
        setNorthStarVal(target);
        clearInterval(timer);
      } else {
        setNorthStarVal(Math.round(current));
      }
    }, 30);
    return () => clearInterval(timer);
  }, []);

  // Step-by-step metric chain highlight
  useEffect(() => {
    const timer = setInterval(() => {
      setLitChainIdx(prev => (prev < METRIC_CHAIN.length - 1 ? prev + 1 : prev));
    }, 350);
    return () => clearInterval(timer);
  }, []);

  const exp = EXPERIMENTS_DATA.find(e => e.id === selectedExp) || EXPERIMENTS_DATA[0];
  const maxBar = Math.max(exp.controlVal, exp.treatmentVal) * 1.15;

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
        <div className="text-center">
          <h1 className="text-[16px] font-semibold text-linkedin-text leading-tight">
            PM Growth Dashboard
          </h1>
          <p className="text-[10px] font-medium text-linkedin-secondary">
            Illustrative mock data
          </p>
        </div>
        <div className="w-[44px]" />
      </div>

      {/* Scrollable dashboard */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-3 space-y-3 pb-8">
        {/* North Star Card */}
        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-4 ai-gradient-border shadow-xs"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-linkedin-blue flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> North Star Metric
            </span>
            <span className="inline-flex items-center gap-0.5 text-[12px] font-bold text-linkedin-success bg-linkedin-successLight px-2 py-0.5 rounded-full">
              <ArrowUpRight className="w-3.5 h-3.5" /> +38% WoW
            </span>
          </div>
          <h2 className="mt-1.5 text-[15px] font-semibold text-linkedin-text">
            Meaningful Professional Networking Interactions
          </h2>
          <p className="mt-1 text-[28px] font-bold tracking-tight text-linkedin-text">
            {northStarVal.toLocaleString()}
            <span className="text-[12px] font-medium text-linkedin-secondary ml-1.5">
              / week
            </span>
          </p>
          <p className="mt-1.5 text-[12px] text-linkedin-secondary leading-snug bg-linkedin-bg rounded-xl p-2.5">
            An accepted connection with at least one reply and one follow-up within 14 days.
          </p>
        </motion.section>

        {/* Experiments Segmented Control */}
        <section className="bg-white rounded-2xl p-3.5 border border-linkedin-border space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-semibold text-linkedin-text flex items-center gap-1.5">
              <FlaskConical className="w-4 h-4 text-linkedin-blue" />
              <span>A/B Experimentation</span>
            </h2>
            <span className="text-[11px] text-linkedin-secondary">95% CI</span>
          </div>

          <div className="grid grid-cols-3 bg-linkedin-bg p-1 rounded-xl gap-1">
            {EXPERIMENTS_DATA.map(item => {
              const active = item.id === selectedExp;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedExp(item.id)}
                  className={cn(
                    'py-1.5 rounded-lg text-[12px] font-semibold transition active:scale-95',
                    active
                      ? 'bg-white text-linkedin-blue shadow-xs'
                      : 'text-linkedin-secondary'
                  )}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="space-y-2.5">
            <div>
              <p className="text-[14px] font-semibold text-linkedin-text">{exp.title}</p>
              <p className="text-[12px] text-linkedin-secondary leading-snug mt-0.5">
                {exp.hypothesis}
              </p>
            </div>

            {/* Control vs Treatment bars */}
            <div className="rounded-xl bg-[#F8FAFC] p-3 border border-linkedin-border space-y-2">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-semibold text-linkedin-text">{exp.primaryMetric}</span>
                <span className="font-bold text-linkedin-success">{exp.liftText}</span>
              </div>

              {/* Control bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-linkedin-secondary">
                  <span>Control</span>
                  <span className="font-semibold text-linkedin-text">
                    {exp.controlVal}
                    {exp.unit}
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-black/10 overflow-hidden">
                  <motion.div
                    key={`ctrl-${exp.id}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${(exp.controlVal / maxBar) * 100}%` }}
                    transition={{ duration: 0.45 }}
                    className="h-full rounded-full bg-black/30"
                  />
                </div>
              </div>

              {/* Treatment bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-linkedin-blue font-medium">
                  <span>Treatment (Copilot)</span>
                  <span className="font-bold">
                    {exp.treatmentVal}
                    {exp.unit}
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-linkedin-blueLight overflow-hidden">
                  <motion.div
                    key={`trt-${exp.id}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${(exp.treatmentVal / maxBar) * 100}%` }}
                    transition={{ duration: 0.55 }}
                    className="h-full rounded-full bg-linkedin-blue"
                  />
                </div>
              </div>
            </div>

            {/* Guardrails */}
            <div className="grid grid-cols-2 gap-2">
              {exp.guardrails.map(g => (
                <div
                  key={g.label}
                  className="rounded-xl border border-linkedin-border px-2.5 py-2 bg-white"
                >
                  <p className="text-[10px] text-linkedin-secondary">{g.label}</p>
                  <p className="text-[12px] font-semibold text-linkedin-success mt-0.5">
                    {g.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Decision badge */}
            <div className="rounded-xl bg-linkedin-successLight px-3 py-2 flex items-center gap-2 text-linkedin-success">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span className="text-[12px] font-semibold">{exp.decision}</span>
            </div>
          </div>
        </section>

        {/* Horizontally swipeable KPI tiles with sparklines */}
        <section className="space-y-2">
          <div className="px-1 flex items-center justify-between">
            <h2 className="text-[15px] font-semibold text-linkedin-text">
              KPI Scorecard Layers
            </h2>
            <span className="text-[11px] text-linkedin-secondary">Swipe ↔</span>
          </div>

          <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
            {KPI_GROUPS.map(group => (
              <div
                key={group.id}
                className="w-[290px] shrink-0 bg-white rounded-2xl p-3.5 border border-linkedin-border space-y-2.5"
              >
                <div className="flex items-center justify-between border-b border-linkedin-border pb-2">
                  <span
                    className="text-[12px] font-bold uppercase tracking-wide"
                    style={{ color: group.badgeColor }}
                  >
                    {group.title}
                  </span>
                  <ShieldCheck className="w-4 h-4 text-linkedin-secondary" />
                </div>

                <div className="space-y-2">
                  {group.items.map(item => (
                    <div key={item.label} className="flex items-center justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <p className="text-[12px] text-linkedin-text font-medium truncate">
                          {item.label}
                        </p>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[14px] font-bold text-linkedin-text">
                            {item.value}
                          </span>
                          {item.delta && (
                            <span className="text-[10px] font-semibold text-linkedin-success">
                              {item.delta}
                            </span>
                          )}
                          {item.pillStatus && (
                            <span
                              className={cn(
                                'text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-full',
                                item.pillStatus === 'green'
                                  ? 'bg-linkedin-successLight text-linkedin-success'
                                  : item.pillStatus === 'amber'
                                  ? 'bg-linkedin-goldLight text-[#9A5B04]'
                                  : 'bg-red-100 text-red-700'
                              )}
                            >
                              {item.pillStatus === 'green' ? 'Healthy' : 'Monitor'}
                            </span>
                          )}
                        </div>
                      </div>
                      {/* Mini Sparkline */}
                      <div className="w-[74px] h-[28px] shrink-0">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={item.sparkline.map((v, i) => ({ i, v }))}>
                            <Line
                              type="monotone"
                              dataKey="v"
                              stroke={group.badgeColor}
                              strokeWidth={2}
                              dot={false}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Vertical Metric Chain */}
        <section className="bg-white rounded-2xl p-4 border border-linkedin-border">
          <h2 className="text-[15px] font-semibold text-linkedin-text mb-2.5">
            Causal Metric Chain
          </h2>
          <div className="space-y-1.5">
            {METRIC_CHAIN.map((node, idx) => {
              const lit = idx <= litChainIdx;
              return (
                <div key={node} className="flex flex-col items-center">
                  <div
                    className={cn(
                      'w-full rounded-xl px-3 py-2 text-[13px] font-semibold text-center border transition-all duration-300',
                      lit
                        ? 'bg-linkedin-blueLight border-linkedin-blue/30 text-linkedin-blue'
                        : 'bg-linkedin-bg border-transparent text-linkedin-secondary'
                    )}
                  >
                    {node}
                  </div>
                  {idx < METRIC_CHAIN.length - 1 && (
                    <span className="text-[11px] text-linkedin-secondary leading-none my-0.5">
                      ↓
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Compact Vertical Roadmap */}
        <section className="bg-white rounded-2xl p-4 border border-linkedin-border">
          <h2 className="text-[15px] font-semibold text-linkedin-text mb-3">
            6-Month Rollout Roadmap
          </h2>
          <div className="space-y-3 border-l-2 border-linkedin-blue/25 ml-2 pl-4">
            {PRODUCT_ROADMAP.map(step => (
              <div key={step.phase} className="relative">
                <span className="absolute -left-[22px] top-1 w-2.5 h-2.5 rounded-full bg-linkedin-blue ring-4 ring-white" />
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-linkedin-blue bg-linkedin-blueLight px-2 py-0.5 rounded-full">
                    {step.phase}
                  </span>
                  <span className="text-[14px] font-semibold text-linkedin-text">
                    {step.title}
                  </span>
                </div>
                <p className="text-[12px] text-linkedin-secondary mt-0.5 leading-snug">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
