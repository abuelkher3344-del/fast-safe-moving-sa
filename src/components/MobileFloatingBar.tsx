import { MessageCircle, PhoneCall } from 'lucide-react';
import {
  MANAGER_NAME,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
  WHATSAPP_BASE_URL,
} from '../data/contact.ts';

export function MobileFloatingBar() {
  return (
    <>
      <div className="mobile-sticky-bar" role="region" aria-label="أزرار التواصل السريع">
        <a href={PHONE_TEL_URL} className="btn btn-call">
          <PhoneCall size={18} aria-hidden="true" />
          <span>اتصل: {PHONE_DISPLAY}</span>
        </a>
        <a
          href={WHATSAPP_BASE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp"
        >
          <MessageCircle size={18} aria-hidden="true" />
          <span>واتساب {MANAGER_NAME}</span>
        </a>
      </div>

      <div className="desktop-floating-dock" aria-label="تواصل سريع">
        <a
          href={WHATSAPP_BASE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="dock-pill btn-whatsapp"
        >
          <MessageCircle size={19} aria-hidden="true" />
          <span>واتساب {MANAGER_NAME}</span>
        </a>
        <a href={PHONE_TEL_URL} className="dock-pill btn-gold">
          <PhoneCall size={19} aria-hidden="true" />
          <span>{PHONE_DISPLAY}</span>
        </a>
      </div>
    </>
  );
}
