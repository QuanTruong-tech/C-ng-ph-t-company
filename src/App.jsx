import { useEffect } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import './App.css'

function NotFoundPage() {
  useEffect(() => {
    const previousTitle = document.title
    const description = document.querySelector('meta[name="description"]')
    const previousDescription = description?.getAttribute('content')
    const notFoundTitle = 'Không tìm thấy trang | Cường Phát'
    const notFoundDescription =
      'Trang bạn đang tìm không tồn tại. Quay lại trang chủ để xem dịch vụ vệ sinh công nghiệp của Cường Phát.'
    const metadata = [
      ['meta[property="og:title"]', notFoundTitle],
      ['meta[property="og:description"]', notFoundDescription],
      ['meta[name="twitter:title"]', notFoundTitle],
      ['meta[name="twitter:description"]', notFoundDescription],
    ].map(([selector, content]) => {
      const element = document.querySelector(selector)
      const previousContent = element?.getAttribute('content')
      element?.setAttribute('content', content)
      return { element, previousContent }
    })
    const removedMetadata = [
      ...document.querySelectorAll(
        'link[rel="canonical"], meta[property="og:url"], script[type="application/ld+json"]',
      ),
    ].map((element) => ({
      element,
      parent: element.parentNode,
      nextSibling: element.nextSibling,
    }))
    const robots = document.createElement('meta')

    document.title = notFoundTitle
    description?.setAttribute('content', notFoundDescription)
    robots.name = 'robots'
    robots.content = 'noindex, follow'
    document.head.append(robots)
    removedMetadata.forEach(({ element }) => element.remove())

    return () => {
      document.title = previousTitle
      if (description) {
        if (previousDescription !== null && previousDescription !== undefined) {
          description.setAttribute('content', previousDescription)
        } else {
          description.removeAttribute('content')
        }
      }
      metadata.forEach(({ element, previousContent }) => {
        if (element) {
          if (previousContent !== null && previousContent !== undefined) {
            element.setAttribute('content', previousContent)
          } else {
            element.removeAttribute('content')
          }
        }
      })
      robots.remove()
      removedMetadata.forEach(({ element, parent, nextSibling }) => {
        if (parent) {
          if (nextSibling?.parentNode === parent) {
            parent.insertBefore(element, nextSibling)
          } else {
            parent.append(element)
          }
        }
      })
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">
        Bỏ qua điều hướng
      </a>
      <main className="not-found" id="main-content" tabIndex="-1">
        <p className="eyebrow">Trang không tồn tại</p>
        <h1>Không tìm thấy nội dung bạn cần.</h1>
        <Link className="button button--primary" to="/">
          Quay về trang chủ
        </Link>
      </main>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
