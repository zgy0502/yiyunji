'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { mockUGCPosts } from '@/lib/mock-data';
import { formatDate } from '@/lib/utils';
import Link from 'next/link';
import {
  Heart, MessageCircle, Bookmark, Plus, X, ImageIcon, Tag,
  MapPin, ChevronDown, ChevronUp, Send
} from 'lucide-react';

export default function CommunityPage() {
  const { isLoggedIn } = useAuth();
  const [expandedPosts, setExpandedPosts] = useState<Set<string>>(new Set());
  const [showDialog, setShowDialog] = useState(false);

  const toggleExpand = (id: string) => {
    setExpandedPosts((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const [likeMap, setLikeMap] = useState<Record<string, boolean>>({});
  const [collectMap, setCollectMap] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string) => setLikeMap((prev) => ({ ...prev, [id]: !prev[id] }));
  const toggleCollect = (id: string) => setCollectMap((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="page-container py-8 animate-fade-in">
      {/* 头部 */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="section-title text-left">非遗打卡社区</h1>
          <p className="section-subtitle text-left">分享你的非遗文化体验，与同好交流互动</p>
        </div>
        <button
          onClick={() => {
            if (!isLoggedIn) {
              alert('请先登录后再发布打卡');
              return;
            }
            setShowDialog(true);
          }}
          className="chinese-btn-cinnabar flex items-center gap-2 py-2 px-5"
        >
          <Plus className="w-4 h-4" />
          <span>发布打卡</span>
        </button>
      </div>

      {/* 帖子列表 */}
      <div className="max-w-2xl mx-auto space-y-6">
        {mockUGCPosts.map((post) => {
          const isExpanded = expandedPosts.has(post.id);
          const needsTruncation = post.content.length > 120;
          const displayContent = isExpanded || !needsTruncation ? post.content : post.content.slice(0, 120) + '...';
          const isLiked = likeMap[post.id] || false;
          const isCollected = collectMap[post.id] || false;

          return (
            <article key={post.id} className="chinese-card overflow-hidden">
              {/* 用户信息 */}
              <div className="px-5 pt-5 pb-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-ink-400 to-ink-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
                  {post.username.charAt(0)}
                </div>
                <div>
                  <h3 className="text-sm font-medium text-ink-700">{post.username}</h3>
                  <div className="flex items-center gap-2 text-xs text-ink-400">
                    <MapPin className="w-3 h-3" />
                    <span>{formatDate(post.createdAt)}</span>
                  </div>
                </div>
              </div>

              {/* 标题 */}
              <div className="px-5 pb-2">
                <h2 className="text-base font-cn-serif text-ink-700">{post.title}</h2>
              </div>

              {/* 内容（截断可展开） */}
              <div className="px-5 pb-3">
                <p className="text-sm text-ink-600 leading-relaxed whitespace-pre-line">{displayContent}</p>
                {needsTruncation && (
                  <button
                    onClick={() => toggleExpand(post.id)}
                    className="flex items-center gap-1 text-xs text-ink-400 hover:text-ink-600 mt-1 transition-colors"
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp className="w-3 h-3" /> 收起
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-3 h-3" /> 展开全文
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* 图片区域（渐变色占位） */}
              {post.images.length > 0 && (
                <div className="px-5 pb-3">
                  <div
                    className={`grid gap-2 rounded-lg overflow-hidden ${
                      post.images.length === 1 ? 'grid-cols-1' : post.images.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
                    }`}
                  >
                    {post.images.slice(0, 3).map((img, idx) => (
                      <div
                        key={idx}
                        className="aspect-square bg-gradient-to-br from-ink-100 via-rice-200 to-ink-200 rounded-md flex items-center justify-center"
                      >
                        <ImageIcon className="w-8 h-8 text-ink-300/60" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 标签 */}
              <div className="px-5 pb-3 flex flex-wrap gap-2">
                {post.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 text-xs bg-ink-50 text-ink-500 px-2.5 py-1 rounded-full"
                  >
                    <Tag className="w-3 h-3" />
                    {tag}
                  </span>
                ))}
              </div>

              {/* 互动按钮 */}
              <div className="px-5 py-3 border-t border-ink-100/60 flex items-center gap-6">
                <button
                  onClick={() => toggleLike(post.id)}
                  className={`flex items-center gap-1.5 text-sm transition-colors ${
                    isLiked ? 'text-cinnabar-500' : 'text-ink-400 hover:text-cinnabar-500'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-cinnabar-500' : ''}`} />
                  <span>{post.likes + (isLiked ? 1 : 0)}</span>
                </button>
                <button className="flex items-center gap-1.5 text-sm text-ink-400 hover:text-ink-600 transition-colors">
                  <MessageCircle className="w-4 h-4" />
                  <span>{post.comments.length}</span>
                </button>
                <button
                  onClick={() => toggleCollect(post.id)}
                  className={`flex items-center gap-1.5 text-sm transition-colors ${
                    isCollected ? 'text-cinnabar-500' : 'text-ink-400 hover:text-cinnabar-500'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${isCollected ? 'fill-cinnabar-500' : ''}`} />
                  <span>{post.collects + (isCollected ? 1 : 0)}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* 发布弹窗 */}
      {showDialog && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white rounded-xl p-6 max-w-lg w-full mx-4 shadow-xl max-h-[90vh] overflow-y-auto animate-fade-in-up">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-cn-serif text-ink-700">发布打卡</h3>
              <button onClick={() => setShowDialog(false)} className="text-ink-300 hover:text-ink-500 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              {/* 标题 */}
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1.5">标题</label>
                <input
                  type="text"
                  placeholder="给你的打卡起个标题吧"
                  className="w-full px-4 py-2.5 border border-ink-200 rounded-md bg-white/60 focus:outline-none focus:ring-2 focus:ring-ink-400 focus:border-transparent text-ink-700 placeholder:text-ink-300 transition-all text-sm"
                />
              </div>

              {/* 内容 */}
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1.5">内容</label>
                <textarea
                  rows={4}
                  placeholder="分享你的非遗文化体验..."
                  className="w-full px-4 py-2.5 border border-ink-200 rounded-md bg-white/60 focus:outline-none focus:ring-2 focus:ring-ink-400 focus:border-transparent text-ink-700 placeholder:text-ink-300 transition-all text-sm resize-none"
                />
              </div>

              {/* 图片上传占位 */}
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1.5">图片</label>
                <div className="border-2 border-dashed border-ink-200 rounded-md p-8 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-ink-400 transition-colors">
                  <ImageIcon className="w-8 h-8 text-ink-300" />
                  <span className="text-sm text-ink-400">点击上传图片（最多9张）</span>
                  <span className="text-xs text-ink-300">支持 JPG / PNG / WebP 格式</span>
                </div>
              </div>

              {/* 标签 */}
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1.5">
                  标签 <span className="text-ink-300 font-normal">（逗号分隔）</span>
                </label>
                <div className="relative">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-300" />
                  <input
                    type="text"
                    placeholder="例如：景德镇, 制瓷体验, 手工"
                    className="w-full pl-10 pr-4 py-2.5 border border-ink-200 rounded-md bg-white/60 focus:outline-none focus:ring-2 focus:ring-ink-400 focus:border-transparent text-ink-700 placeholder:text-ink-300 transition-all text-sm"
                  />
                </div>
              </div>

              {/* 未登录提示 */}
              {!isLoggedIn && (
                <div className="bg-ink-50 rounded-md p-3 text-sm text-ink-500 text-center">
                  登录后可发布打卡
                </div>
              )}

              {/* 操作按钮 */}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowDialog(false)}
                  className="flex-1 chinese-btn-secondary text-center py-2.5 text-sm"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    if (!isLoggedIn) {
                      alert('请先登录');
                      return;
                    }
                    alert('发布成功！感谢你的分享');
                    setShowDialog(false);
                  }}
                  className="flex-1 chinese-btn-cinnabar text-center py-2.5 text-sm flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  发布
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 未登录提示条 */}
      {!isLoggedIn && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-ink-700 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-3 text-sm animate-fade-in-up">
          <span>登录后可发布打卡，与同好交流非遗文化体验</span>
          <Link href="/login" className="bg-white text-ink-700 px-4 py-1.5 rounded-full font-medium hover:bg-ink-50 transition-colors">
            去登录
          </Link>
        </div>
      )}
    </div>
  );
}