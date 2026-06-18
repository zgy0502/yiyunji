'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, AlertTriangle } from 'lucide-react';
import type { AIChatMessage } from '@/lib/types';

// 预设快捷问题
const quickQuestions = [
  { label: '推荐非遗项目', icon: '✨' },
  { label: '附近体验点', icon: '📍' },
  { label: '科普文案生成', icon: '📝' },
  { label: '旅行建议', icon: '🗺️' },
];

// AI预设回复列表
const aiResponses: { keywords: string[]; reply: string }[] = [
  {
    keywords: ['推荐', '非遗项目', '什么好玩', '推荐项目'],
    reply:
      '根据您的兴趣，我为您推荐以下非遗项目：\n\n1. **景德镇手工制瓷技艺**（江西景德镇）- 国家级非遗，千年窑火不断，可体验拉坯制瓷。\n2. **苏绣**（江苏苏州）- 中国四大名绣之一，"精细雅洁"，双面绣堪称一绝。\n3. **苗族古歌**（贵州黔东南）- 苗族口传史诗，被誉为"苗族百科全书"。\n4. **太极拳（陈氏）**（河南温县）- 刚柔相济，全球习练者超三亿。\n5. **昆曲**（江苏苏州）- "百戏之祖"，2001年入选世界非遗。\n\n您对哪个项目感兴趣？我可以为您提供更详细的信息。',
  },
  {
    keywords: ['附近', '体验点', '哪里', '体验', '去哪'],
    reply:
      '根据您的位置，以下非遗体验点值得一访：\n\n1. **景德镇古窑民俗博览区** - 国家5A级景区，可亲手体验拉坯（80元/人）。\n2. **苏州刺绣研究所** - 观摩苏绣大师现场创作，体验刺绣课程。\n3. **西江千户苗寨** - 世界最大苗族村寨，感受苗族文化，体验长桌宴。\n4. **陈家沟太极拳文化旅游区** - 太极拳发源地，跟随大师学拳。\n5. **中国昆曲博物馆** - 国内唯一昆曲专题馆，古戏台定期有演出。\n\n建议前往前先查看开放时间，部分体验需提前预约。',
  },
  {
    keywords: ['科普', '文案', '生成', '写', '介绍'],
    reply:
      '为您生成一份非遗科普文案：\n\n---\n【非遗小课堂】千年窑火，瓷韵东方\n\n"白如玉，明如镜，薄如纸，声如磬。"\n\n景德镇手工制瓷技艺，起源于汉代，兴于唐宋，盛于明清。七十二道工序，凝聚着无数匠人的智慧与心血。从揉泥、拉坯到施釉、烧窑，每一道工序都是与泥土和火焰的对话。\n\n2006年，景德镇手工制瓷技艺被列入第一批国家级非物质文化遗产名录。千年窑火，至今不熄。\n\n---\n需要其他非遗项目的科普文案？告诉我具体项目名称即可。',
  },
  {
    keywords: ['旅行', '建议', '路线', '攻略', '怎么去'],
    reply:
      '为您规划非遗主题旅行建议：\n\n**非遗深度游推荐路线：**\n\n🔹 **景德镇线（3日）**\n- Day 1: 古窑民俗博览区 → 中国陶瓷博物馆\n- Day 2: 陶溪川文创街区 → 手工制瓷体验\n- Day 3: 浮梁古城 → 购买陶瓷伴手礼\n\n🔹 **苏州线（2日）**\n- Day 1: 苏州刺绣研究所 → 苏州博物馆\n- Day 2: 中国昆曲博物馆 → 平江路（听评弹）\n\n🔹 **贵州黔东南线（4日）**\n- Day 1-2: 西江千户苗寨（苗族文化深度体验）\n- Day 3: 台江姊妹节广场（如逢节日）\n- Day 4: 镇远古镇\n\n需要更详细的路线规划或预算建议吗？',
  },
  {
    keywords: ['陶瓷', '景德镇', '瓷器'],
    reply:
      '**景德镇手工制瓷技艺**小百科：\n\n- **级别**：国家级非物质文化遗产\n- **地区**：江西省景德镇市\n- **历史**：始于汉代（约公元1世纪），宋代景德元年（1004年）得名"景德镇"\n- **特色**："白如玉，明如镜，薄如纸，声如磬"\n- **工序**：七十二道工序，核心包括揉泥→拉坯→利坯→晒坯→施釉→烧窑\n- **代表作**：青花瓷、玲珑瓷、粉彩瓷、颜色釉瓷\n\n景德镇瓷器是世界陶瓷文明的瑰宝，2006年列入第一批国家级非遗名录。\n\n> 温馨提示：景德镇古窑民俗博览区可亲身体验拉坯，80元/人，建议上午前往。',
  },
  {
    keywords: ['苏绣', '刺绣'],
    reply:
      '**苏绣**小百科：\n\n- **级别**：国家级非物质文化遗产\n- **地区**：江苏省苏州市\n- **历史**：2500多年前的春秋战国时期已有记载\n- **特点**："精细雅洁"，以"精、细、雅、洁"著称\n- **著名针法**：齐针、散套针、乱针、滚针等\n- **代表作**：双面绣屏风，两面图案相同，技艺精湛\n- **传承地**：苏州镇湖有"中国刺绣之乡"美誉，八千绣娘传承技艺\n\n苏绣2006年列入第一批国家级非遗名录。您可前往苏州刺绣研究所观摩大师创作。',
  },
  {
    keywords: ['昆曲'],
    reply:
      '**昆曲**小百科：\n\n- **级别**：国家级非物质文化遗产，世界非遗（2001年入选）\n- **地区**：江苏省苏州市（发源于昆山）\n- **历史**：元末明初形成，明代万历年进入鼎盛期\n- **特点**：曲词典雅、行腔婉转、表演细腻\n- **代表剧目**：《牡丹亭》《长生殿》《桃花扇》\n- **行当**：生、旦、净、末、丑\n\n昆曲被誉为"百戏之祖"，是中国最古老的戏曲声腔之一。\n\n推荐演出：苏州昆曲博物馆古戏台定期有昆曲演出，票价50-100元。',
  },
  {
    keywords: ['苗', '苗族', '黔东南'],
    reply:
      '**苗族古歌**小百科：\n\n- **级别**：国家级非物质文化遗产\n- **地区**：贵州省黔东南州\n- **特点**：苗族口传史诗，被誉为"苗族百科全书"\n- **内容**：开天辟地、人类起源、民族迁徙等\n- **传承方式**：口传心授，在节庆和祭祀活动中演唱\n- **2008年**列入第二批国家级非遗名录\n\n**推荐体验地**：西江千户苗寨，可观赏苗族歌舞表演，品尝长桌宴，体验苗年节庆典。',
  },
  {
    keywords: ['太极拳', '太极', '陈家沟'],
    reply:
      '**陈氏太极拳**小百科：\n\n- **级别**：国家级非物质文化遗产\n- **地区**：河南省温县陈家沟\n- **历史**：明末清初陈王廷创编，已有400余年历史\n- **特点**：刚柔相济，内外兼修，老少皆宜\n- **流派**：陈、杨、武、吴、孙等主要流派\n- **全球**习练者超三亿\n- **2020年**列入联合国教科文组织人类非遗代表作名录\n\n**推荐体验**：陈家沟太极拳文化旅游区，可跟随传人学习正宗陈氏太极拳。',
  },
  {
    keywords: ['hello', 'hi', '你好', '在吗'],
    reply:
      '您好！我是遗韵集AI非遗智能助手，很高兴为您服务！\n\n您可以向我咨询以下内容：\n- 🏛️ **非遗项目推荐** - 根据兴趣推荐非遗项目\n- 📍 **附近体验点** - 推荐非遗文旅体验地\n- 📝 **科普文案生成** - AI生成非遗科普内容\n- 🗺️ **旅行建议** - 规划非遗主题旅行路线\n\n也可以直接问关于某项非遗的详细信息，如"景德镇陶瓷"、"苏绣"、"昆曲"等。请随时提问！',
  },
];

// 默认回复
const defaultReply =
  '感谢您的提问！我正在学习更多非遗知识，目前我主要了解以下内容：景德镇陶瓷、苏绣、苗族古歌、昆曲、太极拳等非遗项目。\n\n您可以试试以下快捷问题：\n- "推荐非遗项目" - 获取个性化推荐\n- "附近体验点" - 发现身边的非遗体验地\n- "科普文案生成" - AI为您撰写科普内容\n- "旅行建议" - 规划非遗主题旅行\n\n或者直接输入具体非遗名称查询详情。';

// 匹配回复
function getAIResponse(userMessage: string): string {
  const msg = userMessage.toLowerCase();
  for (const item of aiResponses) {
    const matched = item.keywords.some((kw) => msg.includes(kw));
    if (matched) return item.reply;
  }
  return defaultReply;
}

export default function AIChatBox({ compact = false }: { compact?: boolean }) {
  const [messages, setMessages] = useState<AIChatMessage[]>([
    {
      id: 'init',
      role: 'assistant',
      content: '您好！我是遗韵集AI非遗智能助手。您可以问我关于非遗项目、文旅体验、科普知识等方面的问题，也可以试试下方的快捷提问。',
      createdAt: new Date().toISOString(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 自动滚动到底部
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // 发送消息
  const sendMessage = (content: string) => {
    if (!content.trim() || isLoading) return;

    const userMessage: AIChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: content.trim(),
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // 模拟AI回复延迟
    setTimeout(() => {
      const replyContent = getAIResponse(content.trim());
      const aiMessage: AIChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: replyContent,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsLoading(false);
    }, 800);
  };

  const handleSend = () => {
    sendMessage(inputValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleQuickQuestion = (question: string) => {
    sendMessage(question);
  };

  return (
    <div className={`flex flex-col bg-white overflow-hidden ${compact ? 'h-full rounded-none border-0 shadow-none' : 'h-[600px] rounded-lg border border-ink-100/60 shadow-sm'}`}>
      {/* 对话消息区 */}
      <div className={`flex-1 overflow-y-auto ${compact ? 'p-3 space-y-3' : 'p-4 md:p-5 space-y-4'}`}>
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.25 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] md:max-w-[75%] rounded-lg p-3.5 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-ink-500 text-white rounded-br-sm'
                    : 'bg-ink-50 text-ink-700 rounded-bl-sm'
                }`}
              >
                {/* 支持markdown风格的简单格式 */}
                <div className="whitespace-pre-wrap">
                  {msg.content.split('\n').map((line, i) => {
                    // 简单的markdown格式处理
                    if (line.startsWith('**') && line.endsWith('**')) {
                      return (
                        <strong key={i} className="font-bold">
                          {line.slice(2, -2)}
                        </strong>
                      );
                    }
                    if (line.startsWith('- ')) {
                      return (
                        <span key={i} className="block">
                          {line}
                        </span>
                      );
                    }
                    if (line.startsWith('> ')) {
                      return (
                        <em key={i} className="block text-xs opacity-80 italic border-l-2 border-ink-300 pl-2 my-1">
                          {line.slice(2)}
                        </em>
                      );
                    }
                    return (
                      <span key={i}>
                        {line}
                        {i < msg.content.split('\n').length - 1 && <br />}
                      </span>
                    );
                  })}
                </div>
                <div
                  className={`text-xs mt-1.5 ${
                    msg.role === 'user' ? 'text-white/60' : 'text-ink-400'
                  }`}
                >
                  {new Date(msg.createdAt).toLocaleTimeString('zh-CN', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* 加载状态 */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="bg-ink-50 text-ink-500 rounded-lg rounded-bl-sm p-3.5 text-sm">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 animate-pulse" />
                <span>AI正在思考...</span>
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 预设快捷问题 */}
      <div className={`${compact ? 'px-3 py-1.5' : 'px-4 md:px-5 py-2.5'} border-t border-ink-100 bg-parchment-50/50`}>
        <div className="flex flex-wrap gap-2">
          {quickQuestions.map((q) => (
            <button
              key={q.label}
              onClick={() => handleQuickQuestion(q.label)}
              disabled={isLoading}
              className="text-xs px-3 py-1.5 rounded-full border border-ink-200 text-ink-500 hover:bg-ink-50 hover:border-ink-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              {q.icon} {q.label}
            </button>
          ))}
        </div>

        {/* 约束提示 */}
        <div className="flex items-center gap-1.5 mt-2 text-xs text-ink-300">
          <AlertTriangle className="w-3 h-3" />
          <span>AI仅做文化科普，不做医疗、金融、法律咨询</span>
        </div>
      </div>

      {/* 输入区 */}
      <div className={`border-t border-ink-100 bg-white ${compact ? 'p-2' : 'p-3 md:p-4'}`}>
        <div className="flex items-end gap-2">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="输入您的问题..."
            rows={1}
            disabled={isLoading}
            className="flex-1 resize-none rounded-md border border-ink-200 bg-white px-3 py-2.5 text-sm text-ink-700 placeholder:text-ink-300 focus:outline-none focus:ring-2 focus:ring-ink-300 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all min-h-[40px] max-h-[120px]"
          />
          <button
            onClick={handleSend}
            disabled={!inputValue.trim() || isLoading}
            className="shrink-0 bg-ink-500 hover:bg-ink-600 disabled:bg-ink-300 text-white p-2.5 rounded-md transition-all duration-200 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}