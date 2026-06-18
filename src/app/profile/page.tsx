'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { mockHeritageItems, mockSpots, mockProducts, mockUGCPosts } from '@/lib/mock-data';
import { formatDate, formatPrice } from '@/lib/utils';
import Link from 'next/link';
import {
  User, Mail, Shield, Crown, Calendar, Bookmark, MessageSquare,
  Heart, ShoppingBag, Camera, Download, Star, ChevronRight,
  Bot, Package
} from 'lucide-react';

type MainTab = 'account' | 'collect' | 'chat' | 'order' | 'checkin' | 'download';
type CollectSubTab = 'heritage' | 'spot' | 'product';

const mainTabs: { key: MainTab; label: string; icon: React.ReactNode }[] = [
  { key: 'account', label: '账号信息', icon: <User className="w-4 h-4" /> },
  { key: 'collect', label: '我的收藏', icon: <Bookmark className="w-4 h-4" /> },
  { key: 'chat', label: 'AI对话历史', icon: <Bot className="w-4 h-4" /> },
  { key: 'order', label: '我的订单', icon: <ShoppingBag className="w-4 h-4" /> },
  { key: 'checkin', label: '我的打卡', icon: <Camera className="w-4 h-4" /> },
  { key: 'download', label: '素材下载', icon: <Download className="w-4 h-4" /> },
];

// 模拟数据
const mockChatHistory = [
  { id: 'ch1', title: '景德镇陶瓷的历史渊源', preview: '景德镇制瓷历史可追溯至汉代...', date: '2026-06-15', msgCount: 8 },
  { id: 'ch2', title: '端午节的民俗活动推荐', preview: '端午节有哪些传统习俗？如何参与...', date: '2026-06-10', msgCount: 5 },
  { id: 'ch3', title: '苏州非遗研学路线规划', preview: '如果去苏州体验非遗，建议从...', date: '2026-06-01', msgCount: 12 },
];

const mockOrders = [
  { id: 'ord1', productName: '手工青花瓷茶具套装', price: 680, status: 'completed' as const, date: '2026-05-20', image: '' },
  { id: 'ord2', productName: '苏绣真丝团扇', price: 388, status: 'completed' as const, date: '2026-04-15', image: '' },
  { id: 'ord3', productName: '非遗纹样AI素材包·龙凤呈祥', price: 9.9, status: 'completed' as const, date: '2026-03-10', image: '' },
];

const mockDownloads = [
  { id: 'dl1', name: '非遗纹样AI素材包·龙凤呈祥', price: 9.9, date: '2026-06-10', size: '256MB' },
  { id: 'dl2', name: '非遗科普PPT模板合集', price: 19.9, date: '2026-05-22', size: '128MB' },
  { id: 'dl3', name: '传统纹样高清PNG·花卉篇', price: 0, date: '2026-05-15', size: '64MB' },
];

export default function ProfilePage() {
  const { user, isLoggedIn } = useAuth();
  const [activeTab, setActiveTab] = useState<MainTab>('account');
  const [collectTab, setCollectTab] = useState<CollectSubTab>('heritage');

  if (!isLoggedIn || !user) {
    return (
      <div className="page-container py-20 text-center animate-fade-in">
        <div className="max-w-md mx-auto">
          <User className="w-16 h-16 text-ink-300 mx-auto mb-4" />
          <h2 className="text-xl font-cn-serif text-ink-600 mb-2">请先登录</h2>
          <p className="text-ink-400 text-sm mb-6">登录后可查看个人中心及收藏内容</p>
          <Link href="/login" className="chinese-btn-primary inline-block">
            前往登录
          </Link>
        </div>
      </div>
    );
  }

  const roleLabel: Record<string, string> = { visitor: '访客', user: '普通用户', member: '会员', admin: '管理员' };
  const memberLabel: Record<string, string> = { none: '未开通', monthly: '月卡会员', yearly: '年卡会员' };

  return (
    <div className="page-container py-8 animate-fade-in">
      <h1 className="section-title mb-8">个人中心</h1>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* 侧边栏 */}
        <div className="lg:w-56 shrink-0">
          <div className="chinese-card p-4 lg:sticky lg:top-24">
            <nav className="space-y-1">
              {mainTabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200 ${
                    activeTab === tab.key
                      ? 'bg-ink-500 text-white'
                      : 'text-ink-600 hover:bg-ink-50'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* 主内容区 */}
        <div className="flex-1 min-w-0">
          {/* ========== 账号信息 ========== */}
          {activeTab === 'account' && (
            <div className="chinese-card p-6 space-y-6">
              <h2 className="text-lg font-cn-serif text-ink-700 ink-decoration inline-block pb-2">账号信息</h2>

              <div className="flex items-center gap-5 pb-6 border-b border-ink-100">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-ink-400 to-ink-600 flex items-center justify-center text-white text-3xl font-bold font-cn-serif shadow-md">
                  {user.username.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xl font-cn-serif text-ink-700">{user.username}</h3>
                  <p className="text-ink-400 text-sm mt-0.5">{user.email}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs bg-ink-100 text-ink-600 px-2 py-0.5 rounded-full">{roleLabel[user.role] || user.role}</span>
                    <span className="text-xs bg-cinnabar-50 text-cinnabar-600 px-2 py-0.5 rounded-full">{memberLabel[user.memberTier] || user.memberTier}</span>
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 text-sm text-ink-600">
                  <User className="w-4 h-4 text-ink-400" />
                  <span className="text-ink-400">用户名：</span>
                  <span>{user.username}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-ink-600">
                  <Mail className="w-4 h-4 text-ink-400" />
                  <span className="text-ink-400">邮箱：</span>
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-ink-600">
                  <Shield className="w-4 h-4 text-ink-400" />
                  <span className="text-ink-400">角色：</span>
                  <span>{roleLabel[user.role] || user.role}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-ink-600">
                  <Crown className="w-4 h-4 text-ink-400" />
                  <span className="text-ink-400">会员等级：</span>
                  <span>{memberLabel[user.memberTier] || '未开通'}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-ink-600 sm:col-span-2">
                  <Calendar className="w-4 h-4 text-ink-400" />
                  <span className="text-ink-400">注册时间：</span>
                  <span>{formatDate(user.createdAt)}</span>
                </div>
              </div>
            </div>
          )}

          {/* ========== 我的收藏 ========== */}
          {activeTab === 'collect' && (
            <div className="chinese-card p-6">
              <h2 className="text-lg font-cn-serif text-ink-700 ink-decoration inline-block pb-2 mb-4">我的收藏</h2>

              {/* 子Tab */}
              <div className="flex gap-2 mb-6">
                {(['heritage', 'spot', 'product'] as CollectSubTab[]).map((t) => (
                  <button
                    key={t}
                    onClick={() => setCollectTab(t)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                      collectTab === t
                        ? 'bg-ink-500 text-white'
                        : 'bg-ink-50 text-ink-500 hover:bg-ink-100'
                    }`}
                  >
                    {t === 'heritage' ? '非遗' : t === 'spot' ? '点位' : '商品'}
                  </button>
                ))}
              </div>

              {/* 非遗收藏 */}
              {collectTab === 'heritage' && (
                <div className="space-y-3">
                  {mockHeritageItems.slice(0, 3).map((item) => (
                    <div key={item.id} className="flex items-center gap-4 p-3 rounded-md hover:bg-ink-50 transition-colors">
                      <div className="w-16 h-16 rounded-md bg-gradient-to-br from-ink-100 to-rice-200 shrink-0 flex items-center justify-center text-ink-400 text-xs">
                        {item.category}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-ink-700 truncate">{item.name}</h4>
                        <p className="text-xs text-ink-400 mt-0.5">{item.region} | {item.level}</p>
                      </div>
                      <Star className="w-4 h-4 text-cinnabar-400 fill-cinnabar-400 shrink-0" />
                    </div>
                  ))}
                </div>
              )}

              {/* 点位收藏 */}
              {collectTab === 'spot' && (
                <div className="space-y-3">
                  {mockSpots.slice(0, 3).map((spot) => (
                    <div key={spot.id} className="flex items-center gap-4 p-3 rounded-md hover:bg-ink-50 transition-colors">
                      <div className="w-16 h-16 rounded-md bg-gradient-to-br from-ink-100 to-rice-200 shrink-0 flex items-center justify-center text-ink-400 text-xs">
                        {spot.type}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-ink-700 truncate">{spot.name}</h4>
                        <p className="text-xs text-ink-400 mt-0.5">{spot.region} | {spot.suitableDuration}</p>
                      </div>
                      <Star className="w-4 h-4 text-cinnabar-400 fill-cinnabar-400 shrink-0" />
                    </div>
                  ))}
                </div>
              )}

              {/* 商品收藏 */}
              {collectTab === 'product' && (
                <div className="space-y-3">
                  {mockProducts.slice(0, 3).map((product) => (
                    <div key={product.id} className="flex items-center gap-4 p-3 rounded-md hover:bg-ink-50 transition-colors">
                      <div className="w-16 h-16 rounded-md bg-gradient-to-br from-ink-100 to-rice-200 shrink-0 flex items-center justify-center text-ink-400 text-xs">
                        {product.category}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-ink-700 truncate">{product.name}</h4>
                        <p className="text-xs text-ink-400 mt-0.5">{formatPrice(product.price)} | 已售{product.salesCount}</p>
                      </div>
                      <Star className="w-4 h-4 text-cinnabar-400 fill-cinnabar-400 shrink-0" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ========== AI对话历史 ========== */}
          {activeTab === 'chat' && (
            <div className="chinese-card p-6">
              <h2 className="text-lg font-cn-serif text-ink-700 ink-decoration inline-block pb-2 mb-4">AI对话历史</h2>
              <div className="space-y-3">
                {mockChatHistory.map((chat) => (
                  <div key={chat.id} className="flex items-start gap-3 p-4 rounded-md hover:bg-ink-50 transition-colors cursor-pointer border border-ink-100/50">
                    <div className="w-10 h-10 rounded-full bg-ink-100 flex items-center justify-center shrink-0">
                      <Bot className="w-5 h-5 text-ink-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-medium text-ink-700">{chat.title}</h4>
                        <span className="text-xs text-ink-400">{chat.date}</span>
                      </div>
                      <p className="text-xs text-ink-400 mt-1 truncate">{chat.preview}</p>
                      <div className="flex items-center gap-1 mt-1.5">
                        <MessageSquare className="w-3 h-3 text-ink-300" />
                        <span className="text-xs text-ink-300">{chat.msgCount}条消息</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-ink-300 mt-2 shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========== 我的订单 ========== */}
          {activeTab === 'order' && (
            <div className="chinese-card p-6">
              <h2 className="text-lg font-cn-serif text-ink-700 ink-decoration inline-block pb-2 mb-4">我的订单</h2>
              <div className="space-y-3">
                {mockOrders.map((order) => (
                  <div key={order.id} className="flex items-center gap-4 p-4 rounded-md hover:bg-ink-50 transition-colors border border-ink-100/50">
                    <div className="w-14 h-14 rounded-md bg-gradient-to-br from-ink-100 to-rice-200 shrink-0 flex items-center justify-center">
                      <Package className="w-6 h-6 text-ink-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-ink-700">{order.productName}</h4>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-ink-400">{formatDate(order.date)}</span>
                        <span className="text-xs font-medium text-cinnabar-500">{formatPrice(order.price)}</span>
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      order.status === 'completed' ? 'bg-jade-50 text-jade-600' : 'bg-ink-50 text-ink-500'
                    }`}>
                      {order.status === 'completed' ? '已完成' : '待处理'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========== 我的打卡 ========== */}
          {activeTab === 'checkin' && (
            <div className="chinese-card p-6">
              <h2 className="text-lg font-cn-serif text-ink-700 ink-decoration inline-block pb-2 mb-4">我的打卡</h2>
              <div className="space-y-4">
                {mockUGCPosts.map((post) => (
                  <div key={post.id} className="p-4 rounded-md border border-ink-100/50 hover:bg-ink-50 transition-colors">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-full bg-ink-300 flex items-center justify-center text-white text-xs font-bold">
                        {post.username.charAt(0)}
                      </div>
                      <span className="text-sm font-medium text-ink-700">{post.username}</span>
                      <span className="text-xs text-ink-400 ml-auto">{formatDate(post.createdAt)}</span>
                    </div>
                    <h4 className="text-sm font-cn-serif text-ink-700 mb-1">{post.title}</h4>
                    <p className="text-xs text-ink-500 line-clamp-2">{post.content}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-ink-400">
                      <span className="flex items-center gap-1"><Heart className="w-3 h-3" />{post.likes}</span>
                      <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3" />{post.comments.length}</span>
                      <span className="flex items-center gap-1"><Bookmark className="w-3 h-3" />{post.collects}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========== 素材下载 ========== */}
          {activeTab === 'download' && (
            <div className="chinese-card p-6">
              <h2 className="text-lg font-cn-serif text-ink-700 ink-decoration inline-block pb-2 mb-4">素材下载</h2>
              <div className="space-y-3">
                {mockDownloads.map((dl) => (
                  <div key={dl.id} className="flex items-center gap-4 p-4 rounded-md hover:bg-ink-50 transition-colors border border-ink-100/50">
                    <div className="w-12 h-12 rounded-md bg-gradient-to-br from-ink-100 to-rice-200 shrink-0 flex items-center justify-center">
                      <Download className="w-5 h-5 text-ink-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-ink-700">{dl.name}</h4>
                      <div className="flex items-center gap-3 mt-1 text-xs text-ink-400">
                        <span>{formatDate(dl.date)}</span>
                        <span>{dl.size}</span>
                        {dl.price > 0 && <span className="text-cinnabar-500">{formatPrice(dl.price)}</span>}
                        {dl.price === 0 && <span className="text-jade-500">免费</span>}
                      </div>
                    </div>
                    <button className="text-xs text-ink-500 hover:text-ink-700 border border-ink-200 px-3 py-1 rounded-md hover:bg-ink-50 transition-colors">
                      重新下载
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}