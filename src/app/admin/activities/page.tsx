'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { mockActivities, mockSpots } from '@/lib/mock-data';
import { formatDate } from '@/lib/utils';
import type { Activity, CultureSpot } from '@/lib/types';
import { Pencil, Trash2, Star, X } from 'lucide-react';

type TabKey = 'activities' | 'spots';

interface ActivityForm {
  name: string;
  type: string;
  region: string;
  date: string;
  ticketPrice: string;
  description: string;
}

interface SpotForm {
  name: string;
  type: string;
  region: string;
  rating: number;
  summary: string;
  address: string;
}

export default function AdminActivities() {
  const { isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState<TabKey>('activities');
  const [activities, setActivities] = useState<Activity[]>(mockActivities);
  const [spots, setSpots] = useState<CultureSpot[]>(mockSpots);

  // 活动弹窗
  const [showActModal, setShowActModal] = useState(false);
  const [editingAct, setEditingAct] = useState<Activity | null>(null);
  const [actForm, setActForm] = useState<ActivityForm>({
    name: '', type: '庙会', region: '', date: '', ticketPrice: '', description: '',
  });

  // 点位弹窗
  const [showSpotModal, setShowSpotModal] = useState(false);
  const [editingSpot, setEditingSpot] = useState<CultureSpot | null>(null);
  const [spotForm, setSpotForm] = useState<SpotForm>({
    name: '', type: '非遗工坊', region: '', rating: 0, summary: '', address: '',
  });

  if (!isAdmin) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-ink-400 text-sm">无权访问</p>
      </div>
    );
  }

  // --- 活动操作 ---
  const openNewAct = () => {
    setEditingAct(null);
    setActForm({ name: '', type: '庙会', region: '', date: '', ticketPrice: '', description: '' });
    setShowActModal(true);
  };

  const openEditAct = (a: Activity) => {
    setEditingAct(a);
    setActForm({
      name: a.name, type: a.type, region: a.region, date: a.date,
      ticketPrice: a.ticketPrice, description: a.description,
    });
    setShowActModal(true);
  };

  const saveAct = () => {
    if (!actForm.name.trim()) { alert('请输入活动名称'); return; }
    if (editingAct) {
      setActivities((prev) => prev.map((a) => (a.id === editingAct.id ? { ...a, ...actForm, type: actForm.type as Activity['type'] } : a)));
    } else {
      setActivities((prev) => [
        {
          id: `a${Date.now()}`, name: actForm.name, type: actForm.type as Activity['type'],
          region: actForm.region, date: actForm.date, endDate: actForm.date,
          address: '', coverImage: '', description: actForm.description,
          experienceContent: '', registrationLink: '', ticketPrice: actForm.ticketPrice,
          isPremium: false,
        },
        ...prev,
      ]);
    }
    setShowActModal(false);
    alert(editingAct ? '活动已更新' : '活动已创建');
  };

  const deleteAct = (a: Activity) => {
    if (confirm(`确认删除活动「${a.name}」？`)) {
      setActivities((prev) => prev.filter((x) => x.id !== a.id));
      alert('活动已删除');
    }
  };

  // --- 点位操作 ---
  const openNewSpot = () => {
    setEditingSpot(null);
    setSpotForm({ name: '', type: '非遗工坊', region: '', rating: 0, summary: '', address: '' });
    setShowSpotModal(true);
  };

  const openEditSpot = (s: CultureSpot) => {
    setEditingSpot(s);
    setSpotForm({
      name: s.name, type: s.type, region: s.region, rating: s.rating,
      summary: s.summary, address: s.address,
    });
    setShowSpotModal(true);
  };

  const saveSpot = () => {
    if (!spotForm.name.trim()) { alert('请输入点位名称'); return; }
    if (editingSpot) {
      setSpots((prev) => prev.map((s) => (s.id === editingSpot.id ? { ...s, ...spotForm, type: spotForm.type as CultureSpot['type'] } : s)));
    } else {
      setSpots((prev) => [
        {
          id: `s${Date.now()}`, name: spotForm.name, type: spotForm.type as CultureSpot['type'],
          region: spotForm.region, address: spotForm.address, latitude: 0, longitude: 0,
          coverImage: '', images: [], summary: spotForm.summary, description: '',
          openingHours: '', phone: '', experienceItems: [], bookingChannel: '',
          tips: '', nearbyFood: [], suitableDuration: '一日游', rating: spotForm.rating,
          collectCount: 0, isPremium: false,
        },
        ...prev,
      ]);
    }
    setShowSpotModal(false);
    alert(editingSpot ? '点位已更新' : '点位已创建');
  };

  const deleteSpot = (s: CultureSpot) => {
    if (confirm(`确认删除点位「${s.name}」？`)) {
      setSpots((prev) => prev.filter((x) => x.id !== s.id));
      alert('点位已删除');
    }
  };

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'activities', label: '民俗活动' },
    { key: 'spots', label: '文旅点位' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-cn-serif text-ink-700">活动管理</h1>
        <p className="text-sm text-ink-400 mt-1">管理民俗活动和文旅点位</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-ink-100/50 rounded-lg p-1 w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? 'bg-white text-ink-700 shadow-sm'
                : 'text-ink-400 hover:text-ink-600'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 活动表格 */}
      {activeTab === 'activities' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              onClick={openNewAct}
              className="bg-ink-500 hover:bg-ink-600 text-white px-4 py-2 rounded-lg text-sm transition-colors"
            >
              新增活动
            </button>
          </div>
          <div className="bg-white rounded-xl border border-ink-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-ink-50/50 border-b border-ink-100">
                    <th className="text-left py-3 px-4 text-ink-400 font-medium">名称</th>
                    <th className="text-left py-3 px-4 text-ink-400 font-medium">类型</th>
                    <th className="text-left py-3 px-4 text-ink-400 font-medium">地区</th>
                    <th className="text-left py-3 px-4 text-ink-400 font-medium">日期</th>
                    <th className="text-left py-3 px-4 text-ink-400 font-medium">票价</th>
                    <th className="text-right py-3 px-4 text-ink-400 font-medium">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {activities.map((a) => (
                    <tr key={a.id} className="border-b border-ink-50 hover:bg-ink-50/30 transition-colors">
                      <td className="py-3 px-4 text-ink-700 font-medium">{a.name}</td>
                      <td className="py-3 px-4"><span className="px-2 py-0.5 bg-ink-100 text-ink-600 rounded text-xs">{a.type}</span></td>
                      <td className="py-3 px-4 text-ink-600">{a.region}</td>
                      <td className="py-3 px-4 text-ink-600 text-xs">{formatDate(a.date)}</td>
                      <td className="py-3 px-4 text-ink-600">{a.ticketPrice}</td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button onClick={() => openEditAct(a)} className="p-1.5 rounded-md hover:bg-ink-100 text-ink-500 hover:text-ink-700 transition-colors" title="编辑"><Pencil className="w-4 h-4" /></button>
                          <button onClick={() => deleteAct(a)} className="p-1.5 rounded-md hover:bg-cinnabar-100 text-cinnabar-400 hover:text-cinnabar-600 transition-colors" title="删除"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 点位表格 */}
      {activeTab === 'spots' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              onClick={openNewSpot}
              className="bg-ink-500 hover:bg-ink-600 text-white px-4 py-2 rounded-lg text-sm transition-colors"
            >
              新增点位
            </button>
          </div>
          <div className="bg-white rounded-xl border border-ink-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-ink-50/50 border-b border-ink-100">
                    <th className="text-left py-3 px-4 text-ink-400 font-medium">名称</th>
                    <th className="text-left py-3 px-4 text-ink-400 font-medium">类型</th>
                    <th className="text-left py-3 px-4 text-ink-400 font-medium">地区</th>
                    <th className="text-left py-3 px-4 text-ink-400 font-medium">评分</th>
                    <th className="text-right py-3 px-4 text-ink-400 font-medium">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {spots.map((s) => (
                    <tr key={s.id} className="border-b border-ink-50 hover:bg-ink-50/30 transition-colors">
                      <td className="py-3 px-4 text-ink-700 font-medium">{s.name}</td>
                      <td className="py-3 px-4"><span className="px-2 py-0.5 bg-jade-100 text-jade-700 rounded text-xs">{s.type}</span></td>
                      <td className="py-3 px-4 text-ink-600">{s.region}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1 text-ink-600">
                          <Star className="w-3.5 h-3.5 fill-rice-400 text-rice-400" />
                          <span>{s.rating}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button onClick={() => openEditSpot(s)} className="p-1.5 rounded-md hover:bg-ink-100 text-ink-500 hover:text-ink-700 transition-colors" title="编辑"><Pencil className="w-4 h-4" /></button>
                          <button onClick={() => deleteSpot(s)} className="p-1.5 rounded-md hover:bg-cinnabar-100 text-cinnabar-400 hover:text-cinnabar-600 transition-colors" title="删除"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 活动弹窗 */}
      {showActModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowActModal(false)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-ink-100 px-6 py-4 flex items-center justify-between rounded-t-xl">
              <h3 className="text-lg font-cn-serif text-ink-700">{editingAct ? '编辑活动' : '新增活动'}</h3>
              <button onClick={() => setShowActModal(false)} className="p-1 rounded-md hover:bg-ink-100 text-ink-400"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">名称</label>
                <input type="text" value={actForm.name} onChange={(e) => setActForm({ ...actForm, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300" />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">类型</label>
                <select value={actForm.type} onChange={(e) => setActForm({ ...actForm, type: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 bg-white focus:outline-none focus:ring-2 focus:ring-ink-300">
                  <option value="庙会">庙会</option>
                  <option value="戏曲展演">戏曲展演</option>
                  <option value="手工市集">手工市集</option>
                  <option value="非遗研学营">非遗研学营</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">地区</label>
                <input type="text" value={actForm.region} onChange={(e) => setActForm({ ...actForm, region: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300" />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">日期</label>
                <input type="date" value={actForm.date} onChange={(e) => setActForm({ ...actForm, date: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300" />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">票价</label>
                <input type="text" value={actForm.ticketPrice} onChange={(e) => setActForm({ ...actForm, ticketPrice: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300" />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">描述</label>
                <textarea value={actForm.description} onChange={(e) => setActForm({ ...actForm, description: e.target.value })}
                  rows={3} className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300 resize-none" />
              </div>
            </div>
            <div className="border-t border-ink-100 px-6 py-4 flex justify-end gap-3">
              <button onClick={() => setShowActModal(false)} className="px-4 py-2 rounded-lg border border-ink-200 text-sm text-ink-600 hover:bg-ink-50 transition-colors">取消</button>
              <button onClick={saveAct} className="px-6 py-2 rounded-lg bg-ink-500 hover:bg-ink-600 text-white text-sm transition-colors">保存</button>
            </div>
          </div>
        </div>
      )}

      {/* 点位弹窗 */}
      {showSpotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowSpotModal(false)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-ink-100 px-6 py-4 flex items-center justify-between rounded-t-xl">
              <h3 className="text-lg font-cn-serif text-ink-700">{editingSpot ? '编辑点位' : '新增点位'}</h3>
              <button onClick={() => setShowSpotModal(false)} className="p-1 rounded-md hover:bg-ink-100 text-ink-400"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">名称</label>
                <input type="text" value={spotForm.name} onChange={(e) => setSpotForm({ ...spotForm, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300" />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">类型</label>
                <select value={spotForm.type} onChange={(e) => setSpotForm({ ...spotForm, type: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 bg-white focus:outline-none focus:ring-2 focus:ring-ink-300">
                  <option value="非遗工坊">非遗工坊</option>
                  <option value="民俗体验基地">民俗体验基地</option>
                  <option value="非遗博物馆">非遗博物馆</option>
                  <option value="古镇景区">古镇景区</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">地区</label>
                <input type="text" value={spotForm.region} onChange={(e) => setSpotForm({ ...spotForm, region: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-ink-600 mb-1">评分</label>
                  <input type="number" step="0.1" min="0" max="5" value={spotForm.rating}
                    onChange={(e) => setSpotForm({ ...spotForm, rating: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">地址</label>
                <input type="text" value={spotForm.address} onChange={(e) => setSpotForm({ ...spotForm, address: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300" />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-600 mb-1">简介</label>
                <textarea value={spotForm.summary} onChange={(e) => setSpotForm({ ...spotForm, summary: e.target.value })}
                  rows={3} className="w-full px-3 py-2 rounded-lg border border-ink-200 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300 resize-none" />
              </div>
            </div>
            <div className="border-t border-ink-100 px-6 py-4 flex justify-end gap-3">
              <button onClick={() => setShowSpotModal(false)} className="px-4 py-2 rounded-lg border border-ink-200 text-sm text-ink-600 hover:bg-ink-50 transition-colors">取消</button>
              <button onClick={saveSpot} className="px-6 py-2 rounded-lg bg-ink-500 hover:bg-ink-600 text-white text-sm transition-colors">保存</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}