'use client';

import { useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Heart,
  Share2,
  Bot,
  Eye,
  Lock,
  ChevronRight,
  MapPin,
  ShoppingBag,
  Calendar,
} from 'lucide-react';
import { mockHeritageItems } from '@/lib/mock-data';
import { HeritageLevel } from '@/lib/types';
import { cn } from '@/lib/utils';

const levelColorMap: Record<HeritageLevel, string> = {
  '国家级': 'bg-ink-500',
  '省级': 'bg-ink-400',
  '市级': 'bg-ink-300',
};

const tabLabels = ['概述', '历史渊源', '传承脉络', '工艺流程', '传承人'];

const gradientPlaceholders = [
  'from-ink-200 to-ink-500',
  'from-cinnabar-200 to-cinnabar-500',
  'from-jade-200 to-jade-500',
  'from-ink-300 to-ink-600',
  'from-rice-300 to-rice-500',
];

export default function HeritageDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const [activeTab, setActiveTab] = useState(0);
  const [isCollected, setIsCollected] = useState(false);

  const item = useMemo(
    () => mockHeritageItems.find((h) => h.id === id) || null,
    [id]
  );

  if (!item) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-parchment-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-ink-200 mb-6">
            <Eye className="w-20 h-20 mx-auto" />
          </div>
          <h2 className="text-2xl font-cn-serif text-ink-500 mb-3">非遗项目未找到</h2>
          <p className="text-ink-400 mb-6 max-w-md">
            抱歉，您访问的非遗项目不存在或已被移除。
          </p>
          <button
            onClick={() => router.push('/heritage')}
            className="chinese-btn-primary inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            返回非遗百科
          </button>
        </div>
      </div>
    );
  }

  const tabContent = [item.description, item.originHistory, item.inheritanceContext];

  return (
    <div className="min-h-screen bg-gradient-to-b from-parchment-50 to-white">
      {/* 顶部渐变色大图区域 */}
      <div
        className={`relative h-56 md:h-72 bg-gradient-to-br ${
          gradientPlaceholders[parseInt(item.id.slice(-1)) % gradientPlaceholders.length]
        } flex items-center justify-center overflow-hidden`}
      >
        {/* 装饰水墨元素 */}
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

        {/* 级别标签 */}
        <span
          className={`absolute top-4 right-4 z-20 ${levelColorMap[item.level]} text-white text-sm px-3 py-1 rounded-sm font-medium`}
        >
          {item.level}
        </span>

        {/* 居中装饰文字 */}
        <span className="relative z-10 text-white/30 font-cn-serif text-2xl md:text-3xl tracking-[0.3em]">
          {item.category}
        </span>
      </div>

      {/* 主内容区 */}
      <div className="page-container -mt-10 relative z-20 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* 基本信息区 */}
          <div className="bg-white/90 backdrop-blur-sm rounded-lg border border-ink-100/60 p-6 shadow-sm mb-8">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              {/* 分类标签 */}
              <span className="bg-ink-50 text-ink-500 text-xs px-2.5 py-1 rounded-sm font-medium">
                {item.category}
              </span>
              {/* 地区 */}
              <span className="text-ink-400 text-sm flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {item.region}
              </span>
              {/* 收藏 + 浏览 */}
              <span className="text-ink-400 text-sm flex items-center gap-1 ml-auto">
                <Eye className="w-3.5 h-3.5" />
                {item.viewCount}
              </span>
              <span className="text-ink-400 text-sm flex items-center gap-1">
                <Heart className="w-3.5 h-3.5" />
                {item.collectCount}
              </span>
            </div>

            {/* 名称 */}
            <h1 className="text-2xl md:text-3xl font-cn-serif text-ink-700 mb-3">
              {item.name}
            </h1>

            {/* 摘要 */}
            <p className="text-ink-400 text-sm leading-relaxed">{item.summary}</p>
          </div>

          {/* Tab 切换 */}
          <div className="bg-white/90 backdrop-blur-sm rounded-lg border border-ink-100/60 shadow-sm mb-8 overflow-hidden">
            <div className="flex border-b border-ink-100 overflow-x-auto scrollbar-hide">
              {tabLabels.map((label, idx) => (
                <button
                  key={label}
                  onClick={() => setActiveTab(idx)}
                  className={cn(
                    'px-4 md:px-6 py-3 text-sm font-medium whitespace-nowrap transition-all relative',
                    activeTab === idx
                      ? 'text-ink-600'
                      : 'text-ink-400 hover:text-ink-500'
                  )}
                >
                  {label}
                  {activeTab === idx && (
                    <motion.div
                      layoutId="tab-indicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-ink-500"
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Tab 0-2: 概述 / 历史渊源 / 传承脉络 */}
                  {activeTab < 3 && (
                    <p className="text-ink-600 text-sm leading-relaxed whitespace-pre-line">
                      {tabContent[activeTab]}
                    </p>
                  )}

                  {/* Tab 3: 工艺流程 */}
                  {activeTab === 3 && (
                    <div className="space-y-4">
                      {item.processSteps.map((step) => (
                        <motion.div
                          key={step.step}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: step.step * 0.1 }}
                          className="flex gap-4 p-4 rounded-lg bg-parchment-50 border border-ink-100/40"
                        >
                          {/* 步骤编号 */}
                          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-ink-500 text-white flex items-center justify-center text-sm font-bold font-cn-serif">
                            {String(step.step).padStart(2, '0')}
                          </div>

                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-cn-serif text-ink-700 mb-1">
                              {step.title}
                            </h4>
                            <p className="text-xs text-ink-400 leading-relaxed">
                              {step.description}
                            </p>
                          </div>

                          {/* 图片占位 */}
                          <div className="flex-shrink-0 w-16 h-16 rounded-md bg-gradient-to-br from-ink-200 to-ink-400 flex items-center justify-center">
                            <span className="text-white/40 text-xs">图</span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {/* Tab 4: 传承人 */}
                  {activeTab === 4 && (
                    <div className="space-y-4">
                      {item.inheritors.length > 0 ? (
                        item.inheritors.map((inheritor) => (
                          <motion.div
                            key={inheritor.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className="flex gap-4 p-4 rounded-lg bg-parchment-50 border border-ink-100/40"
                          >
                            {/* 头像占位（首字） */}
                            <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-ink-300 to-ink-500 flex items-center justify-center text-white text-xl font-cn-serif">
                              {inheritor.name.charAt(0)}
                            </div>

                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm font-cn-serif text-ink-700 mb-0.5">
                                {inheritor.name}
                              </h4>
                              <p className="text-xs text-cinnabar-500 mb-2">
                                {inheritor.title}
                              </p>
                              <p className="text-xs text-ink-400 leading-relaxed">
                                {inheritor.bio}
                              </p>
                            </div>
                          </motion.div>
                        ))
                      ) : (
                        <p className="text-ink-400 text-sm">暂无传承人信息</p>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* 关联信息 */}
          <div className="bg-white/90 backdrop-blur-sm rounded-lg border border-ink-100/60 p-6 shadow-sm mb-8">
            <h3 className="text-base font-cn-serif text-ink-700 mb-4 ink-decoration inline-block">
              关联信息
            </h3>

            {/* 关联节庆 */}
            {item.relatedFestivals.length > 0 && (
              <div className="mb-4">
                <span className="text-xs text-ink-400 block mb-2">关联节庆</span>
                <div className="flex flex-wrap gap-2">
                  {item.relatedFestivals.map((festival) => (
                    <span
                      key={festival}
                      className="inline-flex items-center gap-1 bg-cinnabar-50 text-cinnabar-600 text-xs px-2.5 py-1 rounded-sm"
                    >
                      <Calendar className="w-3 h-3" />
                      {festival}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* 关联文旅点位 */}
            {item.relatedSpots.length > 0 && (
              <div className="mb-4">
                <span className="text-xs text-ink-400 block mb-2">文旅点位</span>
                <div className="flex flex-wrap gap-2">
                  {item.relatedSpots.map((spot) => (
                    <Link
                      key={spot}
                      href="/map"
                      className="inline-flex items-center gap-1 bg-jade-50 text-jade-600 text-xs px-2.5 py-1 rounded-sm hover:bg-jade-100 transition-colors"
                    >
                      <MapPin className="w-3 h-3" />
                      {spot}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* 关联文创产品 */}
            {item.relatedProducts.length > 0 && (
              <div>
                <span className="text-xs text-ink-400 block mb-2">文创产品</span>
                <div className="flex flex-wrap gap-2">
                  {item.relatedProducts.map((product) => (
                    <Link
                      key={product}
                      href="/shop"
                      className="inline-flex items-center gap-1 bg-rice-100 text-rice-700 text-xs px-2.5 py-1 rounded-sm hover:bg-rice-200 transition-colors"
                    >
                      <ShoppingBag className="w-3 h-3" />
                      {product}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 会员内容提示 */}
          {item.isPremium && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-ink-500 to-ink-600 text-white rounded-lg p-5 mb-8 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <Lock className="w-6 h-6 text-ink-200" />
                <div>
                  <p className="text-sm font-medium mb-0.5">高清资料需开通会员</p>
                  <p className="text-xs text-ink-200">
                    开通会员即可查看完整高清图片、详细工艺流程视频等独家内容
                  </p>
                </div>
                <Link
                  href="/member"
                  className="ml-auto bg-white text-ink-600 text-xs px-4 py-2 rounded-md font-medium hover:bg-ink-50 transition-colors flex-shrink-0"
                >
                  开通会员
                </Link>
              </div>
            </motion.div>
          )}

          {/* 底部操作栏 */}
          <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/90 backdrop-blur-md border-t border-ink-100/60 p-3 md:static md:bg-transparent md:border-t-0 md:p-0">
            <div className="page-container flex items-center gap-3">
              {/* 收藏按钮 */}
              <button
                onClick={() => setIsCollected(!isCollected)}
                className={cn(
                  'flex items-center gap-1.5 px-4 py-2 rounded-md text-sm transition-all border',
                  isCollected
                    ? 'bg-cinnabar-50 border-cinnabar-200 text-cinnabar-500'
                    : 'border-ink-200 text-ink-500 hover:bg-ink-50'
                )}
              >
                <Heart
                  className={cn('w-4 h-4', isCollected && 'fill-cinnabar-500')}
                />
                <span>{isCollected ? '已收藏' : '收藏'}</span>
              </button>

              {/* 分享按钮 */}
              <button className="flex items-center gap-1.5 px-4 py-2 rounded-md text-sm border border-ink-200 text-ink-500 hover:bg-ink-50 transition-all">
                <Share2 className="w-4 h-4" />
                <span>分享</span>
              </button>

              {/* AI生成科普文案 */}
              <button className="flex items-center gap-1.5 px-4 py-2 rounded-md text-sm bg-jade-500 text-white hover:bg-jade-600 transition-all ml-auto">
                <Bot className="w-4 h-4" />
                <span>AI生成科普文案</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}