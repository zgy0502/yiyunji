'use client';

import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { mockHeritageItems } from '@/lib/mock-data';
import HeritageFilters, { HeritageFilterValues } from '@/components/heritage/HeritageFilters';
import HeritageCard from '@/components/heritage/HeritageCard';

const PAGE_SIZE = 6;

export default function HeritagePage() {
  const [filters, setFilters] = useState<HeritageFilterValues>({
    level: '',
    category: '',
    region: '',
    keyword: '',
  });
  const [currentPage, setCurrentPage] = useState(1);

  // 筛选逻辑
  const filteredItems = useMemo(() => {
    let result = [...mockHeritageItems];

    if (filters.level) {
      result = result.filter((item) => item.level === filters.level);
    }
    if (filters.category) {
      result = result.filter((item) => item.category === filters.category);
    }
    if (filters.region.trim()) {
      const regionKw = filters.region.trim();
      result = result.filter((item) => item.region.includes(regionKw));
    }
    if (filters.keyword.trim()) {
      const kw = filters.keyword.trim().toLowerCase();
      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(kw) ||
          item.summary.toLowerCase().includes(kw) ||
          item.description.toLowerCase().includes(kw)
      );
    }

    return result;
  }, [filters]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredItems.slice(start, start + PAGE_SIZE);
  }, [filteredItems, safePage]);

  const handleFilterChange = useCallback((newFilters: HeritageFilterValues) => {
    setFilters(newFilters);
    setCurrentPage(1);
  }, []);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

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
              <BookOpen className="w-8 h-8 text-ink-300" />
              <h1 className="text-3xl md:text-4xl font-cn-serif">非遗百科</h1>
            </div>
            <p className="text-ink-200 text-sm md:text-base max-w-2xl">
              探寻千年技艺，感受文化瑰宝的魅力。从景德镇陶瓷到苏绣，从昆曲到太极拳，每一项非遗都是中华文明的活态记忆。
            </p>
          </motion.div>
        </div>
      </div>

      {/* 筛选区域 */}
      <div className="page-container -mt-6 relative z-10 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <HeritageFilters onFilterChange={handleFilterChange} />
        </motion.div>
      </div>

      {/* 结果信息 */}
      <div className="page-container mb-6">
        <div className="flex items-center justify-between">
          <p className="text-sm text-ink-400">
            共 <span className="text-ink-600 font-medium">{filteredItems.length}</span> 个项目
            {filters.keyword && (
              <span>
                ，搜索 &ldquo;<span className="text-ink-600">{filters.keyword}</span>&rdquo;
              </span>
            )}
          </p>
        </div>
      </div>

      {/* 卡片网格 */}
      <div className="page-container pb-12">
        {paginatedItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {paginatedItems.map((item, idx) => (
                <HeritageCard key={item.id} item={item} index={idx} />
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
              <BookOpen className="w-16 h-16 mx-auto" />
            </div>
            <p className="text-ink-400 text-lg font-cn-serif mb-2">未找到匹配的非遗项目</p>
            <p className="text-ink-300 text-sm">请尝试调整筛选条件</p>
          </motion.div>
        )}

        {/* 分页 */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-10">
            <button
              onClick={() => goToPage(safePage - 1)}
              disabled={safePage <= 1}
              className="p-2 rounded-md border border-ink-200 text-ink-500 hover:bg-ink-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => {
                // 显示第一页、最后一页、当前页附近
                if (p === 1 || p === totalPages) return true;
                if (Math.abs(p - safePage) <= 1) return true;
                return false;
              })
              .reduce<(number | 'ellipsis')[]>((acc, p, idx, arr) => {
                if (idx > 0 && p - (arr[idx - 1] as number) > 1) {
                  acc.push('ellipsis');
                }
                acc.push(p);
                return acc;
              }, [])
              .map((item, idx) =>
                item === 'ellipsis' ? (
                  <span key={`ellipsis-${idx}`} className="px-2 text-ink-300">
                    ...
                  </span>
                ) : (
                  <button
                    key={`page-${item}`}
                    onClick={() => goToPage(item)}
                    className={`min-w-[36px] h-9 rounded-md text-sm font-medium transition-all ${
                      safePage === item
                        ? 'bg-ink-500 text-white shadow-sm'
                        : 'border border-ink-200 text-ink-500 hover:bg-ink-50'
                    }`}
                  >
                    {item}
                  </button>
                )
              )}

            <button
              onClick={() => goToPage(safePage + 1)}
              disabled={safePage >= totalPages}
              className="p-2 rounded-md border border-ink-200 text-ink-500 hover:bg-ink-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}