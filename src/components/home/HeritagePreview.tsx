'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { mockHeritageItems } from '@/lib/mock-data';
import { truncateText } from '@/lib/utils';
import { HeritageLevel } from '@/lib/types';

const levelColorMap: Record<HeritageLevel, string> = {
  '国家级': 'bg-ink-500',
  '省级': 'bg-ink-400',
  '市级': 'bg-ink-300',
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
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

// 渐变色占位数组
const gradientPlaceholders = [
  'from-ink-300 to-ink-500',
  'from-ink-400 to-ink-600',
  'from-ink-200 to-ink-400',
  'from-ink-500 to-ink-700',
];

export default function HeritagePreview() {
  const items = mockHeritageItems.slice(0, 4);

  return (
    <section className="py-16 bg-parchment-50">
      <div className="page-container">
        {/* 标题 */}
        <div className="text-center mb-12">
          <h2 className="section-title ink-decoration inline-block">精选非遗项目</h2>
          <p className="section-subtitle mt-4">
            探索千年技艺，感受文化瑰宝的魅力
          </p>
        </div>

        {/* 卡片网格 */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {items.map((item, index) => (
            <motion.div key={item.id} variants={cardVariants}>
              <Link
                href={`/heritage/${item.id}`}
                className="chinese-card block overflow-hidden group h-full"
              >
                {/* 封面区域 - 渐变色占位 */}
                <div
                  className={`relative h-44 bg-gradient-to-br ${gradientPlaceholders[index % gradientPlaceholders.length]} flex items-center justify-center overflow-hidden`}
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

                  {/* 名称在图片区域 */}
                  <span className="relative z-10 text-white/60 font-cn-serif text-sm">
                    {item.category}
                  </span>
                </div>

                {/* 内容 */}
                <div className="p-4">
                  <h3 className="text-base font-cn-serif text-ink-700 mb-1.5 group-hover:text-ink-500 transition-colors duration-300 line-clamp-1">
                    {item.name}
                  </h3>

                  {/* 分类和地区 */}
                  <div className="flex items-center gap-2 text-xs text-ink-400 mb-2.5">
                    <span className="bg-ink-50 px-1.5 py-0.5 rounded">{item.category}</span>
                    <span>{item.region}</span>
                  </div>

                  {/* 摘要 */}
                  <p className="text-sm text-ink-400 leading-relaxed line-clamp-2">
                    {truncateText(item.summary, 60)}
                  </p>

                  {/* 底部数据 */}
                  <div className="mt-3 pt-3 border-t border-ink-100 flex items-center justify-between text-xs text-ink-400">
                    <span>{item.viewCount}次浏览</span>
                    <span>{item.collectCount}收藏</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* 查看更多 */}
        <div className="text-center mt-10">
          <Link href="/heritage" className="chinese-btn-secondary inline-block">
            查看全部非遗项目
          </Link>
        </div>
      </div>
    </section>
  );
}