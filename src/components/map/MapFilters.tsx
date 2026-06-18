'use client';

import { useState, useCallback } from 'react';
import { Filter } from 'lucide-react';
import { SpotType, TripDuration } from '@/lib/types';

export interface MapFilterValues {
  region: string;
  type: SpotType | '';
  duration: TripDuration | '';
}

interface MapFiltersProps {
  onFilterChange: (filters: MapFilterValues) => void;
}

const spotTypes: (SpotType | '')[] = ['', '非遗工坊', '民俗体验基地', '非遗博物馆', '古镇景区'];

const durations: (TripDuration | '')[] = ['', '一日游', '周末研学', '多日深度游'];

const typeLabels: Record<string, string> = {
  '': '全部体验类型',
  '非遗工坊': '非遗工坊',
  '民俗体验基地': '民俗体验基地',
  '非遗博物馆': '非遗博物馆',
  '古镇景区': '古镇景区',
};

const durationLabels: Record<string, string> = {
  '': '全部适合时长',
  '一日游': '一日游',
  '周末研学': '周末研学',
  '多日深度游': '多日深度游',
};

export default function MapFilters({ onFilterChange }: MapFiltersProps) {
  const [region, setRegion] = useState('');
  const [type, setType] = useState<SpotType | ''>('');
  const [duration, setDuration] = useState<TripDuration | ''>('');

  const handleFilter = useCallback(() => {
    onFilterChange({ region, type, duration });
  }, [region, type, duration, onFilterChange]);

  const handleReset = useCallback(() => {
    setRegion('');
    setType('');
    setDuration('');
    onFilterChange({ region: '', type: '', duration: '' });
  }, [onFilterChange]);

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-lg border border-ink-100/60 p-4 md:p-6 shadow-sm">
      <div className="flex flex-wrap items-center gap-3">
        {/* 地区输入 */}
        <input
          type="text"
          placeholder="地区"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleFilter()}
          className="bg-parchment-50 border border-ink-200 rounded-md px-3 py-2 text-sm text-ink-700 placeholder-ink-300 focus:outline-none focus:ring-2 focus:ring-ink-300 focus:border-ink-400 w-36"
        />

        {/* 体验类型选择 */}
        <div className="relative">
          <select
            value={type}
            onChange={(e) => setType(e.target.value as SpotType | '')}
            className="appearance-none bg-parchment-50 border border-ink-200 rounded-md px-3 py-2 pr-8 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300 focus:border-ink-400 cursor-pointer"
          >
            {spotTypes.map((t) => (
              <option key={t || 'all-types'} value={t}>
                {typeLabels[t]}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2 text-ink-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* 适合时长选择 */}
        <div className="relative">
          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value as TripDuration | '')}
            className="appearance-none bg-parchment-50 border border-ink-200 rounded-md px-3 py-2 pr-8 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-ink-300 focus:border-ink-400 cursor-pointer"
          >
            {durations.map((d) => (
              <option key={d || 'all-durations'} value={d}>
                {durationLabels[d]}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2 text-ink-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* 筛选按钮 */}
        <button
          type="button"
          onClick={handleFilter}
          className="chinese-btn-primary flex items-center gap-1.5 text-sm"
        >
          <Filter className="w-4 h-4" />
          <span>筛选</span>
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