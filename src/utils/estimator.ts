export type FurnitureSize = 'room' | 'apartment' | 'villa' | 'office';
export type MoveScope = 'intra_city' | 'inter_city';
export type DistanceTier = 'short' | 'medium' | 'long';
export type AddonKey = 'disassembly' | 'packing' | 'extra_labor';

export interface EstimateInput {
  size: FurnitureSize;
  scope: MoveScope;
  distanceTier?: DistanceTier;
  fromCityName?: string;
  toCityName?: string;
  addons: AddonKey[];
}

export interface EstimateResult {
  minSar: number;
  maxSar: number;
  summaryLabel: string;
  distanceTierLabel: string;
}

export interface QuickOrderInput {
  customerName: string;
  customerPhone: string;
  fromLocation: string;
  toLocation: string;
  furnitureType: string;
  notes?: string;
}

export const FURNITURE_SIZE_LABELS: Record<FurnitureSize, string> = {
  room: 'غرفة واحدة / شحنة صغيرة',
  apartment: 'شقة سكنية كاملة',
  villa: 'فيلا / منزل كبير',
  office: 'مكاتب وأثاث تجاري',
};

export const MOVE_SCOPE_LABELS: Record<MoveScope, string> = {
  intra_city: 'نقل داخل نفس المدينة',
  inter_city: 'نقل بين مدن المملكة',
};

export const ADDON_LABELS: Record<AddonKey, string> = {
  disassembly: 'فك وتركيب الأثاث',
  packing: 'تغليف وحماية القطع الحساسة والزجاج',
  extra_labor: 'عمالة تحميل إضافية / أدوار عليا',
};

const BASE_INTRA_RANGE: Record<FurnitureSize, [number, number]> = {
  room: [200, 320],
  apartment: [450, 700],
  villa: [900, 1400],
  office: [600, 1000],
};

const INTER_CITY_SURCHARGE: Record<DistanceTier, [number, number]> = {
  short: [350, 550],
  medium: [750, 1150],
  long: [1250, 1850],
};

const DISTANCE_TIER_LABELS: Record<DistanceTier, string> = {
  short: 'مسافة قريبة بين مدينتين متجاورتين',
  medium: 'مسافة متوسطة بين مناطق المملكة',
  long: 'مسافة طويلة عبر مناطق المملكة',
};

const ADDON_RANGE: Record<AddonKey, [number, number]> = {
  disassembly: [120, 240],
  packing: [100, 220],
  extra_labor: [100, 180],
};

function roundToNearestTen(value: number): number {
  return Math.round(value / 10) * 10;
}

export function estimateMoveCost(input: EstimateInput): EstimateResult {
  const [baseMin, baseMax] = BASE_INTRA_RANGE[input.size];
  let minSar = baseMin;
  let maxSar = baseMax;

  let distanceTierLabel = MOVE_SCOPE_LABELS.intra_city;

  if (input.scope === 'inter_city') {
    const tier: DistanceTier = input.distanceTier ?? 'medium';
    const [extraMin, extraMax] = INTER_CITY_SURCHARGE[tier];
    const sizeMultiplier =
      input.size === 'room' ? 0.7 : input.size === 'villa' ? 1.25 : 1;

    minSar += roundToNearestTen(extraMin * sizeMultiplier);
    maxSar += roundToNearestTen(extraMax * sizeMultiplier);
    distanceTierLabel = DISTANCE_TIER_LABELS[tier];
  }

  const uniqueAddons = Array.from(new Set(input.addons));
  for (const addon of uniqueAddons) {
    const [addonMin, addonMax] = ADDON_RANGE[addon];
    minSar += addonMin;
    maxSar += addonMax;
  }

  const addonText =
    uniqueAddons.length > 0
      ? ` + ${uniqueAddons.map((key) => ADDON_LABELS[key]).join('، ')}`
      : '';

  const routeText =
    input.scope === 'inter_city' && input.fromCityName && input.toCityName
      ? `من ${input.fromCityName} إلى ${input.toCityName}`
      : MOVE_SCOPE_LABELS[input.scope];

  return {
    minSar,
    maxSar,
    summaryLabel: `${FURNITURE_SIZE_LABELS[input.size]} • ${routeText}${addonText}`,
    distanceTierLabel,
  };
}

export function buildEstimateWhatsAppMessage(
  input: EstimateInput,
  result: EstimateResult
): string {
  const addonsLine =
    input.addons.length > 0
      ? input.addons.map((key) => ADDON_LABELS[key]).join('، ')
      : 'بدون خدمات إضافية';

  const routeLine =
    input.scope === 'inter_city' && input.fromCityName && input.toCityName
      ? `النطاق: بين المدن (من ${input.fromCityName} إلى ${input.toCityName})`
      : `النطاق: ${MOVE_SCOPE_LABELS[input.scope]}`;

  return [
    'السلام عليكم ورحمة الله وبركاته أستاذ أبو الخير،',
    'أرغب في تأكيد موعد وسعر نهائي لنقل عفش حسب التقدير المبدئي التالي:',
    `- نوع/حجم العفش: ${FURNITURE_SIZE_LABELS[input.size]}`,
    `- ${routeLine}`,
    `- الخدمات الإضافية: ${addonsLine}`,
    `- التقدير المبدئي الظاهر بالحاسبة: من ${result.minSar} إلى ${result.maxSar} ريال تقريباً`,
    'أرجو التواصل لتأكيد التفاصيل والموعد المناسب. شكراً لك.',
  ].join('\n');
}

export function buildQuickOrderWhatsAppMessage(order: QuickOrderInput): string {
  const notesText = order.notes && order.notes.trim() ? order.notes.trim() : 'لا توجد ملاحظات إضافية';
  return [
    'السلام عليكم أستاذ أبو الخير،',
    'لدي طلب نقل عفش سريع وآمن بالتفاصيل التالية:',
    `- الاسم: ${order.customerName.trim()}`,
    `- رقم الجوال: ${order.customerPhone.trim()}`,
    `- من (المدينة / الحي): ${order.fromLocation.trim()}`,
    `- إلى (المدينة / الحي): ${order.toLocation.trim()}`,
    `- نوع العفش: ${order.furnitureType.trim()}`,
    `- ملاحظات: ${notesText}`,
    'أرجو التواصل معي للاتفاق وتحديد الموعد. شكراً لكم.',
  ].join('\n');
}

export function normalizeArabicDigits(input: string): string {
  const arabicIndic = '٠١٢٣٤٥٦٧٨٩';
  const easternArabic = '۰۱۲۳۴۵۶۷۸۹';
  return input
    .split('')
    .map((ch) => {
      const idxA = arabicIndic.indexOf(ch);
      if (idxA !== -1) return String(idxA);
      const idxE = easternArabic.indexOf(ch);
      if (idxE !== -1) return String(idxE);
      return ch;
    })
    .join('');
}

export function validateSaudiPhoneInput(raw: string): boolean {
  const normalized = normalizeArabicDigits(raw).replace(/[\s\-().]/g, '');
  return /^(?:\+?9665\d{8}|05\d{8}|5\d{8})$/.test(normalized);
}
