import { CheckCircle2 } from 'lucide-react';
import fragilePackingImg from '../assets/images/fragile-packing.jpg';
import intercityDeliveryImg from '../assets/images/intercity-delivery.svg';
import truckLoadingImg from '../assets/images/truck-loading.svg';
import { PROCESS_STEPS } from '../data/content.ts';

const VISUAL_GALLERY = [
  {
    src: fragilePackingImg,
    alt: 'تغليف وحماية القطع الحساسة والزجاج والشاشات والأثاث الخشبي بالبطانيات والزوايا الواقية',
    title: 'تغليف وحماية القطع الحساسة والزجاج',
    caption: 'حماية مزدوجة للشاشات والزجاج والأخشاب باستخدام الفقاعات الهوائية والأغطية المبطنة.',
  },
  {
    src: truckLoadingImg,
    alt: 'ترتيب التحميل المنظم داخل عربة النقل المغلقة وتثبيت الأثاث والأجهزة بالأحزمة',
    title: 'ترتيب وتثبيت منظم داخل العربة',
    caption: 'توزيع متوازن للأثاث والأجهزة داخل العربة مع أحزمة تثبيت تمنع الحركة أثناء السير.',
  },
  {
    src: intercityDeliveryImg,
    alt: 'عربة نقل عفش حديثة ومغلقة تسير بأمان على طريق سريع بين مدن المملكة العربية السعودية',
    title: 'توصيل آمن وسريع بين جميع مدن المملكة',
    caption: 'عربة مجهزة للرحلات داخل المدينة وبين كافة مناطق المملكة بالتزام تام بالمواعيد.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">خطوات منظمة لراحة بالك</span>
          <h2 className="section-title">كيف نعمل ونحافظ على عفشك؟</h2>
          <p className="section-subtitle">
            ننقل لك من الباب للباب بسرعة وانتظام عبر أربع خطوات واضحة تضمن سلامة كل قطعة في منزلك أو مكتبك.
          </p>
        </div>

        <div className="steps-grid">
          {PROCESS_STEPS.map((step) => (
            <article key={step.number} className="step-card">
              <div className="step-number">{step.number}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.description}</p>
              <div className="step-pill">
                <CheckCircle2 size={15} aria-hidden="true" />
                <span>{step.reassurance}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="gallery-grid">
          {VISUAL_GALLERY.map((item) => (
            <figure key={item.title} className="gallery-card" style={{ margin: 0 }}>
              <div className="gallery-img-wrap">
                <img src={item.src} alt={item.alt} className="gallery-img" loading="lazy" />
              </div>
              <figcaption className="gallery-body">
                <h3 className="gallery-title">{item.title}</h3>
                <p className="gallery-caption">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
