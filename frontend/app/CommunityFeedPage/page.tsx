"use client";
import React from "react";
import { useTheme } from "@/context/theme-context";
import CreatePostBox from "@/app/components/community/CreatePostBox/page";
import FilterTabs from "@/app/components/community/FilterTabs/page";
import PostCard from "@/app/components/community/PostCard/page";

const samplePosts = [
  {
    user: { name: "John Doe", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDN-NHyFGkFkaGpubJpB-vfQYyLoOpb9hkluMo2K15KS6hLCdY5LQQJQGd9Q-kTex2HnDb1EROt5M570FiVn--KKGaZ9FCUgd6Q0IT8JA5Ln2P4GlyD86ToB-skiM1fg_bqpdhc5vC8J8FRSOxtEKnEjpQ8VdbFAyk6TdS-S-qVQe56PmGVduuk4398KNfMQR6ESaMyRriZBWXJrzXN5f6-uS-hBjbdD696eMgGyzrkiFMTezGHHBrFL0xf3NSIakEgkg4mKE6fJrvo" },
    time: "2 hours ago",
    title: "My Backtest Results for ETH/BTC on the 4hr Chart",
    content: "Just wrapped up a backtest for my new ETH/BTC strategy on the 4-hour chart. The results are looking promising...",
    likes: 12,
    comments: 5,
  },
  {
    user: { name: "Sarah Lee", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_3M_xt5fFbjBbH6yfZ34ncDLKILmWrnNYlC2XC7AVKaAw4M7j7xG00cJIbw8ogKLg1auz3E8cTSC5Pu815qkOFDIasYKBKw9LnZc735sqaISp6P_UXZ9UsIguJ9DbEkEMvDdFPM3Hebk7SBOVc5cVwEFfwNYT_M87_NspwJgwom2TyVimxAgaG4RGvvAwMVwXh6vkOz31V-9PpTlFMmoJ5reeYd4dzokJx8hUGQeH1_kTW2w-kprLRPw3VvX7EC-WiDXVU3OZsBgf" },
    time: "5 hours ago",
    title: "Thoughts on the latest macro trends affecting SOL?",
    content: "With the recent inflation data and fed announcements, I'm adjusting my long-term Solana strategy...",
    likes: 28,
    comments: 11,
  },
  {
    user: { name: "Mike Chen", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAGjoWI34ZPftpArvmMa0AenMLdYgd3tthtUUBwfOj11bH7_ay4MX1vFR3P2gQsF1jz7ofRpRNB-Jw-KUZndE4ymO8Z3sydoFjp92__BSqU2CrQcWQ_aJmuqFuFiFGZwgBs7V2ZsNNkMoN8O2gnpxg0hz2xAdnhm8g15srXj18rZpdaA_rbC9f_eC4ljdrNJPsk6tA3G3OUYHPYBnXR6hR8lRCBu1xJLxrQiYE41OoWJCyX4Q_yzl4cbVl1tS6g6zZJpbldU63lY_QM" },
    time: "1 day ago",
    title: "Breakout pattern on the ADA daily chart - see attached image",
    content: "Seeing a clear ascending triangle forming on the ADA/USDT pair. Looks like we could be in for a significant move upwards...",
    likes: 45,
    comments: 19,
  },
];

export default function CommunityPage() {
  const { darkMode } = useTheme();

  return (
    <main className={`flex w-full justify-center py-10 ${darkMode ? "bg-black text-gray-200" : "bg-white text-gray-900"}`}>
      
      <div className="flex w-full max-w-3xl flex-col gap-8 px-4">
        <p className={`text-3xl font-bold leading-tight tracking-[-0.033em] ${darkMode?"text-white":"text-black"}`}>
              Community Feed
            </p>
        {/* Create Post Box */}
        <CreatePostBox />

        {/* Filter Tabs */}
        <FilterTabs />

        {/* Post Feed */}
        <div className="flex flex-col gap-4">
          {samplePosts.map((post, idx) => (
            <PostCard key={idx} post={post} />
          ))}
        </div>

        {/* Load More */}
        <div className="flex justify-center pt-8">
          <button className={`h-10 cursor-pointer items-center justify-center rounded-lg border px-5 text-sm font-medium transition-colors ${
            darkMode
              ? "border-gray-700 text-gray-400 hover:border-white hover:bg-[#1a1a1a] hover:text-white"
              : "border-gray-300 text-gray-700 hover:border-gray-900 hover:bg-gray-100 hover:text-gray-900"
          }`}>
            Load More
          </button>
        </div>
      </div>
    </main>
  );
}
