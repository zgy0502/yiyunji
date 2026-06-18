'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, User } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const navLinks = [
  { label: '首页', href: '/' },
  { label: '非遗百科', href: '/heritage' },
  { label: '文旅地图', href: '/map' },
  { label: '匠人商城', href: '/shop' },
  { label: '民俗日历', href: '/calendar' },
  { label: 'AI非遗助手', href: '/ai-assistant' },
];

export default function Navbar() {
  const { user, isLoggedIn, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // 点击外部关闭用户下拉菜单
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-card">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* 左侧 Logo */}
          <Link
            href="/"
            className="text-2xl font-cn-serif text-ink-700 hover:text-ink-600 transition-colors flex-shrink-0"
          >
            遗韵集
          </Link>

          {/* 中间导航链接 - 桌面端 */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm text-ink-600 hover:text-cinnabar-500 hover:bg-ink-50 rounded-md transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* 右侧操作区 */}
          <div className="flex items-center gap-3">
            {/* 会员中心 */}
            <Link
              href="/member"
              className="hidden sm:inline-flex text-sm text-ink-500 hover:text-cinnabar-500 transition-colors"
            >
              会员中心
            </Link>

            {isLoggedIn && user ? (
              /* 已登录 - 用户头像 + 下拉菜单 */
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-ink-50 transition-colors"
                >
                  <div className="w-7 h-7 rounded-full bg-ink-200 flex items-center justify-center overflow-hidden">
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.username}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-4 h-4 text-ink-500" />
                    )}
                  </div>
                  <span className="text-sm text-ink-700 hidden sm:inline">{user.username}</span>
                  <ChevronDown className={`w-4 h-4 text-ink-400 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-ink-100 py-1 animate-fade-in">
                    <div className="px-4 py-2 border-b border-ink-100">
                      <p className="text-sm font-medium text-ink-700">{user.username}</p>
                      <p className="text-xs text-ink-400">{user.email}</p>
                    </div>
                    <Link
                      href="/profile"
                      className="block px-4 py-2 text-sm text-ink-600 hover:bg-ink-50 transition-colors"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      个人主页
                    </Link>
                    <Link
                      href="/member"
                      className="block px-4 py-2 text-sm text-ink-600 hover:bg-ink-50 transition-colors"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      会员中心
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setUserMenuOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-cinnabar-500 hover:bg-ink-50 transition-colors"
                    >
                      退出登录
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* 未登录 - 登录/注册按钮 */
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="text-sm text-ink-600 hover:text-ink-800 px-3 py-1.5 rounded-md hover:bg-ink-50 transition-colors"
                >
                  登录
                </Link>
                <Link
                  href="/register"
                  className="text-sm text-white bg-cinnabar-500 hover:bg-cinnabar-600 px-4 py-1.5 rounded-md transition-colors"
                >
                  注册
                </Link>
              </div>
            )}

            {/* 移动端汉堡菜单按钮 */}
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-md text-ink-500 hover:bg-ink-50 transition-colors"
              aria-label={mobileMenuOpen ? '关闭菜单' : '打开菜单'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* 移动端下拉菜单 */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-ink-100 bg-white/95 backdrop-blur-md animate-fade-in-down">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-3 py-2 text-sm text-ink-600 hover:text-cinnabar-500 hover:bg-ink-50 rounded-md transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <hr className="my-2 border-ink-100" />
            <Link
              href="/member"
              className="block px-3 py-2 text-sm text-ink-600 hover:text-cinnabar-500 hover:bg-ink-50 rounded-md transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              会员中心
            </Link>
            {!isLoggedIn && (
              <>
                <Link
                  href="/login"
                  className="block px-3 py-2 text-sm text-ink-600 hover:text-cinnabar-500 hover:bg-ink-50 rounded-md transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  登录
                </Link>
                <Link
                  href="/register"
                  className="block px-3 py-2 text-sm text-cinnabar-500 font-medium hover:bg-ink-50 rounded-md transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  注册
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}