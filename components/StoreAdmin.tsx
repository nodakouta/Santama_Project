
import React, { useState, useRef, useEffect } from 'react';
import { Store, Cast, Coupon, Blog, BlogStatus, NearbyFacility } from '../types';
import { mockStores, mockBlogs, mockCasts, mockCoupons } from '../data/mockData';
import { fetchStoreById, fetchCastsByStoreId, createCast, updateCast, deleteCast, fetchCouponsByStoreId, createCoupon, updateCoupon, deleteCoupon, addNearbyFacility, deleteNearbyFacility, fetchBlogs, createBlog, updateBlog, deleteBlog, fetchStoreAccessStats } from '../services/storeService';
import { searchNearbyFacilities } from '../services/nearbyFacilityService';
import { StoreAnalytics } from './StoreAnalytics';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { SortableCastItem } from './SortableCastItem';
import { SortableCouponItem } from './SortableCouponItem';

interface StoreAdminProps {
  onLogout: () => void;
  storeId?: string | null;
}

export const StoreAdmin: React.FC<StoreAdminProps> = ({ onLogout, storeId }) => {
  const [activeSubTab, setActiveSubTab] = useState<'profile' | 'casts' | 'coupons' | 'blogs' | 'analytics'>('profile');
  const [store, setStore] = useState<Store | null>(null);

  // Modal States
  const [modalType, setModalType] = useState<'none' | 'blog' | 'cast' | 'coupon'>('none');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState<any>({});

  // Local Data States for CRUD simulation
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [casts, setCasts] = useState<Cast[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [nearbyFacilities, setNearbyFacilities] = useState<NearbyFacility[]>([]);
  const [searchResults, setSearchResults] = useState<NearbyFacility[]>([]);
  const [isLoadingFacilities, setIsLoadingFacilities] = useState<boolean>(false);

  useEffect(() => {
    if (storeId) {
      const loadStore = async () => {
        const data = await fetchStoreById(storeId);
        if (data) {
          setStore(data);
          // Fetch real data from Supabase
          const castData = await fetchCastsByStoreId(storeId);
          setCasts(castData);
          const couponData = await fetchCouponsByStoreId(storeId);
          setCoupons(couponData);
          // Fetch blogs from Supabase
          const blogData = await fetchBlogs(storeId);
          setBlogs(blogData);
          // Initialize nearby facilities from database (registered only)
          setNearbyFacilities(data.nearbyFacilities || []);
          // Automatically fetch nearby facilities from store address for search results
          if (data.area) {
            setIsLoadingFacilities(true);
            searchNearbyFacilities(data.area)
              .then(facilities => {
                // Filter out already registered facilities
                const existingIds = new Set((data.nearbyFacilities || []).map(f => f.id));
                const newFacilities = facilities.filter(f => !existingIds.has(f.id));
                setSearchResults(newFacilities);
              })
              .catch(error => {
                console.error('Error auto-loading nearby facilities:', error);
              })
              .finally(() => {
                setIsLoadingFacilities(false);
              });
          }
        }
      };
      loadStore();
    }
  }, [storeId]);

  // --- Drag and Drop Setup ---
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = casts.findIndex((cast) => cast.id === active.id);
      const newIndex = casts.findIndex((cast) => cast.id === over.id);

      const newCasts = arrayMove(casts, oldIndex, newIndex);

      // Update local state immediately for smooth UX
      setCasts(newCasts);

      // Update order values and save to database
      const updates: Cast[] = newCasts.map((cast, index) => ({
        ...cast,
        order: index + 1
      }));

      // Save all updated orders to database
      for (const cast of updates) {
        await updateCast(cast.id, { order: cast.order });
      }
    }
  };

  const handleCouponDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = coupons.findIndex((coupon) => coupon.id === active.id);
      const newIndex = coupons.findIndex((coupon) => coupon.id === over.id);

      const newCoupons = arrayMove(coupons, oldIndex, newIndex);

      // Update local state immediately for smooth UX
      setCoupons(newCoupons);

      // Update order values and save to database
      const updates: Coupon[] = newCoupons.map((coupon, index) => ({
        ...coupon,
        order: index + 1
      }));

      // Save all updated orders to database
      for (const coupon of updates) {
        await updateCoupon(coupon.id, { order: coupon.order });
      }
    }
  };

  // --- Handlers ---
  const handleOpenModal = (type: 'blog' | 'cast' | 'coupon', item: any = null) => {
    setModalType(type);
    setEditingItem(item);
    setPreviewImage(item?.imageUrl || null);

    if (type === 'blog') {
      setFormData({
        title: item?.title || '',
        summary: item?.summary || '',
        content: item?.content || '',
        imageUrl: item?.imageUrl || '',
        status: item?.status || BlogStatus.PUBLISHED,
        publishedAt: item?.publishedAt || item?.createdAt || new Date().toISOString().split('T')[0]
      });
    } else if (type === 'cast') {
      setFormData({
        name: item?.name || '',
        age: item?.age || '',
        height: item?.height || '',
        imageUrl: item?.imageUrl || '',
        order: item?.order || casts.length + 1
      });
    } else if (type === 'coupon') {
      setFormData({
        title: item?.title || '',
        discount: item?.discount || '',
        condition: item?.condition || '',
        expiry: item?.expiry || '',
        isActive: item ? item.isActive : true,
        order: item?.order || coupons.length + 1
      });
    }
  };

  const handleCloseModal = () => {
    setModalType('none');
    setEditingItem(null);
    setPreviewImage(null);
    setFormData({});
  };

  const handleDelete = async (type: 'blog' | 'cast' | 'coupon', id: string) => {
    if (!window.confirm('この項目を削除してもよろしいですか？')) return;
    if (type === 'blog') {
      const success = await deleteBlog(id);
      if (success) {
        setBlogs(prev => prev.filter(b => b.id !== id));
      } else {
        alert('ブログの削除に失敗しました');
      }
    }
    if (type === 'cast') {
      const success = await deleteCast(id);
      if (success) {
        setCasts(prev => prev.filter(c => c.id !== id));
      } else {
        alert('キャストの削除に失敗しました');
      }
    }
    if (type === 'coupon') {
      const success = await deleteCoupon(id);
      if (success) {
        setCoupons(prev => prev.filter(cp => cp.id !== id));
      } else {
        alert('クーポンの削除に失敗しました');
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!store) return;

    if (modalType === 'blog') {
      if (editingItem) {
        // Update existing blog
        const success = await updateBlog(editingItem.id, {
          title: formData.title,
          summary: formData.summary,
          content: formData.content,
          imageUrl: formData.imageUrl,
          status: formData.status
        });
        if (success) {
          setBlogs(prev => prev.map(b => b.id === editingItem.id ? { ...b, ...formData } : b));
        } else {
          alert('ブログの更新に失敗しました');
        }
      } else {
        // Create new blog
        const newBlog = await createBlog({
          storeId: store.id,
          title: formData.title,
          summary: formData.summary,
          content: formData.content,
          imageUrl: formData.imageUrl,
          status: formData.status,
          createdAt: new Date().toISOString().split('T')[0],
          viewCount: 0,
          isFeatured: false
        });
        if (newBlog) {
          setBlogs(prev => [newBlog, ...prev]);
        } else {
          alert('ブログの作成に失敗しました');
        }
      }
    } else if (modalType === 'cast') {
      if (editingItem) {
        // Update existing cast
        const success = await updateCast(editingItem.id, {
          name: formData.name,
          age: formData.age ? Number(formData.age) : undefined,
          height: formData.height ? Number(formData.height) : undefined,
          imageUrl: formData.imageUrl,
          order: Number(formData.order)
        });
        if (success) {
          setCasts(prev => prev.map(c => c.id === editingItem.id ? { ...c, ...formData, age: Number(formData.age), height: Number(formData.height), order: Number(formData.order) } : c));
        } else {
          alert('キャストの更新に失敗しました');
        }
      } else {
        // Create new cast
        const newCast = await createCast(store.id, {
          name: formData.name,
          age: formData.age ? Number(formData.age) : undefined,
          height: formData.height ? Number(formData.height) : undefined,
          imageUrl: formData.imageUrl,
          order: Number(formData.order)
        });
        if (newCast) {
          setCasts(prev => [...prev, newCast]);
        } else {
          alert('キャストの追加に失敗しました');
        }
      }
    } else if (modalType === 'coupon') {
      if (editingItem) {
        // Update existing coupon
        const success = await updateCoupon(editingItem.id, {
          title: formData.title,
          discount: formData.discount,
          condition: formData.condition,
          expiry: formData.expiry,
          isActive: formData.isActive
        });
        if (success) {
          setCoupons(prev => prev.map(cp => cp.id === editingItem.id ? { ...cp, ...formData } : cp));
        } else {
          alert('クーポンの更新に失敗しました');
        }
      } else {
        // Create new coupon
        const newCoupon = await createCoupon(store.id, {
          title: formData.title,
          discount: formData.discount,
          condition: formData.condition || '',
          expiry: formData.expiry || '',
          isActive: formData.isActive
        });
        if (newCoupon) {
          setCoupons(prev => [...prev, newCoupon]);
        } else {
          alert('クーポンの追加に失敗しました');
        }
      }
    }
    handleCloseModal();
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setPreviewImage(base64);
        setFormData((prev: any) => ({ ...prev, imageUrl: base64 }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Nearby Facility Handlers
  const handleAddFacility = async (facility: NearbyFacility) => {
    if (!store) return;

    // Add to database
    const newFacility = await addNearbyFacility(store.id, {
      name: facility.name,
      category: facility.category,
      distance: facility.distance,
      mapUrl: facility.mapUrl
    });

    if (newFacility) {
      // Remove from search results
      setSearchResults(prev => prev.filter(f => f.name !== facility.name || f.category !== facility.category));
      // Add to registered facilities
      setNearbyFacilities(prev => [...prev, newFacility]);
    } else {
      alert('周辺施設の追加に失敗しました');
    }
  };



  const handleRemoveFacility = async (facilityId: string) => {
    if (!window.confirm('この施設を削除してもよろしいですか?')) return;

    const success = await deleteNearbyFacility(facilityId);
    if (success) {
      setNearbyFacilities(prev => prev.filter(f => f.id !== facilityId));
    } else {
      alert('周辺施設の削除に失敗しました');
    }
  };

  if (!storeId) return <div className="min-h-screen flex items-center justify-center font-serif text-stone-400">Please log in.</div>;
  if (!store) return <div className="min-h-screen flex items-center justify-center font-serif text-stone-400">Loading Dashboard...</div>;

  return (
    <div className="flex flex-col md:flex-row gap-8 animate-in fade-in duration-700">
      {/* Sidebar Nav */}
      <aside className="w-full md:w-72 space-y-4">
        {/* Store Profile Card */}
        <div className="p-8 bg-stone-600 rounded-[2.5rem] shadow-lg border border-stone-500 mb-6 text-center relative overflow-hidden group">
          {/* Subtle background pattern */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-50"></div>

          <div className="relative z-10">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm text-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl font-bold font-serif shadow-xl border border-white/30 group-hover:scale-110 transition-transform duration-500">
              {store.name[0]}
            </div>
            <h3 className="font-serif font-bold text-white text-xl leading-tight mb-2">{store.name}</h3>
            <p className="text-[10px] text-white/70 font-black uppercase tracking-[0.2em]">Owner Dashboard</p>

            {/* Stats */}
            <div className="mt-6 pt-6 border-t border-white/20 grid grid-cols-3 gap-2">
              <div className="text-center">
                <div className="text-2xl font-black text-white">{casts.length}</div>
                <div className="text-[8px] text-white/60 uppercase tracking-widest">Casts</div>
              </div>
              <div className="text-center border-x border-white/20">
                <div className="text-2xl font-black text-white">{blogs.length}</div>
                <div className="text-[8px] text-white/60 uppercase tracking-widest">Blogs</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-black text-white">{coupons.length}</div>
                <div className="text-[8px] text-white/60 uppercase tracking-widest">Coupons</div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-2">
          {[
            { id: 'profile', icon: 'fas fa-store', label: '店舗情報編集' },
            { id: 'casts', icon: 'fas fa-users', label: 'キャスト管理' },
            { id: 'coupons', icon: 'fas fa-ticket-alt', label: 'クーポン管理' },
            { id: 'blogs', icon: 'fas fa-pen-nib', label: 'ブログ管理' },
            { id: 'analytics', icon: 'fas fa-chart-line', label: 'アクセス解析' },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveSubTab(item.id as any)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold text-sm transition-all duration-300 group relative overflow-hidden ${activeSubTab === item.id
                ? 'bg-stone-600 text-white shadow-md'
                : 'bg-white text-stone-600 hover:bg-stone-50 hover:text-stone-800 border border-stone-200 hover:border-stone-300'
                }`}
            >
              <i className={`${item.icon} text-lg relative z-10`}></i>
              <span className="relative z-10 tracking-wide">{item.label}</span>

              {activeSubTab === item.id && (
                <i className="fas fa-chevron-right ml-auto text-sm"></i>
              )}
            </button>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="pt-6 mt-6 border-t border-stone-200">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold text-sm text-rose-600 hover:text-white bg-rose-50 hover:bg-rose-500 border border-rose-200 hover:border-rose-500 transition-all duration-300 group"
          >
            <i className="fas fa-sign-out-alt text-lg group-hover:rotate-180 transition-transform duration-500"></i>
            <span className="tracking-wide">ログアウト</span>
          </button>
        </div>
      </aside>

      {/* Main Panel */}
      <div className="flex-1 space-y-6">
        {/* Blog Management */}
        {activeSubTab === 'blogs' && (
          <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-stone-100">
            <div className="flex justify-between items-center mb-10">
              <h4 className="text-2xl font-serif font-bold text-stone-900 flex items-center gap-3">
                <i className="fas fa-pen-nib text-stone-600 text-lg"></i> ブログ記事管理
              </h4>
              <button
                onClick={() => handleOpenModal('blog')}
                className="px-6 py-3 bg-stone-100 text-stone-600 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-stone-200 transition-colors"
              >
                <i className="fas fa-plus mr-2"></i> 新規投稿
              </button>
            </div>

            <div className="space-y-4">
              {blogs.length === 0 ? (
                <div className="text-center py-20 bg-stone-50 rounded-[2rem] border border-dashed border-stone-200 text-stone-400 font-serif italic text-lg">
                  No blog posts yet.
                </div>
              ) : (
                blogs.map((blog) => (
                  <div key={blog.id} className="flex items-center gap-6 p-5 bg-stone-50/50 rounded-3xl border border-stone-100 group hover:bg-white hover:shadow-xl transition-all duration-500">
                    <div className="w-24 h-16 rounded-xl overflow-hidden bg-stone-200 flex-shrink-0 shadow-sm">
                      <img src={blog.imageUrl} className="w-full h-full object-cover" alt={blog.title} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${blog.status === BlogStatus.PUBLISHED ? 'bg-emerald-100 text-emerald-600' :
                          blog.status === BlogStatus.DRAFT ? 'bg-stone-200 text-stone-500' : 'bg-amber-100 text-amber-600'
                          }`}>
                          {blog.status || 'PUBLISHED'}
                        </span>
                        <span className="text-[10px] text-stone-400 font-bold">{blog.publishedAt || blog.createdAt}</span>
                      </div>
                      <h5 className="font-serif font-bold text-stone-900 truncate">{blog.title}</h5>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleOpenModal('blog', blog)} className="w-10 h-10 flex items-center justify-center bg-white rounded-xl text-stone-300 hover:text-stone-600 border border-stone-100 shadow-sm transition-all"><i className="fas fa-edit text-xs"></i></button>
                      <button onClick={() => handleDelete('blog', blog.id)} className="w-10 h-10 flex items-center justify-center bg-white rounded-xl text-stone-300 hover:text-rose-500 border border-stone-100 shadow-sm transition-all"><i className="fas fa-trash text-xs"></i></button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Cast Management */}
        {activeSubTab === 'casts' && (
          <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-stone-100">
            <div className="flex justify-between items-center mb-10">
              <h4 className="text-2xl font-serif font-bold text-stone-900 flex items-center gap-3">
                <i className="fas fa-users text-stone-600 text-lg"></i> キャスト管理
              </h4>
              <button
                onClick={() => handleOpenModal('cast')}
                className="px-6 py-3 bg-stone-100 text-stone-600 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-stone-200 transition-colors"
              >
                <i className="fas fa-plus mr-2"></i> キャスト追加
              </button>
            </div>

            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={casts.map(cast => cast.id)}
                strategy={verticalListSortingStrategy}
              >
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                  {casts.map(cast => (
                    <SortableCastItem
                      key={cast.id}
                      cast={cast}
                      onEdit={(cast) => handleOpenModal('cast', cast)}
                      onDelete={(id) => handleDelete('cast', id)}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          </div>
        )}

        {/* Coupon Management */}
        {activeSubTab === 'coupons' && (
          <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-stone-100">
            <div className="flex justify-between items-center mb-10">
              <h4 className="text-2xl font-serif font-bold text-stone-900 flex items-center gap-3">
                <i className="fas fa-ticket-alt text-stone-600 text-lg"></i> クーポン管理
              </h4>
              <button
                onClick={() => handleOpenModal('coupon')}
                className="px-6 py-3 bg-stone-100 text-stone-600 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-stone-200 transition-colors"
              >
                <i className="fas fa-plus mr-2"></i> クーポン作成
              </button>
            </div>

            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleCouponDragEnd}
            >
              <SortableContext
                items={coupons.map(coupon => coupon.id)}
                strategy={verticalListSortingStrategy}
              >
                <div className="space-y-6">
                  {coupons.map(coupon => (
                    <SortableCouponItem
                      key={coupon.id}
                      coupon={coupon}
                      onEdit={(coupon) => handleOpenModal('coupon', coupon)}
                      onDelete={(id) => handleDelete('coupon', id)}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          </div>
        )}

        {/* Profile Management */}
        {activeSubTab === 'profile' && (
          <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-stone-100">
            <h4 className="text-2xl font-serif font-bold text-stone-900 mb-8 flex items-center gap-3">
              <i className="fas fa-edit text-stone-600 text-lg"></i> 店舗基本情報の編集
            </h4>
            <form key={store.id} onSubmit={(e) => { e.preventDefault(); alert('保存しました'); }} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-black text-stone-600 uppercase tracking-[0.15em]">店舗名</label>
                  <input type="text" defaultValue={store.name} className="w-full p-4 bg-stone-50 border border-stone-100 rounded-2xl focus:ring-2 focus:ring-stone-200 outline-none transition-all font-medium" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-stone-600 uppercase tracking-[0.15em]">ジャンル</label>
                  <input type="text" defaultValue={store.genre} className="w-full p-4 bg-stone-50 border border-stone-100 rounded-2xl focus:ring-2 focus:ring-stone-200 outline-none transition-all font-medium" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-stone-600 uppercase tracking-[0.15em]">店舗住所</label>
                <input type="text" defaultValue={store.area} className="w-full p-4 bg-stone-50 border border-stone-100 rounded-2xl focus:ring-2 focus:ring-stone-200 outline-none transition-all font-medium" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-stone-600 uppercase tracking-[0.15em]">店舗PRコメント</label>
                <textarea defaultValue={store.description} className="w-full p-6 bg-stone-50 border border-stone-200 rounded-[2rem] focus:ring-2 focus:ring-stone-300 focus:border-stone-400 outline-none h-40 leading-relaxed font-medium text-stone-700" />
              </div>
              <div className="flex justify-end pt-4">
                <button type="submit" className="px-10 py-4 bg-stone-600 text-white rounded-full font-bold text-sm shadow-md hover:bg-stone-500 hover:-translate-y-1 transition-all">
                  変更を保存する
                </button>
              </div>
            </form>

            {/* Nearby Facilities Management */}
            <div className="mt-12 pt-12 border-t border-stone-100">
              <h4 className="text-2xl font-serif font-bold text-stone-900 mb-8 flex items-center gap-3">
                <i className="fas fa-map-marker-alt text-stone-600 text-lg"></i> 周辺施設
              </h4>

              {/* Search Results Area */}
              <div className="mb-8">
                <div className="text-xs font-black text-stone-600 uppercase tracking-[0.15em] mb-4">
                  検索結果 ({searchResults.length}件)
                </div>
                {isLoadingFacilities ? (
                  <div className="text-center py-12 bg-stone-50 rounded-[2rem] border-2 border-dashed border-stone-100">
                    <i className="fas fa-spinner fa-spin text-stone-600 text-2xl mb-3"></i>
                    <p className="text-stone-400 font-serif italic">周辺施設を検索中...</p>
                  </div>
                ) : searchResults.length === 0 ? (
                  <div className="text-center py-12 bg-stone-50 rounded-[2rem] border-2 border-dashed border-stone-100 text-stone-400 font-serif italic">
                    検索結果がありません
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {searchResults.map((facility) => (
                      <div
                        key={`${facility.category}-${facility.name}`}
                        className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-stone-200 hover:border-indigo-200 hover:shadow-md transition-all group cursor-pointer"
                        onClick={() => handleAddFacility(facility)}
                      >
                        <div className="w-10 h-10 bg-stone-100 rounded-xl flex items-center justify-center text-lg">
                          {facility.category === 'station' && <i className="fas fa-train text-stone-400"></i>}
                          {facility.category === 'hotel' && <i className="fas fa-bed text-blue-400"></i>}
                          {facility.category === 'convenience' && <i className="fas fa-store text-emerald-400"></i>}
                          {facility.category === 'restaurant' && <i className="fas fa-utensils text-rose-400"></i>}
                          {facility.category === 'parking' && <i className="fas fa-car text-amber-400"></i>}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-bold text-stone-900 truncate">{facility.name}</div>
                          <div className="text-[10px] text-stone-600 font-black uppercase tracking-widest">{facility.distance}</div>
                        </div>
                        <button
                          className="w-8 h-8 bg-stone-100 rounded-lg flex items-center justify-center text-stone-600 hover:bg-stone-200 transition-all"
                        >
                          <i className="fas fa-plus text-sm"></i>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Registered Facilities Area */}
              <div>
                <div className="text-xs font-black text-stone-600 uppercase tracking-[0.15em] mb-4">登録済み周辺施設 ({nearbyFacilities.length}件)</div>
                {nearbyFacilities.length === 0 ? (
                  <div className="text-center py-12 bg-stone-50 rounded-[2rem] border-2 border-dashed border-stone-100 text-stone-400 font-serif italic">
                    周辺施設が登録されていません
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {nearbyFacilities.map((facility) => (
                      <div
                        key={facility.id}
                        className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-stone-100 shadow-sm group hover:shadow-lg transition-all"
                      >
                        <div className="w-12 h-12 bg-stone-50 rounded-xl flex items-center justify-center text-lg shadow-sm">
                          {facility.category === 'station' && <i className="fas fa-train text-stone-400"></i>}
                          {facility.category === 'hotel' && <i className="fas fa-bed text-blue-400"></i>}
                          {facility.category === 'convenience' && <i className="fas fa-store text-emerald-400"></i>}
                          {facility.category === 'restaurant' && <i className="fas fa-utensils text-rose-400"></i>}
                          {facility.category === 'parking' && <i className="fas fa-car text-amber-400"></i>}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-black text-stone-400 uppercase tracking-widest mb-0.5">{facility.category}</div>
                          <div className="font-bold text-stone-900 truncate">{facility.name}</div>
                          <div className="text-[10px] text-stone-600 font-black uppercase tracking-widest mt-0.5">{facility.distance}</div>
                        </div>
                        <button
                          onClick={() => handleRemoveFacility(facility.id)}
                          className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-stone-300 hover:text-rose-500 border border-stone-100 shadow-sm transition-all opacity-0 group-hover:opacity-100"
                        >
                          <i className="fas fa-trash text-xs"></i>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeSubTab === 'analytics' && store && <StoreAnalytics storeId={store.id} />}
      </div>

      {/* Entry Modal */}
      {modalType !== 'none' && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-stone-900/50 backdrop-blur-xl animate-in fade-in duration-700">
          <div className="bg-white w-full max-w-5xl rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-700 flex flex-col max-h-[90vh] border border-stone-200">
            {/* Clean Header */}
            <div className="bg-stone-600 px-12 py-10 text-white flex justify-between items-center shrink-0 relative overflow-hidden">
              {/* Subtle background pattern */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-30"></div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>

              <div className="relative z-10">
                {/* Icon Badge */}
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-xl border border-white/30">
                    <i className={`fas ${modalType === 'blog' ? 'fa-pen-nib' :
                      modalType === 'cast' ? 'fa-user-circle' :
                        'fa-ticket-alt'
                      } text-2xl text-white`}></i>
                  </div>
                  <div>
                    <h5 className="text-3xl font-serif font-bold leading-tight">
                      {editingItem ? '編集' : '新規追加'}
                    </h5>
                    <p className="text-white/80 text-sm font-medium mt-1">
                      {modalType === 'blog' ? 'ブログ記事' : modalType === 'cast' ? 'キャスト' : 'クーポン'}
                    </p>
                  </div>
                </div>
                <p className="text-[10px] text-white/60 font-black uppercase tracking-[0.2em]">
                  {editingItem ? 'Edit Mode' : 'Create New Entry'}
                </p>
              </div>

              <button
                onClick={handleCloseModal}
                className="relative z-10 w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-all duration-300 border border-white/20 hover:rotate-90 group"
              >
                <i className="fas fa-times text-lg group-hover:scale-110 transition-transform"></i>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-12 space-y-8 overflow-y-auto bg-gradient-to-br from-stone-50 to-white">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Left: Content */}
                <div className="lg:col-span-7 space-y-6">
                  {/* Title/Name Field */}
                  <div className="space-y-3">
                    <label className="text-xs font-black text-stone-600 uppercase tracking-[0.15em] flex items-center gap-2">
                      <i className="fas fa-heading text-stone-500"></i>
                      {modalType === 'cast' ? '名前' : 'タイトル'}
                    </label>
                    <input
                      type="text" required
                      value={formData.title || formData.name || ''}
                      onChange={(e) => setFormData({ ...formData, [modalType === 'cast' ? 'name' : 'title']: e.target.value })}
                      placeholder="名称を入力してください"
                      className="w-full px-6 py-4 bg-white border-2 border-stone-200 rounded-2xl focus:ring-2 focus:ring-stone-400 focus:border-stone-400 outline-none font-semibold text-stone-900 placeholder:text-stone-400 transition-all shadow-sm hover:border-stone-300"
                    />
                  </div>

                  {modalType === 'blog' && (
                    <>
                      <div className="space-y-3">
                        <label className="text-xs font-black text-stone-600 uppercase tracking-[0.15em] flex items-center gap-2">
                          <i className="fas fa-align-left text-stone-500"></i>
                          概要
                        </label>
                        <textarea
                          required
                          value={formData.summary}
                          onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                          className="w-full px-6 py-4 bg-white border-2 border-stone-200 rounded-2xl focus:ring-2 focus:ring-stone-400 focus:border-stone-400 outline-none h-28 text-sm leading-relaxed shadow-sm hover:border-stone-300 transition-all"
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-xs font-black text-stone-600 uppercase tracking-[0.15em] flex items-center gap-2">
                          <i className="fas fa-file-alt text-stone-500"></i>
                          本文
                        </label>
                        <textarea
                          required
                          value={formData.content}
                          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                          className="w-full px-6 py-4 bg-white border-2 border-stone-200 rounded-2xl focus:ring-2 focus:ring-stone-400 focus:border-stone-400 outline-none h-64 text-sm leading-relaxed shadow-sm hover:border-stone-300 transition-all"
                        />
                      </div>
                    </>
                  )}

                  {modalType === 'cast' && (
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <label className="text-xs font-black text-stone-600 uppercase tracking-[0.15em] flex items-center gap-2">
                          <i className="fas fa-birthday-cake text-stone-500"></i>
                          年齢 (任意)
                        </label>
                        <input
                          type="number"
                          value={formData.age}
                          onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                          className="w-full px-6 py-4 bg-white border-2 border-stone-200 rounded-2xl focus:ring-2 focus:ring-stone-400 focus:border-stone-400 outline-none font-semibold shadow-sm hover:border-stone-300 transition-all"
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-xs font-black text-stone-600 uppercase tracking-[0.15em] flex items-center gap-2">
                          <i className="fas fa-sort-numeric-down text-stone-500"></i>
                          表示順
                        </label>
                        <input
                          type="number"
                          required
                          value={formData.order}
                          onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) })}
                          className="w-full px-6 py-4 bg-white border-2 border-stone-200 rounded-2xl focus:ring-2 focus:ring-stone-400 focus:border-stone-400 outline-none font-semibold shadow-sm hover:border-stone-300 transition-all"
                        />
                      </div>
                    </div>
                  )}

                  {modalType === 'coupon' && (
                    <>
                      <div className="space-y-3">
                        <label className="text-xs font-black text-stone-600 uppercase tracking-[0.15em] flex items-center gap-2">
                          <i className="fas fa-gift text-stone-500"></i>
                          特典内容
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.discount}
                          onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                          placeholder="例: セット料金 20% OFF"
                          className="w-full px-6 py-4 bg-white border-2 border-stone-200 rounded-2xl focus:ring-2 focus:ring-stone-400 focus:border-stone-400 outline-none font-semibold shadow-sm hover:border-stone-300 transition-all"
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-xs font-black text-stone-600 uppercase tracking-[0.15em] flex items-center gap-2">
                          <i className="fas fa-clipboard-list text-stone-500"></i>
                          利用条件
                        </label>
                        <textarea
                          value={formData.condition}
                          onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                          className="w-full px-6 py-4 bg-white border-2 border-stone-200 rounded-2xl focus:ring-2 focus:ring-stone-400 focus:border-stone-400 outline-none h-28 text-sm leading-relaxed shadow-sm hover:border-stone-300 transition-all"
                        />
                      </div>
                    </>
                  )}
                </div>

                {/* Right: Meta & Image */}
                <div className="lg:col-span-5 space-y-8">
                  {modalType !== 'coupon' && (
                    <div className="space-y-4">
                      <label className="text-xs font-black text-stone-600 uppercase tracking-[0.15em] flex items-center gap-2">
                        <i className="fas fa-image text-stone-500"></i>
                        画像
                      </label>
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="aspect-square bg-gradient-to-br from-stone-50 to-stone-100 border-2 border-dashed border-stone-300 rounded-2xl flex flex-col items-center justify-center cursor-pointer overflow-hidden group hover:border-indigo-400 hover:bg-indigo-50/30 transition-all duration-300 shadow-sm"
                      >
                        {previewImage ? (
                          <img src={previewImage} className="w-full h-full object-cover" alt="Preview" />
                        ) : (
                          <>
                            <i className="fas fa-cloud-upload-alt text-stone-400 text-4xl mb-3 group-hover:scale-125 group-hover:text-stone-500 transition-all duration-300"></i>
                            <span className="text-sm font-bold text-stone-500 uppercase tracking-wide">クリックして画像をアップロード</span>
                          </>
                        )}
                      </div>
                      <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-stone-500 flex items-center gap-2">
                          <i className="fas fa-link text-stone-400"></i>
                          またはURL指定
                        </label>
                        <input
                          type="text"
                          value={formData.imageUrl}
                          onChange={(e) => { setFormData({ ...formData, imageUrl: e.target.value }); setPreviewImage(e.target.value); }}
                          className="w-full px-4 py-3 text-sm bg-white border-2 border-stone-200 rounded-xl outline-none focus:ring-2 focus:ring-stone-400 focus:border-stone-400 placeholder:text-stone-400 shadow-sm hover:border-stone-300 transition-all"
                          placeholder="https://..."
                        />
                      </div>
                    </div>
                  )}

                  {modalType === 'blog' && (
                    <div className="space-y-3">
                      <label className="text-xs font-black text-stone-600 uppercase tracking-[0.15em] flex items-center gap-2">
                        <i className="fas fa-toggle-on text-stone-500"></i>
                        ステータス
                      </label>
                      <select
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value as BlogStatus })}
                        className="w-full px-6 py-4 bg-white border-2 border-stone-200 rounded-2xl font-bold text-sm focus:ring-2 focus:ring-stone-400 focus:border-stone-400 outline-none shadow-sm hover:border-stone-300 transition-all"
                      >
                        <option value={BlogStatus.PUBLISHED}>公開</option>
                        <option value={BlogStatus.DRAFT}>下書き</option>
                      </select>
                    </div>
                  )}

                  {modalType === 'coupon' && (
                    <>
                      <div className="space-y-3">
                        <label className="text-xs font-black text-stone-600 uppercase tracking-[0.15em] flex items-center gap-2">
                          <i className="fas fa-calendar-alt text-stone-500"></i>
                          有効期限
                        </label>
                        <input
                          type="date"
                          required
                          value={formData.expiry}
                          onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                          className="w-full px-6 py-4 bg-white border-2 border-stone-200 rounded-2xl outline-none focus:ring-2 focus:ring-stone-400 focus:border-stone-400 font-semibold shadow-sm hover:border-stone-300 transition-all"
                        />
                      </div>
                      <div className="bg-gradient-to-br from-stone-50 to-white border-2 border-stone-200 rounded-2xl p-6 shadow-sm">
                        <label className="text-xs font-black text-stone-600 uppercase tracking-[0.15em] flex items-center gap-2 mb-4">
                          <i className="fas fa-power-off text-stone-500"></i>
                          有効化ステータス
                        </label>
                        <div className="flex items-center justify-between">
                          <span className={`text-sm font-bold ${formData.isActive ? 'text-emerald-600' : 'text-stone-400'}`}>
                            {formData.isActive ? '有効' : '無効'}
                          </span>
                          <button
                            type="button"
                            onClick={() => setFormData({ ...formData, isActive: !formData.isActive })}
                            className={`w-16 h-8 rounded-full relative transition-all duration-300 shadow-inner ${formData.isActive ? 'bg-emerald-500' : 'bg-stone-300'}`}
                          >
                            <div className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300 ${formData.isActive ? 'right-1' : 'left-1'}`}></div>
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-4 pt-8 border-t-2 border-stone-100">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 py-5 bg-gradient-to-r from-stone-100 to-stone-200 text-stone-700 rounded-2xl font-bold text-sm uppercase tracking-wider hover:from-stone-200 hover:to-stone-300 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"
                >
                  <i className="fas fa-times-circle group-hover:rotate-90 transition-transform duration-300"></i>
                  キャンセル
                </button>
                <button
                  type="submit"
                  className="flex-1 py-5 bg-stone-600 hover:bg-stone-500 text-white rounded-2xl font-bold text-sm shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 uppercase tracking-wider flex items-center justify-center gap-2 group"
                >
                  <i className="fas fa-check-circle group-hover:scale-110 transition-transform"></i>
                  {editingItem ? '更新する' : '新しく追加する'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
