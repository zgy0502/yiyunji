'use client';

import { useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Heart,
  MapPin,
  Clock,
  Star,
  Phone,
  Clock3,
  UtensilsCrossed,
  ShoppingCart,
  AlertTriangle,
} from 'lucide-react';
import { mockSpots } from '@/lib/mock-data';
import { SpotType } from '@/lib/types';
import { cn } from '@/lib/utils';

const typeColorMap: Record<SpotType, string> = {
  '非遗工坊': 'bg-cinnabar-100 text-cinnabar-600',
  '民俗体验基地': 'bg-jade-100 text-jade-600',
  '非遗博物馆': 'bg-ink-100 text-ink-600',
  '古镇景区': 'bg-rice-200 text-rice-700',
};

const gradientPlaceholders = [
  'from-cinnabar-200 to-cinnabar-500',
  'from-jade-200 to-jade-500',
  'from-ink-200 to-ink-500',
  'from-rice-300 to-rice-500',
  'from-ink-300 to-ink-600',
];

const renderStars = (rating: number) => {
  const full = Math.floor(rating);
  const stars = [];
  for (let i = 0; i < 5; i++) {
    stars.push(
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < full ? 'fill-rice-500 text-rice-500' : 'text-rice-300'
        }`}
      />
    );
  }
  return stars;
};

export default function SpotDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const [isCollected, setIsCollected] = useState(false);

  const spot = useMemo(
    () => mockSpots.find((s) => s.id === id) || null,
    [id]
  );

  if (!spot) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-parchment-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-ink-200 mb-6">
            <MapPin className="w-20 h-20 mx-auto" />
          </div>
          <h2 className="text-2xl font-cn-serif text-ink-500 mb-3">点位未找到</h2>
          <p className="text-ink-400 mb-6 max-w-md">
            抱歉，您访问的文旅点位不存在或已被移除。
          </p>
          <button
            onClick={() => router.push('/map')}
            className="chinese-btn-primary inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            返回文旅地图
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-parchment-50 to-white">
      {/* 图片区 - 渐变色 */}
      <div
        className={`relative h-56 md:h-72 bg-gradient-to-br ${
          gradientPlaceholders[parseInt(spot.id.slice(-1)) % gradientPlaceholders.length]
        } flex items-center justify-center overflow-hidden`}
      >
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/20 blur-xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-white/10 blur-xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 rounded-full bg-white/5 blur-2xl" />
        </div>

        {/* 返回按钮 */}
        <button
          onClick={() => router.back()}
          className="absolute top-4 left-4 z-20 bg-black/20 hover:bg-black/40 text-white rounded-full p-2 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* 类型标签 */}
        <span
          className={`absolute top-4 right-4 z-20 text-sm px-3 py-1 rounded-sm font-medium ${typeColorMap[spot.type]}`}
        >
          {spot.type}
        </span>

        <span className="relative z-10 text-white/30 font-cn-serif text-2xl md:text-3xl tracking-[0.3em]">
          {spot.type}
        </span>
      </div>

      {/* 主内容区 */}
      <div className="page-container -mt-10 relative z-20 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* 名称 + 地址 */}
          <div className="bg-white/90 backdrop-blur-sm rounded-lg border border-ink-100/60 p-6 shadow-sm mb-8">
            <h1 className="text-2xl md:text-3xl font-cn-serif text-ink-700 mb-3">
              {spot.name}
            </h1>
            <div className="flex items-start gap-1.5 text-sm text-ink-400">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{spot.address}</span>
            </div>
          </div>

          {/* 信息网格 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {/* 开放时间 */}
            <div className="bg-white/80 backdrop-blur-sm rounded-lg border border-ink-100/60 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-ink-400 mb-1.5">
                <Clock3 className="w-4 h-4" />
                <span className="text-xs">开放时间</span>
              </div>
              <p className="text-sm text-ink-700 font-medium">{spot.openingHours}</p>
            </div>

            {/* 电话 */}
            <div className="bg-white/80 backdrop-blur-sm rounded-lg border border-ink-100/60 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-ink-400 mb-1.5">
                <Phone className="w-4 h-4" />
                <span className="text-xs">联系电话</span>
              </div>
              <p className="text-sm text-ink-700 font-medium">{spot.phone}</p>
            </div>

            {/* 评分 */}
            <div className="bg-white/80 backdrop-blur-sm rounded-lg border border-ink-100/60 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-ink-400 mb-1.5">
                <Star className="w-4 h-4" />
                <span className="text-xs">评分</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="flex items-center gap-0.5">
                  {renderStars(spot.rating)}
                </div>
                <span className="text-sm text-ink-700 font-medium">{spot.rating}</span>
              </div>
            </div>

            {/* 适合时长 */}
            <div className="bg-white/80 backdrop-blur-sm rounded-lg border border-ink-100/60 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-ink-400 mb-1.5">
                <Clock className="w-4 h-4" />
                <span className="text-xs">适合时长</span>
              </div>
              <p className="text-sm text-ink-700 font-medium">{spot.suitableDuration}</p>
            </div>
          </div>

          {/* 描述区 */}
          <div className="bg-white/90 backdrop-blur-sm rounded-lg border border-ink-100/60 p-6 shadow-sm mb-8">
            <h3 className="text-base font-cn-serif text-ink-700 mb-3 ink-decoration inline-block">
              点位介绍
            </h3>
            <p className="text-sm text-ink-600 leading-relaxed mt-3">{spot.description}</p>
          </div>

          {/* 体验项目列表（带价格） */}
          <div className="bg-white/90 backdrop-blur-sm rounded-lg border border-ink-100/60 p-6 shadow-sm mb-8">
            <h3 className="text-base font-cn-serif text-ink-700 mb-4 ink-decoration inline-block">
              体验项目
            </h3>
            <div className="space-y-3">
              {spot.experienceItems.map((item, idx) => {
                // 提取价格部分（括号中的价格）
                const priceMatch = item.match(/（(.*?)）/);
                const price = priceMatch ? priceMatch[1] : '';
                const name = priceMatch ? item.replace(/（.*?）/, '') : item;

                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.08 }}
                    className="flex items-center justify-between py-2.5 px-3 rounded-md bg-parchment-50 border border-ink-100/40"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-ink-500 text-white text-xs flex items-center justify-center font-medium">
                        {idx + 1}
                      </span>
                      <span className="text-sm text-ink-600">{name}</span>
                    </div>
                    {price && (
                      <span className="text-sm text-cinnabar-500 font-medium whitespace-nowrap">
                        {price}
                      </span>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* 避坑指南 */}
          <div className="bg-parchment-100 border border-parchment-300 rounded-lg p-5 mb-8 shadow-sm">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-cinnabar-500 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-cn-serif text-ink-700 mb-1.5">避坑指南</h3>
                <p className="text-sm text-ink-500 leading-relaxed">{spot.tips}</p>
              </div>
            </div>
          </div>

          {/* 周边美食 */}
          {spot.nearbyFood.length > 0 && (
            <div className="bg-white/90 backdrop-blur-sm rounded-lg border border-ink-100/60 p-6 shadow-sm mb-8">
              <h3 className="text-base font-cn-serif text-ink-700 mb-4 ink-decoration inline-block">
                周边美食
              </h3>
              <div className="flex flex-wrap gap-2">
                {spot.nearbyFood.map((food) => (
                  <span
                    key={food}
                    className="inline-flex items-center gap-1 bg-cinnabar-50 text-cinnabar-600 text-xs px-3 py-1.5 rounded-full"
                  >
                    <UtensilsCrossed className="w-3 h-3" />
                    {food}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* 预约渠道 + 收藏按钮 */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-white/90 backdrop-blur-sm rounded-lg border border-ink-100/60 p-6 shadow-sm mb-8">
            <div className="flex-1">
              <span className="text-xs text-ink-400 block mb-1">预约渠道</span>
              <p className="text-sm text-ink-600 font-medium flex items-center gap-1.5">
                <ShoppingCart className="w-4 h-4 text-ink-400" />
                {spot.bookingChannel}
              </p>
            </div>

            <button
              onClick={() => setIsCollected(!isCollected)}
              className={cn(
                'flex items-center gap-1.5 px-5 py-2.5 rounded-md text-sm font-medium transition-all',
                isCollected
                  ? 'bg-cinnabar-50 border border-cinnabar-200 text-cinnabar-500'
                  : 'chinese-btn-primary'
              )}
            >
              <Heart
                className={cn('w-4 h-4', isCollected && 'fill-cinnabar-500')}
              />
              <span>{isCollected ? '已收藏' : '收藏'}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}