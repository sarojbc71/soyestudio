// Every fact on the site lives here, so copy changes never touch markup.
import type { ImageMetadata } from 'astro';

import caseFunkpiloten from '../assets/work/case-funkpiloten.jpg';
import caseFabumin from '../assets/work/case-fabumin.jpg';
import caseLogan from '../assets/work/case-logan-school.jpg';
import caseBsy from '../assets/work/case-bsy-law.jpg';
import imgLogan from '../assets/work/the-logan-school.jpg';
import imgBaba from '../assets/work/baba-seo.jpg';
import imgBsy from '../assets/work/bsy-law.jpg';
import imgZynetic from '../assets/work/zynetic.jpg';
import imgFunk from '../assets/work/funkpiloten.jpg';
import imgTemo from '../assets/work/temo-portfolio.jpg';
import avSandrod from '../assets/avatars/sandrod-zot.jpg';
import avKiki from '../assets/avatars/akhieli-kiki.jpg';
import avBobby from '../assets/avatars/bobby-sng.jpg';
import avCam from '../assets/avatars/cam-strobz.jpg';
import avFelix from '../assets/avatars/felix-meier.jpg';
import avJFloyd from '../assets/avatars/janelle-floyd.jpg';
import teamSaroj from '../assets/about/saroj-budhathoki.jpg';
import teamPrakash from '../assets/about/prakash-timilshina.jpg';
import teamAunupama from '../assets/about/aunupama-maharjan.jpg';
import teamSunil from '../assets/about/sunil-pandey.jpg';

export const site = {
  name: 'Soye Studio',
  url: 'https://soyestudio.com',
  title: 'Soye Studio · Webflow design and development studio',
  description:
    'Soye Studio plans, designs and builds Webflow websites that load fast, are easy to find on Google and simple for your team to edit. 50+ projects for clients in 15+ countries.',
  email: 'info@soyestudio.com',
  phone: '+9779846447070',
  phoneLabel: '+977 984 644 7070',
  address: 'Kathmandu, Nepal 44600',
  // Optional form backend (Formspree, Web3Forms...). Without one, the contact form opens the
  // visitor's email app with the message filled in.
  formEndpoint: undefined as string | undefined,
  booking: 'https://cal.com/soyestudio/book-a-call',
  country: 'NP',
  // Items without a url show as plain text until the page or profile exists.
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/company/soyestudio' },
    { label: 'Instagram', url: 'https://www.instagram.com/soye.studio/' },
  ] as Link[],
  // "See all projects" on the home page.
  allProjects: '/work/',
};

export type Link = { label: string; url?: string };

// Paths starting with / are pages (Header adds the base path); # links glide to a section on
// the same page. Items without an href have no page yet and show as plain text.
export const nav: { label: string; href?: string }[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Work', href: '/work/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Get in touch', href: '/contact/' },
];
export const mobileNav = nav;

export const footerLinks: { head: string; links: Link[] }[] = [
  { head: 'Quick links', links: [{ label: 'Home', url: '/' }, { label: 'About', url: '/about/' }, { label: 'Pricing', url: '/pricing/' }, { label: 'Contact', url: '/contact/' }] },
  { head: 'Explore', links: [{ label: 'Work', url: '/work/' }, { label: 'Case studies', url: '/case-studies/' }, { label: 'Blog', url: '/blog/' }] },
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
    text: 'Design that makes your brand clear at a glance and makes it easy for visitors to take the next step.',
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

export const logos = [
  { name: 'Tesseract', file: 'tesseract.svg', w: 95, h: 20 },
  { name: 'ROAS', file: 'roas.svg', w: 66, h: 26 },
  { name: 'Alkhieli & Associates', file: 'alkhieli.svg', w: 119, h: 30 },
  { name: 'Hexcon Design', file: 'hexcon.svg', w: 78, h: 27 },
  { name: 'BioFi Project', file: 'biofi.svg', w: 101, h: 29 },
  { name: 'Zynetic', file: 'zynetic.svg', w: 83, h: 22 },
  { name: 'Foodsteps', file: 'foodsteps.svg', w: 106, h: 29 },
  { name: 'Phoenix Security', file: 'phoenix.svg', w: 51, h: 49 },
  { name: 'The Logan School', file: 'logan.svg', w: 43, h: 40 },
  { name: 'BSY Law', file: 'bsy.svg', w: 87, h: 39 },
];

export type Project = { title: string; tags: string; image: ImageMetadata; alt: string; url?: string };
export const projects: Project[] = [
  { title: 'The Logan School', tags: 'Web redesign', image: imgLogan, alt: 'The Logan School home page: Cultivating the curiosities of gifted children', url: 'https://www.theloganschool.org/' },
  { title: 'BABA SEO', tags: 'Figma to Webflow', image: imgBaba, alt: 'BABA SEO website hero: Transform your SEO into a revenue engine', url: 'https://www.baba-seo.com/' },
  { title: 'BSY Law', tags: 'Branding, web design', image: imgBsy, alt: 'BSY Law diamond logo over a Frankfurt building', url: 'https://www.bsy-law.de/' },
  { title: 'Zynetic', tags: 'Figma to Webflow', image: imgZynetic, alt: 'Zynetic EV charging website on a tablet', url: 'https://www.zynetic.co/' },
  { title: 'Funkpiloten', tags: 'Web design', image: imgFunk, alt: 'Funkpiloten courier website on a laptop', url: 'https://die-funkpiloten.webflow.io/' },
  { title: 'Temo portfolio', tags: 'Webflow template', image: imgTemo, alt: 'Portfolio home page for Temo, a product designer', url: 'https://mosulaa.com/' },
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
    text: 'We provide video guides to show you how to edit and publish, plus 14 days of free support after launch.',
    tags: 'Video guides, 14 days of support',
  },
];

export type Review = { quote: string; name: string; role: string; avatar?: ImageMetadata; initials: string };
export const reviews: Review[] = [
  {
    quote:
      'Soye Studio did a fantastic job, as always. The team is professional, communicates clearly throughout the process, and delivered powerful Webflow integrations that added great functionality. I highly recommend Soye Studio to anyone looking for top-tier results.',
    name: 'Sandrod Zot',
    role: 'UX Designer, Georgia',
    avatar: avSandrod,
    initials: 'SZ',
  },
  {
    quote:
      'Working with Soye Studio was an absolute pleasure. They went above and beyond to design a website that’s not only beautiful but also user-focused, offering creative ideas that really elevated the experience. Truly experts — not just copy-paste designers. Thank you, Soye Studio!',
    name: 'Akhieli Kiki',
    role: 'USA',
    avatar: avKiki,
    initials: 'AK',
  },
  {
    quote:
      'I’m truly grateful for the exceptional service provided by Soye Studio. Despite my last-minute requests, they remained patient, professional, and genuinely attentive to my needs. They worked efficiently and delivered outstanding results. I highly recommend their website development services!',
    name: 'Bobby Sng',
    role: 'Singapore',
    avatar: avBobby,
    initials: 'BS',
  },
  {
    quote:
      'Soye Studio exceeded expectations in every way! Their professionalism and attention to detail in web design were truly exceptional. The collaboration was smooth, thanks to their responsiveness and cooperative approach. I HIGHLY recommend working with them!',
    name: 'Cam Strobz',
    role: 'Canada',
    avatar: avCam,
    initials: 'CS',
  },
  {
    quote:
      'Soye Studio’s professionalism in website design is truly impressive! The experience was seamless, thanks to their quick responsiveness and courteous communication. Couldn’t have asked for a better collaboration!',
    name: 'Felix Meier',
    role: 'Germany',
    avatar: avFelix,
    initials: 'FM',
  },
  {
    quote:
      'This was a great experience! Soye Studio was communicative, highly skilled, and delivered exactly what I envisioned — and fast. I’m thrilled with the result and will absolutely work with them again. Looking forward to more projects ahead!',
    name: 'J Floyd',
    role: 'USA',
    avatar: avJFloyd,
    initials: 'JF',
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
  { name: 'Aunupama Maharjan', role: 'Content writer and SEO', photo: teamAunupama },
  { name: 'Sunil Pandey', role: 'Frontend Development, Devops', photo: teamSunil },
];

export const steps = [
  { stage: 'Discovery', title: 'Find the right direction', text: 'We listen, ask questions and agree on what your website needs to do for your business.' },
  { stage: 'Wireframes', title: 'Map the experience', text: 'We test page structure and user journeys in wireframes before any visual design starts.' },
  { stage: 'Design', title: 'Figma', text: 'We design the details in Figma, then refine them for desktop and mobile.' },
  { stage: 'Development', title: 'Webflow', text: 'We build the approved design as a fast, responsive Webflow site with user-friendly interactions.' },
  { stage: 'Launch and support', title: 'Go live with confidence', text: 'Testing, launch and 14 days of support. Video guides help you take over, and ongoing care is there if you need it.' },
];

/* ---------- Pricing and contact ---------- */
export type Plan = { tier: string; name: string; text: string; price: string; time: string; features: string[]; featured?: boolean };
export const plans: Plan[] = [
  {
    tier: 'Starter', name: 'Landing page', price: '$949', time: 'Ready in 7 days',
    text: 'One focused page to launch a product, test an idea or start collecting leads.',
    features: ['1 custom page, designed in Figma', 'Responsive on every device', 'Contact form for leads capture', 'Accessibility checked against WCAG', 'Hosting and domain set up', 'Video guide to edit your page', '14 days free post launch support'],
  },
  {
    tier: 'Business', name: 'Business website', price: '$3,499', time: 'Ready in 21 days', featured: true,
    text: 'A complete website your team can update, built to be found on Google.',
    features: ['Everything in Starter', 'Up to 7 custom pages', 'CMS for your blog, projects or news', 'SEO and speed optimization', 'GSAP and Webflow interactions', 'Clean Client-First build that’s easy to edit'],
  },
  {
    tier: 'Premium', name: 'Ecommerce', price: '$6,499', time: 'Ready in 45 days',
    text: 'An online store that’s easy to shop and easy to run.',
    features: ['Everything in Business', 'Webflow Ecommerce store setup', 'Custom product, cart and checkout pages', 'Payments, checkout and mailing integration', 'Inventory setup and product filtering', 'Store management training', '30 days free post launch support'],
  },
];

export const care = {
  price: '$125',
  features: ['24/7 website monitoring', 'Content updates and bug fixes', 'Backups and security', 'Monthly performance reports'],
};

export const faqs = [
  { q: 'How do we get started?', a: 'Book a free 30-minute call and tell us about your project. We then send you a quote and a timeline. If both work for you, we sign the agreement and get started.' },
  { q: 'Can you redesign or move my current website?', a: 'Yes. We can redesign your current site and move it to Webflow, including your pages and blog posts, while keeping your SEO and features intact.' },
  { q: 'What can you help with?', a: 'Website design in Figma, Webflow builds, online stores, SEO and speed work, and Website Care. Hire us for the whole project or just one part of it.' },
  { q: 'How does payment work?', a: 'You pay 40% before we start and the remaining 60% once you approve the design. Then we build the site, set up hosting and your domain, and launch it.' },
  { q: 'Do I need to provide the content?', a: 'It helps if you have content or ideas, but you don’t need to write it yourself. Our in-house content team can write and review the copy so it’s clear and ready to convert.' },
  { q: 'What happens after launch?', a: 'You get 14 days of free support, or 30 days with the Ecommerce package, plus video guides that show you how to update your content. After that, you can subscribe to Website Care and we’ll keep your site fast, secure and up to date.' },
  { q: 'Can I update the website myself?', a: 'Yes. We build in Webflow so you can edit text, images and blog posts without code, and we give you video guides to show you how.' },
];
