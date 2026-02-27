
export enum StorePlan {
  PREMIUM_PLUS = 'PREMIUM_PLUS', // 特上
  PREMIUM = 'PREMIUM',           // 上位
  STANDARD = 'STANDARD',         // 通常
  FREE = 'FREE'                  // 無料
}

export enum BlogStatus {
  PUBLISHED = 'PUBLISHED',
  DRAFT = 'DRAFT',
  SCHEDULED = 'SCHEDULED'
}

export interface PriceInfo {
  category: string;
  label: string;
  price: string;
  note?: string;
}

export interface NearbyFacility {
  id: string;
  name: string;
  category: 'restaurant' | 'convenience' | 'hotel' | 'parking' | 'station';
  distance: string; // "徒歩3分" など
  mapUrl: string;
}

export interface Coupon {
  id: string;
  storeId: string;
  title: string;
  discount: string;
  condition: string;
  expiry: string;
  isActive: boolean;
  order?: number;
}

export interface Store {
  id: string;
  name: string;
  shop_name: string;
  genre: string;
  area: string;
  address: string;
  phone: string;
  email: string;
  officialUrl: string;
  openingTime: string;
  closingTime: string;
  businessHours: {
    open: string;
    reception: string;
  };
  pricing: PriceInfo[];
  plan: StorePlan;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  tags: string[];
  description: string;
  castCount: number;
  nearbyFacilities?: NearbyFacility[];
  casts?: Cast[];
  coupons?: Coupon[];
}

export interface Cast {
  id: string;
  storeId: string;
  name: string;
  age?: number;
  height?: number;
  imageUrl: string;
  order: number;
}

export interface Blog {
  id: string;
  storeId: string;
  storeName?: string;
  title: string;
  summary: string;
  content: string;
  imageUrl: string;
  createdAt: string;
  viewCount: number;
  status?: BlogStatus;
  publishedAt?: string;
  isFeatured?: boolean;
}

export interface AccessLog {
  date: string;
  pv: number;
  uu: number;
}

export interface AreaFeature {
  id: string;
  slug: string;
  title: string;
  area: string;
  description: string;
  content: string;
  imageUrl: string;
  tags: string[];
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface StoreAccount {
  id: string;
  storeId: string;
  loginId: string;
  lastLogin: string;
}
