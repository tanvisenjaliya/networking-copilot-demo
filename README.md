# AI Networking Copilot · LinkedIn iOS Concept Demo

A front-end-only, clickable iPhone 15 Pro mobile prototype of **AI Networking Copilot**, built for an AI Product Growth assignment by **Tanvi Senjaliya**.

## Features Implemented
- **iPhone 15 Pro Frame (`390 × 844`)**: Dynamic Island, iOS status bar (`9:41`), fixed top bar & 5-tab bottom bar, and home indicator. Automatically drops the phone bezel on mobile screens (`< 500px`).
- **Home Feed**: LinkedIn iOS-inspired feed with a pinned Copilot insight card (*"You viewed 23 posts this week but started 0 conversations"*) launching the onboarding flow.
- **Copilot Onboarding (3 steps)**: 2×2 goal selector, natural-language goal + timeline chips, shimmer thinking skeleton, and stacked "Copilot understands" blueprint.
- **Copilot Tab (`Discover · Connect · Converse · Follow-up · Nurture`)**:
  - Swipeable member carousel with animated relevance bars, reason chips, 👍/👎 feedback, Skip, and collapsible low-relevance filter list.
  - **Connect Bottom Sheet**: Typewriter AI note drafts, Warm/Concise/Curious tone variants, live `/300` char counter, word-level edit % tracker, and `X of 10` daily inbox protection cap.
  - **Converse (iOS Messaging)**: Inbox + chat thread with Arjun, horizontally scrollable Copilot reply coach chips, and simulated typing indicator + reply.
  - **Follow-up Intelligence**: Smart timing nudge for Ananya + anti-spam restraint guardrail for Rohan.
  - **Nurture Intelligence**: Relationship strength bars, Farhan "Gone quiet" 45-day re-engagement card, and *"Simulate 3 days later"* with confetti & toast banner.
- **Notifications & My Network**: Copilot nudges in Notifications (jumping straight to the relevant screen) and *"Recommended by Copilot"* carousel inside My Network.
- **Copilot Premium & PM Growth Dashboard**: Gold-accent Premium screen with Recharts acceptance chart, and a full mobile Growth Dashboard (North Star count-up, Exp 1–3 segmented tabs, swipeable KPI sparklines, causal metric chain, and 6-month roadmap).
- **Interactive Demo Guide**: Slim right-side walkthrough panel on desktop (and in Side Drawer on mobile) to jump to any of the 10 screens.

## Run Locally
```bash
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.
