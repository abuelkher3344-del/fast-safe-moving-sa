import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  PhoneCall,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  MANAGER_NAME,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
} from '../data/contact.ts';
import {
  buildQuickOrderWhatsAppMessage,
  validateSaudiPhoneInput,
} from '../utils/estimator.ts';

interface QuickOrderFormProps {
  prefilledFromCity?: string;
}

interface FormErrors {
  customerName?: string;
  customerPhone?: string;
  fromLocation?: string;
  toLocation?: string;
}

interface SubmittedOrderState {
  message: string;
  waUrl: string;
}

const FURNITURE_TYPES = [
  'شقة سكنية كاملة',
  'غرفة واحدة / شحنة صغيرة',
  'فيلا / منزل كبير',
  'مكاتب وأثاث تجاري',
  'قطع منفردة / أجهزة وزجاج',
];

export function QuickOrderForm({ prefilledFromCity }: QuickOrderFormProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [fromLocation, setFromLocation] = useState('');
  const [toLocation, setToLocation] = useState('');
  const [furnitureType, setFurnitureType] = useState(FURNITURE_TYPES[0]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedOrderState | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefilledFromCity) {
      setFromLocation(prefilledFromCity);
      setErrors((prev) => ({ ...prev, fromLocation: undefined }));
    }
  }, [prefilledFromCity]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    const nextErrors: FormErrors = {};
    if (customerName.trim().length < 2) {
      nextErrors.customerName = 'يرجى كتابة اسمك الكريم.';
    }
    if (!validateSaudiPhoneInput(customerPhone)) {
      nextErrors.customerPhone = 'يرجى إدخال رقم جوال سعودي صحيح للتواصل معك.';
    }
    if (fromLocation.trim().length < 2) {
      nextErrors.fromLocation = 'يرجى تحديد المدينة أو الحي الذي سيتم التحميل منه.';
    }
    if (toLocation.trim().length < 2) {
      nextErrors.toLocation = 'يرجى تحديد مدينة أو حي الوصول.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const message = buildQuickOrderWhatsAppMessage({
      customerName,
      customerPhone,
      fromLocation,
      toLocation,
      furnitureType,
      notes,
    });
    const waUrl = buildWhatsAppUrl(message);

    setSubmitted({ message, waUrl });
    setCopied(false);

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="quick-order" className="section section-soft">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">حجز سريع ومباشر</span>
          <h2 className="section-title">نموذج طلب نقل سريع</h2>
          <p className="section-subtitle">
            عبّئ بيانات النقل في ثوانٍ وسنجهز لك رسالة مرتبة تفتح مباشرة في واتساب {MANAGER_NAME} لتأكيد الموعد والسعر.
          </p>
        </div>

        <div className="order-layout">
          <div className="order-info-card">
            <h3>تواصل مباشر مع {MANAGER_NAME}</h3>
            <p>
              ننقل لك من الباب للباب بسرعة وانتظام مع حماية كاملة للأثاث والأجهزة والزجاج أثناء الطريق في جميع مدن ومناطق المملكة.
            </p>

            <ul className="order-reassurances">
              <li>
                <CheckCircle2 size={19} style={{ color: '#F59E0B', flexShrink: 0 }} aria-hidden="true" />
                <span>عفشك أمانة في إيد أمينة من البداية للنهاية</span>
              </li>
              <li>
                <CheckCircle2 size={19} style={{ color: '#F59E0B', flexShrink: 0 }} aria-hidden="true" />
                <span>اتفاق واضح ومباشر بدون وسطاء أو عمولات</span>
              </li>
              <li>
                <CheckCircle2 size={19} style={{ color: '#F59E0B', flexShrink: 0 }} aria-hidden="true" />
                <span>تغطية شاملة داخل المدينة وبين كافة مدن المملكة</span>
              </li>
              <li>
                <CheckCircle2 size={19} style={{ color: '#F59E0B', flexShrink: 0 }} aria-hidden="true" />
                <span>رد فوري عبر الجوال أو واتساب</span>
              </li>
            </ul>

            <div className="order-direct-box">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800 }}>
                <ShieldCheck size={18} style={{ color: '#F59E0B' }} aria-hidden="true" />
                <span>أو تواصل فوراً بضغطة واحدة:</span>
              </div>
              <a href={PHONE_TEL_URL} className="btn btn-gold">
                <PhoneCall size={18} aria-hidden="true" />
                <span>اتصل الآن: {PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>

          <div className="order-form-card">
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div>
                  <label htmlFor="order-name" className="field-label">
                    اسم العميل *
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    className={`form-control ${errors.customerName ? 'invalid' : ''}`}
                    placeholder="اكتب اسمك الكريم"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (errors.customerName) setErrors((p) => ({ ...p, customerName: undefined }));
                    }}
                  />
                  {errors.customerName && <div className="field-error">{errors.customerName}</div>}
                </div>

                <div>
                  <label htmlFor="order-phone" className="field-label">
                    رقم جوال العميل *
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    dir="rtl"
                    className={`form-control ${errors.customerPhone ? 'invalid' : ''}`}
                    placeholder="أدخل رقم جوالك للتواصل"
                    value={customerPhone}
                    onChange={(e) => {
                      setCustomerPhone(e.target.value);
                      if (errors.customerPhone) setErrors((p) => ({ ...p, customerPhone: undefined }));
                    }}
                  />
                  {errors.customerPhone && <div className="field-error">{errors.customerPhone}</div>}
                </div>

                <div>
                  <label htmlFor="order-from" className="field-label">
                    من مدينة / حي *
                  </label>
                  <input
                    id="order-from"
                    type="text"
                    className={`form-control ${errors.fromLocation ? 'invalid' : ''}`}
                    placeholder="مثال: الرياض - حي الملقا"
                    value={fromLocation}
                    onChange={(e) => {
                      setFromLocation(e.target.value);
                      if (errors.fromLocation) setErrors((p) => ({ ...p, fromLocation: undefined }));
                    }}
                  />
                  {errors.fromLocation && <div className="field-error">{errors.fromLocation}</div>}
                </div>

                <div>
                  <label htmlFor="order-to" className="field-label">
                    إلى مدينة / حي *
                  </label>
                  <input
                    id="order-to"
                    type="text"
                    className={`form-control ${errors.toLocation ? 'invalid' : ''}`}
                    placeholder="مثال: بريدة - حي الصفراء"
                    value={toLocation}
                    onChange={(e) => {
                      setToLocation(e.target.value);
                      if (errors.toLocation) setErrors((p) => ({ ...p, toLocation: undefined }));
                    }}
                  />
                  {errors.toLocation && <div className="field-error">{errors.toLocation}</div>}
                </div>

                <div className="form-full">
                  <label htmlFor="order-type" className="field-label">
                    نوع العفش
                  </label>
                  <select
                    id="order-type"
                    className="form-control"
                    value={furnitureType}
                    onChange={(e) => setFurnitureType(e.target.value)}
                  >
                    {FURNITURE_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-full">
                  <label htmlFor="order-notes" className="field-label">
                    ملاحظات إضافية (اختياري)
                  </label>
                  <textarea
                    id="order-notes"
                    rows={3}
                    className="form-control"
                    placeholder="اذكر الدور، وجود مصعد، قطع زجاجية، أو الموعد المناسب..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <div className="form-full">
                  <button type="submit" className="btn btn-whatsapp btn-lg" style={{ width: '100%' }}>
                    <Send size={19} aria-hidden="true" />
                    <span>إرسال الطلب عبر واتساب إلى {MANAGER_NAME}</span>
                  </button>
                </div>
              </div>
            </form>

            {submitted && (
              <div className="order-confirmation" role="status">
                <h4>
                  <CheckCircle2 size={20} aria-hidden="true" />
                  <span>تم تجهيز رسالة طلبك بنجاح</span>
                </h4>
                <pre className="order-preview-pre">{submitted.message}</pre>
                <div className="order-confirm-actions">
                  <a
                    href={submitted.waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp btn-sm"
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>افتح محادثة واتساب الآن</span>
                  </a>
                  <button type="button" className="btn btn-outline btn-sm" onClick={handleCopy}>
                    {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
                    <span>{copied ? 'تم نسخ نص الطلب' : 'نسخ تفاصيل الطلب'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
