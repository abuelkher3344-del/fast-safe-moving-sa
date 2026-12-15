import { useMemo, useState } from 'react';
import { MapPin, MessageCircle, PhoneCall, Search, Truck } from 'lucide-react';
import {
  buildWhatsAppUrl,
  MANAGER_NAME,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
} from '../data/contact.ts';
import {
  REGION_GROUPS,
  SAUDI_CITIES,
  type RegionGroupId,
  type SaudiCity,
} from '../data/regions.ts';

interface CoverageSectionProps {
  onSelectCityForOrder: (cityName: string) => void;
}

export function CoverageSection({ onSelectCityForOrder }: CoverageSectionProps) {
  const [selectedGroup, setSelectedGroup] = useState<RegionGroupId>('all');
  const [query, setQuery] = useState('');

  const filteredCities = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();
    return SAUDI_CITIES.filter((city) => {
      const matchesGroup = selectedGroup === 'all' || city.groupId === selectedGroup;
      if (!matchesGroup) return false;
      if (!cleanQuery) return true;
      return (
        city.name.toLowerCase().includes(cleanQuery) ||
        city.regionName.toLowerCase().includes(cleanQuery)
      );
    });
  }, [selectedGroup, query]);

  const handleRequestCity = (city: SaudiCity) => {
    onSelectCityForOrder(city.name);
    const target = document.getElementById('quick-order');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="coverage" className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">شبكة نقل شاملة في السعودية</span>
          <h2 className="section-title">تغطية جميع مدن ومناطق المملكة العربية السعودية</h2>
          <p className="section-subtitle">
            نخدمك في النقل السريع داخل أحياء مدينتك وكذلك النقل المنظم من مدينة إلى مدينة أخرى في كافة أنحاء المملكة.
          </p>
        </div>

        <div className="coverage-banner">
          <div className="coverage-banner-text">
            <h3>نقل داخل المدينة + نقل بين كافة مدن المملكة</h3>
            <p>
              سواء كانت رحلتك داخل الرياض أو القصيم أو جدة أو الدمام، أو بين أي مدينتين في المملكة،
              تصل إليك عربيتنا في الموعد المتفق عليه بإشراف {MANAGER_NAME}.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(
              `السلام عليكم أستاذ ${MANAGER_NAME}، أود الاستفسار عن نقل عفش وتوفر الموعد.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold"
          >
            <Truck size={19} aria-hidden="true" />
            <span>استفسر عن خط سيرك</span>
          </a>
        </div>

        <div className="coverage-controls">
          <div className="search-box">
            <Search size={19} className="search-icon" aria-hidden="true" />
            <input
              type="search"
              className="search-input"
              aria-label="ابحث باسم المدينة أو المنطقة"
              placeholder="ابحث باسم المدينة أو المنطقة (مثل: الرياض، بريدة، جدة، الدمام)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="region-tabs" role="tablist" aria-label="تصفية حسب المنطقة">
            {REGION_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selectedGroup === group.id}
                className={`region-tab ${selectedGroup === group.id ? 'active' : ''}`}
                onClick={() => setSelectedGroup(group.id)}
              >
                {group.label}
              </button>
            ))}
          </div>
        </div>

        {filteredCities.length > 0 ? (
          <div className="cities-grid">
            {filteredCities.map((city) => {
              const waCityUrl = buildWhatsAppUrl(
                `السلام عليكم أستاذ ${MANAGER_NAME}، أرغب في طلب نقل عفش في/من مدينة ${city.name}.`
              );
              return (
                <article key={city.id} className="city-card">
                  <div className="city-card-top">
                    <div>
                      <h3 className="city-name">{city.name}</h3>
                      <span className="city-region">{city.regionName}</span>
                    </div>
                    <MapPin size={20} style={{ color: '#D98A1E', flexShrink: 0 }} aria-hidden="true" />
                  </div>

                  <div className="city-tags">
                    <span className="city-tag">نقل داخل المدينة</span>
                    <span className="city-tag">نقل بين المدن</span>
                  </div>

                  <div className="city-actions">
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => handleRequestCity(city)}
                    >
                      اطلب نقل لهذه المدينة
                    </button>
                    <a
                      href={waCityUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp btn-sm"
                      aria-label={`واتساب لنقل العفش في ${city.name}`}
                      title={`واتساب ${city.name}`}
                    >
                      <MessageCircle size={17} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="empty-search-card">
            <h4>نغطي جميع محافظات ومراكز المملكة — حتى لو لم تظهر في النتائج المختصرة</h4>
            <p>
              للمدينة أو المحافظة التي تبحث عنها ({query.trim()})، تواصل مباشرة مع {MANAGER_NAME} لتأكيد
              أقرب موعد متاح وتحديد التفاصيل فوراً.
            </p>
            <div className="empty-search-actions">
              <a href={PHONE_TEL_URL} className="btn btn-call">
                <PhoneCall size={18} aria-hidden="true" />
                <span>اتصل الآن: {PHONE_DISPLAY}</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  `السلام عليكم أستاذ ${MANAGER_NAME}، أرغب في نقل عفش لمدينة/منطقة: ${query.trim()}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>اسأل عبر واتساب</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
