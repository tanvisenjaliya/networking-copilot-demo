import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { PhoneFrame } from './components/layout/PhoneFrame';
import { TopBar } from './components/layout/TopBar';
import { BottomTabBar } from './components/layout/BottomTabBar';
import { SideDrawer } from './components/layout/SideDrawer';
import { DemoGuidePanel } from './components/DemoGuidePanel';
import { ToastBanner, ToastMessage } from './components/ui/ToastBanner';
import { HomeFeedScreen } from './components/screens/HomeFeedScreen';
import { OnboardingFlow } from './components/screens/OnboardingFlow';
import { CopilotTab } from './components/screens/CopilotTab';
import { ConnectBottomSheet } from './components/screens/ConnectBottomSheet';
import { MessagingScreen } from './components/screens/MessagingScreen';
import { NotificationsScreen } from './components/screens/NotificationsScreen';
import { MyNetworkScreen } from './components/screens/MyNetworkScreen';
import { JobsScreen } from './components/screens/JobsScreen';
import { PremiumScreen } from './components/screens/PremiumScreen';
import { GrowthDashboardScreen } from './components/screens/GrowthDashboardScreen';
import {
  MobileDemoGuideScreen,
  SettingsScreen,
} from './components/screens/DemoGuideAndSettingsScreen';
import {
  INITIAL_CHAT_THREADS,
  INITIAL_FEED_POSTS,
  INITIAL_MEMBERS,
  INITIAL_NOTIFICATIONS,
  MOCK_JOBS,
  NETWORK_INVITES,
  PERSONA,
  PYMK_PEOPLE,
} from './data/mock';
import {
  ChatThread,
  CopilotSubStep,
  FeedPost,
  JobItem,
  MemberProfile,
  NetworkInvite,
  NotificationItem,
  PymkPerson,
  RouteScreen,
  TabId,
} from './types';

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [copilotSubStep, setCopilotSubStep] = useState<CopilotSubStep>('discover');
  const [stack, setStack] = useState<RouteScreen[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Toast banner
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const showToast = useCallback(
    (text: string, variant: 'success' | 'ai' | 'info' = 'success') => {
      const id = Date.now();
      setToast({ id, text, variant });
    },
    []
  );

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  // Onboarding state
  const [goalSet, setGoalSet] = useState(false);
  const [goalCategory, setGoalCategory] = useState('career-switch');
  const [goalText, setGoalText] = useState(
    'I want to transition into Product Management in the next 6 months.'
  );
  const [timelineMonths, setTimelineMonths] = useState<3 | 6 | 12>(6);

  // Domain state
  const [posts, setPosts] = useState<FeedPost[]>(INITIAL_FEED_POSTS);
  const [members, setMembers] = useState<MemberProfile[]>(INITIAL_MEMBERS);
  const [meaningfulCount, setMeaningfulCount] = useState(2);
  const [dailyUsed, setDailyUsed] = useState(3);
  const dailyCap = 10;
  const [feedbackMap, setFeedbackMap] = useState<Record<string, 'up' | 'down' | undefined>>({});
  const [skippedIds, setSkippedIds] = useState<string[]>([]);
  const [connectTarget, setConnectTarget] = useState<MemberProfile | null>(null);
  const [connectSheetOpen, setConnectSheetOpen] = useState(false);
  const [farhanCongratulated, setFarhanCongratulated] = useState(false);
  const [simulatedThreeDays, setSimulatedThreeDays] = useState(false);

  // Messaging state
  const [threads, setThreads] = useState<ChatThread[]>(INITIAL_CHAT_THREADS);
  const [isReplyTyping, setIsReplyTyping] = useState(false);

  // Notifications, Network, Jobs
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [invites, setInvites] = useState<NetworkInvite[]>(NETWORK_INVITES);
  const [pymk, setPymk] = useState<PymkPerson[]>(PYMK_PEOPLE);
  const [jobs, setJobs] = useState<JobItem[]>(MOCK_JOBS);

  const topScreen = stack.length > 0 ? stack[stack.length - 1] : null;

  const pushScreen = (screen: RouteScreen) => {
    setStack(prev => [...prev, screen]);
  };

  const replaceTopScreen = (screen: RouteScreen) => {
    setStack(prev => (prev.length === 0 ? [screen] : [...prev.slice(0, -1), screen]));
  };

  const popScreen = () => {
    setStack(prev => prev.slice(0, -1));
  };

  // Handlers
  const handleToggleLike = (postId: string) => {
    setPosts(prev =>
      prev.map(p =>
        p.id === postId
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  };

  const handleCreatePost = (text: string) => {
    const newPost: FeedPost = {
      id: `post-${Date.now()}`,
      author: PERSONA.name,
      headline: `${PERSONA.headline} · ${PERSONA.education}`,
      timeAgo: 'Just now',
      avatarBg: PERSONA.avatarBg,
      avatarText: PERSONA.avatarText,
      content: text,
      likes: 1,
      comments: 0,
      reposts: 0,
      liked: true,
    };
    setPosts(prev => [newPost, ...prev]);
  };

  const handleRateMember = (id: string, rating: 'up' | 'down') => {
    setFeedbackMap(prev => ({ ...prev, [id]: rating }));
    showToast('Thanks, Copilot will learn from this', 'ai');
  };

  const handleSkipMember = (id: string) => {
    setSkippedIds(prev => [...prev, id]);
    showToast('Skipped — Copilot will refine your matches', 'info');
  };

  const handleOpenConnectSheet = (member: MemberProfile) => {
    setConnectTarget(member);
    setConnectSheetOpen(true);
  };

  const handleSendInvite = (memberId: string, _note: string) => {
    const target = members.find(m => m.id === memberId);
    setMembers(prev =>
      prev.map(m =>
        m.id === memberId && m.status === 'Recommended'
          ? { ...m, status: 'Pending', strengthPct: 20 }
          : m
      )
    );
    setDailyUsed(prev => Math.min(dailyCap, prev + 1));
    setConnectSheetOpen(false);
    showToast(`Invitation sent to ${target?.name.split(' ')[0] || 'member'}`, 'success');
  };

  const handleSendChatMessage = (
    threadId: string,
    text: string,
    mockReply?: string
  ) => {
    const msgId = `msg-${Date.now()}`;
    setThreads(prev =>
      prev.map(t =>
        t.id === threadId
          ? {
              ...t,
              unread: false,
              lastActive: 'Just now',
              messages: [
                ...t.messages,
                { id: msgId, sender: 'me', text, time: 'Just now' },
              ],
            }
          : t
      )
    );

    setIsReplyTyping(true);
    setTimeout(() => {
      setIsReplyTyping(false);
      const replyText =
        mockReply ||
        "Thanks for reaching out! Happy to share notes — let's keep in touch on this.";
      setThreads(prev =>
        prev.map(t =>
          t.id === threadId
            ? {
                ...t,
                messages: [
                  ...t.messages,
                  {
                    id: `reply-${Date.now()}`,
                    sender: 'them',
                    text: replyText,
                    time: 'Just now',
                  },
                ],
              }
            : t
        )
      );
      setMeaningfulCount(prev => Math.min(10, prev + 1));
    }, 1150);
  };

  const handleSendFollowUp = (memberId: string, _msg: string) => {
    setMembers(prev =>
      prev.map(m =>
        m.id === memberId ? { ...m, status: 'FollowedUp', strengthPct: 90 } : m
      )
    );
    setMeaningfulCount(prev => Math.min(10, prev + 1));
    showToast('Follow-up sent to Ananya', 'success');
  };

  const handleRemindFriday = (memberName: string) => {
    showToast(`Reminder set for Friday to follow up with ${memberName}`, 'ai');
  };

  const handleCongratulateFarhan = () => {
    setFarhanCongratulated(true);
    setMembers(prev =>
      prev.map(m => (m.id === 'farhan' ? { ...m, strengthPct: 75 } : m))
    );
    showToast('Comment posted on Farhan’s post!', 'success');
  };

  const handleSimulateThreeDays = () => {
    if (simulatedThreeDays) return;
    setSimulatedThreeDays(true);
    setMembers(prev =>
      prev.map(m => {
        if (m.id === 'kavya') {
          return { ...m, status: 'Accepted', strengthPct: 50, daysSinceAction: 0 };
        }
        if (m.id === 'arjun') {
          return { ...m, status: 'FollowedUp', strengthPct: 90 };
        }
        return m;
      })
    );
    setMeaningfulCount(prev => Math.min(10, prev + 1));
    showToast('3 days later: Kavya Iyer accepted your connection!', 'success');
  };

  const handleTapNotification = (item: NotificationItem) => {
    setNotifications(prev =>
      prev.map(n => (n.id === item.id ? { ...n, unread: false } : n))
    );
    if (item.actionTarget === 'followup') {
      setActiveTab('copilot');
      setCopilotSubStep('followup');
      setStack([]);
    } else if (item.actionTarget === 'converse-arjun') {
      setStack([{ type: 'messaging', threadId: 'thread-arjun' }]);
    } else if (item.actionTarget === 'nurture') {
      setActiveTab('copilot');
      setCopilotSubStep('nurture');
      setStack([]);
    } else if (item.actionTarget === 'discover') {
      setActiveTab('copilot');
      setCopilotSubStep('discover');
      setStack([]);
    } else {
      setActiveTab('home');
      setStack([]);
    }
  };

  const handleJumpFromGuide = (target: string) => {
    setDrawerOpen(false);
    setConnectSheetOpen(false);
    switch (target) {
      case 'home':
        setStack([]);
        setActiveTab('home');
        break;
      case 'onboarding-1':
        setStack([{ type: 'onboarding', step: 1 }]);
        break;
      case 'onboarding-3':
        setStack([{ type: 'onboarding', step: 3 }]);
        break;
      case 'copilot-discover':
        setStack([]);
        setActiveTab('copilot');
        setCopilotSubStep('discover');
        break;
      case 'copilot-connect':
        setStack([]);
        setActiveTab('copilot');
        setCopilotSubStep('discover');
        setConnectTarget(members[0]);
        setConnectSheetOpen(true);
        break;
      case 'messaging-arjun':
        setStack([{ type: 'messaging', threadId: 'thread-arjun' }]);
        break;
      case 'copilot-followup':
        setStack([]);
        setActiveTab('copilot');
        setCopilotSubStep('followup');
        break;
      case 'copilot-nurture':
        setStack([]);
        setActiveTab('copilot');
        setCopilotSubStep('nurture');
        break;
      case 'notifications':
        setStack([]);
        setActiveTab('notifications');
        break;
      case 'dashboard':
        setStack([{ type: 'dashboard' }]);
        break;
      default:
        break;
    }
  };

  const handleResetDemo = () => {
    setActiveTab('home');
    setCopilotSubStep('discover');
    setStack([]);
    setGoalSet(false);
    setPosts(INITIAL_FEED_POSTS);
    setMembers(INITIAL_MEMBERS);
    setMeaningfulCount(2);
    setDailyUsed(3);
    setFeedbackMap({});
    setSkippedIds([]);
    setConnectSheetOpen(false);
    setFarhanCongratulated(false);
    setSimulatedThreeDays(false);
    setThreads(INITIAL_CHAT_THREADS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setInvites(NETWORK_INVITES);
    setPymk(PYMK_PEOPLE);
    setJobs(MOCK_JOBS);
    showToast('Demo reset to starting state', 'info');
  };

  // Determine current step id for Demo Guide highlighting
  const getCurrentGuideStepId = (): string => {
    if (topScreen?.type === 'dashboard') return 'dashboard';
    if (topScreen?.type === 'messaging') return 'converse';
    if (topScreen?.type === 'onboarding') {
      return topScreen.step === 3 ? 'understands' : 'goal';
    }
    if (connectSheetOpen) return 'connect';
    if (activeTab === 'notifications') return 'notifications';
    if (activeTab === 'copilot') {
      if (copilotSubStep === 'followup') return 'followup';
      if (copilotSubStep === 'nurture') return 'nurture';
      return 'discover';
    }
    return 'feed';
  };

  const unreadNotifications = notifications.filter(n => n.unread).length;
  const unreadMessages = threads.filter(t => t.unread).length;

  return (
    <div className="min-h-[100dvh] w-full bg-[#E5E7EB] flex items-center justify-center min-[500px]:p-4 lg:gap-6">
      {/* Main iPhone 15 Pro Frame */}
      <PhoneFrame>
        {/* Top Banner Toast */}
        <ToastBanner toast={toast} onDismiss={() => setToast(null)} />

        {/* Base Tabbed Shell */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <TopBar
            onOpenDrawer={() => setDrawerOpen(true)}
            onOpenMessaging={() => pushScreen({ type: 'messaging', threadId: undefined })}
            onOpenCopilot={() => {
              setStack([]);
              setActiveTab('copilot');
            }}
            onSearchTap={() =>
              showToast('Tip: Use Copilot Discover to find PM contacts', 'ai')
            }
            unreadMessages={unreadMessages}
          />

          <main className="flex-1 overflow-y-auto no-scrollbar bg-linkedin-bg">
            {activeTab === 'home' && (
              <HomeFeedScreen
                posts={posts}
                onToggleLike={handleToggleLike}
                onStartOnboarding={() => pushScreen({ type: 'onboarding', step: 1 })}
                onShowToast={showToast}
                onCreatePost={handleCreatePost}
                goalSet={goalSet}
                onOpenCopilot={() => setActiveTab('copilot')}
              />
            )}

            {activeTab === 'network' && (
              <MyNetworkScreen
                invites={invites}
                onAcceptInvite={(id, name) => {
                  setInvites(prev => prev.filter(i => i.id !== id));
                  try {
                    confetti({ particleCount: 30, spread: 50, origin: { y: 0.5 } });
                  } catch {
                    // ignore
                  }
                  showToast(`Connected with ${name}`, 'success');
                }}
                onIgnoreInvite={id => {
                  setInvites(prev => prev.filter(i => i.id !== id));
                  showToast('Invitation ignored', 'info');
                }}
                copilotMembers={members}
                onOpenConnectSheet={handleOpenConnectSheet}
                pymk={pymk}
                onConnectPymk={(id, name) => {
                  setPymk(prev =>
                    prev.map(p => (p.id === id ? { ...p, connected: true } : p))
                  );
                  showToast(`Invitation sent to ${name}`, 'success');
                }}
                onOpenCopilot={() => setActiveTab('copilot')}
              />
            )}

            {activeTab === 'copilot' && (
              <CopilotTab
                subStep={copilotSubStep}
                onChangeSubStep={setCopilotSubStep}
                members={members}
                meaningfulCount={meaningfulCount}
                feedbackMap={feedbackMap}
                skippedIds={skippedIds}
                onRateMember={handleRateMember}
                onSkipMember={handleSkipMember}
                onOpenConnectSheet={handleOpenConnectSheet}
                onOpenMessaging={threadId =>
                  pushScreen({ type: 'messaging', threadId: threadId || 'thread-arjun' })
                }
                onSendFollowUp={handleSendFollowUp}
                onRemindFriday={handleRemindFriday}
                onCongratulateFarhan={handleCongratulateFarhan}
                farhanCongratulated={farhanCongratulated}
                onSimulateThreeDays={handleSimulateThreeDays}
                simulatedThreeDays={simulatedThreeDays}
                onOpenPremium={() => pushScreen({ type: 'premium' })}
                onShowToast={showToast}
              />
            )}

            {activeTab === 'notifications' && (
              <NotificationsScreen
                notifications={notifications}
                onTapNotification={handleTapNotification}
                onMarkAllRead={() => {
                  setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
                  showToast('All notifications marked read', 'info');
                }}
              />
            )}

            {activeTab === 'jobs' && (
              <JobsScreen
                jobs={jobs}
                onToggleSave={id => {
                  setJobs(prev =>
                    prev.map(j => (j.id === id ? { ...j, saved: !j.saved } : j))
                  );
                  showToast('Job bookmark updated', 'info');
                }}
                onApplyWithCopilot={job => {
                  setActiveTab('copilot');
                  setCopilotSubStep('discover');
                  showToast(
                    `Copilot matched warm contacts for ${job.company}`,
                    'ai'
                  );
                }}
              />
            )}
          </main>

          <BottomTabBar
            activeTab={activeTab}
            onSelectTab={tab => {
              setStack([]);
              setActiveTab(tab);
            }}
            notificationCount={unreadNotifications}
          />
        </div>

        {/* Pushed Native iOS Screen Stack */}
        <AnimatePresence>
          {topScreen && (
            <motion.div
              key={`${topScreen.type}-${'step' in topScreen ? topScreen.step : ''}`}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 36 }}
              className="absolute inset-0 z-30 bg-linkedin-bg shadow-xl"
            >
              {topScreen.type === 'onboarding' && (
                <OnboardingFlow
                  step={topScreen.step}
                  goalCategory={goalCategory}
                  goalText={goalText}
                  timelineMonths={timelineMonths}
                  onChangeStep={s => replaceTopScreen({ type: 'onboarding', step: s })}
                  onSelectCategory={setGoalCategory}
                  onChangeGoalText={setGoalText}
                  onChangeTimeline={setTimelineMonths}
                  onBack={popScreen}
                  onComplete={() => {
                    setGoalSet(true);
                    setStack([]);
                    setActiveTab('copilot');
                    setCopilotSubStep('discover');
                    showToast('Copilot plan ready — 5 people matched!', 'ai');
                  }}
                />
              )}

              {topScreen.type === 'messaging' && (
                <MessagingScreen
                  threads={threads}
                  activeThreadId={topScreen.threadId || null}
                  onSelectThread={id =>
                    replaceTopScreen({ type: 'messaging', threadId: id || undefined })
                  }
                  onBack={popScreen}
                  onSendMessage={handleSendChatMessage}
                  isReplyTyping={isReplyTyping}
                />
              )}

              {topScreen.type === 'premium' && (
                <PremiumScreen
                  onBack={popScreen}
                  onStartTrial={() =>
                    showToast('1-month Copilot Premium trial activated (demo)', 'success')
                  }
                />
              )}

              {topScreen.type === 'dashboard' && (
                <GrowthDashboardScreen onBack={popScreen} />
              )}

              {topScreen.type === 'demo-guide' && (
                <MobileDemoGuideScreen
                  currentStepId={getCurrentGuideStepId()}
                  onJump={handleJumpFromGuide}
                  onReset={handleResetDemo}
                  onBack={popScreen}
                />
              )}

              {topScreen.type === 'settings' && (
                <SettingsScreen onBack={popScreen} onShowToast={showToast} />
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Connect Bottom Sheet */}
        <ConnectBottomSheet
          member={connectTarget}
          open={connectSheetOpen}
          onClose={() => setConnectSheetOpen(false)}
          dailyUsed={dailyUsed}
          dailyCap={dailyCap}
          onSend={handleSendInvite}
        />

        {/* Side Drawer */}
        <SideDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          onNavigate={target => pushScreen({ type: target })}
        />
      </PhoneFrame>

      {/* Desktop Demo Guide Panel */}
      <DemoGuidePanel
        currentStepId={getCurrentGuideStepId()}
        onJump={handleJumpFromGuide}
        onReset={handleResetDemo}
      />
    </div>
  );
}

export default App;
