import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Blog, Store } from '../types';
import { fetchBlogs } from '../services/storeService';

interface BlogListProps {
    onViewBlog: (store: Store, blogId?: string) => void;
    selectedBlogId?: string | null;
    onViewBlogDetail: (blogId: string) => void;
}

// Custom hook for scroll animations
const useScrollAnimation = () => {
    const [visibleElements, setVisibleElements] = useState<Set<string>>(new Set());
    const observerRef = useRef<IntersectionObserver | null>(null);

    useEffect(() => {
        observerRef.current = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const elementId = entry.target.getAttribute('data-animation-id');
                        if (elementId) {
                            setVisibleElements((prev) => new Set(prev).add(elementId));
                        }
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        return () => {
            if (observerRef.current) {
                observerRef.current.disconnect();
            }
        };
    }, []);

    const registerElement = (element: HTMLElement | null) => {
        if (element && observerRef.current) {
            observerRef.current.observe(element);
        }
    };

    return { visibleElements, registerElement };
};

export const BlogList: React.FC<BlogListProps> = ({ onViewBlog, selectedBlogId, onViewBlogDetail }) => {
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [displayedCount, setDisplayedCount] = useState(10);
    const ITEMS_PER_INCREMENT = 10;
    const blogRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
    const { visibleElements, registerElement } = useScrollAnimation();

    useEffect(() => {
        const loadBlogs = async () => {
            setIsLoading(true);
            // Fetch all blogs (no storeId filter)
            const allBlogs = await fetchBlogs();
            setBlogs(allBlogs);
            setIsLoading(false);
        };
        loadBlogs();
    }, []);

    const displayedBlogs = useMemo(() => {
        return blogs.slice(0, displayedCount);
    }, [blogs, displayedCount]);

    const hasMore = displayedCount < blogs.length;

    const loadMore = () => {
        setDisplayedCount(prev => prev + ITEMS_PER_INCREMENT);
    };

    // Scroll to selected blog if provided
    useEffect(() => {
        if (selectedBlogId && blogRefs.current[selectedBlogId]) {
            setTimeout(() => {
                blogRefs.current[selectedBlogId]?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
            }, 100);
        }
    }, [selectedBlogId, blogs]);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-20">
                <i className="fas fa-spinner fa-spin text-indigo-600 text-3xl"></i>
            </div>
        );
    }

    return (
        <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
            {/* Hero Image Section */}
            <div className="mb-12 -mx-6">
                <div className="relative h-[400px] overflow-hidden rounded-[2.5rem] mx-6 shadow-xl shadow-stone-200/50">
                    <img
                        src="https://images.unsplash.com/photo-1455849318743-b2233052fcff?q=80&w=1200"
                        alt="Blog Header"
                        className="w-full h-full object-cover scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-stone-900/80 via-stone-900/50 to-transparent"></div>
                    <div className="absolute inset-0 flex flex-col items-start justify-center px-10 md:px-16">
                        <div className="bg-indigo-600/90 backdrop-blur text-white text-[10px] font-black px-4 py-1.5 rounded-full mb-6 tracking-[0.2em] uppercase shadow-lg shadow-indigo-900/20">
                            San-Tama Journal
                        </div>
                        <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-[1.15] text-balance max-w-2xl drop-shadow-sm">
                            三多摩エリアの、<br />リアルな今を届ける。
                        </h2>
                        <p className="text-lg text-stone-100 font-medium max-w-md leading-relaxed opacity-90">
                            各店舗からの最新情報、イベント告知、スタッフの日常など、三多摩タウンのリアルな情報をお届けします。
                        </p>
                    </div>
                </div>
            </div>

            {/* Hero Section */}
            <div
                ref={registerElement}
                data-animation-id="blog-hero"
                className={`mb-16 transition-all duration-1000 ${visibleElements.has('blog-hero')
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                    }`}
            >
                <div className="text-2xl font-black text-stone-800 uppercase tracking-[0.15em] mb-4">
                    Journal / ブログ
                </div>
                <h3 className="text-4xl font-serif font-bold text-stone-900 mb-4">
                    三多摩タウンポータル ブログ
                </h3>
                <p className="text-stone-600 leading-relaxed max-w-3xl">
                    各店舗からの最新情報、イベント告知、スタッフの日常など、リアルな情報をお届けします。
                </p>
            </div>

            {/* Blog Grid */}
            {blogs.length === 0 ? (
                <div className="text-center py-20 bg-stone-50 rounded-[3rem] border-2 border-dashed border-stone-100">
                    <p className="text-stone-400 font-serif italic text-lg">まだブログ記事がありません</p>
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {displayedBlogs.map((blog, index) => (
                            <div
                                key={blog.id}
                                ref={(el) => {
                                    blogRefs.current[blog.id] = el;
                                    registerElement(el);
                                }}
                                data-animation-id={`blog-card-${blog.id}`}
                                className={`group cursor-pointer transition-all duration-1000 ${visibleElements.has(`blog-card-${blog.id}`)
                                    ? 'opacity-100 translate-y-0'
                                    : 'opacity-0 translate-y-12'
                                    }`}
                                onClick={() => onViewBlogDetail(blog.id)}
                            >
                                <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-stone-100 hover:shadow-2xl transition-all duration-500 h-full flex flex-col">
                                    {/* Image Section */}
                                    <div className="aspect-[16/10] overflow-hidden relative">
                                        <img
                                            src={blog.imageUrl}
                                            alt={blog.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                                        {blog.isFeatured && (
                                            <div className="absolute top-6 left-6">
                                                <span className="bg-indigo-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest">
                                                    Featured
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Content Section */}
                                    <div className="p-8 flex flex-col flex-1">
                                        <div className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em] mb-3">
                                            {blog.createdAt}
                                        </div>
                                        {blog.storeName && (
                                            <div className="mb-3">
                                                <span className="text-xs font-bold text-stone-600">
                                                    <i className="fas fa-store mr-2 text-rose-400"></i>
                                                    {blog.storeName}
                                                </span>
                                            </div>
                                        )}
                                        <h3 className="text-xl font-serif font-bold text-stone-900 mb-3 leading-tight group-hover:text-indigo-600 transition-colors line-clamp-2">
                                            {blog.title}
                                        </h3>
                                        <p className="text-stone-600 leading-relaxed mb-4 italic text-sm line-clamp-3 flex-1">
                                            "{blog.summary}"
                                        </p>
                                        <div className="flex items-center gap-2 text-[11px] font-black text-indigo-600 uppercase tracking-widest group-hover:gap-4 transition-all mt-auto">
                                            Read Full Entry
                                            <i className="fas fa-arrow-right"></i>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Load More Button */}
                    {hasMore && (
                        <div className="flex justify-center mt-16 pb-8">
                            <button
                                onClick={loadMore}
                                className="group px-12 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-full font-bold text-sm uppercase tracking-wider shadow-lg shadow-indigo-900/50 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-900/70 hover:scale-105"
                            >
                                <span className="flex items-center gap-3">
                                    もっと見る
                                    <i className="fas fa-chevron-down group-hover:translate-y-1 transition-transform"></i>
                                </span>
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};
