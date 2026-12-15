import { useState } from 'react';
import { Menu, MessageCircle, PhoneCall, ShieldCheck, Truck, X } from 'lucide-react';
import {
  BRAND_NAME,
  MANAGER_NAME,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
  WHATSAPP_BASE_URL,
} from '../data/contact.ts';

const NAV_ITEMS = [
  { href: '#how-it-works', label: 'كيف نعمل' },
  { href: '#why-us', label: 'لماذا تختارنا' },
  { href: '#coverage', label: 'تغطية المملكة' },
  { href: '#calculator', label: 'حاسبة التقدير' },
  { href: '#quick-order', label: 'طلب نقل سريع' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-topbar">
        <div className="container header-topbar-inner">
          <span className="header-topbar-item">
            <ShieldCheck size={16} aria-hidden="true" />
            <span>إشراف وتنسيق مباشر: {MANAGER_NAME} — نقل لجميع مناطق المملكة</span>
          </span>
          <span className="header-topbar-item">
            <span>اتصال وواتساب مباشر:</span>
            <a href={PHONE_TEL_URL} dir="ltr" style={{ fontWeight: 800, color: '#FDE68A' }}>
              {PHONE_DISPLAY}
            </a>
          </span>
        </div>
      </div>

      <div className="container header-main">
        <a href="#top" className="brand-link" aria-label={`${BRAND_NAME} - ${MANAGER_NAME}`}>
          <div className="brand-logo" aria-hidden="true">
            <Truck size={24} />
          </div>
          <div className="brand-text">
            <span className="brand-title">{BRAND_NAME}</span>
            <span className="brand-subtitle">{MANAGER_NAME} • نقل لجميع مناطق المملكة</span>
          </div>
        </a>

        <nav className="nav-desktop" aria-label="التنقل الرئيسي">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href={PHONE_TEL_URL} className="btn btn-call btn-sm">
            <PhoneCall size={17} aria-hidden="true" />
            <span>اتصل الآن {PHONE_DISPLAY}</span>
          </a>
          <a
            href={WHATSAPP_BASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-sm"
          >
            <MessageCircle size={17} aria-hidden="true" />
            <span>واتساب مباشر</span>
          </a>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <nav className="mobile-drawer-links" aria-label="قائمة الجوال">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-drawer-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="mobile-drawer-actions">
          <a href={PHONE_TEL_URL} className="btn btn-call btn-sm">
            <PhoneCall size={16} aria-hidden="true" />
            <span>اتصل {PHONE_DISPLAY}</span>
          </a>
          <a
            href={WHATSAPP_BASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-sm"
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>واتساب مباشر</span>
          </a>
        </div>
      </div>
    </header>
  );
}
