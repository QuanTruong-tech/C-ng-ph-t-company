import { useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const navigation = [
  { label: 'Trang chủ', href: '#home' },
  { label: 'Giới thiệu', href: '#about' },
  { label: 'Dịch vụ', href: '#services' },
  { label: 'Thiết bị', href: '#equipment' },
  { label: 'Quy trình', href: '#process' },
]

function BrandMark() {
  return (
    <a className="brand" href="#home" aria-label="Cường Phát — về đầu trang">
      <span className="brand__symbol" aria-hidden="true">
        CP
      </span>
      <span className="brand__name">
        CƯỜNG PHÁT
        <span>VỆ SINH CÔNG NGHIỆP · DỊCH VỤ CHUYÊN NGHIỆP</span>
      </span>
    </a>
  )
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)

  function closeMenu() {
    setMenuOpen(false)
  }

  function handleMenuKeyDown(event) {
    if (event.key === 'Escape' && menuOpen) {
      closeMenu()
      menuButtonRef.current?.focus()
    }
  }

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <BrandMark />
        <nav className="desktop-nav" aria-label="Điều hướng chính">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-contact" href="#contact">
          <span>Liên hệ</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          onKeyDown={handleMenuKeyDown}
        >
          {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
        <nav
          className="mobile-nav"
          id="mobile-navigation"
          aria-label="Điều hướng di động"
          hidden={!menuOpen}
          onKeyDown={handleMenuKeyDown}
        >
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a className="mobile-nav__contact" href="#contact" onClick={closeMenu}>
            Liên hệ Cường Phát <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  )
}

export default SiteHeader
