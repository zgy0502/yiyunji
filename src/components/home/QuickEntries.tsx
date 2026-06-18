'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { BookOpen, Map, Store, Bot } from 'lucide-react';
import { quickEntries } from '@/lib/mock-data';

const iconMap: Record<string, React.ElementType> = {
  'book-open': BookOpen,
  'map': Map,
  'store': Store,
  'bot': Bot,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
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

export default function QuickEntries() {
  return (
    <section className="py-12 bg-white">
      <div className="page-container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
        >
          {quickEntries.map((entry) => {
            const Icon = iconMap[entry.icon] || BookOpen;
            return (
              <motion.div key={entry.title} variants={cardVariants}>
                <Link
                  href={entry.link}
                  className="chinese-card flex flex-col items-center p-6 md:p-8 group hover:-translate-y-1 cursor-pointer block"
                >
                  {/* 图标 */}
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-ink-50 flex items-center justify-center group-hover:bg-ink-100 group-hover:scale-110 transition-all duration-300 mb-4">
                    <Icon className="w-7 h-7 md:w-8 md:h-8 text-ink-500" />
                  </div>

                  {/* 标题 */}
                  <h3 className="text-base md:text-lg font-cn-serif text-ink-700 mb-1.5 group-hover:text-ink-500 transition-colors duration-300">
                    {entry.title}
                  </h3>

                  {/* 描述 */}
                  <p className="text-xs md:text-sm text-ink-400 text-center leading-relaxed">
                    {entry.description}
                  </p>

                  {/* hover 箭头 */}
                  <span className="mt-3 text-ink-300 group-hover:text-ink-500 group-hover:translate-x-1 transition-all duration-300">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}