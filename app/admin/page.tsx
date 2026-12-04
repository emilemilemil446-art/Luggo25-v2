import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard",
};

const stats = [
  { label: "Total Users", value: "1,247", change: "+12%", up: true },
  { label: "Active Offers", value: "24", change: "+3", up: true },
  { label: "Clips This Week", value: "18", change: "+5", up: true },
  { label: "Forum Posts Today", value: "89", change: "-8%", up: false },
];

export default function AdminDashboardPage() {
  return (
    <div>
      <div className="mb-10">
        <h1 className="text-2xl font-bold sm:text-3xl">Dashboard</h1>
        <p className="mt-2 text-sm text-text-secondary">
          Overview of platform activity and content
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-6 card-glow"
          >
            <p className="text-sm text-text-muted">{stat.label}</p>
            <div className="mt-2 flex items-baseline gap-2">
              <p className="text-2xl font-bold">{stat.value}</p>
              <span
                className={`text-xs font-semibold ${
                  stat.up ? "text-success" : "text-error"
                }`}
              >
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="mt-10">
        <h2 className="mb-4 text-lg font-bold">Quick Actions</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { label: "Add Casino", desc: "Create a new casino review" },
            { label: "Create Offer", desc: "Add a new casino offer" },
            { label: "Manage Leaderboard", desc: "Update weekly rankings" },
            { label: "Upload Clip", desc: "Add a new stream clip" },
            { label: "Write Article", desc: "Publish a news article" },
            { label: "Manage Users", desc: "View and manage community members" },
          ].map((action) => (
            <button
              key={action.label}
              className="flex flex-col items-start rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5 text-left transition-all hover:border-border-gold card-glow hover:card-glow-hover"
            >
              <span className="text-sm font-bold">{action.label}</span>
              <span className="mt-1 text-xs text-text-muted">{action.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent activity placeholder */}
      <div className="mt-10">
        <h2 className="mb-4 text-lg font-bold">Recent Activity</h2>
        <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-6 card-glow">
          <p className="text-sm text-text-muted">
            Activity feed will be populated once the platform is live and
            connected to Supabase.
          </p>
        </div>
      </div>
    </div>
  );
}
