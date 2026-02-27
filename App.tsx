
import React, { useState } from 'react';
import { StoreList } from './components/StoreList';
import { Analytics } from './components/Analytics';
import { StoreDetail } from './components/StoreDetail';
import { StoreAdmin } from './components/StoreAdmin';
import { StoreBlog } from './components/StoreBlog';
import { BlogList } from './components/BlogList';
import { BlogDetail } from './components/BlogDetail';
import { Login } from './components/Login';
import { Feature } from './components/Feature';
import { AreaFeatureDetail } from './components/AreaFeatureDetail';
import { SpotDetail } from './components/SpotDetail';
import { ColumnDetail } from './components/ColumnDetail';
import { Store } from './types';

type TabType = 'portal' | 'analytics' | 'admin' | 'login' | 'blog' | 'bloglist' | 'blogdetail' | 'feature' | 'featureDetail' | 'spotDetail' | 'columnDetail';

const App: React.FC = () => {
    const [activeTab, setActiveTab] = useState<TabType>('portal');
    const [selectedStore, setSelectedStore] = useState<Store | null>(null);
    const [isStoreLoggedIn, setIsStoreLoggedIn] = useState(false);
    const [loggedInStoreId, setLoggedInStoreId] = useState<string | null>(null);
    const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);
    const [detailBlogId, setDetailBlogId] = useState<string | null>(null);
    const [featureSlug, setFeatureSlug] = useState<string | null>(null);
    const [selectedSpot, setSelectedSpot] = useState<{ id: number; name: string } | null>(null);
    const [selectedColumn, setSelectedColumn] = useState<{ id: number; title: string } | null>(null);

    const handleSelectStore = (store: Store) => {
        setSelectedStore(store);
        setActiveTab('portal');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleViewBlog = (store: Store, blogId?: string) => {
        setSelectedStore(store);
        setSelectedBlogId(blogId || null);
        setActiveTab(blogId ? 'bloglist' : 'blog');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleViewBlogDetail = (blogId: string) => {
        setDetailBlogId(blogId);
        setActiveTab('blogdetail');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleBackFromBlogDetail = () => {
        setDetailBlogId(null);
        setActiveTab('bloglist');
    };

    const handleViewFeatureDetail = (slug: string) => {
        setFeatureSlug(slug);
        setActiveTab('featureDetail');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleViewSpot = (spotId: number, spotName: string) => {
        setSelectedSpot({ id: spotId, name: spotName });
        setActiveTab('spotDetail');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleViewColumn = (columnId: number, columnTitle: string) => {
        setSelectedColumn({ id: columnId, title: columnTitle });
        setActiveTab('columnDetail');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleBackToPortal = () => {
        setSelectedStore(null);
        setActiveTab('portal');
    };

    const handleBackToDetail = () => {
        setActiveTab('portal');
    };

    const handleTabChange = (tab: TabType) => {
        if (tab === 'admin' && !isStoreLoggedIn) {
            setActiveTab('login');
        } else {
            setActiveTab(tab);
        }
        setSelectedStore(null);
    };

    const onLoginSuccess = (storeId: string) => {
        setIsStoreLoggedIn(true);
        setLoggedInStoreId(storeId); // Set ID
        setActiveTab('admin');
    };

    const handleLogout = () => {
        setIsStoreLoggedIn(false);
        setLoggedInStoreId(null); // Clear ID
        setActiveTab('portal');
    };

    return (
        <div className="min-h-screen flex flex-col relative">
            <div className="fixed inset-0 bg-gradient-to-br from-stone-50 via-white to-indigo-50 -z-20"></div>
            <div className="fixed inset-0 bg-[url('/nightlife_district_hero.png')] bg-cover bg-center opacity-[0.05] -z-10"></div>
            {/* Global Navigation */}
            <header className="bg-stone-100 backdrop-blur-xl border-b border-stone-300 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-4 cursor-pointer group" onClick={() => handleTabChange('portal')}>
                        <div className="w-11 h-11 bg-indigo-600 rounded-full flex items-center justify-center text-white font-serif italic text-2xl shadow-xl shadow-indigo-100 group-hover:scale-105 transition-transform">
                            S
                        </div>
                        <div>
                            <h1 className="text-xl font-serif font-bold text-stone-900 leading-tight tracking-tight">三多摩 <span className="text-stone-400 font-light mx-1">/</span> Town Portal</h1>
                            <p className="text-[9px] text-stone-400 tracking-[0.2em] uppercase font-bold">Refined Local Discovery</p>
                        </div>
                    </div>

                    <nav className="hidden md:flex items-center bg-stone-50 p-1.5 rounded-full border border-stone-100">
                        {[
                            { id: 'portal', label: 'Home' },
                            { id: 'feature', label: 'Feature' },
                            { id: 'bloglist', label: 'Blog' },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => handleTabChange(tab.id as TabType)}
                                className={`px-6 py-2 text-xs font-bold rounded-full transition-all tracking-widest uppercase ${activeTab === tab.id ? 'bg-white text-indigo-600 shadow-sm' : 'text-stone-400 hover:text-stone-600'}`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </nav>

                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => isStoreLoggedIn ? setActiveTab('admin') : setActiveTab('login')}
                            className={`hidden md:block px-6 py-2.5 text-[11px] font-black tracking-[0.15em] uppercase rounded-full border transition-all ${activeTab === 'admin' || activeTab === 'login' ? 'bg-stone-900 text-white border-stone-900' : 'bg-transparent text-stone-500 border-stone-200 hover:border-indigo-300 hover:text-indigo-600'}`}
                        >
                            {isStoreLoggedIn ? 'Dashboard' : 'Owner Login'}
                        </button>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            {activeTab === 'portal' && !selectedStore && (
                <div className="max-w-7xl mx-auto px-6 pt-6 w-full animate-in fade-in slide-in-from-bottom-6 duration-1000">
                    <div className="relative h-[400px] overflow-hidden rounded-[2.5rem] shadow-xl shadow-stone-300/50">
                        <img
                            src="/nightlife_district_hero.png"
                            alt="San-Tama Nightlife"
                            className="w-full h-full object-cover scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/70 via-stone-900/30 to-transparent"></div>
                        <div className="absolute inset-0 flex flex-col items-start justify-center px-10 md:px-16">
                            <div className="bg-indigo-600/90 backdrop-blur text-white text-[10px] font-black px-4 py-1.5 rounded-full mb-6 tracking-[0.2em] uppercase shadow-lg shadow-indigo-900/20">
                                San-Tama Area Exclusive
                            </div>
                            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-[1.15] text-balance max-w-2xl drop-shadow-sm">
                                日常に、<br />洗練されたひとときを。
                            </h2>
                            <p className="text-lg text-stone-100 font-medium max-w-md leading-relaxed mb-8 opacity-90">
                                三多摩エリアの厳選されたショップ、隠れ家、体験。あなたの毎日を上質に変える情報をお届けします。
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Main Content */}
            <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-12">
                {!selectedStore && !['admin', 'login', 'blog', 'bloglist', 'blogdetail', 'feature'].includes(activeTab) && (
                    <div className="mb-12 text-center">
                        <h2 className="text-3xl font-serif font-bold text-stone-800 mb-4 tracking-tight">
                            {activeTab === 'portal' && "Selected Destinations"}
                        </h2>
                        <div className="w-12 h-1 bg-rose-400 mx-auto rounded-full opacity-50"></div>
                    </div>
                )}

                {activeTab === 'portal' && !selectedStore && <StoreList onSelectStore={handleSelectStore} />}
                {activeTab === 'portal' && selectedStore && <StoreDetail store={selectedStore} onBack={handleBackToPortal} onViewBlog={handleViewBlog} onSelectStore={handleSelectStore} onViewBlogDetail={handleViewBlogDetail} />}
                {activeTab === 'feature' && <Feature onViewDetail={handleViewFeatureDetail} onViewSpot={handleViewSpot} onViewColumn={handleViewColumn} />}
                {activeTab === 'featureDetail' && featureSlug && <AreaFeatureDetail slug={featureSlug} onBack={() => setActiveTab('feature')} />}
                {activeTab === 'spotDetail' && selectedSpot && <SpotDetail spotId={selectedSpot.id} spotName={selectedSpot.name} onBack={() => setActiveTab('feature')} />}
                {activeTab === 'columnDetail' && selectedColumn && <ColumnDetail columnId={selectedColumn.id} columnTitle={selectedColumn.title} onBack={() => setActiveTab('feature')} />}
                {activeTab === 'blog' && selectedStore && <StoreBlog store={selectedStore} onBack={handleBackToDetail} selectedBlogId={selectedBlogId} onViewBlogDetail={handleViewBlogDetail} />}
                {activeTab === 'bloglist' && <BlogList onViewBlog={handleViewBlog} selectedBlogId={selectedBlogId} onViewBlogDetail={handleViewBlogDetail} />}
                {activeTab === 'blogdetail' && detailBlogId && <BlogDetail blogId={detailBlogId} onBack={handleBackFromBlogDetail} />}
                {activeTab === 'login' && <Login onLoginSuccess={onLoginSuccess} onBack={handleBackToPortal} />}
                {activeTab === 'admin' && <StoreAdmin onLogout={handleLogout} storeId={loggedInStoreId} />}

            </main>

            {/* Footer */}
            <footer className="bg-stone-100 text-stone-800 py-12 mt-auto border-t border-stone-300">
                <div className="max-w-7xl mx-auto px-6">
                    {/* Main Footer Content Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
                        {/* About Section */}
                        <div>
                            <h4 className="text-lg font-serif font-bold text-stone-800 mb-4">San-Tama Town Portal</h4>
                            <p className="text-stone-600 text-sm leading-relaxed mb-4">
                                三多摩エリアの魅力を発見し、楽しむための総合ポータルサイトです。
                            </p>
                            <div className="flex gap-3">
                                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-stone-200 rounded-full flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all">
                                    <i className="fab fa-twitter text-sm text-stone-700"></i>
                                </a>
                                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-stone-200 rounded-full flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all">
                                    <i className="fab fa-facebook-f text-sm text-stone-700"></i>
                                </a>
                                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-stone-200 rounded-full flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all">
                                    <i className="fab fa-instagram text-sm text-stone-700"></i>
                                </a>
                            </div>
                        </div>

                        {/* Site Links */}
                        <div>
                            <h4 className="text-sm font-black text-stone-700 uppercase tracking-[0.15em] mb-4">サイト情報</h4>
                            <ul className="space-y-2.5">
                                <li><a href="#" className="text-sm text-stone-600 hover:text-indigo-600 transition-colors">利用規約</a></li>
                                <li><a href="#" className="text-sm text-stone-600 hover:text-indigo-600 transition-colors">プライバシーポリシー</a></li>
                                <li><a href="#" className="text-sm text-stone-600 hover:text-indigo-600 transition-colors">お問い合わせ</a></li>
                                <li><a href="#" className="text-sm text-stone-600 hover:text-indigo-600 transition-colors">広告掲載について</a></li>
                                <li><a href="#" className="text-sm text-stone-600 hover:text-indigo-600 transition-colors">運営会社</a></li>
                            </ul>
                        </div>

                        {/* San-Tama Major Cities */}
                        <div>
                            <h4 className="text-sm font-black text-stone-700 uppercase tracking-[0.15em] mb-4">主要都市</h4>
                            <ul className="space-y-2.5">
                                <li><a href="https://www.city.tachikawa.lg.jp/" target="_blank" rel="noopener noreferrer" className="text-sm text-stone-600 hover:text-indigo-600 transition-colors flex items-center gap-2">立川市 <i className="fas fa-external-link-alt text-[8px]"></i></a></li>
                                <li><a href="https://www.city.hachioji.tokyo.jp/" target="_blank" rel="noopener noreferrer" className="text-sm text-stone-600 hover:text-indigo-600 transition-colors flex items-center gap-2">八王子市 <i className="fas fa-external-link-alt text-[8px]"></i></a></li>
                                <li><a href="https://www.city.machida.tokyo.jp/" target="_blank" rel="noopener noreferrer" className="text-sm text-stone-600 hover:text-indigo-600 transition-colors flex items-center gap-2">町田市 <i className="fas fa-external-link-alt text-[8px]"></i></a></li>
                                <li><a href="https://www.city.musashino.lg.jp/" target="_blank" rel="noopener noreferrer" className="text-sm text-stone-600 hover:text-indigo-600 transition-colors flex items-center gap-2">武蔵野市 <i className="fas fa-external-link-alt text-[8px]"></i></a></li>
                                <li><a href="https://www.city.fuchu.tokyo.jp/" target="_blank" rel="noopener noreferrer" className="text-sm text-stone-600 hover:text-indigo-600 transition-colors flex items-center gap-2">府中市 <i className="fas fa-external-link-alt text-[8px]"></i></a></li>
                                <li><a href="https://www.city.sagamihara.kanagawa.jp/" target="_blank" rel="noopener noreferrer" className="text-sm text-stone-600 hover:text-indigo-600 transition-colors flex items-center gap-2">相模原市 <i className="fas fa-external-link-alt text-[8px]"></i></a></li>
                            </ul>
                        </div>

                        {/* Partner Portals */}
                        <div>
                            <h4 className="text-sm font-black text-stone-700 uppercase tracking-[0.15em] mb-4">Partner Portals</h4>
                            <ul className="space-y-2.5">
                                <li>
                                    <a href="https://www.cityheaven.net/" target="_blank" rel="noopener noreferrer" className="text-sm text-stone-600 hover:text-indigo-600 transition-colors flex items-center gap-2">
                                        シティヘブン <i className="fas fa-external-link-alt text-[8px]"></i>
                                    </a>
                                </li>
                                <li>
                                    <a href="https://www.nights.fun/" target="_blank" rel="noopener noreferrer" className="text-sm text-stone-600 hover:text-indigo-600 transition-colors flex items-center gap-2">
                                        ナイツネット <i className="fas fa-external-link-alt text-[8px]"></i>
                                    </a>
                                </li>
                                <li>
                                    <a href="https://kanto.nukinavi-j.com/" target="_blank" rel="noopener noreferrer" className="text-sm text-stone-600 hover:text-indigo-600 transition-colors flex items-center gap-2">
                                        ぬきなび <i className="fas fa-external-link-alt text-[8px]"></i>
                                    </a>
                                </li>
                                <li>
                                    <a href="https://purelovers.com/" target="_blank" rel="noopener noreferrer" className="text-sm text-stone-600 hover:text-indigo-600 transition-colors flex items-center gap-2">
                                        ぴゅあらば <i className="fas fa-external-link-alt text-[8px]"></i>
                                    </a>
                                </li>
                                <li>
                                    <a href="https://fuzoku.jp/" target="_blank" rel="noopener noreferrer" className="text-sm text-stone-600 hover:text-indigo-600 transition-colors flex items-center gap-2">
                                        風俗じゃぱん <i className="fas fa-external-link-alt text-[8px]"></i>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="w-full h-px bg-stone-300 mb-6"></div>

                    {/* Bottom Section */}
                    <div className="flex flex-col md:flex-row justify-between items-center gap-3">
                        <div className="text-center md:text-left">
                            <p className="text-xs text-stone-500 font-medium tracking-wider">
                                © 2025 San-Tama Town Portal Engine. All rights reserved.
                            </p>
                        </div>
                        <div className="text-xs text-stone-500">
                            <a href="#" className="hover:text-indigo-600 transition-colors">運営会社: 三多摩ポータル株式会社</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default App;
