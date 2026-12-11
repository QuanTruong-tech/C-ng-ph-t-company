import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Brush,
  Building,
  Building2,
  Check,
  Clock3,
  ClipboardCheck,
  Factory,
  HardHat,
  Hospital,
  PanelsTopLeft,
  School,
  Shield,
  Sofa,
  Sparkles,
} from 'lucide-react'
import { publicCompany } from '../config/public-company.js'
import cleaningHero from '../assets/cleaning-hero.jpg'
import cleaningHeroSmall from '../assets/cleaning-hero-600.jpg'
import cleaningGlass from '../assets/cleaning-glass.jpg'
import cleaningGlassSmall from '../assets/cleaning-glass-600.jpg'
import cleaningFactory from '../assets/cleaning-factory.jpg'
import cleaningFactorySmall from '../assets/cleaning-factory-600.jpg'
import cleaningOffice from '../assets/cleaning-office.jpg'
import cleaningOfficeSmall from '../assets/cleaning-office-600.jpg'
import SectionHeading from '../components/SectionHeading.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import SiteHeader from '../components/SiteHeader.jsx'

const companyServiceArea = `${publicCompany.serviceArea.city}, ${publicCompany.serviceArea.country}`
const companyWebsiteDisplay = new URL(publicCompany.website).host
const formattedEstablishmentDate = new Intl.DateTimeFormat('vi-VN', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'UTC',
}).format(new Date(`${publicCompany.establishmentDate}T00:00:00Z`))

const services = [
  { icon: Building2, title: 'Vệ sinh tòa nhà' },
  { icon: BriefcaseBusiness, title: 'Vệ sinh văn phòng' },
  { icon: Factory, title: 'Vệ sinh nhà xưởng' },
  { icon: PanelsTopLeft, title: 'Vệ sinh kính tòa nhà' },
  { icon: HardHat, title: 'Vệ sinh sau xây dựng' },
  { icon: Hospital, title: 'Vệ sinh bệnh viện' },
  { icon: School, title: 'Vệ sinh trường học' },
  { icon: Sofa, title: 'Vệ sinh thảm và ghế sofa' },
  { icon: Brush, title: 'Vệ sinh công trình và nội thất' },
]

const processSteps = [
  {
    icon: ClipboardCheck,
    title: 'Tiếp nhận nhu cầu',
    description: 'Ghi nhận không gian và mong muốn vệ sinh.',
  },
  {
    icon: Building,
    title: 'Khảo sát khu vực',
    description: 'Tìm hiểu hiện trạng trước khi lên phương án.',
  },
  {
    icon: Check,
    title: 'Thống nhất phương án',
    description: 'Làm rõ phạm vi công việc cùng khách hàng.',
  },
  {
    icon: Sparkles,
    title: 'Thực hiện vệ sinh',
    description: 'Triển khai theo nội dung hai bên đã thống nhất.',
  },
]

const customerBenefits = [
  {
    icon: Sparkles,
    title: 'Không gian sạch sẽ',
    description: 'Hướng đến không gian được chăm sóc sạch sẽ và chỉn chu.',
  },
  {
    icon: Shield,
    title: 'Môi trường làm việc an toàn',
    description: 'Hướng đến môi trường làm việc an toàn hơn cho mọi người.',
  },
  {
    icon: Brush,
    title: 'Dịch vụ vệ sinh chuyên nghiệp',
    description: 'Phạm vi và phương án dịch vụ sẽ được xác nhận theo nhu cầu thực tế.',
  },
]

const referenceImages = [
  {
    image: cleaningOffice,
    smallImage: cleaningOfficeSmall,
    alt: 'Nhân viên vệ sinh đang làm sạch khu vực văn phòng',
    caption: 'Làm sạch không gian văn phòng',
    width: 1019,
    height: 768,
  },
  {
    image: cleaningGlass,
    smallImage: cleaningGlassSmall,
    alt: 'Nhân viên thực hiện vệ sinh kính mặt ngoài tòa nhà',
    caption: 'Vệ sinh kính tòa nhà',
    width: 1000,
    height: 666,
  },
  {
    image: cleaningFactory,
    smallImage: cleaningFactorySmall,
    alt: 'Máy chà sàn công nghiệp đang vệ sinh sàn nhà xưởng',
    caption: 'Làm sạch sàn nhà xưởng',
    width: 1145,
    height: 768,
  },
  {
    image: cleaningHero,
    smallImage: cleaningHeroSmall,
    alt: 'Nhân viên làm sạch văn phòng bằng máy chà sàn công nghiệp',
    caption: 'Thiết bị vệ sinh công nghiệp',
    width: 1020,
    height: 768,
  },
]

const faqItems = [
  {
    question: 'Những nhóm dịch vụ nào đã được Cường Phát xác nhận?',
    answer:
      'Các nhóm dịch vụ trên trang hiện là danh mục tham khảo và đang chờ công ty xác nhận trước khi công bố chính thức.',
  },
  {
    question: 'Các hình ảnh trên website có phải ảnh dự án Cường Phát đã thực hiện không?',
    answer:
      'Website chưa xác nhận các hình ảnh này là ảnh dự án của Cường Phát. Chúng chỉ minh họa lĩnh vực vệ sinh công nghiệp.',
  },
  {
    question: 'Cường Phát sử dụng thiết bị nào và áp dụng quy trình ra sao?',
    answer:
      'Thông tin về thiết bị và quy trình vận hành thực tế đang chờ công ty xác nhận.',
  },
  {
    question: 'Thông tin liên hệ chính thức của công ty ở đâu?',
    answer:
      `Điện thoại: ${publicCompany.telephone}. Khu vực phục vụ: ${publicCompany.serviceArea.city}, ${publicCompany.serviceArea.country}. Email chưa được cung cấp.`,
  },
]

function ResponsiveImage({
  image,
  smallImage,
  alt,
  width,
  height,
  sizes,
  ...imageProps
}) {
  return (
    <img
      src={image}
      srcSet={`${smallImage} 600w, ${image} ${width}w`}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      {...imageProps}
    />
  )
}

function ConfirmationLabel({ children = 'Chờ công ty xác nhận' }) {
  return <span className="confirmation-label">{children}</span>
}

function ImageNote({ children = 'Ảnh minh họa — chưa xác nhận là dự án Cường Phát' }) {
  return <span className="image-note">{children}</span>
}

function HeroSection() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="container hero-section__grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow__line" aria-hidden="true" />
            Dịch vụ vệ sinh công nghiệp chuyên nghiệp
          </p>
          <h1 id="hero-title">
            Giải pháp vệ sinh công nghiệp
            <span>chuyên nghiệp và toàn diện</span>
          </h1>
          <p className="hero-copy__description">
            Cường Phát cung cấp các dịch vụ vệ sinh chuyên nghiệp cho tòa nhà, văn phòng, nhà xưởng
            và nhiều loại không gian khác.
          </p>
          <p className="hero-copy__tagline">
            Giải pháp vệ sinh công nghiệp chuyên nghiệp cho không gian sạch và môi trường làm việc
            an toàn.
          </p>
          <div className="hero-actions">
            <a className="button button--primary" href="#services">
              Khám phá dịch vụ
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="button button--outline" href="#contact">
              Liên hệ tư vấn
            </a>
          </div>
          <a className="text-link hero-copy__more" href="#about">
            Tìm hiểu về Cường Phát <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="hero-visual">
          <div className="hero-visual__image-frame">
            <ResponsiveImage
              className="hero-visual__image"
              image={cleaningHero}
              smallImage={cleaningHeroSmall}
              alt="Nhân viên làm sạch văn phòng bằng máy chà sàn công nghiệp"
              width={1020}
              height={768}
              sizes="(min-width: 900px) 44vw, 100vw"
              fetchPriority="high"
              decoding="async"
            />
            <span className="photo-caption">Vệ sinh chuyên nghiệp</span>
          </div>
          <div className="hero-visual__accent" aria-hidden="true" />
          <div className="hero-visual__card">
            <span className="hero-visual__card-icon" aria-hidden="true">
              <Sparkles size={20} />
            </span>
            <span>
              <strong>Vệ sinh công nghiệp</strong>
              <small>Không gian sạch, an toàn</small>
            </span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </div>
        </div>
      </div>
      <a className="scroll-cue" href="#about">
        Khám phá thêm <ArrowDown size={15} aria-hidden="true" />
      </a>
    </section>
  )
}

function AboutSection() {
  return (
    <section className="about-section section-pad" id="about" aria-labelledby="about-title">
      <div className="container about-section__grid">
        <div className="about-visual">
          <ResponsiveImage
            image={cleaningOffice}
            smallImage={cleaningOfficeSmall}
            alt="Nhân viên vệ sinh đang làm sạch khu vực văn phòng"
            width={1019}
            height={768}
            sizes="(min-width: 900px) 42vw, 100vw"
            loading="lazy"
            decoding="async"
          />
          <ImageNote />
        </div>
        <div className="about-copy">
          <SectionHeading
            id="about-title"
            eyebrow="Về Cường Phát"
            title="Chuyên dịch vụ vệ sinh công nghiệp."
            description={`${publicCompany.shortName} cung cấp dịch vụ vệ sinh nhà cửa và các công trình khác tại ${companyServiceArea}.`}
          />
          <p className="body-copy">
            Hoạt động chính của công ty là {publicCompany.primaryActivity}
          </p>
          <div className="company-profile" aria-labelledby="company-profile-title">
            <h3 id="company-profile-title">Thông tin doanh nghiệp</h3>
            <dl>
              <div>
                <dt>Tên pháp lý</dt>
                <dd>{publicCompany.legalName}</dd>
              </div>
              <div>
                <dt>Tên tiếng Anh</dt>
                <dd>{publicCompany.englishName}</dd>
              </div>
              <div>
                <dt>Tên viết tắt</dt>
                <dd>{publicCompany.shortName}</dd>
              </div>
              <div>
                <dt>Mã số thuế</dt>
                <dd>{publicCompany.taxId}</dd>
              </div>
              <div>
                <dt>Điện thoại</dt>
                <dd>
                  <a href={`tel:${publicCompany.telephone}`}>{publicCompany.telephone}</a>
                </dd>
              </div>
              <div>
                <dt>Ngày thành lập</dt>
                <dd>{formattedEstablishmentDate}</dd>
              </div>
              <div>
                <dt>Người đại diện</dt>
                <dd>{publicCompany.representative}</dd>
              </div>
              <div>
                <dt>Tình trạng</dt>
                <dd>
                  {publicCompany.businessStatus === 'Active'
                    ? 'Đang hoạt động'
                    : publicCompany.businessStatus}
                </dd>
              </div>
              <div>
                <dt>Lĩnh vực</dt>
                <dd>{publicCompany.industryVi}</dd>
              </div>
              <div>
                <dt>Hoạt động chính</dt>
                <dd>
                  {publicCompany.primaryActivity} (mã ngành {publicCompany.businessCode})
                </dd>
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
          </div>
          <p className="about-copy__notice">
            <ConfirmationLabel>
              Danh mục và phạm vi dịch vụ cần Cường Phát xác nhận
            </ConfirmationLabel>
          </p>
          <a className="text-link text-link--green" href="#services">
            Xem các nhóm dịch vụ <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}

function ServicesSection() {
  return (
    <section className="services-section section-pad" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-topline">
          <SectionHeading
            id="services-title"
            eyebrow="Dịch vụ"
            title="Vệ sinh chuyên nghiệp cho nhiều không gian."
            description="Các nhóm dịch vụ dưới đây là danh mục tham khảo, cần được công ty xác nhận trước khi công bố."
          />
          <a className="text-link section-topline__link" href="#contact">
            Hỏi về dịch vụ <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="service-grid">
          {services.map(({ icon: Icon, title }) => (
            <article className="service-card" key={title}>
              <div className="service-card__top">
                <span className="service-card__icon">
                  <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="service-card__status-icon" aria-hidden="true">
                  <Clock3 size={15} />
                </span>
              </div>
              <h3>{title}</h3>
              <ConfirmationLabel />
            </article>
          ))}
        </div>
        <figure className="service-feature">
          <div className="service-feature__image">
            <ResponsiveImage
              image={cleaningGlass}
              smallImage={cleaningGlassSmall}
              alt="Nhân viên thực hiện vệ sinh kính mặt ngoài tòa nhà"
              width={1000}
              height={666}
              sizes="(min-width: 620px) 55vw, 100vw"
              loading="lazy"
              decoding="async"
            />
            <ImageNote />
          </div>
          <figcaption className="service-feature__caption">
            <span className="eyebrow">Hạng mục tham khảo</span>
            <h3>Vệ sinh kính tòa nhà</h3>
            <p>
              Hình ảnh minh họa cho nhóm dịch vụ; phạm vi thực tế cần được Cường Phát xác nhận.
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function EquipmentSection() {
  return (
    <section className="equipment-section" id="equipment" aria-labelledby="equipment-title">
      <div className="container equipment-section__grid">
        <div className="equipment-section__copy">
          <p className="eyebrow eyebrow--light">Thiết bị vệ sinh</p>
          <h2 id="equipment-title">Thiết bị vệ sinh công nghiệp.</h2>
          <p>
            Hình ảnh minh họa máy chà sàn trong nhà xưởng. Thông tin về thiết bị và máy móc Cường
            Phát thực tế sử dụng sẽ được xác nhận trước khi công bố.
          </p>
          <ConfirmationLabel>
            Chủng loại thiết bị thực tế đang chờ xác nhận
          </ConfirmationLabel>
        </div>
        <figure className="equipment-section__image">
          <ResponsiveImage
            image={cleaningFactory}
            smallImage={cleaningFactorySmall}
            alt="Máy chà sàn công nghiệp đang vệ sinh sàn nhà xưởng"
            width={1145}
            height={768}
            sizes="(min-width: 620px) 52vw, 100vw"
            loading="lazy"
            decoding="async"
          />
          <ImageNote />
        </figure>
      </div>
    </section>
  )
}

function ReferenceGallerySection() {
  return (
    <section
      className="reference-gallery-section section-pad"
      id="gallery"
      aria-labelledby="gallery-title"
    >
      <div className="container">
        <SectionHeading
          id="gallery-title"
          eyebrow="Hình ảnh tham khảo"
          title="Hình ảnh dịch vụ vệ sinh."
          description="Các ảnh được cung cấp để sử dụng trên website và chỉ mang tính minh họa; chưa xác nhận là ảnh dự án Cường Phát."
        />
        <div className="reference-gallery-grid">
          {referenceImages.map((item) => (
            <figure className="reference-gallery-card" key={item.caption}>
              <ResponsiveImage
                image={item.image}
                smallImage={item.smallImage}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(min-width: 900px) 25vw, (min-width: 620px) 50vw, 100vw"
                loading="lazy"
                decoding="async"
              />
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProcessSection() {
  return (
    <section className="process-section section-pad" id="process" aria-labelledby="process-title">
      <div className="container">
        <div className="section-topline">
          <SectionHeading
            id="process-title"
            eyebrow="Quy trình dịch vụ"
            title="Từng bước hướng đến không gian sạch."
            description="Quy trình dưới đây là nội dung tham khảo, chưa được xác nhận là quy trình vận hành thực tế."
          />
          <ConfirmationLabel>Quy trình cần Cường Phát xác nhận</ConfirmationLabel>
        </div>
        <ol className="process-grid">
          {processSteps.map(({ icon: Icon, title, description }, index) => (
            <li className="process-card" key={title}>
              <div className="process-card__top">
                <span className="process-card__icon">
                  <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="process-card__number">0{index + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function BenefitsSection() {
  return (
    <section className="benefits-section section-pad" aria-labelledby="benefits-title">
      <div className="container">
        <SectionHeading
          id="benefits-title"
          eyebrow="Giá trị dịch vụ"
          title="Không gian sạch và môi trường làm việc an toàn."
          description="Định hướng thương hiệu Cường Phát; kết quả cụ thể tùy thuộc vào phạm vi dịch vụ và cần doanh nghiệp xác nhận."
        />
        <div className="benefits-grid">
          {customerBenefits.map(({ icon: Icon, title, description }) => (
            <article className="benefit-card" key={title}>
              <span className="benefit-card__icon">
                <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQSection() {
  return (
    <section className="faq-section section-pad" id="faq" aria-labelledby="faq-title">
      <div className="container">
        <SectionHeading
          id="faq-title"
          eyebrow="Câu hỏi thường gặp"
          title="Thông tin rõ ràng, không phỏng đoán."
          description="Các nội dung chưa được công ty xác nhận được ghi rõ để khách hàng tiện theo dõi."
        />
        <div className="faq-list">
          {faqItems.map(({ question, answer }) => (
            <details className="faq-item" key={question}>
              <summary>
                {question}
                <span className="faq-item__icon" aria-hidden="true">
                  +
                </span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section className="contact-section section-pad" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-panel">
          <div className="contact-panel__ornament" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="contact-panel__content">
            <p className="eyebrow eyebrow--light">Liên hệ Cường Phát</p>
            <h2 id="contact-title">Cần tư vấn dịch vụ vệ sinh?</h2>
            <p>
              Kết nối với Cường Phát để trao đổi về nhu cầu vệ sinh cho không gian của bạn.
            </p>
          </div>
          <a className="button button--light" href="#contact-details">
            Thông tin liên hệ <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="contact-details" id="contact-details">
          <h3>Thông tin liên hệ chính thức</h3>
          <p>{publicCompany.legalName}</p>
          <ul>
            <li>
              Điện thoại: <a href={`tel:${publicCompany.telephone}`}>{publicCompany.telephone}</a>
            </li>
            <li>Email: Chưa được cung cấp</li>
            <li>Khu vực phục vụ: {companyServiceArea}</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Bỏ qua điều hướng
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex="-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <EquipmentSection />
        <ReferenceGallerySection />
        <ProcessSection />
        <BenefitsSection />
        <FAQSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}

export default HomePage
