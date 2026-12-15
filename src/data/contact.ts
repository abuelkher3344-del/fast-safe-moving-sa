export const BRAND_NAME = 'عربية نقل عفش سريع وآمن';
export const BRAND_FULL_NAME = 'عربية نقل عفش سريع وآمن - أبو الخير';
export const BRAND_ENGLISH = 'FastSafeMovingSA';
export const MANAGER_NAME = 'أبو الخير';
export const PHONE_DISPLAY = '0507430284';
export const PHONE_TEL_URL = 'tel:+966507430284';
export const WHATSAPP_NUMBER = '966507430284';
export const WHATSAPP_BASE_URL = 'https://wa.me/966507430284';

export function buildWhatsAppUrl(message?: string): string {
  if (!message || !message.trim()) {
    return WHATSAPP_BASE_URL;
  }
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message.trim())}`;
}
