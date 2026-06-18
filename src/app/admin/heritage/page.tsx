'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { mockHeritageItems } from '@/lib/mock-data';
import type { HeritageItem, HeritageLevel, HeritageCategory } from '@/lib/types';
import { Plus, Pencil, Trash2, X, Search } from 'lucide-react';

const levelOptions: HeritageLevel[] = ['国家级', '省级', '市级'];
const categoryOptions: HeritageCategory[] = ['传统技艺', '传统民俗', '传统戏曲', '传统舞蹈', '传统医药', '民间文学'];

// 颜色映射
const levelColors: Record<string, string> = {
  '国家级': 'bg-cinnabar-100 text-cinnarbar-700 border-cinnabar-200',
  '省级': 'bg-ink-100 text-ink-700 border-ink-200',
  '市级': 'bg-parchment-100 text-parchment-700 border-parchment-200',
};

export default function AdminHeritage() {
  const { isAdmin } = useAuth();
  const [items, setItems] = useState<HeritageItem[]>(mockHeritageItems);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<HeritageItem | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // 表单状态
  const [formName, setFormName] = useState('');
  const [formLevel, setFormLevel] = useState<HeritageLevel>('国家级');
  const [formCategory, setFormCategory] = useState<HeritageCategory>('传统技艺');
  const [formRegion, setFormRegion] = useState('');
  const [formSummary, setFormSummary] = useState('');
  const [formDescription, setFormDescription] = useState('');

  if (!isAdmin) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-ink-400 text-sm">无权访问</p>
      </div>
    );
  }

  const openNewModal = () => {
    setEditingItem(null);
    setFormName('');
    setFormLevel('国家级');
    setFormCategory('传统技艺');
    setFormRegion('');
    setFormSummary('');
    setFormDescription('');
    setShowModal(true);
  };

  const openEditModal = (item: HeritageItem) => {
    setEditingItem(item);
    setFormName(item.name);
    setFormLevel(item.level);
    setFormCategory(item.category);
    setFormRegion(item.region);
    setFormSummary(item.summary);
    setFormDescription(item.description);
    setShowModal(true);
  };

  const handleSave = () => {
    if (!formName.trim() || !formRegion.trim()) {
      alert('请填写名称和地区');
      return;
    }

    if (editingItem) {
      // 编辑
      setItems((prev) =>
        prev.map((item) =>
          item.id === editingItem.id
            ? {
                ...item,
                name: formName,
                level: formLevel,
                category: formCategory,
                region: formRegion,
                summary: formSummary,
                description: formDescription,
              }
            : item
        )
      );
    } else {
      // 新增
      const newItem: HeritageItem = {
        id: `h${Date.now()}`,
        name: formName,
        level: formLevel,
        category: formCategory,
        region: formRegion,
        coverImage: '',
        images: [],
        summary: formSummary,
        description: formDescription,
        originHistory: '',
        inheritanceContext: '',
        processSteps: [],
        inheritors: [],
        relatedFestivals: [],
        relatedSpots: [],
        relatedProducts: [],
        isPremium: false,
        collectCount: 0,
        viewCount: 0,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setItems((prev) => [newItem, ...prev]);
    }

    setShowModal(false);
    alert(editingItem ? '词条已更新' : '词条已创建');
  };

  const handleDelete = (item: HeritageItem) => {
    if (confirm(`确认删除「${item.name}」？此操作不可撤销。`)) {
      setItems((prev) => prev.filter((i) => i.id !== item.id));
      alert('词条已删除');
    }
  };

  const filtered = items.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.region.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      {/* 页面标题 + 操作 */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-cn-serif text-ink-700">非遗词条管理</h1>
          <p className="text-sm text-ink-400 mt-1">共 {items.length} 个词条</p>
        </div>
        <button
          onClick={openNewModal}
          className="flex items-center gap-2 bg-ink-500 hover:bg-ink-600 text-white px-4 py-2 rounded-lg text-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          新增词条
        </button>
      </div>

      {/* 搜索 */}
      <div className="relative max-w-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
        <input
          type="text"
          placeholder="搜索词条名称或地区..."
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
                <th className="text-left py-3 px-4 text-ink-400 font-medium">名称</th>
                <th className="text-left py-3 px-4 text-ink-400 font-medium">级别</th>
                <th className="text-left py-3 px-4 text-ink-400 font-medium">分类</th>
                <th className="text-left py-3 px-4 text-ink-400 font-medium">地区</th>
                <th className="text-left py-3 px-4 text-ink-400 font-medium">浏览量</th>
                <th className="text-right py-3 px-4 text-ink-400 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id} className="border-b border-ink-50 hover:bg-ink-50/30 transition-colors">
                  <td className="py-3 px-4 text-ink-700 font-medium">{item.name}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium border ${levelColors[item.level] || 'bg-ink-100 text-ink-600'}`}>
                      {item.level}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-ink-600">{item.category}</td>
                  <td className="py-3 px-4 text-ink-600">{item.region}</td>
                  <td className="py-3 px-4 text-ink-600">{item.viewCount.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditModal(item)}
                        className="p-1.5 rounded-md hover:bg-ink-100 text-ink-500 hover:text-ink-700 transition-colors"
                        title="编辑"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(item)}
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
                  <td colSpan={6} className="py-8 text-center text-ink-400 text-sm">
                    没有找到匹配的词条
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 新增/编辑弹窗 */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowModal(false)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-ink-100 px-6 py-4 flex items-center justify-between rounded-t-xl">
              <h3 className="text-lg font-cn-serif text-ink-700">
                {editingItem ? '编辑词条' : '新增词条'}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-1 rounded-md hover:bg-ink-100 text-ink-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* 名称 */}
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">名称</label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300"
                  placeholder="请输入非遗词条名称"
                />
              </div>

              {/* 级别 */}
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">级别</label>
                <div className="flex gap-2">
                  {levelOptions.map((level) => (
                    <button
                      key={level}
                      onClick={() => setFormLevel(level)}
                      className={`px-4 py-2 rounded-lg text-sm border transition-colors ${
                        formLevel === level
                          ? 'bg-ink-500 text-white border-ink-500'
                          : 'bg-white text-ink-600 border-ink-200 hover:border-ink-300'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* 分类 */}
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">分类</label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value as HeritageCategory)}
                  className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 bg-white focus:outline-none focus:ring-2 focus:ring-ink-300"
                >
                  {categoryOptions.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* 地区 */}
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">地区</label>
                <input
                  type="text"
                  value={formRegion}
                  onChange={(e) => setFormRegion(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300"
                  placeholder="如：江西省景德镇市"
                />
              </div>

              {/* 摘要 */}
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">摘要</label>
                <textarea
                  value={formSummary}
                  onChange={(e) => setFormSummary(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300 resize-none"
                  placeholder="简短介绍该非遗项目"
                />
              </div>

              {/* 内容 */}
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">内容</label>
                <textarea
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  rows={5}
                  className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300 resize-none"
                  placeholder="详细描述该非遗项目的历史、工艺、传承情况等"
                />
              </div>
            </div>

            <div className="border-t border-ink-100 px-6 py-4 flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded-lg border border-ink-200 text-sm text-ink-600 hover:bg-ink-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleSave}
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