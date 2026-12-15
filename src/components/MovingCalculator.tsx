import { useMemo, useState } from 'react';
import { AlertCircle, Calculator, Check, MessageCircle, PhoneCall } from 'lucide-react';
import {
  buildWhatsAppUrl,
  MANAGER_NAME,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
} from '../data/contact.ts';
import { getDistanceTier, SAUDI_CITIES } from '../data/regions.ts';
import {
  ADDON_LABELS,
  buildEstimateWhatsAppMessage,
  estimateMoveCost,
  FURNITURE_SIZE_LABELS,
  MOVE_SCOPE_LABELS,
  type AddonKey,
  type FurnitureSize,
  type MoveScope,
} from '../utils/estimator.ts';

const SIZE_KEYS: FurnitureSize[] = ['room', 'apartment', 'villa', 'office'];
const SCOPE_KEYS: MoveScope[] = ['intra_city', 'inter_city'];
const ADDON_KEYS: AddonKey[] = ['disassembly', 'packing', 'extra_labor'];

export function MovingCalculator() {
  const [size, setSize] = useState<FurnitureSize>('apartment');
  const [scope, setScope] = useState<MoveScope>('intra_city');
  const [fromCityId, setFromCityId] = useState<string>('riyadh');
  const [toCityId, setToCityId] = useState<string>('buraidah');
  const [addons, setAddons] = useState<AddonKey[]>(['packing']);

  const toggleAddon = (key: AddonKey) => {
    setAddons((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const fromCity = SAUDI_CITIES.find((c) => c.id === fromCityId);
  const toCity = SAUDI_CITIES.find((c) => c.id === toCityId);

  const estimateInput = useMemo(
    () => ({
      size,
      scope,
      distanceTier:
        scope === 'inter_city' ? getDistanceTier(fromCityId, toCityId) : undefined,
      fromCityName: fromCity?.name,
      toCityName: toCity?.name,
      addons,
    }),
    [size, scope, fromCityId, toCityId, fromCity?.name, toCity?.name, addons]
  );

  const result = useMemo(() => estimateMoveCost(estimateInput), [estimateInput]);

  const whatsAppUrl = useMemo(() => {
    const message = buildEstimateWhatsAppMessage(estimateInput, result);
    return buildWhatsAppUrl(message);
  }, [estimateInput, result]);

  return (
    <section id="calculator" className="section section-navy">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">
            <Calculator size={16} aria-hidden="true" />
            <span>حاسبة سريعة وواضحة</span>
          </span>
          <h2 className="section-title">حاسبة تقدير مبدئية لنقل العفش</h2>
          <p className="section-subtitle">
            اختر حجم العفش ونطاق النقل والخدمات الإضافية لتحصل على تقدير مبدئي فوري، ثم أرسله مباشرة إلى {MANAGER_NAME} عبر واتساب.
          </p>
        </div>

        <div className="calc-layout">
          <div className="calc-panel">
            <div className="calc-group">
              <span className="calc-label">1. نوع وحجم العفش</span>
              <div className="option-grid-2">
                {SIZE_KEYS.map((key) => {
                  const selected = size === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      className={`option-btn ${selected ? 'selected' : ''}`}
                      aria-pressed={selected}
                      onClick={() => setSize(key)}
                    >
                      <span>{FURNITURE_SIZE_LABELS[key]}</span>
                      {selected && <Check size={18} aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="calc-group">
              <span className="calc-label">2. المسافة ونطاق النقل</span>
              <div className="option-grid-2">
                {SCOPE_KEYS.map((key) => {
                  const selected = scope === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      className={`option-btn ${selected ? 'selected' : ''}`}
                      aria-pressed={selected}
                      onClick={() => setScope(key)}
                    >
                      <span>{MOVE_SCOPE_LABELS[key]}</span>
                      {selected && <Check size={18} aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>

              {scope === 'inter_city' && (
                <div className="route-selects">
                  <div>
                    <label htmlFor="calc-from-city" className="field-label">
                      من مدينة
                    </label>
                    <select
                      id="calc-from-city"
                      className="form-control"
                      value={fromCityId}
                      onChange={(e) => setFromCityId(e.target.value)}
                    >
                      {SAUDI_CITIES.map((city) => (
                        <option key={city.id} value={city.id}>
                          {city.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="calc-to-city" className="field-label">
                      إلى مدينة
                    </label>
                    <select
                      id="calc-to-city"
                      className="form-control"
                      value={toCityId}
                      onChange={(e) => setToCityId(e.target.value)}
                    >
                      {SAUDI_CITIES.map((city) => (
                        <option key={city.id} value={city.id}>
                          {city.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </div>

            <div className="calc-group">
              <span className="calc-label">3. خدمات إضافية اختيارية</span>
              <div className="addon-list">
                {ADDON_KEYS.map((key) => {
                  const checked = addons.includes(key);
                  return (
                    <label
                      key={key}
                      className={`addon-item ${checked ? 'selected' : ''}`}
                    >
                      <span className="addon-left">
                        <input
                          type="checkbox"
                          className="addon-checkbox"
                          checked={checked}
                          onChange={() => toggleAddon(key)}
                        />
                        <span>{ADDON_LABELS[key]}</span>
                      </span>
                      <span style={{ fontSize: '0.84rem', color: '#475569' }}>
                        {checked ? 'مضاف' : 'اختياري'}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          <aside className="calc-result-card" aria-live="polite">
            <span className="estimate-badge">التقدير المبدئي التقريبي</span>
            <div className="estimate-price">
              {result.minSar} – {result.maxSar} ريال
            </div>
            <div className="estimate-summary">
              <div>{result.summaryLabel}</div>
              <div style={{ marginTop: 4, color: '#64748b', fontSize: '0.88rem' }}>
                {result.distanceTierLabel}
              </div>
            </div>

            <div className="estimate-disclaimer">
              <AlertCircle size={20} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <span>
                تنبيه: هذا تقدير مبدئي تقريبي فقط، والسعر النهائي يُتفق عليه مباشرة مع {MANAGER_NAME}{' '}
                على الرقم <strong dir="ltr">{PHONE_DISPLAY}</strong> حسب كمية الأثاث والأدوار.
              </span>
            </div>

            <div className="calc-result-actions">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                <MessageCircle size={20} aria-hidden="true" />
                <span>أرسل هذا التقدير عبر واتساب إلى {MANAGER_NAME}</span>
              </a>
              <a href={PHONE_TEL_URL} className="btn btn-call">
                <PhoneCall size={18} aria-hidden="true" />
                <span>اتصل بالرقم: {PHONE_DISPLAY}</span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
