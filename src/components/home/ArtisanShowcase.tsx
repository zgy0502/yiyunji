'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { featuredArtisans } from '@/lib/mock-data';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
};

export default function ArtisanShowcase() {
  const artisans = featuredArtisans;

  return (
    <section className="py-16 bg-white">
      <div className="page-container">
        {/* 标题 */}
        <div className="text-center mb-12">
          <h2 className="section-title ink-decoration inline-block">入驻匠人</h2>
          <p className="section-subtitle mt-4">
            遇见坚守传统的手艺人，感受匠心温度
          </p>
        </div>

        {/* 匠人卡片网格 */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {artisans.map((artisan) => (
            <motion.div key={artisan.id} variants={cardVariants}>
              <Link
                href={`/shop`}
                className="chinese-card flex flex-col items-center p-6 text-center group hover:-translate-y-1 block"
              >
                {/* 圆形头像 */}
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-ink-200 to-ink-400 flex items-center justify-center mb-4 group-hover:ring-2 group-hover:ring-ink-300 transition-all duration-300">
                  <span className="text-ink-600 font-cn-serif text-lg">
                    {artisan.name.charAt(0)}
                  </span>
                </div>

                {/* 匠人姓名 */}
                <h3 className="text-base font-cn-serif text-ink-700 mb-0.5 group-hover:text-ink-500 transition-colors duration-300">
                  {artisan.name}
                </h3>

                {/* 店铺名 */}
                <p className="text-xs text-ink-400 mb-2">
                  {artisan.shopName}
                </p>

                {/* 手艺描述 */}
                <p className="text-xs text-ink-500 leading-relaxed line-clamp-2 mb-3">
                  {artisan.craft.length > 50
                    ? artisan.craft.slice(0, 50) + '...'
                    : artisan.craft}
                </p>

                {/* 地区 */}
                <div className="flex items-center gap-1 text-xs text-ink-400 mt-auto">
                  <MapPin className="w-3 h-3" />
                  <span>{artisan.region}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* 查看更多 */}
        <div className="text-center mt-10">
          <Link href="/shop" className="chinese-btn-secondary inline-block">
            探索更多匠人
          </Link>
        </div>
      </div>
    </section>
  );
}