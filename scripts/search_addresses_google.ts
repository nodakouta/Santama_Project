import * as fs from 'fs';

const GOOGLE_MAPS_API_KEY = 'AIzaSyDRKDolmutnEHZ-559hiIxPdPSdyWE08sM';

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

interface PlaceResult {
    formatted_address?: string;
    name?: string;
}

interface PlacesResponse {
    results: PlaceResult[];
    status: string;
}

async function searchPlaceAddress(storeName: string): Promise<string | null> {
    try {
        // Add location bias to Tokyo area for better results
        const query = encodeURIComponent(`${storeName} 東京`);
        const url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${query}&language=ja&key=${GOOGLE_MAPS_API_KEY}`;

        const response = await fetch(url);
        const data: PlacesResponse = await response.json();

        if (data.status === 'OK' && data.results.length > 0) {
            const place = data.results[0];
            if (place.formatted_address) {
                // Clean up the address (remove "日本、" prefix if present)
                let address = place.formatted_address.replace(/^日本、\s*/, '');
                console.log(`  Found: ${address}`);
                return address;
            }
        } else if (data.status === 'ZERO_RESULTS') {
            console.log(`  No results found`);
        } else {
            console.log(`  API status: ${data.status}`);
        }

        return null;
    } catch (error) {
        console.log(`  Error: ${(error as Error).message}`);
        return null;
    }
}

async function main() {
    const storesPath = './data/stores.json';
    const stores: Store[] = JSON.parse(fs.readFileSync(storesPath, 'utf-8'));

    console.log(`Processing ${stores.length} stores using Google Maps API...`);

    let updated = 0;
    let failed = 0;
    let skipped = 0;

    for (let i = 0; i < stores.length; i++) {
        const store = stores[i];
        console.log(`\n[${i + 1}/${stores.length}] ${store.name}`);

        // Skip if already has a proper address (contains 都/県 and 市/区)
        if (store.area &&
            (store.area.includes('都') || store.area.includes('県')) &&
            (store.area.includes('市') || store.area.includes('区')) &&
            store.area.length > 15) {
            console.log(`  Already has address, skipping`);
            skipped++;
            continue;
        }

        const address = await searchPlaceAddress(store.name);

        if (address) {
            store.area = address;
            updated++;
        } else {
            failed++;
        }

        // Rate limiting - Google Maps API has limits
        await new Promise(resolve => setTimeout(resolve, 200));
    }

    // Save updated stores
    fs.writeFileSync(storesPath, JSON.stringify(stores, null, 2), 'utf-8');

    console.log(`\n=== Summary ===`);
    console.log(`Updated: ${updated}`);
    console.log(`Skipped: ${skipped}`);
    console.log(`Failed: ${failed}`);
    console.log(`Total: ${stores.length}`);
}

main().catch(console.error);
