import { PML_BRAND_DATA } from '../data/brandData';
import './WhatsAppFloat.css';

export default function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={PML_BRAND_DATA.contact.whatsappLink}
      target="_blank"
      rel="noreferrer"
      title="Chat on WhatsApp"
    >
      <i className="fab fa-whatsapp"></i>
    </a>
  );
}
