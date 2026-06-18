'use client';

import { useState, useCallback } from 'react';
import { Search, Filter } from 'lucide-react';
import { HeritageLevel, HeritageCategory } from '@/lib/types';

export interface HeritageFilterValues {
  level: HeritageLevel | '';
  category: HeritageCategory | '';
  region: string;
  keyword: string;
}

interface HeritageFiltersProps {
  onFilterChange: (filters: HeritageFilterValues) => void;
}

const levels: (HeritageLevel | '')[] = ['', '国家级', '省级', '市级'];
const categories: (HeritageCategory | '')[] = [
  '',
  '传统技艺',
  '传统民俗',
  '传统戏曲',
  '传统舞蹈',
  '传统医药',
  '民间文学',
];

const levelLabels: Record<string, string> = {
  '': '全部级别',
  '国家级': '国家级',
  '省级': '省级',
  '市级': '市级',
};

const categoryLabels: Record<string, string> = {
  '': '全部分类',
  '传统技艺': '传统技艺',
  '传统民俗': '传统民俗',
  '传统戏曲': '传统戏曲',
  '传统舞蹈': '传统舞蹈',
  '传统医药': '传统医药',
  '民间文学': '民间文学',
};

export default function HeritageFilters({ onFilterChange }: HeritageFiltersProps) {
  const [level, setLevel] = useState<HeritageLevel | ''>('');
  const [category, setCategory] = useState<HeritageCategory | ''>('');
  const [region, setRegion] = useState('');
  const [keyword, setKeyword] = useState('');
  const [showMore, setShowMore] = useState(false);

  const handleSearch = useCallback(() => {
    onFilterChange({ level, category, region, keyword });
  }, [level, category, region, keyword, onFilterChange]);

  const handleReset = useCallback(() => {
    setLevel('');
    setCategory('');
    setRegion('');
    setKeyword('');
    onFilterChange({ level: '', category: '', region: '', keyword: '' });
  }, [onFilterChange]);

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-lg border border-ink-100/60 p-4 md:p-6 shadow-sm">
      {/* 第一行：级别 + 分类 下拉 */}
      <div className="flex flex-wrap items-center gap-3 mb-3">
        {/* 级别选择 */}
        <div className="relative">
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as HeritageLevel | '')}
            className="appearance-none bg-parchment-50 border border-ink-200 rounded-md px-3 py-2 pr-8 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300 focus:border-ink-400 cursor-pointer"
          >
            {levels.map((l) => (
              <option key={l || 'all-levels'} value={l}>
                {levelLabels[l]}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2 text-ink-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* 分类选择 */}
        <div className="relative">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as HeritageCategory | '')}
            className="appearance-none bg-parchment-50 border border-ink-200 rounded-md px-3 py-2 pr-8 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300 focus:border-ink-400 cursor-pointer"
          >
            {categories.map((c) => (
              <option key={c || 'all-cats'} value={c}>
                {categoryLabels[c]}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2 text-ink-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* 折叠按钮（移动端） */}
        <button
          type="button"
          onClick={() => setShowMore(!showMore)}
          className="md:hidden flex items-center gap-1.5 text-sm text-ink-500 hover:text-ink-700 transition-colors"
        >
          <Filter className="w-4 h-4" />
          <span>{showMore ? '收起' : '更多筛选'}</span>
        </button>
      </div>

      {/* 第二行：地区 + 关键词 + 按钮（桌面端始终显示，移动端折叠） */}
      <div
        className={`flex flex-wrap items-center gap-3 ${
          showMore ? 'flex' : 'hidden md:flex'
        }`}
      >
        {/* 地区输入 */}
        <input
          type="text"
          placeholder="地区"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          className="bg-parchment-50 border border-ink-200 rounded-md px-3 py-2 text-sm text-ink-700 placeholder-ink-300 focus:outline-none focus:ring-2 focus:ring-ink-300 focus:border-ink-400 w-36"
        />

        {/* 关键词搜索 */}
        <div className="relative flex-1 min-w-[180px] max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-300" />
          <input
            type="text"
            placeholder="搜索非遗项目名称..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="w-full bg-parchment-50 border border-ink-200 rounded-md pl-9 pr-3 py-2 text-sm text-ink-700 placeholder-ink-300 focus:outline-none focus:ring-2 focus:ring-ink-300 focus:border-ink-400"
          />
        </div>

        {/* 搜索按钮 */}
        <button
          type="button"
          onClick={handleSearch}
          className="chinese-btn-primary flex items-center gap-1.5 text-sm"
        >
          <Search className="w-4 h-4" />
          <span>搜索</span>
        </button>

        {/* 重置按钮 */}
        <button
          type="button"
          onClick={handleReset}
          className="text-sm text-ink-400 hover:text-ink-600 transition-colors px-2"
        >
          重置
        </button>
      </div>
    </div>
  );
}