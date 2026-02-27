/// <reference types="@types/google.maps" />

import { NearbyFacility } from '../types';

// Google Maps APIの設定
// 注: 実際に使用する際は、.env.localファイルに以下を追加してください:
// VITE_GOOGLE_MAPS_API_KEY=your_api_key_here
const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

// カテゴリマッピング
const PLACE_TYPE_MAPPING: Record<string, NearbyFacility['category']> = {
  'train_station': 'station',
  'subway_station': 'station',
  'lodging': 'hotel',
  'convenience_store': 'convenience',
  'restaurant': 'restaurant',
  'parking': 'parking',
};

interface GeocodeResult {
  lat: number;
  lng: number;
}

interface GooglePlaceResult {
  name: string;
  vicinity: string;
  geometry: {
    location: {
      lat: () => number;
      lng: () => number;
    };
  };
  types: string[];
}

/**
 * 住所から緯度経度を取得する
 */
export async function geocodeAddress(address: string): Promise<GeocodeResult | null> {
  if (!GOOGLE_MAPS_API_KEY) {
    console.warn('Google Maps APIキーが設定されていません。モックデータを返します。');
    return getMockGeocode(address);
  }

  try {
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${GOOGLE_MAPS_API_KEY}`
    );
    const data = await response.json();

    if (data.status === 'OK' && data.results.length > 0) {
      const location = data.results[0].geometry.location;
      return {
        lat: location.lat,
        lng: location.lng,
      };
    }
    return null;
  } catch (error) {
    console.error('Geocoding error:', error);
    return null;
  }
}

/**
 * 緯度経度から周辺施設を検索する
 */
export async function searchNearbyPlaces(
  lat: number,
  lng: number,
  radius: number = 500
): Promise<NearbyFacility[]> {
  if (!GOOGLE_MAPS_API_KEY) {
    console.warn('Google Maps APIキーが設定されていません。モックデータを返します。');
    return getMockNearbyFacilities();
  }

  // Google Maps APIがロードされるまで待つ
  if (typeof google === 'undefined' || !google?.maps?.places) {
    console.warn('Google Maps APIがまだロードされていません。モックデータを返します。');
    return getMockNearbyFacilities();
  }

  try {
    const facilities: NearbyFacility[] = [];
    const location = new google.maps.LatLng(lat, lng);

    // 検索する施設タイプのリスト
    const searchTypes = [
      'train_station',
      'subway_station',
      'lodging',
      'convenience_store',
      'restaurant',
      'parking'
    ];

    // PlacesServiceを作成（ダミーのdiv要素を使用）
    const dummyDiv = document.createElement('div');
    const service = new google.maps.places.PlacesService(dummyDiv);

    // 各タイプごとに検索
    for (const type of searchTypes) {
      try {
        const results = await new Promise<google.maps.places.PlaceResult[]>((resolve, reject) => {
          const request: google.maps.places.PlaceSearchRequest = {
            location: location,
            radius: radius,
            type: type as any,
          };

          service.nearbySearch(request, (results, status) => {
            if (status === google.maps.places.PlacesServiceStatus.OK && results) {
              resolve(results);
            } else if (status === google.maps.places.PlacesServiceStatus.ZERO_RESULTS) {
              resolve([]);
            } else {
              reject(new Error(`Places API error: ${status}`));
            }
          });
        });

        // 最大3件までの結果を追加
        const limitedResults = results.slice(0, 3);

        for (const place of limitedResults) {
          if (!place.geometry?.location) continue;

          const placeLat = place.geometry.location.lat();
          const placeLng = place.geometry.location.lng();
          const distance = calculateDistance(lat, lng, placeLat, placeLng);

          // カテゴリマッピング
          const category = PLACE_TYPE_MAPPING[type] || 'convenience';

          facilities.push({
            id: place.place_id || `place_${facilities.length}`,
            name: place.name || '不明',
            category: category,
            distance: formatDistance(distance),
            mapUrl: place.place_id
              ? `https://maps.google.com/?q=place_id:${place.place_id}`
              : `https://maps.google.com/?q=${lat},${lng}`,
          });
        }
      } catch (error) {
        console.error(`Error searching for type ${type}:`, error);
      }
    }

    // 施設が見つからなかった場合はモックデータを返す
    if (facilities.length === 0) {
      console.warn('周辺施設が見つかりませんでした。モックデータを返します。');
      return getMockNearbyFacilities();
    }

    // 距離順にソート
    facilities.sort((a, b) => {
      const aMinutes = parseInt(a.distance.replace(/\D/g, ''));
      const bMinutes = parseInt(b.distance.replace(/\D/g, ''));
      return aMinutes - bMinutes;
    });

    return facilities;
  } catch (error) {
    console.error('Nearby places search error:', error);
    return getMockNearbyFacilities();
  }
}

/**
 * 住所から周辺施設を検索する（メイン関数）
 */
export async function searchNearbyFacilities(address: string): Promise<NearbyFacility[]> {
  // ステップ1: 住所から緯度経度を取得
  const geocode = await geocodeAddress(address);
  if (!geocode) {
    console.error('住所から緯度経度を取得できませんでした');
    return getMockNearbyFacilities();
  }

  // ステップ2: 緯度経度から周辺施設を検索
  const facilities = await searchNearbyPlaces(geocode.lat, geocode.lng);
  return facilities;
}

/**
 * モックのGeocodeデータを返す（開発用）
 */
function getMockGeocode(address: string): GeocodeResult {
  // 立川市の座標をデフォルトとして返す
  if (address.includes('立川')) {
    return { lat: 35.6938, lng: 139.4079 };
  }
  // その他の場合は東京駅周辺
  return { lat: 35.6812, lng: 139.7671 };
}

/**
 * モックの周辺施設データを返す（開発用）
 */
function getMockNearbyFacilities(): NearbyFacility[] {
  return [
    {
      id: 'facility_1',
      name: '立川駅',
      category: 'station',
      distance: '徒歩3分',
      mapUrl: 'https://maps.google.com/?q=立川駅',
    },
    {
      id: 'facility_2',
      name: 'ホテルエミシア',
      category: 'hotel',
      distance: '徒歩1分',
      mapUrl: 'https://maps.google.com/?q=ホテルエミシア立川',
    },
    {
      id: 'facility_3',
      name: 'セブンイレブン',
      category: 'convenience',
      distance: '徒歩2分',
      mapUrl: 'https://maps.google.com/?q=セブンイレブン立川',
    },
    {
      id: 'facility_4',
      name: 'ローソン 立川駅北口店',
      category: 'convenience',
      distance: '徒歩4分',
      mapUrl: 'https://maps.google.com/?q=ローソン立川駅北口',
    },
    {
      id: 'facility_5',
      name: '立川パーキング',
      category: 'parking',
      distance: '徒歩5分',
      mapUrl: 'https://maps.google.com/?q=立川パーキング',
    },
    {
      id: 'facility_6',
      name: 'カフェ&ダイニング グランデ',
      category: 'restaurant',
      distance: '徒歩3分',
      mapUrl: 'https://maps.google.com/?q=カフェダイニンググランデ立川',
    },
  ];
}

/**
 * 距離を計算する（2点間の緯度経度から）
 */
function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371e3; // 地球の半径（メートル）
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lng2 - lng1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c; // メートル単位
}

/**
 * 距離を「徒歩◯分」の形式に変換する
 */
export function formatDistance(meters: number): string {
  if (meters < 80) {
    return '徒歩1分';
  }
  const minutes = Math.ceil(meters / 80); // 徒歩速度を80m/分と仮定
  return `徒歩${minutes}分`;
}
