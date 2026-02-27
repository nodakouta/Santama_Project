
import { Store, StorePlan, Blog, Cast, Coupon } from '../types';

export const mockStores: Store[] = [
  {
    id: 's1',
    name: '立川ガーデンラウンジ',
    genre: 'ラウンジ',
    area: '立川',
    address: '東京都立川市曙町2-1-1',
    phone: '042-526-8888',
    email: 'info@tachikawa-garden.example.com',
    officialUrl: 'https://example.com/tachikawa-garden',
    businessHours: {
      open: '19:00 - 01:00',
      reception: '18:00 - 00:00'
    },
    pricing: [
      { category: 'SET', label: '基本料金 (60分)', price: '¥8,000' },
      { category: 'NOMINATION', label: '本指名料', price: '¥2,000' },
      { category: 'OPTION', label: 'シャンパン各種', price: '¥15,000〜' }
    ],
    plan: StorePlan.PREMIUM_PLUS,
    rating: 4.8,
    reviewCount: 124,
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop',
    tags: ['高級感', '駅チカ', '個室あり'],
    description: '立川駅から徒歩3分。都会の喧騒を忘れる、洗練された大人のための社交場。',
    castCount: 15,
    nearbyFacilities: [
      { id: 'nf1', name: '立川駅 北口', category: 'station', distance: '徒歩3分', mapUrl: 'https://maps.google.com' },
      { id: 'nf2', name: '三井のリパーク 立川曙町', category: 'parking', distance: '徒歩1分', mapUrl: 'https://maps.google.com' },
      { id: 'nf3', name: 'セブンイレブン 立川駅前店', category: 'convenience', distance: '徒歩2分', mapUrl: 'https://maps.google.com' },
      { id: 'nf4', name: 'ホテルエミシア東京立川', category: 'hotel', distance: '徒歩5分', mapUrl: 'https://maps.google.com' }
    ],
    shop_name: ''
  },
  {
    id: 's2',
    name: '八王子 暁月',
    genre: '和風ダイニング',
    area: '八王子',
    address: '東京都八王子市旭町5-1',
    phone: '042-622-3456',
    email: 'reservation@akatsuki-hachioji.example.com',
    officialUrl: 'https://example.com/hachioji-akatsuki',
    businessHours: {
      open: '18:00 - 23:00',
      reception: '17:30 - 22:30'
    },
    pricing: [
      { category: 'COURSE', label: '旬の会席コース', price: '¥12,000' },
      { category: 'DRINK', label: '地酒飲み比べ', price: '¥3,500' }
    ],
    plan: StorePlan.PREMIUM,
    rating: 4.5,
    reviewCount: 89,
    imageUrl: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?q=80&w=800&auto=format&fit=crop',
    tags: ['和モダン', '隠れ家', '接待'],
    description: '伝統的な和のデザインと現代的なサービスが融合した、心安らぐ美食の空間。',
    castCount: 0,
    nearbyFacilities: [
      { id: 'nf5', name: '八王子駅', category: 'station', distance: '徒歩4分', mapUrl: 'https://maps.google.com' },
      { id: 'nf6', name: 'タイムズ八王子第10', category: 'parking', distance: '徒歩2分', mapUrl: 'https://maps.google.com' }
    ],
    shop_name: ''
  },
  {
    id: 's4',
    name: '八王子 Blue Moon',
    genre: 'ガールズバー',
    area: '八王子',
    address: '東京都八王子市三崎町4-X-X',
    phone: '042-645-7890',
    email: 'contact@bluemoon-hachioji.example.com',
    officialUrl: 'https://example.com/hachioji-bluemoon',
    businessHours: {
      open: '20:00 - 05:00',
      reception: '19:30 - 04:00'
    },
    pricing: [
      { category: 'SET', label: '飲み放題 (40分)', price: '¥3,000' },
      { category: 'DRINK', label: 'キャストドリンク', price: '¥1,000' },
      { category: 'OPTION', label: 'カラオケ歌い放題', price: '¥500' }
    ],
    plan: StorePlan.STANDARD, // スタンダードプランの例
    rating: 4.2,
    reviewCount: 45,
    imageUrl: 'https://images.unsplash.com/photo-1574096079513-d8259312b785?q=80&w=800&auto=format&fit=crop',
    tags: ['飲み放題あり', 'カラオケ', '朝まで営業'],
    description: '八王子駅から徒歩2分！アットホームな雰囲気で、お一人様でもグループでも朝まで楽しく盛り上がれるお店です。',
    castCount: 8,
    nearbyFacilities: [
      { id: 'nf9', name: 'JR八王子駅 南口', category: 'station', distance: '徒歩2分', mapUrl: 'https://maps.google.com' },
      { id: 'nf10', name: 'ドン・キホーテ 八王子駅前店', category: 'convenience', distance: '徒歩3分', mapUrl: 'https://maps.google.com' }
    ],
    shop_name: ''
  },
  {
    id: 's11',
    name: '立川 プレシャスリゾート',
    genre: 'メンズエステ',
    area: '立川',
    address: '東京都立川市錦町1-X-X',
    phone: '042-548-1234',
    email: 'booking@precious-tachikawa.example.com',
    officialUrl: 'https://example.com/tachikawa-precious',
    businessHours: {
      open: '11:00 - 04:00',
      reception: '10:30 - 03:00'
    },
    pricing: [
      { category: 'COURSE', label: 'アロマヒーリング (90分)', price: '¥14,000' },
      { category: 'COURSE', label: 'プレミアムコース (120分)', price: '¥18,000' },
      { category: 'OPTION', label: '延長 (30分)', price: '¥5,000' }
    ],
    plan: StorePlan.PREMIUM_PLUS,
    rating: 4.7,
    reviewCount: 156,
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop',
    tags: ['完全個室', 'シャワー完備', 'セラピスト厳選'],
    description: '五感を癒す究極のリラクゼーション。洗練されたセラピストによる、プライベートなひとときを。',
    castCount: 20,
    nearbyFacilities: [
      { id: 'nf7', name: '立川南口駐車場', category: 'parking', distance: '徒歩2分', mapUrl: 'https://maps.google.com' },
      { id: 'nf8', name: 'ローソン 立川錦町一丁目店', category: 'convenience', distance: '徒歩1分', mapUrl: 'https://maps.google.com' }
    ],
    shop_name: ''
  }
];

export const mockCasts: Cast[] = [
  { id: 'c1', storeId: 's1', name: 'Miyabi', imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&h=400&auto=format&fit=crop', order: 1 },
  { id: 'c2', storeId: 's1', name: 'Rei', imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&h=400&auto=format&fit=crop', order: 2 },
  { id: 'c3', storeId: 's1', name: 'Hana', imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&h=400&auto=format&fit=crop', order: 3 },
  { id: 'c4', storeId: 's1', name: 'Yui', imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=300&h=400&auto=format&fit=crop', order: 4 },
  { id: 'c5', storeId: 's4', name: 'Sara', imageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=300&h=400&auto=format&fit=crop', order: 5 },
  { id: 'c6', storeId: 's4', name: 'Luna', imageUrl: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=300&h=400&auto=format&fit=crop', order: 6 }
];

export const mockCoupons: Coupon[] = [
  { id: 'cp1', storeId: 's1', title: '初回来店限定特典', discount: 'セット料金 ¥2,000 OFF', condition: '初回ご来店のお客様限定。入店時に提示', expiry: '2025-05-31', isActive: true },
  { id: 'cp2', storeId: 's1', title: 'ペア割キャンペーン', discount: '指名料1名分サービス', condition: '2名様以上でのご来店時に適用', expiry: '2025-06-30', isActive: true },
  { id: 'cp3', storeId: 's1', title: '【平日限定】リフレッシュ割', discount: 'アロマコース 15% OFF', condition: '平日の11:00〜16:00開始の予約限定', expiry: '2025-12-31', isActive: false },
  {
    id: 'cp4',
    storeId: 's4',
    title: '【Web限定】ご新規様優待',
    discount: '初回セット 1,000円OFF',
    condition: '「Webを見た」とスタッフにお伝えください',
    expiry: '2025-08-31',
    isActive: true
  }
];

export const mockBlogs: Blog[] = [
  {
    id: 'b1',
    storeId: 's1',
    title: '新しい季節、特別な一杯とともに。',
    summary: '季節限定のカクテル「Sakura Blush」がスタートしました。夜桜を眺めながらゆったりとした時間を。',
    content: '長い冬が明け、立川の街にも春の訪れが聞こえてきました。当店では本日より、春の限定メニューをご用意しております...',
    imageUrl: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800',
    createdAt: '2025-03-25',
    viewCount: 1250,
    isFeatured: true
  },
  {
    id: 'b2',
    storeId: 's1',
    title: '【Journal】おもてなしの舞台裏',
    summary: '私たちが大切にしている「一期一会」の精神について。スタッフ教育の現場からお届けします。',
    content: '「いらっしゃいませ」の一言に込める思い。それは、お客様のその日の気分に寄り添うということ...',
    imageUrl: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=800',
    createdAt: '2025-03-20',
    viewCount: 840
  },
  {
    id: 'b3',
    storeId: 's1',
    title: '週末のピアノ演奏会のご案内',
    summary: '今週末、若手ピアニストによるライブ演奏を行います。優雅な旋律とともに、最高級のシャンパンを。',
    content: '心地よいジャズピアノの音色が、ラウンジを包み込みます。特別な予約なしで、どなたでもお楽しみいただけます...',
    imageUrl: 'https://images.unsplash.com/photo-1520529611473-d58ff3f47a3e?q=80&w=800',
    createdAt: '2025-03-15',
    viewCount: 520
  },
  {
    id: 'b4',
    storeId: 's11',
    title: 'アロマの香りで自律神経を整える',
    summary: '新生活の疲れを癒す、当店おすすめのアロマオイルを3つご紹介します。',
    content: '春は環境の変化が多く、知らず知らずのうちにストレスが溜まりやすい時期です...',
    imageUrl: 'https://images.unsplash.com/photo-1602928321679-560bb453f190?q=80&w=800',
    createdAt: '2025-03-22',
    viewCount: 960,
    isFeatured: true
  },
  {
    id: 'b5',
    storeId: 's4',
    title: 'ついにカラオケ最新機種導入！',
    summary: 'お待たせしました！店内のカラオケが最新機種にアップデートされました。高得点を出した方には特典も！？',
    content: '皆さんこんばんは！Blue Moonです。今日は嬉しいお知らせがあります。かねてよりご要望の多かった...',
    imageUrl: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=800',
    createdAt: '2025-03-28',
    viewCount: 320,
    isFeatured: false
  }
];
