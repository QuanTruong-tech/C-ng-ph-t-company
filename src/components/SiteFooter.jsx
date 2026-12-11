import { ArrowUpRight } from 'lucide-react'
import { publicCompany } from '../config/public-company.js'

const footerLinks = [
  { label: 'Giới thiệu', href: '#about' },
  { label: 'Dịch vụ', href: '#services' },
  { label: 'Hình ảnh tham khảo', href: '#gallery' },
  { label: 'Câu hỏi thường gặp', href: '#faq' },
  { label: 'Thiết bị vệ sinh', href: '#equipment' },
  { label: 'Quy trình', href: '#process' },
  { label: 'Liên hệ', href: '#contact' },
]

const companyServiceArea = `${publicCompany.serviceArea.city}, ${publicCompany.serviceArea.country}`
const companyWebsiteDisplay = new URL(publicCompany.website).host

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <a className="brand brand--footer" href="#home" aria-label="Cường Phát — về đầu trang">
              <span className="brand__symbol" aria-hidden="true">
                CP
              </span>
              <span className="brand__name">
                CƯỜNG PHÁT
                <span>VỆ SINH CÔNG NGHIỆP · DỊCH VỤ CHUYÊN NGHIỆP</span>
              </span>
            </a>
            <p>{publicCompany.legalName}</p>
            <p>{publicCompany.englishName}</p>
            <p className="site-footer__identity">
              {publicCompany.shortName} · Mã số thuế {publicCompany.taxId}
            </p>
          </div>
          <div className="site-footer__links">
            <h2>Khám phá</h2>
            <ul>
              {footerLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="site-footer__contact">
            <h2>Thông tin công ty</h2>
            <dl className="site-footer__company-details">
              <div>
                <dt>Điện thoại</dt>
                <dd>
                  <a href={`tel:${publicCompany.telephone}`}>{publicCompany.telephone}</a>
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>Chưa được cung cấp</dd>
              </div>
              <div>
                <dt>Khu vực phục vụ</dt>
                <dd>{companyServiceArea}</dd>
              </div>
              <div>
                <dt>Website</dt>
                <dd>
                  <a href={publicCompany.website}>{companyWebsiteDisplay}</a>
                </dd>
              </div>
            </dl>
            <a href="#contact" className="footer-cta">
              Liên hệ tư vấn <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>© {publicCompany.shortName}</span>
          <a href="#home">Về đầu trang ↑</a>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
