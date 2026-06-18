'use client';

import { useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ShoppingBag,
  MessageCircle,
  Download,
  ChevronLeft,
  Star,
  Package,
  ShieldCheck,
  CheckCircle,
  Clock,
  AlertCircle,
} from 'lucide-react';
import { mockProducts } from '@/lib/mock-data';
import { formatPrice, formatDate } from '@/lib/utils';
import type { Review } from '@/lib/types';

const gradientPlaceholders = [
  'from-cinnabar-300 to-cinnabar-500',
  'from-ink-300 to-ink-500',
  'from-jade-400 to-jade-600',
  'from-rice-400 to-parchment-600',
  'from-cinnabar-400 to-ink-400',
];

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const product = useMemo(() => {
    return mockProducts.find((p) => p.id === params.id) || null;
  }, [params.id]);

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-parchment-50 to-white flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-ink-200 mx-auto mb-4" />
          <p className="text-ink-400 text-lg font-cn-serif mb-2">商品不存在</p>
          <button
            onClick={() => router.back()}
            className="chinese-btn-primary inline-flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            返回上一页
          </button>
        </div>
      </div>
    );
  }

  const imagePlaceholders = product.images.length > 0 ? product.images : [''];

  const handleBuy = () => {
    alert(`已购买：${product.name}\n金额：${formatPrice(product.price)}\n（模拟购买功能）`);
  };

  const handleContact = () => {
    alert(`已向匠人发送私信（模拟功能）`);
  };

  const handleDownload = () => {
    alert(`正在下载：${product.name}\n（模拟下载功能）`);
  };

  // 星级渲染
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-3.5 h-3.5 ${
          i < Math.floor(rating)
            ? 'fill-rice-500 text-rice-500'
            : 'fill-ink-100 text-ink-200'
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-parchment-50 to-white">
      {/* 返回导航 */}
      <div className="page-container py-4">
        <button
          onClick={() => router.push('/shop')}
          className="inline-flex items-center gap-1.5 text-sm text-ink-400 hover:text-ink-600 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          返回商城
        </button>
      </div>

      <div className="page-container pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* 左侧 - 图片轮播 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative rounded-lg overflow-hidden">
              <div
                className={`h-80 md:h-96 bg-gradient-to-br ${
                  gradientPlaceholders[currentImageIndex % gradientPlaceholders.length]
                } flex items-center justify-center`}
              >
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-white/20" />
                  <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-white/10" />
                </div>

                {/* 数字素材标识 */}
                {product.isDigital && (
                  <span className="absolute top-4 right-4 z-10 bg-jade-500 text-white text-sm px-3 py-1 rounded-md font-medium flex items-center gap-1.5">
                    <Download className="w-4 h-4" />
                    数字素材
                  </span>
                )}

                <span className="relative z-10 text-white/40 font-cn-serif text-lg">
                  {product.category}
                </span>
              </div>

              {/* 缩略图导航 */}
              {imagePlaceholders.length > 1 && (
                <div className="flex gap-2 mt-3">
                  {imagePlaceholders.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`w-16 h-12 rounded-md overflow-hidden border-2 transition-all ${
                        currentImageIndex === idx
                          ? 'border-ink-500'
                          : 'border-ink-100 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <div
                        className={`w-full h-full bg-gradient-to-br ${
                          gradientPlaceholders[idx % gradientPlaceholders.length]
                        }`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>

          {/* 右侧 - 商品信息 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            {/* 名称和类别 */}
            <div className="flex items-start gap-3 mb-3">
              <h1 className="text-2xl md:text-3xl font-cn-serif text-ink-700 flex-1">
                {product.name}
              </h1>
            </div>
            <span className="inline-block bg-ink-50 text-ink-500 text-xs px-2.5 py-1 rounded font-medium mb-4">
              {product.category}
            </span>

            {/* 价格区 */}
            <div className="flex items-baseline gap-3 mb-4 py-4 border-y border-ink-100">
              <span className="text-3xl font-bold text-cinnabar-500">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-ink-300 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            {/* 非遗溯源 */}
            {product.heritageSource && (
              <div className="mb-4 p-3 bg-ink-50/60 rounded-md border border-ink-100">
                <div className="flex items-center gap-2 text-sm text-ink-600 mb-1">
                  <ShieldCheck className="w-4 h-4 text-ink-400" />
                  <span className="font-medium">非遗溯源</span>
                </div>
                <p className="text-sm text-ink-500">
                  关联非遗项目：
                  <span className="text-ink-600 font-medium">{product.heritageSource}</span>
                </p>
              </div>
            )}

            {/* 规格信息 */}
            {product.specifications && (
              <div className="mb-4">
                <div className="flex items-center gap-2 text-sm text-ink-600 mb-2">
                  <Package className="w-4 h-4 text-ink-400" />
                  <span className="font-medium">规格</span>
                </div>
                <p className="text-sm text-ink-500 bg-white rounded-md border border-ink-100 p-2.5">
                  {product.specifications}
                </p>
              </div>
            )}

            {/* 库存状态 */}
            <div className="mb-4 flex items-center gap-2">
              {product.stock > 0 ? (
                <>
                  <CheckCircle className="w-4 h-4 text-jade-500" />
                  <span className="text-sm text-jade-600">
                    有货（库存 {product.stock} 件）
                  </span>
                </>
              ) : (
                <>
                  <Clock className="w-4 h-4 text-cinnabar-400" />
                  <span className="text-sm text-cinnabar-500">暂时缺货</span>
                </>
              )}
            </div>

            {/* 手工制作流程 */}
            {product.craftProcess && (
              <div className="mb-6">
                <div className="flex items-center gap-2 text-sm text-ink-600 mb-2">
                  <span className="font-medium">手工制作流程</span>
                </div>
                <p className="text-sm text-ink-500 leading-relaxed bg-white rounded-md border border-ink-100 p-2.5">
                  {product.craftProcess}
                </p>
              </div>
            )}

            {/* 按钮组 */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={handleContact}
                className="chinese-btn-secondary inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                私信匠人
              </button>

              {product.isDigital ? (
                <button
                  onClick={handleDownload}
                  className="chinese-btn-primary inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  立即下载
                </button>
              ) : (
                <button
                  onClick={handleBuy}
                  disabled={product.stock <= 0}
                  className="chinese-btn-cinnabar inline-flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ShoppingBag className="w-4 h-4" />
                  立即购买
                </button>
              )}
            </div>
          </motion.div>
        </div>

        {/* 商品描述区 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12"
        >
          <h2 className="text-xl font-cn-serif text-ink-700 mb-4 ink-decoration inline-block">
            商品描述
          </h2>
          <div className="bg-white rounded-lg border border-ink-100/60 p-6">
            <p className="text-ink-600 leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
          </div>
        </motion.div>

        {/* 用户评价区 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10"
        >
          <h2 className="text-xl font-cn-serif text-ink-700 mb-4 ink-decoration inline-block">
            用户评价
          </h2>

          {product.reviews.length > 0 ? (
            <div className="space-y-4">
              {product.reviews.map((review: Review) => (
                <div
                  key={review.id}
                  className="bg-white rounded-lg border border-ink-100/60 p-5"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-full bg-ink-200 flex items-center justify-center text-ink-500 text-sm font-medium">
                      {review.username.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-ink-700">{review.username}</p>
                      <div className="flex items-center gap-1">
                        {renderStars(review.rating)}
                        <span className="text-xs text-ink-400 ml-1">{review.rating}</span>
                      </div>
                    </div>
                    <span className="ml-auto text-xs text-ink-300">
                      {formatDate(review.createdAt)}
                    </span>
                  </div>
                  <p className="text-sm text-ink-600 leading-relaxed">{review.content}</p>
                  {review.images && review.images.length > 0 && (
                    <div className="flex gap-2 mt-3">
                      {review.images.map((img, idx) => (
                        <div
                          key={idx}
                          className="w-16 h-16 rounded-md bg-ink-100 flex items-center justify-center text-ink-300 text-xs"
                        >
                          图片
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-ink-100/60 p-10 text-center">
              <Star className="w-10 h-10 text-ink-200 mx-auto mb-3" />
              <p className="text-ink-400 text-sm">暂无评价，抢先评价吧</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}