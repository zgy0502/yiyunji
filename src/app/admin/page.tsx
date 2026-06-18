'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import {
  mockHeritageItems,
  mockSpots,
  mockShops,
} from '@/lib/mock-data';
import { formatDate } from '@/lib/utils';
import {
  BookOpen,
  MapPin,
  Store,
  Users,
  TrendingUp,
  Package,
  ShieldCheck,
  Calendar,
  ArrowRight,
} from 'lucide-react';
import type { Order } from '@/lib/types';

// 模拟订单数据
const mockOrders: (Order & { username: string })[] = [
  {
    id: 'ORD-20260601',
    userId: 'u1',
    username: '国风雅士',
    items: [{ productId: 'p1', productName: '手工青花瓷茶具套装', quantity: 1, price: 680, image: '' }],
    totalAmount: 680,
    status: 'completed',
    createdAt: '2026-06-01',
  },
  {
    id: 'ORD-20260602',
    userId: 'u2',
    username: '非遗研学君',
    items: [{ productId: 'p4', productName: '苏绣真丝团扇', quantity: 2, price: 388, image: '' }],
    totalAmount: 776,
    status: 'completed',
    createdAt: '2026-06-03',
  },
  {
    id: 'ORD-20260603',
    userId: 'u4',
    username: '手艺旅行家',
    items: [{ productId: 'p6', productName: '凤凰单丛·鸭屎香', quantity: 1, price: 298, image: '' }],
    totalAmount: 298,
    status: 'pending',
    createdAt: '2026-06-05',
  },
  {
    id: 'ORD-20260604',
    userId: 'u5',
    username: '江南烟雨',
    items: [{ productId: 'p7', productName: '非遗纹样AI素材包', quantity: 1, price: 9.9, image: '' }],
    totalAmount: 9.9,
    status: 'pending',
    createdAt: '2026-06-07',
  },
  {
    id: 'ORD-20260605',
    userId: 'u6',
    username: '民俗摄影控',
    items: [{ productId: 'p2', productName: '玲珑瓷手工主人杯', quantity: 3, price: 168, image: '' }],
    totalAmount: 504,
    status: 'completed',
    createdAt: '2026-06-09',
  },
];

// 近7日访问模拟数据
const weeklyVisits = [1200, 1850, 1520, 2100, 1780, 2450, 1980];
const weekDays = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];

const statusMap: Record<string, { label: string; color: string }> = {
  pending: { label: '待处理', color: 'bg-rice-400 text-rice-900' },
  completed: { label: '已完成', color: 'bg-jade-400 text-jade-900' },
  cancelled: { label: '已取消', color: 'bg-ink-200 text-ink-600' },
};

const statsCards = [
  { label: '非遗词条数', value: mockHeritageItems.length, icon: BookOpen, color: 'bg-ink-500' },
  { label: '文旅点位', value: mockSpots.length, icon: MapPin, color: 'bg-jade-500' },
  { label: '匠人店铺', value: mockShops.length, icon: Store, color: 'bg-cinnabar-500' },
  { label: '注册用户数', value: 3, icon: Users, color: 'bg-parchment-600' },
];

const quickActions = [
  { label: '管理非遗', href: '/admin/heritage', icon: BookOpen, desc: '编辑非遗词条内容' },
  { label: '管理店铺', href: '/admin/shops', icon: Store, desc: '审核入驻、编辑信息' },
  { label: '审核UGC', href: '/admin/ugc', icon: ShieldCheck, desc: '审核用户发布内容' },
  { label: '活动管理', href: '/admin/activities', icon: Calendar, desc: '管理活动与点位' },
];

export default function AdminDashboard() {
  const { isAdmin } = useAuth();

  if (!isAdmin) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-cinnabar-100 flex items-center justify-center">
            <ShieldCheck className="w-8 h-8 text-cinnabar-500" />
          </div>
          <h2 className="text-xl font-cn-serif text-ink-700 mb-2">无权访问</h2>
          <p className="text-ink-400 text-sm">您没有管理员权限。</p>
          <Link href="/" className="inline-block mt-4 text-cinnabar-500 hover:text-cinnabar-600 underline text-sm">
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  // 计算柱状图最大值
  const maxVisit = Math.max(...weeklyVisits);

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div>
        <h1 className="text-2xl font-cn-serif text-ink-700">数据看板</h1>
        <p className="text-sm text-ink-400 mt-1">遗韵集平台运营概览</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-white rounded-xl border border-ink-100 p-5 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-ink-400">{card.label}</span>
                <div className={`w-9 h-9 rounded-lg ${card.color} flex items-center justify-center`}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
              </div>
              <p className="text-3xl font-bold text-ink-700">{card.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 近7日访问量 */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-ink-100 p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-ink-500" />
            <h3 className="text-base font-medium text-ink-700">近7日访问量</h3>
          </div>

          {/* 简易柱状图 */}
          <div className="flex items-end gap-2 h-40 pt-2">
            {weeklyVisits.map((value, i) => {
              const heightPercent = (value / maxVisit) * 100;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-xs text-ink-400 font-medium">{value}</span>
                  <div
                    className="w-full rounded-md transition-all duration-300 hover:opacity-80"
                    style={{
                      height: `${heightPercent}%`,
                      backgroundColor: i === 5 || i === 6 ? '#c45a3a' : '#3d6b6b',
                      minHeight: '8px',
                    }}
                  />
                  <span className="text-xs text-ink-400">{weekDays[i]}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 快速操作 */}
        <div className="bg-white rounded-xl border border-ink-100 p-5">
          <h3 className="text-base font-medium text-ink-700 mb-4">快速操作</h3>
          <div className="space-y-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.label}
                  href={action.href}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-ink-50 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-lg bg-ink-100 flex items-center justify-center flex-shrink-0 group-hover:bg-ink-200 transition-colors">
                    <Icon className="w-4 h-4 text-ink-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-ink-700">{action.label}</p>
                    <p className="text-xs text-ink-400 truncate">{action.desc}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-ink-300 group-hover:text-ink-500 transition-colors" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* 最近订单 */}
      <div className="bg-white rounded-xl border border-ink-100 p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 text-ink-500" />
            <h3 className="text-base font-medium text-ink-700">最近订单</h3>
          </div>
          <Link
            href="/admin/orders"
            className="text-sm text-cinnabar-500 hover:text-cinnabar-600 flex items-center gap-1"
          >
            查看全部 <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ink-100">
                <th className="text-left py-3 px-3 text-ink-400 font-medium">订单号</th>
                <th className="text-left py-3 px-3 text-ink-400 font-medium">用户名</th>
                <th className="text-left py-3 px-3 text-ink-400 font-medium">金额</th>
                <th className="text-left py-3 px-3 text-ink-400 font-medium">状态</th>
                <th className="text-left py-3 px-3 text-ink-400 font-medium">日期</th>
              </tr>
            </thead>
            <tbody>
              {mockOrders.map((order) => {
                const status = statusMap[order.status] || { label: order.status, color: 'bg-ink-200 text-ink-600' };
                return (
                  <tr key={order.id} className="border-b border-ink-50 hover:bg-ink-50/50 transition-colors">
                    <td className="py-3 px-3 text-ink-700 font-mono text-xs">{order.id}</td>
                    <td className="py-3 px-3 text-ink-600">{order.username}</td>
                    <td className="py-3 px-3 text-ink-700">¥{order.totalAmount.toFixed(2)}</td>
                    <td className="py-3 px-3">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${status.color}`}>
                        {status.label}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-ink-400 text-xs">{formatDate(order.createdAt)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}