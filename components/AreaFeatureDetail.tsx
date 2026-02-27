import React, { useEffect, useState } from 'react';
import { AreaFeature } from '../types';
import { fetchAreaFeatureBySlug } from '../services/storeService';
import ReactMarkdown from 'react-markdown';

interface AreaFeatureDetailProps {
    slug: string;
    onBack: () => void;
}

export const AreaFeatureDetail: React.FC<AreaFeatureDetailProps> = ({ slug, onBack }) => {
    const [feature, setFeature] = useState<AreaFeature | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadFeature = async () => {
            const data = await fetchAreaFeatureBySlug(slug);
            setFeature(data);
            setLoading(false);
        };
        loadFeature();
    }, [slug]);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-96">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-rose-400"></div>
            </div>
        );
    }

    if (!feature) {
        return (
            <div className="text-center py-20">
                <p className="text-stone-400">特集が見つかりませんでした。</p>
                <button onClick={onBack} className="mt-4 text-rose-400 hover:text-rose-300">
                    一覧に戻る
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto animate-in fade-in zoom-in duration-300">
            <button
                onClick={onBack}
                className="mb-6 flex items-center gap-2 text-stone-400 hover:text-white transition-colors"
            >
                <i className="fas fa-arrow-left"></i>
                <span>特集一覧に戻る</span>
            </button>

            <div className="bg-stone-900/60 rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl backdrop-blur-md">
                <div className="relative h-[400px] w-full">
                    <img
                        src={feature.imageUrl}
                        alt={feature.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/50 to-transparent"></div>
                    <div className="absolute bottom-10 left-10 right-10">
                        <div className="flex flex-wrap gap-2 mb-4">
                            {feature.tags.map(tag => (
                                <span key={tag} className="px-3 py-1 bg-white/10 backdrop-blur rounded-full text-xs font-bold text-white uppercase tracking-wider border border-white/10">
                                    {tag}
                                </span>
                            ))}
                        </div>
                        <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4 drop-shadow-lg">
                            {feature.title}
                        </h1>
                        <p className="text-lg text-stone-300 max-w-2xl font-medium leading-relaxed">
                            {feature.description}
                        </p>
                    </div>
                </div>

                <div className="p-10 md:p-16">
                    <div className="prose prose-invert prose-lg max-w-none">
                        <ReactMarkdown
                            components={{
                                h1: ({ node, ...props }) => <h1 className="text-3xl font-serif font-bold text-rose-400 mb-8 pb-4 border-b border-white/10" {...props} />,
                                h2: ({ node, ...props }) => <h2 className="text-2xl font-bold text-white mt-12 mb-6 flex items-center gap-3" {...props} />,
                                p: ({ node, ...props }) => <p className="text-stone-300 leading-loose mb-6" {...props} />,
                                ul: ({ node, ...props }) => <ul className="list-disc pl-6 mb-6 text-stone-300 space-y-2" {...props} />,
                                li: ({ node, ...props }) => <li className="" {...props} />,
                            }}
                        >
                            {feature.content}
                        </ReactMarkdown>
                    </div>
                </div>
            </div>
        </div>
    );
};
