import { chromium, Browser, Page } from 'playwright';
import * as fs from 'fs';

interface Store {
    name: string;
    rating: number;
    imageUrl: string;
    description: string;
    email: string;
    phone: string;
    area: string;
    genre: string;
    pricing: string;
    officialUrl: string;
}

async function scrapeAddressFromPage(page: Page, url: string): Promise<string | null> {
    try {
        await page.goto(url, {
            waitUntil: 'domcontentloaded',
            timeout: 30000
        });

        // Wait a bit for dynamic content
        await page.waitForTimeout(2000);

        // Try clicking through age verification if present
        try {
            const enterButton = page.locator('a:has-text("入口"), a:has-text("ENTER"), a:has-text("入場"), button:has-text("18歳以上")').first();
            if (await enterButton.isVisible({ timeout: 3000 })) {
                await enterButton.click();
                await page.waitForTimeout(2000);
            }
        } catch (e) {
            // No age verification
        }

        // Get full page text
        const bodyText = await page.locator('body').textContent() || '';

        // Look for address patterns
        const patterns = [
            /住所[：:]\s*([^\n]+東京都[^\n]+)/,
            /東京都[^\n,。]+(?:市|区)[^\n,。]+(?:町|丁目)[^\n,。]*/,
            /〒\d{3}-\d{4}\s*([^\n]+)/,
            /アクセス[^\n]*東京都[^\n]+/,
        ];

        for (const pattern of patterns) {
            const match = bodyText.match(pattern);
            if (match) {
                let address = match[1] || match[0];
                // Clean up the address
                address = address
                    .replace(/住所[：:]?\s*/, '')
                    .replace(/〒\d{3}-\d{4}\s*/, '')
                    .trim();

                if (address.includes('東京都') || address.includes('埼玉県') || address.includes('神奈川県')) {
                    console.log(`  Found address: ${address.substring(0, 50)}...`);
                    return address;
                }
            }
        }

        // Direct search for Tokyo address
        const tokyoMatch = bodyText.match(/東京都[^\n\r]{5,50}/);
        if (tokyoMatch) {
            console.log(`  Found Tokyo address: ${tokyoMatch[0].substring(0, 50)}...`);
            return tokyoMatch[0];
        }

        console.log('  No address found');
        return null;
    } catch (error) {
        console.log(`  Error: ${(error as Error).message}`);
        return null;
    }
}

async function main() {
    const storesPath = './data/stores.json';
    const stores: Store[] = JSON.parse(fs.readFileSync(storesPath, 'utf-8'));

    console.log(`Processing ${stores.length} stores...`);

    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();

    let updated = 0;
    let failed = 0;

    for (let i = 0; i < stores.length; i++) {
        const store = stores[i];
        console.log(`\n[${i + 1}/${stores.length}] ${store.name}`);

        if (!store.officialUrl) {
            console.log('  No official URL, skipping');
            continue;
        }

        // Skip if already has a proper address (not just area name)
        if (store.area && store.area.includes('都') && store.area.includes('市')) {
            console.log('  Already has address, skipping');
            continue;
        }

        const address = await scrapeAddressFromPage(page, store.officialUrl);

        if (address) {
            store.area = address;
            updated++;
        } else {
            failed++;
        }

        // Be polite to servers
        await page.waitForTimeout(1000);
    }

    await browser.close();

    // Save updated stores
    fs.writeFileSync(storesPath, JSON.stringify(stores, null, 2), 'utf-8');

    console.log(`\n=== Summary ===`);
    console.log(`Updated: ${updated}`);
    console.log(`Failed: ${failed}`);
    console.log(`Total: ${stores.length}`);
}

main().catch(console.error);
