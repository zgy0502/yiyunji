'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Store, Search, Download } from 'lucide-react';
import { mockProducts } from '@/lib/mock-data';
import { formatPrice } from '@/lib/utils';
import type { ProductCategory } from '@/lib/types';

const categories: { label: string; value: ProductCategory | '' }[] = [
  { label: '全部', value: '' },
  { label: '刺绣', value: '刺绣' },
  { label: '木雕', value: '木雕' },
  { label: '陶瓷', value: '陶瓷' },
  { label: '剪纸', value: '剪纸' },
  { label: '传统美食', value: '传统美食' },
  { label: '民俗配饰', value: '民俗配饰' },
  { label: '数字非遗纹样素材', value: '数字非遗纹样素材' },
];

const gradientPlaceholders = [
  'from-cinnabar-300 to-cinnabar-500',
  'from-ink-300 to-ink-500',
  'from-jade-400 to-jade-600',
  'from-rice-400 to-parchment-600',
  'from-cinnabar-400 to-ink-400',
  'from-jade-300 to-ink-500',
  'from-parchment-400 to-cinnabar-400',
  'from-rice-300 to-jade-500',
];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory | ''>('');
  const [keyword, setKeyword] = useState('');

  const filteredProducts = useMemo(() => {
    let result = [...mockProducts];
    if (activeCategory) {
      result = result.filter((p) => p.category === activeCategory);
    }
    if (keyword.trim()) {
      const kw = keyword.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(kw) ||
          p.description.toLowerCase().includes(kw)
      );
    }
    return result;
  }, [activeCategory, keyword]);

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
              <Store className="w-8 h-8 text-ink-300" />
              <h1 className="text-3xl md:text-4xl font-cn-serif">匠人文创商城</h1>
            </div>
            <p className="text-ink-200 text-sm md:text-base max-w-2xl">
              每一件手作，都承载着匠心与故事。从景德镇陶瓷到苏绣团扇，从苗族银饰到工夫好茶，精选各地匠人非遗好物，把有温度的文化带回家。
            </p>
          </motion.div>
        </div>
      </div>

      {/* 搜索栏 */}
      <div className="page-container -mt-6 relative z-10 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="bg-white/90 backdrop-blur-sm rounded-lg shadow-sm border border-ink-100/60 p-4"
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="搜索商品名称或描述..."
              className="w-full pl-10 pr-4 py-2.5 rounded-md border border-ink-200 bg-white text-ink-700 placeholder:text-ink-300 focus:outline-none focus:ring-2 focus:ring-ink-300 focus:border-transparent text-sm transition-all"
            />
          </div>
        </motion.div>
      </div>

      {/* 分类Tab */}
      <div className="page-container mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex flex-wrap gap-2"
        >
          {categories.map((cat) => (
            <button
              key={cat.label}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat.value
                  ? 'bg-ink-500 text-white shadow-sm'
                  : 'bg-white border border-ink-200 text-ink-500 hover:bg-ink-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>
      </div>

      {/* 结果信息 */}
      <div className="page-container mb-6">
        <p className="text-sm text-ink-400">
          共 <span className="text-ink-600 font-medium">{filteredProducts.length}</span> 件商品
          {keyword && (
            <span>
              ，搜索 &ldquo;<span className="text-ink-600">{keyword}</span>&rdquo;
            </span>
          )}
        </p>
      </div>

      {/* 商品网格 */}
      <div className="page-container pb-16">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: (idx % 8) * 0.05 }}
                >
                  <Link
                    href={`/shop/${product.id}`}
                    className="chinese-card block overflow-hidden group h-full flex flex-col"
                  >
                    {/* 封面占位 */}
                    <div
                      className={`relative h-48 bg-gradient-to-br ${
                        gradientPlaceholders[parseInt(product.id.replace('p', '')) % gradientPlaceholders.length]
                      } flex items-center justify-center overflow-hidden`}
                    >
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-white/20" />
                        <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-white/10" />
                      </div>

                      {/* 分类标签 */}
                      <span className="absolute top-3 left-3 z-10 bg-white/90 text-ink-700 text-xs px-2.5 py-0.5 rounded-sm font-medium backdrop-blur-sm">
                        {product.category}
                      </span>

                      {/* 数字素材标识 */}
                      {product.isDigital && (
                        <span className="absolute top-3 right-3 z-10 bg-jade-500 text-white text-xs px-2.5 py-0.5 rounded-sm font-medium flex items-center gap-1">
                          <Download className="w-3 h-3" />
                          数字素材
                        </span>
                      )}

                      <span className="relative z-10 text-white/60 font-cn-serif text-sm">
                        {product.category}
                      </span>
                    </div>

                    {/* 内容 */}
                    <div className="p-4 flex flex-col flex-1">
                      <h3 className="text-base font-cn-serif text-ink-700 mb-2 group-hover:text-ink-500 transition-colors duration-300 line-clamp-1">
                        {product.name}
                      </h3>

                      {/* 价格 */}
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-lg font-bold text-cinnabar-500">
                          {formatPrice(product.price)}
                        </span>
                        {product.originalPrice && (
                          <span className="text-sm text-ink-300 line-through">
                            {formatPrice(product.originalPrice)}
                          </span>
                        )}
                      </div>

                      {/* 销量 */}
                      <div className="mt-auto flex items-center justify-between text-xs text-ink-400 pt-3 border-t border-ink-100">
                        <span>已售 {product.salesCount} 件</span>
                        {product.stock > 0 ? (
                          <span className="text-jade-600">有货</span>
                        ) : (
                          <span className="text-cinnabar-400">暂时缺货</span>
                        )}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-ink-200 mb-4">
              <Store className="w-16 h-16 mx-auto" />
            </div>
            <p className="text-ink-400 text-lg font-cn-serif mb-2">未找到匹配的商品</p>
            <p className="text-ink-300 text-sm">请尝试调整筛选条件或搜索关键词</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}