import {
  Clock,
  Handshake,
  MapPin,
  PackageCheck,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import { WHY_CHOOSE_US, type WhyUsItem } from '../data/content.ts';

function renderFeatureIcon(iconName: WhyUsItem['iconName']) {
  switch (iconName) {
    case 'clock':
      return <Clock size={24} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck size={24} aria-hidden="true" />;
    case 'map':
      return <MapPin size={24} aria-hidden="true" />;
    case 'handshake':
      return <Handshake size={24} aria-hidden="true" />;
    case 'package':
      return <PackageCheck size={24} aria-hidden="true" />;
    case 'phone':
      return <PhoneCall size={24} aria-hidden="true" />;
  }
}

export function WhyChooseUs() {
  return (
    <section id="why-us" className="section section-soft">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">ثقة مبنية على الالتزام</span>
          <h2 className="section-title">لماذا تختار عربية نقل عفش سريع وآمن - أبو الخير؟</h2>
          <p className="section-subtitle">
            نجمع بين سرعة التنفيذ، العناية الفائقة بالأثاث، والوضوح الكامل في الاتفاق من أول اتصال حتى التسليم.
          </p>
        </div>

        <div className="features-grid">
          {WHY_CHOOSE_US.map((item) => (
            <article key={item.id} className="feature-card">
              <div className="feature-icon-box">{renderFeatureIcon(item.iconName)}</div>
              <h3 className="feature-title">{item.title}</h3>
              <p className="feature-desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
