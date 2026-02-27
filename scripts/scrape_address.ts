import { chromium } from 'playwright';
import * as fs from 'fs';

async function scrapeAddress() {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();

    try {
        // Navigate to 東京リップ立川店 official page
        await page.goto('https://www.tokyo-lip.com/tachikawa/', {
            waitUntil: 'networkidle',
            timeout: 30000
        });

        // Try to find address in common patterns
        let address = '';

        // Look for address in various selectors
        const selectors = [
            'text=東京都',
            '.address',
            '[class*="address"]',
            'address',
            'text=〒',
        ];

        for (const selector of selectors) {
            try {
                const element = await page.locator(selector).first();
                if (await element.isVisible({ timeout: 2000 })) {
                    address = await element.textContent() || '';
                    if (address && address.includes('東京都')) {
                        console.log('Found address with selector:', selector);
                        break;
                    }
                }
            } catch (e) {
                // Continue to next selector
            }
        }

        // If not found, try to get all text and search for address pattern
        if (!address) {
            const bodyText = await page.locator('body').textContent();
            const match = bodyText?.match(/東京都[^\n,]+/);
            if (match) {
                address = match[0];
            }
        }

        console.log('Scraped address:', address);

        // Update stores.json
        const storesPath = './data/stores.json';
        const stores = JSON.parse(fs.readFileSync(storesPath, 'utf-8'));

        // Find 東京リップ 立川店 and update its area
        const store = stores.find((s: any) => s.name === '東京リップ 立川店');
        if (store && address) {
            store.area = address.trim();
            fs.writeFileSync(storesPath, JSON.stringify(stores, null, 2), 'utf-8');
            console.log('Updated stores.json with address:', address.trim());
        } else {
            console.log('Store not found or address empty');
        }

    } catch (error) {
        console.error('Error scraping:', error);
    } finally {
        await browser.close();
    }
}

scrapeAddress();
