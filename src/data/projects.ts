// Every project on /work/, in the order shown. Copy and tags match the Figma projects page.
// Tags: a card has one or two, and each tag is also a filter on the page.
import type { ImageMetadata } from 'astro';

export const projectTags = ['Website design', 'Figma to Webflow', 'Landing page', 'Website care', 'Branding'] as const;
export type ProjectTag = (typeof projectTags)[number];

export type Project = {
  slug: string; // image name in src/assets/projects
  title: string;
  tags: ProjectTag[];
  desc: string;
  alt: string;
  url: string; // the live website the card opens
};

export const projects: Project[] = [
  { slug: 'the-logan-school', title: 'The Logan School', url: 'https://www.theloganschool.org/', tags: ['Website design', 'Website care'],
    desc: 'A playful Webflow redesign for a school for gifted children, with simple navigation and gentle animations.',
    alt: 'The Logan School home page: a child looking through binoculars next to the headline Cultivating the Curiosities of Gifted Children' },
  { slug: 'bsy', title: 'BSY Rechtsanwälte PartG mbB', url: 'https://www.bsy-law.de/', tags: ['Website design', 'Branding'],
    desc: 'Brand identity, website design and Webflow development for a German law firm, in one process.',
    alt: 'BSY brand mark in front of a historic building in Frankfurt' },
  { slug: 'die-funkpiloten', title: 'Die Funkpiloten', url: 'https://die-funkpiloten.webflow.io/', tags: ['Website design'],
    desc: 'An outdated courier website rebuilt in Webflow to be modern, accessible and easy to use.',
    alt: 'Die Funkpiloten website on a laptop: Built in Hamburg. Trusted worldwide.' },
  { slug: 'fabumin', title: 'Fabumin', url: 'https://www.fabumin.com/', tags: ['Landing page'],
    desc: 'Landing page design and Webflow build for a food tech company making a natural egg replacer.',
    alt: 'Fabumin website on three phones: sustainability, product benefits and applications' },
  { slug: 'zynetic', title: 'Zynetic Co.', url: 'https://www.zynetic.co/', tags: ['Figma to Webflow'],
    desc: 'A clean Webflow website for an EV charging brand, with bold visuals and smooth interactions.',
    alt: 'Zynetic website on a tablet: Your Trusted EV Charging Station Operator' },
  { slug: 'amadeus', title: 'Amadeus.ch', url: 'https://www.amadeus.ch/', tags: ['Website design', 'Website care'],
    desc: 'A Swiss wealth management firm moved to Webflow from old hosting, for faster pages and better SEO.',
    alt: 'Amadeus Capital website on a desktop display: Creating value for future generations' },
  { slug: 'tesseract-city', title: 'Tesseract City', url: 'https://www.tesseract.city/', tags: ['Figma to Webflow'],
    desc: 'A Figma to Webflow build with modern animations and a polished, responsive experience on every screen.',
    alt: 'Tesseract City website: a modern home at dusk with the headline Beautiful, luxurious, climate-resilient homes' },
  { slug: 'phoenix-security', title: 'Phoenix Security', url: 'https://www.phoenix-security.de/', tags: ['Website design', 'Website care'],
    desc: 'Website design in Figma, built in Webflow for a security company, with ongoing website care.',
    alt: 'Phoenix Security website on a laptop, with an aerial city view and client logos' },
  { slug: 'indigenous-rewilding', title: 'Indigenous Rewilding', url: 'https://www.indigenousrewilding.org/', tags: ['Figma to Webflow', 'Landing page'],
    desc: 'A Webflow landing page for a purpose-driven organization, built around clean design and storytelling.',
    alt: 'Indigenous Rewilding landing page: Rewilding Landscapes, Building Indigenous Power, over a painted landscape' },
  { slug: 'traceable', title: 'Traceable.ai', url: 'https://www.traceable.ai/', tags: ['Figma to Webflow'],
    desc: 'A Figma to Webflow build for an API security company, made with SEO, performance and speed first.',
    alt: 'Traceable website on a monitor: One Platform to Secure Every API' },
  { slug: 'retrospkt', title: 'Retrospkt', url: 'https://restospkt.webflow.io/', tags: ['Landing page'],
    desc: 'A modern, minimal landing page for a video agency, designed in Figma and built in Webflow.',
    alt: 'Retrospkt landing page on a laptop: Let’s look back on your brand legacy and elevate your story' },
  { slug: 'bobby-sng-advisory', title: 'Bobby Sng Advisory', url: 'https://www.bobbysngadvisory.com/', tags: ['Website care'],
    desc: 'Ongoing website care for a real estate training firm in Singapore, with design tweaks and content updates.',
    alt: 'Bobby Sng Advisory website on a laptop: Grooming The Next Gen of Real Estate Leaders' },
  { slug: 'hexcon-design', title: 'Hexcon Design', url: 'https://hexcon.design/', tags: ['Figma to Webflow', 'Landing page'],
    desc: 'A Webflow landing page for a design agency, built around its lead capture form.',
    alt: 'Hexcon Design landing page with a brand spectrum form' },
  { slug: 'joukou', title: 'JouKou Co.', url: 'https://www.kk-joukou.co.jp/', tags: ['Website design'],
    desc: 'Website design in Figma and development in Webflow, from the first layout to launch.',
    alt: 'JouKou website on a laptop: two engineers in hard hats with Japanese headline text' },
  { slug: 'drovers-vet-hospital', title: 'Drovers Vet Hospital', url: 'https://www.droversvet.com.au/', tags: ['Figma to Webflow'],
    desc: 'A veterinary hospital website, built in Webflow from the client’s Figma design and tuned for every screen.',
    alt: 'Drovers Vet Hospital website: a dog and cat under the headline Where every pet is family' },
  { slug: 'muswell-hill-karate-club', title: 'Muswell Hill Karate Club', url: 'https://www.muswellhillkarate.org.uk/', tags: ['Figma to Webflow', 'Landing page'],
    desc: 'A mobile-friendly, SEO-ready landing page for a London karate club, built in Webflow from Figma.',
    alt: 'Muswell Hill Karate Club landing page with students in karate uniforms' },
  { slug: 'assignment-sewa', title: 'Assignment Sewa', url: 'https://assignmentsewa.com/', tags: ['Landing page', 'Website care'],
    desc: 'A custom-designed, mobile-responsive landing page built to convert, with ongoing website care.',
    alt: 'Assignment Sewa landing page on a laptop: The Best Academic Support for Busy International Students' },
  { slug: 'baba-seo', title: 'Baba SEO', url: 'https://www.baba-seo.com/', tags: ['Figma to Webflow'],
    desc: 'A mobile-friendly, SEO-ready Webflow build made from the client’s Figma design.',
    alt: 'Baba SEO website in blue and green: Transform your SEO into a revenue engine' },
  { slug: 'any-signals', title: 'Any Signals', url: 'https://www.anysignal.com/', tags: ['Figma to Webflow', 'Landing page'],
    desc: 'A responsive Webflow landing page with a modern design and smooth, engaging animations.',
    alt: 'Any Signals landing page on a laptop: a satellite over Earth and The End-to-End RF Platform' },
  { slug: 'food-steps', title: 'Food Steps', url: 'https://www.foodsteps.earth/', tags: ['Website care', 'Landing page'],
    desc: 'Website care for a landing page, with regular content updates and design adjustments.',
    alt: 'Foodsteps landing page: Helping food companies get to Net Zero on time and on budget' },
  { slug: 'temo-portfolio', title: 'Temo’s Portfolio', url: 'https://www.mosulaa.com/', tags: ['Figma to Webflow'],
    desc: 'A personal portfolio built in Webflow from a Figma design, with friendly animations.',
    alt: 'Temo’s portfolio: a portrait above the headline Product Designer and recent projects' },
];

const images = import.meta.glob<{ default: ImageMetadata }>('../assets/projects/*.jpg', { eager: true });
export const projectImage = (slug: string) => images[`../assets/projects/${slug}.jpg`].default;
export const tagSlug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-');
