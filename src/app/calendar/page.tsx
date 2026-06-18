'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays, MapPin, Ticket, Bell, ChevronRight } from 'lucide-react';
import { mockActivities } from '@/lib/mock-data';
import type { ActivityType } from '@/lib/types';

const months = [
  { value: '', label: '全部月份' },
  { value: '1', label: '1月' },
  { value: '2', label: '2月' },
  { value: '3', label: '3月' },
  { value: '4', label: '4月' },
  { value: '5', label: '5月' },
  { value: '6', label: '6月' },
  { value: '7', label: '7月' },
  { value: '8', label: '8月' },
  { value: '9', label: '9月' },
  { value: '10', label: '10月' },
  { value: '11', label: '11月' },
  { value: '12', label: '12月' },
];

const regions = [
  { value: '', label: '全部地区' },
  { value: '江西省景德镇市', label: '江西景德镇' },
  { value: '江苏省苏州市', label: '江苏苏州' },
  { value: '贵州省黔东南州', label: '贵州黔东南' },
  { value: '河南省温县', label: '河南温县' },
  { value: '广东省潮州市', label: '广东潮州' },
];

const typeBgMap: Record<ActivityType, string> = {
  '庙会': 'bg-cinnabar-50 text-cinnabar-600',
  '戏曲展演': 'bg-ink-50 text-ink-600',
  '手工市集': 'bg-jade-50 text-jade-600',
  '非遗研学营': 'bg-rice-50 text-rice-700',
};

export default function CalendarPage() {
  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');

  const filteredActivities = useMemo(() => {
    let result = [...mockActivities];

    if (selectedMonth) {
      const monthNum = parseInt(selectedMonth);
      result = result.filter((a) => {
        const date = new Date(a.date);
        return date.getMonth() + 1 === monthNum;
      });
    }

    if (selectedRegion) {
      result = result.filter((a) => a.region === selectedRegion);
    }

    // 按日期排序
    result.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    return result;
  }, [selectedMonth, selectedRegion]);

  const handleRegister = (name: string) => {
    alert(`已跳转至报名页面：${name}\n（模拟报名功能）`);
  };

  const handleSubscribe = (name: string) => {
    alert(`已订阅活动提醒：${name}\n（模拟订阅功能）`);
  };

  // 解析日期
  const parseDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return {
      month: d.getMonth() + 1,
      day: d.getDate(),
      monthLabel: `${d.getMonth() + 1}月`,
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-parchment-50 to-white">
      {/* 页面头部 */}
      <div className="bg-ink-700 text-white">
        <div className="page-container py-12 md:py-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <CalendarDays className="w-8 h-8 text-ink-300" />
              <h1 className="text-3xl md:text-4xl font-cn-serif">民俗活动日历</h1>
            </div>
            <p className="text-ink-200 text-sm md:text-base max-w-2xl">
              追踪全国各地非遗民俗活动，规划你的文化之旅。庙会、戏曲、市集、研学营，每一个节日都是一场文化的盛宴。
            </p>
          </motion.div>
        </div>
      </div>

      {/* 筛选区域 */}
      <div className="page-container -mt-6 relative z-10 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="bg-white/90 backdrop-blur-sm rounded-lg shadow-sm border border-ink-100/60 p-4"
        >
          <div className="flex flex-wrap gap-4">
            {/* 月份筛选 */}
            <div className="flex-1 min-w-[140px]">
              <label className="block text-xs text-ink-400 mb-1.5 font-medium">按月份</label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-ink-200 bg-white text-ink-700 text-sm focus:outline-none focus:ring-2 focus:ring-ink-300 focus:border-transparent"
              >
                {months.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            {/* 地区筛选 */}
            <div className="flex-1 min-w-[140px]">
              <label className="block text-xs text-ink-400 mb-1.5 font-medium">按地区</label>
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-ink-200 bg-white text-ink-700 text-sm focus:outline-none focus:ring-2 focus:ring-ink-300 focus:border-transparent"
              >
                {regions.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 结果信息 */}
      <div className="page-container mb-6">
        <p className="text-sm text-ink-400">
          共 <span className="text-ink-600 font-medium">{filteredActivities.length}</span> 个活动
          {selectedMonth && (
            <span> · {selectedMonth}月</span>
          )}
          {selectedRegion && (
            <span> · {selectedRegion}</span>
          )}
        </p>
      </div>

      {/* 活动列表 */}
      <div className="page-container pb-16">
        {filteredActivities.length > 0 ? (
          <div className="space-y-5">
            <AnimatePresence mode="popLayout">
              {filteredActivities.map((activity, idx) => {
                const { day, monthLabel } = parseDate(activity.date);
                return (
                  <motion.div
                    key={activity.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className="chinese-card overflow-hidden"
                  >
                    <div className="flex flex-col sm:flex-row">
                      {/* 日期突出显示 */}
                      <div className="sm:w-24 flex flex-row sm:flex-col items-center justify-center gap-1 sm:gap-0.5 p-4 sm:py-5 bg-ink-50/80 border-b sm:border-b-0 sm:border-r border-ink-100">
                        <span className="text-xs text-ink-400 font-medium">{monthLabel}</span>
                        <span className="text-3xl sm:text-4xl font-bold text-ink-600 font-cn-serif leading-none">
                          {String(day).padStart(2, '0')}
                        </span>
                      </div>

                      {/* 活动内容 */}
                      <div className="flex-1 p-4 sm:p-5">
                        <div className="flex flex-wrap items-start gap-2 mb-2">
                          <h3 className="text-base sm:text-lg font-cn-serif text-ink-700 flex-1">
                            {activity.name}
                          </h3>
                          <span
                            className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                              typeBgMap[activity.type]
                            }`}
                          >
                            {activity.type}
                          </span>
                        </div>

                        {/* 地点和票价 */}
                        <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-xs text-ink-400 mb-3">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" />
                            {activity.address}
                          </span>
                          <span className="flex items-center gap-1">
                            <Ticket className="w-3.5 h-3.5" />
                            {activity.ticketPrice}
                          </span>
                        </div>

                        {/* 活动日期范围 */}
                        <div className="flex items-center gap-1 text-xs text-ink-400 mb-3">
                          <CalendarDays className="w-3.5 h-3.5" />
                          <span>
                            {activity.date} ~ {activity.endDate}
                          </span>
                        </div>

                        {/* 体验内容 */}
                        {activity.experienceContent && (
                          <div className="mb-3">
                            <p className="text-xs text-ink-400 mb-1.5 font-medium">体验内容：</p>
                            <div className="flex flex-wrap gap-1.5">
                              {activity.experienceContent.split('、').map((item, i) => (
                                <span
                                  key={i}
                                  className="text-xs bg-parchment-100 text-ink-500 px-2 py-0.5 rounded"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* 按钮 */}
                        <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-ink-100">
                          <button
                            onClick={() => handleRegister(activity.name)}
                            className="chinese-btn-primary text-xs py-1.5 px-4 inline-flex items-center gap-1"
                          >
                            报名入口
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleSubscribe(activity.name)}
                            className="chinese-btn-secondary text-xs py-1.5 px-4 inline-flex items-center gap-1"
                          >
                            <Bell className="w-3.5 h-3.5" />
                            会员订阅提醒
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-ink-200 mb-4">
              <CalendarDays className="w-16 h-16 mx-auto" />
            </div>
            <p className="text-ink-400 text-lg font-cn-serif mb-2">未找到匹配的民俗活动</p>
            <p className="text-ink-300 text-sm">请尝试调整筛选条件</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}