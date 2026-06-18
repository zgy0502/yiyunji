'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { mockShops, mockProducts } from '@/lib/mock-data';
import type { Shop } from '@/lib/types';
import { Search, Pencil, Trash2, X, Star } from 'lucide-react';

// 将产品和店铺关联
const shopsWithProducts = mockShops.map((shop) => ({
  ...shop,
  products: mockProducts.filter((p) => p.shopId === shop.id),
}));

const featuredColors: Record<string, string> = {
  true: 'bg-jade-100 text-jade-700 border-jade-200',
  false: 'bg-ink-100 text-ink-500 border-ink-200',
};

export default function AdminShops() {
  const { isAdmin } = useAuth();
  const [shops, setShops] = useState<Shop[]>(shopsWithProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingShop, setEditingShop] = useState<Shop | null>(null);

  // 编辑表单
  const [editName, setEditName] = useState('');
  const [editOwner, setEditOwner] = useState('');
  const [editRegion, setEditRegion] = useState('');
  const [editRating, setEditRating] = useState(0);
  const [editSales, setEditSales] = useState(0);
  const [editFeatured, setEditFeatured] = useState(false);
  const [editStory, setEditStory] = useState('');

  if (!isAdmin) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-ink-400 text-sm">无权访问</p>
      </div>
    );
  }

  const openEditModal = (shop: Shop) => {
    setEditingShop(shop);
    setEditName(shop.name);
    setEditOwner(shop.ownerName);
    setEditRegion(shop.region);
    setEditRating(shop.rating);
    setEditSales(shop.salesCount);
    setEditFeatured(shop.isFeatured);
    setEditStory(shop.story);
    setShowEditModal(true);
  };

  const handleSaveEdit = () => {
    if (!editingShop) return;
    if (!editName.trim()) {
      alert('请输入店铺名称');
      return;
    }
    setShops((prev) =>
      prev.map((s) =>
        s.id === editingShop.id
          ? {
              ...s,
              name: editName,
              ownerName: editOwner,
              region: editRegion,
              rating: editRating,
              salesCount: editSales,
              isFeatured: editFeatured,
              story: editStory,
            }
          : s
      )
    );
    setShowEditModal(false);
    alert('店铺信息已更新');
  };

  const handleDelete = (shop: Shop) => {
    if (confirm(`确认删除店铺「${shop.name}」？`)) {
      setShops((prev) => prev.filter((s) => s.id !== shop.id));
      alert('店铺已删除');
    }
  };

  const handleAudit = (shop: Shop) => {
    alert(`店铺「${shop.name}」已通过入驻审核`);
  };

  const filtered = shops.filter(
    (s) =>
      s.name.includes(searchTerm) ||
      s.ownerName.includes(searchTerm) ||
      s.region.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-cn-serif text-ink-700">店铺管理</h1>
          <p className="text-sm text-ink-400 mt-1">共 {shops.length} 家店铺</p>
        </div>
      </div>

      {/* 搜索 */}
      <div className="relative max-w-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
        <input
          type="text"
          placeholder="搜索店铺名、匠人名或地区..."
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
                <th className="text-left py-3 px-4 text-ink-400 font-medium">店铺名</th>
                <th className="text-left py-3 px-4 text-ink-400 font-medium">匠人名</th>
                <th className="text-left py-3 px-4 text-ink-400 font-medium">地区</th>
                <th className="text-left py-3 px-4 text-ink-400 font-medium">评分</th>
                <th className="text-left py-3 px-4 text-ink-400 font-medium">销售额</th>
                <th className="text-left py-3 px-4 text-ink-400 font-medium">推荐</th>
                <th className="text-right py-3 px-4 text-ink-400 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((shop) => (
                <tr key={shop.id} className="border-b border-ink-50 hover:bg-ink-50/30 transition-colors">
                  <td className="py-3 px-4 text-ink-700 font-medium">{shop.name}</td>
                  <td className="py-3 px-4 text-ink-600">{shop.ownerName}</td>
                  <td className="py-3 px-4 text-ink-600">{shop.region}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1 text-ink-600">
                      <Star className="w-3.5 h-3.5 fill-rice-400 text-rice-400" />
                      <span>{shop.rating}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-ink-600">{shop.salesCount.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-xs font-medium border ${
                        shop.isFeatured ? featuredColors['true'] : featuredColors['false']
                      }`}
                    >
                      {shop.isFeatured ? '推荐' : '否'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => handleAudit(shop)}
                        className="px-2.5 py-1.5 rounded-md text-xs bg-jade-100 text-jade-700 hover:bg-jade-200 transition-colors"
                        title="入驻审核"
                      >
                        审核
                      </button>
                      <button
                        onClick={() => openEditModal(shop)}
                        className="p-1.5 rounded-md hover:bg-ink-100 text-ink-500 hover:text-ink-700 transition-colors"
                        title="编辑"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(shop)}
                        className="p-1.5 rounded-md hover:bg-cinnabar-100 text-cinnabar-400 hover:text-cinnabar-600 transition-colors"
                        title="删除"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-ink-400 text-sm">
                    没有找到匹配的店铺
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 编辑弹窗 */}
      {showEditModal && editingShop && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowEditModal(false)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-ink-100 px-6 py-4 flex items-center justify-between rounded-t-xl">
              <h3 className="text-lg font-cn-serif text-ink-700">编辑店铺</h3>
              <button onClick={() => setShowEditModal(false)} className="p-1 rounded-md hover:bg-ink-100 text-ink-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">店铺名称</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">匠人名称</label>
                <input
                  type="text"
                  value={editOwner}
                  onChange={(e) => setEditOwner(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">地区</label>
                <input
                  type="text"
                  value={editRegion}
                  onChange={(e) => setEditRegion(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-ink-600 mb-1">评分</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    value={editRating}
                    onChange={(e) => setEditRating(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink-600 mb-1">销售额</label>
                  <input
                    type="number"
                    value={editSales}
                    onChange={(e) => setEditSales(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">推荐状态</label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editFeatured}
                    onChange={(e) => setEditFeatured(e.target.checked)}
                    className="w-4 h-4 rounded border-ink-300 text-ink-500 focus:ring-ink-300"
                  />
                  <span className="text-sm text-ink-600">设为推荐店铺</span>
                </label>
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">匠人故事</label>
                <textarea
                  value={editStory}
                  onChange={(e) => setEditStory(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300 resize-none"
                />
              </div>
            </div>

            <div className="border-t border-ink-100 px-6 py-4 flex justify-end gap-3">
              <button
                onClick={() => setShowEditModal(false)}
                className="px-4 py-2 rounded-lg border border-ink-200 text-sm text-ink-600 hover:bg-ink-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleSaveEdit}
                className="px-6 py-2 rounded-lg bg-ink-500 hover:bg-ink-600 text-white text-sm transition-colors"
              >
                保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}