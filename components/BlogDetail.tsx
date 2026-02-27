import React, { useState, useEffect } from 'react';
import { Blog, Store } from '../types';
import { fetchBlogById, fetchStoreById } from '../services/storeService';

interface BlogDetailProps {
    blogId: string;
    onBack: () => void;
}

export const BlogDetail: React.FC<BlogDetailProps> = ({ blogId, onBack }) => {
    const [blog, setBlog] = useState<Blog | null>(null);
    const [store, setStore] = useState<Store | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadBlog = async () => {
            setIsLoading(true);
            const blogData = await fetchBlogById(blogId);
            setBlog(blogData);

            // Fetch store data if blog has storeId
            if (blogData?.storeId) {
                const storeData = await fetchStoreById(blogData.storeId);
                setStore(storeData);
            }

            setIsLoading(false);
        };
        loadBlog();
    }, [blogId]);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-20">
                <i className="fas fa-spinner fa-spin text-indigo-600 text-3xl"></i>
            </div>
        );
    }

    if (!blog) {
        return (
            <div className="text-center py-20">
                <p className="text-stone-500 text-lg mb-6">ブログが見つかりませんでした</p>
                <button
                    onClick={onBack}
                    className="px-6 py-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors"
                >
                    戻る
                </button>
            </div>
        );
    }

    return (
        <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
            {/* Back Button */}
            <button
                onClick={onBack}
                className="group flex items-center gap-2 text-stone-600 hover:text-indigo-600 mb-8 transition-colors"
            >
                <i className="fas fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
                <span className="text-sm font-bold uppercase tracking-widest">戻る</span>
            </button>

            {/* Blog Header */}
            <article className="max-w-4xl mx-auto">
                {/* Meta Info */}
                <div className="text-center mb-6">
                    <div className="text-lg font-black text-indigo-600 uppercase tracking-[0.3em] mb-4">
                        {blog.createdAt}
                    </div>
                    {store && (
                        <div className="mb-4">
                            <span className="text-sm font-bold text-stone-700">
                                <i className="fas fa-store mr-2 text-indigo-600"></i>
                                {store.name}
                            </span>
                        </div>
                    )}
                    {blog.isFeatured && (
                        <div className="inline-block mb-4">
                            <span className="bg-indigo-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest">
                                Featured
                            </span>
                        </div>
                    )}
                </div>

                {/* Title */}
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-8 text-center leading-tight">
                    {blog.title}
                </h1>

                {/* Summary */}
                <p className="text-xl text-stone-600 italic text-center mb-12 leading-relaxed max-w-3xl mx-auto">
                    "{blog.summary}"
                </p>

                {/* Featured Image */}
                <div className="aspect-[16/9] overflow-hidden rounded-[3rem] mb-12 shadow-2xl border border-stone-100">
                    <img
                        src={blog.imageUrl}
                        alt={blog.title}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Content */}
                <div className="prose prose-lg prose-stone max-w-none mb-16">
                    <div className="text-stone-700 leading-relaxed whitespace-pre-wrap">
                        {blog.content}
                    </div>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-center gap-8 py-8 border-t border-stone-100">
                    <div className="flex items-center gap-2 text-stone-500">
                        <i className="fas fa-eye text-indigo-600"></i>
                        <span className="text-sm font-bold">{blog.viewCount.toLocaleString()} Views</span>
                    </div>
                </div>

                {/* Back Button Bottom */}
                <div className="text-center pt-12 pb-20">
                    <button
                        onClick={onBack}
                        className="px-8 py-4 bg-stone-900 text-white rounded-full hover:bg-indigo-600 transition-all font-bold text-sm uppercase tracking-widest shadow-lg hover:shadow-xl"
                    >
                        <i className="fas fa-arrow-left mr-2"></i>
                        ブログ一覧に戻る
                    </button>
                </div>
            </article>
        </div>
    );
};
