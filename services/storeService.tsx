import { supabase } from './supabase';
import { Store, Blog } from '../types';

// services/storeService.ts
export const fetchStores = async (): Promise<Store[]> => {
  const { data, error } = await supabase
    .from('sex_shop')
    .select('*, opening_time, closing_time, nearby_facilities(*), store_prices(*), store_casts(*), store_coupons(*)');

  if (error) {
    console.error('Error fetching stores:', error);
    return [];
  }

  // 取り出した中身を、UIが使いやすい形に変換してあげる
  return (data || []).map(item => ({
    id: item.id,
    name: item.name,
    shop_name: item.name,
    genre: item.genre || "店舗",
    area: item.area || "未設定",
    address: item.address || "",
    phone: item.phone || "",
    email: item.email || "",
    officialUrl: item.officialUrl || "",
    openingTime: item.opening_time || "10:00",
    closingTime: item.closing_time || "22:00",
    businessHours: item.business_hours || { open: "10:00", reception: "09:00 - 22:00" },
    pricing: (item.store_prices || []).map((p: any) => ({
      category: p.category || 'Standard',
      label: p.label,
      price: p.price,
      note: p.note
    })).sort((a: any, b: any) => (a.sort_order || 0) - (b.sort_order || 0)),
    plan: item.plan,
    rating: item.rating || 0,
    reviewCount: item.review_count || 0,
    imageUrl: item.imageUrl || 'https://placehold.co/400',
    tags: item.tags || [],
    description: item.description || "",
    castCount: item.cast_count || 0,
    nearbyFacilities: (item.nearby_facilities || []).map((f: any) => ({
      id: f.id,
      name: f.name,
      category: f.category,
      distance: f.distance,
      mapUrl: f.map_url
    })),
    casts: (item.store_casts || []).map((c: any) => ({
      id: c.id,
      storeId: c.store_id,
      name: c.name,
      age: c.age,
      height: c.height,
      imageUrl: c.image_url,
      order: c.sort_order
    })).sort((a: any, b: any) => (a.order || 0) - (b.order || 0)),
    coupons: (item.store_coupons || []).filter((cp: any) => cp.is_active).map((cp: any) => ({
      id: String(cp.id),
      storeId: String(cp.store_id),
      title: cp.title,
      discount: cp.discount,
      condition: cp.condition || '',
      expiry: cp.expiry || '',
      isActive: cp.is_active,
      order: cp.sort_order || 0
    })).sort((a: any, b: any) => (a.order || 0) - (b.order || 0)),
  })) as Store[];
};

export const fetchStoreById = async (id: string): Promise<Store | null> => {
  const { data, error } = await supabase
    .from('sex_shop')
    .select('*, opening_time, closing_time, nearby_facilities(*), store_prices(*), store_casts(*), store_coupons(*)')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching store:', error);
    return null;
  }

  if (!data) return null;

  return {
    id: data.id,
    name: data.name,
    shop_name: data.name,
    genre: data.genre || "店舗",
    area: data.area || "未設定",
    address: data.address || "",
    phone: data.phone || "",
    email: data.email || "",
    officialUrl: data.officialUrl || "",
    openingTime: data.opening_time || "10:00",
    closingTime: data.closing_time || "22:00",
    businessHours: data.business_hours || { open: "10:00", reception: "09:00 - 22:00" },
    pricing: (data.store_prices || []).map((p: any) => ({
      category: p.category || 'Standard',
      label: p.label,
      price: p.price,
      note: p.note
    })).sort((a: any, b: any) => (a.sort_order || 0) - (b.sort_order || 0)),
    plan: data.plan,
    rating: data.rating || 0,
    reviewCount: data.review_count || 0,
    imageUrl: data.imageUrl || 'https://placehold.co/400',
    tags: data.tags || [],
    description: data.description || "",
    castCount: data.cast_count || 0,
    nearbyFacilities: (data.nearby_facilities || []).map((f: any) => ({
      id: f.id,
      name: f.name,
      category: f.category,
      distance: f.distance,
      mapUrl: f.map_url
    })),
    casts: (data.store_casts || []).map((c: any) => ({
      id: c.id,
      storeId: c.store_id,
      name: c.name,
      age: c.age,
      height: c.height,
      imageUrl: c.image_url,
      order: c.sort_order
    })).sort((a: any, b: any) => (a.order || 0) - (b.order || 0)),
    coupons: (data.store_coupons || []).filter((cp: any) => cp.is_active).map((cp: any) => ({
      id: String(cp.id),
      storeId: String(cp.store_id),
      title: cp.title,
      discount: cp.discount,
      condition: cp.condition || '',
      expiry: cp.expiry || '',
      isActive: cp.is_active,
      order: cp.sort_order || 0
    })).sort((a: any, b: any) => (a.order || 0) - (b.order || 0)),
  } as Store;
};

export const fetchBlogs = async (storeId?: string): Promise<Blog[]> => {
  let query = supabase
    .from('blog')
    .select(`
      *,
      sex_shop!blog_store_id_fkey (
        name
      )
    `);

  if (storeId) {
    query = query.eq('store_id', storeId);
  }

  // Order by created_at desc
  query = query.order('created_at', { ascending: false });

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching blogs:', error);
    return [];
  }

  return (data || []).map(item => ({
    id: item.id,
    storeId: item.store_id,
    storeName: item.sex_shop?.name || '',
    title: item.title,
    summary: item.summary,
    content: item.content,
    imageUrl: item.image_url,
    createdAt: new Date(item.created_at).toISOString().split('T')[0], // Simple date format
    viewCount: item.view_count,
    isFeatured: item.is_featured,
    status: item.status
  })) as Blog[];
};

export const fetchBlogById = async (blogId: string): Promise<Blog | null> => {
  const { data, error } = await supabase
    .from('blog')
    .select('*')
    .eq('id', blogId)
    .single();

  if (error) {
    console.error('Error fetching blog:', error);
    return null;
  }

  if (!data) return null;

  return {
    id: data.id,
    storeId: data.store_id,
    title: data.title,
    summary: data.summary,
    content: data.content,
    imageUrl: data.image_url,
    createdAt: new Date(data.created_at).toISOString().split('T')[0],
    viewCount: data.view_count,
    isFeatured: data.is_featured,
    status: data.status
  };
};

// --- Store Account Operations ---
export const loginStore = async (loginId: string, password: string): Promise<{ success: boolean; storeId?: string }> => {
  const { data, error } = await supabase
    .from('store_accounts')
    .select('*')
    .eq('login_id', loginId)
    .eq('password_hash', password)
    .single();

  if (error || !data) {
    return { success: false };
  }

  return { success: true, storeId: data.store_id };
};

// --- Store CRUD Operations ---
export const updateStore = async (storeId: string, updates: Partial<Store>): Promise<boolean> => {
  const { error } = await supabase
    .from('sex_shop')
    .update({
      name: updates.name,
      description: updates.description,
      phone: updates.phone,
      email: updates.email,
      officialUrl: updates.officialUrl,
      imageUrl: updates.imageUrl,
    })
    .eq('id', storeId);

  if (error) {
    console.error('Error updating store:', error);
    return false;
  }

  return true;
};

// --- Cast CRUD Operations ---
export const fetchCastsByStoreId = async (storeId: string): Promise<any[]> => {
  const { data, error } = await supabase
    .from('store_casts')
    .select('*')
    .eq('store_id', storeId)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching casts:', error);
    return [];
  }

  return (data || []).map(c => ({
    id: c.id,
    storeId: c.store_id,
    name: c.name,
    age: c.age,
    height: c.height,
    imageUrl: c.image_url,
    order: c.sort_order
  }));
};

export const createCast = async (storeId: string, cast: any): Promise<any> => {
  const { data, error } = await supabase
    .from('store_casts')
    .insert({
      store_id: storeId,
      name: cast.name,
      age: cast.age,
      height: cast.height,
      image_url: cast.imageUrl,
      sort_order: cast.order || 0
    })
    .select()
    .single();

  if (error) {
    console.error('Error creating cast:', error);
    return null;
  }

  return {
    id: data.id,
    storeId: data.store_id,
    name: data.name,
    age: data.age,
    height: data.height,
    imageUrl: data.image_url,
    order: data.sort_order
  };
};

export const updateCast = async (castId: string, updates: any): Promise<boolean> => {
  const { error } = await supabase
    .from('store_casts')
    .update({
      name: updates.name,
      age: updates.age,
      height: updates.height,
      image_url: updates.imageUrl,
      sort_order: updates.order || 0
    })
    .eq('id', castId);

  if (error) {
    console.error('Error updating cast:', error);
    return false;
  }

  return true;
};

export const deleteCast = async (castId: string): Promise<boolean> => {
  const { error } = await supabase
    .from('store_casts')
    .delete()
    .eq('id', castId);

  if (error) {
    console.error('Error deleting cast:', error);
    return false;
  }

  return true;
};

// --- Coupon CRUD Operations ---
export const fetchCouponsByStoreId = async (storeId: string): Promise<any[]> => {
  const { data, error } = await supabase
    .from('store_coupons')
    .select('*')
    .eq('store_id', storeId)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching coupons:', error);
    return [];
  }

  return (data || []).map(cp => ({
    id: String(cp.id),
    storeId: String(cp.store_id),
    title: cp.title,
    discount: cp.discount,
    condition: cp.condition || '',
    expiry: cp.expiry || '',
    isActive: cp.is_active,
    order: cp.sort_order || 0
  }));
};

export const createCoupon = async (storeId: string, coupon: any): Promise<any> => {
  const { data, error } = await supabase
    .from('store_coupons')
    .insert({
      store_id: storeId,
      title: coupon.title,
      discount: coupon.discount,
      condition: coupon.condition,
      expiry: coupon.expiry,
      is_active: true,
      sort_order: coupon.order || 0
    })
    .select()
    .single();

  if (error) {
    console.error('Error creating coupon:', error);
    return null;
  }

  return {
    id: String(data.id),
    storeId: String(data.store_id),
    title: data.title,
    discount: data.discount,
    condition: data.condition,
    expiry: data.expiry,
    isActive: data.is_active,
    order: data.sort_order
  };
};

export const updateCoupon = async (couponId: string, updates: any): Promise<boolean> => {
  const { error } = await supabase
    .from('store_coupons')
    .update({
      title: updates.title,
      discount: updates.discount,
      condition: updates.condition,
      expiry: updates.expiry,
      is_active: updates.isActive,
      sort_order: updates.order || 0
    })
    .eq('id', couponId);

  if (error) {
    console.error('Error updating coupon:', error);
    return false;
  }

  return true;
};

export const deleteCoupon = async (couponId: string): Promise<boolean> => {
  const { error } = await supabase
    .from('store_coupons')
    .delete()
    .eq('id', couponId);

  if (error) {
    console.error('Error deleting coupon:', error);
    return false;
  }

  return true;
};

// --- Nearby Facility CRUD Operations ---
export const addNearbyFacility = async (storeId: string, facility: any): Promise<any> => {
  const { data, error } = await supabase
    .from('nearby_facilities')
    .insert({
      store_id: storeId,
      name: facility.name,
      category: facility.category,
      distance: facility.distance,
      map_url: facility.mapUrl
    })
    .select()
    .single();

  if (error) {
    console.error('Error adding nearby facility:', error);
    return null;
  }

  return {
    id: String(data.id),
    name: data.name,
    category: data.category,
    distance: data.distance,
    mapUrl: data.map_url
  };
};

export const deleteNearbyFacility = async (facilityId: string): Promise<boolean> => {
  const { error } = await supabase
    .from('nearby_facilities')
    .delete()
    .eq('id', facilityId);

  if (error) {
    console.error('Error deleting nearby facility:', error);
    return false;
  }

  return true;
};

// --- Blog CRUD Operations ---
export const createBlog = async (blog: Omit<Blog, 'id'>): Promise<Blog | null> => {
  const { data, error } = await supabase
    .from('blog')
    .insert({
      store_id: blog.storeId,
      title: blog.title,
      summary: blog.summary,
      content: blog.content,
      image_url: blog.imageUrl,
      status: blog.status || 'PUBLISHED',
      is_featured: blog.isFeatured || false,
      view_count: 0
    })
    .select()
    .single();

  if (error) {
    console.error('Error creating blog:', error);
    return null;
  }

  return {
    id: data.id,
    storeId: data.store_id,
    title: data.title,
    summary: data.summary,
    content: data.content,
    imageUrl: data.image_url,
    createdAt: new Date(data.created_at).toISOString().split('T')[0],
    viewCount: data.view_count,
    isFeatured: data.is_featured,
    status: data.status
  };
};

export const updateBlog = async (blogId: string, updates: Partial<Blog>): Promise<boolean> => {
  const { error } = await supabase
    .from('blog')
    .update({
      title: updates.title,
      summary: updates.summary,
      content: updates.content,
      image_url: updates.imageUrl,
      status: updates.status,
      is_featured: updates.isFeatured
    })
    .eq('id', blogId);

  if (error) {
    console.error('Error updating blog:', error);
    return false;
  }

  return true;
};

export const deleteBlog = async (blogId: string): Promise<boolean> => {
  const { error } = await supabase
    .from('blog')
    .delete()
    .eq('id', blogId);

  if (error) {
    console.error('Error deleting blog:', error);
    return false;
  }

  return true;
};

// --- Access Analytics ---
export const recordStoreAccess = async (storeId: string, actionType?: string): Promise<void> => {
  try {
    await supabase
      .from('access_log')
      .insert({
        store_id: storeId,
        action_type: actionType || 'page_view'
      });
  } catch (error) {
    console.error('Error recording access:', error);
  }
};


export const fetchStoreAccessStats = async (storeId: string, period: '7days' | '30days' | '90days' = '30days') => {
  // Generate mock data based on period
  const days = period === '7days' ? 7 : period === '30days' ? 30 : 90;
  const dailyData = [];

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = `${date.getMonth() + 1}/${date.getDate()}`;
    const count = Math.floor(Math.random() * 150) + 50; // Random between 50-200
    dailyData.push({ date: dateStr, count });
  }

  // Mock data
  return {
    totalPageViews: Math.floor(Math.random() * 5000) + 2000,
    uniqueVisitors: Math.floor(Math.random() * 2000) + 800,
    totalClicks: Math.floor(Math.random() * 1500) + 500,
    avgDuration: Math.floor(Math.random() * 5) + 2,
    dailyData,
    topPages: [
      { path: '/store/detail', views: Math.floor(Math.random() * 800) + 400 },
      { path: '/cast/profile', views: Math.floor(Math.random() * 600) + 300 },
      { path: '/coupons', views: Math.floor(Math.random() * 500) + 250 },
      { path: '/blog/list', views: Math.floor(Math.random() * 400) + 200 },
      { path: '/access', views: Math.floor(Math.random() * 300) + 150 }
    ]
  };
};

export const fetchStoreTotalAccessStats = async (storeId: string): Promise<any> => {
  const { data, error } = await supabase
    .from('access_log')
    .select('*')
    .eq('store_id', storeId);

  if (error) {
    console.error('Error fetching total access stats:', error);
    return {
      totalAccess: 0,
      officialSiteClicks: 0,
      contactClicks: 0,
      dailyAccess: []
    };
  }

  const totalAccess = data?.length || 0;
  const officialSiteClicks = data?.filter((log: any) => log.action_type === 'official_site_click').length || 0;
  const contactClicks = (data?.filter((log: any) => log.action_type === 'email_click').length || 0) +
    (data?.filter((log: any) => log.action_type === 'phone_click').length || 0);

  // Group by day
  const dailyGrouped = (data || []).reduce((acc: any, log: any) => {
    const date = new Date(log.created_at).toISOString().split('T')[0];
    if (!acc[date]) {
      acc[date] = { date, pv: 0, uu: new Set() };
    }
    acc[date].pv++;
    acc[date].uu.add(log.user_id || log.created_at);
    return acc;
  }, {});

  const dailyAccess = Object.values(dailyGrouped).map((g: any) => ({
    date: g.date,
    pv: g.pv,
    uu: g.uu.size
  })).sort((a: any, b: any) => a.date.localeCompare(b.date));

  return {
    totalAccess,
    officialSiteClicks,
    contactClicks,
    dailyAccess
  };
};

// services/storeService.ts (additions)
import { AreaFeature } from '../types';

export const fetchAreaFeatures = async (): Promise<AreaFeature[]> => {
  const { data, error } = await supabase
    .from('area_features')
    .select('*')
    .eq('is_published', true)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching area features:', error);
    return [];
  }

  return (data || []).map(item => ({
    id: item.id,
    slug: item.slug,
    title: item.title,
    area: item.area,
    description: item.description,
    content: item.content,
    imageUrl: item.image_url,
    tags: item.tags || [],
    isPublished: item.is_published,
    createdAt: item.created_at,
    updatedAt: item.updated_at
  }));
};

export const fetchAreaFeatureBySlug = async (slug: string): Promise<AreaFeature | null> => {
  const { data, error } = await supabase
    .from('area_features')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) {
    console.error('Error fetching area feature:', error);
    return null;
  }

  if (!data) return null;

  return {
    id: data.id,
    slug: data.slug,
    title: data.title,
    area: data.area,
    description: data.description,
    content: data.content,
    imageUrl: data.image_url,
    tags: data.tags || [],
    isPublished: data.is_published,
    createdAt: data.created_at,
    updatedAt: data.updated_at
  };
};
