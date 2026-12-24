// Every article lives here: copy, SEO fields and images. The list page, the post pages and the
// "Read more blogs" section are all built from this file. To publish a post, add an entry and
// drop its images into src/assets/blog/.
import type { ImageMetadata } from 'astro';

export type Block = { html?: string; img?: string; alt?: string; caption?: string };
export type Post = {
  slug: string; crumb: string; title: string; seo: string; desc: string; lead: string; card: string;
  topic: string; mins: number; date: string; hero: string; alt: string; related: string[]; blocks: Block[];
};

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/blog/*.jpg', { eager: true });
export const blogImage = (name: string) => {
  const file = files[`../assets/blog/${name}.jpg`];
  if (!file) throw new Error(`Missing blog image: ${name}`);
  return file.default;
};

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export const posts: Post[] = [
  {
    "slug": "seo-care-plan",
    "crumb": "SEO care plan",
    "title": "SEO care plan: what we check every month",
    "seo": "SEO Care Plan: What's Included | Soye Studio",
    "desc": "What an SEO care plan includes: schema, Search Console, content, page speed and monthly checks for rankings, broken links, indexing and Core Web Vitals.",
    "lead": "Ranking once isn’t enough. Here’s what we set up, what we check every month and what you get in your monthly SEO report.",
    "card": "What we set up, what we check every month and what goes in your monthly SEO report.",
    "topic": "SEO",
    "mins": 3,
    "hero": "seo-care-plan",
    "alt": "SEO care plan: a monthly report showing clicks, rankings and leads going up",
    "related": [
      "website-care-plan",
      "webflow-seo-checklist",
      "webflow-page-speed"
    ],
    "blocks": [
      {
        "html": "<p>Getting your site to rank is only the start. Rankings shift, links break, pages slow down and content goes out of date. An SEO care plan is the regular work that keeps your site easy to find, month after month.</p><p>It sits alongside a <a href=\"/blog/website-care-plan/\">website care plan</a>, which keeps your site running. SEO care is about being found and turning those visits into leads.</p><h2 id=\"what-we-set-up\">What we set up</h2><ul><li><strong>Schema markup:</strong> structured data that helps search engines understand your business, services and posts.</li><li><strong>Google Search Console:</strong> connected and verified, with your sitemap submitted.</li><li><strong>Blog and content setup:</strong> a CMS structure, page templates and SEO fields, so every new post is ready to rank.</li><li><strong>Structure and accessibility:</strong> clear headings, landmarks, alt text and ARIA labels, so people and search engines can read every page.</li><li><strong>Page speed:</strong> lighter images, fewer scripts and faster pages.</li><li><strong>Conversion tracking:</strong> form submissions and calls tracked in Google Analytics 4, so you can see leads, not just traffic.</li></ul><h2 id=\"what-we-check-every-month\">What we check every month</h2><ul><li><strong>Rankings and traffic:</strong> track your target keywords and review Google Analytics 4 for any drops.</li><li><strong>Broken links and redirects:</strong> find 404 errors and fix them with the right redirects.</li><li><strong>Indexing:</strong> watch Search Console for errors and check your sitemap and robots.txt.</li><li><strong>Core Web Vitals:</strong> keep loading, responsiveness and layout stability in the green as your site grows.</li><li><strong>Content refresh:</strong> update posts that are losing traffic, rewrite weak meta titles and descriptions, and make sure no two pages compete for the same keyword.</li><li><strong>Internal linking:</strong> link new and existing pages, so visitors and search engines find your most important content.</li></ul><h2 id=\"for-local-businesses\">For local businesses</h2><p>If customers find you nearby, we keep your Google Business Profile up to date with your hours, services, photos and posts.</p><h2 id=\"your-monthly-report\">Your monthly report</h2><p>Every month you get a short report: clicks, rankings and leads compared with last month and last year, what we fixed, and what we’ll work on next month.</p><h2 id=\"is-an-seo-care-plan-worth-it\">Is an SEO care plan worth it?</h2><p>Yes if search brings you leads or sales, or if you publish new content often. If your site is small and rarely changes, a one-time SEO setup and an occasional check may be enough.</p><h2 id=\"talk-to-us\">Want us to look after your SEO?</h2><p>Send us your website and what you need help with, and we’ll reply with what we’d focus on first.</p><p class=\"post__cta\"><a class=\"btn\" href=\"mailto:info@soyestudio.com?subject=SEO%20care%20plan%20enquiry&amp;body=Hi%20Soye%20Studio%2C%0A%0AI%27d%20like%20to%20know%20more%20about%20your%20SEO%20care%20plan.%0A%0AWebsite%3A%0AWhat%20I%20need%20help%20with%3A%0A\" data-cta=\"SEO care plan email\"><span class=\"btn__label\"><span>Ask about SEO care</span><span aria-hidden=\"true\">Ask about SEO care</span></span></a></p>"
      }
    ],
    "date": "2026-12-24"
  },
  {
    "slug": "webflow-vs-wordpress",
    "crumb": "Webflow vs WordPress",
    "title": "Webflow vs WordPress: which fits your business?",
    "seo": "Webflow vs WordPress for Business | Soye Studio",
    "desc": "Compare Webflow and WordPress on design, speed, security and cost, with honest advice from a Webflow studio on which one fits your business.",
    "lead": "Both can run a great website. The real difference is how much you want to maintain. Here’s an honest comparison of design, speed, security and cost.",
    "card": "An honest comparison of design, speed, security and cost, to help you choose the right platform.",
    "topic": "Webflow",
    "mins": 2,
    "hero": "webflow-vs-wordpress",
    "alt": "Webflow logo and WordPress logo side by side",
    "related": [
      "webflow-design-system",
      "webflow-seo-checklist",
      "website-care-plan"
    ],
    "blocks": [
      {
        "html": "<h2 id=\"the-short-answer\">The short answer</h2><p>Choose Webflow for a custom design and fast pages your team can edit without managing plugins. Choose WordPress if you depend on a specific plugin, need full control of hosting or already run a large WordPress site. We’re a Webflow studio, so we have a bias, but WordPress is still the right call for some projects.</p><h2 id=\"design-freedom-and-speed\">Design freedom and speed</h2><p>Webflow is a visual builder that writes HTML and CSS as you design, and hosts on a global CDN. WordPress usually relies on a theme or page builder, which can make custom designs heavier. It can be just as fast, with good hosting, caching and careful plugin choices.</p><h2 id=\"security-and-upkeep\">Security and upkeep</h2><p>WordPress core is rarely the problem. Patchstack counted 11,334 new vulnerabilities in the WordPress ecosystem in 2025: 91% were in plugins and only six in core. Plugins are also its biggest strength, so plan for regular updates.</p><p>Webflow builds in CMS, forms, hosting, SSL and SEO settings, and handles platform updates for you.</p><h2 id=\"editing-and-total-cost\">Editing and total cost</h2><p>Both let your team edit without a developer. Webflow lets you change content right on the page, while WordPress has a dashboard many people already know.</p><p>WordPress software is free, but hosting, premium themes, plugins and upkeep add up. Webflow charges a site plan that includes hosting. Compare the cost over two or three years, not just the first month.</p><h2 id=\"thinking-of-moving-to-webflow\">Thinking of moving to Webflow?</h2><p>We redesign and move WordPress sites to Webflow, including pages and posts, with redirects to protect your SEO. <a href=\"https://cal.com/soyestudio/book-a-call\" target=\"_blank\" rel=\"noopener\">Book a free discovery call</a> and we’ll tell you honestly if it’s a fit.</p>"
      }
    ],
    "date": "2026-12-12"
  },
  {
    "slug": "webflow-design-system",
    "crumb": "Webflow design system",
    "title": "Webflow design system: how we build consistent websites faster",
    "seo": "Webflow Design System Guide | Soye Studio",
    "desc": "See what’s inside a Webflow design system: variables, class naming, components, CMS templates and shared libraries that keep websites consistent.",
    "lead": "A Webflow design system is a shared set of variables, styles and components that every page is built from. Here’s what’s inside ours and why it helps your website.",
    "card": "The variables, styles and components behind every Soye Studio build, and why they matter.",
    "topic": "Design",
    "mins": 4,
    "hero": "webflow-design-system",
    "alt": "A Webflow style guide card with brand colors, typography and button styles",
    "related": [
      "figma-to-webflow-checklist",
      "webflow-page-speed",
      "webflow-vs-wordpress"
    ],
    "blocks": [
      {
        "html": "<h2 id=\"why-use-a-design-system-for-webflow-development\">Why use a design system for Webflow development?</h2><p>A design system lets us skip repetitive setup and start on the work that matters. Every project gets four benefits:</p><ol><li><strong>Faster builds.</strong> We never start from zero. Fonts, colors, sizes, buttons and layouts are already in place, so every Webflow build begins with a head start.</li><li><strong>Clean, organized code.</strong> Everything is named and structured the same way, so any project is easy to read, hand over and maintain.</li><li><strong>Easy customization.</strong> The base stays the same, and we adapt colors, typography and components to match each client’s brand.</li><li><strong>More time for the details.</strong> Because the foundation is already in place, we spend our time on design, interactions and strategy instead of setup.</li></ol><p>The result: faster Webflow builds, and websites that stay consistent as they grow.</p><h2 id=\"whats-inside-our-webflow-design-system\">What’s inside our Webflow design system?</h2><p>A Webflow design system is a shared set of rules, styles and reusable parts that keeps a website consistent and quick to build. Ours has five parts: variables, styles, components, page templates with CMS, and shared libraries.</p><h3 id=\"webflow-variables\">Webflow variables</h3><p>Variables are the design tokens we use across every website, mostly for fonts, colors and sizes. Change one variable and the whole site updates.</p>"
      },
      {
        "img": "webflow-variables",
        "alt": "Color variables panel in the Webflow Designer",
        "caption": "Color, font and size variables in Webflow"
      },
      {
        "html": "<h3 id=\"client-first-class-naming\">Client-First class naming</h3><p>We use Finsweet’s Client-First class naming in Webflow. Every class name makes sense at a glance, so clients and developers know exactly what it does. A button is named button, with variations like button is-secondary.</p><p>We also keep a style guide page that shows every class in one place, and it’s where we update the design system.</p><h3 id=\"reusable-components\">Reusable components</h3><p>Frequently used elements live in Webflow components: cards, navigation, footer and more. We build them once and reuse them across pages and projects.</p>"
      },
      {
        "img": "webflow-components",
        "alt": "Components panel in the Webflow Designer with a preview of a reusable resources block",
        "caption": "Reusable components in the Webflow Designer"
      },
      {
        "html": "<h3 id=\"page-templates-and-webflow-cms\">Page templates and Webflow CMS</h3><p>Smaller sites use static page templates, such as a landing page or a service page. When a site needs many pages of the same type, like blog posts, news or events, we build them with Webflow CMS collections.</p><h3 id=\"shared-webflow-libraries\">Shared Webflow libraries</h3><p>We keep a Webflow project called Launchpad that holds our default variables and styles: heading 1, heading 2, display headings, text colors, primary and brand colors, and every other starting point a website needs. We share it as a Webflow library with each new project, so no build starts from scratch. And because we know the system well, every build starts fast.</p><h2 id=\"how-we-keep-our-design-system-up-to-date\">How we keep our design system up to date</h2><p>A design system is never finished. AI is changing how websites are designed and built, and Webflow development is changing with it. When we find something that makes us faster, we act on it right away: we add it, update it or remove it. This keeps the system lean, current and useful.</p><p>Staying open to learning is the main goal. Each project teaches us something, and the design system is where those lessons end up.</p><h2 id=\"what-this-means-for-your-webflow-website\">What this means for your Webflow website</h2><p>Our design system is the foundation of Webflow development at Soye Studio. Variables, Client-First styles, components, templates, CMS and shared libraries give every project a head start, and regular updates keep it ready for what comes next. Want a Webflow website built on a clean, fast and well-organized foundation? <a href=\"https://cal.com/soyestudio/book-a-call\" target=\"_blank\" rel=\"noopener\">Book a free discovery call</a> with Soye Studio.</p>"
      }
    ],
    "date": "2026-12-12"
  },
  {
    "slug": "figma-to-webflow-checklist",
    "crumb": "Figma to Webflow checklist",
    "title": "Figma to Webflow: a handoff checklist that prevents rebuilds",
    "seo": "Figma to Webflow Handoff Checklist | Soye Studio",
    "desc": "Our Figma to Webflow handoff checklist covers variables, components, class naming, images, breakpoints and QA, so your build matches the design.",
    "lead": "Most Webflow delays start in the design file. Here’s the checklist we run before building, so the live site matches the design and is ready for search.",
    "card": "Prepare styles, structure and images in Figma, so your Webflow build matches the design.",
    "topic": "Design",
    "mins": 3,
    "hero": "figma-to-webflow",
    "alt": "Figma to Webflow: the Figma logo with an arrow to the Webflow logo",
    "related": [
      "webflow-design-system",
      "webflow-seo-checklist",
      "website-accessibility-basics"
    ],
    "blocks": [
      {
        "html": "<h2 id=\"fix-it-in-figma-not-after-launch\">Fix it in Figma, not after launch</h2><p>Missing states, unnamed layers and one-off styles turn into guesswork in Webflow. A clean handoff means fewer questions, a faster build and a solid base for search: clear structure, light images and useful alt text.</p><h2 id=\"build-a-system-not-just-screens\">Build a system, not just screens</h2><p>Webflow works best when the design already follows a system. Before the build, we check for:</p><ul><li><strong>Variables:</strong> brand, text, background and border colors that map to Webflow variables.</li><li><strong>Text styles:</strong> every heading and paragraph size on desktop, tablet and mobile.</li><li><strong>A spacing scale:</strong> a small, fixed set of spacing and radius values.</li><li><strong>Components:</strong> buttons, cards, navigation and forms with clear variants and hover states. Each becomes a Webflow component you update once.</li></ul><h2 id=\"make-the-structure-easy-to-read\">Make the structure easy to read</h2><p>Name frames after what they are (Hero, Pricing, Footer), not Frame 2147, and use auto layout so spacing translates into flexbox and grid. Map each page with one H1, H2s for sections and H3s inside them.</p><p>We build with Finsweet’s Client-First naming, using class names like section_hero or button is-secondary. Anyone on your team can read the build, and shared classes keep the CSS lean.</p><h2 id=\"ship-images-that-dont-slow-you-down\">Ship images that don’t slow you down</h2><p>Images are usually the heaviest part of a page, and speed feeds into Google’s Core Web Vitals.</p><ul><li><strong>Icons and logos:</strong> export as SVG.</li><li><strong>Photos:</strong> export at display size, or 2x for sharp screens.</li><li><strong>Format:</strong> convert to AVIF or WebP in Webflow’s Assets panel. Conversion replaces the original, so keep a backup.</li><li><strong>Names and alt text:</strong> team-photo-kathmandu.avif says something. IMG_4821.jpg doesn’t.</li></ul><h2 id=\"design-the-small-screens-and-the-motion\">Design the small screens and the motion</h2><p>Webflow styles cascade from desktop down to tablet and mobile, so design at least those three. Navigation, long headings, tables and image crops all behave differently on small screens.</p><p>Write down what moves and how: hover states, menu behavior, scroll animations and page transitions. A short note or prototype link saves hours, especially for GSAP animations.</p><h2 id=\"qa-before-you-publish\">QA before you publish</h2><ul><li>Compare every page with Figma on real devices.</li><li>Test forms, links and the 404 page.</li><li>Run PageSpeed Insights and Webflow’s Audit panel.</li><li>Set titles, meta descriptions and Open Graph images.</li></ul><p>AI tools can draft alt text, tidy layer names and catch typos. We still review everything by hand.</p><h2 id=\"have-a-figma-file-ready\">Have a Figma file ready?</h2><p>Send it over. We’ll flag anything missing and send you a quote and timeline. <a href=\"https://cal.com/soyestudio/book-a-call\" target=\"_blank\" rel=\"noopener\">Book a free discovery call</a> to start.</p>"
      }
    ],
    "date": "2026-12-12"
  },
  {
    "slug": "website-accessibility-basics",
    "crumb": "Website accessibility basics",
    "title": "Website accessibility basics every small business should fix",
    "seo": "Website Accessibility Basics | Soye Studio",
    "desc": "Fix the most common website accessibility problems: contrast, alt text, headings, keyboard use and forms, plus free ways to test your site.",
    "lead": "In WebAIM’s 2026 scan of the top million home pages, 95.9% had detectable accessibility failures. Start with a few basics you can check for free.",
    "card": "Contrast, alt text, keyboard use and forms: the checks that help every visitor use your site.",
    "topic": "Accessibility",
    "mins": 2,
    "hero": "website-accessibility",
    "alt": "Accessibility basics: text samples with a passing and a failing contrast ratio",
    "related": [
      "figma-to-webflow-checklist",
      "webflow-seo-checklist",
      "webflow-page-speed"
    ],
    "blocks": [
      {
        "html": "<h2 id=\"why-website-accessibility-matters-for-your-business\">Why website accessibility matters for your business</h2><p>Accessibility means people can use your site with a screen reader, without a mouse, with low vision or color blindness, or with a temporary injury. Most businesses aim for WCAG level AA. In the EU, the European Accessibility Act has applied to many online stores and services since June 2025.</p><h2 id=\"make-everything-easy-to-see-and-read\">Make everything easy to see and read</h2><p>Low-contrast text is the most common failure: WebAIM found it on 83.9% of home pages in 2026.</p><ul><li><strong>Contrast:</strong> at least 4.5:1 for normal text and 3:1 for large text.</li><li><strong>Alt text:</strong> one short sentence on what an image shows. Mark decorative images as decorative.</li><li><strong>Headings:</strong> one H1, then H2s and H3s in order. Pick levels for structure, not size.</li></ul><h2 id=\"let-people-use-it-their-way\">Let people use it their way</h2><ul><li><strong>Keyboard:</strong> menus, buttons, forms and pop-ups should all work without a mouse, with a visible focus outline.</li><li><strong>Forms:</strong> give every field a visible label and explain errors in words.</li><li><strong>Buttons:</strong> say what happens, like “Send message” instead of “Submit”.</li><li><strong>Motion:</strong> respect the reduced motion setting by toning down parallax, autoplay and large animations.</li></ul><h2 id=\"test-your-site-in-10-minutes\">Test your site in 10 minutes</h2><ul><li><strong>Keyboard:</strong> browse for five minutes without a mouse.</li><li><strong>Lighthouse:</strong> built into Chrome, with a score and a list of fixes.</li><li><strong>WAVE:</strong> highlights problems directly on your page.</li><li><strong>Webflow Audit panel:</strong> flags missing alt text and heading order. It doesn’t check contrast, inside components or alt text on CMS images, so check those yourself.</li></ul><h2 id=\"not-sure-where-your-site-stands\">Not sure where your site stands?</h2><p>We check every site we build against WCAG before launch. <a href=\"https://cal.com/soyestudio/book-a-call\" target=\"_blank\" rel=\"noopener\">Book a free discovery call</a> and we’ll show you what to fix first.</p>"
      }
    ],
    "date": "2026-12-12"
  },
  {
    "slug": "webflow-seo-checklist",
    "crumb": "Webflow SEO checklist",
    "title": "Webflow SEO checklist: what to set up before launch",
    "seo": "Webflow SEO Checklist Before Launch | Soye Studio",
    "desc": "Set up redirects, title tags, meta descriptions, sitemap, schema and Core Web Vitals checks before you launch your Webflow website.",
    "lead": "Webflow gives you the SEO tools, but they only work once you set them up. Here’s what we check before every launch.",
    "card": "Redirects, titles, sitemap and schema to set up so search engines can find your site.",
    "topic": "SEO",
    "mins": 2,
    "hero": "webflow-seo-checklist",
    "alt": "Webflow SEO checklist: title tags, meta descriptions, sitemap, alt text and 301 redirects",
    "related": [
      "webflow-page-speed",
      "website-accessibility-basics",
      "website-care-plan"
    ],
    "blocks": [
      {
        "html": "<h2 id=\"protect-your-rankings-from-day-one\">Protect your rankings from day one</h2><p>Broken URLs and missing redirects can cost you rankings you already earned, and they take far longer to fix after launch.</p><ul><li><strong>Redirects:</strong> add a 301 from every changed URL in Site settings, under Publishing.</li><li><strong>URLs:</strong> keep slugs short and descriptive, like /services/webflow-development.</li><li><strong>Staging:</strong> turn off indexing for your webflow.io domain so it doesn’t compete with your real one.</li></ul><h2 id=\"earn-the-click\">Earn the click</h2><ul><li><strong>Titles:</strong> unique, around 50 to 60 characters, with the main keyword near the front.</li><li><strong>Meta descriptions:</strong> about 150 characters that give people a reason to visit.</li><li><strong>Open Graph:</strong> set the image and text people see on LinkedIn, WhatsApp or Slack.</li><li><strong>CMS pages:</strong> connect these to CMS fields so every new post gets them automatically.</li></ul><h2 id=\"help-search-engines-and-ai-understand-you\">Help search engines and AI understand you</h2><ul><li><strong>Sitemap:</strong> turn on the auto-generated sitemap and check robots.txt isn’t blocking key pages.</li><li><strong>Structure:</strong> use one H1, descriptive alt text and clear anchor text between related pages.</li><li><strong>Schema:</strong> add Organization or LocalBusiness and Article markup in the Schema markup field in Page settings.</li></ul><h2 id=\"check-speed-then-keep-watching\">Check speed, then keep watching</h2><p>Run key pages through PageSpeed Insights. Good Core Web Vitals means LCP within 2.5 seconds, INP under 200 milliseconds and CLS under 0.1.</p><p>After launch, verify your site in Google Search Console, submit your sitemap and check for indexing errors in the first few weeks.</p><h2 id=\"want-it-done-for-you\">Want it done for you?</h2><p>SEO and speed optimization are included in every Business and Ecommerce website we build. <a href=\"https://cal.com/soyestudio/book-a-call\" target=\"_blank\" rel=\"noopener\">Book a free discovery call</a> and we’ll check your Webflow setup.</p>"
      }
    ],
    "date": "2026-12-12"
  },
  {
    "slug": "webflow-page-speed",
    "crumb": "Webflow page speed",
    "title": "Slow Webflow site? How to improve your page speed",
    "seo": "How to Speed Up a Webflow Site | Soye Studio",
    "desc": "Speed up a slow Webflow site by fixing heavy images, unused scripts and animations, then test Core Web Vitals with free Google tools.",
    "lead": "A slow website usually comes down to heavy images, unused scripts and animations that never stop. Here’s how to fix each one and test the result for free.",
    "card": "Fix heavy images, unused scripts and endless animations, then test the result for free.",
    "topic": "SEO",
    "mins": 4,
    "hero": "webflow-page-speed",
    "alt": "PageSpeed Insights report showing a desktop performance score of 99",
    "related": [
      "webflow-seo-checklist",
      "website-accessibility-basics",
      "website-care-plan"
    ],
    "blocks": [
      {
        "html": "<h2 id=\"why-website-speed-matters\">Why website speed matters</h2><p>A slow site costs you before anyone reads a word. Visitors leave pages that take too long to load, and Google uses page experience signals like Core Web Vitals when it ranks pages. A faster site keeps people around longer and gives your SEO a stronger base.</p><p>The good news: most slow sites we look at are slow for the same few reasons, and each one can be fixed without a redesign.</p><h2 id=\"image-optimization\">Image optimization</h2><p>Images are usually the heaviest part of a page. A 4000-pixel photo shown in a 600-pixel card still downloads in full. Here’s how we keep images light:</p><ul><li><strong>Resize before you upload.</strong> Export images close to the size they are shown at, and compress them.</li><li><strong>Use SVG where you can.</strong> Icons, logos and simple illustrations work best as SVG. It stays sharp at any size and is usually the lightest option.</li><li><strong>Use AVIF instead of JPG or PNG.</strong> For photos, AVIF keeps the same quality at a fraction of the file size.</li><li><strong>Lazy load below the first screen.</strong> The browser then downloads those images only when a visitor scrolls near them. Keep the hero image loading right away.</li><li><strong>Name files and write alt text properly.</strong> A file named cable-stayed-bridge-aerial.avif with alt text that describes the image helps search engines and screen reader users understand it.</li></ul>"
      },
      {
        "img": "jpg-vs-avif",
        "alt": "Webflow asset settings for the same photo saved as a 1.47 MB JPG and a 318.1 kB AVIF",
        "caption": "The same 4000 × 2250 px image: 1.47 MB as JPG, 318.1 kB as AVIF."
      },
      {
        "html": "<h2 id=\"unused-scripts-and-third-party-code\">Unused scripts and third-party code</h2><p>Every chat widget, tracking tag and slider library adds JavaScript that the browser has to download and run, even on pages that never use it.</p><p>Take a Swiper slider. If your reviews slider only lives on the home page, its script doesn’t belong in the site-wide project settings, where every page, including Contact, has to load it. Add it to the home page’s own custom code instead, so each page loads only the code it needs.</p><p>Then do a quick audit: open your site settings and each page’s custom code, list every script and ask who still needs it. Remove the ones nobody can name, and load the rest after the page content, not before it.</p>"
      },
      {
        "img": "page-settings-code",
        "alt": "Custom code fields in the Webflow page settings of a home page",
        "caption": "Page-specific code lives in that page’s settings, not in the site-wide settings."
      },
      {
        "html": "<h2 id=\"animations-and-videos\">Animations and videos</h2><p>Animations make a site feel alive, but anything that moves costs processing power. The rule we follow: only animate what the visitor can see.</p><ul><li><strong>Pause loops off screen.</strong> Text marquees, looping sliders and background animations should stop when they leave the viewport and start again when they come back.</li><li><strong>Treat videos the same way.</strong> Play background videos only while they are in view, and don’t load a video until it’s needed.</li><li><strong>Animate transform and opacity</strong> instead of width, height or position. They are cheaper for the browser to render.</li><li><strong>Respect reduced motion.</strong> Visitors who turn on reduced motion in their system settings should get a calmer version of the site.</li><li><strong>Test on a mid-range phone,</strong> not only on your laptop.</li></ul><p>In Webflow, use scroll-into-view triggers for interactions. With GSAP or custom code, an IntersectionObserver can pause and play animations as they enter and leave the screen.</p><h2 id=\"how-to-test-your-website-speed\">How to test your website speed</h2><p>Google has free tools that show how fast your site is and what to fix first:</p><ul><li><strong>PageSpeed Insights:</strong> enter your URL to get a performance score for mobile and desktop, your Core Web Vitals and a list of fixes.</li><li><strong>Lighthouse:</strong> built into Chrome DevTools, so you can test pages before they go live.</li><li><strong>Search Console:</strong> its Core Web Vitals report shows how real visitors experience your pages over time.</li></ul><p>Fix images first, then scripts, then animations, and test again after each step.</p><h2 id=\"need-help-speeding-up-your-website\">Need help speeding up your website?</h2><p>Website speed optimization is part of what we do at Soye Studio. We audit your site, fix images, scripts and animations, and test the result on mobile and desktop. If your site feels slow, <a href=\"https://cal.com/soyestudio/book-a-call\" target=\"_blank\" rel=\"noopener\">book a free discovery call</a> and we’ll take a look.</p>"
      }
    ],
    "date": "2026-12-12"
  },
  {
    "slug": "website-care-plan",
    "crumb": "Website care plans",
    "title": "Website care plans: what should happen after launch",
    "seo": "Website Care Plans Explained | Soye Studio",
    "desc": "Learn what a website care plan should cover, what you can do yourself, and when monthly website maintenance is worth paying for.",
    "lead": "Launch day isn’t the finish line. Here’s what keeps a website healthy, what you can do yourself and when a care plan pays off.",
    "card": "What keeps a website healthy after launch, and when a care plan is worth paying for.",
    "topic": "Webflow",
    "mins": 2,
    "hero": "website-care",
    "alt": "Webflow website care: a radar watching over security, backups, speed and search",
    "related": [
      "webflow-page-speed",
      "webflow-seo-checklist",
      "webflow-vs-wordpress"
    ],
    "blocks": [
      {
        "html": "<p>Content goes out of date, links break, new pages are needed and browsers change. Without regular care, small problems pile up until the site feels slow or broken.</p><h2 id=\"what-a-website-care-plan-covers\">What a website care plan covers</h2><ul><li><strong>Monitoring:</strong> you know quickly if your site goes down.</li><li><strong>Backups and security:</strong> roll back mistakes and catch problems with forms or integrations early.</li><li><strong>Speed:</strong> pages stay fast as content grows.</li><li><strong>Updates and fixes:</strong> small changes happen without a new project.</li><li><strong>Reports:</strong> see what was done each month.</li></ul><p>New pages and features are bigger work, usually quoted separately. On WordPress, care includes core, theme and plugin updates. Webflow handles platform updates, so your effort goes into content, speed and SEO.</p><h2 id=\"what-you-can-do-yourself\">What you can do yourself</h2><ul><li><strong>Content:</strong> edit text, images and posts in Webflow with the Content editor role. The legacy Editor was retired in August 2026.</li><li><strong>Forms:</strong> send a test and check it reaches the right inbox.</li><li><strong>Search:</strong> review Google Search Console monthly.</li><li><strong>Speed:</strong> run PageSpeed Insights after big changes.</li></ul><h2 id=\"is-a-care-plan-worth-it\">Is a care plan worth it?</h2><p>Yes if your site brings in leads or sales, changes often or has nobody to look after it. If it rarely changes, the free support after launch and an occasional check-up may be enough.</p><h2 id=\"how-our-website-care-works\">How our Website Care works</h2><p>Every project includes 14 days of free support, or 30 days with Ecommerce. After that, Website Care is $125 a month with 24/7 monitoring, content updates and bug fixes, backups, security and monthly performance reports. Cancel with 14 days’ notice. <a href=\"https://cal.com/soyestudio/book-a-call\" target=\"_blank\" rel=\"noopener\">Book a free discovery call</a> to talk it through.</p>"
      }
    ],
    "date": "2026-12-12"
  }
];
