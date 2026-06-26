"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import NavBar from "@/components/NavBar";
import { getUser, getPosts } from "@/lib/storage";
import { UserProfile, Post } from "@/lib/types";

const FORMAT_COLORS: Record<string, string> = {
  carousel: "bg-highlighter/30 text-ink",
  reel: "bg-sage/30 text-ink",
  caption: "bg-coral/15 text-ink",
};

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [greeting, setGreeting] = useState("Good morning");

  useEffect(() => {
    const u = getUser();
    if (!u.onboarded) {
      router.push("/app/onboarding");
      return;
    }
    setUser(u);
    setPosts(getPosts());

    const hour = new Date().getHours();
    if (hour >= 12 && hour < 17) setGreeting("Good afternoon");
    else if (hour >= 17) setGreeting("Good evening");
  }, [router]);

  if (!user) return null;

  const remaining = user.conversionsLimit - user.conversionsUsed;
  const usedPercent = Math.min((user.conversionsUsed / user.conversionsLimit) * 100, 100);

  return (
    <div className="min-h-screen bg-paper">
      <NavBar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        {/* Greeting */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="font-cabinet font-bold text-3xl text-ink">
              {greeting} 👋
            </h1>
            <p className="text-ink/60 mt-1">
              {user.topic ? `${user.topic} content creator` : "Let's make something great today."}
            </p>
          </div>
          <Link
            href="/app/upload"
            className="inline-flex items-center gap-2 bg-coral text-white font-semibold px-6 py-3 rounded-xl hover:bg-coral/90 transition-colors shadow-lg shadow-coral/20 focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 2a1 1 0 011 1v4h4a1 1 0 110 2H9v4a1 1 0 11-2 0V9H3a1 1 0 110-2h4V3a1 1 0 011-1z" />
            </svg>
            Convert new notes
          </Link>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <p className="font-mono text-xs text-ink/40 mb-1">POSTS THIS MONTH</p>
            <p className="font-cabinet font-bold text-3xl text-ink">{posts.length}</p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <p className="font-mono text-xs text-ink/40 mb-1">CONVERSIONS USED</p>
            <p className="font-cabinet font-bold text-3xl text-ink">{user.conversionsUsed}<span className="text-sm font-normal text-ink/40">/{user.conversionsLimit}</span></p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm sm:col-span-2">
            <p className="font-mono text-xs text-ink/40 mb-2">FREE PLAN — {remaining} conversions left</p>
            <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
              <div
                className="h-2 rounded-full transition-all"
                style={{
                  width: `${usedPercent}%`,
                  backgroundColor: usedPercent >= 80 ? "#FF5C4D" : "#9CB380",
                }}
              />
            </div>
            <Link href="#" className="text-xs text-coral font-medium hover:underline">Upgrade to Pro →</Link>
          </div>
        </div>

        {/* Recent Posts */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-cabinet font-semibold text-xl text-ink">Recent posts</h2>
            {posts.length > 0 && (
              <span className="text-sm text-ink/50">{posts.length} total</span>
            )}
          </div>

          {posts.length === 0 ? (
            <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 p-16 text-center">
              <div className="text-5xl mb-4">📄</div>
              <h3 className="font-cabinet font-semibold text-ink mb-2">No posts yet</h3>
              <p className="text-ink/50 text-sm mb-6">Upload your first set of notes to get started.</p>
              <Link
                href="/app/upload"
                className="inline-flex items-center gap-2 bg-coral text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-coral/90 transition-colors"
              >
                Upload notes →
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href="/app/editor"
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow group"
                >
                  {/* Thumbnail */}
                  <div className="aspect-[4/3] bg-paper flex items-center justify-center p-3">
                    <div className="w-full h-full rounded-lg bg-highlighter/20 flex flex-col items-center justify-center gap-2">
                      <span className="text-2xl">{post.format === "carousel" ? "🎠" : post.format === "reel" ? "🎬" : "✍️"}</span>
                      <span className="text-xs font-mono text-ink/40 capitalize">{post.format}</span>
                    </div>
                  </div>

                  <div className="p-3">
                    <p className="font-cabinet font-semibold text-ink text-sm line-clamp-2 mb-2 group-hover:text-coral transition-colors">
                      {post.title}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${FORMAT_COLORS[post.format]}`}>
                        {post.format}
                      </span>
                      <span className="text-[10px] text-ink/40">
                        {new Date(post.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
