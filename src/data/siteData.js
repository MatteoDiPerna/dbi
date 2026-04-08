export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/service" },
  { label: "Projects", to: "/project" },
  { label: "Contact", to: "/contact" },
];

export const pageLinks = [
  { label: "Pricing Plan", to: "/price" },
  { label: "Blog Post", to: "/blog" },
  { label: "Team Members", to: "/team" },
  { label: "Testimonial", to: "/testimonial" },
  { label: "404 Page", to: "/404" },
];

export const services = ["Spiders", "Mosquitos", "Rodents", "Termites"];

export const projects = [
  { title: "Whole Home Sanitizing", image: "/assets/img/project-1.jpg" },
  { title: "Education center Cleaning", image: "/assets/img/project-2.jpg" },
  { title: "Warehouse Cleaning", image: "/assets/img/project-3.jpg" },
  { title: "Hospital Cleaning", image: "/assets/img/project-4.jpg" },
  { title: "Factory Cleaning", image: "/assets/img/project-5.jpg" },
  { title: "Furniture Sanitizing", image: "/assets/img/project-6.jpg" },
];

export const pricingPlans = [
  { name: "Basic", price: "$60/mo", features: [1, 1, 1, 0, 0], featured: false },
  { name: "Standard", price: "$80/mo", features: [1, 1, 1, 1, 0], featured: true },
  { name: "Premium", price: "$120/mo", features: [1, 1, 1, 1, 1], featured: false },
];

export const featureLabels = [
  "Household pests Control",
  "Rodent Control",
  "Re-Service at No-Charge",
  "Termite Control",
  "Mosquito Reduction",
];

export const team = [1, 2, 3, 4].map((n) => ({
  name: "Full Name",
  role: "Designation",
  image: `/assets/img/team-${n}.jpg`,
}));

export const testimonials = [1, 2, 3, 4].map((n) => ({
  name: "Client Name",
  role: "Profession",
  image: `/assets/img/testimonial-${n}.jpg`,
  text: "Lorem ipsum dolor sit amet elit, sed do eiusmod tempor ut labore et dolore magna aliqua.",
}));

export const blogs = [
  "/assets/img/blog-1.jpg",
  "/assets/img/blog-2.jpg",
  "/assets/img/blog-3.jpg",
].map((image) => ({
  image,
  title: "How To Build A Cleaning Plan",
  excerpt: "Lorem ipsum dolor sit amet consectur adip sed eiusmod tempor.",
}));
