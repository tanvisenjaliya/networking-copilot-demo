import {
  ChatThread,
  ExperimentData,
  FeedPost,
  FilteredMember,
  JobItem,
  KpiGroup,
  MemberProfile,
  NetworkInvite,
  NotificationItem,
  PymkPerson,
} from '../types';

export const PERSONA = {
  name: 'Priya Sharma',
  headline: 'Data Analyst at Kirana Cart',
  education: "NIT Surat '22",
  location: 'Bengaluru',
  connections: 180,
  skills: ['SQL', 'A/B testing', 'Tableau', 'Stakeholder reporting'],
  avatarBg: '#E7F3FF',
  avatarText: '#0A66C2',
};

export const GOAL_CATEGORIES = [
  {
    id: 'career-switch',
    label: 'Career switch',
    subtitle: 'Pivot to a new role or function',
    iconName: 'Compass',
  },
  {
    id: 'mentor',
    label: 'Find a mentor',
    subtitle: 'Learn from experienced operators',
    iconName: 'Sparkles',
  },
  {
    id: 'hiring',
    label: 'Hiring',
    subtitle: 'Build pipeline for open roles',
    iconName: 'Users',
  },
  {
    id: 'client-leads',
    label: 'Client leads',
    subtitle: 'Warm intros to decision-makers',
    iconName: 'Briefcase',
  },
] as const;

export const INITIAL_UNDERSTANDING = {
  objective: 'Transition from Data Analyst to Associate Product Manager',
  timeline: '6 months (target interviews by Month 4)',
  strengths: [
    'SQL & experimentation',
    'Metrics fluency',
    'Works with product teams',
  ],
  gaps: [
    'Product discovery',
    'Writing PRDs',
    'PM interview prep',
  ],
  targets: [
    'Analysts who moved to PM',
    'Hiring PM managers',
    'Product recruiters',
    'NIT Surat PM alumni',
  ],
  weeklyPlan: [
    '5 targeted requests / week',
    '2 coffee chats / week',
    'Friday follow-up block',
  ],
};

export const INITIAL_MEMBERS: MemberProfile[] = [
  {
    id: 'arjun',
    name: 'Arjun Shah',
    headline: 'Associate PM at Kirana Cart · Ex-Analytics',
    company: 'Kirana Cart',
    mutuals: 12,
    relevance: 96,
    chips: ['Same company', 'Analyst → PM'],
    whyPicked: 'Moved from analytics to PM at Kirana Cart 1 yr ago — highest internal path overlap.',
    avatarBg: '#DCEEFB',
    avatarText: '#0A66C2',
    status: 'Replied',
    strengthPct: 75,
    daysSinceAction: 1,
    drafts: {
      Warm: "Hi Arjun, I'm a data analyst at Kirana Cart too and saw you moved into product last year. I'm planning the same switch and would love 15 minutes to hear what helped you most. Thanks!",
      Concise: "Hi Arjun — fellow Kirana Cart analyst aiming for PM in 6 months. Saw you made that exact switch last year. Would you be open to a quick 15-min chat on what helped most?",
      Curious: "Hi Arjun! Curious how you leveraged your Kirana Cart analytics work to land your APM role last year. I'm preparing for a similar move — open to sharing 15 mins of advice?",
    },
  },
  {
    id: 'ananya',
    name: 'Ananya Rao',
    headline: 'Senior PM, Payments at Fintrail · NIT Surat',
    company: 'Fintrail',
    mutuals: 4,
    relevance: 93,
    chips: ['Alumni', 'Analyst → PM', 'Open to mentoring'],
    whyPicked: 'Ex-data analyst & NIT Surat alum who actively mentors career switchers.',
    avatarBg: '#E6F4ED',
    avatarText: '#057642',
    status: 'Accepted',
    strengthPct: 50,
    daysSinceAction: 4,
    drafts: {
      Warm: "Hi Ananya, fellow NIT Surat '22 alum here! I'm a Data Analyst at Kirana Cart planning a move into PM and really admire your analyst-to-Payments PM journey at Fintrail.",
      Concise: "Hi Ananya — NIT Surat alum & Data Analyst aiming for PM. Your ex-analyst path at Fintrail resonates closely. Would love to connect and learn from your experience.",
      Curious: "Hi Ananya, as a fellow NIT Surat grad in analytics, I'm curious what surprised you most transitioning from data to Payments PM at Fintrail. Would love to connect!",
    },
    followUpDraft: {
      timing: 'Ananya accepted 4 days ago, no message yet. Best time to follow up: today',
      reason: 'High response window (day 3–5 after acceptance) and shared NIT Surat + ex-analyst background.',
      message: "Thanks for connecting, Ananya! As a Kirana Cart analyst eyeing PM, I'd love to ask one quick question: what helped you bridge from SQL/dashboards to owning payment product specs?",
      canResend: true,
    },
  },
  {
    id: 'rohan',
    name: 'Rohan Mehta',
    headline: 'Group PM at ShopLoop · Hiring APMs',
    company: 'ShopLoop',
    mutuals: 2,
    relevance: 88,
    chips: ['Hiring APMs'],
    whyPicked: 'Actively hiring Associate PMs and values experimentation & SQL fluency.',
    avatarBg: '#FEF4E6',
    avatarText: '#9A5B04',
    status: 'Pending',
    strengthPct: 20,
    daysSinceAction: 7,
    drafts: {
      Warm: "Hi Rohan, I've been following ShopLoop's checkout experiments and saw your team is hiring APMs. As an analyst with 2.5 yrs in A/B testing, I'd love to connect.",
      Concise: "Hi Rohan — Data Analyst (SQL, A/B testing at Kirana Cart) transitioning into PM. Saw ShopLoop is hiring APMs and would value staying connected.",
      Curious: "Hi Rohan, noticed ShopLoop is hiring APMs. When evaluating analysts pivoting into PM, what product signal matters most to your team beyond metrics fluency?",
    },
    followUpDraft: {
      timing: "Rohan hasn't accepted after 7 days. Copilot suggests waiting, not resending",
      reason: 'Guardrail active: following up before acceptance feels pushy and lowers recipient trust.',
      message: '',
      canResend: false,
    },
  },
  {
    id: 'kavya',
    name: 'Kavya Iyer',
    headline: 'Technical Recruiter, Product at Brightwave',
    company: 'Brightwave',
    mutuals: 3,
    relevance: 84,
    chips: ['Product recruiter'],
    whyPicked: 'Recruits specifically for early-career Product roles at growth startups.',
    avatarBg: '#F3E8FF',
    avatarText: '#6B21A8',
    status: 'Pending',
    strengthPct: 20,
    daysSinceAction: 2,
    drafts: {
      Warm: "Hi Kavya, I'm a Data Analyst at Kirana Cart transitioning into Product Management over the next 6 months. I'd love to connect and follow Brightwave's product openings.",
      Concise: "Hi Kavya — Data Analyst pivoting to APM roles. Would love to connect given your focus on product recruiting at Brightwave.",
      Curious: "Hi Kavya! When hiring for junior PM roles at Brightwave, how do you weigh strong analytics/experimentation experience vs formal PM titles?",
    },
  },
  {
    id: 'farhan',
    name: 'Farhan Qureshi',
    headline: 'Community Lead at Product Circle',
    company: 'Product Circle',
    mutuals: 6,
    relevance: 78,
    chips: ['PM community'],
    whyPicked: 'Runs Product Circle (4k+ PMs) and shares weekly teardown & interview circles.',
    avatarBg: '#E0F2FE',
    avatarText: '#0369A1',
    status: 'Accepted',
    strengthPct: 50,
    daysSinceAction: 45,
    drafts: {
      Warm: "Hi Farhan, I've been learning a lot from Product Circle's teardowns! I'm a Kirana Cart analyst moving toward PM and would love to connect.",
      Concise: "Hi Farhan — Data Analyst preparing for PM transition. Big fan of Product Circle's teardowns and would love to connect.",
      Curious: "Hi Farhan, loved Product Circle's recent growth teardown. Which cohort or mock interview circle would you recommend most for analysts moving to PM?",
    },
  },
];

export const FILTERED_MEMBERS: FilteredMember[] = [
  {
    id: 'meera',
    name: 'Meera Kulkarni',
    role: 'Director of Product at CareNest',
    reason: 'Too senior for a cold first touch',
    avatarBg: '#F3F4F6',
    avatarText: '#4B5563',
  },
  {
    id: 'sneha',
    name: 'Sneha Patel',
    role: 'Product Designer at ShopLoop',
    reason: 'Different craft track (Design vs PM)',
    avatarBg: '#F3F4F6',
    avatarText: '#4B5563',
  },
  {
    id: 'vikram',
    name: 'Vikram Desai',
    role: 'Enterprise Sales at Cloudnine SaaS',
    reason: 'Unrelated to PM career switch goal',
    avatarBg: '#F3F4F6',
    avatarText: '#4B5563',
  },
  {
    id: 'ishita',
    name: 'Ishita Bansal',
    role: 'Data Scientist at Fintrail',
    reason: 'Analytics/ML peer, not in product track',
    avatarBg: '#F3F4F6',
    avatarText: '#4B5563',
  },
  {
    id: 'neha',
    name: 'Neha Joshi',
    role: 'HR Business Partner at Kirana Cart',
    reason: 'Not hiring for product roles',
    avatarBg: '#F3F4F6',
    avatarText: '#4B5563',
  },
];

export const INITIAL_FEED_POSTS: FeedPost[] = [
  {
    id: 'post-1',
    author: 'Rohan Mehta',
    headline: 'Group PM at ShopLoop · Building checkout & loyalty',
    timeAgo: '3h',
    avatarBg: '#FEF4E6',
    avatarText: '#9A5B04',
    content:
      'We just opened 2 Associate PM roles on the ShopLoop growth pod. Strongest signal we look for in career switchers? Someone who already uses SQL & A/B tests to explain *why* user behaviour changed — not just what happened.',
    mediaCard: {
      title: 'Hiring: Associate Product Manager (Growth)',
      subtitle: 'Bengaluru · Hybrid · 1–3 yrs experience',
      tag: 'ShopLoop Careers',
    },
    likes: 184,
    comments: 29,
    reposts: 14,
  },
  {
    id: 'post-2',
    author: 'Ananya Rao',
    headline: 'Senior PM, Payments at Fintrail · NIT Surat',
    timeAgo: '6h',
    avatarBg: '#E6F4ED',
    avatarText: '#057642',
    content:
      'Unpopular opinion for analysts moving to Product Management: stop trying to hide your data background. Your superpower in a PRD review is spotting vanity metrics in 10 seconds flat.',
    likes: 412,
    comments: 47,
    reposts: 36,
  },
  {
    id: 'post-3',
    author: 'Farhan Qureshi',
    headline: 'Community Lead at Product Circle',
    timeAgo: '1d',
    avatarBg: '#E0F2FE',
    avatarText: '#0369A1',
    content:
      'Kicking off our Saturday PM interview prep cohorts in Bengaluru! 40+ mock product sense & execution sessions lined up with practicing PMs from fintech and quick-commerce.',
    mediaCard: {
      title: 'Product Circle · Spring APM Prep Guide',
      subtitle: 'Case prompts, PRD templates & peer mocks',
      tag: 'Community Resource',
    },
    likes: 268,
    comments: 53,
    reposts: 21,
  },
];

export const INITIAL_CHAT_THREADS: ChatThread[] = [
  {
    id: 'thread-arjun',
    memberId: 'arjun',
    name: 'Arjun Shah',
    headline: 'Associate PM at Kirana Cart',
    avatarBg: '#DCEEFB',
    avatarText: '#0A66C2',
    unread: true,
    lastActive: '12m',
    messages: [
      {
        id: 'm1',
        sender: 'me',
        text: "Hi Arjun, I'm a data analyst at Kirana Cart too and saw you moved into product last year. I'm planning the same switch and would love 15 minutes to hear what helped you most. Thanks!",
        time: 'Yesterday, 6:14 PM',
      },
      {
        id: 'm2',
        sender: 'them',
        text: 'Happy to help! What would you like to know?',
        time: '9:28 AM',
      },
    ],
    suggestions: [
      {
        label: 'Ask how he used analytics in his first PM project',
        text: 'Thanks Arjun! How did you leverage your analytics work in your very first PM project at Kirana Cart?',
        mockReply:
          'I shadowed our checkout PM on funnel drop-offs, turned my Tableau deep-dive into a 1-page problem brief, and pitched the experiment myself. Happy to walk you through that doc!',
      },
      {
        label: 'Ask what to prep for APM interviews',
        text: 'Appreciate it! What 2 things mattered most when you prepped for internal APM interviews?',
        mockReply:
          'Product sense (framing user pain before metrics) and owning trade-offs. Having Kirana Cart user stories already in your head gives you a huge edge.',
      },
      {
        label: 'Suggest a 15-min call this week',
        text: 'Would you have 15 mins on Thursday or Friday afternoon for a quick coffee chat?',
        mockReply:
          'Thursday 4:30 PM works great! Let me send a quick calendar invite on our Kirana Cart workspace.',
      },
    ],
  },
  {
    id: 'thread-ananya',
    memberId: 'ananya',
    name: 'Ananya Rao',
    headline: 'Senior PM, Payments at Fintrail',
    avatarBg: '#E6F4ED',
    avatarText: '#057642',
    unread: false,
    lastActive: '4d',
    messages: [
      {
        id: 'a1',
        sender: 'me',
        text: "Hi Ananya, fellow NIT Surat '22 alum here! I'm a Data Analyst at Kirana Cart planning a move into PM and really admire your analyst-to-Payments PM journey at Fintrail.",
        time: '4 days ago',
      },
    ],
    suggestions: [
      {
        label: 'Ask about bridging SQL to product specs',
        text: "Thanks for connecting, Ananya! What helped you bridge from SQL/dashboards to owning payment product specs?",
        mockReply:
          'Great to connect, Priya! Honestly, sitting in 5 customer support calls a week changed how I wrote specs overnight.',
      },
    ],
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    isCopilot: true,
    title: 'Time to follow up with Ananya Rao',
    subtitle: 'She accepted 4 days ago with no reply yet — Copilot drafted a warm check-in.',
    time: '18m',
    unread: true,
    avatarBg: '#E8F3FF',
    avatarText: '#0A66C2',
    actionTarget: 'followup',
  },
  {
    id: 'n2',
    isCopilot: true,
    title: 'Arjun Shah replied to you',
    subtitle: '"Happy to help! What would you like to know?" · 3 reply ideas ready.',
    time: '42m',
    unread: true,
    avatarBg: '#DCEEFB',
    avatarText: '#0A66C2',
    actionTarget: 'converse-arjun',
  },
  {
    id: 'n3',
    isCopilot: true,
    title: 'You hit your weekly networking goal 🎯',
    subtitle: '5 targeted notes sent this week — 2 Meaningful Networking Interactions unlocked.',
    time: '3h',
    unread: true,
    avatarBg: '#E6F4ED',
    avatarText: '#057642',
    actionTarget: 'nurture',
  },
  {
    id: 'n4',
    isCopilot: false,
    title: 'Rohan Mehta posted about APM openings at ShopLoop',
    subtitle: '2,140 impressions · Matches your Career switch goal',
    time: '5h',
    unread: false,
    avatarBg: '#FEF4E6',
    avatarText: '#9A5B04',
    actionTarget: 'home',
  },
  {
    id: 'n5',
    isCopilot: false,
    title: '14 people viewed your profile this week',
    subtitle: 'Including 3 Product Managers in Bengaluru',
    time: '1d',
    unread: false,
    avatarBg: '#F3F4F6',
    avatarText: '#374151',
    actionTarget: 'discover',
  },
];

export const NETWORK_INVITES: NetworkInvite[] = [
  {
    id: 'inv-1',
    name: 'Siddharth Verma',
    headline: 'Analytics Lead at QuickBasket · NIT Surat',
    mutuals: 8,
    avatarBg: '#E0F2FE',
    avatarText: '#0369A1',
    note: 'Hey Priya, saw your Tableau post — would love to connect!',
  },
  {
    id: 'inv-2',
    name: 'Divya Menon',
    headline: 'APM at PayPulse · Product Teardowns',
    mutuals: 5,
    avatarBg: '#F3E8FF',
    avatarText: '#6B21A8',
  },
];

export const PYMK_PEOPLE: PymkPerson[] = [
  {
    id: 'pymk-1',
    name: 'Karan Kapoor',
    headline: 'PM, Growth at Kirana Cart',
    mutuals: 19,
    avatarBg: '#DCEEFB',
    avatarText: '#0A66C2',
  },
  {
    id: 'pymk-2',
    name: 'Nandini Nair',
    headline: 'Product Analyst at Fintrail',
    mutuals: 11,
    avatarBg: '#E6F4ED',
    avatarText: '#057642',
  },
  {
    id: 'pymk-3',
    name: 'Aditya Joshi',
    headline: 'APM at ShopLoop · NIT Surat',
    mutuals: 7,
    avatarBg: '#FEF4E6',
    avatarText: '#9A5B04',
  },
  {
    id: 'pymk-4',
    name: 'Shreya Kulkarni',
    headline: 'Staff PM at Brightwave',
    mutuals: 3,
    avatarBg: '#FCE7F3',
    avatarText: '#9D174D',
  },
];

export const MOCK_JOBS: JobItem[] = [
  {
    id: 'job-1',
    title: 'Associate Product Manager (Growth)',
    company: 'ShopLoop',
    location: 'Bengaluru (Hybrid)',
    badge: 'Rohan Mehta is hiring · 2 mutuals',
    posted: '3h ago',
  },
  {
    id: 'job-2',
    title: 'Product Analyst → APM Track',
    company: 'Kirana Cart',
    location: 'Bengaluru (On-site)',
    badge: 'Internal mobility match · 94%',
    posted: '1d ago',
  },
  {
    id: 'job-3',
    title: 'Associate Product Manager, Payments',
    company: 'Fintrail',
    location: 'Bengaluru (Hybrid)',
    badge: 'Ananya Rao works here',
    posted: '2d ago',
  },
  {
    id: 'job-4',
    title: 'Junior Product Manager',
    company: 'Brightwave',
    location: 'Remote (India)',
    badge: 'Kavya Iyer recruiting',
    posted: '4d ago',
  },
];

export const PREMIUM_CHART_DATA = [
  { week: 'W1', free: 24, copilot: 31 },
  { week: 'W2', free: 25, copilot: 38 },
  { week: 'W3', free: 23, copilot: 44 },
  { week: 'W4', free: 26, copilot: 49 },
];

export const EXPERIMENTS_DATA: ExperimentData[] = [
  {
    id: 'exp1',
    tabLabel: 'Exp 1',
    title: 'People Discovery + Outreach Copilot',
    hypothesis:
      'Replacing generic PYMK lists with goal-ranked recommendations + personalised note drafts increases meaningful connection starts.',
    primaryMetric: 'Meaningful Connection Rate',
    controlVal: 18.4,
    treatmentVal: 29.6,
    unit: '%',
    liftText: '+60.9% relative lift (p < 0.001)',
    guardrails: [
      { label: 'Spam / Report rate', value: '0.41% (cap <0.8%)', status: 'healthy' },
      { label: 'Recipient ignore rate', value: '-4.2% vs control', status: 'healthy' },
    ],
    decision: 'Scale: significant lift, guardrails healthy',
  },
  {
    id: 'exp2',
    tabLabel: 'Exp 2',
    title: 'Follow-up & Restraint Intelligence',
    hypothesis:
      'Timing-aware follow-up nudges after acceptance (and suppressing premature re-pings) turn accepted invites into two-way chats.',
    primaryMetric: 'Meaningful Conversation Rate',
    controlVal: 22.0,
    treatmentVal: 36.8,
    unit: '%',
    liftText: '+67.3% relative lift (p < 0.001)',
    guardrails: [
      { label: 'Recipient reply rate', value: '44.2% (+11pp)', status: 'healthy' },
      { label: 'AI rejection rate', value: '14.8% (cap <25%)', status: 'healthy' },
    ],
    decision: 'Scale: significant lift, guardrails healthy',
  },
  {
    id: 'exp3',
    tabLabel: 'Exp 3',
    title: 'End-to-End Copilot Journey',
    hypothesis:
      'Unifying Goal → Discover → Connect → Converse → Nurture creates a habit loop that lifts D30 active networking retention.',
    primaryMetric: 'D30 Networking Retention',
    controlVal: 14.2,
    treatmentVal: 21.9,
    unit: '%',
    liftText: '+54.2% relative lift (p < 0.01)',
    guardrails: [
      { label: 'User trust score', value: '4.4 / 5.0', status: 'healthy' },
      { label: 'Daily cap hit rate', value: '3.1% of DAU', status: 'healthy' },
    ],
    decision: 'Scale: significant lift, guardrails healthy',
  },
];

export const KPI_GROUPS: KpiGroup[] = [
  {
    id: 'ai-quality',
    title: 'AI Quality',
    badgeColor: '#0A66C2',
    items: [
      { label: 'Recommendation Relevance', value: '78%', delta: '+9pp', sparkline: [64, 68, 71, 75, 78] },
      { label: 'People Rec Acceptance', value: '41%', delta: '+6pp', sparkline: [32, 35, 37, 39, 41] },
      { label: 'AI Message Acceptance', value: '64%', delta: '+11pp', sparkline: [49, 53, 58, 61, 64] },
      { label: 'Follow-up Acceptance', value: '52%', delta: '+8pp', sparkline: [40, 44, 47, 50, 52] },
      { label: 'AI Helpfulness', value: '4.3/5', delta: '+0.4', sparkline: [3.8, 3.9, 4.1, 4.2, 4.3] },
    ],
  },
  {
    id: 'user-behaviour',
    title: 'User Behaviour',
    badgeColor: '#057642',
    items: [
      { label: 'Connection Acceptance', value: '46%', delta: '+14pp', sparkline: [32, 36, 40, 43, 46] },
      { label: 'Conversations Started', value: '3.4/wk', delta: '+1.8', sparkline: [1.4, 1.9, 2.5, 3.0, 3.4] },
      { label: 'Follow-ups Completed', value: '68%', delta: '+24pp', sparkline: [42, 48, 55, 62, 68] },
      { label: 'Goal Completion', value: '34%', delta: '+12pp', sparkline: [20, 24, 28, 31, 34] },
      { label: 'Weekly Active Networkers', value: '28.5%', delta: '+6.2pp', sparkline: [21, 23, 25, 27, 28.5] },
    ],
  },
  {
    id: 'business-impact',
    title: 'Business Impact',
    badgeColor: '#8B5CF6',
    items: [
      { label: 'Premium Conversion', value: '5.8%', delta: '+1.9pp', sparkline: [3.9, 4.3, 4.9, 5.4, 5.8] },
      { label: 'Premium Engagement', value: '74%', delta: '+15pp', sparkline: [58, 62, 67, 71, 74] },
      { label: 'Revenue per Active User', value: '$4.80', delta: '+$1.10', sparkline: [3.7, 4.0, 4.3, 4.6, 4.8] },
      { label: 'Estimated LTV', value: '$142', delta: '+22%', sparkline: [116, 122, 129, 136, 142] },
    ],
  },
  {
    id: 'guardrails',
    title: 'Guardrails',
    badgeColor: '#C37D16',
    items: [
      { label: 'Spam / Report Rate', value: '0.4%', pillStatus: 'green', sparkline: [0.6, 0.55, 0.48, 0.43, 0.4] },
      { label: 'User Trust Score', value: '4.4/5', pillStatus: 'green', sparkline: [4.1, 4.2, 4.3, 4.35, 4.4] },
      { label: 'AI Rejection Rate', value: '14.8%', pillStatus: 'amber', sparkline: [19, 17.5, 16.2, 15.1, 14.8] },
      { label: 'Negative Feedback', value: '2.1%', pillStatus: 'green', sparkline: [3.2, 2.8, 2.5, 2.3, 2.1] },
    ],
  },
];

export const METRIC_CHAIN = [
  'Recommendation Relevance ↑',
  'User Acceptance ↑',
  'Meaningful Interactions ↑',
  'Engagement ↑',
  'Retention ↑',
  'Business Value ↑',
];

export const PRODUCT_ROADMAP = [
  { phase: 'M1–2', title: 'Understand', desc: 'Goal intent model + user research on passive browsers' },
  { phase: 'M3', title: 'Build & Test', desc: 'Exp 1: Ranked discovery + AI outreach notes (10% traffic)' },
  { phase: 'M4', title: 'Learn & Optimise', desc: 'Exp 2: Follow-up timing & anti-spam restraint guardrails' },
  { phase: 'M5', title: 'Scale', desc: 'Exp 3: End-to-end Copilot tab + Premium analytics rollout' },
  { phase: 'M6', title: 'Personalise & Automate', desc: 'Adaptive tone learning + CRM-light relationship reminders' },
];

export const DEMO_GUIDE_STEPS = [
  { id: 'feed', label: '1. Feed', desc: 'Passive browsing insight card', target: 'home' },
  { id: 'goal', label: '2. Set goal', desc: '2×2 goal picker & timeline', target: 'onboarding-1' },
  { id: 'understands', label: '3. Copilot understands', desc: 'Strengths, gaps & weekly plan', target: 'onboarding-3' },
  { id: 'discover', label: '4. Discover', desc: 'Swipeable ranked member cards', target: 'copilot-discover' },
  { id: 'connect', label: '5. Connect', desc: 'AI draft sheet, tones & edit %', target: 'copilot-connect' },
  { id: 'converse', label: '6. Converse', desc: 'iOS chat & reply coach chips', target: 'messaging-arjun' },
  { id: 'followup', label: '7. Follow-up', desc: 'Smart timing + spam restraint', target: 'copilot-followup' },
  { id: 'nurture', label: '8. Nurture', desc: 'Strength bars & 3-day sim', target: 'copilot-nurture' },
  { id: 'notifications', label: '9. Notifications', desc: 'Copilot nudges in inbox', target: 'notifications' },
  { id: 'dashboard', label: '10. Dashboard', desc: 'North Star, Exps 1–3 & KPIs', target: 'dashboard' },
] as const;
