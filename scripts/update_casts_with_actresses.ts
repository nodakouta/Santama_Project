import { supabase } from '../services/supabase';
import * as fs from 'fs';
import * as path from 'path';

interface Actress {
    name: string;
    age: number | string;
    imageUrl: string;
}

interface Cast {
    id: string;
    store_id: string;
    name: string;
    age: number | null;
    height: number | null;
    image_url: string;
    sort_order: number;
}

async function updateCastsWithActresses() {
    console.log('🎭 store_castsテーブルを女優データで更新開始...\n');

    // actresses.jsonを読み込む
    const actressesPath = path.join(process.cwd(), 'data', 'actresses.json');
    const actressesData = JSON.parse(fs.readFileSync(actressesPath, 'utf-8')) as Actress[];

    console.log(`📄 ${actressesData.length}件の女優データを読み込みました`);

    // 既存のキャストデータを取得
    const { data: casts, error: fetchError } = await supabase
        .from('store_casts')
        .select('*')
        .order('id');

    if (fetchError) {
        console.error('❌ キャストデータの取得に失敗:', fetchError);
        return;
    }

    if (!casts || casts.length === 0) {
        console.log('⚠️ 更新対象のキャストが見つかりませんでした');
        return;
    }

    console.log(`🎯 ${casts.length}件のキャストを更新します\n`);

    // ランダムにアサインする関数
    const getRandomActress = (): Actress => {
        const randomIndex = Math.floor(Math.random() * actressesData.length);
        return actressesData[randomIndex];
    };

    // 各キャストを更新
    let successCount = 0;
    let errorCount = 0;

    for (const cast of casts) {
        const actress = getRandomActress();

        // 年齢を数値に変換（「歳」を削除）
        let ageNumber: number | null = null;
        if (actress.age !== '不明') {
            const ageStr = String(actress.age).replace('歳', '');
            ageNumber = parseInt(ageStr, 10);
            if (isNaN(ageNumber)) {
                ageNumber = null;
            }
        }

        const updates = {
            name: actress.name,
            age: ageNumber,
            image_url: actress.imageUrl
        };

        const { error: updateError } = await supabase
            .from('store_casts')
            .update(updates)
            .eq('id', cast.id);

        if (updateError) {
            console.error(`❌ ID ${cast.id} の更新に失敗:`, updateError);
            errorCount++;
        } else {
            console.log(`✅ ID ${cast.id}: ${cast.name} → ${actress.name} (${actress.age}歳)`);
            successCount++;
        }

        // API制限を避けるため少し待機
        await new Promise(resolve => setTimeout(resolve, 100));
    }

    console.log('\n📊 更新結果:');
    console.log(`  成功: ${successCount}件`);
    console.log(`  失敗: ${errorCount}件`);
    console.log('\n✨ 更新完了！');
}

// 実行
updateCastsWithActresses().catch(console.error);
