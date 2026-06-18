'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  LayoutDashboard,
  ScrollText,
  Store,
  CalendarCheck,
  FileText,
  ShoppingCart,
  Settings,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react';

const sidebarLinks = [
  { href: '/admin', label: '数据看板', icon: LayoutDashboard },
  { href: '/admin/heritage', label: '非遗词条', icon: ScrollText },
  { href: '/admin/shops', label: '店铺管理', icon: Store },
  { href: '/admin/activities', label: '活动管理', icon: CalendarCheck },
  { href: '/admin/ugc', label: 'UGC审核', icon: FileText },
  { href: '/admin/orders', label: '订单管理', icon: ShoppingCart },
  { href: '/admin/settings', label: '网站配置', icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isAdmin } = useAuth();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!isAdmin) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-cinnabar-100 flex items-center justify-center">
            <X className="w-8 h-8 text-cinnabar-500" />
          </div>
          <h2 className="text-xl font-cn-serif text-ink-700 mb-2">无权访问</h2>
          <p className="text-ink-400 text-sm">您没有管理员权限，无法访问此页面。</p>
          <Link
            href="/"
            className="inline-block mt-4 text-cinnabar-500 hover:text-cinnabar-600 underline text-sm"
          >
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-16 lg:top-16 left-0 z-30
          w-60 h-[calc(100vh-4rem)]
          bg-white border-r border-ink-100
          transform transition-transform duration-300
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
          overflow-y-auto
        `}
      >
        <div className="p-4 border-b border-ink-100">
          <h2 className="text-lg font-cn-serif text-ink-700">管理后台</h2>
          <p className="text-xs text-ink-400 mt-0.5">遗韵集运营中心</p>
        </div>
        <nav className="p-3 space-y-1">
          {sidebarLinks.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setSidebarOpen(false)}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors
                  ${
                    isActive
                      ? 'bg-ink-500 text-white'
                      : 'text-ink-600 hover:bg-ink-50'
                  }
                `}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span>{link.label}</span>
                {isActive && <ChevronRight className="w-3.5 h-3.5 ml-auto" />}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0 bg-ink-50/30">
        {/* Mobile toggle */}
        <div className="lg:hidden flex items-center gap-2 p-3 border-b border-ink-100 bg-white">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-1.5 rounded-md hover:bg-ink-50 text-ink-600"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="text-sm font-medium text-ink-700">管理后台</span>
        </div>

        <div className="p-4 md:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}