'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { mockBanners, mockHeritageItems, mockShops } from '@/lib/mock-data';
import type { Banner } from '@/lib/types';
import { Save, ToggleLeft, ToggleRight, ImageIcon, X } from 'lucide-react';

export default function AdminSettings() {
  const { isAdmin } = useAuth();
  const [banners, setBanners] = useState<Banner[]>(mockBanners);
  const [featuredHeritage, setFeaturedHeritage] = useState<string>('h1');
  const [featuredShop, setFeaturedShop] = useState<string>('sh1');
  const [saved, setSaved] = useState(false);

  const [showBannerModal, setShowBannerModal] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);
  const [bannerForm, setBannerForm] = useState({ title: '', subtitle: '', link: '' });

  if (!isAdmin) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-ink-400 text-sm">无权访问</p>
      </div>
    );
  }

  const toggleBanner = (id: string) => {
    setBanners((prev) =>
      prev.map((b) => (b.id === id ? { ...b, isActive: !b.isActive } : b))
    );
  };

  const openBannerEdit = (banner: Banner) => {
    setEditingBanner(banner);
    setBannerForm({ title: banner.title, subtitle: banner.subtitle, link: banner.link });
    setShowBannerModal(true);
  };

  const saveBannerEdit = () => {
    if (!editingBanner) return;
    setBanners((prev) =>
      prev.map((b) =>
        b.id === editingBanner.id
          ? { ...b, title: bannerForm.title, subtitle: bannerForm.subtitle, link: bannerForm.link }
          : b
      )
    );
    setShowBannerModal(false);
    alert('轮播配置已更新');
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    alert('配置已保存（模拟）');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-cn-serif text-ink-700">网站配置</h1>
        <p className="text-sm text-ink-400 mt-1">管理首页轮播和推荐位内容</p>
      </div>

      {/* 轮播配置 */}
      <div className="bg-white rounded-xl border border-ink-100 p-6">
        <h2 className="text-lg font-cn-serif text-ink-700 mb-4">轮播配置</h2>
        <p className="text-sm text-ink-400 mb-4">管理首页 Banner 的显示状态和内容</p>

        <div className="space-y-3">
          {banners.map((banner) => (
            <div
              key={banner.id}
              className={`flex items-center gap-4 p-4 rounded-lg border transition-colors ${
                banner.isActive ? 'border-ink-200 bg-white' : 'border-ink-100 bg-ink-50/50'
              }`}
            >
              {/* 预览占位 */}
              <div className="w-20 h-14 rounded-lg bg-ink-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
                <ImageIcon className="w-6 h-6 text-ink-300" />
              </div>

              {/* 信息 */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className={`text-sm font-medium ${banner.isActive ? 'text-ink-700' : 'text-ink-400'}`}>
                    {banner.title}
                  </p>
                  {!banner.isActive && (
                    <span className="px-1.5 py-0.5 rounded text-xs bg-ink-200 text-ink-500">已禁用</span>
                  )}
                </div>
                <p className={`text-xs mt-0.5 truncate ${banner.isActive ? 'text-ink-400' : 'text-ink-300'}`}>
                  {banner.subtitle}
                </p>
              </div>

              {/* 操作 */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => openBannerEdit(banner)}
                  className="px-3 py-1.5 rounded-md text-xs text-ink-600 hover:bg-ink-100 transition-colors"
                >
                  编辑
                </button>
                <button
                  onClick={() => toggleBanner(banner.id)}
                  className={`p-1.5 rounded-md transition-colors ${
                    banner.isActive
                      ? 'text-jade-500 hover:bg-jade-50'
                      : 'text-ink-300 hover:bg-ink-100'
                  }`}
                  title={banner.isActive ? '禁用' : '启用'}
                >
                  {banner.isActive ? <ToggleRight className="w-5 h-5" /> : <ToggleLeft className="w-5 h-5" />}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 推荐位配置 */}
      <div className="bg-white rounded-xl border border-ink-100 p-6">
        <h2 className="text-lg font-cn-serif text-ink-700 mb-4">推荐位配置</h2>
        <p className="text-sm text-ink-400 mb-4">设置首页展示的推荐非遗和推荐店铺</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 推荐非遗 */}
          <div>
            <label className="block text-sm font-medium text-ink-600 mb-2">推荐非遗</label>
            <select
              value={featuredHeritage}
              onChange={(e) => setFeaturedHeritage(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-ink-200 text-sm text-ink-700 bg-white focus:outline-none focus:ring-2 focus:ring-ink-300"
            >
              {mockHeritageItems.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}（{item.region}）
                </option>
              ))}
            </select>
            <p className="text-xs text-ink-400 mt-1.5">
              当前推荐：{mockHeritageItems.find((h) => h.id === featuredHeritage)?.name}
            </p>
          </div>

          {/* 推荐店铺 */}
          <div>
            <label className="block text-sm font-medium text-ink-600 mb-2">推荐店铺</label>
            <select
              value={featuredShop}
              onChange={(e) => setFeaturedShop(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-ink-200 text-sm text-ink-700 bg-white focus:outline-none focus:ring-2 focus:ring-ink-300"
            >
              {mockShops.map((shop) => (
                <option key={shop.id} value={shop.id}>
                  {shop.name}（{shop.ownerName}）
                </option>
              ))}
            </select>
            <p className="text-xs text-ink-400 mt-1.5">
              当前推荐：{mockShops.find((s) => s.id === featuredShop)?.name}
            </p>
          </div>
        </div>
      </div>

      {/* 保存按钮 */}
      <div className="flex items-center justify-end gap-3">
        {saved && (
          <span className="text-sm text-jade-600 animate-fade-in">配置已保存</span>
        )}
        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-ink-500 hover:bg-ink-600 text-white px-6 py-2.5 rounded-lg text-sm transition-colors"
        >
          <Save className="w-4 h-4" />
          保存配置
        </button>
      </div>

      {/* 轮播编辑弹窗 */}
      {showBannerModal && editingBanner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowBannerModal(false)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-md max-h-[85vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-ink-100 px-6 py-4 flex items-center justify-between rounded-t-xl">
              <h3 className="text-lg font-cn-serif text-ink-700">编辑轮播</h3>
              <button onClick={() => setShowBannerModal(false)} className="p-1 rounded-md hover:bg-ink-100 text-ink-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">标题</label>
                <input
                  type="text"
                  value={bannerForm.title}
                  onChange={(e) => setBannerForm({ ...bannerForm, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">副标题</label>
                <input
                  type="text"
                  value={bannerForm.subtitle}
                  onChange={(e) => setBannerForm({ ...bannerForm, subtitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">跳转链接</label>
                <input
                  type="text"
                  value={bannerForm.link}
                  onChange={(e) => setBannerForm({ ...bannerForm, link: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300"
                />
              </div>
            </div>
            <div className="border-t border-ink-100 px-6 py-4 flex justify-end gap-3">
              <button
                onClick={() => setShowBannerModal(false)}
                className="px-4 py-2 rounded-lg border border-ink-200 text-sm text-ink-600 hover:bg-ink-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={saveBannerEdit}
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