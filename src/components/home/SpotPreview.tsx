'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, Clock, Star } from 'lucide-react';
import { mockSpots } from '@/lib/mock-data';
import { SpotType } from '@/lib/types';

const typeColorMap: Record<SpotType, string> = {
  '非遗工坊': 'bg-cinnabar-100 text-cinnabar-600',
  '民俗体验基地': 'bg-jade-100 text-jade-600',
  '非遗博物馆': 'bg-ink-100 text-ink-600',
  '古镇景区': 'bg-rice-200 text-rice-700',
};

const gradientPlaceholders = [
  'from-cinnabar-200 to-cinnabar-400',
  'from-jade-200 to-jade-400',
  'from-ink-200 to-ink-400',
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
};

export default function SpotPreview() {
  const spots = mockSpots.slice(0, 3);

  const renderStars = (rating: number) => {
    const full = Math.floor(rating);
    const hasHalf = rating - full >= 0.5;
    const stars = [];
    for (let i = 0; i < 5; i++) {
      if (i < full) {
        stars.push(
          <Star key={i} className="w-3.5 h-3.5 fill-rice-500 text-rice-500" />
        );
      } else if (i === full && hasHalf) {
        stars.push(
          <Star key={i} className="w-3.5 h-3.5 text-rice-300" />
        );
      } else {
        stars.push(
          <Star key={i} className="w-3.5 h-3.5 text-rice-300" />
        );
      }
    }
    return stars;
  };

  return (
    <section className="py-16 bg-white">
      <div className="page-container">
        {/* 标题 */}
        <div className="text-center mb-12">
          <h2 className="section-title ink-decoration inline-block">热门文旅点位</h2>
          <p className="section-subtitle mt-4">
            发现身边的非遗体验地，开启一段文化之旅
          </p>
        </div>

        {/* 卡片网格 */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {spots.map((spot, index) => (
            <motion.div key={spot.id} variants={cardVariants}>
              <Link
                href={`/map`}
                className="chinese-card block overflow-hidden group h-full"
              >
                {/* 封面区域 */}
                <div
                  className={`relative h-40 bg-gradient-to-br ${gradientPlaceholders[index]} flex items-center justify-center`}
                >
                  {/* 装饰 */}
                  <div className="absolute inset-0 opacity-15">
                    <div className="absolute top-0 right-0 w-20 h-20 rounded-full bg-white/30 blur-sm" />
                    <div className="absolute bottom-0 left-0 w-12 h-12 rounded-full bg-white/20 blur-sm" />
                  </div>

                  {/* 类型标签 */}
                  <span
                    className={`absolute top-3 left-3 z-10 text-xs px-2.5 py-0.5 rounded-sm font-medium ${
                      typeColorMap[spot.type]
                    }`}
                  >
                    {spot.type}
                  </span>

                  <span className="relative z-10 text-white/50 font-cn-serif text-sm">
                    {spot.type}
                  </span>
                </div>

                {/* 内容 */}
                <div className="p-4">
                  <h3 className="text-base font-cn-serif text-ink-700 mb-2 group-hover:text-ink-500 transition-colors duration-300 line-clamp-1">
                    {spot.name}
                  </h3>

                  {/* 地址 */}
                  <div className="flex items-start gap-1.5 text-xs text-ink-400 mb-2">
                    <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    <span className="line-clamp-1">{spot.address}</span>
                  </div>

                  {/* 评分 */}
                  <div className="flex items-center gap-1.5 mb-2">
                    <div className="flex items-center gap-0.5">
                      {renderStars(spot.rating)}
                    </div>
                    <span className="text-xs text-ink-500 font-medium">{spot.rating}</span>
                  </div>

                  {/* 适合时长 */}
                  <div className="flex items-center gap-1.5 text-xs text-ink-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{spot.suitableDuration}</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* 查看更多 */}
        <div className="text-center mt-10">
          <Link href="/map" className="chinese-btn-secondary inline-block">
            查看全部点位
          </Link>
        </div>
      </div>
    </section>
  );
}