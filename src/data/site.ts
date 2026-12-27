// Every fact on the site lives here, so copy changes never touch markup.
import type { ImageMetadata } from 'astro';

import caseFunkpiloten from '../assets/work/case-funkpiloten.jpg';
import caseFabumin from '../assets/work/case-fabumin.jpg';
import caseLogan from '../assets/work/case-logan-school.jpg';
import caseBsy from '../assets/work/case-bsy-law.jpg';
import avSandrod from '../assets/avatars/sandrod-zot.jpg';
import avKiki from '../assets/avatars/akhieli-kiki.jpg';
import avBobby from '../assets/avatars/bobby-sng.jpg';
import avCam from '../assets/avatars/cam-strobz.jpg';
import avFelix from '../assets/avatars/felix-meier.jpg';
import avJFloyd from '../assets/avatars/janelle-floyd.jpg';
import teamSaroj from '../assets/about/saroj-budhathoki.jpg';
import teamPrakash from '../assets/about/prakash-timilshina.jpg';
import teamAnupama from '../assets/about/anupama-maharjan.jpg';
import teamSunil from '../assets/about/sunil-pandey.jpg';

export const site = {
  name: 'SoyeStudio',
  // The spelling used before; schema lists it so search engines treat both as one studio.
  otherName: 'Soye Studio',
  url: 'https://soyestudio.com',
  title: 'SoyeStudio | Webflow Design & Development Studio',
  description:
    'SoyeStudio designs and develops high-converting Webflow websites that help businesses grow online. 50+ projects in 15+ countries, with support after launch.',
  email: 'info@soyestudio.com',
  phone: '+9779846447070',
  phoneLabel: '+977 984 644 7070',
  address: 'Kathmandu, Nepal 44600',
  // Optional form backend (Formspree, Web3Forms...). Without one, the contact form opens the
  // visitor's email app with the message filled in.
  formEndpoint: undefined as string | undefined,
  booking: 'https://cal.com/soyestudio/book-a-call',
  // Hidden Cal.com booking question that records which button a booking came from.
  // Must match the question's Identifier in Cal.com (event type > Advanced > Booking questions).
  bookingSourceField: 'button-meta-description',
  country: 'NP',
  // Items without a url show as plain text until the page or profile exists.
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/company/soyestudio' },
    { label: 'Instagram', url: 'https://www.instagram.com/soye.studio/' },
  ] as Link[],
  // "View all projects" buttons.
  allProjects: '/work/',
  // Website Care buttons open an email with the subject filled in.
  careMail: `mailto:info@soyestudio.com?subject=${encodeURIComponent('Website Care plan enquiry')}`,
};

/** BreadcrumbList schema for a page one level below Home. */
export const breadcrumb = (name: string, path: string) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
    { '@type': 'ListItem', position: 2, name, item: `${site.url}${path}` },
  ],
});

export type Link = { label: string; url?: string };

// Paths starting with / are pages (Header adds the base path); # links glide to a section on
// the same page. Items without an href have no page yet and show as plain text.
export const nav: { label: string; href?: string }[] = [
  { label: 'About', href: '/about/' },
  { label: 'Projects', href: '/work/' },
  { label: 'Case Studies', href: '/case-studies/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Contact', href: '/contact/' },
];

export const footerLinks: { head: string; links: Link[] }[] = [
  { head: 'Quick links', links: [{ label: 'Home', url: '/' }, { label: 'About', url: '/about/' }, { label: 'Pricing', url: '/pricing/' }, { label: 'Contact', url: '/contact/' }] },
  { head: 'Resources', links: [{ label: 'Projects', url: '/work/' }, { label: 'Case studies', url: '/case-studies/' }, { label: 'Blogs', url: '/blog/' }] },
];
export const legalLinks: Link[] = [{ label: 'Terms & Conditions', url: '/terms/' }, { label: 'Privacy policy', url: '/privacy-policy/' }];

export type CaseStudy = { client: string; slug: string; text: string; image: ImageMetadata; alt: string };
export const caseStudies: CaseStudy[] = [
  {
    client: 'Funkpiloten',
    slug: 'die-funkpiloten',
    text: 'A sharper look and a faster site. See how we tuned the whole design and build process.',
    image: caseFunkpiloten,
    alt: 'Funkpiloten courier website on a laptop: “Built in Hamburg. Trusted worldwide.”',
  },
  {
    client: 'Fabumin',
    slug: 'fabumin',
    text: 'Landing page design from Figma to Webflow, for a better UI and improved accessibility.',
    image: caseFabumin,
    alt: 'Fabumin website on three phones: sustainability, product benefits and the menu',
  },
  {
    client: 'The Logan School',
    slug: 'the-logan-school',
    text: 'Our full redesign process: a better look and a better user experience.',
    image: caseLogan,
    alt: 'The Logan School for Creative Learning website with a child looking through binoculars',
  },
  {
    client: 'BSY Law',
    slug: 'bsy',
    text: 'Brand, website and build under one roof. See our full journey from logo to launch.',
    image: caseBsy,
    alt: 'BSY Law brand mark in front of a historic building in Frankfurt',
  },
];

export const services = [
  {
    icon: 'pen',
    title: 'Website design',
    text: 'We design websites that reflect your brand identity and help you connect with your audience.',
  },
  {
    icon: 'browser',
    title: 'Webflow development',
    text: 'Clean, fast Webflow builds with SEO baked in, so your site grows without breaking a sweat.',
  },
  {
    icon: 'heart',
    title: 'Website care',
    text: 'We keep your site secure, updated and running smoothly, so you can get back to running your business.',
  },
];

// Home page "Featured projects": which projects to show, in order. Images, alt text and links come
// from src/data/projects.ts; title and tags here are as written in the Figma section.
export type FeaturedProject = { slug: string; title: string; tags: string };
export const featuredProjects: FeaturedProject[] = [
  { slug: 'die-funkpiloten', title: 'Funkpiloten', tags: 'Website design' },
  { slug: 'the-logan-school', title: 'The Logan School', tags: 'Website design' },
  { slug: 'amadeus', title: 'Amadeus.ch', tags: 'Webflow design' },
  { slug: 'drovers-vet-hospital', title: 'Drovers Vet Hospital', tags: 'Figma to Webflow' },
  { slug: 'bobby-sng-advisory', title: 'Bobby Sng Advisory', tags: 'Figma to Webflow' },
  { slug: 'baba-seo', title: 'BABA SEO', tags: 'Figma to Webflow' },
];

export const reasons = [
  {
    icon: 'pointer',
    title: 'Motion with a purpose',
    text: 'GSAP and Webflow interactions that guide the eye and make every page easier to follow.',
    tags: 'GSAP, Webflow Interactions',
  },
  {
    icon: 'shield',
    title: 'Privacy and accessibility',
    text: 'GDPR and WCAG practices on every page, so your site respects visitor data and works for everyone.',
    tags: 'GDPR, WCAG',
  },
  {
    icon: 'code',
    title: 'Clean, readable code',
    text: 'Client-First naming, a style guide page and tidy variables, so any developer can pick it up without a headache.',
    tags: 'Client-First, style page, variables',
  },
  {
    icon: 'buoy',
    title: 'Support after launch',
    text: 'We provide video guides to show you how to edit and publish, plus 14 days of free support even after launch.',
    tags: 'Video guides, 14 days of support',
  },
];

export type Review = { quote: string; name: string; role: string; avatar: ImageMetadata };
export const reviews: Review[] = [
  {
    quote:
      'Soye Studio did a fantastic job, as always. The team is professional, communicates clearly throughout the process, and delivered powerful Webflow integrations that added great functionality. I highly recommend Soye Studio to anyone looking for top-tier results.',
    name: 'Sandrod Zot',
    role: 'UX Designer, Georgia',
    avatar: avSandrod,
  },
  {
    quote:
      'Working with Soye Studio was an absolute pleasure. They went above and beyond to design a website that’s not only beautiful but also user-focused, offering creative ideas that really elevated the experience. Truly experts — not just copy-paste designers. Thank you, Soye Studio!',
    name: 'Akhieli Kiki',
    role: 'The Peri Nation, USA',
    avatar: avKiki,
  },
  {
    quote:
      'I’m truly grateful for the exceptional service provided by Soye Studio. Despite my last-minute requests, they remained patient, professional, and genuinely attentive to my needs. They worked efficiently and delivered outstanding results. I highly recommend their website development services!',
    name: 'Bobby Sng',
    role: 'BSA, Singapore',
    avatar: avBobby,
  },
  {
    quote:
      'Soye Studio exceeded expectations in every way! Their professionalism and attention to detail in web design were truly exceptional. The collaboration was smooth, thanks to their responsiveness and cooperative approach. I HIGHLY recommend working with them!',
    name: 'Cam Strobz',
    role: 'Canada',
    avatar: avCam,
  },
  {
    quote:
      'Soye Studio’s professionalism in website design is truly impressive! The experience was seamless, thanks to their quick responsiveness and courteous communication. Couldn’t have asked for a better collaboration!',
    name: 'Felix Meier',
    role: 'Germany',
    avatar: avFelix,
  },
  {
    quote:
      'This was a great experience! Soye Studio was communicative, highly skilled, and delivered exactly what I envisioned — and fast. I’m thrilled with the result and will absolutely work with them again. Looking forward to more projects ahead!',
    name: 'J Floyd',
    role: 'USA',
    avatar: avJFloyd,
  },
];

/* ---------- About page ---------- */
export const stats = [
  { value: '50+', label: 'Projects delivered' },
  { value: '6+', label: 'Years of experience' },
  { value: '99%', label: 'Client satisfaction' },
  { value: '15+', label: 'Countries served' },
];

export type Member = { name: string; role: string; photo: ImageMetadata };
export const team: Member[] = [
  { name: 'Saroj Budhathoki', role: 'UX Design & Webflow developer', photo: teamSaroj },
  { name: 'Prakash Timilshina', role: 'Backend Developer, Devops', photo: teamPrakash },
  { name: 'Anupama Maharjan', role: 'Content writer and SEO', photo: teamAnupama },
  { name: 'Sunil Pandey', role: 'Frontend Development, Devops', photo: teamSunil },
];

export const steps = [
  { icon: 'messages', title: 'Project discovery', text: 'We talk about your goals, who you want to reach and what visitors should do on your site.' },
  { icon: 'layout', title: 'Wireframes', text: 'We map out each page so visitors can find what they need and know where to go next.' },
  { icon: 'pen-tool', title: 'Design in Figma', text: 'We design your pages for desktop and mobile, then refine them with your feedback.' },
  { icon: 'code', title: 'Webflow development', text: 'We build your approved design in Webflow, with fast load times and responsive layouts.' },
  { icon: 'rocket', title: 'Launch and support', text: 'We test and launch your site, then give you video guides and 14 days of support.' },
  { icon: 'shield', title: 'Ongoing website care', text: 'Our optional Website Care plan keeps your site secure, up to date and running smoothly.', care: true },
];

/* ---------- Pricing and contact ---------- */
export type Plan = {
  name: string; text: string; price: string;
  /** Next to the price: "Ready in 7 days", or "/ month" for a monthly plan. */
  time: string;
  features: string[];
  featured?: boolean;
  /** Paid every month. The button opens an email instead of the booking page. */
  monthly?: boolean;
};
export const plans: Plan[] = [
  {
    name: 'Landing page', price: '$949', time: 'Ready in 7 days',
    text: 'One focused page to launch a product, test an idea or start collecting leads.',
    features: ['1 custom page, designed in Figma', 'Responsive on every device', 'Contact form to capture leads', 'Accessibility checked against WCAG', 'Hosting and domain setup', 'Video guide to edit your page', '14 days of free support after launch'],
  },
  {
    name: 'Business website', price: '$3,499', time: 'Ready in 21 days', featured: true,
    text: 'A complete website your team can update, built to be found on Google.',
    features: ['Everything in Landing page', 'Up to 7 custom pages', 'CMS for your blog, projects or news', 'SEO and speed optimization', 'GSAP and Webflow interactions', 'Clean Finsweet Client-First build'],
  },
  {
    name: 'Website care', price: '$200', time: '/ month', monthly: true,
    text: 'Ongoing care that keeps your site fast, secure and easy to find on Google.',
    features: ['SEO care and indexing fixes', 'Speed optimization', 'Content updates and bug fixes', 'Google Analytics and Tag Manager setup', 'Google Search Console setup', 'Backups and security', 'Monthly performance report', 'Advice on what to update next'],
  },
];

export const faqs = [
  { q: 'How do we get started?', a: 'Book a free 15-minute call and tell us about your project. We then send you a quote and a timeline. If both work for you, we sign the agreement and get started.' },
  { q: 'Can you redesign or move my current website?', a: 'Yes. We can redesign your current site and move it to Webflow, including your pages and blog posts, while keeping your SEO and features intact.' },
  { q: 'What can you help with?', a: 'Website design in Figma, Webflow builds, online stores, SEO and speed work, and Website Care. Hire us for the whole project or just one part of it.' },
  { q: 'How does payment work?', a: 'You pay 40% before we start and the remaining 60% once you approve the design. Then we build the site, set up hosting and your domain, and launch it.' },
  { q: 'Do I need to provide the content?', a: 'It helps if you have content or ideas, but you don’t need to write it yourself. Our in-house content team can write and review the copy so it’s clear and ready to convert.' },
  { q: 'What happens after launch?', a: 'You get 14 days of free support, plus video guides that show you how to update your content. After that, you can subscribe to Website Care and we’ll keep your site fast, secure and up to date.' },
  { q: 'Can I update the website myself?', a: 'Yes. We build in Webflow so you can edit text, images and blog posts without code, and we give you video guides to show you how.' },
];
