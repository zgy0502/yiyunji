// ========== 用户与权限 ==========
export type UserRole = 'visitor' | 'user' | 'member' | 'admin';
export type MemberTier = 'none' | 'monthly' | 'yearly';

export interface User {
  id: string;
  username: string;
  avatar: string;
  email: string;
  role: UserRole;
  memberTier: MemberTier;
  memberExpireAt?: string;
  createdAt: string;
}

// ========== 非遗词条 ==========
export type HeritageLevel = '国家级' | '省级' | '市级';
export type HeritageCategory = '传统技艺' | '传统民俗' | '传统戏曲' | '传统舞蹈' | '传统医药' | '民间文学';

export interface Inheritor {
  id: string;
  name: string;
  title: string;
  avatar: string;
  bio: string;
  yearsOfExperience: number;
}

export interface HeritageItem {
  id: string;
  name: string;
  level: HeritageLevel;
  category: HeritageCategory;
  region: string;
  coverImage: string;
  images: string[];
  summary: string;
  description: string;
  originHistory: string;
  inheritanceContext: string;
  processSteps: ProcessStep[];
  inheritors: Inheritor[];
  relatedFestivals: string[];
  relatedSpots: string[];
  relatedProducts: string[];
  isPremium: boolean;
  collectCount: number;
  viewCount: number;
  createdAt: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  image: string;
}

// ========== 文旅点位 ==========
export type SpotType = '非遗工坊' | '民俗体验基地' | '非遗博物馆' | '古镇景区';
export type TripDuration = '一日游' | '周末研学' | '多日深度游';

export interface CultureSpot {
  id: string;
  name: string;
  type: SpotType;
  region: string;
  address: string;
  latitude: number;
  longitude: number;
  coverImage: string;
  images: string[];
  summary: string;
  description: string;
  openingHours: string;
  phone: string;
  experienceItems: string[];
  bookingChannel: string;
  tips: string;
  nearbyFood: string[];
  suitableDuration: TripDuration;
  rating: number;
  collectCount: number;
  isPremium: boolean;
}

// ========== 匠人与商品 ==========
export interface Shop {
  id: string;
  name: string;
  ownerName: string;
  avatar: string;
  coverImage: string;
  story: string;
  craftDescription: string;
  region: string;
  products: Product[];
  rating: number;
  salesCount: number;
  isFeatured: boolean;
  joinDate: string;
}

export type ProductCategory = '刺绣' | '木雕' | '陶瓷' | '剪纸' | '传统美食' | '民俗配饰' | '数字非遗纹样素材';

export interface Product {
  id: string;
  name: string;
  shopId: string;
  category: ProductCategory;
  images: string[];
  description: string;
  heritageSource: string;
  craftProcess: string;
  specifications: string;
  price: number;
  originalPrice?: number;
  stock: number;
  salesCount: number;
  rating: number;
  reviews: Review[];
  isDigital: boolean;
  isPremium: boolean;
}

export interface Review {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  rating: number;
  content: string;
  images: string[];
  createdAt: string;
}

// ========== 民俗活动 ==========
export type ActivityType = '庙会' | '戏曲展演' | '手工市集' | '非遗研学营';

export interface Activity {
  id: string;
  name: string;
  type: ActivityType;
  region: string;
  date: string;
  endDate: string;
  address: string;
  coverImage: string;
  description: string;
  experienceContent: string;
  registrationLink: string;
  ticketPrice: string;
  isPremium: boolean;
}

// ========== 轮播 ==========
export interface Banner {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  link: string;
  isActive: boolean;
}

// ========== UGC社区 ==========
export interface UGCPost {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  title: string;
  content: string;
  images: string[];
  tags: string[];
  likes: number;
  comments: Comment[];
  collects: number;
  isApproved: boolean;
  createdAt: string;
}

export interface Comment {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  content: string;
  createdAt: string;
}

// ========== AI对话 ==========
export interface AIChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
}

// ========== 订单 ==========
export type OrderStatus = 'pending' | 'completed' | 'cancelled';

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  image: string;
}

// ========== 会员与付费 ==========
export interface MemberPlan {
  tier: MemberTier;
  name: string;
  price: number;
  originalPrice?: number;
  duration: string;
  benefits: string[];
  isPopular?: boolean;
}

export interface PaidService {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  type: 'travel-plan' | 'research-ppt' | 'digital-pattern';
}

// ========== 快捷入口 ==========
export interface QuickEntry {
  icon: string;
  title: string;
  description: string;
  link: string;
}

// ========== 地图筛选 ==========
export interface MapFilter {
  region: string;
  type: SpotType | '';
  duration: TripDuration | '';
}