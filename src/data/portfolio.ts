export const WHATSAPP_MESSAGE =

  "Hello Kareem, I came across your portfolio and I'd like to discuss a project with you.";



export const profile = {

  name: "Kareem Elbana",

  title: "Software Engineer",

  location: "Mansoura, Egypt",

  email: "Kareemmelbana@gmail.com",

  phone: "+20 122 753 2476",

  phoneHref: "tel:+201227532476",

  whatsapp: `https://wa.me/201227532476?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,

  github: "https://github.com/kareemmelbana",

  githubLabel: "github.com/kareemmelbana",

  linkedin: "https://linkedin.com/in/kareem-elbana-cs",

  khamsat: "https://khamsat.com/user/kareemmelbana",

  khamsatReviews: "https://khamsat.com/user/kareemmelbana/reviews",

  cv: "/files/Kareem-Elbana-CV.docx",

  cvView: "https://docs.google.com/document/d/1jveaBt3XbrPXp-9Nv8cIPUXU8jwo3ywD/edit",

  portrait: "/images/kareem.webp",

} as const;



export const navLinks = [

  { id: "home", label: "Home" },

  { id: "about", label: "About" },

  { id: "skills", label: "Skills" },

  { id: "services", label: "Services" },

  { id: "projects", label: "Projects" },

  { id: "experience", label: "Experience" },

  { id: "contact", label: "Contact" },

] as const;



export const stats = [

  { value: "18+", label: "Projects shipped" },

  { value: "15+", label: "Freelance clients" },

  { value: "Mansoura", label: "Based in" },

] as const;



export const skillGroups = [

  { title: "Frontend", items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "TypeScript"] },

  { title: "Backend & Database", items: ["Node.js", "REST APIs", "PHP"] },

  { title: "Tools", items: ["Git", "GitHub", "Vercel", "Redux Toolkit"] },

] as const;



export const services = [

  {

    title: "Landing Pages",

    description:

      "High-converting responsive landing pages designed around clear business goals.",

  },

  {

    title: "Business Websites",

    description:

      "Modern websites for businesses, brands, and personal businesses.",

  },

  {

    title: "React Web Applications",

    description:

      "Interactive and scalable web applications using React and modern web technologies.",

  },

  {

    title: "E-Commerce Interfaces",

    description:

      "Modern shopping experiences with product catalogs, carts, filters, and responsive UI.",

  },

  {

    title: "Arabic RTL Websites",

    description:

      "Professional Arabic and RTL-compatible websites with responsive layouts.",

  },

  {

    title: "Website Redesign",

    description:

      "Modernizing existing websites with better UI, responsiveness, performance, and user experience.",

  },

] as const;



export type Project = {

  slug: string;

  name: string;

  role: string;

  description: string;

  image: string;

  alt: string;

  features: string[];

  tech: string[];

  demo: string;

};



export const featuredProjects: Project[] = [

  {

    slug: "estore",

    name: "E-Store — E-Commerce Storefront",

    role: "Fullstack Developer",

    description:

      "A complete storefront experience with product discovery, cart interactions, and a responsive interface designed to make browsing feel simple.",

    image: "/images/projects/estore.jpg",

    alt: "E-commerce storefront interface showing a product grid on a dark background",

    features: [

      "Product listing pages",

      "Shopping cart",

      "Client-side routing",

      "State management",

      "Responsive design",

    ],

    tech: ["React.js", "React Router", "Tailwind CSS", "Vercel"],

    demo: "https://ecommerce-storefront-gilt.vercel.app/",

  },

  {

    slug: "specialty-burger",

    name: "Specialty Burger",

    role: "Freelance Fullstack Developer",

    description:

      "A bold, responsive restaurant experience with an interactive menu for customers and a dedicated manager dashboard for overseeing the site.",

    image: "/images/projects/specialty-burger.jpg",

    alt: "Specialty burger restaurant website preview",

    features: [

      "Interactive burger menu",

      "Dedicated manager dashboard",

      "Category & meal filtering",

      "Component-based UI",

      "Mobile-first responsive layout",

      "Fast, optimized rendering",

    ],

    tech: ["React.js", "Tailwind CSS", "Vercel"],

    demo: "https://specialty-burger.vercel.app/",

  },

  {

    slug: "nevermind-coffee",

    name: "Cafe Ashen",

    role: "Freelance Fullstack Developer",

    description:

      "An Arabic-first café experience with a browsable menu, customer reviews, location details, and direct WhatsApp ordering.",

    image: "/images/projects/hero-nervand.jpg",

    alt: "Café website landing page preview",

    features: [

      "Arabic RTL interface",

      "Interactive menu showcase",

      "Direct WhatsApp ordering",

      "Reviews & location sections",

      "Responsive, fluid layout",

    ],

    tech: ["React.js", "Tailwind CSS", "Vercel"],

    demo: "https://cafe-ashen-five.vercel.app/",

  },

  {

    slug: "jabr-menswear",

    name: "JABR — Men's Wear Storefront",

    role: "Freelance Fullstack Developer",

    description:

      "A polished menswear storefront with curated collections, seasonal edits, custom options, and a dedicated dashboard for the store manager.",

    image: "/images/projects/Warm Beige.jpg",

    alt: "JABR men's wear e-commerce website preview",

    features: [

      "Product catalog & collections",

      "Dedicated manager dashboard",

      "Category & arrival filtering",

      "Winter piece customization",

      "Dynamic free-shipping threshold",

      "Mobile-first responsive layout",

    ],

    tech: ["React.js", "Tailwind CSS", "Vercel"],

    demo: "https://jabr-menswear.vercel.app/",

},

  {

    slug: "keyc",

    name: "Keyc — Securely Delivered",

    role: "Fullstack Developer",

    description:

      "A focused product website that explains a secure delivery service clearly and guides visitors toward the next step.",

    image: "/images/projects/hero-keyc.jpg",

    alt: "Product website for a secure delivery service with a dark hero section",

    features: [

      "Component-based architecture",

      "Conversion-focused page structure",

      "Modern UI",

      "Responsive design",

    ],

    tech: ["React.js", "JavaScript", "Tailwind CSS", "Vercel"],

    demo: "https://key-c-khamsat-1.vercel.app/Keyc-Securely-Delivered",

  },

  {

    slug: "loqmet-maleh-w-hali",

    name: "Loqmet Maleh W Hali — Digital Menu",

    role: "Freelance Fullstack Developer",

    description:

      "A phone-first digital menu that helps guests browse dishes, descriptions, and prices quickly while dining.",

    image: "/images/projects/menu.jpg",

    alt: "Loqmet Maleh W Hali digital restaurant menu showing dish cards on a dark background",

    features: [

      "Categorised menu items",

      "Phone-first layout",

      "Reusable components",

      "Responsive design",

    ],

    tech: ["React.js", "JavaScript", "Tailwind CSS", "Vercel"],

    demo: "https://lequma-menu.vercel.app/",

  },

];



export const moreProjects: Project[] = [

  {

    slug: "bessa",

    name: "Bessa Project",

    role: "Fullstack Developer",

    description:

      "A responsive web experience I developed in collaboration with a Project Designer, with a clear visual hierarchy across desktop and mobile screens.",

    image: "/images/projects/hero-cat.jpg",

    alt: "Bessa project website preview",

    features: [],

    tech: ["React.js", "Tailwind CSS", "Vercel"],

    demo: "https://bessa-project.vercel.app/",

  },

  {

    slug: "homeclean",

    name: "Home Clean — Cleaning Service",

    role: "Freelance Fullstack Developer",

    description:

      "A service landing page that brings cleaning packages, pricing, and customer contact into one clear journey.",

    image: "/images/projects/maid.jpg",

    alt: "Home cleaning service landing page with service cards",

    features: [],

    tech: ["HTML5", "CSS3", "JavaScript"],

    demo: "https://kareemmelbana.github.io/Web/",

  },

  {

    slug: "restaurant",

    name: "Food Lover — Restaurant Website",

    role: "Fullstack Developer",

    description:

      "A responsive restaurant site featuring the menu, special offers, and an image gallery in one inviting layout.",

    image: "/images/projects/home_bg.jpeg",

    alt: "Restaurant website landing page with hero food photography",

    features: [],

    tech: ["HTML5", "CSS3", "Responsive"],

    demo: "https://kareemmelbana.github.io/Resturant-Page",

  },

  {

    slug: "coffee-shop",

    name: "Coffee Shop",

    role: "Fullstack Developer",

    description:

      "A warm café website that introduces the brand and makes its menu easy to explore across devices.",

    image: "/images/projects/coffee-home.jpg",

    alt: "Coffee shop website project preview",

    features: [],

    tech: ["HTML5", "CSS3", "JavaScript"],

    demo: "https://kareemmelbana.github.io/coffe-shop/",

  },

  {

    slug: "nahr-alsoyoula-logistics",

    name: "Nahr Alsoyoula Logistics",

    role: "Freelance Fullstack Developer",

    description:

      "A clear logistics website that presents services, builds trust, and helps prospective customers get in touch.",

    image: "/images/projects/Nahr-Alsoyoula.png",

    alt: "Logistics website project preview",

    features: [],

    tech: ["React.js", "Tailwind CSS", "Vercel"],

    demo: "https://nahr-alsoyoula-logistics.vercel.app/",

  },

];



export const experience = [

  {

    tag: "Client Work",

    period: "2025 — Present",

    role: "Freelance Software Developer",

    org: "Freelance · Web solutions for businesses and founders",

    points: [

      "Work directly with clients to understand their goals and turn project requirements into a clear plan.",

      "Build responsive full-stack websites and web applications, including customer experiences and manager dashboards.",

      "Handle delivery from implementation through deployment, then refine the product based on client feedback.",

    ],

  },

  {

    tag: "Training",

    period: "Oct 2026 — Dec 2026",

    role: "Fullstack Web Development Track (PHP) — Trainee",

    org: "National Telecommunication Institute (NTI) · 120 training hours",

    points: [

      "Developed a practical foundation in building full-stack web experiences with PHP.",

      "Explored how front-end interfaces connect with server-side logic to support dynamic websites.",

      "Practiced organizing, testing, and refining web features through a structured development workflow.",

    ],

  },

  {

    tag: "Professional Development",

    period: "June 2025 — December 2025",

    role: "React Frontend Development Track",

    org: "Digital Egypt Pioneers Initiative (DEPI) · Round 3",

    points: [

      "Built responsive React interfaces with reusable, component-based architecture.",

      "Worked with hooks, routing, REST APIs, and state management using Context and Redux.",

      "Practiced collaborative workflows with Git, GitHub, branches, and pull requests.",

    ],

  },

] as const;

