import React, { useEffect, useState, useRef } from 'react';
import { AreaFeature } from '../types';
import { fetchAreaFeatures } from '../services/storeService';

interface FeatureProps {
    onViewDetail: (slug: string) => void;
    onViewSpot?: (spotId: number, spotName: string) => void;
    onViewColumn?: (columnId: number, columnTitle: string) => void;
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

export const Feature: React.FC<FeatureProps> = ({ onViewDetail, onViewSpot, onViewColumn }) => {
    // Data state
    const [areaFeatures, setAreaFeatures] = useState<AreaFeature[]>([]);
    const { visibleElements, registerElement } = useScrollAnimation();

    useEffect(() => {
        const loadFeatures = async () => {
            const data = await fetchAreaFeatures();
            setAreaFeatures(data);
        };
        loadFeatures();
    }, []);

    const townGuides = [
        {
            id: 1,
            name: '国分寺',
            description: '歴史と文化の香る街。国分寺跡や殿ヶ谷戸庭園など、歴史的スポットが点在しています。',
            highlights: ['国分寺跡', '殿ヶ谷戸庭園', 'カフェ文化'],
            access: 'JR中央線・西武線'
        },
        {
            id: 2,
            name: '府中',
            description: '大國魂神社の門前町として栄えた歴史ある街。競馬場や美術館など文化施設も充実。',
            highlights: ['大國魂神社', '東京競馬場', '府中の森公園'],
            access: 'JR武蔵野線・京王線'
        },
        {
            id: 3,
            name: '調布',
            description: '映画のまちとして知られる調布。深大寺や布多天神社など、自然と歴史が調和しています。',
            highlights: ['深大寺', '調布飛行場', '映画文化'],
            access: '京王線'
        }
    ];

    const safetyInfo = [
        {
            id: 1,
            title: '地域の不審者・犯罪情報',
            content: '各地域の警察署が発表する不審者情報や犯罪発生状況を確認できます。メールサービスやアプリで最新情報を受け取ることができます。',
            icon: 'fas fa-exclamation-triangle',
            level: 'warning',
            links: [
                { label: '警視庁メールけいしちょう', url: 'https://www.keishicho.metro.tokyo.lg.jp/about_mpd/joho/mail_info.html' },
                { label: '東京都防災アプリ', url: 'https://www.bousai.metro.tokyo.lg.jp/1005744/index.html' }
            ]
        },
        {
            id: 2,
            title: '終電情報・主要施設の営業時間',
            content: 'JR中央線、京王線、西武線など主要路線の終電時刻や、深夜営業の施設情報を掲載しています。計画的な行動で安全に帰宅しましょう。',
            icon: 'fas fa-train',
            level: 'info',
            details: [
                { label: 'JR中央線（新宿発立川方面）', time: '終電 0:30頃' },
                { label: '京王線（新宿発高尾方面）', time: '終電 0:20頃' },
                { label: '西武新宿線（西武新宿発本川越方面）', time: '終電 0:15頃' }
            ]
        },
        {
            id: 3,
            title: '防犯サイト・緊急連絡先',
            content: '警察: 110番 / 救急・消防: 119番 / 性犯罪被害相談: #8103 / 最寄りの警察署や交番の位置を事前に確認しておきましょう。',
            icon: 'fas fa-phone-alt',
            level: 'important',
            contacts: [
                { label: '警察緊急通報', number: '110' },
                { label: '救急・消防', number: '119' },
                { label: '性犯罪被害相談', number: '#8103' },
                { label: '警察相談専用', number: '#9110' }
            ]
        }
    ];

    const columns = [
        {
            id: 1,
            title: '三多摩エリアの魅力再発見',
            author: '編集部',
            date: '2025-12-15',
            excerpt: '都心からのアクセスも良く、自然豊かな三多摩エリア。その知られざる魅力を深掘りします。',
            imageUrl: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80'
        },
        {
            id: 2,
            title: 'ローカルビジネスの今',
            author: '地域レポーター',
            date: '2025-12-10',
            excerpt: '地域に根ざしたビジネスの魅力と、地域経済を支える人々の姿を追います。',
            imageUrl: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=800&q=80'
        }
    ];

    return (
        <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
            {/* Hero Section */}
            <div className="relative h-[400px] overflow-hidden rounded-[3rem] mb-16 shadow-xl shadow-stone-200/50 animate-in fade-in slide-in-from-bottom-6 duration-1000">
                <img
                    src="https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1600&q=80"
                    alt="San-Tama Area"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/80 via-indigo-900/60 to-transparent"></div>
                <div className="absolute inset-0 flex flex-col items-start justify-center max-w-7xl mx-auto px-12">
                    <div className="bg-white/10 backdrop-blur text-white text-[10px] font-black px-4 py-1.5 rounded-full mb-6 tracking-[0.2em] uppercase">
                        San-Tama Features
                    </div>
                    <h2 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 leading-[1.15]">
                        三多摩を知る、<br />三多摩を楽しむ。
                    </h2>
                    <p className="text-lg text-white/90 font-medium max-w-2xl leading-relaxed">
                        エリア特集から安全情報まで、三多摩エリアの魅力を多角的にご紹介します。
                    </p>
                </div>
            </div>

            {/* Area Features Section */}
            <section className="mb-20">
                <div
                    ref={registerElement}
                    data-animation-id="area-features-title"
                    className={`mb-12 transition-all duration-1000 ${visibleElements.has('area-features-title')
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-8'
                        }`}
                >
                    <div className="text-2xl font-black text-stone-800 uppercase tracking-[0.15em] mb-4">
                        Area Features / エリア特集
                    </div>
                    <h3 className="text-4xl font-serif font-bold text-stone-900 mb-4">
                        三多摩主要エリア紹介
                    </h3>
                    <p className="text-stone-600 leading-relaxed max-w-3xl">
                        それぞれ個性豊かな三多摩エリア。各地域の特徴と魅力をご紹介します。
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {areaFeatures.map((area, index) => (
                        <div
                            key={area.id}
                            ref={registerElement}
                            data-animation-id={`area-card-${area.id}`}
                            onClick={() => onViewDetail(area.slug)}
                            className={`group bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-stone-100 hover:shadow-2xl transition-all duration-700 cursor-pointer ${visibleElements.has(`area-card-${area.id}`)
                                ? 'opacity-100 translate-y-0'
                                : 'opacity-0 translate-y-12'
                                }`}
                            style={{
                                transitionDelay: visibleElements.has(`area-card-${area.id}`)
                                    ? `${index * 150}ms`
                                    : '0ms'
                            }}
                        >
                            <div className="aspect-[16/10] overflow-hidden relative">
                                <img
                                    src={area.imageUrl}
                                    alt={area.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                <div className="absolute bottom-4 left-4 right-4">
                                    <h4 className="text-white font-serif font-bold text-2xl mb-2">{area.title}</h4>
                                </div>
                            </div>
                            <div className="p-6">
                                <p className="text-stone-600 leading-relaxed mb-4">{area.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {area.tags.map((tag, idx) => (
                                        <span
                                            key={idx}
                                            className="text-[9px] font-black uppercase tracking-widest px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Recommended Spots Section */}
            <section className="mb-20">
                <div
                    ref={registerElement}
                    data-animation-id="spots-title"
                    className={`mb-12 transition-all duration-1000 ${visibleElements.has('spots-title')
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-8'
                        }`}
                >
                    <div className="text-2xl font-black text-stone-800 uppercase tracking-[0.15em] mb-4">
                        Recommended Spots / スポット紹介
                    </div>
                    <h3 className="text-4xl font-serif font-bold text-stone-900 mb-4">
                        三多摩のおすすめスポット
                    </h3>
                    <p className="text-stone-600 leading-relaxed max-w-3xl">
                        自然、文化、エンターテインメント。三多摩エリアの魅力的なスポットをご案内します。
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                        {
                            id: 1,
                            name: '国営昭和記念公園',
                            description: '四季折々の花々が楽しめる広大な国営公園。サイクリングやバーベキューも楽しめます。',
                            features: ['自然', 'イベント', 'アウトドア'],
                            access: '立川駅 北口 徒歩10分',
                            imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/ea/2018_Showa_Memorial_Park_01.jpg'
                        },
                        {
                            id: 2,
                            name: '高尾山',
                            description: '都心からアクセス抜群の霊山。初心者から上級者まで楽しめる登山コースと温泉が魅力。',
                            features: ['登山', '温泉', 'グルメ'],
                            access: '高尾山口駅 直結',
                            imageUrl: 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTRI3pQ6z2oQ42x9qUDxkTQ7GW7_ykzDBtVkyLjOemKXnd2zI9vJxrJrqrTVeL8iXOQehYobwkj8REJ8LpGQqi0UIc&s=19'
                        },
                        {
                            id: 3,
                            name: 'サンリオピューロランド',
                            description: 'ハローキティをはじめとするサンリオキャラクターに会える屋内型テーマパーク。',
                            features: ['テーマパーク', '屋内', 'キャラクター'],
                            access: '多摩センター駅 徒歩5分',
                            imageUrl: 'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSx7wm7swDtwh_1o9CoGsK1sHA-C1nmgS1tlpa8y3uEUJrRv5NrKGCJfXXmVvea6cETkYCb2JAoT_p4PBrW429UbuLaL4b5WcXRcRx311zviL5Ef746zsuETrOLl6z_B5KT0D7B_=w810-h468-n-k-no'
                        }
                    ].map((spot, index) => (
                        <div
                            key={spot.id}
                            ref={registerElement}
                            data-animation-id={`spot-card-${spot.id}`}
                            onClick={() => onViewSpot && onViewSpot(spot.id, spot.name)}
                            className={`bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-stone-100 hover:shadow-2xl transition-all duration-700 group cursor-pointer ${visibleElements.has(`spot-card-${spot.id}`)
                                ? 'opacity-100 translate-y-0'
                                : 'opacity-0 translate-y-12'
                                }`}
                            style={{
                                transitionDelay: visibleElements.has(`spot-card-${spot.id}`)
                                    ? `${index * 150}ms`
                                    : '0ms'
                            }}
                        >
                            <div className="h-48 overflow-hidden relative">
                                <img
                                    src={spot.imageUrl}
                                    alt={spot.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                                <div className="absolute bottom-4 left-6">
                                    <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center mb-2">
                                        <i className="fas fa-map-marker-alt text-white"></i>
                                    </div>
                                    <h4 className="text-xl font-serif font-bold text-white shadow-sm">{spot.name}</h4>
                                </div>
                            </div>

                            <div className="p-8">
                                <p className="text-stone-600 mb-6 leading-relaxed text-sm h-12 line-clamp-2">{spot.description}</p>
                                <div className="mb-4">
                                    <div className="space-y-2">
                                        {spot.features.map((feature, idx) => (
                                            <div key={idx} className="inline-block mr-2 mb-2">
                                                <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-bold rounded-full">
                                                    {feature}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="pt-4 border-t border-indigo-50 flex items-center gap-2">
                                    <i className="fas fa-location-arrow text-indigo-400 text-xs"></i>
                                    <div className="text-xs text-stone-500 font-bold">{spot.access}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Safety Information Section */}
            <section className="mb-20">
                <div
                    ref={registerElement}
                    data-animation-id="safety-title"
                    className={`mb-12 transition-all duration-1000 ${visibleElements.has('safety-title')
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-8'
                        }`}
                >
                    <div className="text-2xl font-black text-stone-800 uppercase tracking-[0.15em] mb-4">
                        Safety Information / 安全情報
                    </div>
                    <h3 className="text-4xl font-serif font-bold text-stone-900 mb-4">
                        安全・安心な滞在のために
                    </h3>
                    <p className="text-stone-600 leading-relaxed max-w-3xl">
                        三多摩エリアを安全に楽しむための重要な情報をお届けします。
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {safetyInfo.map((info: any, index: number) => (
                        <div
                            key={info.id}
                            ref={registerElement}
                            data-animation-id={`safety-card-${info.id}`}
                            className={`p-8 rounded-[2.5rem] border-2 transition-all duration-700 ${info.level === 'important'
                                ? 'bg-rose-50 border-rose-200'
                                : info.level === 'warning'
                                    ? 'bg-amber-50 border-amber-200'
                                    : 'bg-stone-50 border-stone-200'
                                } ${visibleElements.has(`safety-card-${info.id}`)
                                    ? 'opacity-100 translate-y-0'
                                    : 'opacity-0 translate-y-12'
                                }`}
                            style={{
                                transitionDelay: visibleElements.has(`safety-card-${info.id}`)
                                    ? `${index * 150}ms`
                                    : '0ms'
                            }}
                        >
                            <div
                                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${info.level === 'important'
                                    ? 'bg-rose-500'
                                    : info.level === 'warning'
                                        ? 'bg-amber-500'
                                        : 'bg-indigo-500'
                                    } shadow-lg`}
                            >
                                <i className={`${info.icon} text-white text-xl`}></i>
                            </div>
                            <h4 className="text-xl font-bold text-stone-900 mb-3">{info.title}</h4>
                            <p className="text-stone-600 leading-relaxed mb-4">{info.content}</p>

                            {/* Links */}
                            {info.links && info.links.length > 0 && (
                                <div className="mt-6 space-y-2">
                                    {info.links.map((link: any, idx: number) => (
                                        <a
                                            key={idx}
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                                        >
                                            <i className="fas fa-external-link-alt text-xs"></i>
                                            {link.label}
                                        </a>
                                    ))}
                                </div>
                            )}

                            {/* Details (for train times, etc.) */}
                            {info.details && info.details.length > 0 && (
                                <div className="mt-6 space-y-3">
                                    {info.details.map((detail: any, idx: number) => (
                                        <div key={idx} className="flex items-start gap-3 text-sm">
                                            <i className="fas fa-clock text-indigo-500 mt-1"></i>
                                            <div>
                                                <div className="font-bold text-stone-800">{detail.label}</div>
                                                <div className="text-stone-600">{detail.time}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Emergency Contacts */}
                            {info.contacts && info.contacts.length > 0 && (
                                <div className="mt-6 space-y-3">
                                    {info.contacts.map((contact: any, idx: number) => (
                                        <div key={idx} className="flex items-center justify-between p-3 bg-white rounded-xl border border-rose-200">
                                            <span className="text-sm font-bold text-stone-800">{contact.label}</span>
                                            <span className="text-lg font-black text-rose-600">{contact.number}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            {/* Columns Section */}
            <section>
                <div
                    ref={registerElement}
                    data-animation-id="columns-title"
                    className={`mb-12 transition-all duration-1000 ${visibleElements.has('columns-title')
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-8'
                        }`}
                >
                    <div className="text-2xl font-black text-stone-800 uppercase tracking-[0.15em] mb-4">
                        Columns / コラム
                    </div>
                    <h3 className="text-4xl font-serif font-bold text-stone-900 mb-4">
                        編集部が伝える三多摩の今
                    </h3>
                    <p className="text-stone-600 leading-relaxed max-w-3xl">
                        地域の魅力や文化、ビジネスなど、多角的な視点から三多摩エリアを深掘りします。
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {columns.map((column, index) => (
                        <div
                            key={column.id}
                            ref={registerElement}
                            data-animation-id={`column-card-${column.id}`}
                            onClick={() => onViewColumn && onViewColumn(column.id, column.title)}
                            className={`group bg-white rounded-[3rem] overflow-hidden shadow-sm border border-stone-100 hover:shadow-2xl transition-all duration-700 cursor-pointer ${visibleElements.has(`column-card-${column.id}`)
                                ? 'opacity-100 translate-y-0'
                                : 'opacity-0 translate-y-12'
                                }`}
                            style={{
                                transitionDelay: visibleElements.has(`column-card-${column.id}`)
                                    ? `${index * 150}ms`
                                    : '0ms'
                            }}
                        >
                            <div className="aspect-[16/9] overflow-hidden">
                                <img
                                    src={column.imageUrl}
                                    alt={column.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                            <div className="p-8">
                                <div className="flex items-center gap-3 mb-4 text-[10px] font-black text-stone-400 uppercase tracking-widest">
                                    <span>{column.date}</span>
                                    <span className="w-1 h-1 bg-stone-300 rounded-full"></span>
                                    <span>{column.author}</span>
                                </div>
                                <h4 className="text-2xl font-serif font-bold text-stone-900 mb-4 group-hover:text-indigo-600 transition-colors">
                                    {column.title}
                                </h4>
                                <p className="text-stone-600 leading-relaxed mb-6">{column.excerpt}</p>
                                <div className="flex items-center gap-2 text-[11px] font-black text-indigo-600 uppercase tracking-widest">
                                    続きを読む
                                    <i className="fas fa-arrow-right"></i>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};
