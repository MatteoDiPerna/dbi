import {
  AboutSection,
  BlogSection,
  CallToActionSection,
  ContactSection,
  GetInTouchSection,
  HeroCarousel,
  PageHeader,
  PricingSection,
  ProjectsSection,
  ServicesSection,
  TeamSection,
  TestimonialSection,
} from "../components/Sections";

export function HomePage() {
  return (
    <>
      <HeroCarousel />
      <GetInTouchSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <BlogSection />
      <CallToActionSection />
      <PricingSection />
      <TeamSection />
      <TestimonialSection />
    </>
  );
}

export const AboutPage = () => (
  <>
    <PageHeader title="About" />
    <AboutSection />
  </>
);

export const ServicePage = () => (
  <>
    <PageHeader title="Services" />
    <ServicesSection />
  </>
);

export const ProjectPage = () => (
  <>
    <PageHeader title="Projects" />
    <ProjectsSection />
  </>
);

export const PricePage = () => (
  <>
    <PageHeader title="Pricing" />
    <PricingSection />
  </>
);

export const BlogPage = () => (
  <>
    <PageHeader title="Blog" />
    <BlogSection />
  </>
);

export const TeamPage = () => (
  <>
    <PageHeader title="Team" />
    <TeamSection />
  </>
);

export const TestimonialPage = () => (
  <>
    <PageHeader title="Testimonial" />
    <TestimonialSection />
  </>
);

export const ContactPage = () => (
  <>
    <PageHeader title="Contact" />
    <ContactSection />
  </>
);

export const NotFoundPage = () => (
  <>
    <PageHeader title="404" />
    <div className="container py-5 text-center">
      <h1 className="display-1 text-primary">404</h1>
      <p className="fs-4">Page Not Found</p>
    </div>
  </>
);

