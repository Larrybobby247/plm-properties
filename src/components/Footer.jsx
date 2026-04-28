import { PML_BRAND_DATA } from '../data/brandData';
import './Footer.css';

export default function Footer() {
  const { contact, brandName } = PML_BRAND_DATA;
  return (
    <footer>
      <p>© {new Date().getFullYear()} <span>{brandName}</span>. All rights reserved. · {contact.address}</p>
      <p style={{ marginTop: '6px' }}>{contact.footerDescription}</p>
    </footer>
  );
}
