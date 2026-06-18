'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { mockUGCPosts } from '@/lib/mock-data';
import { formatDate } from '@/lib/utils';
import type { UGCPost } from '@/lib/types';
import { Search, CheckCircle, XCircle, Eye } from 'lucide-react';

export default function AdminUGC() {
  const { isAdmin } = useAuth();
  const [posts, setPosts] = useState<UGCPost[]>(mockUGCPosts);
  const [searchTerm, setSearchTerm] = useState('');
  const [showDetail, setShowDetail] = useState<UGCPost | null>(null);

  if (!isAdmin) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-ink-400 text-sm">无权访问</p>
      </div>
    );
  }

  const handleApprove = (post: UGCPost) => {
    setPosts((prev) => prev.map((p) => (p.id === post.id ? { ...p, isApproved: true } : p)));
    alert(`帖子「${post.title}」已通过审核`);
  };

  const handleReject = (post: UGCPost) => {
    setPosts((prev) => prev.map((p) => (p.id === post.id ? { ...p, isApproved: false } : p)));
    alert(`帖子「${post.title}」已驳回`);
  };

  const filtered = posts.filter(
    (p) =>
      p.title.includes(searchTerm) ||
      p.username.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-cn-serif text-ink-700">UGC内容审核</h1>
        <p className="text-sm text-ink-400 mt-1">审核用户发布的社区内容，共 {posts.length} 条</p>
      </div>

      {/* 搜索 */}
      <div className="relative max-w-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
        <input
          type="text"
          placeholder="搜索标题或用户名..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-9 pr-3 py-2 rounded-lg border border-ink-200 bg-white text-sm text-ink-700 placeholder:text-ink-300 focus:outline-none focus:ring-2 focus:ring-ink-300"
        />
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-ink-100 p-4">
          <p className="text-sm text-ink-400">全部</p>
          <p className="text-2xl font-bold text-ink-700 mt-1">{posts.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-jade-200 p-4">
          <p className="text-sm text-jade-600">已审核</p>
          <p className="text-2xl font-bold text-jade-700 mt-1">{posts.filter((p) => p.isApproved).length}</p>
        </div>
        <div className="bg-white rounded-xl border border-rice-300 p-4">
          <p className="text-sm text-rice-700">待审核</p>
          <p className="text-2xl font-bold text-rice-800 mt-1">{posts.filter((p) => !p.isApproved).length}</p>
        </div>
      </div>

      {/* 表格 */}
      <div className="bg-white rounded-xl border border-ink-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-ink-50/50 border-b border-ink-100">
                <th className="text-left py-3 px-4 text-ink-400 font-medium">状态</th>
                <th className="text-left py-3 px-4 text-ink-400 font-medium">标题</th>
                <th className="text-left py-3 px-4 text-ink-400 font-medium">用户名</th>
                <th className="text-left py-3 px-4 text-ink-400 font-medium">发布日期</th>
                <th className="text-right py-3 px-4 text-ink-400 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((post) => (
                <tr key={post.id} className="border-b border-ink-50 hover:bg-ink-50/30 transition-colors">
                  <td className="py-3 px-4">
                    {post.isApproved ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-jade-100 text-jade-700">
                        <CheckCircle className="w-3 h-3" />
                        已审核
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-rice-200 text-rice-800">
                        <Eye className="w-3 h-3" />
                        待审核
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-ink-700 font-medium max-w-[240px] truncate">{post.title}</td>
                  <td className="py-3 px-4 text-ink-600">{post.username}</td>
                  <td className="py-3 px-4 text-ink-400 text-xs">{formatDate(post.createdAt.slice(0, 10))}</td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => setShowDetail(post)}
                        className="p-1.5 rounded-md hover:bg-ink-100 text-ink-500 hover:text-ink-700 transition-colors"
                        title="查看详情"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {!post.isApproved && (
                        <>
                          <button
                            onClick={() => handleApprove(post)}
                            className="flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs bg-jade-100 text-jade-700 hover:bg-jade-200 transition-colors"
                          >
                            <CheckCircle className="w-3 h-3" />
                            通过
                          </button>
                          <button
                            onClick={() => handleReject(post)}
                            className="flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs bg-cinnabar-100 text-cinnabar-600 hover:bg-cinnabar-200 transition-colors"
                          >
                            <XCircle className="w-3 h-3" />
                            驳回
                          </button>
                        </>
                      )}
                      {post.isApproved && (
                        <button
                          onClick={() => handleReject(post)}
                          className="flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs bg-ink-100 text-ink-600 hover:bg-ink-200 transition-colors"
                        >
                          <XCircle className="w-3 h-3" />
                          撤销审核
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-ink-400 text-sm">没有找到匹配的内容</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 详情弹窗 */}
      {showDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowDetail(null)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-ink-100 px-6 py-4 flex items-center justify-between rounded-t-xl">
              <h3 className="text-lg font-cn-serif text-ink-700">帖子详情</h3>
              <button onClick={() => setShowDetail(null)} className="p-1 rounded-md hover:bg-ink-100 text-ink-400">
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-ink-200 flex items-center justify-center text-ink-500 text-sm font-medium">
                  {showDetail.username.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-ink-700">{showDetail.username}</p>
                  <p className="text-xs text-ink-400">{formatDate(showDetail.createdAt.slice(0, 10))}</p>
                </div>
                <div className="ml-auto">
                  {showDetail.isApproved ? (
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-jade-100 text-jade-700">已审核</span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-rice-200 text-rice-800">待审核</span>
                  )}
                </div>
              </div>

              <h4 className="text-base font-medium text-ink-700">{showDetail.title}</h4>
              <p className="text-sm text-ink-600 leading-relaxed whitespace-pre-wrap">{showDetail.content}</p>

              {showDetail.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {showDetail.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 bg-ink-100 text-ink-600 rounded text-xs">{tag}</span>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-4 text-sm text-ink-400">
                <span>{showDetail.likes} 赞</span>
                <span>{showDetail.comments.length} 评论</span>
                <span>{showDetail.collects} 收藏</span>
              </div>

              {!showDetail.isApproved && (
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => { handleApprove(showDetail); setShowDetail(null); }}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-jade-500 hover:bg-jade-600 text-white text-sm transition-colors"
                  >
                    <CheckCircle className="w-4 h-4" />
                    通过审核
                  </button>
                  <button
                    onClick={() => { handleReject(showDetail); setShowDetail(null); }}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-cinnabar-500 hover:bg-cinnabar-600 text-white text-sm transition-colors"
                  >
                    <XCircle className="w-4 h-4" />
                    驳回
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}