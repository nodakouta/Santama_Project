import { supabase } from '../services/supabase';

// タイトルのカテゴリーに応じた画像URL
const imagesByCategory: { [key: string]: string[] } = {
    // イベント・パーティー系
    event: [
        'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800',
        'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=800',
        'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=800',
        'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=800',
        'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=800'
    ],

    // 食事・ドリンク系
    food: [
        'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800',
        'https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=800',
        'https://images.unsplash.com/photo-1575444758702-4a6b9222336e?q=80&w=800',
        'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=800',
        'https://images.unsplash.com/photo-1560963689-b5682b6440f8?q=80&w=800'
    ],

    // 音楽・エンターテイメント系
    music: [
        'https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=800',
        'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?q=80&w=800',
        'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?q=80&w=800',
        'https://images.unsplash.com/photo-1520529611473-d58ff3f47a3e?q=80&w=800',
        'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=800'
    ],

    // リラックス・スパ系
    relax: [
        'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800',
        'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800',
        'https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=800',
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800',
        'https://images.unsplash.com/photo-1596178060810-904f3c0e57e5?q=80&w=800'
    ],

    // ラウンジ・バー系
    lounge: [
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800',
        'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?q=80&w=800',
        'https://images.unsplash.com/photo-1574096079513-d8259312b785?q=80&w=800',
        'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800'
    ],

    // スタッフ・人物系
    staff: [
        'https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=800',
        'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=800',
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800',
        'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=800',
        'https://images.unsplash.com/photo-1573496774426-fe3db3dd1731?q=80&w=800'
    ],

    // インテリア・空間系
    interior: [
        'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=800',
        'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=800',
        'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?q=80&w=800',
        'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800',
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800'
    ],

    // 季節・自然系
    seasonal: [
        'https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=800',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800',
        'https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=800',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800',
        'https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=800'
    ]
};

// タイトルからカテゴリーを判定
function getCategoryFromTitle(title: string): string {
    if (title.includes('カラオケ') || title.includes('ピアノ') || title.includes('演奏') || title.includes('音楽')) {
        return 'music';
    }
    if (title.includes('スタッフ') || title.includes('紹介') || title.includes('お声')) {
        return 'staff';
    }
    if (title.includes('メニュー') || title.includes('料理') || title.includes('ドリンク') || title.includes('味わい')) {
        return 'food';
    }
    if (title.includes('アロマ') || title.includes('リラックス') || title.includes('癒') || title.includes('スパ')) {
        return 'relax';
    }
    if (title.includes('リニューアル') || title.includes('店内') || title.includes('空間')) {
        return 'interior';
    }
    if (title.includes('季節') || title.includes('春') || title.includes('夏') || title.includes('秋') || title.includes('冬') ||
        title.includes('クリスマス') || title.includes('バレンタイン')) {
        return 'seasonal';
    }
    if (title.includes('イベント') || title.includes('パーティー') || title.includes('歓送迎') || title.includes('誕生日')) {
        return 'event';
    }
    // デフォルトはラウンジ
    return 'lounge';
}

// ランダムな画像URLを取得
function getRandomImageUrl(category: string): string {
    const images = imagesByCategory[category] || imagesByCategory.lounge;
    const randomIndex = Math.floor(Math.random() * images.length);
    return images[randomIndex];
}

async function updateBlogImages() {
    console.log('🖼️  ブログ画像のバリエーションを追加開始...\n');

    // すべてのブログを取得
    const { data: blogs, error: fetchError } = await supabase
        .from('blog')
        .select('*')
        .order('created_at', { ascending: false });

    if (fetchError) {
        console.error('❌ ブログの取得に失敗:', fetchError);
        return;
    }

    if (!blogs || blogs.length === 0) {
        console.log('⚠️ 更新対象のブログが見つかりませんでした');
        return;
    }

    console.log(`🎨 ${blogs.length}件のブログ画像を更新します\n`);

    let successCount = 0;
    let errorCount = 0;

    for (const blog of blogs) {
        const category = getCategoryFromTitle(blog.title);
        const imageUrl = getRandomImageUrl(category);

        const { error: updateError } = await supabase
            .from('blog')
            .update({ image_url: imageUrl })
            .eq('id', blog.id);

        if (updateError) {
            console.error(`❌ ID ${blog.id} の更新に失敗:`, updateError);
            errorCount++;
        } else {
            console.log(`✅ ID ${blog.id}: "${blog.title}"`);
            console.log(`   カテゴリ: ${category} → 画像URL更新`);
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
updateBlogImages().catch(console.error);
