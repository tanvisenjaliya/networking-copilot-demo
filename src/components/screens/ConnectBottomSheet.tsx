import React, { useEffect, useState } from 'react';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { BottomSheet } from '../ui/BottomSheet';
import { AiBadge } from '../ui/AiBadge';
import { Avatar } from '../ui/Avatar';
import { MemberProfile, ToneOption } from '../../types';
import { calculateWordEditPercent, cn } from '../../lib/utils';

interface ConnectBottomSheetProps {
  member: MemberProfile | null;
  open: boolean;
  onClose: () => void;
  dailyUsed: number;
  dailyCap: number;
  onSend: (memberId: string, note: string) => void;
}

const TONES: ToneOption[] = ['Warm', 'Concise', 'Curious'];

export const ConnectBottomSheet: React.FC<ConnectBottomSheetProps> = ({
  member,
  open,
  onClose,
  dailyUsed,
  dailyCap,
  onSend,
}) => {
  const [tone, setTone] = useState<ToneOption>('Warm');
  const [text, setText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Typewriter effect whenever sheet opens or tone changes
  useEffect(() => {
    if (!open || !member) return;
    const fullDraft = member.drafts[tone];
    setIsTyping(true);
    setText('');
    let idx = 0;

    const timer = setInterval(() => {
      idx += 4;
      if (idx >= fullDraft.length) {
        setText(fullDraft);
        setIsTyping(false);
        clearInterval(timer);
      } else {
        setText(fullDraft.slice(0, idx));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [open, member, tone]);

  if (!member) return null;

  const baseDraft = member.drafts[tone];
  const editPct = isTyping ? 0 : calculateWordEditPercent(baseDraft, text);
  const firstName = member.name.split(' ')[0];

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title={`Add a note to ${firstName}`}
      subtitle={member.headline}
    >
      <div className="space-y-3">
        {/* Recipient pill + AI badge */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Avatar
              name={member.name}
              bg={member.avatarBg}
              textColor={member.avatarText}
              size="xs"
            />
            <span className="text-[13px] font-medium text-linkedin-text truncate">
              {member.name}
            </span>
          </div>
          <AiBadge compact />
        </div>

        {/* Tone toggles */}
        <div className="flex items-center gap-1.5">
          <span className="text-[12px] text-linkedin-secondary mr-1">Tone:</span>
          {TONES.map(t => (
            <button
              key={t}
              type="button"
              onClick={() => setTone(t)}
              className={cn(
                'px-3 py-1.5 rounded-full text-[12px] font-semibold transition active:scale-95',
                tone === t
                  ? 'bg-linkedin-blue text-white'
                  : 'bg-linkedin-bg text-linkedin-text hover:bg-black/10'
              )}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Editable AI draft box */}
        <div className="ai-gradient-border rounded-2xl p-3 bg-white">
          <textarea
            value={text}
            maxLength={300}
            onChange={e => {
              setIsTyping(false);
              setText(e.target.value);
            }}
            rows={4}
            className="w-full text-[14px] text-linkedin-text leading-relaxed focus:outline-none resize-none"
          />
          <div className="mt-2 pt-2 border-t border-linkedin-border flex items-center justify-between text-[11px]">
            <span className="text-linkedin-blue font-medium flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              {isTyping ? 'Drafting personalised note…' : `Edited ${editPct}% of draft`}
            </span>
            <span
              className={cn(
                'font-semibold',
                text.length > 280 ? 'text-[#CC1016]' : 'text-linkedin-secondary'
              )}
            >
              {text.length}/300
            </span>
          </div>
        </div>

        {/* Human-in-the-loop note */}
        <p className="text-[12px] text-linkedin-secondary leading-snug">
          AI recommends and assists; you always decide what to send.
        </p>

        {/* Guardrail chip */}
        <div className="rounded-xl bg-linkedin-successLight/70 border border-linkedin-success/20 px-3 py-2 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-linkedin-success shrink-0" />
          <span className="text-[12px] font-medium text-linkedin-success">
            {dailyUsed} of {dailyCap} AI-assisted requests today, limited to protect inboxes.
          </span>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 rounded-full border border-linkedin-blue text-linkedin-blue text-[14px] font-semibold active:scale-95 transition"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isTyping || text.trim().length === 0 || dailyUsed >= dailyCap}
            onClick={() => onSend(member.id, text)}
            className="flex-1 min-h-[44px] rounded-full bg-linkedin-blue text-white text-[15px] font-semibold disabled:opacity-45 active:scale-[0.97] transition"
          >
            Send
          </button>
        </div>
      </div>
    </BottomSheet>
  );
};
