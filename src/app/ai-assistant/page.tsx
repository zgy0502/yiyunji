'use client';

import { motion } from 'framer-motion';
import { Sparkles, BookOpen, Map, FileText, Compass } from 'lucide-react';
import AIChatBox from '@/components/ai/AIChatBox';

const capabilities = [
  {
    icon: BookOpen,
    label: '非遗百科问答',
    desc: '查询非遗项目的历史、工艺、传承人信息',
  },
  {
    icon: Map,
    label: '文旅路线规划',
    desc: '根据喜好推荐非遗体验点和旅行路线',
  },
  {
    icon: FileText,
    label: '科普文案生成',
    desc: '快速生成非遗主题科普文章和介绍',
  },
  {
    icon: Compass,
    label: '文化深度解析',
    desc: '解读传统技艺、民俗节庆背后的文化内涵',
  },
];

export default function AIAssistantPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-parchment-50 to-white">
      {/* 页面头部 */}
      <div className="bg-ink-700 text-white">
        <div className="page-container py-12 md:py-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-8 h-8 text-ink-300" />
              <h1 className="text-3xl md:text-4xl font-cn-serif">AI非遗智能助手</h1>
            </div>
            <p className="text-ink-200 text-sm md:text-base max-w-2xl">
              基于AI技术的非遗文化智能问答助手，为您解答关于非物质文化遗产的各类问题，提供个性化文旅建议与科普内容。
            </p>
          </motion.div>
        </div>
      </div>

      {/* 能力介绍区 */}
      <div className="page-container -mt-6 relative z-10 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="bg-white/90 backdrop-blur-sm rounded-lg shadow-sm border border-ink-100/60 p-4 md:p-6"
        >
          <h2 className="text-base font-cn-serif text-ink-600 mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-ink-400" />
            我能为您做什么？
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {capabilities.map((cap) => (
              <div
                key={cap.label}
                className="p-3 rounded-md bg-parchment-50 border border-ink-100/50 text-center"
              >
                <cap.icon className="w-6 h-6 text-ink-400 mx-auto mb-1.5" />
                <p className="text-xs font-medium text-ink-600 mb-0.5">{cap.label}</p>
                <p className="text-xs text-ink-400">{cap.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* 对话区域 */}
      <div className="page-container pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <AIChatBox />
        </motion.div>

        {/* 底部说明 */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-xs text-ink-300 text-center mt-4"
        >
          AI非遗智能助手基于预训练知识库提供文化科普信息，答案仅供参考。如需权威信息，请以官方非遗机构发布为准。
        </motion.p>
      </div>
    </div>
  );
}