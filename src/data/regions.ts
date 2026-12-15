import type { DistanceTier } from '../utils/estimator.ts';

export type RegionGroupId =
  | 'all'
  | 'central_qassim'
  | 'western'
  | 'eastern'
  | 'southern'
  | 'northern';

export interface RegionGroup {
  id: RegionGroupId;
  label: string;
}

export interface SaudiCity {
  id: string;
  name: string;
  regionName: string;
  groupId: Exclude<RegionGroupId, 'all'>;
  lat: number;
  lng: number;
  highlight?: boolean;
}

export const REGION_GROUPS: RegionGroup[] = [
  { id: 'all', label: 'جميع المناطق' },
  { id: 'central_qassim', label: 'الوسطى والقصيم' },
  { id: 'western', label: 'المنطقة الغربية' },
  { id: 'eastern', label: 'المنطقة الشرقية' },
  { id: 'southern', label: 'المنطقة الجنوبية' },
  { id: 'northern', label: 'المنطقة الشمالية' },
];

export const SAUDI_CITIES: SaudiCity[] = [
  // الوسطى والقصيم
  { id: 'riyadh', name: 'الرياض', regionName: 'منطقة الرياض', groupId: 'central_qassim', lat: 24.71, lng: 46.67, highlight: true },
  { id: 'kharj', name: 'الخرج', regionName: 'منطقة الرياض', groupId: 'central_qassim', lat: 24.15, lng: 47.30 },
  { id: 'majmaah', name: 'المجمعة', regionName: 'منطقة الرياض', groupId: 'central_qassim', lat: 25.90, lng: 45.35 },
  { id: 'dawadmi', name: 'الدوادمي', regionName: 'منطقة الرياض', groupId: 'central_qassim', lat: 24.50, lng: 44.39 },
  { id: 'buraidah', name: 'بريدة (القصيم)', regionName: 'منطقة القصيم', groupId: 'central_qassim', lat: 26.33, lng: 43.97, highlight: true },
  { id: 'unaizah', name: 'عنيزة', regionName: 'منطقة القصيم', groupId: 'central_qassim', lat: 26.08, lng: 43.99 },
  { id: 'rass', name: 'الرس', regionName: 'منطقة القصيم', groupId: 'central_qassim', lat: 25.87, lng: 43.49 },
  { id: 'bukayriyah', name: 'البكيرية', regionName: 'منطقة القصيم', groupId: 'central_qassim', lat: 26.14, lng: 43.65 },

  // الغربية
  { id: 'jeddah', name: 'جدة', regionName: 'منطقة مكة المكرمة', groupId: 'western', lat: 21.49, lng: 39.19, highlight: true },
  { id: 'makkah', name: 'مكة المكرمة', regionName: 'منطقة مكة المكرمة', groupId: 'western', lat: 21.39, lng: 39.86, highlight: true },
  { id: 'taif', name: 'الطائف', regionName: 'منطقة مكة المكرمة', groupId: 'western', lat: 21.27, lng: 40.42 },
  { id: 'madinah', name: 'المدينة المنورة', regionName: 'منطقة المدينة المنورة', groupId: 'western', lat: 24.47, lng: 39.61, highlight: true },
  { id: 'yanbu', name: 'ينبع', regionName: 'منطقة المدينة المنورة', groupId: 'western', lat: 24.09, lng: 38.06 },
  { id: 'rabigh', name: 'رابغ', regionName: 'منطقة مكة المكرمة', groupId: 'western', lat: 22.80, lng: 39.03 },

  // الشرقية
  { id: 'dammam', name: 'الدمام', regionName: 'المنطقة الشرقية', groupId: 'eastern', lat: 26.42, lng: 50.09, highlight: true },
  { id: 'khobar', name: 'الخبر', regionName: 'المنطقة الشرقية', groupId: 'eastern', lat: 26.22, lng: 50.20, highlight: true },
  { id: 'dhahran', name: 'الظهران', regionName: 'المنطقة الشرقية', groupId: 'eastern', lat: 26.29, lng: 50.11 },
  { id: 'jubail', name: 'الجبيل', regionName: 'المنطقة الشرقية', groupId: 'eastern', lat: 27.01, lng: 49.66 },
  { id: 'ahsa', name: 'الأحساء', regionName: 'المنطقة الشرقية', groupId: 'eastern', lat: 25.38, lng: 49.59 },
  { id: 'hafr', name: 'حفر الباطن', regionName: 'المنطقة الشرقية', groupId: 'eastern', lat: 28.43, lng: 45.97 },

  // الجنوبية
  { id: 'abha', name: 'أبها', regionName: 'منطقة عسير', groupId: 'southern', lat: 18.22, lng: 42.50, highlight: true },
  { id: 'khamis', name: 'خميس مشيط', regionName: 'منطقة عسير', groupId: 'southern', lat: 18.30, lng: 42.73 },
  { id: 'jazan', name: 'جازان', regionName: 'منطقة جازان', groupId: 'southern', lat: 16.89, lng: 42.55 },
  { id: 'najran', name: 'نجران', regionName: 'منطقة نجران', groupId: 'southern', lat: 17.56, lng: 44.23 },
  { id: 'baha', name: 'الباحة', regionName: 'منطقة الباحة', groupId: 'southern', lat: 20.01, lng: 41.47 },

  // الشمالية
  { id: 'tabuk', name: 'تبوك', regionName: 'منطقة تبوك', groupId: 'northern', lat: 28.38, lng: 36.57, highlight: true },
  { id: 'hail', name: 'حائل', regionName: 'منطقة حائل', groupId: 'northern', lat: 27.51, lng: 41.69, highlight: true },
  { id: 'sakaka', name: 'سكاكا (الجوف)', regionName: 'منطقة الجوف', groupId: 'northern', lat: 29.97, lng: 40.21 },
  { id: 'arar', name: 'عرعر', regionName: 'الحدود الشمالية', groupId: 'northern', lat: 30.98, lng: 41.02 },
  { id: 'qurayyat', name: 'القريات', regionName: 'منطقة الجوف', groupId: 'northern', lat: 31.33, lng: 37.34 },
];

function approximateKm(a: SaudiCity, b: SaudiCity): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h =
    sinLat * sinLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function getDistanceTier(fromCityId: string, toCityId: string): DistanceTier {
  const fromCity = SAUDI_CITIES.find((c) => c.id === fromCityId);
  const toCity = SAUDI_CITIES.find((c) => c.id === toCityId);
  if (!fromCity || !toCity || fromCity.id === toCity.id) {
    return 'short';
  }
  const km = approximateKm(fromCity, toCity);
  if (km < 330) return 'short';
  if (km < 760) return 'medium';
  return 'long';
}
