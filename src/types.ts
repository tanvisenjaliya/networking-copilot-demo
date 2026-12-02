export type TabId = 'home' | 'network' | 'copilot' | 'notifications' | 'jobs';

export type CopilotSubStep = 'discover' | 'connect' | 'converse' | 'followup' | 'nurture';

export type RouteScreen =
  | { type: 'tab'; tab: TabId }
  | { type: 'onboarding'; step: 1 | 2 | 3 }
  | { type: 'messaging'; threadId?: string }
  | { type: 'premium' }
  | { type: 'dashboard' }
  | { type: 'demo-guide' }
  | { type: 'settings' };

export type ToneOption = 'Warm' | 'Concise' | 'Curious';

export type RelationshipStatus = 'Recommended' | 'Pending' | 'Accepted' | 'Replied' | 'FollowedUp';

export interface MemberProfile {
  id: string;
  name: string;
  headline: string;
  company: string;
  mutuals: number;
  relevance: number;
  chips: string[];
  whyPicked: string;
  avatarBg: string;
  avatarText: string;
  status: RelationshipStatus;
  strengthPct: number;
  daysSinceAction?: number;
  drafts: Record<ToneOption, string>;
  followUpDraft?: {
    timing: string;
    reason: string;
    message: string;
    canResend?: boolean;
  };
}

export interface FilteredMember {
  id: string;
  name: string;
  role: string;
  reason: string;
  avatarBg: string;
  avatarText: string;
}

export interface FeedPost {
  id: string;
  author: string;
  headline: string;
  timeAgo: string;
  avatarBg: string;
  avatarText: string;
  content: string;
  mediaCard?: {
    title: string;
    subtitle: string;
    tag: string;
  };
  likes: number;
  comments: number;
  reposts: number;
  liked?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'them';
  text: string;
  time: string;
}

export interface ChatThread {
  id: string;
  memberId: string;
  name: string;
  headline: string;
  avatarBg: string;
  avatarText: string;
  unread: boolean;
  lastActive: string;
  messages: ChatMessage[];
  suggestions: {
    label: string;
    text: string;
    mockReply: string;
  }[];
}

export interface NotificationItem {
  id: string;
  isCopilot: boolean;
  title: string;
  subtitle: string;
  time: string;
  unread: boolean;
  avatarBg: string;
  avatarText: string;
  actionTarget?: 'followup' | 'converse-arjun' | 'nurture' | 'discover' | 'home';
}

export interface NetworkInvite {
  id: string;
  name: string;
  headline: string;
  mutuals: number;
  avatarBg: string;
  avatarText: string;
  note?: string;
}

export interface PymkPerson {
  id: string;
  name: string;
  headline: string;
  mutuals: number;
  avatarBg: string;
  avatarText: string;
  connected?: boolean;
}

export interface JobItem {
  id: string;
  title: string;
  company: string;
  location: string;
  badge: string;
  posted: string;
  saved?: boolean;
}

export interface ExperimentData {
  id: 'exp1' | 'exp2' | 'exp3';
  tabLabel: string;
  title: string;
  hypothesis: string;
  primaryMetric: string;
  controlVal: number;
  treatmentVal: number;
  unit: string;
  liftText: string;
  guardrails: { label: string; value: string; status: 'healthy' | 'watch' }[];
  decision: string;
}

export interface KpiGroup {
  id: string;
  title: string;
  badgeColor: string;
  items: {
    label: string;
    value: string;
    delta?: string;
    pillStatus?: 'green' | 'amber' | 'red';
    sparkline: number[];
  }[];
}
