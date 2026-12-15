import { Calculator, CheckCircle2, MessageCircle, PhoneCall, ShieldCheck } from 'lucide-react';
import heroMovingTruck from '../assets/images/hero-moving-truck.jpg';
import {
  BRAND_NAME,
  MANAGER_NAME,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
  WHATSAPP_BASE_URL,
} from '../data/contact.ts';
import { HERO_TRUST_POINTS } from '../data/content.ts';

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-badge">
            <ShieldCheck size={17} aria-hidden="true" />
            <span>{BRAND_NAME} • بإشراف {MANAGER_NAME}</span>
          </div>

          <h1 className="hero-title">
            نقل عفش سريع وآمن{' '}
            <span className="hero-title-highlight">لجميع مدن ومناطق المملكة</span>{' '}
            من الباب للباب
          </h1>

          <p className="hero-lead">
            عفشك أمانة في إيد أمينة. نوفر لك عربية مجهزة ومغلقة لنقل الأثاث والأجهزة والزجاج
            بأعلى درجات العناية والالتزام بالمواعيد، بإشراف وتنسيق مباشر مع {MANAGER_NAME}.
          </p>

          <ul className="hero-trust-list">
            {HERO_TRUST_POINTS.map((point) => (
              <li key={point} className="hero-trust-item">
                <CheckCircle2 size={18} className="hero-trust-icon" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="hero-ctas">
            <a href={PHONE_TEL_URL} className="btn btn-gold btn-lg">
              <PhoneCall size={20} aria-hidden="true" />
              <span>اتصل الآن: {PHONE_DISPLAY}</span>
            </a>

            <a
              href={WHATSAPP_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
            >
              <MessageCircle size={20} aria-hidden="true" />
              <span>تواصل عبر واتساب</span>
            </a>

            <a href="#calculator" className="btn btn-outline-light btn-lg">
              <Calculator size={20} aria-hidden="true" />
              <span>احسب تقدير النقل</span>
            </a>
          </div>

          <div className="hero-supervisor-note">
            <ShieldCheck size={18} style={{ color: '#F59E0B', flexShrink: 0 }} aria-hidden="true" />
            <span>
              تواصل مباشر بدون وسطاء — اتفق مباشرة مع <strong>{MANAGER_NAME}</strong> على الرقم{' '}
              <strong dir="ltr">{PHONE_DISPLAY}</strong>
            </span>
          </div>
        </div>

        <div className="hero-media">
          <div className="hero-photo-frame">
            <img
              src={heroMovingTruck}
              alt="عربية نقل عفش سريع وآمن مجهزة ومغلقة أمام منزل لنقل الأثاث بعناية"
              className="hero-photo"
              loading="eager"
            />
          </div>
          <div className="hero-floating-card">
            <div>
              <div className="hero-floating-title">عفشك أمانة في إيد أمينة</div>
              <div className="hero-floating-sub">تغليف محكم • تحميل منظم • توصيل لجميع المناطق</div>
            </div>
            <span className="hero-floating-badge">جاهز لخدمتك</span>
          </div>
        </div>
      </div>
    </section>
  );
}
