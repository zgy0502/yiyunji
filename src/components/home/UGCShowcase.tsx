'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, ImageIcon } from 'lucide-react';
import { mockUGCPosts } from '@/lib/mock-data';
import { truncateText } from '@/lib/utils';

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

const gradientPlaceholders = [
  'from-ink-200 to-ink-400',
  'from-cinnabar-200 to-cinnabar-400',
  'from-jade-200 to-jade-400',
];

export default function UGCShowcase() {
  const posts = mockUGCPosts.slice(0, 3);

  return (
    <section className="py-16 bg-white">
      <div className="page-container">
        {/* 标题 */}
        <div className="text-center mb-12">
          <h2 className="section-title ink-decoration inline-block">旅友打卡分享</h2>
          <p className="section-subtitle mt-4">
            看看其他旅行者的非遗体验故事
          </p>
        </div>

        {/* 帖子网格 */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {posts.map((post, index) => (
            <motion.div key={post.id} variants={cardVariants}>
              <div className="chinese-card overflow-hidden h-full flex flex-col">
                {/* 图片区 */}
                <div
                  className={`relative h-40 bg-gradient-to-br ${gradientPlaceholders[index]} flex items-center justify-center`}
                >
                  {/* 装饰 */}
                  <div className="absolute inset-0 opacity-15">
                    <div className="absolute top-2 right-2 w-16 h-16 rounded-full bg-white/30 blur-sm" />
                    <div className="absolute bottom-2 left-2 w-10 h-10 rounded-full bg-white/20 blur-sm" />
                  </div>

                  {/* 图片数量 */}
                  <div className="relative z-10 flex items-center gap-1 text-white/50">
                    <ImageIcon className="w-5 h-5" />
                    <span className="text-sm font-medium">{post.images.length}</span>
                  </div>
                </div>

                {/* 内容区域 */}
                <div className="p-4 flex-1 flex flex-col">
                  {/* 用户信息 */}
                  <div className="flex items-center gap-2.5 mb-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-ink-200 to-ink-400 flex items-center justify-center shrink-0">
                      <span className="text-ink-600 text-xs font-cn-serif">
                        {post.username.charAt(0)}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink-700 truncate">
                        {post.username}
                      </p>
                    </div>
                  </div>

                  {/* 标题 */}
                  <h3 className="text-sm font-cn-serif text-ink-700 mb-1.5 line-clamp-1">
                    {post.title}
                  </h3>

                  {/* 内容摘要 */}
                  <p className="text-xs text-ink-400 leading-relaxed line-clamp-2 mb-3 flex-1">
                    {truncateText(post.content, 80)}
                  </p>

                  {/* 底部交互数据 */}
                  <div className="flex items-center justify-between text-xs text-ink-400 pt-3 border-t border-ink-100">
                    <span className="flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5" />
                      {post.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="w-3.5 h-3.5" />
                      {post.comments.length}
                    </span>
                    <span className="text-ink-300">
                      {post.collects}收藏
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* 查看更多 */}
        <div className="text-center mt-10">
          <Link href="/community" className="chinese-btn-secondary inline-block">
            查看更多分享
          </Link>
        </div>
      </div>
    </section>
  );
}