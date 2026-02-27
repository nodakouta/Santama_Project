import React from 'react';

interface ColumnDetailProps {
    columnId: number;
    columnTitle: string;
    onBack: () => void;
}

// コラムデータ
const columnData: Record<number, {
    id: number;
    title: string;
    author: string;
    date: string;
    excerpt: string;
    imageUrl: string;
    content: {
        type: 'text' | 'heading' | 'image' | 'quote';
        content: string;
        imageUrl?: string;
        caption?: string;
    }[];
    tags: string[];
    relatedLinks?: {
        title: string;
        url: string;
    }[];
}> = {
    1: {
        id: 1,
        title: '三多摩エリアの魅力再発見',
        author: '編集部',
        date: '2025-12-15',
        excerpt: '都心からのアクセスも良く、自然豊かな三多摩エリア。その知られざる魅力を深掘りします。',
        imageUrl: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80',
        tags: ['三多摩', '地域情報', '観光', '自然'],
        content: [
            {
                type: 'heading',
                content: '都心から最も近い自然のオアシス'
            },
            {
                type: 'text',
                content: '三多摩エリアは、東京都の多摩地域を指す地域名称で、北多摩、南多摩、西多摩の総称です。都心から電車で30分〜1時間ほどでアクセスできる立地でありながら、豊かな自然と歴史を感じられる魅力的なエリアとなっています。'
            },
            {
                type: 'text',
                content: '高尾山や御岳山などの山々、多摩川の清流、そして四季折々の花々が楽しめる公園など、都会の喧騒を忘れてリフレッシュできるスポットが点在しています。'
            },
            {
                type: 'heading',
                content: '歴史と文化が息づく街'
            },
            {
                type: 'text',
                content: '三多摩エリアには、古くからの歴史を持つ寺社仏閣や、近代化の歴史を物語る施設が数多く存在します。国分寺跡や高幡不動尊、深大寺など、歴史好きにはたまらないスポットが目白押しです。'
            },
            {
                type: 'quote',
                content: '三多摩は、東京の中でも特に歴史の重層性を感じられる地域です。古代から現代まで、各時代の痕跡が残されています。'
            },
            {
                type: 'heading',
                content: 'グルメと地産地消'
            },
            {
                type: 'text',
                content: '近年、三多摩エリアでは地産地消の取り組みが盛んです。地元の新鮮な野菜を使ったレストランやカフェ、伝統の味を守る老舗など、食の魅力も豊富。特に深大寺そばは、都内でも屈指の蕎麦処として知られています。'
            },
            {
                type: 'heading',
                content: 'アクセスの良さと住環境'
            },
            {
                type: 'text',
                content: '中央線、京王線、西武線など複数の路線が走り、都心へのアクセスも良好。それでいて、緑豊かで落ち着いた住環境が整っており、ファミリー層にも人気のエリアとなっています。'
            },
            {
                type: 'text',
                content: '週末に気軽に訪れられる三多摩エリア。都会の喧騒を離れて、自然と歴史、グルメを楽しんでみてはいかがでしょうか。'
            }
        ],
        relatedLinks: [
            {
                title: '高尾山公式サイト',
                url: 'https://www.takaotozan.co.jp/'
            },
            {
                title: '国営昭和記念公園',
                url: 'https://www.showakinen-koen.jp/'
            }
        ]
    },
    2: {
        id: 2,
        title: 'ローカルビジネスの今',
        author: '地域レポーター',
        date: '2025-12-10',
        excerpt: '地域に根ざしたビジネスの魅力と、地域経済を支える人々の姿を追います。',
        imageUrl: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=800&q=80',
        tags: ['ローカルビジネス', '地域経済', '起業', 'コミュニティ'],
        content: [
            {
                type: 'heading',
                content: '地域に根ざすビジネスの重要性'
            },
            {
                type: 'text',
                content: '近年、大型チェーン店の進出により、地域に根ざした個人商店や小規模ビジネスが厳しい状況に置かれています。しかし、そんな中でも三多摩エリアでは、地域の特性を活かした独自のビジネスが次々と生まれています。'
            },
            {
                type: 'text',
                content: '地域のニーズに寄り添い、顔の見える関係性を大切にするローカルビジネスは、単なる商売を超えて、コミュニティの結束を強める役割も果たしています。'
            },
            {
                type: 'heading',
                content: '成功事例から学ぶ'
            },
            {
                type: 'text',
                content: '三多摩エリアで成功しているローカルビジネスには、いくつかの共通点があります。それは、地域の資源を活用すること、地域住民とのコミュニケーションを大切にすること、そして独自性を持つことです。'
            },
            {
                type: 'quote',
                content: '地域のお客様の声に耳を傾け、それを商品やサービスに反映させることが、長く愛される店づくりの秘訣です。'
            },
            {
                type: 'heading',
                content: '新しい波：若手起業家の挑戦'
            },
            {
                type: 'text',
                content: '最近では、若手起業家による新しいタイプのローカルビジネスも増えています。カフェやコワーキングスペース、地域の食材を使ったレストランなど、従来の枠にとらわれない発想で地域に新しい価値を提供しています。'
            },
            {
                type: 'heading',
                content: 'デジタル化との共存'
            },
            {
                type: 'text',
                content: 'SNSやオンライン予約システムなど、デジタルツールを活用することで、ローカルビジネスも新しい顧客層にリーチできるようになりました。アナログの温かみとデジタルの利便性を組み合わせることが、これからのローカルビジネスには求められています。'
            },
            {
                type: 'heading',
                content: '地域経済の循環を生む'
            },
            {
                type: 'text',
                content: 'ローカルビジネスを支援することは、地域内での経済循環を生み出し、雇用の創出にもつながります。私たち消費者が地元のお店を選ぶことが、地域全体の活性化につながるのです。'
            },
            {
                type: 'text',
                content: 'あなたの街にも、きっと魅力的なローカルビジネスがあるはず。ぜひ足を運んで、その魅力を体験してみてください。'
            }
        ]
    }
};

export const ColumnDetail: React.FC<ColumnDetailProps> = ({ columnId, columnTitle, onBack }) => {
    const column = columnData[columnId];

    if (!column) {
        return (
            <div className="text-center py-20">
                <p className="text-stone-400 mb-6">コラムが見つかりません</p>
                <button
                    onClick={onBack}
                    className="px-8 py-3 bg-indigo-600 text-white rounded-full font-bold hover:bg-indigo-500 transition-all"
                >
                    戻る
                </button>
            </div>
        );
    }

    return (
        <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-12">
                <button
                    onClick={onBack}
                    className="group flex items-center gap-2 text-stone-400 hover:text-white transition-colors mb-6"
                >
                    <i className="fas fa-arrow-left"></i>
                    <span className="font-bold text-sm">コラム一覧に戻る</span>
                </button>
            </div>

            {/* Article Header */}
            <article className="bg-white rounded-[3rem] overflow-hidden shadow-2xl mb-12">
                {/* Hero Image */}
                <div className="aspect-[21/9] overflow-hidden">
                    <img
                        src={column.imageUrl}
                        alt={column.title}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Article Meta & Title */}
                <div className="p-12">
                    <div className="flex items-center gap-4 mb-6 text-[10px] font-black text-stone-400 uppercase tracking-widest">
                        <div className="flex items-center gap-2">
                            <i className="fas fa-calendar-alt"></i>
                            <span>{column.date}</span>
                        </div>
                        <span className="w-1 h-1 bg-stone-300 rounded-full"></span>
                        <div className="flex items-center gap-2">
                            <i className="fas fa-user"></i>
                            <span>{column.author}</span>
                        </div>
                    </div>

                    <h1 className="text-5xl font-serif font-bold text-stone-900 mb-6 leading-tight">
                        {column.title}
                    </h1>

                    <p className="text-xl text-stone-600 leading-relaxed mb-8">
                        {column.excerpt}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-3 mb-12 pb-12 border-b border-stone-200">
                        {column.tags.map((tag, idx) => (
                            <span
                                key={idx}
                                className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full text-sm font-bold"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>

                    {/* Article Content */}
                    <div className="prose prose-lg max-w-none">
                        {column.content.map((section, idx) => {
                            if (section.type === 'heading') {
                                return (
                                    <h2
                                        key={idx}
                                        className="text-3xl font-serif font-bold text-stone-900 mt-12 mb-6 first:mt-0"
                                    >
                                        {section.content}
                                    </h2>
                                );
                            } else if (section.type === 'text') {
                                return (
                                    <p
                                        key={idx}
                                        className="text-stone-700 leading-relaxed mb-6 text-lg"
                                    >
                                        {section.content}
                                    </p>
                                );
                            } else if (section.type === 'quote') {
                                return (
                                    <blockquote
                                        key={idx}
                                        className="border-l-4 border-indigo-500 pl-8 py-6 my-10 bg-indigo-50/50 rounded-r-2xl italic text-stone-700 text-lg"
                                    >
                                        <i className="fas fa-quote-left text-indigo-400 mr-2"></i>
                                        {section.content}
                                        <i className="fas fa-quote-right text-indigo-400 ml-2"></i>
                                    </blockquote>
                                );
                            } else if (section.type === 'image' && section.imageUrl) {
                                return (
                                    <figure key={idx} className="my-10">
                                        <img
                                            src={section.imageUrl}
                                            alt={section.caption || ''}
                                            className="w-full rounded-2xl shadow-lg"
                                        />
                                        {section.caption && (
                                            <figcaption className="text-center text-sm text-stone-500 mt-4">
                                                {section.caption}
                                            </figcaption>
                                        )}
                                    </figure>
                                );
                            }
                            return null;
                        })}
                    </div>

                    {/* Related Links */}
                    {column.relatedLinks && column.relatedLinks.length > 0 && (
                        <div className="mt-16 pt-12 border-t border-stone-200">
                            <h3 className="text-2xl font-serif font-bold text-stone-900 mb-6">関連リンク</h3>
                            <div className="space-y-3">
                                {column.relatedLinks.map((link, idx) => (
                                    <a
                                        key={idx}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-3 p-4 bg-stone-50 hover:bg-indigo-50 rounded-xl transition-all group"
                                    >
                                        <i className="fas fa-external-link-alt text-indigo-500"></i>
                                        <span className="text-stone-700 font-bold group-hover:text-indigo-600 transition-colors">
                                            {link.title}
                                        </span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </article>

            {/* Author Info */}
            <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-[3rem] p-10 mb-12 text-white">
                <div className="flex items-start gap-6">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="fas fa-user-edit text-3xl"></i>
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold mb-2">{column.author}</h3>
                        <p className="text-white/80 leading-relaxed">
                            三多摩エリアの魅力を伝えるために日々取材を行っています。地域の隠れた魅力を発掘し、皆様にお届けします。
                        </p>
                    </div>
                </div>
            </div>

            {/* Back Button */}
            <div className="text-center">
                <button
                    onClick={onBack}
                    className="px-12 py-4 bg-stone-800 text-white rounded-full font-bold hover:bg-stone-700 transition-all inline-flex items-center gap-3"
                >
                    <i className="fas fa-arrow-left"></i>
                    コラム一覧に戻る
                </button>
            </div>
        </div>
    );
};
