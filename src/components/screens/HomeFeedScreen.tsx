import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Image as ImageIcon,
  MessageCircle,
  MoreHorizontal,
  Repeat2,
  Send,
  Sparkles,
  ThumbsUp,
} from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { AiBadge } from '../ui/AiBadge';
import { BottomSheet } from '../ui/BottomSheet';
import { PERSONA } from '../../data/mock';
import { FeedPost } from '../../types';

interface HomeFeedScreenProps {
  posts: FeedPost[];
  onToggleLike: (postId: string) => void;
  onStartOnboarding: () => void;
  onShowToast: (text: string, variant?: 'success' | 'ai' | 'info') => void;
  onCreatePost: (text: string) => void;
  goalSet: boolean;
  onOpenCopilot: () => void;
}

export const HomeFeedScreen: React.FC<HomeFeedScreenProps> = ({
  posts,
  onToggleLike,
  onStartOnboarding,
  onShowToast,
  onCreatePost,
  goalSet,
  onOpenCopilot,
}) => {
  const [composerOpen, setComposerOpen] = useState(false);
  const [newPostText, setNewPostText] = useState('');

  const handlePublish = () => {
    if (!newPostText.trim()) return;
    onCreatePost(newPostText.trim());
    setNewPostText('');
    setComposerOpen(false);
    onShowToast('Post shared to your feed', 'success');
  };

  return (
    <div className="space-y-2 pb-4">
      {/* Pinned Copilot insight card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="bg-white border-y border-linkedin-border px-4 py-3.5"
      >
        <div className="ai-gradient-border rounded-2xl p-3.5 bg-gradient-to-br from-[#F7FAFF] via-white to-[#F9F5FF]">
          <div className="flex items-center justify-between mb-2">
            <AiBadge label="Copilot insight · Weekly activity" />
            <span className="text-[11px] font-medium text-linkedin-secondary">Just now</span>
          </div>

          <p className="text-[15px] text-linkedin-text leading-[1.35] font-medium">
            You viewed <span className="font-semibold text-linkedin-blue">23 posts</span> this week but started{' '}
            <span className="font-semibold">0 conversations</span>. Want help turning browsing into networking?
          </p>

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={goalSet ? onOpenCopilot : onStartOnboarding}
              className="flex-1 min-h-[44px] px-4 rounded-full bg-linkedin-blue text-white text-[14px] font-semibold flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.97] transition"
            >
              <Sparkles className="w-4 h-4" />
              <span>{goalSet ? 'Open my Copilot plan' : 'Set a networking goal'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Start a post bar */}
      <div className="bg-white border-y border-linkedin-border px-3.5 py-2.5 flex items-center gap-2.5">
        <Avatar
          name={PERSONA.name}
          bg={PERSONA.avatarBg}
          textColor={PERSONA.avatarText}
          size="sm"
        />
        <button
          type="button"
          onClick={() => setComposerOpen(true)}
          className="flex-1 min-h-[44px] rounded-full border border-black/20 px-4 text-left text-[14px] font-medium text-linkedin-secondary hover:bg-black/[0.03] active:scale-[0.99] transition"
        >
          Start a post
        </button>
        <button
          type="button"
          onClick={() => setComposerOpen(true)}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-linkedin-secondary hover:bg-black/5"
          aria-label="Add media"
        >
          <ImageIcon className="w-5 h-5 text-linkedin-blue" />
        </button>
      </div>

      {/* Feed posts */}
      {posts.map((post, idx) => (
        <motion.article
          key={post.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.06, duration: 0.24 }}
          className="bg-white border-y border-linkedin-border pt-3"
        >
          {/* Author row */}
          <div className="px-3.5 flex items-start justify-between gap-2.5">
            <div className="flex items-start gap-2.5 min-w-0">
              <Avatar
                name={post.author}
                bg={post.avatarBg}
                textColor={post.avatarText}
                size="md"
              />
              <div className="min-w-0">
                <h3 className="text-[15px] font-semibold text-linkedin-text leading-tight truncate">
                  {post.author}
                </h3>
                <p className="text-[12px] text-linkedin-secondary leading-snug truncate">
                  {post.headline}
                </p>
                <p className="text-[11px] text-linkedin-secondary">{post.timeAgo} · 🌐</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onShowToast('Post saved to bookmarks', 'info')}
              className="w-9 h-9 rounded-full flex items-center justify-center text-linkedin-secondary hover:bg-black/5"
              aria-label="More options"
            >
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>

          {/* Post copy */}
          <p className="px-3.5 mt-2.5 text-[15px] text-linkedin-text leading-[1.42]">
            {post.content}
          </p>

          {/* Optional media card */}
          {post.mediaCard && (
            <div className="mt-2.5 mx-3.5 rounded-xl border border-linkedin-border bg-[#F8FAFC] overflow-hidden">
              <div className="h-24 bg-gradient-to-r from-[#0A66C2]/12 via-[#6366F1]/10 to-[#E8F3FF] flex items-center px-4">
                <div>
                  <span className="inline-block text-[10px] font-semibold uppercase tracking-wider text-linkedin-blue bg-white px-2 py-0.5 rounded-full shadow-sm">
                    {post.mediaCard.tag}
                  </span>
                  <p className="mt-1.5 text-[14px] font-semibold text-linkedin-text leading-tight">
                    {post.mediaCard.title}
                  </p>
                </div>
              </div>
              <div className="px-3.5 py-2 bg-white border-t border-linkedin-border flex items-center justify-between">
                <span className="text-[12px] text-linkedin-secondary">
                  {post.mediaCard.subtitle}
                </span>
                <button
                  type="button"
                  onClick={() => onShowToast('Opened in Jobs tab preview', 'info')}
                  className="text-[12px] font-semibold text-linkedin-blue"
                >
                  View
                </button>
              </div>
            </div>
          )}

          {/* Reaction summary */}
          <div className="px-3.5 py-2 flex items-center justify-between text-[12px] text-linkedin-secondary border-b border-linkedin-border mt-1">
            <div className="flex items-center gap-1.5">
              <span className="inline-flex -space-x-1">
                <span className="w-4 h-4 rounded-full bg-linkedin-blue text-white text-[9px] flex items-center justify-center ring-1 ring-white">
                  👍
                </span>
                <span className="w-4 h-4 rounded-full bg-[#DF704D] text-white text-[9px] flex items-center justify-center ring-1 ring-white">
                  👏
                </span>
              </span>
              <span>{post.likes}</span>
            </div>
            <span>
              {post.comments} comments · {post.reposts} reposts
            </span>
          </div>

          {/* Action bar */}
          <div className="grid grid-cols-4 px-1 py-0.5">
            <button
              type="button"
              onClick={() => onToggleLike(post.id)}
              className={`min-h-[44px] flex items-center justify-center gap-1.5 text-[12px] font-semibold rounded-lg active:scale-95 transition ${
                post.liked ? 'text-linkedin-blue' : 'text-linkedin-secondary'
              }`}
            >
              <ThumbsUp className={`w-4 h-4 ${post.liked ? 'fill-linkedin-blue/15' : ''}`} />
              <span>Like</span>
            </button>
            <button
              type="button"
              onClick={() => onShowToast('Comment composer opened (demo)', 'info')}
              className="min-h-[44px] flex items-center justify-center gap-1.5 text-[12px] font-semibold text-linkedin-secondary rounded-lg active:scale-95 transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Comment</span>
            </button>
            <button
              type="button"
              onClick={() => onShowToast('Reposted to your network', 'success')}
              className="min-h-[44px] flex items-center justify-center gap-1.5 text-[12px] font-semibold text-linkedin-secondary rounded-lg active:scale-95 transition"
            >
              <Repeat2 className="w-4 h-4" />
              <span>Repost</span>
            </button>
            <button
              type="button"
              onClick={() => onShowToast('Shared via LinkedIn Messaging', 'info')}
              className="min-h-[44px] flex items-center justify-center gap-1.5 text-[12px] font-semibold text-linkedin-secondary rounded-lg active:scale-95 transition"
            >
              <Send className="w-4 h-4" />
              <span>Send</span>
            </button>
          </div>
        </motion.article>
      ))}

      {/* Start a post bottom sheet */}
      <BottomSheet
        open={composerOpen}
        onClose={() => setComposerOpen(false)}
        title="Share a post"
        subtitle={`Posting as ${PERSONA.name}`}
      >
        <textarea
          value={newPostText}
          onChange={e => setNewPostText(e.target.value)}
          placeholder="What do you want to talk about? Tip: Share an analytics → PM learning to warm up connections."
          className="w-full h-32 p-3 rounded-xl border border-black/15 text-[15px] text-linkedin-text focus:outline-none focus:border-linkedin-blue resize-none"
        />
        <div className="mt-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() =>
              setNewPostText(
                'Sharing 3 lessons from running 40+ A/B tests at Kirana Cart as I prepare to transition into Product Management!'
              )
            }
            className="text-[12px] font-semibold text-linkedin-blue px-2.5 py-1.5 rounded-full bg-linkedin-blueLight active:scale-95 transition"
          >
            ✨ Fill sample PM post
          </button>
          <button
            type="button"
            onClick={handlePublish}
            disabled={!newPostText.trim()}
            className="min-h-[44px] px-5 rounded-full bg-linkedin-blue text-white text-[14px] font-semibold disabled:opacity-40 active:scale-95 transition"
          >
            Post
          </button>
        </div>
      </BottomSheet>
    </div>
  );
};
