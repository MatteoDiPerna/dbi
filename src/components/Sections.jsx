import { Link, NavLink } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import {
  blogs,
  featureLabels,
  navLinks,
  pageLinks,
  pricingPlans,
  projects,
  services,
  team,
  testimonials,
} from "../data/siteData";

export function Spinner({ loading }) {
  return (
    <div id="spinner" className={`${loading ? "show " : ""}w-100 vh-100 bg-white position-fixed translate-middle top-50 start-50 d-flex align-items-center justify-content-center`}>
      <div className="spinner-grow text-primary" role="status" />
    </div>
  );
}

export function Topbar() {
  return (
    <div className="container-fluid topbar-top bg-primary">
      <div className="container">
        <div className="d-flex justify-content-between topbar py-2">
          <div className="d-flex align-items-center flex-shrink-0 topbar-info">
            <span className="me-4 text-secondary"><i className="fas fa-map-marker-alt me-2 text-dark" />123 Street, CA, USA</span>
            <span className="me-4 text-secondary"><i className="fas fa-phone-alt me-2 text-dark" />+01234567890</span>
            <span className="text-secondary"><i className="fas fa-envelope me-2 text-dark" />example@gmail.com</span>
          </div>
          <div className="d-flex align-items-center justify-content-center topbar-icon">
            <a href="#"><i className="fab fa-facebook-f text-dark" /></a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Navbar() {
  return (
    <div className="container-fluid bg-dark">
      <div className="container">
        <nav className="navbar navbar-dark navbar-expand-lg py-lg-0">
          <Link to="/" className="navbar-brand"><h1 className="text-primary mb-0 display-5">Pest<span className="text-white">Kit</span><i className="fa fa-spider text-primary ms-2" /></h1></Link>
          <button className="navbar-toggler bg-primary" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse"><span className="fa fa-bars text-dark" /></button>
          <div className="collapse navbar-collapse me-n3" id="navbarCollapse">
            <div className="navbar-nav ms-auto">
              {navLinks.map((l) => <NavLink key={l.to} to={l.to} className="nav-item nav-link">{l.label}</NavLink>)}
              <div className="nav-item dropdown">
                <span className="nav-link dropdown-toggle" data-bs-toggle="dropdown">Pages</span>
                <div className="dropdown-menu m-0 bg-primary">
                  {pageLinks.map((l) => <NavLink key={l.to} to={l.to} className="dropdown-item">{l.label}</NavLink>)}
                </div>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}

export function PageHeader({ title }) {
  return (
    <div className="container-fluid py-5 bg-dark">
      <div className="container text-center py-5">
        <h1 className="display-4 text-white">{title}</h1>
      </div>
    </div>
  );
}

export function HeroCarousel() {
  return (
    <div className="container-fluid carousel px-0 mb-5 pb-5">
      <div id="carouselId" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          {["/assets/img/carousel-2.jpg", "/assets/img/carousel-1.jpg"].map((image, idx) => (
            <div key={image} className={`carousel-item ${idx === 0 ? "active" : ""}`}>
              <img src={image} className="img-fluid w-100" alt="slide" />
              <div className="carousel-caption"><div className="container carousel-content"><h4 className="text-white mb-4">No 1 Pest Control Services</h4><h1 className="text-white display-1 mb-4">Enjoy Your Home Totally Pest Free</h1></div></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AboutSection() {
  return <div className="container-fluid py-5"><div className="container py-5"><div className="row g-5"><div className="col-lg-6"><img src="/assets/img/about-img.jpg" className="img-fluid rounded" alt="about" /></div><div className="col-lg-6"><h5 className="mb-2 px-3 py-1 text-dark rounded-pill d-inline-block border border-2 border-primary">About PestKit</h5><h1 className="display-5 mb-2">World Best Pest Control Services Since 2008</h1><p className="fs-5">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt.</p></div></div></div></div>;
}

export function GetInTouchSection() {
  return (
    <div className="container-fluid py-5">
      <div className="container py-5">
        <div className="bg-light px-4 py-5 rounded">
          <div className="text-center">
            <h1 className="display-5 mb-5">Find Your Pest Control Services</h1>
          </div>
          <div className="row g-4">
            <div className="col-md-6"><input type="text" className="form-control p-3 border-0" placeholder="Name" /></div>
            <div className="col-md-6"><input type="email" className="form-control p-3 border-0" placeholder="Email" /></div>
            <div className="col-12"><button type="button" className="btn btn-primary w-100 p-3 border-0">GET STARTED</button></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ServicesSection() {
  return <div className="container-fluid services py-5"><div className="container text-center py-5"><h1 className="display-5 mb-5">Common Pest Control Services</h1><div className="row g-5">{services.map((s) => <div key={s} className="col-xxl-3 col-lg-6 col-md-6"><div className="bg-light rounded p-5 services-item"><div className="mb-4 rounded-circle services-inner-icon"><i className="fa fa-spider fa-3x text-primary" /></div><h4>{s}</h4><p className="fs-5">Lorem ipsum dolor sit amet consectetur adipisc elit sed.</p></div></div>)}</div></div></div>;
}

export function ProjectsSection() {
  return <div className="container-fluid py-5"><div className="container py-5"><h1 className="display-5 text-center mb-5">Our recently completed projects</h1><div className="row g-5">{projects.map((p) => <div key={p.title} className="col-xxl-4 col-lg-6 col-md-6"><div className="project-item"><div className="project-left bg-dark" /><div className="project-right bg-dark" /><img src={p.image} className="img-fluid h-100" alt={p.title} /><span className="fs-4 fw-bold text-center">{p.title}</span></div></div>)}</div></div></div>;
}

export function BlogSection() {
  return (
    <div className="container-fluid py-5">
      <div className="container py-5">
        <h1 className="display-5 text-center mb-5">Latest Blog & News</h1>
        <Swiper modules={[Autoplay, Navigation]} autoplay={{ delay: 3000 }} navigation spaceBetween={30} breakpoints={{ 0: { slidesPerView: 1 }, 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } }}>
          {blogs.map((b, i) => <SwiperSlide key={i}><div className="blog-item"><img src={b.image} className="img-fluid w-100 rounded-top" alt={b.title} /><div className="rounded-bottom bg-light p-4"><h4>{b.title}</h4><p>{b.excerpt}</p></div></div></SwiperSlide>)}
        </Swiper>
      </div>
    </div>
  );
}

export function CallToActionSection() {
  return (
    <div className="container-fluid py-5 call-to-action" style={{ margin: "6rem 0" }}>
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-6">
            <img src="/assets/img/action.jpg" className="img-fluid w-100 rounded-circle p-5" alt="newsletter" />
          </div>
          <div className="col-lg-6 my-auto">
            <h1 className="pb-4 text-white">Sign Up To Our Newsletter To Get The Latest Offers</h1>
            <div className="d-flex call-btn">
              <input type="email" className="form-control py-3 px-4 w-100 border-0 rounded-pill" placeholder="Enter Your Email Address" />
              <button type="button" className="btn btn-primary border-0 rounded-pill px-5 ms-2">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PricingSection() {
  return <div className="container-fluid py-5"><div className="container py-5"><h1 className="display-5 text-center mb-5">Affordable Pricing Plan For Pest Control Services</h1><div className="row g-5">{pricingPlans.map((p) => <div key={p.name} className="col-lg-4 col-md-6"><div className="rounded bg-light pricing-item"><div className={`${p.featured ? "bg-dark" : "bg-primary"} py-3 px-5 text-center rounded-top`}><h2 className={`m-0 ${p.featured ? "text-primary" : ""}`}>{p.name}</h2></div><div className={`px-4 py-5 text-center ${p.featured ? "bg-dark" : "bg-primary"} pricing-label mb-2`}><h1 className={`mb-0 ${p.featured ? "text-primary" : ""}`}>{p.price}</h1></div><div className="p-4 text-center fs-5">{featureLabels.map((f, idx) => <p key={f}><i className={`fa ${p.features[idx] ? "fa-check text-success" : "fa-times text-danger"} me-2`} />{f}</p>)}</div></div></div>)}</div></div></div>;
}

export function TeamSection() {
  return <div className="container-fluid py-5"><div className="container py-5"><h1 className="display-5 text-center mb-5">Our Team Members</h1><div className="row g-5">{team.map((m) => <div key={m.image} className="col-xxl-3 col-lg-6 col-md-6"><div className="rounded team-item"><img src={m.image} className="img-fluid w-100 rounded-top border border-bottom-0" alt={m.name} /><div className="team-content bg-primary text-dark text-center py-3"><span className="fs-4 fw-bold">{m.name}</span><p className="text-muted mb-0">{m.role}</p></div></div></div>)}</div></div></div>;
}

export function TestimonialSection() {
  return (
    <div className="container-fluid testimonial py-5">
      <div className="container py-5">
        <h1 className="display-5 text-center mb-5">What Clients Say About Our Services</h1>
        <Swiper modules={[Autoplay, Navigation, Pagination]} autoplay={{ delay: 3000 }} navigation pagination={{ clickable: true }} spaceBetween={30} breakpoints={{ 0: { slidesPerView: 1 }, 992: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } }}>
          {testimonials.map((t, i) => <SwiperSlide key={i}><div className="testimonial-item"><div className="testimonial-content rounded mb-4 p-4"><p className="fs-5 m-0">{t.text}</p></div><div className="d-flex align-items-center mb-4"><img src={t.image} className="img-fluid rounded-circle me-3" alt={t.name} /><div><h4 className="mb-0">{t.name}</h4><p className="mb-1">{t.role}</p></div></div></div></SwiperSlide>)}
        </Swiper>
      </div>
    </div>
  );
}

export function ContactSection() {
  return <div className="container-fluid py-5"><div className="container py-5"><h1 className="display-5 text-center mb-5">Contact Us</h1><form className="bg-light p-5 rounded"><div className="row g-3"><div className="col-md-6"><input className="form-control p-3" placeholder="Your Name" /></div><div className="col-md-6"><input className="form-control p-3" placeholder="Your Email" /></div><div className="col-12"><textarea className="form-control p-3" rows="4" placeholder="Message" /></div><div className="col-12"><button className="btn btn-primary rounded-pill px-5 py-3" type="button">Send Message</button></div></div></form></div></div>;
}

export function Footer() {
  return <div className="container-fluid footer py-5"><div className="container py-5"><div className="row g-4 footer-inner"><div className="col-lg-3 col-md-6"><h4 className="text-white fw-bold mb-4">About PestKit.</h4><p>Simple React conversion of the original template for local development.</p></div><div className="col-lg-3 col-md-6"><h4 className="text-white fw-bold mb-4">Usefull Link</h4><div className="d-flex flex-column align-items-start"><Link className="btn btn-link ps-0" to="/about">About Us</Link><Link className="btn btn-link ps-0" to="/contact">Contact Us</Link><Link className="btn btn-link ps-0" to="/service">Our Services</Link></div></div><div className="col-lg-3 col-md-6"><h4 className="text-white fw-bold mb-4">Services Link</h4><div className="d-flex flex-column align-items-start">{services.map((s) => <span key={s} className="btn btn-link ps-0">{s}</span>)}</div></div><div className="col-lg-3 col-md-6"><h4 className="text-white fw-bold mb-4">Contact Us</h4><span className="btn btn-link w-100 text-start ps-0 pb-3 border-bottom rounded-0">123 Street, CA, USA</span></div></div></div></div>;
}

export function Copyright() {
  return <div className="container-fluid copyright bg-dark py-4"><div className="container text-center text-white">PestKit - React Vite Localhost build</div></div>;
}

