import { chromium } from 'playwright';
import * as fs from 'fs';
import * as path from 'path';

interface Actress {
    name: string;
    age: number | string;
    imageUrl: string;
}

async function scrapeActresses() {
    console.log('🎬 女優プロフィール抽出を開始します...');

    const browser = await chromium.launch({
        headless: false,
        slowMo: 100
    });

    const context = await browser.newContext({
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    });

    const page = await context.newPage();

    const actresses: Actress[] = [];
    const urls = [
        'https://talent-dictionary.com/s/jobs/3/20',  // 20代
        'https://talent-dictionary.com/s/jobs/3/30',  // 30代
    ];

    try {
        for (const url of urls) {
            console.log(`\n📄 ページをスクレイピング中: ${url}`);
            await page.goto(url, { waitUntil: 'networkidle' });

            // ページが読み込まれるまで待機
            await page.waitForTimeout(2000);

            // スクロールして全ての画像を読み込む
            for (let i = 0; i < 5; i++) {
                await page.evaluate(() => window.scrollBy(0, 1000));
                await page.waitForTimeout(500);
            }

            // 女優情報を抽出（正確なセレクタを使用）
            const actressesOnPage = await page.evaluate(() => {
                const results: { name: string; age: number | string; imageUrl: string }[] = [];

                // 正確なセレクタ: li.item
                const cards = document.querySelectorAll('li.item');

                cards.forEach(card => {
                    try {
                        // 名前を取得: a.title
                        const nameElement = card.querySelector('a.title');
                        const name = nameElement?.textContent?.trim() || '';
                        if (!name) return;

                        // 年齢を取得: span.age
                        const ageElement = card.querySelector('span.age');
                        const ageText = ageElement?.textContent?.trim() || '';
                        const age = ageText || '不明';

                        // 画像URLを取得: div.thumbnail の data-original 属性
                        const thumbnailDiv = card.querySelector('div.thumbnail');
                        let imageUrl = thumbnailDiv?.getAttribute('data-original') || '';

                        // thumbnail_ プレフィックスを削除して完全な画像URLに変換
                        if (imageUrl.includes('thumbnail_')) {
                            imageUrl = imageUrl.replace('thumbnail_', '');
                        }

                        // URLが相対パスの場合は絶対URLに変換
                        if (imageUrl && !imageUrl.startsWith('http')) {
                            imageUrl = `https://talent-dictionary.com${imageUrl}`;
                        }

                        if (name && imageUrl) {
                            results.push({
                                name: name,
                                age: age,
                                imageUrl: imageUrl
                            });
                        }
                    } catch (error) {
                        console.error('カード処理エラー:', error);
                    }
                });

                return results;
            });
            console.log(`✅ ${actressesOnPage.length}件の女優情報を抽出しました`);
            actresses.push(...actressesOnPage);

            // 100件に達したら終了
            if (actresses.length >= 100) {
                break;
            }

            // 次のページへ
            await page.waitForTimeout(1000);
        }

        // 100件に制限
        const finalActresses = actresses.slice(0, 100);

        // 重複を除去
        const uniqueActresses = Array.from(
            new Map(finalActresses.map(a => [a.name, a])).values()
        );

        console.log(`\n📊 合計 ${uniqueActresses.length}件の女優情報を取得しました`);

        // JSONファイルに保存（絶対パスを使用）
        const dataDir = path.resolve(process.cwd(), 'data');
        const outputPath = path.join(dataDir, 'actresses.json');

        console.log(`\n📁 保存先ディレクトリ: ${dataDir}`);

        // ディレクトリが存在しない場合は作成
        if (!fs.existsSync(dataDir)) {
            console.log('📁 dataディレクトリを作成します...');
            fs.mkdirSync(dataDir, { recursive: true });
        }

        try {
            fs.writeFileSync(
                outputPath,
                JSON.stringify(uniqueActresses, null, 2),
                'utf-8'
            );
            console.log(`\n💾 データを保存しました: ${outputPath}`);
            console.log(`📄 ファイルサイズ: ${fs.statSync(outputPath).size} bytes`);
        } catch (writeError) {
            console.error('❌ ファイル保存エラー:', writeError);
            throw writeError;
        }

        // サンプル表示
        console.log('\n📝 抽出データのサンプル（最初の5件）:');
        uniqueActresses.slice(0, 5).forEach((actress, index) => {
            console.log(`\n${index + 1}. ${actress.name}`);
            console.log(`   年齢: ${actress.age}歳`);
            console.log(`   画像URL: ${actress.imageUrl}`);
        });

    } catch (error) {
        console.error('❌ エラーが発生しました:', error);
    } finally {
        await browser.close();
        console.log('\n✨ スクレイピングが完了しました');
    }
}

// スクリプト実行
scrapeActresses().catch(console.error);
