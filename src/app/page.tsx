'use client';

import { motion } from 'framer-motion';
import HeroBanner from '@/components/home/HeroBanner';
import ValueProps from '@/components/home/ValueProps';
import QuickEntries from '@/components/home/QuickEntries';
import HeritagePreview from '@/components/home/HeritagePreview';
import SpotPreview from '@/components/home/SpotPreview';
import ActivityPreview from '@/components/home/ActivityPreview';
import ArtisanShowcase from '@/components/home/ArtisanShowcase';
import MemberPromo from '@/components/home/MemberPromo';
import UGCShowcase from '@/components/home/UGCShowcase';

const dividerVariants = {
  hidden: { opacity: 0, scaleX: 0 },
  visible: {
    opacity: 1,
    scaleX: 1,
    transition: { duration: 0.6, ease: 'easeOut' as const },
  },
};

function SectionDivider() {
  return (
    <motion.div
      variants={dividerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="chinese-divider"
    >
      <span className="chinese-divider-text">◆</span>
    </motion.div>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Banner - 全屏轮播 */}
      <HeroBanner />

      {/* 平台价值简介 */}
      <ValueProps />

      <SectionDivider />

      {/* 快速入口 */}
      <QuickEntries />

      <SectionDivider />

      {/* 精选非遗项目 */}
      <HeritagePreview />

      <SectionDivider />

      {/* 热门文旅点位 */}
      <SpotPreview />

      <SectionDivider />

      {/* 民俗活动预告 */}
      <ActivityPreview />

      <SectionDivider />

      {/* 入驻匠人展示 */}
      <ArtisanShowcase />

      <SectionDivider />

      {/* 会员权益引导 */}
      <MemberPromo />

      <SectionDivider />

      {/* 用户UGC分享 */}
      <UGCShowcase />
    </main>
  );
}