
import React, { useMemo, useState, useEffect } from 'react';
import { Store, Blog, NearbyFacility } from '../types';
import { mockStores } from '../data/mockData';
import { fetchBlogs, recordStoreAccess } from '../services/storeService';

interface StoreDetailProps {
  store: Store;
  onBack: () => void;
  onViewBlog: (store: Store, blogId?: string) => void;
  onSelectStore: (store: Store) => void;
  onViewBlogDetail: (blogId: string) => void;
}

const FacilityIcon = ({ category }: { category: NearbyFacility['category'] }) => {
  switch (category) {
    case 'restaurant': return <i className="fas fa-utensils text-rose-400"></i>;
    case 'convenience': return <i className="fas fa-store text-emerald-400"></i>;
    case 'hotel': return <i className="fas fa-bed text-blue-400"></i>;
    case 'parking': return <i className="fas fa-car text-amber-400"></i>;
    case 'station': return <i className="fas fa-train text-indigo-400"></i>;
    default: return <i className="fas fa-map-marker-alt"></i>;
  }
};

export const StoreDetail: React.FC<StoreDetailProps> = ({ store, onBack, onViewBlog, onSelectStore, onViewBlogDetail }) => {
  const [recentBlogs, setRecentBlogs] = useState<Blog[]>([]);
  const [usedCoupons, setUsedCoupons] = useState<Set<string>>(new Set());

  const handleUseCoupon = (couponId: string) => {
    setUsedCoupons(prev => new Set(prev).add(couponId));
  };

  useEffect(() => {
    const loadBlogs = async () => {
      const data = await fetchBlogs(store.id);
      setRecentBlogs(data);
    };
    loadBlogs();
    // Record store access
    recordStoreAccess(store.id);
  }, [store.id]);

  const otherStoresInArea = useMemo(() => {
    return mockStores
      .filter(s => s.area === store.area && s.id !== store.id)
      .slice(0, 3);
  }, [store.area, store.id]);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 max-w-6xl mx-auto">
      {/* Navigation */}
      <button
        onClick={onBack}
        className="group mb-12 flex items-center gap-3 text-stone-500 hover:text-stone-800 transition-all font-bold tracking-widest uppercase text-xs"
      >
        <div className="w-8 h-8 rounded-full border border-stone-400 flex items-center justify-center group-hover:border-stone-800 group-hover:-translate-x-1 transition-all">
          <i className="fas fa-arrow-left"></i>
        </div>
        Back to Portal
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Main Content Side */}
        <div className="lg:col-span-8 space-y-16">
          <section>
            <div className="aspect-[16/9] rounded-[3rem] overflow-hidden shadow-2xl mb-12 relative group">
              <img src={store.imageUrl} alt={store.name} className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110" />
              <div className="absolute inset-0 bg-stone-900/20"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-xl border border-white/30 rounded-full flex items-center justify-center text-white text-xl">
                  <i className="fas fa-expand-alt"></i>
                </div>
              </div>
            </div>

            <div className="px-4">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-indigo-400 text-[11px] font-black uppercase tracking-[0.3em] border-b-2 border-indigo-500/30 pb-1">{store.genre}</span>
                <span className="text-stone-600">•</span>
                <span className="text-stone-400 text-[11px] font-bold uppercase tracking-widest"><i className="fas fa-map-marker-alt mr-2 text-rose-500"></i>{store.area}</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-8 leading-tight tracking-tight">
                {store.name}
              </h2>
              <div className="flex items-center gap-6 mb-10 pb-10 border-b border-stone-200">
                <div className="flex items-center gap-1.5">
                  <span className="text-2xl font-serif font-bold text-stone-800">{store.rating}</span>
                  <div className="flex text-rose-400 text-[10px]">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className={`${i < Math.floor(store.rating) ? 'fas' : 'far'} fa-star`}></i>
                    ))}
                  </div>
                </div>
                <div className="h-4 w-px bg-stone-300"></div>
                <span className="text-[11px] font-bold text-stone-500 uppercase tracking-widest">{store.reviewCount} Verified Reviews</span>
              </div>
              <p className="text-xl text-stone-600 leading-loose font-medium mb-10 text-balance first-letter:text-5xl first-letter:font-serif first-letter:text-indigo-600 first-letter:mr-3 first-letter:float-left">
                {store.description}
              </p>
              {/* Feature Tags */}
              {store.tags && store.tags.length > 0 && (
                <div className="flex flex-wrap gap-3 mb-8">
                  {store.tags.map(tag => (
                    <span key={tag} className="text-[11px] font-black text-indigo-700 bg-indigo-100 px-5 py-2 rounded-full uppercase tracking-widest shadow-sm border border-indigo-200 flex items-center gap-2">
                      <i className="fas fa-check-circle text-[9px]"></i>
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* From the Journal (Blog Preview) */}
          <section className="bg-gradient-to-br from-indigo-50 via-white to-blue-50 backdrop-blur-sm rounded-[3.5rem] p-12 shadow-xl border border-indigo-100">
            <div className="flex items-end justify-between mb-12 gap-4">
              <div>
                <h3 className="text-3xl font-serif font-bold text-stone-800 mb-2">From the Journal</h3>
                <p className="text-stone-500 text-sm font-medium leading-relaxed">お店からの大切なお知らせと、日常の断片。</p>
              </div>
              <button
                onClick={() => onViewBlog(store)}
                className="text-[11px] font-black text-indigo-400 uppercase tracking-widest hover:text-rose-400 transition-colors border-b border-indigo-500/30 pb-1"
              >
                View All Stories <i className="fas fa-arrow-right ml-2"></i>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {recentBlogs.length > 0 ? (
                recentBlogs.slice(0, 2).map(blog => (
                  <div
                    key={blog.id}
                    onClick={() => onViewBlogDetail(blog.id)}
                    className="group cursor-pointer bg-stone-50 border border-stone-200 p-4 rounded-[2rem] shadow-sm hover:shadow-xl hover:bg-white transition-all"
                  >
                    <div className="aspect-[16/10] rounded-[1.5rem] overflow-hidden mb-6 relative">
                      <img src={blog.imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100" alt={blog.title} />
                      <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-[1.5rem]"></div>
                    </div>
                    <div className="px-2">
                      <span className="text-[9px] font-black text-stone-500 uppercase tracking-widest mb-3 block">{blog.createdAt}</span>
                      <h4 className="font-serif font-bold text-lg text-stone-800 mb-3 leading-snug group-hover:text-indigo-600 transition-colors line-clamp-2">{blog.title}</h4>
                      <p className="text-stone-500 text-xs leading-relaxed line-clamp-2 italic">"{blog.summary}"</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-2 text-center py-12 text-stone-500 italic font-serif">
                  Journal is currently being curated.
                </div>
              )}
            </div>
          </section>

          {/* Neighborhood Guide & Nearby Facilities */}
          <section className="bg-gradient-to-br from-emerald-50 via-white to-teal-50 backdrop-blur-md rounded-[3rem] p-12 shadow-lg border border-emerald-100">
            <div className="mb-12">
              <h3 className="text-3xl font-serif font-bold text-stone-800 mb-2">Neighborhood Guide</h3>
              <p className="text-stone-500 text-sm font-medium">店舗周辺の便利な施設とアクセス情報。</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {store.nearbyFacilities?.map(facility => {
                // Generate Google Maps direction URL from store address to facility
                const origin = encodeURIComponent(store.area);
                const destination = encodeURIComponent(facility.name);
                const directionsUrl = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}`;

                return (
                  <a
                    key={facility.id}
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-5 bg-stone-50 rounded-2xl border border-stone-200 group hover:bg-white hover:shadow-md hover:border-stone-300 transition-all"
                  >
                    <div className="w-12 h-12 bg-stone-200 rounded-xl flex items-center justify-center shadow-inner text-lg group-hover:scale-110 transition-transform">
                      <FacilityIcon category={facility.category} />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs font-black text-stone-500 uppercase tracking-widest mb-1">{facility.category}</div>
                      <div className="text-stone-800 font-bold text-sm leading-tight">{facility.name}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">{facility.distance}</div>
                      <div className="text-stone-500 text-[10px] uppercase font-bold group-hover:text-indigo-400 transition-colors">
                        View Map <i className="fas fa-external-link-alt ml-1"></i>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Other Spots in Area */}
            {otherStoresInArea.length > 0 && (
              <div className="pt-12 border-t border-stone-200">
                <h4 className="text-xl font-serif font-bold text-stone-800 mb-8">Discover More in {store.area}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {otherStoresInArea.map(s => (
                    <div
                      key={s.id}
                      onClick={() => onSelectStore(s)}
                      className="group cursor-pointer"
                    >
                      <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-4 shadow-lg border border-white/5 group-hover:shadow-indigo-900/20 transition-all">
                        <img src={s.imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={s.name} />
                      </div>
                      <h5 className="font-serif font-bold text-stone-800 group-hover:text-indigo-600 transition-colors">{s.name}</h5>
                      <p className="text-[10px] text-stone-500 font-black uppercase tracking-widest">{s.genre}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>


          {/* Cast Introduction */}
          <section className="bg-gradient-to-br from-rose-50 via-white to-pink-50 backdrop-blur-md rounded-[3rem] p-12 shadow-lg border border-rose-100">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
              <div>
                <h3 className="text-3xl font-serif font-bold text-stone-800 mb-2">Featured Staff</h3>
                <p className="text-stone-500 text-sm font-medium">洗練された技術と心からのおもてなし。</p>
              </div>
            </div>

            {store.casts && store.casts.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {store.casts.map((cast) => (
                  <div key={cast.id} className="group cursor-pointer">
                    <div className="aspect-[3/4] rounded-[2rem] overflow-hidden mb-6 border-4 border-stone-200 transition-all group-hover:border-indigo-400 shadow-lg relative">
                      <img src={cast.imageUrl} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={cast.name} />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 to-transparent"></div>
                    </div>
                    <div className="text-center">
                      <div className="text-stone-800 font-serif font-bold text-lg mb-1">{cast.name}</div>
                      <div className="flex justify-center gap-2 text-[10px] text-stone-500 font-black uppercase tracking-widest">
                        {cast.age && <span>{cast.age}歳</span>}
                        {cast.height && <span>T{cast.height}cm</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-stone-50 rounded-[2rem] border-2 border-dashed border-stone-200">
                <p className="text-stone-500 font-serif italic text-lg">No cast information available.</p>
              </div>
            )}
          </section>

          {/* Pricing Table */}
          <section className="bg-gradient-to-br from-amber-50 via-white to-orange-50 text-stone-800 rounded-[3rem] p-12 shadow-xl border border-amber-100">
            <h3 className="text-2xl font-serif font-bold mb-10 flex items-center gap-4">
              <span className="w-8 h-px bg-indigo-500"></span>
              Price & Menu
            </h3>
            <div className="space-y-8">
              {store.pricing.map((price, idx) => (
                <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between gap-2 group">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-stone-700 group-hover:text-indigo-600 transition-colors">{price.label}</span>
                      <div className="flex-1 border-b border-stone-200 border-dashed hidden md:block"></div>
                    </div>
                    <div className="text-[10px] text-stone-500 font-black uppercase tracking-widest mt-1">{price.category}</div>
                  </div>
                  <div className="text-2xl font-serif font-bold text-indigo-600 md:pl-8">{price.price}</div>
                </div>
              ))}
            </div>
            <p className="mt-12 text-[10px] text-stone-500 leading-loose italic tracking-widest uppercase text-center border-t border-stone-200 pt-8">
              * All prices include tax. Services vary by availability.
            </p>
          </section>
        </div>

        {/* Floating Actions Sidebar */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 space-y-8">
            <div className="bg-gradient-to-br from-slate-50 via-white to-indigo-50 backdrop-blur-xl rounded-[2.5rem] p-10 shadow-xl border border-slate-200">
              <div className="text-center mb-10">
                <div className="text-indigo-600 text-5xl font-serif font-bold tracking-tighter mb-2">{store.rating}</div>
                <div className="text-[10px] font-black text-stone-500 uppercase tracking-[0.2em] mb-4">Guest Satisfaction</div>
                <div className="flex justify-center text-rose-500 text-xs gap-1">
                  {[...Array(5)].map((_, i) => <i key={i} className="fas fa-star"></i>)}
                </div>
              </div>

              <div className="space-y-4 mb-10">
                <div className="flex justify-between items-center py-4">
                  <span className="text-[11px] font-black text-stone-500 uppercase tracking-widest">Reception</span>
                  <span className="text-sm font-bold text-stone-700">{store.openingTime} - {store.closingTime}</span>
                </div>
              </div>

              <div className="space-y-4">
                <a
                  href={store.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => recordStoreAccess(store.id, 'official_site_click')}
                  className="block w-full py-5 bg-indigo-600 text-white rounded-full font-bold text-sm text-center shadow-lg hover:bg-indigo-500 hover:-translate-y-1 transition-all border border-white/10"
                >
                  Visit Official Site
                </a>
                <a
                  href={store.email ? `mailto:${store.email}?subject=${encodeURIComponent(`${store.name}へのお問い合わせ`)}` : '#'}
                  onClick={(e) => {
                    if (store.email) {
                      recordStoreAccess(store.id, 'email_click');
                    } else {
                      e.preventDefault();
                      alert('メールアドレスが登録されていません');
                    }
                  }}
                  className="w-full py-5 bg-transparent text-stone-700 border-2 border-stone-300 rounded-full font-bold text-sm hover:bg-stone-100 transition-all flex items-center justify-center gap-3"
                >
                  <i className="far fa-envelope text-rose-400"></i>
                  Inquire Now
                </a>
              </div>
            </div>

            <a
              href={`tel:${store.phone}`}
              onClick={() => recordStoreAccess(store.id, 'phone_click')}
              className="bg-stone-50 backdrop-blur-md rounded-[2.5rem] p-8 shadow-lg border border-stone-200 flex items-center gap-6 hover:bg-white transition-all cursor-pointer"
            >
              <div className="w-16 h-16 bg-stone-200 rounded-2xl flex items-center justify-center text-indigo-600 text-xl shadow-inner border border-stone-300">
                <i className="fas fa-mobile-screen-button"></i>
              </div>
              <div>
                <div className="text-[10px] font-black text-stone-500 uppercase tracking-[0.2em] mb-1">Direct Call</div>
                <div className="text-xl font-serif font-bold text-stone-800 tracking-widest">{store.phone}</div>
              </div>
            </a>

            {/* Coupons Section */}
            {store.coupons && store.coupons.length > 0 && (
              <div className="bg-gradient-to-br from-indigo-100 via-indigo-50 to-purple-50 rounded-[2.5rem] p-8 shadow-lg border border-indigo-200">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-indigo-200 rounded-xl flex items-center justify-center text-indigo-600 text-sm shadow-inner border border-indigo-300">
                    <i className="fas fa-ticket-alt"></i>
                  </div>
                  <div className="text-[10px] font-black text-indigo-700 uppercase tracking-[0.2em]">Special Coupons</div>
                </div>
                <div className="space-y-4">
                  {store.coupons.map(coupon => {
                    const isUsed = usedCoupons.has(coupon.id);
                    return (
                      <div
                        key={coupon.id}
                        onClick={() => !isUsed && handleUseCoupon(coupon.id)}
                        className={`rounded-2xl p-5 shadow-sm border transition-all cursor-pointer ${isUsed
                          ? 'bg-stone-100 border-stone-200 opacity-50'
                          : 'bg-white border-indigo-300 hover:border-indigo-400 hover:shadow-lg'
                          }`}
                      >
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div className="flex items-center gap-2">
                            <h4 className={`font-serif font-bold text-sm leading-tight ${isUsed ? 'text-stone-400 line-through' : 'text-stone-800'}`}>{coupon.title}</h4>
                            {isUsed && (
                              <span className="bg-stone-300 text-stone-500 text-[8px] font-black px-2 py-0.5 rounded-full uppercase">使用済み</span>
                            )}
                          </div>
                          <span className={`text-lg font-serif font-bold whitespace-nowrap ${isUsed ? 'text-stone-400 line-through' : 'text-indigo-600'}`}>{coupon.discount}</span>
                        </div>
                        {coupon.condition && (
                          <p className={`text-[10px] leading-relaxed mb-2 ${isUsed ? 'text-stone-400' : 'text-stone-500'}`}>
                            <i className="fas fa-info-circle mr-1 text-stone-400"></i>
                            {coupon.condition}
                          </p>
                        )}
                        {coupon.expiry && (
                          <div className="text-[9px] font-black text-stone-500 uppercase tracking-widest">
                            <i className="far fa-calendar mr-1"></i>
                            有効期限: {coupon.expiry}
                          </div>
                        )}
                        {!isUsed && (
                          <div className="mt-3 pt-3 border-t border-indigo-200 text-center">
                            <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">
                              <i className="fas fa-hand-pointer mr-1"></i>タップして使用
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
