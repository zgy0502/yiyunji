'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { memberPlans, paidServices } from '@/lib/mock-data';
import { formatPrice, formatDate } from '@/lib/utils';
import { Check, Crown, Clock, X } from 'lucide-react';

export default function MemberPage() {
  const { user, isMember } = useAuth();
  const [showDialog, setShowDialog] = useState<{ type: string; name: string; price: number } | null>(null);

  const handlePurchase = (name: string, price: number, type: string) => {
    setShowDialog({ type, name, price });
  };

  return (
    <div className="page-container py-8 animate-fade-in">
      {/* 页面标题 */}
      <div className="text-center mb-10">
        <h1 className="section-title">会员中心</h1>
        <p className="section-subtitle">开通会员，解锁更多非遗文化体验</p>
      </div>

      {/* 欢迎语 */}
      <div className="chinese-card p-6 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-ink-500 flex items-center justify-center text-white text-xl font-bold font-cn-serif">
            {user?.username?.charAt(0) || '访'}
          </div>
          <div>
            <h2 className="text-xl font-cn-serif text-ink-700">
              你好，{user?.username || '访客'}
            </h2>
            <p className="text-ink-400 text-sm mt-1">
              {isMember
                ? `当前会员有效期至 ${user?.memberExpireAt ? formatDate(user.memberExpireAt) : '永久'}`
                : '您当前还不是会员，开通即可享受专属权益'}
            </p>
          </div>
          {isMember && (
            <div className="ml-auto flex items-center gap-1 bg-cinnabar-50 text-cinnabar-600 px-3 py-1.5 rounded-full text-sm font-medium">
              <Crown className="w-4 h-4" />
              <span>已开通会员</span>
            </div>
          )}
        </div>
      </div>

      {/* 会员套餐选择 */}
      <h3 className="text-lg font-cn-serif text-ink-700 mb-4 flex items-center gap-2">
        <Crown className="w-5 h-5 text-cinnabar-500" />
        选择会员套餐
      </h3>
      <div className="grid md:grid-cols-2 gap-6 mb-10">
        {memberPlans.map((plan) => (
          <div
            key={plan.tier}
            className={`relative chinese-card p-6 flex flex-col ${
              plan.isPopular ? 'ring-2 ring-cinnabar-400 shadow-lg' : ''
            }`}
          >
            {plan.isPopular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-cinnabar-500 text-white text-xs font-medium px-4 py-1 rounded-full">
                推荐
              </div>
            )}
            <div className="flex items-center gap-2 mb-2">
              <Crown className={`w-5 h-5 ${plan.isPopular ? 'text-cinnabar-500' : 'text-ink-400'}`} />
              <h4 className="text-lg font-cn-serif text-ink-700">{plan.name}</h4>
            </div>
            <div className="mb-4">
              <span className="text-3xl font-bold text-ink-700">{formatPrice(plan.price)}</span>
              {plan.originalPrice && (
                <span className="ml-2 text-sm text-ink-300 line-through">{formatPrice(plan.originalPrice)}</span>
              )}
              <span className="ml-2 text-sm text-ink-400">/{plan.duration}</span>
            </div>
            <ul className="space-y-2 mb-6 flex-1">
              {plan.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-ink-600">
                  <Check className="w-4 h-4 text-jade-500 mt-0.5 shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => handlePurchase(plan.name, plan.price, 'plan')}
              className={`w-full py-2.5 rounded-md font-medium transition-all duration-200 ${
                plan.isPopular
                  ? 'bg-cinnabar-500 hover:bg-cinnabar-600 text-white'
                  : 'bg-ink-500 hover:bg-ink-600 text-white'
              }`}
            >
              {isMember && user?.memberTier === plan.tier ? '当前套餐' : '立即开通'}
            </button>
          </div>
        ))}
      </div>

      {/* 单次付费服务 */}
      <h3 className="text-lg font-cn-serif text-ink-700 mb-4 flex items-center gap-2">
        <Clock className="w-5 h-5 text-ink-500" />
        单次付费服务
      </h3>
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        {paidServices.map((service) => (
          <div key={service.id} className="chinese-card p-5 flex flex-col">
            <div className="w-full h-32 rounded-md bg-gradient-to-br from-ink-100 to-rice-200 flex items-center justify-center mb-4">
              <span className="text-ink-400 font-cn-serif text-sm">
                {service.type === 'travel-plan' ? '旅行规划' : service.type === 'research-ppt' ? 'PPT定制' : '数字素材'}
              </span>
            </div>
            <h4 className="font-cn-serif text-ink-700 mb-1">{service.name}</h4>
            <p className="text-xs text-ink-400 mb-4 flex-1">{service.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-cinnabar-500">{formatPrice(service.price)}</span>
              <button
                onClick={() => handlePurchase(service.name, service.price, 'service')}
                className="chinese-btn-primary text-sm py-1.5 px-4"
              >
                立即购买
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 购买弹窗 */}
      {showDialog && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white rounded-xl p-6 max-w-sm w-full mx-4 shadow-xl animate-fade-in-up">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-cn-serif text-ink-700">确认购买</h3>
              <button onClick={() => setShowDialog(null)} className="text-ink-300 hover:text-ink-500 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-ink-600 mb-2">
              您即将购买 <span className="font-medium text-ink-800">{showDialog.name}</span>
            </p>
            <p className="text-2xl font-bold text-cinnabar-500 mb-6">{formatPrice(showDialog.price)}</p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDialog(null)}
                className="flex-1 chinese-btn-secondary text-center py-2.5"
              >
                取消
              </button>
              <button
                onClick={() => {
                  alert(`购买成功：${showDialog.name}`);
                  setShowDialog(null);
                }}
                className="flex-1 chinese-btn-primary text-center py-2.5"
              >
                确认支付
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}