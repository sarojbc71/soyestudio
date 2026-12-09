// Every fact on the home page lives here, so copy changes never touch markup.
import type { ImageMetadata } from 'astro';

import caseFunkpiloten from '../assets/work/case-funkpiloten.jpg';
import caseLogan from '../assets/work/case-logan-school.jpg';
import caseBsy from '../assets/work/case-bsy-law.jpg';
import imgLogan from '../assets/work/the-logan-school.jpg';
import imgBaba from '../assets/work/baba-seo.jpg';
import imgBsy from '../assets/work/bsy-law.jpg';
import imgZynetic from '../assets/work/zynetic.jpg';
import imgFunk from '../assets/work/funkpiloten.jpg';
import imgHexcon from '../assets/work/hexcon-design.jpg';
import avSandrod from '../assets/avatars/sandrod-zot.jpg';
import avAkhieli from '../assets/avatars/akhieli-kiki.jpg';
import avBobby from '../assets/avatars/bobby-sng.jpg';
import avCam from '../assets/avatars/cam-strobz.jpg';
import avFelix from '../assets/avatars/felix-meier.jpg';
import avJanelle from '../assets/avatars/janelle-floyd.jpg';

export const site = {
  name: 'Soye Studio',
  url: 'https://soyestudio.com',
  title: 'Soye Studio · Webflow design and development studio',
  description:
    'Soye Studio plans, designs and builds SEO-optimised Webflow websites that load fast and are simple to edit. 50+ projects for clients in 15+ countries.',
  email: 'info@soyestudio.com',
  phone: '+9779846447070',
  booking: 'https://calendly.com/sarojbc/30min',
  country: 'NP',
  // Add Dribbble here when there is a profile to link to; the footer and menu list these in order.
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/company/soyestudio' },
    { label: 'Instagram', url: 'https://www.instagram.com/soye.studio/' },
  ],
};

// Section anchors stand in for the About and Pricing pages until those pages exist.
export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export type CaseStudy = { client: string; text: string; image: ImageMetadata; alt: string };
export const caseStudies: CaseStudy[] = [
  {
    client: 'Funkpiloten',
    text: 'Learn how we optimise website design and development, for a better look and better performance too.',
    image: caseFunkpiloten,
    alt: 'Funkpiloten courier website on a laptop: “Built in Hamburg. Trusted worldwide.”',
  },
  {
    client: 'The Logan School',
    text: 'Learn how we approached the redesign for the brand and helped them improve user experience by 60%.',
    image: caseLogan,
    alt: 'The Logan School for Creative Learning website with a child looking through binoculars',
  },
  {
    client: 'BSY Law',
    text: 'From branding to website design and development. Our full process, which improved efficiency and the final outcome.',
    image: caseBsy,
    alt: 'BSY Law brand mark in front of a historic building in Frankfurt',
  },
];

export const services = [
  {
    icon: 'pen',
    title: 'Website design',
    text: 'Brand-focused, user-first design that creates clarity, consistency, and meaningful user experiences.',
  },
  {
    icon: 'browser',
    title: 'Webflow development',
    text: 'Performance-driven builds with strong structure and SEO foundations, so your site is fast, scalable and reliable.',
  },
  {
    icon: 'heart',
    title: 'Website care',
    text: 'Keep your website secure, updated, and working smoothly with ongoing expert care.',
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
  { title: 'BABA SEO', tags: 'Figma to Webflow', image: imgBaba, alt: 'BABA SEO website hero: Transform your SEO into a revenue engine' },
  { title: 'BSY Law', tags: 'Branding, web design', image: imgBsy, alt: 'BSY Law diamond logo over a Frankfurt building' },
  { title: 'Zynetic', tags: 'Figma to Webflow', image: imgZynetic, alt: 'Zynetic EV charging website on a tablet', url: 'https://www.zynetic.co/' },
  { title: 'Funkpiloten', tags: 'Web design', image: imgFunk, alt: 'Funkpiloten courier website on a laptop', },
  { title: 'Hexcon design', tags: 'Figma to Webflow', image: imgHexcon, alt: 'Hexcon design brand spectrum page', url: 'https://hexcon.design/' },
];

export const reasons = [
  {
    icon: 'pointer',
    title: 'Motion with a purpose',
    text: 'GSAP and Webflow interactions that guide attention and make each page easier to follow.',
    tags: 'GSAP, Webflow Interactions',
  },
  {
    icon: 'shield',
    title: 'Privacy and accessibility',
    text: 'GDPR and WCAG practices on every page, so your site respects visitor data and works for more people.',
    tags: 'GDPR, WCAG',
  },
  {
    icon: 'code',
    title: 'Clean, readable code',
    text: 'Client-First class naming, a dedicated style page and organised variables keep the project easy to pick up.',
    tags: 'Client-First, style page, variables',
  },
  {
    icon: 'buoy',
    title: 'Support after launch',
    text: 'Video guides show you how to edit and publish, and 14 days of free support even after the project has been completed.',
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
      'Working with Soye Studio was an absolute pleasure. They went above and beyond to design a website that’s not only beautiful but also user-focused, offering creative ideas that really elevated the experience. Truly experts, not copy-paste designers. Thank you, Soye Studio!',
    name: 'Akhieli Kiki',
    role: 'The Peri Nation, USA',
    avatar: avAkhieli,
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
      'This was a great experience! Soye Studio was communicative, highly skilled, and delivered exactly what I envisioned, and fast. I’m thrilled with the result and will absolutely work with them again. Looking forward to more projects ahead!',
    name: 'Janelle Floyd',
    role: 'Girl in Christ, USA',
    avatar: avJanelle,
  },
];
