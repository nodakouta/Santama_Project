import { supabase } from '../services/supabase';

// ジャンルに応じた画像URL
const imagesByGenre: { [key: string]: string[] } = {
    // エステ・リラクゼーション系
    'エステ': [
        'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800',
        'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800',
        'https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=800',
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800',
        'https://images.unsplash.com/photo-1596178060810-904f3c0e57e5?q=80&w=800',
        'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=800',
    ],

    // ラウンジ・バー系
    'ラウンジ': [
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800',
        'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?q=80&w=800',
        'https://images.unsplash.com/photo-1574096079513-d8259312b785?q=80&w=800',
        'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800',
        'https://images.unsplash.com/photo-1569949381669-ecf31ae8e613?q=80&w=800',
    ],

    // ガールズバー系
    'ガールズバー': [
        'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800',
        'https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=800',
        'https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=800',
        'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=800',
        'https://images.unsplash.com/photo-1575444758702-4a6b9222336e?q=80&w=800',
        'https://images.unsplash.com/photo-1560963689-b5682b6440f8?q=80&w=800',
    ],

    // ダイニング・レストラン系
    '和風ダイニング': [
        'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?q=80&w=800',
        'https://images.unsplash.com/photo-1579027989536-b7b1f875659b?q=80&w=800',
        'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800',
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800',
        'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800',
        'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800',
    ],

    // メンズエステ系
    'メンズエステ': [
        'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=800',
        'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?q=80&w=800',
        'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800',
        'https://images.unsplash.com/photo-1552693673-1bf958298935?q=80&w=800',
        'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800',
        'https://images.unsplash.com/photo-1599447332310-458bc5f846e5?q=80&w=800',
    ],

    // ホテヘル・デリヘル系
    'ホテヘル': [
        'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=800',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800',
        'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=800',
        'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=800',
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800',
        'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=800',
    ],

    'デリヘル': [
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800',
        'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=800',
        'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800',
        'https://images.unsplash.com/photo-1631049035182-249067d7618e?q=80&w=800',
        'https://images.unsplash.com/photo-1556912167-f556f1f39fdf?q=80&w=800',
        'https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=800',
    ],

    // その他・デフォルト
    'default': [
        'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800',
        'https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=800',
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800',
        'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=800',
        'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800',
        'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=800',
    ]
};

// ジャンルから適切な画像カテゴリを判定
function getImageCategory(genre: string): string {
    // 完全一致を優先
    if (imagesByGenre[genre]) {
        return genre;
    }

    // 部分一致で判定
    if (genre.includes('エステ')) return 'メンズエステ';
    if (genre.includes('ラウンジ')) return 'ラウンジ';
    if (genre.includes('バー')) return 'ガールズバー';
    if (genre.includes('ダイニング') || genre.includes('レストラン')) return '和風ダイニング';
    if (genre.includes('ホテヘル')) return 'ホテヘル';
    if (genre.includes('デリヘル')) return 'デリヘル';

    return 'default';
}

// ランダムな画像URLを取得
function getRandomImageUrl(genre: string): string {
    const category = getImageCategory(genre);
    const images = imagesByGenre[category] || imagesByGenre.default;
    const randomIndex = Math.floor(Math.random() * images.length);
    return images[randomIndex];
}

async function updateStoreImages() {
    console.log('🖼️  店舗画像のバリエーションを追加開始...\n');

    // すべての店舗を取得
    const { data: stores, error: fetchError } = await supabase
        .from('sex_shop')
        .select('*')
        .order('created_at', { ascending: false });

    if (fetchError) {
        console.error('❌ 店舗の取得に失敗:', fetchError);
        return;
    }

    if (!stores || stores.length === 0) {
        console.log('⚠️ 更新対象の店舗が見つかりませんでした');
        return;
    }

    console.log(`🎨 ${stores.length}件の店舗画像を更新します\n`);

    let successCount = 0;
    let errorCount = 0;

    for (const store of stores) {
        const imageUrl = getRandomImageUrl(store.genre || 'default');

        const { error: updateError } = await supabase
            .from('sex_shop')
            .update({ imageUrl: imageUrl })
            .eq('id', store.id);

        if (updateError) {
            console.error(`❌ ID ${store.id} の更新に失敗:`, updateError);
            errorCount++;
        } else {
            console.log(`✅ ${store.name} (${store.genre})`);
            console.log(`   画像URL更新完了`);
            successCount++;
        }

        // API制限を避けるため少し待機
        await new Promise(resolve => setTimeout(resolve, 100));
    }

    console.log('\n📊 更新結果:');
    console.log(`  成功: ${successCount}件`);
    console.log(`  失敗: ${errorCount}件`);
    console.log('\n✨ 画像バリエーション追加完了！');
}

// 実行
updateStoreImages().catch(console.error);
