'use client';

import { BookOpen, Map, Store } from 'lucide-react';
import { motion } from 'framer-motion';

const valueCards = [
  {
    icon: BookOpen,
    title: '资料零散？',
    description: '一站式百科',
    detail: '汇聚全国非遗项目信息，从技艺溯源到传承现状，构建完整的非遗知识图谱。',
  },
  {
    icon: Map,
    title: '路线难找？',
    description: '智能规划',
    detail: '根据您的兴趣和位置，智能推荐非遗体验路线，一键规划文旅行程。',
  },
  {
    icon: Store,
    title: '手作难买？',
    description: '直连匠人',
    detail: '直接对接非遗匠人店铺，每一件手作都承载着匠心与故事，源头直购更放心。',
  },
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
    transition: { duration: 0.6, ease: 'easeOut' as const },
  },
};

export default function ValueProps() {
  return (
    <section className="py-16 bg-gradient-to-b from-parchment-50 to-white">
      <div className="page-container">
        {/* 标题 */}
        <div className="text-center mb-12">
          <h2 className="section-title ink-decoration inline-block">为什么是遗韵集？</h2>
          <p className="section-subtitle mt-4">
            三大核心价值，让非遗触手可及
          </p>
        </div>

        {/* 卡片网格 */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {valueCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="chinese-card p-8 text-center group hover:-translate-y-1"
              >
                {/* 图标 */}
                <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-ink-50 flex items-center justify-center group-hover:bg-ink-100 transition-colors duration-300">
                  <Icon className="w-8 h-8 text-ink-500" />
                </div>

                {/* 标题 */}
                <h3 className="text-lg font-cn-serif text-ink-700 mb-1">
                  {card.title}
                </h3>

                {/* 描述 - 醒目 */}
                <p className="text-xl font-semibold text-cinnabar-500 mb-3">
                  {card.description}
                </p>

                {/* 详情 */}
                <p className="text-sm text-ink-400 leading-relaxed">
                  {card.detail}
                </p>

                {/* 底部装饰线 */}
                <div className="w-12 h-0.5 bg-ink-200 mx-auto mt-5 rounded-full group-hover:w-20 transition-all duration-300" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}