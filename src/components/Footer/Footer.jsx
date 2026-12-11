import { CONTACT } from '../../data/site';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <p className="footer__signature">
          {CONTACT.name} — {CONTACT.role}
        </p>
        <p className="footer__location">{CONTACT.location}</p>
        <p className="footer__copyright label">
          THP Development © {new Date().getFullYear()}
          <span aria-hidden="true"> · </span>
          <a className="footer__legal" href="/mentions-legales/">
            Mentions légales
          </a>
        </p>
      </div>
    </footer>
  );
}
