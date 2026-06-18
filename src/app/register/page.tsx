'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Mail, Lock, UserPlus, Eye, EyeOff } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();

  const [form, setForm] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.username.trim()) {
      setError('请输入用户名');
      return;
    }
    if (!form.email.trim()) {
      setError('请输入邮箱');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('请输入有效的邮箱地址');
      return;
    }
    if (!form.password.trim()) {
      setError('请输入密码');
      return;
    }
    if (form.password.length < 6) {
      setError('密码长度不能少于6位');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('两次输入的密码不一致');
      return;
    }
    setLoading(true);
    // 模拟注册
    await new Promise((resolve) => setTimeout(resolve, 800));
    setLoading(false);
    alert(`注册成功！欢迎你，${form.username}`);
    router.push('/login');
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* 装饰顶部 */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cinnabar-500 text-white mb-4">
            <UserPlus className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-cn-serif text-ink-700">加入遗韵集</h1>
          <p className="text-ink-400 text-sm mt-1">开启你的非遗文化探索之旅</p>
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
                  value={form.username}
                  onChange={(e) => updateField('username', e.target.value)}
                  placeholder="请输入用户名"
                  className="w-full pl-10 pr-4 py-2.5 border border-ink-200 rounded-md bg-white/60 focus:outline-none focus:ring-2 focus:ring-ink-400 focus:border-transparent text-ink-700 placeholder:text-ink-300 transition-all"
                />
              </div>
            </div>

            {/* 邮箱 */}
            <div>
              <label className="block text-sm font-medium text-ink-600 mb-1.5">邮箱</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-300" />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="请输入邮箱地址"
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
                  value={form.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  placeholder="请输入密码（至少6位）"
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

            {/* 确认密码 */}
            <div>
              <label className="block text-sm font-medium text-ink-600 mb-1.5">确认密码</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-300" />
                <input
                  type={showPwd ? 'text' : 'password'}
                  value={form.confirmPassword}
                  onChange={(e) => updateField('confirmPassword', e.target.value)}
                  placeholder="请再次输入密码"
                  className="w-full pl-10 pr-4 py-2.5 border border-ink-200 rounded-md bg-white/60 focus:outline-none focus:ring-2 focus:ring-ink-400 focus:border-transparent text-ink-700 placeholder:text-ink-300 transition-all"
                />
              </div>
            </div>

            {/* 错误提示 */}
            {error && (
              <p className="text-cinnabar-500 text-sm text-center">{error}</p>
            )}

            {/* 注册按钮 */}
            <button
              type="submit"
              disabled={loading}
              className="w-full chinese-btn-cinnabar py-2.5 flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? (
                <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <UserPlus className="w-4 h-4" />
              )}
              {loading ? '注册中...' : '注册'}
            </button>
          </form>

          {/* 底部链接 */}
          <div className="mt-6 text-center text-sm">
            <span className="text-ink-400">已有账号？</span>
            <Link href="/login" className="text-ink-500 hover:text-ink-700 transition-colors font-medium ml-1">
              去登录
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}