'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Ticket } from 'lucide-react';
import { mockActivities } from '@/lib/mock-data';
import { formatDate } from '@/lib/utils';

const typeColorMap: Record<string, string> = {
  '庙会': 'bg-cinnabar-100 text-cinnabar-600',
  '戏曲展演': 'bg-ink-100 text-ink-600',
  '手工市集': 'bg-jade-100 text-jade-600',
  '非遗研学营': 'bg-rice-200 text-rice-700',
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
};

function getMonthDay(dateStr: string) {
  const date = new Date(dateStr);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return { month, day };
}

export default function ActivityPreview() {
  const activities = mockActivities.slice(0, 3);

  return (
    <section className="py-16 bg-parchment-50">
      <div className="page-container">
        {/* 标题 */}
        <div className="text-center mb-12">
          <h2 className="section-title ink-decoration inline-block">当期民俗活动</h2>
          <p className="section-subtitle mt-4">
            参与传统文化活动，亲身体验非遗魅力
          </p>
        </div>

        {/* 活动列表 */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="space-y-5"
        >
          {activities.map((activity) => {
            const { month, day } = getMonthDay(activity.date);
            return (
              <motion.div key={activity.id} variants={cardVariants}>
                <Link
                  href={activity.registrationLink || '#'}
                  className="chinese-card flex items-stretch overflow-hidden group hover:-translate-y-0.5"
                >
                  {/* 日期卡片 */}
                  <div className="shrink-0 w-20 md:w-24 bg-ink-500 flex flex-col items-center justify-center text-white py-4">
                    <span className="text-xs font-medium uppercase tracking-wider">
                      {month}月
                    </span>
                    <span className="text-2xl md:text-3xl font-cn-serif font-bold leading-tight">
                      {day}
                    </span>
                  </div>

                  {/* 活动信息 */}
                  <div className="flex-1 p-4 md:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      {/* 类型标签 */}
                      <span
                        className={`inline-block text-xs px-2 py-0.5 rounded-sm font-medium mb-2 ${
                          typeColorMap[activity.type] || 'bg-ink-100 text-ink-600'
                        }`}
                      >
                        {activity.type}
                      </span>

                      <h3 className="text-base md:text-lg font-cn-serif text-ink-700 group-hover:text-ink-500 transition-colors duration-300 line-clamp-1">
                        {activity.name}
                      </h3>

                      <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs text-ink-400">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {activity.region}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {formatDate(activity.date)} - {formatDate(activity.endDate)}
                        </span>
                      </div>

                      <p className="text-sm text-ink-400 mt-2 line-clamp-1 leading-relaxed">
                        {activity.description}
                      </p>
                    </div>

                    {/* 票价和箭头 */}
                    <div className="shrink-0 flex md:flex-col items-center md:items-end gap-2 md:gap-1">
                      <span className="flex items-center gap-1 text-xs text-cinnabar-500 font-medium">
                        <Ticket className="w-3.5 h-3.5" />
                        {activity.ticketPrice}
                      </span>
                      <span className="text-ink-300 group-hover:text-ink-500 group-hover:translate-x-1 transition-all duration-300">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* 查看更多 */}
        <div className="text-center mt-10">
          <Link href="/map" className="chinese-btn-secondary inline-block">
            查看全部活动
          </Link>
        </div>
      </div>
    </section>
  );
}