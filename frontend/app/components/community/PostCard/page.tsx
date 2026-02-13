"use client";
import React from "react";
import { useTheme } from "@/context/theme-context";

export default function PostCard({ post }: any) {
  const { darkMode } = useTheme();

  // Colors
  const bg = darkMode ? "#0F0F0F" : "#FFFFFF";
  const border = darkMode ? "#2d2d2d" : "#E5E7EB";
  const hoverBg = darkMode ? "#202020" : "#F5F5F5";
  const textPrimary = darkMode ? "#FFFFFF" : "#000000";
  const textSecondary = darkMode ? "#A3A3A3" : "#6B7280";

  return (
    <div
      className="flex flex-col gap-4 rounded-xl p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5"
      style={{
        backgroundColor: bg,
        border: `1px solid ${border}`,
      }}
    >
      {/* USER INFO */}
      <div className="flex items-center gap-3">
        <div
          className="h-10 w-10 rounded-full bg-cover bg-center"
          style={{ backgroundImage: `url(${post.user.avatar})` }}
        />
        <div>
          <p style={{ color: textPrimary }} className="font-bold">
            {post.user.name}
          </p>
          <p style={{ color: textSecondary }} className="text-sm">
            {post.time}
          </p>
        </div>
      </div>

      {/* POST CONTENT */}
      <div className="flex flex-col gap-2">
        <h3
          className="text-xl font-bold tracking-tight"
          style={{ color: textPrimary }}
        >
          {post.title}
        </h3>

        <p
          className="line-clamp-3"
          style={{ color: textSecondary }}
        >
          {post.content}
        </p>

        {post.image && (
          <div className="aspect-video w-full overflow-hidden rounded-lg group">
            <div
              className="h-full w-full bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
              style={{ backgroundImage: `url(${post.image})` }}
            />
          </div>
        )}
      </div>

      {/* ACTION BUTTONS */}
      <div
        className="mt-2 flex items-center gap-6 text-sm"
        style={{ color: textSecondary }}
      >
        <button
          className="group flex items-center gap-2 transition-colors"
          style={{ color: textSecondary }}
        >
          <span className="material-symbols-outlined group-hover:text-primary transition-colors">
            thumb_up
          </span>
          <span className="group-hover:text-primary transition-colors">{post.likes}</span>
        </button>

        <button
          className="group flex items-center gap-2 transition-colors"
          style={{ color: textSecondary }}
        >
          <span className="material-symbols-outlined group-hover:text-primary transition-colors">
            chat_bubble
          </span>
          <span className="group-hover:text-primary transition-colors">{post.comments}</span>
        </button>
      </div>
    </div>
  );
}
