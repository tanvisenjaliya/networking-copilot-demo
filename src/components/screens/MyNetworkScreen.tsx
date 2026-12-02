import React from 'react';
import { Check, Sparkles, UserPlus, X } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { AiBadge } from '../ui/AiBadge';
import { MemberProfile, NetworkInvite, PymkPerson } from '../../types';

interface MyNetworkScreenProps {
  invites: NetworkInvite[];
  onAcceptInvite: (id: string, name: string) => void;
  onIgnoreInvite: (id: string) => void;
  copilotMembers: MemberProfile[];
  onOpenConnectSheet: (member: MemberProfile) => void;
  pymk: PymkPerson[];
  onConnectPymk: (id: string, name: string) => void;
  onOpenCopilot: () => void;
}

export const MyNetworkScreen: React.FC<MyNetworkScreenProps> = ({
  invites,
  onAcceptInvite,
  onIgnoreInvite,
  copilotMembers,
  onOpenConnectSheet,
  pymk,
  onConnectPymk,
  onOpenCopilot,
}) => {
  return (
    <div className="space-y-2 pb-6">
      {/* Invitations */}
      <section className="bg-white border-y border-linkedin-border">
        <div className="px-4 py-3 flex items-center justify-between border-b border-linkedin-border">
          <h2 className="text-[16px] font-semibold text-linkedin-text">
            Invitations ({invites.length})
          </h2>
          <span className="text-[12px] font-semibold text-linkedin-blue">Manage</span>
        </div>

        {invites.length === 0 ? (
          <p className="px-4 py-4 text-[13px] text-linkedin-secondary">
            All caught up on invitations!
          </p>
        ) : (
          <div className="divide-y divide-linkedin-border">
            {invites.map(inv => (
              <div key={inv.id} className="px-4 py-3 flex items-start gap-3">
                <Avatar
                  name={inv.name}
                  bg={inv.avatarBg}
                  textColor={inv.avatarText}
                  size="md"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-semibold text-linkedin-text leading-tight">
                    {inv.name}
                  </p>
                  <p className="text-[12px] text-linkedin-secondary leading-snug">
                    {inv.headline}
                  </p>
                  <p className="text-[11px] text-linkedin-secondary mt-0.5">
                    {inv.mutuals} mutual connections
                  </p>
                  {inv.note && (
                    <p className="mt-1.5 text-[12px] bg-linkedin-bg rounded-lg px-2.5 py-1.5 text-linkedin-text">
                      “{inv.note}”
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onIgnoreInvite(inv.id)}
                    className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center text-linkedin-secondary active:scale-90 transition"
                    aria-label="Ignore invitation"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onAcceptInvite(inv.id, inv.name)}
                    className="w-10 h-10 rounded-full border border-linkedin-blue bg-linkedin-blueLight flex items-center justify-center text-linkedin-blue active:scale-90 transition"
                    aria-label="Accept invitation"
                  >
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Recommended by Copilot horizontal carousel */}
      <section className="bg-white border-y border-linkedin-border py-3.5">
        <div className="px-4 flex items-center justify-between mb-2.5">
          <div>
            <AiBadge label="Recommended by Copilot" compact />
            <p className="text-[12px] text-linkedin-secondary mt-1">
              Ranked for your Career switch to PM goal
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenCopilot}
            className="text-[12px] font-semibold text-linkedin-blue flex items-center gap-1"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>See all</span>
          </button>
        </div>

        <div className="px-4 flex gap-2.5 overflow-x-auto no-scrollbar">
          {copilotMembers.map(member => (
            <div
              key={member.id}
              className="w-[210px] shrink-0 rounded-2xl p-3 ai-gradient-border bg-white flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Avatar
                    name={member.name}
                    bg={member.avatarBg}
                    textColor={member.avatarText}
                    size="md"
                  />
                  <span className="text-[11px] font-bold text-linkedin-blue bg-linkedin-blueLight px-2 py-0.5 rounded-full">
                    {member.relevance}% match
                  </span>
                </div>
                <h3 className="mt-2 text-[14px] font-semibold text-linkedin-text leading-tight">
                  {member.name}
                </h3>
                <p className="text-[12px] text-linkedin-secondary line-clamp-2 mt-0.5 leading-snug">
                  {member.headline}
                </p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {member.chips.slice(0, 2).map(c => (
                    <span
                      key={c}
                      className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-linkedin-bg text-linkedin-text"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenConnectSheet(member)}
                className="mt-3 w-full min-h-[38px] rounded-full border border-linkedin-blue text-linkedin-blue text-[13px] font-semibold hover:bg-linkedin-blueLight/50 active:scale-95 transition"
              >
                {member.status === 'Recommended' ? 'Connect with note' : member.status}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* People you may know 2-col grid */}
      <section className="bg-white border-y border-linkedin-border p-4">
        <h2 className="text-[16px] font-semibold text-linkedin-text mb-3">
          People you may know from NIT Surat & Kirana Cart
        </h2>
        <div className="grid grid-cols-2 gap-2.5">
          {pymk.map(p => (
            <div
              key={p.id}
              className="rounded-2xl border border-linkedin-border p-3 flex flex-col items-center text-center justify-between"
            >
              <div className="flex flex-col items-center">
                <Avatar
                  name={p.name}
                  bg={p.avatarBg}
                  textColor={p.avatarText}
                  size="lg"
                />
                <p className="mt-2 text-[14px] font-semibold text-linkedin-text leading-tight">
                  {p.name}
                </p>
                <p className="text-[11px] text-linkedin-secondary mt-0.5 line-clamp-2 leading-snug">
                  {p.headline}
                </p>
                <p className="text-[11px] text-linkedin-secondary mt-1">
                  {p.mutuals} mutuals
                </p>
              </div>
              <button
                type="button"
                disabled={p.connected}
                onClick={() => onConnectPymk(p.id, p.name)}
                className="mt-2.5 w-full min-h-[36px] rounded-full border border-linkedin-blue text-linkedin-blue text-[12px] font-semibold flex items-center justify-center gap-1 disabled:opacity-50 active:scale-95 transition"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>{p.connected ? 'Pending' : 'Connect'}</span>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
