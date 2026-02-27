import { chromium } from 'playwright';
import * as fs from 'fs';
import * as path from 'path';

interface Actress {
    name: string;
    age: number | string;
    imageUrl: string;
}

async function main() {
    console.log('🎬 女優プロフィール抽出スクリプトを開始...\n');

    const browser = await chromium.launch({
        headless: false
    });

    const page = await browser.newPage();
    const actresses: Actress[] = [];

    const urls = [
        'https://talent-dictionary.com/s/jobs/3/20',
        'https://talent-dictionary.com/s/jobs/3/30'
    ];

    for (const url of urls) {
        console.log(`\n📄 ${url} を処理中...`);

        try {
            await page.goto(url, {
                waitUntil: 'domcontentloaded',
                timeout: 120000
            });
            await page.waitForTimeout(5000);

            // スクロールしてすべての画像を読み込む
            for (let i = 0; i < 3; i++) {
                await page.evaluate(() => window.scrollBy(0, 1500));
                await page.waitForTimeout(1500);
            }

            const data = await page.evaluate(() => {
                const items = document.querySelectorAll('li.item');
                const results: Array<{ name: string; age: string; imageUrl: string }> = [];

                items.forEach(item => {
                    const nameEl = item.querySelector('a.title');
                    const ageEl = item.querySelector('span.age');
                    const imgEl = item.querySelector('div.thumbnail');

                    if (nameEl && imgEl) {
                        const name = nameEl.textContent?.trim() || '';
                        const age = ageEl?.textContent?.trim() || '不明';
                        let imageUrl = imgEl.getAttribute('data-original') || '';

                        // thumbnail_ を削除
                        if (imageUrl.includes('thumbnail_')) {
                            imageUrl = imageUrl.replace('thumbnail_', '');
                        }

                        if (name && imageUrl) {
                            results.push({ name, age, imageUrl });
                        }
                    }
                });

                return results;
            });

            console.log(`✅ ${data.length}件抽出`);
            actresses.push(...data);

        } catch (error) {
            console.error(`❌ ${url} の処理でエラーが発生:`, error);
        }

        if (actresses.length >= 100) break;
    }

    await browser.close();

    // 100件に制限し、重複を除去
    const uniqueActresses = Array.from(
        new Map(actresses.slice(0, 100).map(a => [a.name, a])).values()
    );

    console.log(`\n📊 合計: ${uniqueActresses.length}件\n`);

    // 保存
    const outputDir = path.join(process.cwd(), 'data');
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    const outputPath = path.join(outputDir, 'actresses.json');
    fs.writeFileSync(outputPath, JSON.stringify(uniqueActresses, null, 2), 'utf-8');

    console.log(`💾 保存完了: ${outputPath}`);
    console.log(`📄 ファイルサイズ: ${(fs.statSync(outputPath).size / 1024).toFixed(2)} KB`);

    // サンプル表示
    console.log('\n📝 サンプルデータ（最初の5件）:\n');
    uniqueActresses.slice(0, 5).forEach((a, i) => {
        console.log(`${i + 1}. 名前: ${a.name}`);
        console.log(`   年齢: ${a.age}歳`);
        console.log(`   画像URL: ${a.imageUrl}\n`);
    });

    console.log('✨ 完了！');
}

main().catch(console.error);
