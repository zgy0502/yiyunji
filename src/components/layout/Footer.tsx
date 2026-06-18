import React from 'react';
import Link from 'next/link';

const footerColumns = [
  {
    title: '关于我们',
    links: [
      { label: '平台介绍', href: '/about' },
      { label: '联系客服', href: '/contact' },
      { label: '加入团队', href: '/careers' },
    ],
  },
  {
    title: '合作入驻',
    links: [
      { label: '传承人入驻', href: '/join/inheritor' },
      { label: '匠人开店', href: '/join/shop' },
      { label: '文旅合作', href: '/join/tourism' },
    ],
  },
  {
    title: '版权声明',
    links: [
      { label: '用户协议', href: '/terms' },
      { label: '隐私政策', href: '/privacy' },
      { label: '知识产权', href: '/copyright' },
    ],
  },
  {
    title: '政策备案',
    links: [
      { label: 'ICP备案', href: 'https://beian.miit.gov.cn/' },
      { label: '公安备案', href: '#' },
      { label: '网信办备案', href: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink-700 text-ink-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 四列信息网格 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold text-ink-100 mb-4 font-cn-serif">
                {column.title}
              </h3>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-300 hover:text-rice-300 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 分隔线 */}
        <div className="mt-10 pt-6 border-t border-ink-600">
          {/* 版权信息 */}
          <p className="text-sm text-ink-300 text-center">
            &copy; {new Date().getFullYear()} 遗韵集 - 非遗数字文化平台
          </p>

          {/* 免责声明 */}
          <p className="text-xs text-ink-400 text-center mt-3 max-w-2xl mx-auto leading-relaxed">
            免责声明：本站所有展示素材（包括但不限于文字、图片、视频等）仅用于演示和功能展示目的，
            上线后将替换为经传承人正式授权的原创素材。如涉及版权问题，请与我们联系。
          </p>
        </div>
      </div>
    </footer>
  );
}