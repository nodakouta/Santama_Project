import React, { useState, useMemo, useEffect } from 'react';
import { Store, StorePlan } from '../types';
import { mockStores } from '../data/mockData';
import { PLAN_ORDER } from '../constants';
import { fetchStores } from '../services/storeService';
import { CustomSelect } from './CustomSelect';

interface StoreListProps {
    onSelectStore: (store: Store) => void;
}

// 人気の特徴タグ
const FEATURE_TAGS = ['個室あり', '深夜営業', '駐車場あり', '子連れOK', '送迎あり', '新規オープン', 'カード可', 'クーポンあり'];

// 周辺施設一覧
const NEARBY_FACILITIES = ['カフェ', '喫煙所', 'ネットカフェ', 'カラオケ', 'コインパーキング', 'ドラッグストア', 'コンビニ', 'ホテル', '駅'];

// UIラベルとDBカテゴリのマッピング
const FACILITY_CATEGORY_MAP: Record<string, string[]> = {
    'カフェ': ['cafe', 'restaurant'],
    '喫煙所': ['smoking'],
    'ネットカフェ': ['netcafe'],
    'カラオケ': ['karaoke'],
    'コインパーキング': ['parking'],
    'ドラッグストア': ['drugstore'],
    'コンビニ': ['convenience'],
    'ホテル': ['hotel'],
    '駅': ['station'],
};

// ジャンル一覧
const GENRES = ['すべて', 'ホテヘル', 'デリヘル', 'エステ', 'ソープ', 'オナクラ', 'ピンサロ', 'その他'];

// 三多摩エリア一覧
const SAN_TAMA_AREAS = [
    'すべて',
    '立川市',
    '八王子市',
    '町田市',
    '武蔵野市',
    '三鷹市',
    '府中市',
    '調布市',
    '小金井市',
    '小平市',
    '日野市',
    '東村山市',
    '国分寺市',
    '国立市',
    '福生市',
    '狛江市',
    '東大和市',
    '清瀬市',
    '東久留米市',
    '武蔵村山市',
    '多摩市',
    '稲城市',
    '羽村市',
    'あきる野市',
    '西東京市',
    '相模原市',
];

export const StoreList: React.FC<StoreListProps> = ({ onSelectStore }) => {
    // --- UI/Input States (Not applied immediately) ---
    const [search, setSearch] = useState('');
    const [selectedArea, setSelectedArea] = useState('すべて');
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [selectedFacilities, setSelectedFacilities] = useState<string[]>([]);
    const [selectedGenre, setSelectedGenre] = useState('すべて');

    // --- Applied Filter States (Used for actual filtering) ---
    const [appliedFilters, setAppliedFilters] = useState({
        search: '',
        area: 'すべて',
        tags: [] as string[],
        facilities: [] as string[],
        genre: 'すべて'
    });

    const [showAdvancedFilter, setShowAdvancedFilter] = useState(false);
    const [displayedCount, setDisplayedCount] = useState(12);
    const ITEMS_PER_INCREMENT = 12;

    // --- 手順1: データを保存するステート（初期値は空の配列） ---
    const [stores, setStores] = useState<Store[]>([]);

    // --- ここから追加 ---
    useEffect(() => {
        // コンポーネントが表示された時に実行される
        const loadData = async () => {
            const data = await fetchStores();
            console.log("届いたデータ:", data); // ← これを追加！
            setStores(data);                  // 2. 箱（stores）に保存する
        };

        loadData();
    }, []);

    // タグの選択/解除 (Only updates UI state)
    const toggleTag = (tag: string) => {
        setSelectedTags(prev =>
            prev.includes(tag)
                ? prev.filter(t => t !== tag)
                : [...prev, tag]
        );
    };

    // 周辺施設の選択/解除 (Only updates UI state)
    const toggleFacility = (facility: string) => {
        setSelectedFacilities(prev =>
            prev.includes(facility)
                ? prev.filter(f => f !== facility)
                : [...prev, facility]
        );
    };

    // 検索実行ハンドラー
    const handleSearch = () => {
        setAppliedFilters({
            search,
            area: selectedArea,
            tags: selectedTags,
            facilities: selectedFacilities,
            genre: selectedGenre
        });
        setDisplayedCount(12); // Reset displayed count on new search
        // Optional: Close advanced filter panel on search
        // setShowAdvancedFilter(false); 
    };

    // エリアリストはSAN_TAMA_AREASを使用
    const areas = SAN_TAMA_AREAS;

    const sortedStores = useMemo(() => {
        return [...stores]
            .filter(s => {
                // Use appliedFilters instead of UI state for filtering
                // エリアフィルター（住所にエリア名が含まれているかチェック）
                const areaMatch = appliedFilters.area === 'すべて' || s.area?.includes(appliedFilters.area);
                // 検索フィルター
                const searchMatch = s.name?.includes(appliedFilters.search);
                // ジャンルフィルター
                const genreMatch = appliedFilters.genre === 'すべて' || s.genre?.includes(appliedFilters.genre);
                // タグフィルター（選択されたタグがすべて含まれているか）
                const tagMatch = appliedFilters.tags.length === 0 || appliedFilters.tags.every(tag => s.tags?.includes(tag));
                // 周辺施設フィルター（選択された施設のいずれかが含まれているか）
                const facilityMatch = appliedFilters.facilities.length === 0 || appliedFilters.facilities.some(facility => {
                    const categories = FACILITY_CATEGORY_MAP[facility] || [];
                    return s.nearbyFacilities?.some(f =>
                        categories.includes(f.category) || f.name.includes(facility)
                    );
                });

                return areaMatch && searchMatch && genreMatch && tagMatch && facilityMatch;
            })
            .sort((a, b) => {
                const planA = a.plan || StorePlan.FREE;
                const planB = b.plan || StorePlan.FREE;
                const planDiff = PLAN_ORDER[planA] - PLAN_ORDER[planB];
                if (planDiff !== 0) return planDiff;
                return (b.rating || 0) - (a.rating || 0);
            });
    }, [stores, appliedFilters]);

    // 検索ボタンクリック以外ではリセットしないため、このuseEffectは削除または変更
    // フィルター変更時に表示数をリセット -> Moved to handleSearch

    const displayedStores = useMemo(() => {
        return sortedStores.slice(0, displayedCount);
    }, [sortedStores, displayedCount]);

    const hasMore = displayedCount < sortedStores.length;

    const loadMore = () => {
        setDisplayedCount(prev => prev + ITEMS_PER_INCREMENT);
    };

    return (
        <div className="space-y-12">
            {/* Search & Filter Bar */}
            <div className="space-y-4 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-1000">
                <div className="flex flex-col md:flex-row gap-6 bg-white/90 p-2 rounded-full border border-stone-200 shadow-lg backdrop-blur-md">
                    <div className="relative flex-1">
                        <i className="fas fa-search absolute left-6 top-4 text-stone-400"></i>
                        <input
                            type="text"
                            placeholder="店舗名で探す..."
                            className="w-full pl-14 pr-6 py-4 bg-transparent border-none rounded-full focus:ring-2 focus:ring-indigo-500/30 outline-none transition-all text-stone-800 font-medium placeholder:text-stone-400"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                        />
                    </div>
                    <div className="flex items-center px-4 md:border-l border-stone-200 w-full md:w-auto">
                        <CustomSelect
                            value={selectedArea}
                            onChange={setSelectedArea}
                            options={areas}
                            placeholder="エリアを選択"
                            className="min-w-[180px]"
                        />
                    </div>

                    <button
                        onClick={() => setShowAdvancedFilter(!showAdvancedFilter)}
                        className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold transition-all ${showAdvancedFilter || selectedTags.length > 0 || selectedFacilities.length > 0 || selectedGenre !== 'すべて'
                            ? 'bg-indigo-100 text-indigo-700'
                            : 'bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-800'
                            }`}
                    >
                        <i className="fas fa-sliders-h"></i>
                        {(selectedTags.length > 0 || selectedFacilities.length > 0 || selectedGenre !== 'すべて') && (
                            <span className="bg-indigo-600 text-xs px-2 py-0.5 rounded-full text-white ml-2">
                                {selectedTags.length + selectedFacilities.length + (selectedGenre !== 'すべて' ? 1 : 0)}
                            </span>
                        )}
                    </button>

                    <button
                        onClick={handleSearch}
                        className="flex items-center gap-2 px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-bold shadow-lg shadow-indigo-200 transition-all hover:scale-105 active:scale-95"
                    >
                        <i className="fas fa-search"></i>
                        <span>検索</span>
                    </button>
                </div>

                {/* Advanced Filter Panel */}
                {showAdvancedFilter && (
                    <div className="bg-white/95 rounded-3xl p-8 shadow-xl border border-stone-200 animate-in slide-in-from-top-2 duration-300 backdrop-blur-md">
                        {/* Feature Tags */}
                        <div className="mb-8">
                            <h4 className="text-xs font-black text-stone-600 uppercase tracking-[0.15em] mb-4">
                                <i className="fas fa-tags mr-2 text-indigo-600"></i>
                                特徴タグで絞り込み
                            </h4>
                            <div className="flex flex-wrap gap-3">
                                {FEATURE_TAGS.map(tag => (
                                    <button
                                        key={tag}
                                        onClick={() => toggleTag(tag)}
                                        className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${selectedTags.includes(tag)
                                            ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                                            : 'bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-800'
                                            }`}
                                    >
                                        {selectedTags.includes(tag) && <i className="fas fa-check mr-2 text-xs"></i>}
                                        {tag}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Nearby Facilities */}
                        <div className="mb-8">
                            <h4 className="text-xs font-black text-stone-600 uppercase tracking-[0.15em] mb-4">
                                <i className="fas fa-map-marker-alt mr-2 text-emerald-600"></i>
                                周辺施設から絞り込み
                            </h4>
                            <div className="flex flex-wrap gap-3">
                                {NEARBY_FACILITIES.map(facility => (
                                    <button
                                        key={facility}
                                        onClick={() => toggleFacility(facility)}
                                        className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${selectedFacilities.includes(facility)
                                            ? 'bg-emerald-600 text-white shadow-md shadow-emerald-200'
                                            : 'bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-800'
                                            }`}
                                    >
                                        {selectedFacilities.includes(facility) && <i className="fas fa-check mr-2 text-xs"></i>}
                                        {facility}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Genre Dropdown */}
                        <div className="flex flex-col md:flex-row md:items-center gap-4">
                            <div>
                                <h4 className="text-[10px] font-black text-stone-500 uppercase tracking-[0.2em] mb-2">
                                    <i className="fas fa-layer-group mr-2 text-amber-600"></i>
                                    ジャンルで絞り込み
                                </h4>
                                <CustomSelect
                                    value={selectedGenre}
                                    onChange={setSelectedGenre}
                                    options={GENRES}
                                    placeholder="ジャンルを選択"
                                    className="min-w-[200px]"
                                />
                            </div>

                            {/* Clear Filters Button */}
                            {(selectedTags.length > 0 || selectedFacilities.length > 0 || selectedGenre !== 'すべて') && (
                                <button
                                    onClick={() => {
                                        setSelectedTags([]);
                                        setSelectedFacilities([]);
                                        setSelectedGenre('すべて');
                                    }}
                                    className="text-sm font-bold text-rose-600 hover:text-rose-700 transition-colors flex items-center gap-2 md:ml-auto"
                                >
                                    <i className="fas fa-times-circle"></i>
                                    フィルターをクリア
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {displayedStores.map((store, index) => (
                    <div
                        key={store.id}
                        onClick={() => onSelectStore(store)}
                        className="group cursor-pointer relative bg-white backdrop-blur-sm rounded-[2.5rem] p-3 shadow-lg transition-all duration-700 hover:shadow-2xl hover:-translate-y-2 border border-stone-200 hover:border-indigo-300 animate-in fade-in slide-in-from-bottom-6"
                        style={{
                            animationDuration: '800ms',
                            animationDelay: `${(index % ITEMS_PER_INCREMENT) * 100}ms`,
                            animationFillMode: 'both'
                        }}
                    >
                        {store.plan === StorePlan.PREMIUM_PLUS && (
                            <div className="absolute top-8 left-8 z-10 bg-indigo-600 text-white text-[9px] font-black px-4 py-1.5 rounded-full shadow-lg uppercase tracking-[0.2em] border border-white/20">
                                Featured
                            </div>
                        )}

                        <div className="aspect-[4/5] overflow-hidden rounded-[2rem] relative">
                            <img src={store.imageUrl} alt={store.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>

                            <div className="absolute bottom-8 left-8 right-8">
                                <h4 className="text-2xl font-serif font-bold text-white leading-tight mb-2 drop-shadow-md">{store.name}</h4>
                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] font-black text-white/90 bg-indigo-500/80 backdrop-blur px-3 py-1 rounded-full uppercase tracking-widest">{store.genre}</span>
                                </div>
                            </div>
                        </div>

                        <div className="p-6">
                            <div className="flex justify-between items-center mb-4">
                                <div className="flex items-center gap-1.5">
                                    <div className="flex text-rose-400 text-[10px]">
                                        {[...Array(5)].map((_, i) => (
                                            <i key={i} className={`${i < Math.floor(store.rating) ? 'fas' : 'far'} fa-star mr-0.5`}></i>
                                        ))}
                                    </div>
                                    <span className="text-[10px] font-black text-stone-500">{store.rating}</span>
                                </div>
                                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest flex items-center gap-1.5">
                                    <i className="fas fa-map-marker-alt text-rose-400"></i> {store.area}
                                </span>
                            </div>

                            <p className="text-[13px] text-stone-600 line-clamp-2 mb-6 leading-relaxed font-medium min-h-[40px]">
                                {store.description}
                            </p>

                            <div className="flex flex-wrap gap-2 pt-4 border-t border-stone-100">
                                {store.tags.slice(0, 2).map(tag => (
                                    <span key={tag} className="text-[11px] font-black text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full uppercase tracking-wider border border-indigo-100">#{tag}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Load More Button */}
            {hasMore && (
                <div className="flex justify-center mt-12 mb-8">
                    <button
                        onClick={loadMore}
                        className="group px-12 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-full font-bold text-sm uppercase tracking-wider shadow-lg shadow-indigo-200 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-300 hover:scale-105"
                    >
                        <span className="flex items-center gap-3">
                            もっと見る
                            <i className="fas fa-chevron-down group-hover:translate-y-1 transition-transform"></i>
                        </span>
                    </button>
                </div>
            )}

            {/* No Results */}
            {sortedStores.length === 0 && (
                <div className="text-center py-20 bg-white rounded-[3rem] border border-stone-100">
                    <i className="fas fa-search text-4xl text-stone-200 mb-4"></i>
                    <p className="text-stone-400 font-serif italic text-lg">条件に一致する店舗が見つかりませんでした</p>
                </div>
            )}
        </div>
    );
};
