'use client';

import { useState, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Map, MapPin, Star, Clock } from 'lucide-react';
import { mockSpots } from '@/lib/mock-data';
import { SpotType } from '@/lib/types';
import MapFilters, { MapFilterValues } from '@/components/map/MapFilters';

const typeColorMap: Record<SpotType, string> = {
  '非遗工坊': 'bg-cinnabar-100 text-cinnabar-600',
  '民俗体验基地': 'bg-jade-100 text-jade-600',
  '非遗博物馆': 'bg-ink-100 text-ink-600',
  '古镇景区': 'bg-rice-200 text-rice-700',
};

const typeMapColor: Record<SpotType, string> = {
  '非遗工坊': 'bg-cinnabar-400',
  '民俗体验基地': 'bg-jade-400',
  '非遗博物馆': 'bg-ink-400',
  '古镇景区': 'bg-rice-500',
};

const gradientPlaceholders = [
  'from-cinnabar-200 to-cinnabar-400',
  'from-jade-200 to-jade-400',
  'from-ink-200 to-ink-400',
  'from-rice-200 to-rice-400',
  'from-ink-300 to-ink-500',
];

const renderStars = (rating: number) => {
  const full = Math.floor(rating);
  const stars = [];
  for (let i = 0; i < 5; i++) {
    stars.push(
      <Star
        key={i}
        className={`w-3.5 h-3.5 ${
          i < full ? 'fill-rice-500 text-rice-500' : 'text-rice-300'
        }`}
      />
    );
  }
  return stars;
};

export default function MapPage() {
  const [filters, setFilters] = useState<MapFilterValues>({
    region: '',
    type: '',
    duration: '',
  });

  const filteredSpots = useMemo(() => {
    let result = [...mockSpots];

    if (filters.region.trim()) {
      const r = filters.region.trim();
      result = result.filter(
        (spot) => spot.region.includes(r) || spot.address.includes(r)
      );
    }
    if (filters.type) {
      result = result.filter((spot) => spot.type === filters.type);
    }
    if (filters.duration) {
      result = result.filter((spot) => spot.suitableDuration === filters.duration);
    }

    return result;
  }, [filters]);

  const handleFilterChange = useCallback((newFilters: MapFilterValues) => {
    setFilters(newFilters);
  }, []);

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
              <Map className="w-8 h-8 text-ink-300" />
              <h1 className="text-3xl md:text-4xl font-cn-serif">非遗文旅地图</h1>
            </div>
            <p className="text-ink-200 text-sm md:text-base max-w-2xl">
              发现身边的非遗体验地，开启一段文化之旅。从非遗工坊到古镇景区，从民俗体验到博物馆，等你来探索。
            </p>
          </motion.div>
        </div>
      </div>

      {/* 筛选区 */}
      <div className="page-container -mt-6 relative z-10 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <MapFilters onFilterChange={handleFilterChange} />
        </motion.div>
      </div>

      {/* 内容区：左列表 + 右地图 */}
      <div className="page-container pb-12">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* 左侧：点位卡片列表 */}
          <div className="flex-1 min-w-0">
            {/* 结果统计 */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-ink-400">
                共 <span className="text-ink-600 font-medium">{filteredSpots.length}</span> 个点位
              </p>
            </div>

            {/* 卡片列表 */}
            {filteredSpots.length > 0 ? (
              <div className="space-y-4">
                {filteredSpots.map((spot, index) => (
                  <motion.div
                    key={spot.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.06 }}
                  >
                    <Link
                      href={`/map/${spot.id}`}
                      className="chinese-card flex flex-col sm:flex-row overflow-hidden group h-full"
                    >
                      {/* 图片区 */}
                      <div
                        className={`relative w-full sm:w-44 h-36 sm:h-auto bg-gradient-to-br flex-shrink-0 ${
                          gradientPlaceholders[index % gradientPlaceholders.length]
                        } flex items-center justify-center`}
                      >
                        <div className="absolute inset-0 opacity-15">
                          <div className="absolute top-0 right-0 w-16 h-16 rounded-full bg-white/30 blur-sm" />
                          <div className="absolute bottom-0 left-0 w-10 h-10 rounded-full bg-white/20 blur-sm" />
                        </div>
                        <span className="relative z-10 text-white/40 font-cn-serif text-xs">
                          {spot.type}
                        </span>
                      </div>

                      {/* 内容区 */}
                      <div className="flex-1 p-4 min-w-0">
                        {/* 类型标签 */}
                        <span
                          className={`inline-block text-xs px-2 py-0.5 rounded-sm font-medium mb-2 ${
                            typeColorMap[spot.type]
                          }`}
                        >
                          {spot.type}
                        </span>

                        {/* 名称 */}
                        <h3 className="text-base font-cn-serif text-ink-700 mb-1.5 group-hover:text-ink-500 transition-colors line-clamp-1">
                          {spot.name}
                        </h3>

                        {/* 地址 */}
                        <div className="flex items-start gap-1 text-xs text-ink-400 mb-2">
                          <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                          <span className="line-clamp-1">{spot.address}</span>
                        </div>

                        {/* 评分 */}
                        <div className="flex items-center gap-1.5 mb-2">
                          <div className="flex items-center gap-0.5">
                            {renderStars(spot.rating)}
                          </div>
                          <span className="text-xs text-ink-500 font-medium">
                            {spot.rating}
                          </span>
                        </div>

                        {/* 体验项目标签 */}
                        <div className="flex flex-wrap gap-1.5 mb-2">
                          {spot.experienceItems.slice(0, 3).map((item, i) => (
                            <span
                              key={i}
                              className="text-xs bg-parchment-100 text-ink-500 px-1.5 py-0.5 rounded"
                            >
                              {item.replace(/（.*?）/, '')}
                            </span>
                          ))}
                          {spot.experienceItems.length > 3 && (
                            <span className="text-xs text-ink-300">
                              +{spot.experienceItems.length - 3}
                            </span>
                          )}
                        </div>

                        {/* 适合时长 */}
                        <div className="flex items-center gap-1 text-xs text-ink-400">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{spot.suitableDuration}</span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <div className="text-ink-200 mb-4">
                  <MapPin className="w-16 h-16 mx-auto" />
                </div>
                <p className="text-ink-400 text-lg font-cn-serif mb-2">未找到匹配的文旅点位</p>
                <p className="text-ink-300 text-sm">请尝试调整筛选条件</p>
              </motion.div>
            )}
          </div>

          {/* 右侧：简易地图示意区 */}
          <div className="hidden lg:block w-80 xl:w-96 flex-shrink-0">
            <div className="sticky top-24">
              <div className="bg-parchment-100 rounded-lg border border-ink-200/50 overflow-hidden shadow-sm">
                {/* 模拟地图标题 */}
                <div className="bg-ink-600 text-white px-4 py-2 text-sm font-medium flex items-center gap-2">
                  <Map className="w-4 h-4" />
                  <span>点位概览</span>
                </div>

                {/* 模拟地图区域 */}
                <div className="relative h-96 bg-gradient-to-br from-parchment-200 via-parchment-50 to-rice-200">
                  {/* 装饰性网格线条 */}
                  <div className="absolute inset-0 opacity-10">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <div
                        key={`h-${i}`}
                        className="absolute left-0 right-0 h-px bg-ink-400"
                        style={{ top: `${(i + 1) * 12.5}%` }}
                      />
                    ))}
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div
                        key={`v-${i}`}
                        className="absolute top-0 bottom-0 w-px bg-ink-400"
                        style={{ left: `${(i + 1) * 16.67}%` }}
                      />
                    ))}
                  </div>

                  {/* 模拟河流 */}
                  <div className="absolute left-1/3 top-0 bottom-0 w-3 bg-ink-200/30 rounded-full blur-sm transform -skew-x-6" />

                  {/* 模拟山形 */}
                  <div className="absolute right-8 bottom-0 w-24 h-20 bg-jade-200/30 rounded-t-full" />
                  <div className="absolute right-16 bottom-0 w-16 h-14 bg-jade-200/20 rounded-t-full" />

                  {/* 点位标注 */}
                  {filteredSpots.map((spot, idx) => {
                    const positions = [
                      { left: '18%', top: '22%' },
                      { left: '58%', top: '35%' },
                      { left: '38%', top: '65%' },
                      { left: '72%', top: '50%' },
                      { left: '25%', top: '75%' },
                    ];
                    const pos = positions[idx % positions.length];
                    return (
                      <div
                        key={spot.id}
                        className="absolute z-10 flex flex-col items-center group/marker cursor-pointer"
                        style={{ left: pos.left, top: pos.top }}
                      >
                        {/* 定位针 */}
                        <div
                          className={`w-4 h-4 rounded-full border-2 border-white shadow-md ${
                            typeMapColor[spot.type]
                          }`}
                        />
                        {/* 名称标签 */}
                        <span className="mt-0.5 text-[10px] bg-white/90 px-1.5 py-0.5 rounded shadow-sm whitespace-nowrap text-ink-600 opacity-0 group-hover/marker:opacity-100 transition-opacity">
                          {spot.name}
                        </span>
                      </div>
                    );
                  })}

                  {/* 图例 */}
                  <div className="absolute bottom-3 left-3 right-3 bg-white/80 backdrop-blur-sm rounded-md p-2 text-xs">
                    <p className="text-ink-500 font-medium mb-1.5">图例</p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1">
                      {(['非遗工坊', '民俗体验基地', '非遗博物馆', '古镇景区'] as SpotType[]).map(
                        (type) => (
                          <div key={type} className="flex items-center gap-1">
                            <div
                              className={`w-2.5 h-2.5 rounded-full ${typeMapColor[type]}`}
                            />
                            <span className="text-ink-400">{type}</span>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}