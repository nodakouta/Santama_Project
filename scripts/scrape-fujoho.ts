import { chromium } from '@playwright/test';
import { createClient } from '@supabase/supabase-js';

// Supabase設定
const supabaseUrl = 'https://xumlocwusionpvpzpmgt.supabase.co';
const supabaseAnonKey = 'sb_publishable_wAsEy8AIodu_UAtlxT9DTg_KdxnxUqY';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

interface StoreData {
    name: string;
    address: string;
    category: string;
    price: string;
    official_url: string;
}

async function createTable() {
    console.log('Creating table if not exists...');

    // Note: Supabaseのテーブルは通常ダッシュボードまたはマイグレーションSQLで作成します
    // ここではテーブルが存在することを確認します
    const { error } = await supabase
        .from('scraped_stores')
        .select('id')
        .limit(1);

    if (error && error.message.includes('does not exist')) {
        console.error('❌ テーブル scraped_stores が存在しません。以下のSQLを実行してください:');
        console.log(`
CREATE TABLE IF NOT EXISTS scraped_stores (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT,
  category TEXT,
  price TEXT,
  official_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
    `);
        return false;
    }

    console.log('✅ テーブルは使用可能です');
    return true;
}

async function scrapeStores() {
    console.log('🚀 スクレイピングを開始します...\n');

    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();

    const stores: StoreData[] = [];

    try {
        // fujoho.jpにアクセス
        console.log('📡 fujoho.jpにアクセス中...');
        await page.goto('https://fujoho.jp/', { waitUntil: 'domcontentloaded', timeout: 60000 });
        await page.waitForTimeout(3000);

        // エリア検索: 立川・吉祥寺・多摩エリア
        console.log('� 立川・吉祥寺・多摩エリアを検索中...');

        // エリアリンクを探してクリック
        const areaSelectors = [
            'text=立川',
            'text=吉祥寺',
            'text=多摩',
            'a:has-text("立川")',
            'a:has-text("吉祥寺")',
            'a:has-text("多摩")'
        ];

        let foundArea = false;
        for (const selector of areaSelectors) {
            const element = await page.locator(selector).first();
            if (await element.isVisible().catch(() => false)) {
                await element.click();
                await page.waitForTimeout(2000);
                foundArea = true;
                console.log(`✅ エリアを選択しました: ${selector}`);
                break;
            }
        }

        if (!foundArea) {
            console.log('⚠️ エリアリンクが見つかりませんでした。検索機能を使用します...');

            // 検索ボックスを探す
            const searchSelectors = ['input[type="search"]', 'input[type="text"]', 'input[placeholder*="検索"]'];
            for (const selector of searchSelectors) {
                const searchBox = await page.locator(selector).first();
                if (await searchBox.isVisible().catch(() => false)) {
                    await searchBox.fill('立川');
                    await searchBox.press('Enter');
                    await page.waitForTimeout(3000);
                    break;
                }
            }
        }

        // 店舗リストを探す
        console.log('📋 店舗情報を抽出中...');

        // 一般的な店舗リストのセレクター
        const listSelectors = [
            '.shop-list',
            '.store-list',
            '[class*="shop"]',
            '[class*="store"]',
            'article',
            '.item',
            '[class*="item"]'
        ];

        let storeElements = null;
        for (const selector of listSelectors) {
            const elements = await page.locator(selector).all();
            if (elements.length > 0) {
                storeElements = elements;
                console.log(`✅ ${elements.length}件の要素を発見: ${selector}`);
                break;
            }
        }

        if (!storeElements || storeElements.length === 0) {
            console.log('⚠️ 店舗リストが見つかりませんでした。ページのリンクから情報を収集します...');

            // すべてのリンクを取得
            const allLinks = await page.locator('a').all();

            for (let i = 0; i < Math.min(allLinks.length, 100); i++) {
                try {
                    const link = allLinks[i];
                    const href = await link.getAttribute('href');
                    const text = await link.textContent();

                    if (text && text.trim() && href) {
                        stores.push({
                            name: text.trim(),
                            address: '立川・吉祥寺・多摩エリア',
                            category: '店舗',
                            price: '要確認',
                            official_url: href.startsWith('http') ? href : `https://fujoho.jp${href}`
                        });

                        if (stores.length >= 100) break;
                    }
                } catch (e) {
                    // Skip problematic elements
                }
            }
        } else {
            // 店舗要素から情報を抽出
            for (let i = 0; i < Math.min(storeElements.length, 100); i++) {
                try {
                    const element = storeElements[i];

                    // 店名を取得
                    const nameElement = await element.locator('h1, h2, h3, h4, .name, [class*="name"], a').first();
                    const name = await nameElement.textContent().catch(() => '店名不明');

                    // URLを取得
                    const linkElement = await element.locator('a').first();
                    const href = await linkElement.getAttribute('href').catch(() => '');

                    // 住所を取得
                    const addressElement = await element.locator('[class*="address"], [class*="area"]').first();
                    const address = await addressElement.textContent().catch(() => '立川・吉祥寺・多摩エリア');

                    // カテゴリを取得
                    const categoryElement = await element.locator('[class*="category"], [class*="genre"]').first();
                    const category = await categoryElement.textContent().catch(() => '店舗');

                    // 料金を取得
                    const priceElement = await element.locator('[class*="price"], [class*="料金"]').first();
                    const price = await priceElement.textContent().catch(() => '要確認');

                    stores.push({
                        name: name?.trim() || '店名不明',
                        address: address?.trim() || '立川・吉祥寺・多摩エリア',
                        category: category?.trim() || '店舗',
                        price: price?.trim() || '要確認',
                        official_url: href?.startsWith('http') ? href : `https://fujoho.jp${href || ''}`
                    });

                    if (stores.length >= 100) break;
                } catch (e) {
                    console.error(`要素 ${i} の処理中にエラー:`, e);
                }
            }
        }

        console.log(`\n✅ ${stores.length}件の店舗情報を取得しました\n`);

    } catch (error) {
        console.error('❌ スクレイピング中にエラーが発生しました:', error);
    } finally {
        await browser.close();
    }

    return stores;
}

async function insertToSupabase(stores: StoreData[]) {
    if (stores.length === 0) {
        console.log('⚠️ 挿入するデータがありません');
        return;
    }

    console.log(`📤 Supabaseに${stores.length}件のデータを挿入中...`);

    // 一括挿入
    const { data, error } = await supabase
        .from('scraped_stores')
        .insert(stores)
        .select();

    if (error) {
        console.error('❌ データ挿入エラー:', error);

        // エラーの場合、テーブル作成SQLを表示
        if (error.message.includes('does not exist')) {
            console.log('\n以下のSQLをSupabaseのSQL Editorで実行してください:\n');
            console.log(`
CREATE TABLE IF NOT EXISTS scraped_stores (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT,
  category TEXT,
  price TEXT,
  official_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
      `);
        }
        return;
    }

    console.log(`✅ ${data?.length || 0}件のデータを挿入しました\n`);

    // レコード総数を取得
    const { count, error: countError } = await supabase
        .from('scraped_stores')
        .select('*', { count: 'exact', head: true });

    if (countError) {
        console.error('❌ レコード数取得エラー:', countError);
    } else {
        console.log(`📊 現在のレコード総数: ${count}件`);
    }
}

async function main() {
    console.log('='.repeat(60));
    console.log('🏪 Fujoho スクレイピング & Supabase保存');
    console.log('='.repeat(60));
    console.log();

    // テーブルの確認/作成
    const tableReady = await createTable();

    if (!tableReady) {
        console.log('\n⚠️ テーブルを作成してから再実行してください');
        console.log('または、以下の修正版スクリプトを実行してください:');
        console.log('npm run scrape');
        return;
    }

    // スクレイピング実行
    const stores = await scrapeStores();

    if (stores.length === 0) {
        console.log('⚠️ データが取得できませんでした');
        return;
    }

    // Supabaseに保存
    await insertToSupabase(stores);

    console.log();
    console.log('='.repeat(60));
    console.log('✅ 処理が完了しました');
    console.log('='.repeat(60));
}

main().catch(console.error);
