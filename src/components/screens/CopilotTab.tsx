import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Bell,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Crown,
  FastForward,
  Lock,
  MessageCircle,
  Send,
  ShieldAlert,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  Users,
  X,
} from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { AiBadge } from '../ui/AiBadge';
import { FILTERED_MEMBERS } from '../../data/mock';
import { CopilotSubStep, MemberProfile } from '../../types';
import { cn } from '../../lib/utils';

interface CopilotTabProps {
  subStep: CopilotSubStep;
  onChangeSubStep: (step: CopilotSubStep) => void;
  members: MemberProfile[];
  meaningfulCount: number;
  feedbackMap: Record<string, 'up' | 'down' | undefined>;
  skippedIds: string[];
  onRateMember: (id: string, rating: 'up' | 'down') => void;
  onSkipMember: (id: string) => void;
  onOpenConnectSheet: (member: MemberProfile) => void;
  onOpenMessaging: (threadId?: string) => void;
  onSendFollowUp: (memberId: string, msg: string) => void;
  onRemindFriday: (memberName: string) => void;
  onCongratulateFarhan: () => void;
  farhanCongratulated: boolean;
  onSimulateThreeDays: () => void;
  simulatedThreeDays: boolean;
  onOpenPremium: () => void;
  onShowToast: (text: string, variant?: 'success' | 'ai' | 'info') => void;
}

const STEP_PILLS: { id: CopilotSubStep; label: string }[] = [
  { id: 'discover', label: 'Discover' },
  { id: 'connect', label: 'Connect' },
  { id: 'converse', label: 'Converse' },
  { id: 'followup', label: 'Follow-up' },
  { id: 'nurture', label: 'Nurture' },
];

export const CopilotTab: React.FC<CopilotTabProps> = ({
  subStep,
  onChangeSubStep,
  members,
  meaningfulCount,
  feedbackMap,
  skippedIds,
  onRateMember,
  onSkipMember,
  onOpenConnectSheet,
  onOpenMessaging,
  onSendFollowUp,
  onRemindFriday,
  onCongratulateFarhan,
  farhanCongratulated,
  onSimulateThreeDays,
  simulatedThreeDays,
  onOpenPremium,
  onShowToast,
}) => {
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [showFiltered, setShowFiltered] = useState(false);

  const activeMembers = members.filter(m => !skippedIds.includes(m.id));
  const safeIdx = activeMembers.length > 0 ? Math.min(carouselIdx, activeMembers.length - 1) : 0;
  const currentMember = activeMembers[safeIdx];

  const ananya = members.find(m => m.id === 'ananya');
  const rohan = members.find(m => m.id === 'rohan');
  const farhan = members.find(m => m.id === 'farhan');

  const [ananyaNote, setAnanyaNote] = useState(
    ananya?.followUpDraft?.message ||
      "Thanks for connecting, Ananya! As a Kirana Cart analyst eyeing PM, I'd love to ask: what helped you bridge from SQL/dashboards to owning payment specs?"
  );

  // Progress ring math
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.min(1, meaningfulCount / 10);
  const strokeDashoffset = circumference * (1 - pct);

  const completedSteps = new Set<CopilotSubStep>(['discover', 'connect']);
  if (meaningfulCount >= 2) completedSteps.add('converse');
  if (ananya?.status === 'FollowedUp') completedSteps.add('followup');
  if (simulatedThreeDays) completedSteps.add('nurture');

  const handlePillTap = (pillId: CopilotSubStep) => {
    if (pillId === 'converse') {
      onOpenMessaging('thread-arjun');
      return;
    }
    if (pillId === 'connect') {
      onChangeSubStep('discover');
      if (currentMember) {
        onOpenConnectSheet(currentMember);
      }
      return;
    }
    onChangeSubStep(pillId);
  };

  const handleSimulateClick = () => {
    onSimulateThreeDays();
    try {
      confetti({
        particleCount: 55,
        spread: 65,
        origin: { y: 0.6 },
        colors: ['#0A66C2', '#057642', '#6366F1', '#F59E0B'],
      });
    } catch {
      // ignore in environments without canvas
    }
  };

  const handleSkip = (id: string) => {
    onSkipMember(id);
    if (safeIdx >= activeMembers.length - 1 && safeIdx > 0) {
      setCarouselIdx(safeIdx - 1);
    }
  };

  return (
    <div className="pb-6 space-y-2.5">
      {/* Goal Header Card with animated progress ring */}
      <div className="bg-white border-b border-linkedin-border px-4 pt-3 pb-3">
        <div className="flex items-center gap-3">
          <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
            <svg className="w-12 h-12 -rotate-90" viewBox="0 0 48 48">
              <circle
                cx="24"
                cy="24"
                r={radius}
                fill="none"
                stroke="#E8F3FF"
                strokeWidth="4.5"
              />
              <motion.circle
                cx="24"
                cy="24"
                r={radius}
                fill="none"
                stroke="#0A66C2"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              />
            </svg>
            <span className="absolute text-[12px] font-bold text-linkedin-blue">
              {meaningfulCount}/10
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <AiBadge label="Active goal" compact />
            </div>
            <h1 className="text-[16px] font-semibold text-linkedin-text leading-tight mt-1">
              Career switch to PM
            </h1>
            <p className="text-[12px] text-linkedin-secondary">
              {meaningfulCount} of 10 meaningful conversations
            </p>
          </div>
        </div>

        {/* Horizontally scrollable step pills */}
        <div className="mt-3 -mx-4 px-4 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {STEP_PILLS.map(pill => {
            const isActive = subStep === pill.id;
            const isDone = completedSteps.has(pill.id) && !isActive;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => handlePillTap(pill.id)}
                className={cn(
                  'shrink-0 min-h-[34px] px-3.5 rounded-full text-[13px] font-semibold flex items-center gap-1 transition active:scale-95',
                  isActive
                    ? 'bg-linkedin-blue text-white shadow-sm'
                    : isDone
                    ? 'bg-linkedin-successLight text-linkedin-success border border-linkedin-success/20'
                    : 'bg-linkedin-bg text-linkedin-text border border-black/10'
                )}
              >
                {isDone && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                <span>{pill.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sub-step views */}
      {subStep === 'discover' && (
        <div className="space-y-2.5">
          {/* Carousel Header */}
          <div className="px-4 pt-1 flex items-center justify-between">
            <div>
              <h2 className="text-[16px] font-semibold text-linkedin-text">
                AI People Discovery
              </h2>
              <p className="text-[12px] text-linkedin-secondary">
                Swipe or tap arrows · Ranked for PM switch
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={safeIdx === 0}
                onClick={() => setCarouselIdx(Math.max(0, safeIdx - 1))}
                className="w-8 h-8 rounded-full bg-white border border-black/10 flex items-center justify-center disabled:opacity-30 active:scale-90 transition"
                aria-label="Previous recommendation"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={safeIdx >= activeMembers.length - 1}
                onClick={() => setCarouselIdx(Math.min(activeMembers.length - 1, safeIdx + 1))}
                className="w-8 h-8 rounded-full bg-white border border-black/10 flex items-center justify-center disabled:opacity-30 active:scale-90 transition"
                aria-label="Next recommendation"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Swipeable full-width card */}
          {currentMember ? (
            <div className="px-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentMember.id}
                  initial={{ opacity: 0, x: 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60 && safeIdx < activeMembers.length - 1) {
                      setCarouselIdx(safeIdx + 1);
                    } else if (info.offset.x > 60 && safeIdx > 0) {
                      setCarouselIdx(safeIdx - 1);
                    }
                  }}
                  className="bg-white rounded-2xl p-4 ai-gradient-border shadow-sm cursor-grab active:cursor-grabbing"
                >
                  {/* Top row: Avatar + Name + Rank badge */}
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-start gap-3 min-w-0">
                      <Avatar
                        name={currentMember.name}
                        bg={currentMember.avatarBg}
                        textColor={currentMember.avatarText}
                        size="lg"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <h3 className="text-[17px] font-semibold text-linkedin-text leading-tight">
                            {currentMember.name}
                          </h3>
                          {currentMember.status !== 'Recommended' && (
                            <span
                              className={cn(
                                'text-[10px] font-semibold px-2 py-0.5 rounded-full',
                                currentMember.status === 'Pending'
                                  ? 'bg-gray-100 text-linkedin-secondary'
                                  : 'bg-linkedin-successLight text-linkedin-success'
                              )}
                            >
                              {currentMember.status}
                            </span>
                          )}
                        </div>
                        <p className="text-[13px] text-linkedin-secondary leading-snug mt-0.5">
                          {currentMember.headline}
                        </p>
                        <p className="text-[12px] text-linkedin-secondary mt-1 flex items-center gap-1">
                          <Users className="w-3.5 h-3.5" />
                          <span>{currentMember.mutuals} mutual connections</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Animated relevance bar */}
                  <div className="mt-3.5 bg-linkedin-bg rounded-xl p-2.5">
                    <div className="flex items-center justify-between text-[12px] mb-1.5">
                      <span className="font-semibold text-linkedin-text">
                        Copilot relevance score
                      </span>
                      <span className="font-bold text-linkedin-blue">
                        {currentMember.relevance}/100
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-black/10 overflow-hidden">
                      <motion.div
                        key={`bar-${currentMember.id}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${currentMember.relevance}%` }}
                        transition={{ duration: 0.55, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-[#0A66C2] to-[#6366F1]"
                      />
                    </div>
                  </div>

                  {/* Reason chips */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {currentMember.chips.map(chip => (
                      <span
                        key={chip}
                        className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-linkedin-blueLight text-linkedin-blue"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>

                  {/* Why Copilot picked them */}
                  <div className="mt-3 rounded-xl bg-[#F8FAFC] border border-linkedin-border p-2.5">
                    <p className="text-[11px] font-semibold text-[#6366F1] flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Why Copilot picked them
                    </p>
                    <p className="text-[13px] text-linkedin-text leading-snug mt-0.5">
                      {currentMember.whyPicked}
                    </p>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenConnectSheet(currentMember)}
                      className="flex-1 min-h-[44px] px-4 rounded-full bg-linkedin-blue text-white text-[14px] font-semibold active:scale-[0.97] transition"
                    >
                      {currentMember.status === 'Pending'
                        ? 'Invitation Pending'
                        : 'Connect with note'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onRateMember(currentMember.id, 'up')}
                      className={cn(
                        'min-w-[44px] min-h-[44px] rounded-full border flex items-center justify-center active:scale-90 transition',
                        feedbackMap[currentMember.id] === 'up'
                          ? 'bg-linkedin-successLight border-linkedin-success text-linkedin-success'
                          : 'border-black/15 text-linkedin-secondary hover:bg-black/5'
                      )}
                      aria-label="Relevant"
                    >
                      <ThumbsUp className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onRateMember(currentMember.id, 'down')}
                      className={cn(
                        'min-w-[44px] min-h-[44px] rounded-full border flex items-center justify-center active:scale-90 transition',
                        feedbackMap[currentMember.id] === 'down'
                          ? 'bg-red-50 border-red-400 text-red-600'
                          : 'border-black/15 text-linkedin-secondary hover:bg-black/5'
                      )}
                      aria-label="Not relevant"
                    >
                      <ThumbsDown className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSkip(currentMember.id)}
                      className="min-w-[44px] min-h-[44px] px-2.5 rounded-full border border-black/15 text-[12px] font-semibold text-linkedin-secondary hover:bg-black/5 active:scale-95 transition flex items-center gap-0.5"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Skip</span>
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Page dots */}
              <div className="flex items-center justify-center gap-1.5 mt-3">
                {activeMembers.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setCarouselIdx(idx)}
                    aria-label={`Go to ${m.name}`}
                    className={cn(
                      'h-2 rounded-full transition-all',
                      idx === safeIdx ? 'w-5 bg-linkedin-blue' : 'w-2 bg-black/20'
                    )}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="mx-3 bg-white rounded-2xl p-5 text-center border border-linkedin-border">
              <p className="text-[15px] font-semibold text-linkedin-text">
                You've reviewed all 5 recommendations
              </p>
              <p className="text-[13px] text-linkedin-secondary mt-1">
                Head to Follow-up or Nurture to manage active conversations.
              </p>
            </div>
          )}

          {/* Collapsible filtered out row */}
          <div className="bg-white border-y border-linkedin-border px-4 py-3">
            <button
              type="button"
              onClick={() => setShowFiltered(!showFiltered)}
              className="w-full min-h-[36px] flex items-center justify-between text-left"
            >
              <span className="text-[13px] font-medium text-linkedin-secondary">
                5 people filtered out as low relevance
              </span>
              <ChevronDown
                className={cn(
                  'w-4 h-4 text-linkedin-secondary transition-transform',
                  showFiltered && 'rotate-180'
                )}
              />
            </button>

            <AnimatePresence>
              {showFiltered && (
                <motion.ul
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden mt-2 pt-2 border-t border-linkedin-border space-y-2.5"
                >
                  {FILTERED_MEMBERS.map(f => (
                    <li key={f.id} className="flex items-start gap-2.5">
                      <Avatar
                        name={f.name}
                        bg={f.avatarBg}
                        textColor={f.avatarText}
                        size="sm"
                      />
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-linkedin-text leading-tight">
                          {f.name}
                        </p>
                        <p className="text-[12px] text-linkedin-secondary">{f.role}</p>
                        <p className="text-[11px] text-[#9A5B04] font-medium mt-0.5">
                          Filtered: {f.reason}
                        </p>
                      </div>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          {/* Locked Outreach Analytics card -> opens Copilot Premium */}
          <div className="px-3">
            <button
              type="button"
              onClick={onOpenPremium}
              className="w-full bg-white rounded-2xl p-3.5 border border-linkedin-gold/40 bg-gradient-to-r from-white to-linkedin-goldLight/60 flex items-center justify-between text-left active:scale-[0.98] transition"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-linkedin-goldLight flex items-center justify-center shrink-0">
                  <Lock className="w-4 h-4 text-linkedin-gold" />
                </div>
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-linkedin-text flex items-center gap-1.5">
                    Outreach analytics
                    <Crown className="w-3.5 h-3.5 text-linkedin-gold" />
                  </p>
                  <p className="text-[12px] text-linkedin-secondary truncate">
                    Unlock response-rate benchmarks & 1:1 coaching
                  </p>
                </div>
              </div>
              <span className="text-[12px] font-semibold text-linkedin-gold shrink-0 ml-2">
                Upgrade
              </span>
            </button>
          </div>
        </div>
      )}

      {subStep === 'followup' && (
        <div className="space-y-2.5 px-3">
          <div className="px-1 pt-1">
            <h2 className="text-[16px] font-semibold text-linkedin-text">
              AI Follow-up Intelligence
            </h2>
            <p className="text-[12px] text-linkedin-secondary">
              Right timing + restraint guardrails so you never spam
            </p>
          </div>

          {/* Ananya follow-up card */}
          {ananya && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-4 ai-gradient-border space-y-3"
            >
              <div className="flex items-start gap-3">
                <Avatar
                  name={ananya.name}
                  bg={ananya.avatarBg}
                  textColor={ananya.avatarText}
                  size="md"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[15px] font-semibold text-linkedin-text">
                      {ananya.name}
                    </h3>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-linkedin-successLight text-linkedin-success">
                      {ananya.status === 'FollowedUp' ? 'Follow-up sent' : 'Accepted 4d ago'}
                    </span>
                  </div>
                  <p className="text-[12px] text-linkedin-secondary">{ananya.headline}</p>
                </div>
              </div>

              <div className="rounded-xl bg-linkedin-blueLight/60 px-3 py-2 flex items-start gap-2">
                <Clock className="w-4 h-4 text-linkedin-blue mt-0.5 shrink-0" />
                <p className="text-[13px] font-medium text-linkedin-text leading-snug">
                  {ananya.followUpDraft?.timing}
                </p>
              </div>

              {ananya.status !== 'FollowedUp' ? (
                <>
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <AiBadge label="Suggested follow-up" compact />
                    </div>
                    <textarea
                      value={ananyaNote}
                      onChange={e => setAnanyaNote(e.target.value)}
                      rows={3}
                      className="w-full p-2.5 rounded-xl border border-black/15 text-[13px] text-linkedin-text leading-relaxed focus:outline-none focus:border-linkedin-blue resize-none"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSendFollowUp('ananya', ananyaNote)}
                      className="flex-1 min-h-[44px] px-4 rounded-full bg-linkedin-blue text-white text-[14px] font-semibold flex items-center justify-center gap-1.5 active:scale-[0.97] transition"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send follow-up</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemindFriday('Ananya')}
                      className="min-h-[44px] px-3.5 rounded-full border border-linkedin-blue text-linkedin-blue text-[13px] font-semibold flex items-center gap-1 active:scale-95 transition"
                    >
                      <Bell className="w-3.5 h-3.5" />
                      <span>Remind me Friday</span>
                    </button>
                  </div>
                </>
              ) : (
                <div className="rounded-xl bg-linkedin-successLight p-3 flex items-center gap-2 text-linkedin-success text-[13px] font-medium">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Follow-up sent! Ananya's relationship strength increased to 90%.</span>
                </div>
              )}
            </motion.div>
          )}

          {/* Rohan restraint guardrail card */}
          {rohan && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="bg-white rounded-2xl p-4 border border-linkedin-border space-y-2.5"
            >
              <div className="flex items-start gap-3">
                <Avatar
                  name={rohan.name}
                  bg={rohan.avatarBg}
                  textColor={rohan.avatarText}
                  size="md"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[15px] font-semibold text-linkedin-text">
                      {rohan.name}
                    </h3>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-linkedin-secondary">
                      Pending 7d
                    </span>
                  </div>
                  <p className="text-[12px] text-linkedin-secondary">{rohan.headline}</p>
                </div>
              </div>

              <div className="rounded-xl bg-[#FEF7EC] border border-[#F59E0B]/30 p-3 flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 text-[#B45309] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[13px] font-semibold text-[#92400E] leading-snug">
                    {rohan.followUpDraft?.timing}
                  </p>
                  <p className="text-[12px] text-[#92400E]/80 mt-1 leading-snug">
                    {rohan.followUpDraft?.reason}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] font-medium text-linkedin-secondary">
                  Spam guardrail active
                </span>
                <button
                  type="button"
                  onClick={() => onShowToast('Rohan kept on quiet watch until accepted', 'info')}
                  className="text-[12px] font-semibold text-linkedin-blue"
                >
                  Keep waiting ✓
                </button>
              </div>
            </motion.div>
          )}
        </div>
      )}

      {subStep === 'nurture' && (
        <div className="space-y-2.5 px-3">
          <div className="flex items-center justify-between px-1 pt-1">
            <div>
              <h2 className="text-[16px] font-semibold text-linkedin-text">
                Relationship Intelligence
              </h2>
              <p className="text-[12px] text-linkedin-secondary">
                Track depth from invite → meaningful chat
              </p>
            </div>
            <button
              type="button"
              onClick={handleSimulateClick}
              disabled={simulatedThreeDays}
              className={cn(
                'min-h-[36px] px-3 rounded-full text-[12px] font-semibold flex items-center gap-1.5 transition active:scale-95',
                simulatedThreeDays
                  ? 'bg-linkedin-successLight text-linkedin-success'
                  : 'bg-linkedin-blue text-white shadow-sm'
              )}
            >
              <FastForward className="w-3.5 h-3.5" />
              <span>{simulatedThreeDays ? '+3 days simulated' : 'Simulate 3 days later'}</span>
            </button>
          </div>

          {/* Gone quiet card for Farhan */}
          {farhan && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-4 ai-gradient-border space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <AiBadge label="Gone quiet · 45 days" compact />
                <span className="text-[11px] font-medium text-linkedin-secondary">
                  Warm re-engagement
                </span>
              </div>
              <p className="text-[14px] text-linkedin-text leading-snug font-medium">
                You haven't talked to <span className="font-semibold">Farhan</span> in 45 days.
                He just posted about PM interview prep. Congratulate him?
              </p>
              <div className="rounded-xl bg-linkedin-bg p-2.5 text-[12px] text-linkedin-text italic">
                “Congrats on launching the spring PM prep cohorts, Farhan! Looking forward to joining a Saturday teardown.”
              </div>
              <button
                type="button"
                disabled={farhanCongratulated}
                onClick={onCongratulateFarhan}
                className={cn(
                  'w-full min-h-[44px] rounded-full text-[14px] font-semibold flex items-center justify-center gap-1.5 transition active:scale-[0.97]',
                  farhanCongratulated
                    ? 'bg-linkedin-successLight text-linkedin-success'
                    : 'bg-linkedin-blue text-white'
                )}
              >
                <MessageCircle className="w-4 h-4" />
                <span>
                  {farhanCongratulated ? 'Comment posted ✓' : 'One-tap congratulate'}
                </span>
              </button>
            </motion.div>
          )}

          {/* Connection strength bars */}
          <div className="bg-white rounded-2xl border border-linkedin-border divide-y divide-linkedin-border overflow-hidden">
            {members.map(m => (
              <div key={m.id} className="p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Avatar
                      name={m.name}
                      bg={m.avatarBg}
                      textColor={m.avatarText}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold text-linkedin-text truncate">
                        {m.name}
                      </p>
                      <p className="text-[12px] text-linkedin-secondary truncate">
                        {m.headline}
                      </p>
                    </div>
                  </div>
                  <span
                    className={cn(
                      'text-[11px] font-semibold px-2 py-0.5 rounded-full shrink-0',
                      m.status === 'FollowedUp' || m.status === 'Replied'
                        ? 'bg-linkedin-successLight text-linkedin-success'
                        : m.status === 'Accepted'
                        ? 'bg-linkedin-blueLight text-linkedin-blue'
                        : 'bg-gray-100 text-linkedin-secondary'
                    )}
                  >
                    {m.status === 'FollowedUp' ? 'Follow-up done' : m.status}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 rounded-full bg-black/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${m.strengthPct}%` }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className={cn(
                        'h-full rounded-full',
                        m.strengthPct >= 75
                          ? 'bg-linkedin-success'
                          : m.strengthPct >= 50
                          ? 'bg-linkedin-blue'
                          : 'bg-black/35'
                      )}
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-linkedin-secondary w-9 text-right">
                    {m.strengthPct}%
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Locked Outreach Analytics card */}
          <button
            type="button"
            onClick={onOpenPremium}
            className="w-full bg-white rounded-2xl p-3.5 border border-linkedin-gold/40 bg-gradient-to-r from-white to-linkedin-goldLight/60 flex items-center justify-between text-left active:scale-[0.98] transition"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-linkedin-goldLight flex items-center justify-center">
                <Crown className="w-4 h-4 text-linkedin-gold" />
              </div>
              <div>
                <p className="text-[14px] font-semibold text-linkedin-text">
                  Outreach analytics (Premium)
                </p>
                <p className="text-[12px] text-linkedin-secondary">
                  See 49% vs 26% acceptance lift
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-linkedin-gold" />
          </button>
        </div>
      )}
    </div>
  );
};
