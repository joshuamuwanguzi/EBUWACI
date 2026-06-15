// Centralized content & search index. This is the "database" layer for the static platform.

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  author: string;
  date: string;
  readTime: number;
  tags: string[];
  image: string; // gradient signature
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Resource {
  id: string;
  title: string;
  type: "Report" | "Brief" | "Guide" | "Toolkit" | "Dataset" | "Video";
  description: string;
  year: number;
  size: string;
  downloads: number;
  category: string;
  href: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
  color: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "b1",
    slug: "what-is-gender-responsive-budgeting",
    title: "What is gender-responsive budgeting, really?",
    excerpt: "A plain-language guide to how governments decide who gets what — and how that can change.",
    body: `Gender-responsive budgeting (GRB) is not a separate budget for women. It is a way of looking at every line item of public spending and asking: who benefits, who is left out, and who decides?

In Uganda, less than 8% of national budget lines are currently analyzed for their gendered impact. EBUWACI works with ministries, district governments, and civil society to change that — line by line, policy by policy.

A GRB analysis can be as simple as asking whether a new road serves a market where 80% of traders are women, or as complex as modeling how a tax change will affect female-headed households.

The result: budgets that reflect the lives they touch.`,
    category: "Policy",
    author: "Sarah Namugga",
    date: "2025-01-15",
    readTime: 6,
    tags: ["GRB", "policy", "beginner"],
    image: "from-violet-500 to-fuchsia-500",
  },
  {
    id: "b2",
    slug: "12-districts-budget-wins-2024",
    title: "12 districts, 18 budget wins: our 2024 impact report",
    excerpt: "A look at the policies we shaped, the funds we redirected, and the communities that led the way.",
    body: `In 2024, EBUWACI's coalition of 40+ CSOs influenced 18 budget decisions across 12 districts. Together, we redirected over 2.1 billion UGX toward maternal health, child nutrition, and gender-based violence response services.

This report walks through each win — what we did, who we worked with, and what the change means in real lives.`,
    category: "Impact",
    author: "David Ssemanda",
    date: "2025-01-08",
    readTime: 12,
    tags: ["annual report", "impact", "2024"],
    image: "from-cyan-500 to-blue-500",
  },
  {
    id: "b3",
    slug: "youth-academy-fellow-spotlight",
    title: "From classroom to parliament: a youth fellow spotlight",
    excerpt: "How a 22-year-old from Gulu used our budget literacy course to redirect 200M UGX to school feeding.",
    body: `When David Okello joined the Youth Budget Academy in 2023, he had never read a government budget. Eighteen months later, he had authored a budget brief cited in three parliamentary debates.

His story is not unique — it is the pattern we see again and again. When young people are given the tools and the platform, they shift the conversation.`,
    category: "Stories",
    author: "Grace Nakimuli",
    date: "2024-12-20",
    readTime: 4,
    tags: ["youth", "fellow", "story"],
    image: "from-pink-500 to-rose-500",
  },
  {
    id: "b4",
    slug: "fiscal-transparency-open-data",
    title: "Fiscal transparency: why open data is a feminist issue",
    excerpt: "When budgets are public, women and children can hold governments to account. Here's how we open the data.",
    body: `Public money is a public trust. But in too many countries — including Uganda — the documents that show how that money is spent are dense, technical, and inaccessible.

Our Data Lab is changing that. We publish open dashboards, APIs, and downloadable datasets that make public budgets understandable to everyone — not just economists.`,
    category: "Data",
    author: "Marc Wanjiku",
    date: "2024-12-12",
    readTime: 7,
    tags: ["data", "transparency", "tech"],
    image: "from-amber-500 to-orange-500",
  },
  {
    id: "b5",
    slug: "coalition-building-40-csos",
    title: "How we built a 40-CSO coalition — and what we learned",
    excerpt: "Coalitions are hard. Here's what worked, what didn't, and what we'd do differently.",
    body: `Building a coalition of 40+ civil society organizations is not for the faint of heart. It requires patience, shared vision, and a lot of phone calls. After three years, here's what we learned about coalition building in a contested policy environment.`,
    category: "Strategy",
    author: "Beatrice Amongi",
    date: "2024-11-28",
    readTime: 8,
    tags: ["coalition", "strategy", "organizing"],
    image: "from-emerald-500 to-teal-500",
  },
  {
    id: "b6",
    slug: "child-nutrition-first-1000-days",
    title: "Why the first 1,000 days are the most important budget line",
    excerpt: "The science is clear. The budgets aren't. Here's how we're closing the gap.",
    body: `The first 1,000 days of a child's life — from conception to age two — shape their entire future. Nutrition in this window affects brain development, school performance, and lifetime earnings.

Yet in many countries, less than 3% of health budgets reach nutrition programs. EBUWACI's Child-Centered Investment program is working to change that, district by district.`,
    category: "Policy",
    author: "Dr. Achieng Otieno",
    date: "2024-11-15",
    readTime: 5,
    tags: ["children", "nutrition", "health"],
    image: "from-indigo-500 to-purple-500",
  },
];

export const FAQS: FAQ[] = [
  {
    id: "f1",
    question: "What does EBUWACI stand for?",
    answer: "EBUWACI stands for Equitable Budgets for Women And Children Initiative. We are a Ugandan non-profit that works at the intersection of fiscal policy, gender justice, and child rights.",
    category: "About",
  },
  {
    id: "f2",
    question: "How is my donation used?",
    answer: "85% of every shilling goes directly to programs. 10% supports operations and 5% goes to fundraising. We publish a detailed annual financial report.",
    category: "Donations",
  },
  {
    id: "f3",
    question: "Can I volunteer remotely?",
    answer: "Yes! Roughly 60% of our volunteer roles are remote — including research, design, content, translation, and data analysis.",
    category: "Get Involved",
  },
  {
    id: "f4",
    question: "Do you work outside Uganda?",
    answer: "Our programs are Uganda-focused, but we share our research, tools, and methodologies with partner organizations across East Africa and globally.",
    category: "About",
  },
  {
    id: "f5",
    question: "How can my organization partner with EBUWACI?",
    answer: "We work with NGOs, multilaterals, governments, and corporate partners. Start by filling out the Get Involved form selecting 'Partner organization' — our partnerships team will be in touch.",
    category: "Partnerships",
  },
  {
    id: "f6",
    question: "Are donations tax-deductible?",
    answer: "Yes. EBUWACI is a registered NGO in Uganda. For international donations, we can issue a receipt and assist with any country-specific tax documentation.",
    category: "Donations",
  },
  {
    id: "f7",
    question: "How do I apply to the Youth Budget Academy?",
    answer: "Applications open twice a year (March and September). Fill out the Get Involved form, select 'Intern/Researcher', and indicate your interest in the Academy.",
    category: "Programs",
  },
  {
    id: "f8",
    question: "Where can I access your research?",
    answer: "All our published reports and budget briefs are available in the Resource Center. Many are open-access; some require a free email signup.",
    category: "Research",
  },
];

export const RESOURCES: Resource[] = [
  { id: "r1", title: "Gender Budget Audit Toolkit (2024 Edition)", type: "Toolkit", description: "A practical toolkit for conducting gender-responsive budget audits at the district level.", year: 2024, size: "4.2 MB", downloads: 1240, category: "Tools", href: "#" },
  { id: "r2", title: "Annual Impact Report 2024", type: "Report", description: "Full breakdown of our 2024 programs, outcomes, financials, and the year ahead.", year: 2024, size: "8.1 MB", downloads: 3420, category: "Reports", href: "#" },
  { id: "r3", title: "Maternal Health Budget Brief Q4 2024", type: "Brief", description: "Quarterly analysis of maternal health allocations across 12 districts.", year: 2024, size: "1.8 MB", downloads: 856, category: "Briefs", href: "#" },
  { id: "r4", title: "Youth Budget Academy Curriculum", type: "Guide", description: "The 12-week curriculum we use to train young advocates. Free to adapt and use.", year: 2024, size: "3.4 MB", downloads: 2150, category: "Curriculum", href: "#" },
  { id: "r5", title: "National Budget Allocation Dataset (2018–2024)", type: "Dataset", description: "Open dataset of national budget allocations by sector, district, and year. CSV + JSON.", year: 2024, size: "12.6 MB", downloads: 1890, category: "Data", href: "#" },
  { id: "r6", title: "Voices of Equity: Community Priorities 2024", type: "Report", description: "What 1,200 community advocates told us about their priorities. Their words, not ours.", year: 2024, size: "5.2 MB", downloads: 980, category: "Reports", href: "#" },
  { id: "r7", title: "How to Read a Government Budget — Video Series", type: "Video", description: "6 short videos that demystify government budgets. Perfect for community workshops.", year: 2023, size: "—", downloads: 5430, category: "Video", href: "#" },
  { id: "r8", title: "Fiscal Transparency Index 2024", type: "Report", description: "How transparent are Uganda's 12 partner districts? A first-of-its-kind index.", year: 2024, size: "2.1 MB", downloads: 712, category: "Reports", href: "#" },
];

export const TEAM: TeamMember[] = [
  { id: "t1", name: "Sarah Namugga", role: "Executive Director", bio: "15 years in gender-responsive budgeting across East Africa. Former policy advisor, Ministry of Finance, Planning and Economic Development.", initials: "SN", color: "from-violet-500 to-fuchsia-500" },
  { id: "t2", name: "David Ssemanda", role: "Head of Programs", bio: "Leads our six program areas. Budget analyst turned field organizer. Believes the best policy is written with the people it serves.", initials: "DS", color: "from-cyan-500 to-blue-500" },
  { id: "t3", name: "Dr. Achieng Otieno", role: "Director of Research", bio: "Public health economist. Co-author of 12 peer-reviewed papers on fiscal policy and child outcomes.", initials: "AO", color: "from-pink-500 to-rose-500" },
  { id: "t4", name: "Beatrice Amongi", role: "Head of Advocacy", bio: "Former district councillor. Brings 20 years of legislative experience to our policy work.", initials: "BA", color: "from-amber-500 to-orange-500" },
  { id: "t5", name: "Marc Wanjiku", role: "Head of Data & Tech", bio: "Data engineer turned civic technologist. Builds the open tools that make our research accessible.", initials: "MW", color: "from-emerald-500 to-teal-500" },
  { id: "t6", name: "Grace Nakimuli", role: "Community Engagement Lead", bio: "Coordinates our 60 listening circles. Trained teacher. Believes communities know best.", initials: "GN", color: "from-indigo-500 to-purple-500" },
];

// Universal search index
export interface SearchItem {
  type: "page" | "program" | "blog" | "resource" | "faq" | "team";
  title: string;
  subtitle?: string;
  href: string;
  keywords: string;
}

export const SEARCH_INDEX: SearchItem[] = [
  // Pages
  { type: "page", title: "Home", subtitle: "Mission, hero, and main entry", href: "/", keywords: "home mission hero" },
  { type: "page", title: "About", subtitle: "Our story, values, and journey", href: "/#about", keywords: "about story values mission" },
  { type: "page", title: "Programs", subtitle: "Six programs, one mission", href: "/#programs", keywords: "programs initiatives work" },
  { type: "page", title: "Impact", subtitle: "Measurable change and stories", href: "/#impact", keywords: "impact metrics numbers stats" },
  { type: "page", title: "Stories", subtitle: "Voices of equity", href: "/#stories", keywords: "stories testimonials voices" },
  { type: "page", title: "Resources", subtitle: "Reports, briefs, and toolkits", href: "/resources", keywords: "resources reports briefs research" },
  { type: "page", title: "Blog", subtitle: "Latest insights and analysis", href: "/blog", keywords: "blog news articles" },
  { type: "page", title: "FAQ", subtitle: "Common questions", href: "/faq", keywords: "faq questions answers help" },
  { type: "page", title: "Contact", subtitle: "Get in touch", href: "/#contact", keywords: "contact email phone" },
  { type: "page", title: "Dashboard", subtitle: "Your activity and submissions", href: "/dashboard", keywords: "dashboard account profile" },
  // Programs
  { type: "program", title: "Gender-Responsive Budgeting", subtitle: "Policy program", href: "/#programs", keywords: "policy gender budgeting GRB" },
  { type: "program", title: "Youth Budget Academy", subtitle: "Education program", href: "/#programs", keywords: "youth academy education fellowship" },
  { type: "program", title: "Community Voice Network", subtitle: "Advocacy program", href: "/#programs", keywords: "community voice listening network" },
  { type: "program", title: "Fiscal Accountability Lab", subtitle: "Research program", href: "/#programs", keywords: "research fiscal accountability lab" },
  { type: "program", title: "Child-Centered Investment", subtitle: "Protection program", href: "/#programs", keywords: "children protection investment nutrition" },
  { type: "program", title: "Data & Transparency", subtitle: "Tools program", href: "/#programs", keywords: "data transparency tools dashboard" },
  // Blog
  ...BLOG_POSTS.map(b => ({ type: "blog" as const, title: b.title, subtitle: `${b.category} · ${b.readTime} min read`, href: `/blog/${b.slug}`, keywords: b.tags.join(" ") })),
  // Resources
  ...RESOURCES.map(r => ({ type: "resource" as const, title: r.title, subtitle: `${r.type} · ${r.year}`, href: r.href, keywords: r.category + " " + r.description })),
  // FAQ
  ...FAQS.map(f => ({ type: "faq" as const, title: f.question, subtitle: f.category, href: `/faq#${f.id}`, keywords: f.answer })),
  // Team
  ...TEAM.map(t => ({ type: "team" as const, title: t.name, subtitle: t.role, href: `/about#${t.id}`, keywords: t.bio })),
];

// Site configuration
export const SITE_CONFIG = {
  name: "EBUWACI",
  tagline: "Equitable Budgets for Women & Children",
  url: "https://ebuwaci.com",
  email: "hello@ebuwaci.com",
  phone: "+256 700 000 000",
  whatsapp: "256700000000",
  address: "Plot 42, Kira Road, Kampala, Uganda",
  social: {
    twitter: "https://twitter.com/ebuwaci",
    linkedin: "https://linkedin.com/company/ebuwaci",
    facebook: "https://facebook.com/ebuwaci",
    instagram: "https://instagram.com/ebuwaci",
    youtube: "https://youtube.com/@ebuwaci",
  },
};
