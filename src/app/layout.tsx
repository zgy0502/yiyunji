import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AIFloatingButton from '@/components/layout/AIFloatingButton';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: '遗韵集 - 非遗数字文化平台',
  description:
    '遗韵集是一个专注于中国非物质文化遗产的数字化平台，提供非遗百科、文旅地图、匠人商城、民俗日历及AI非遗助手等服务，致力于传承与弘扬中华优秀传统文化。',
  keywords: ['非遗', '非物质文化遗产', '传统文化', '匠人', '文旅', '民俗'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${inter.variable} font-sans antialiased bg-background text-foreground`}>
        <AuthProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 pt-16">{children}</main>
            <Footer />
            <AIFloatingButton />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}