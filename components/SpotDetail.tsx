import React from 'react';

interface SpotDetailProps {
    spotId: number;
    spotName: string;
    onBack: () => void;
}

// スポット情報の詳細データ
const spotData: Record<number, {
    id: number;
    name: string;
    description: string;
    fullDescription: string;
    features: string[];
    access: string;
    imageUrl: string;
    hours: string;
    admission: string;
    website?: string;
    address: string;
    highlights: {
        title: string;
        content: string;
        icon: string;
    }[];
}> = {
    1: {
        id: 1,
        name: '国営昭和記念公園',
        description: '四季折々の花々が楽しめる広大な国営公園。',
        fullDescription: '東京都立川市と昭島市にまたがる国営公園。約180ヘクタールの広大な敷地に、四季折々の花々が咲き誇ります。サイクリングコース、バーベキューエリア、プール、日本庭園など、多彩な施設が揃っています。春のチューリップ、秋のコスモスは特に人気で、多くの観光客が訪れます。',
        features: ['自然', 'イベント', 'アウトドア', '家族向け', '写真撮影'],
        access: '立川駅 北口 徒歩10分',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/ea/2018_Showa_Memorial_Park_01.jpg',
        hours: '9:30〜17:00（季節により変動）',
        admission: '大人 450円 / 中学生以下 無料',
        website: 'https://www.showakinen-koen.jp/',
        address: '東京都立川市緑町3173',
        highlights: [
            {
                title: '四季の花々',
                content: '春はチューリップやサクラ、夏はヒマワリ、秋はコスモス、冬はイルミネーションと、一年を通じて美しい景色が楽しめます。',
                icon: 'fas fa-flower'
            },
            {
                title: 'サイクリング',
                content: '園内には14kmのサイクリングコースがあり、レンタサイクルも利用可能。自然の中を爽快に走ることができます。',
                icon: 'fas fa-bicycle'
            },
            {
                title: 'バーベキュー',
                content: '手ぶらでバーベキューが楽しめる施設も完備。家族や友人との楽しい時間を過ごせます。',
                icon: 'fas fa-fire'
            }
        ]
    },
    2: {
        id: 2,
        name: '高尾山',
        description: '都心からアクセス抜群の霊山。',
        fullDescription: '標高599mの山で、都心から約1時間でアクセス可能。ケーブルカーやリフトもあり、初心者から上級者まで楽しめる複数の登山コースが整備されています。山頂からは富士山や丹沢の山々を望むことができ、薬王院では精進料理も味わえます。',
        features: ['登山', '温泉', 'グルメ', '絶景', 'パワースポット'],
        access: '高尾山口駅 直結',
        imageUrl: 'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTRI3pQ6z2oQ42x9qUDxkTQ7GW7_ykzDBtVkyLjOemKXnd2zI9vJxrJrqrTVeL8iXOQehYobwkj8REJ8LpGQqi0UIc&s=19',
        hours: '24時間（ケーブルカーは8:00〜18:00頃）',
        admission: '無料（ケーブルカー・リフトは有料）',
        website: 'https://www.takaotozan.co.jp/',
        address: '東京都八王子市高尾町',
        highlights: [
            {
                title: '登山コース',
                content: '初心者向けの1号路から上級者向けの6号路まで、レベルに合わせたコースが選べます。四季折々の自然を楽しみながら登山できます。',
                icon: 'fas fa-mountain'
            },
            {
                title: '薬王院',
                content: '高尾山の中腹にある真言宗の寺院。天狗信仰で知られ、パワースポットとしても人気。精進料理も楽しめます。',
                icon: 'fas fa-torii-gate'
            },
            {
                title: '温泉',
                content: '登山後は麓の温泉でリラックス。高尾山口駅近くには日帰り温泉施設「京王高尾山温泉 極楽湯」があります。',
                icon: 'fas fa-hot-tub'
            }
        ]
    },
    3: {
        id: 3,
        name: 'サンリオピューロランド',
        description: 'ハローキティをはじめとするサンリオキャラクターに会える屋内型テーマパーク。',
        fullDescription: '東京都多摩市にある屋内型テーマパーク。ハローキティ、マイメロディ、シナモロールなど、人気のサンリオキャラクターに会えます。ライブショー、パレード、アトラクション、限定グッズなど、サンリオファンにはたまらない体験が満載。雨の日でも楽しめるのが魅力です。',
        features: ['テーマパーク', '屋内', 'キャラクター', 'ショー', 'ファミリー'],
        access: '多摩センター駅 徒歩5分',
        imageUrl: 'https://lh3.googleusercontent.com/gps-cs-s/AG0ilSx7wm7swDtwh_1o9CoGsK1sHA-C1nmgS1tlpa8y3uEUJrRv5NrKGCJfXXmVvea6cETkYCb2JAoT_p4PBrW429UbuLaL4b5WcXRcRx311zviL5Ef746zsuETrOLl6z_B5KT0D7B_=w810-h468-n-k-no',
        hours: '平日 10:00〜17:00 / 休日 9:00〜18:00（変動あり）',
        admission: '大人 3,900円〜 / 小人 2,900円〜（変動あり）',
        website: 'https://www.puroland.jp/',
        address: '東京都多摩市落合1-31',
        highlights: [
            {
                title: 'キャラクターグリーティング',
                content: 'ハローキティやマイメロディなど、人気キャラクターに直接会って写真撮影ができます。',
                icon: 'fas fa-camera'
            },
            {
                title: 'ミュージカルショー',
                content: '本格的なミュージカルショーやパレードを毎日開催。クオリティの高いパフォーマンスが楽しめます。',
                icon: 'fas fa-theater-masks'
            },
            {
                title: '限定グッズ',
                content: 'ピューロランド限定のグッズやお菓子が多数。お土産選びも楽しみの一つです。',
                icon: 'fas fa-gift'
            }
        ]
    }
};

export const SpotDetail: React.FC<SpotDetailProps> = ({ spotId, spotName, onBack }) => {
    const spot = spotData[spotId];

    if (!spot) {
        return (
            <div className="text-center py-20">
                <p className="text-stone-400 mb-6">スポット情報が見つかりません</p>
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
        <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
            {/* Header */}
            <div className="mb-12">
                <button
                    onClick={onBack}
                    className="group flex items-center gap-2 text-stone-400 hover:text-white transition-colors mb-6"
                >
                    <i className="fas fa-arrow-left"></i>
                    <span className="font-bold text-sm">スポット一覧に戻る</span>
                </button>
            </div>

            {/* Hero Image */}
            <div className="relative h-[500px] overflow-hidden rounded-[3rem] mb-12 shadow-2xl">
                <img
                    src={spot.imageUrl}
                    alt={spot.name}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-12">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                            <i className="fas fa-map-marker-alt text-white"></i>
                        </div>
                        <span className="text-white/80 text-sm font-bold">San-Tama Spot</span>
                    </div>
                    <h1 className="text-5xl font-serif font-bold text-white mb-4">{spot.name}</h1>
                    <p className="text-xl text-white/90 max-w-3xl">{spot.description}</p>
                </div>
            </div>

            {/* Basic Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                <div className="bg-stone-900/50 backdrop-blur border border-white/10 rounded-[2rem] p-8">
                    <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center mb-4">
                        <i className="fas fa-clock text-indigo-400 text-xl"></i>
                    </div>
                    <h3 className="text-sm font-black text-stone-400 uppercase tracking-widest mb-2">営業時間</h3>
                    <p className="text-white font-bold">{spot.hours}</p>
                </div>
                <div className="bg-stone-900/50 backdrop-blur border border-white/10 rounded-[2rem] p-8">
                    <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-4">
                        <i className="fas fa-ticket-alt text-emerald-400 text-xl"></i>
                    </div>
                    <h3 className="text-sm font-black text-stone-400 uppercase tracking-widest mb-2">入場料</h3>
                    <p className="text-white font-bold">{spot.admission}</p>
                </div>
                <div className="bg-stone-900/50 backdrop-blur border border-white/10 rounded-[2rem] p-8">
                    <div className="w-12 h-12 bg-rose-500/20 rounded-xl flex items-center justify-center mb-4">
                        <i className="fas fa-location-arrow text-rose-400 text-xl"></i>
                    </div>
                    <h3 className="text-sm font-black text-stone-400 uppercase tracking-widest mb-2">アクセス</h3>
                    <p className="text-white font-bold">{spot.access}</p>
                </div>
            </div>

            {/* Description */}
            <section className="mb-16">
                <h2 className="text-3xl font-serif font-bold text-white mb-6">スポットについて</h2>
                <div className="bg-stone-900/30 backdrop-blur border border-white/10 rounded-[2.5rem] p-10">
                    <p className="text-stone-300 leading-relaxed text-lg">{spot.fullDescription}</p>
                </div>
            </section>

            {/* Highlights */}
            <section className="mb-16">
                <h2 className="text-3xl font-serif font-bold text-white mb-6">見どころ</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {spot.highlights.map((highlight, idx) => (
                        <div
                            key={idx}
                            className="bg-stone-900/40 backdrop-blur border border-white/10 rounded-[2.5rem] p-8 hover:bg-stone-900/60 transition-all"
                        >
                            <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-900/50">
                                <i className={`${highlight.icon} text-white text-2xl`}></i>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{highlight.title}</h3>
                            <p className="text-stone-400 leading-relaxed">{highlight.content}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Features Tags */}
            <section className="mb-16">
                <h2 className="text-3xl font-serif font-bold text-white mb-6">特徴</h2>
                <div className="flex flex-wrap gap-3">
                    {spot.features.map((feature, idx) => (
                        <span
                            key={idx}
                            className="px-6 py-3 bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 rounded-full font-bold text-sm"
                        >
                            {feature}
                        </span>
                    ))}
                </div>
            </section>

            {/* Access Info */}
            <section className="mb-16">
                <h2 className="text-3xl font-serif font-bold text-white mb-6">アクセス情報</h2>
                <div className="bg-stone-900/40 backdrop-blur border border-white/10 rounded-[2.5rem] p-10">
                    <div className="flex items-start gap-4 mb-6">
                        <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
                            <i className="fas fa-map-marker-alt text-white text-xl"></i>
                        </div>
                        <div>
                            <h3 className="text-sm font-black text-stone-400 uppercase tracking-widest mb-2">住所</h3>
                            <p className="text-white font-bold text-lg">{spot.address}</p>
                        </div>
                    </div>
                    {spot.website && (
                        <a
                            href={spot.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white rounded-full font-bold hover:bg-indigo-500 transition-all"
                        >
                            <i className="fas fa-globe"></i>
                            公式サイトを見る
                            <i className="fas fa-external-link-alt text-xs"></i>
                        </a>
                    )}
                </div>
            </section>

            {/* Back Button */}
            <div className="text-center">
                <button
                    onClick={onBack}
                    className="px-12 py-4 bg-stone-800 text-white rounded-full font-bold hover:bg-stone-700 transition-all inline-flex items-center gap-3"
                >
                    <i className="fas fa-arrow-left"></i>
                    スポット一覧に戻る
                </button>
            </div>
        </div>
    );
};
