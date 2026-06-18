'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Lock, LogIn, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      setError('请输入用户名');
      return;
    }
    if (!password.trim()) {
      setError('请输入密码');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const success = await login(username, password);
      if (success) {
        router.push('/');
      }
    } catch {
      setError('登录失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* 装饰顶部 */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-ink-500 text-white mb-4">
            <LogIn className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-cn-serif text-ink-700">欢迎回到遗韵集</h1>
          <p className="text-ink-400 text-sm mt-1">登录以继续探索非遗文化之旅</p>
        </div>

        {/* 表单卡片 */}
        <div className="chinese-card p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* 用户名 */}
            <div>
              <label className="block text-sm font-medium text-ink-600 mb-1.5">用户名</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-300" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => { setUsername(e.target.value); setError(''); }}
                  placeholder="请输入用户名"
                  className="w-full pl-10 pr-4 py-2.5 border border-ink-200 rounded-md bg-white/60 focus:outline-none focus:ring-2 focus:ring-ink-400 focus:border-transparent text-ink-700 placeholder:text-ink-300 transition-all"
                />
              </div>
            </div>

            {/* 密码 */}
            <div>
              <label className="block text-sm font-medium text-ink-600 mb-1.5">密码</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-300" />
                <input
                  type={showPwd ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(''); }}
                  placeholder="请输入密码"
                  className="w-full pl-10 pr-10 py-2.5 border border-ink-200 rounded-md bg-white/60 focus:outline-none focus:ring-2 focus:ring-ink-400 focus:border-transparent text-ink-700 placeholder:text-ink-300 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-300 hover:text-ink-500 transition-colors"
                >
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* 错误提示 */}
            {error && (
              <p className="text-cinnabar-500 text-sm text-center">{error}</p>
            )}

            {/* 登录按钮 */}
            <button
              type="submit"
              disabled={loading}
              className="w-full chinese-btn-primary py-2.5 flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? (
                <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <LogIn className="w-4 h-4" />
              )}
              {loading ? '登录中...' : '登录'}
            </button>
          </form>

          {/* 分隔线 */}
          <div className="chinese-divider my-6">
            <span className="chinese-divider-text">提示</span>
          </div>
          <p className="text-xs text-ink-400 text-center leading-relaxed">
            可使用以下账号测试登录：
            <br />
            <span className="text-ink-500 font-medium">demo</span>（普通用户）、
            <span className="text-ink-500 font-medium">member</span>（会员用户）、
            <span className="text-ink-500 font-medium">admin</span>（管理员）
            <br />
            密码任意填写即可
          </p>

          {/* 底部链接 */}
          <div className="mt-6 flex items-center justify-between text-sm">
            <Link href="/register" className="text-ink-500 hover:text-ink-700 transition-colors font-medium">
              还没有账号？立即注册
            </Link>
            <button
              onClick={() => alert('请联系客服重置密码：service@yiyunji.com')}
              className="text-ink-400 hover:text-ink-600 transition-colors"
            >
              忘记密码？
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}