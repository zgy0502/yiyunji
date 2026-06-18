'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { formatDate, formatPrice } from '@/lib/utils';
import { Search, Eye, X } from 'lucide-react';
import type { Order } from '@/lib/types';

// 模拟订单数据
const mockOrders: (Order & { username: string })[] = [
  {
    id: 'ORD-20260601-ABC', userId: 'u1', username: '国风雅士',
    items: [{ productId: 'p1', productName: '手工青花瓷茶具套装', quantity: 1, price: 680, image: '' }],
    totalAmount: 680, status: 'completed', createdAt: '2026-06-01',
  },
  {
    id: 'ORD-20260602-DEF', userId: 'u2', username: '非遗研学君',
    items: [
      { productId: 'p4', productName: '苏绣真丝团扇', quantity: 2, price: 388, image: '' },
      { productId: 'p7', productName: '非遗纹样AI素材包', quantity: 1, price: 9.9, image: '' },
    ],
    totalAmount: 785.9, status: 'completed', createdAt: '2026-06-03',
  },
  {
    id: 'ORD-20260603-GHI', userId: 'u4', username: '手艺旅行家',
    items: [{ productId: 'p6', productName: '凤凰单丛·鸭屎香', quantity: 1, price: 298, image: '' }],
    totalAmount: 298, status: 'pending', createdAt: '2026-06-05',
  },
  {
    id: 'ORD-20260604-JKL', userId: 'u5', username: '江南烟雨',
    items: [{ productId: 'p7', productName: '非遗纹样AI素材包', quantity: 1, price: 9.9, image: '' }],
    totalAmount: 9.9, status: 'pending', createdAt: '2026-06-07',
  },
  {
    id: 'ORD-20260605-MNO', userId: 'u6', username: '民俗摄影控',
    items: [{ productId: 'p2', productName: '玲珑瓷手工主人杯', quantity: 3, price: 168, image: '' }],
    totalAmount: 504, status: 'completed', createdAt: '2026-06-09',
  },
  {
    id: 'ORD-20260610-PQR', userId: 'u7', username: '茶香一缕',
    items: [
      { productId: 'p6', productName: '凤凰单丛·鸭屎香', quantity: 2, price: 298, image: '' },
      { productId: 'p4', productName: '苏绣真丝团扇', quantity: 1, price: 388, image: '' },
    ],
    totalAmount: 984, status: 'cancelled', createdAt: '2026-06-10',
  },
];

const statusConfig: Record<string, { label: string; color: string }> = {
  pending: { label: '待处理', color: 'bg-rice-400 text-rice-900' },
  completed: { label: '已完成', color: 'bg-jade-100 text-jade-700' },
  cancelled: { label: '已取消', color: 'bg-ink-200 text-ink-500' },
};

export default function AdminOrders() {
  const { isAdmin } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [detailOrder, setDetailOrder] = useState<(Order & { username: string }) | null>(null);

  if (!isAdmin) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-ink-400 text-sm">无权访问</p>
      </div>
    );
  }

  const filtered = mockOrders.filter(
    (o) =>
      o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.username.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-cn-serif text-ink-700">订单管理</h1>
        <p className="text-sm text-ink-400 mt-1">共 {mockOrders.length} 条订单</p>
      </div>

      {/* 搜索 */}
      <div className="relative max-w-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
        <input
          type="text"
          placeholder="搜索订单号或用户名..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-9 pr-3 py-2 rounded-lg border border-ink-200 bg-white text-sm text-ink-700 placeholder:text-ink-300 focus:outline-none focus:ring-2 focus:ring-ink-300"
        />
      </div>

      {/* 表格 */}
      <div className="bg-white rounded-xl border border-ink-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-ink-50/50 border-b border-ink-100">
                <th className="text-left py-3 px-4 text-ink-400 font-medium">订单号</th>
                <th className="text-left py-3 px-4 text-ink-400 font-medium">用户名</th>
                <th className="text-left py-3 px-4 text-ink-400 font-medium">商品</th>
                <th className="text-left py-3 px-4 text-ink-400 font-medium">金额</th>
                <th className="text-left py-3 px-4 text-ink-400 font-medium">状态</th>
                <th className="text-left py-3 px-4 text-ink-400 font-medium">日期</th>
                <th className="text-right py-3 px-4 text-ink-400 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => {
                const status = statusConfig[order.status] || { label: order.status, color: 'bg-ink-200 text-ink-500' };
                const productNames = order.items.map((i) => i.productName).join('、');
                return (
                  <tr key={order.id} className="border-b border-ink-50 hover:bg-ink-50/30 transition-colors">
                    <td className="py-3 px-4 text-ink-700 font-mono text-xs">{order.id}</td>
                    <td className="py-3 px-4 text-ink-600">{order.username}</td>
                    <td className="py-3 px-4 text-ink-600 max-w-[200px] truncate" title={productNames}>
                      {productNames}
                    </td>
                    <td className="py-3 px-4 text-ink-700 font-medium">{formatPrice(order.totalAmount)}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${status.color}`}>
                        {status.label}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-ink-400 text-xs">{formatDate(order.createdAt)}</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setDetailOrder(order)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs bg-ink-100 text-ink-600 hover:bg-ink-200 transition-colors"
                      >
                        <Eye className="w-3 h-3" />
                        详情
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-ink-400 text-sm">没有找到匹配的订单</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 详情弹窗 */}
      {detailOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setDetailOrder(null)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-ink-100 px-6 py-4 flex items-center justify-between rounded-t-xl">
              <h3 className="text-lg font-cn-serif text-ink-700">订单详情</h3>
              <button onClick={() => setDetailOrder(null)} className="p-1 rounded-md hover:bg-ink-100 text-ink-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              {/* 订单基础信息 */}
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-ink-400">订单号</span>
                  <p className="text-ink-700 font-mono text-xs mt-0.5">{detailOrder.id}</p>
                </div>
                <div>
                  <span className="text-ink-400">状态</span>
                  <p className="mt-0.5">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                      statusConfig[detailOrder.status]?.color || 'bg-ink-200 text-ink-500'
                    }`}>
                      {statusConfig[detailOrder.status]?.label || detailOrder.status}
                    </span>
                  </p>
                </div>
                <div>
                  <span className="text-ink-400">用户名</span>
                  <p className="text-ink-700 mt-0.5">{detailOrder.username}</p>
                </div>
                <div>
                  <span className="text-ink-400">下单时间</span>
                  <p className="text-ink-700 mt-0.5">{formatDate(detailOrder.createdAt)}</p>
                </div>
              </div>

              {/* 商品列表 */}
              <div>
                <h4 className="text-sm font-medium text-ink-700 mb-2">商品清单</h4>
                <div className="space-y-2">
                  {detailOrder.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-ink-50/50 rounded-lg px-4 py-3">
                      <div>
                        <p className="text-sm text-ink-700">{item.productName}</p>
                        <p className="text-xs text-ink-400 mt-0.5">
                          数量: {item.quantity} / 单价: {formatPrice(item.price)}
                        </p>
                      </div>
                      <p className="text-sm font-medium text-ink-700">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 合计 */}
              <div className="flex items-center justify-between border-t border-ink-100 pt-4">
                <span className="text-sm text-ink-600">合计</span>
                <span className="text-lg font-bold text-cinnabar-500">
                  {formatPrice(detailOrder.totalAmount)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}