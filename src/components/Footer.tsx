import { MapPin, MessageCircle, PhoneCall, ShieldCheck } from 'lucide-react';
import {
  BRAND_ENGLISH,
  BRAND_FULL_NAME,
  MANAGER_NAME,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
  WHATSAPP_BASE_URL,
} from '../data/contact.ts';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3 className="footer-title">{BRAND_FULL_NAME}</h3>
            <p style={{ margin: '0 0 14px', maxWidth: 420 }}>
              خدمة متكاملة لنقل العفش والأثاث والأجهزة والزجاج بسرعة وأمان من الباب للباب،
              تغطي جميع مدن ومناطق المملكة العربية السعودية بإشراف مباشر من {MANAGER_NAME}.
            </p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#FDE68A', fontWeight: 700 }}>
              <MapPin size={17} aria-hidden="true" />
              <span>تغطية جميع مناطق المملكة العربية السعودية</span>
            </div>
          </div>

          <div>
            <h4 className="footer-title">روابط سريعة</h4>
            <ul className="footer-links">
              <li><a href="#how-it-works">كيف نعمل ونحافظ على عفشك؟</a></li>
              <li><a href="#why-us">لماذا تختارنا؟</a></li>
              <li><a href="#coverage">تغطية مناطق المملكة</a></li>
              <li><a href="#calculator">حاسبة التقدير المبدئية</a></li>
              <li><a href="#quick-order">نموذج طلب نقل سريع</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">التواصل المباشر</h4>
            <p style={{ margin: '0 0 12px' }}>
              المسؤول المباشر: <strong style={{ color: '#FFFFFF' }}>{MANAGER_NAME}</strong>
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <a href={PHONE_TEL_URL} className="btn btn-gold btn-sm">
                <PhoneCall size={17} aria-hidden="true" />
                <span>اتصل الآن: {PHONE_DISPLAY}</span>
              </a>
              <a
                href={WHATSAPP_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>واتساب مباشر: {PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {BRAND_FULL_NAME} ({BRAND_ENGLISH}) — جميع الحقوق محفوظة.
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <ShieldCheck size={16} style={{ color: '#F59E0B' }} aria-hidden="true" />
            <span>عفشك أمانة في إيد أمينة</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
