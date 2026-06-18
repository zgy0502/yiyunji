'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bot, MessageCircle, X } from 'lucide-react';
import AIChatBox from '@/components/ai/AIChatBox';

export default function AIFloatingButton() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  return (
    <>
      {/* 悬浮按钮 */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-ink-500 hover:bg-ink-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group cursor-pointer"
        aria-label="AI非遗助手"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <Bot className="w-6 h-6 group-hover:scale-110 transition-transform" />
        )}
      </button>

      {/* 聊天气泡 */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] h-[520px] max-h-[calc(100vh-200px)] glass-card rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in-up">
          {/* 头部 */}
          <div className="bg-ink-500 text-white px-4 py-3 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5" />
              <span className="font-medium">AI非遗助手</span>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => { setIsOpen(false); router.push('/ai-assistant'); }}
                className="p-1 hover:bg-white/20 rounded transition-colors cursor-pointer"
                title="打开全屏对话"
              >
                <MessageCircle className="w-4 h-4" />
              </button>
              <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-white/20 rounded transition-colors cursor-pointer" title="关闭">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 聊天内容 */}
          <div className="flex-1 overflow-hidden">
            <AIChatBox compact />
          </div>
        </div>
      )}
    </>
  );
}