import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Community",
  description:
    "Join the LUGGO25 community. Discuss strategies, share wins, compete on leaderboards, and connect with fellow players.",
};

const categories = [
  { name: "General Discussion", threads: 342, posts: "2.1K", lastActive: "2m ago", icon: "💬" },
  { name: "Win Sharing", threads: 891, posts: "5.4K", lastActive: "5m ago", icon: "🏆" },
  { name: "Strategy & Tips", threads: 156, posts: "1.2K", lastActive: "12m ago", icon: "🎯" },
  { name: "Slot Reviews", threads: 234, posts: "1.8K", lastActive: "8m ago", icon: "🎰" },
  { name: "Casino Discussion", threads: 178, posts: "1.5K", lastActive: "15m ago", icon: "🃏" },
  { name: "Off Topic", threads: 89, posts: "672", lastActive: "1h ago", icon: "🌐" },
];

const recentThreads = [
  { title: "What's your biggest win this month?", author: "xGambler", replies: 47, lastReply: "2m ago" },
  { title: "Pragmatic Play new release discussion", author: "SlotMaster", replies: 23, lastReply: "8m ago" },
  { title: "Best strategy for bonus hunting?", author: "CryptoKing", replies: 31, lastReply: "15m ago" },
  { title: "Stake vs BC.Game - which is better?", author: "LuckyAce", replies: 56, lastReply: "22m ago" },
  { title: "December predictions & goals", author: "BigWinBob", replies: 12, lastReply: "1h ago" },
];

export default function CommunityPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      {/* Page header */}
      <div className="mb-12">
        <div className="mb-4 flex items-center gap-2 text-sm text-text-muted">
          <Link href="/" className="transition-colors hover:text-gold">Home</Link>
          <span>/</span>
          <span className="text-text-primary">Community</span>
        </div>
        <h1 className="font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
          The <span className="text-gold">Community</span>
        </h1>
        <p className="mt-4 max-w-2xl text-text-secondary">
          Where players connect, share, and compete. This is where the real edge
          lives.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Categories */}
        <div className="lg:col-span-2">
          <h2 className="mb-6 text-lg font-bold">Categories</h2>
          <div className="space-y-3">
            {categories.map((cat) => (
              <div
                key={cat.name}
                className="group flex items-center gap-4 rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5 transition-all hover:border-border-gold card-glow hover:card-glow-hover"
              >
                <span className="text-2xl">{cat.icon}</span>
                <div className="flex-1">
                  <h3 className="font-bold transition-colors group-hover:text-gold">
                    {cat.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-text-muted">
                    {cat.threads} threads &middot; {cat.posts} posts
                  </p>
                </div>
                <div className="hidden text-right sm:block">
                  <p className="text-xs text-text-muted">Last active</p>
                  <p className="text-sm font-medium text-gold">{cat.lastActive}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Online users */}
          <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-6 card-glow">
            <h3 className="mb-4 text-lg font-bold">Online Now</h3>
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-success animate-pulse" />
              <span className="text-sm text-text-secondary">
                <strong className="text-text-primary">127</strong> members online
              </span>
            </div>
          </div>

          {/* Recent threads */}
          <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-6 card-glow">
            <h3 className="mb-4 text-lg font-bold">Recent Threads</h3>
            <div className="space-y-4">
              {recentThreads.map((thread) => (
                <div
                  key={thread.title}
                  className="border-b border-border-subtle pb-3 last:border-0 last:pb-0"
                >
                  <p className="text-sm font-medium leading-snug transition-colors hover:text-gold cursor-pointer">
                    {thread.title}
                  </p>
                  <div className="mt-1 flex items-center gap-2 text-xs text-text-muted">
                    <span className="text-gold">{thread.author}</span>
                    <span>&middot;</span>
                    <span>{thread.replies} replies</span>
                    <span>&middot;</span>
                    <span>{thread.lastReply}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
