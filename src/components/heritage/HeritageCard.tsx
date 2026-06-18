'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Eye, Heart, Lock } from 'lucide-react';
import { HeritageItem, HeritageLevel } from '@/lib/types';
import { truncateText } from '@/lib/utils';

const levelColorMap: Record<HeritageLevel, string> = {
  '国家级': 'bg-ink-500',
  '省级': 'bg-ink-400',
  '市级': 'bg-ink-300',
};

const gradientPlaceholders = [
  'from-ink-300 to-ink-500',
  'from-cinnabar-200 to-cinnabar-400',
  'from-jade-200 to-jade-400',
  'from-ink-400 to-ink-600',
  'from-rice-300 to-rice-500',
  'from-ink-200 to-ink-400',
];

interface HeritageCardProps {
  item: HeritageItem;
  index?: number;
}

export default function HeritageCard({ item, index = 0 }: HeritageCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
    >
      <Link
        href={`/heritage/${item.id}`}
        className="chinese-card block overflow-hidden group h-full"
      >
        {/* 封面区域 - 渐变色占位 */}
        <div
          className={`relative h-40 bg-gradient-to-br ${
            gradientPlaceholders[index % gradientPlaceholders.length]
          } flex items-center justify-center overflow-hidden`}
        >
          {/* 装饰性水墨元素 */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-white/20" />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-white/10" />
          </div>

          {/* 级别标签 */}
          <span
            className={`absolute top-3 left-3 z-10 ${levelColorMap[item.level]} text-white text-xs px-2.5 py-0.5 rounded-sm font-medium`}
          >
            {item.level}
          </span>

          {/* 会员锁 */}
          {item.isPremium && (
            <span className="absolute top-3 right-3 z-10 bg-rice-500/90 text-white text-xs px-2 py-0.5 rounded-sm flex items-center gap-1">
              <Lock className="w-3 h-3" />
              会员
            </span>
          )}

          {/* 分类文字装饰 */}
          <span className="relative z-10 text-white/50 font-cn-serif text-sm tracking-wide">
            {item.category}
          </span>
        </div>

        {/* 内容区域 */}
        <div className="p-4">
          {/* 名称 */}
          <h3 className="text-base font-cn-serif text-ink-700 mb-1.5 group-hover:text-ink-500 transition-colors duration-300 line-clamp-1">
            {item.name}
          </h3>

          {/* 分类+地区标签 */}
          <div className="flex items-center gap-2 text-xs text-ink-400 mb-2.5">
            <span className="bg-ink-50 px-1.5 py-0.5 rounded">{item.category}</span>
            <span>{item.region}</span>
          </div>

          {/* 摘要截断 */}
          <p className="text-sm text-ink-400 leading-relaxed line-clamp-2">
            {truncateText(item.summary, 60)}
          </p>

          {/* 底部数据 */}
          <div className="mt-3 pt-3 border-t border-ink-100 flex items-center justify-between text-xs text-ink-400">
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              {item.viewCount}
            </span>
            <span className="flex items-center gap-1">
              <Heart className="w-3.5 h-3.5" />
              {item.collectCount}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}