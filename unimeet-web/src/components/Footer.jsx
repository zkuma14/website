import { COMPANY_INFO, SITE_LINKS } from '../data/unimeetData';

export default function Footer({ onOpenModal }) {
  return (
    <footer id="company" className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="corp-details">
            <p className="corp-name">{COMPANY_INFO.name}</p>
            <p>
              대표자 : {COMPANY_INFO.ceo} | 사업자등록번호 : {COMPANY_INFO.businessNumber}
            </p>
            <p>주소 : {COMPANY_INFO.address}</p>
            <p>
              문의 메일 : {COMPANY_INFO.email} | 대표 전화 : {COMPANY_INFO.phone}
            </p>
          </div>

          <div className="footer-social">
            <a
              href={SITE_LINKS.playStore}
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Play
            </a>
            <a
              href={SITE_LINKS.appStore}
              target="_blank"
              rel="noopener noreferrer"
            >
              App Store
            </a>
            <a
              href={SITE_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="legal-btns">
            <button type="button" onClick={() => onOpenModal({ type: 'terms' })}>
              이용약관
            </button>
            <button type="button" onClick={() => onOpenModal({ type: 'privacy' })}>
              개인정보처리방침
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              맨 위로
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
