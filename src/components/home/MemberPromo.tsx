'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Sparkles, Shield, Download, Map, Headphones } from 'lucide-react';

const benefits = [
  {
    icon: Download,
    text: '高清素材无限制下载',
  },
  {
    icon: Map,
    text: 'AI定制旅行报告完整版',
  },
  {
    icon: Shield,
    text: '全站无广告体验',
  },
  {
    icon: Sparkles,
    text: '匠人独家工艺视频',
  },
  {
    icon: Headphones,
    text: '线下体验活动折扣优惠',
  },
  {
    icon: Check,
    text: '数字素材每月免费领',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: 'easeOut' as const },
  },
};

export default function MemberPromo() {
  return (
    <section className="py-16 bg-gradient-to-br from-ink-700 via-ink-600 to-ink-700 relative overflow-hidden">
      {/* 装饰性背景元素 */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-cinnabar-500 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-rice-200 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-white/5 blur-3xl" />
      </div>

      <div className="page-container relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* 左侧：标题和权益列表 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* 徽章 */}
              <div className="inline-flex items-center gap-1.5 bg-cinnabar-500/20 text-cinnabar-300 text-xs px-3 py-1 rounded-full mb-4 border border-cinnabar-500/30">
                <Sparkles className="w-3.5 h-3.5" />
                <span>会员专享</span>
              </div>

              <h2 className="text-2xl md:text-3xl lg:text-4xl font-cn-serif text-white mb-3">
                解锁更多非遗精彩
              </h2>
              <p className="text-ink-200 text-sm md:text-base mb-6 max-w-md">
                成为遗韵集会员，深度探索非遗文化，享受专属权益与优质服务
              </p>

              {/* 权益列表 */}
              <motion.ul
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-2.5"
              >
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon;
                  return (
                    <motion.li
                      key={index}
                      variants={itemVariants}
                      className="flex items-center gap-3 text-ink-100 text-sm"
                    >
                      <span className="w-6 h-6 rounded-full bg-cinnabar-500/20 flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5 text-cinnabar-400" />
                      </span>
                      {benefit.text}
                    </motion.li>
                  );
                })}
              </motion.ul>
            </motion.div>

            {/* 右侧：CTA区域 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col items-center lg:items-start"
            >
              {/* 价格卡片 */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 md:p-8 w-full max-w-sm border border-white/10">
                <div className="text-center lg:text-left">
                  <span className="text-xs text-ink-300 uppercase tracking-wider">月度会员</span>
                  <div className="flex items-baseline justify-center lg:justify-start gap-1 mt-2">
                    <span className="text-3xl font-bold text-white">¥26.9</span>
                    <span className="text-ink-300 text-sm">/月</span>
                  </div>

                  <p className="text-xs text-ink-400 mt-2">
                    年卡仅 ¥148/年（省¥174.8）
                  </p>
                </div>

                <div className="mt-6 space-y-3">
                  <Link
                    href="/member"
                    className="block w-full bg-cinnabar-500 hover:bg-cinnabar-600 text-white text-center py-3 rounded-md font-medium transition-all duration-200 shadow-lg shadow-cinnabar-500/25"
                  >
                    立即开通会员
                  </Link>
                  <Link
                    href="/member"
                    className="block w-full border border-white/20 hover:border-white/40 text-white/80 hover:text-white text-center py-2.5 rounded-md text-sm transition-all duration-200"
                  >
                    了解更多
                  </Link>
                </div>
              </div>

              {/* 信誉保障 */}
              <div className="flex items-center gap-4 mt-4 text-xs text-ink-400">
                <span className="flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  随时取消
                </span>
                <span className="flex items-center gap-1">
                  <Check className="w-3 h-3" />
                  7天无理由
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}