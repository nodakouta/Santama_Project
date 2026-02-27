
import React, { useState, useMemo, useEffect } from 'react';
import { Store, Blog } from '../types';
import { fetchBlogs } from '../services/storeService';

interface StoreBlogProps {
  store: Store;
  onBack: () => void;
  selectedBlogId?: string | null;
  onViewBlogDetail: (blogId: string) => void;
}

export const StoreBlog: React.FC<StoreBlogProps> = ({ store, onBack, selectedBlogId, onViewBlogDetail }) => {
  const [sortOrder, setSortOrder] = useState<'newest' | 'popular'>('newest');
  const [storeBlogs, setStoreBlogs] = useState<Blog[]>([]);
  const [viewingBlog, setViewingBlog] = useState<Blog | null>(null);

  useEffect(() => {
    const loadBlogs = async () => {
      const data = await fetchBlogs(store.id);
      setStoreBlogs(data);

      // If a specific blog is selected, find and set it
      if (selectedBlogId) {
        const selected = data.find(blog => blog.id === selectedBlogId);
        if (selected) {
          setViewingBlog(selected);
        }
      }
    };
    loadBlogs();
  }, [store.id, selectedBlogId]);

  const sortedBlogs = useMemo(() => {
    return [...storeBlogs].sort((a, b) => {
      if (sortOrder === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      return b.viewCount - a.viewCount;
    });
  }, [storeBlogs, sortOrder]);

  const featuredBlog = useMemo(() => sortedBlogs.find(b => b.isFeatured) || sortedBlogs[0], [sortedBlogs]);
  const otherBlogs = useMemo(() => sortedBlogs.filter(b => b.id !== featuredBlog?.id), [sortedBlogs, featuredBlog]);

  // If viewing a specific blog, show detail view
  if (viewingBlog) {
    return (
      <div className="animate-in fade-in duration-700 max-w-4xl mx-auto pb-24 px-4">
        {/* Header */}
        <button
          onClick={() => setViewingBlog(null)}
          className="mb-8 flex items-center gap-3 text-stone-400 hover:text-indigo-600 transition-all font-bold tracking-[0.2em] uppercase text-[10px]"
        >
          <i className="fas fa-arrow-left"></i> Back to Blog List
        </button>

        {/* Blog Detail */}
        <article>
          {/* Hero Image */}
          <div className="aspect-[16/9] rounded-[3rem] overflow-hidden mb-12 shadow-2xl">
            <img src={viewingBlog.imageUrl} alt={viewingBlog.title} className="w-full h-full object-cover" />
          </div>

          {/* Meta Info */}
          <div className="flex items-center gap-4 mb-8">
            <div className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em]">
              {viewingBlog.createdAt}
            </div>
            <span className="w-1 h-1 bg-stone-300 rounded-full"></span>
            <div className="text-[10px] font-black text-stone-400 uppercase tracking-[0.2em]">
              {viewingBlog.viewCount.toLocaleString()} Views
            </div>
            {viewingBlog.isFeatured && (
              <>
                <span className="w-1 h-1 bg-stone-300 rounded-full"></span>
                <div className="bg-indigo-600 text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                  Featured
                </div>
              </>
            )}
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-8 leading-tight">
            {viewingBlog.title}
          </h1>

          {/* Summary */}
          <p className="text-xl text-stone-600 italic leading-relaxed mb-12 pb-12 border-b border-stone-200">
            "{viewingBlog.summary}"
          </p>

          {/* Content */}
          <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:font-bold prose-p:leading-relaxed prose-p:text-stone-700">
            <p className="text-lg leading-loose">{viewingBlog.content}</p>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-700 max-w-6xl mx-auto pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 px-4">
        <div>
          <button
            onClick={onBack}
            className="mb-8 flex items-center gap-3 text-stone-400 hover:text-indigo-600 transition-all font-bold tracking-[0.2em] uppercase text-[10px]"
          >
            <i className="fas fa-arrow-left"></i> Back to Detail
          </button>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-px bg-rose-400"></div>
            <span className="text-[11px] font-black text-stone-400 uppercase tracking-[0.4em]">{store.name}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 leading-tight">Journal <span className="text-stone-300">/</span> ブログ</h2>
        </div>

        <div className="flex bg-stone-100 p-1 rounded-full border border-stone-200">
          <button
            onClick={() => setSortOrder('newest')}
            className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${sortOrder === 'newest' ? 'bg-white text-indigo-600 shadow-sm' : 'text-stone-400 hover:text-stone-600'}`}
          >
            Newest
          </button>
          <button
            onClick={() => setSortOrder('popular')}
            className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${sortOrder === 'popular' ? 'bg-white text-indigo-600 shadow-sm' : 'text-stone-400 hover:text-stone-600'}`}
          >
            Popular
          </button>
        </div>
      </div>

      {sortedBlogs.length === 0 ? (
        <div className="text-center py-24 bg-white rounded-[3rem] border border-stone-100 text-stone-400 font-serif italic text-lg">
          No entries yet in the journal.
        </div>
      ) : (
        <div className="space-y-24 px-4">
          {/* Featured Entry */}
          {featuredBlog && (
            <div
              className="group cursor-pointer grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              onClick={() => onViewBlogDetail(featuredBlog.id)}
            >
              <div className="lg:col-span-7 aspect-[16/10] rounded-[3rem] overflow-hidden shadow-2xl relative">
                <img src={featuredBlog.imageUrl} alt={featuredBlog.title} className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105" />
                <div className="absolute top-8 left-8 bg-indigo-600/90 backdrop-blur px-4 py-1.5 rounded-full text-[9px] font-black text-white uppercase tracking-[0.2em]">Featured</div>
              </div>
              <div className="lg:col-span-5 flex flex-col items-start">
                <div className="text-[11px] font-black text-indigo-600 uppercase tracking-[0.2em] mb-4">{featuredBlog.createdAt}</div>
                <h3 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-6 leading-tight group-hover:text-indigo-600 transition-colors">{featuredBlog.title}</h3>
                <p className="text-stone-500 leading-loose text-lg mb-8 line-clamp-3 italic">"{featuredBlog.summary}"</p>
                <button className="flex items-center gap-3 text-[11px] font-black text-stone-900 uppercase tracking-widest border-b-2 border-stone-900 pb-1 hover:text-rose-400 hover:border-rose-400 transition-all">
                  Read Full Entry <i className="fas fa-arrow-right"></i>
                </button>
              </div>
            </div>
          )}

          {/* Grid of Other Entries */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
            {otherBlogs.map(blog => (
              <div
                key={blog.id}
                className="group cursor-pointer"
                onClick={() => onViewBlogDetail(blog.id)}
              >
                <div className="aspect-[4/3] rounded-[2rem] overflow-hidden mb-8 shadow-lg">
                  <img src={blog.imageUrl} alt={blog.title} className="w-full h-full object-cover transition-transform duration-[1s] group-hover:scale-110" />
                </div>
                <div className="flex items-center gap-3 mb-4 text-[10px] font-black text-stone-400 uppercase tracking-[0.2em]">
                  <span>{blog.createdAt}</span>
                  <span className="w-1 h-1 bg-stone-300 rounded-full"></span>
                  <span>{blog.viewCount.toLocaleString()} Views</span>
                </div>
                <h4 className="text-xl font-serif font-bold text-stone-900 mb-4 leading-snug group-hover:text-indigo-600 transition-colors">{blog.title}</h4>
                <p className="text-stone-500 text-sm leading-relaxed line-clamp-2 mb-6">{blog.summary}</p>
                <div className="w-10 h-0.5 bg-stone-100 group-hover:w-full transition-all duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
