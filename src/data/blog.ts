// Every article lives here: copy, SEO fields and images. The list page, the post pages and the
// "Read more blogs" section are all built from this file. To publish a post, add an entry and
// drop its images into src/assets/blog/.
import type { ImageMetadata } from 'astro';

export type Block = { html?: string; img?: string; alt?: string; caption?: string };
export type Post = {
  slug: string; crumb: string; title: string; seo: string; desc: string; lead: string; card: string;
  topic: string; mins: number; date: string;
  /** Set when the text of a published post changes, for search engines. */
  updated?: string;
  hero: string; alt: string; related: string[]; blocks: Block[];
};

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/blog/*.jpg', { eager: true });
export const blogImage = (name: string) => {
  const file = files[`../assets/blog/${name}.jpg`];
  if (!file) throw new Error(`Missing blog image: ${name}`);
  return file.default;
};

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric', timeZone: 'UTC' });

// The large card at the top of the blog page. It stays on this post until it is changed here,
// even when newer posts go up.
export const featured = {
  slug: 'website-care-plan',
  text: 'Launch day isn’t the finish line. What keeps a site healthy and when a care plan pays off.',
};

export const posts: Post[] = [
  {
    "slug": "webflow-website-care-plan",
    "crumb": "Webflow care plan",
    "title": "Webflow website care plan: what you get and who needs one",
    "seo": "Webflow Website Care Plan & Pricing | SoyeStudio",
    "desc": "See what a Webflow website care plan includes, who needs one and what it costs: $200 a month for business websites and online stores.",
    "lead": "Webflow keeps your site online. A care plan keeps everything on it working, from forms and products to speed and SEO.",
    "card": "Who needs a care plan, what gets checked every month and what it costs.",
    "topic": "Webflow",
    "mins": 3,
    "hero": "webflow-care-plan",
    "alt": "Webflow care plan: the Webflow logo inside a glowing blue heart, with labels for speed, CMS, forms, SEO, checkout and bugs",
    "related": [
      "website-care-plan",
      "webflow-seo-checklist",
      "webflow-page-speed"
    ],
    "blocks": [
      {
        "html": "<p>Your Webflow site worked perfectly on launch day. Since then you’ve added pages, changed products and connected a tool or two. Then a form stops sending, and you only find out when a customer asks why you never replied.</p><p>A Webflow website care plan is a monthly service. We check your site, fix what breaks and tell you what to improve next. It costs $200 a month, for business websites and online stores.</p><p>New to care plans? Start with <a href=\"/blog/website-care-plan/\">what should happen after launch</a>.</p><h2 id=\"who-is-a-webflow-care-plan-for\">Who is a Webflow care plan for?</h2><p>It’s for business and e-commerce websites with a lot going on. You’ll get the most from it if:</p><ul><li>You have a lot of pages, products or CMS items.</li><li>You publish or change something every month.</li><li>Your enquiries and sales depend on forms, filters, checkout or connected tools.</li><li>Nobody on your team has time to check it all.</li></ul><h3 id=\"only-have-a-landing-page\">Only have a landing page? You don’t need one</h3><p>A landing page is one or two pages made for marketing, so there’s very little to look after. We build every element so it’s easy to update, send you video guides after launch and include 14 days of free support. You can make the small changes yourself.</p><h2 id=\"what-webflow-doesnt-check-for-you\">What Webflow doesn’t check for you</h2><p>Webflow takes care of hosting, SSL and backups, and there are no plugins to update. It won’t check that your site still works for your customers. These are the problems that get missed:</p><ul><li>A contact form stops reaching your inbox.</li><li>A link leads to a page that no longer exists.</li><li>A product or blog post goes live without an image, price or SEO title.</li><li>Large images slow down a page that used to be quick.</li></ul><p>Want to check your own site first? Use our <a href=\"/blog/webflow-seo-checklist/\">Webflow SEO checklist</a> and <a href=\"/blog/webflow-page-speed/\">page speed guide</a>.</p>"
      },
      {
        "img": "care-404-form-error",
        "alt": "Example online store showing a 404 page not found error, next to a phone with a contact form that failed to send",
        "caption": "Your customers see these errors before you do"
      },
      {
        "html": "<h2 id=\"see-what-your-website-brings-in\">See what your website brings in</h2><p>We set up tracking across every page, so you can look at your own numbers whenever you like:</p><ul><li><strong>Google Analytics 4:</strong> how many people visit, where they come from and what they do.</li><li><strong>Google Tag Manager:</strong> which buttons people click and which forms they send.</li><li><strong>Google Search Console:</strong> what people searched for before they found you.</li><li><strong>Ads pixels and tags:</strong> added when you ask, so you can see which ads bring in enquiries.</li></ul><p>It’s your data. If you’ve never used these tools, we’ll walk you through them.</p>"
      },
      {
        "img": "care-search-console",
        "alt": "Example Google Search Console performance report with clicks, impressions and top search queries",
        "caption": "Google Search Console shows what people searched for before they found you"
      },
      {
        "html": "<h2 id=\"webflow-care-plan-pricing\">Webflow care plan pricing</h2><p>The plan is paid monthly, and you can cancel with 14 days’ notice.</p><div class=\"plans\"><section class=\"plan\"><h3>Website care</h3><p class=\"plan__price\"><strong>$200</strong> a month</p><p>For business websites and online stores.</p><ul><li>Monthly checks of forms and links</li><li>Content updates and CMS fixes</li><li>Small design edits</li><li>Product and checkout checks for online stores</li><li>Page speed and SEO checks</li><li>Analytics and ad tracking</li><li>Monthly report with new ideas</li></ul><a class=\"btn\" href=\"mailto:info@soyestudio.com?subject=Website%20Care%20plan%20enquiry&amp;body=Hi%20SoyeStudio%2C%0A%0AI%27d%20like%20to%20know%20more%20about%20the%20Website%20Care%20plan.%0A%0AWebsite%3A%0AWhat%20I%20need%20help%20with%3A%0A\" data-cta=\"Website care plan email\"><span class=\"btn__label\"><span>Ask about Website Care</span><span aria-hidden=\"true\">Ask about Website Care</span></span></a></section></div><p>The button opens an email to <a href=\"mailto:info@soyestudio.com\">info@soyestudio.com</a>. Add your website address and we’ll reply with the next step. Redesigns, new features and site migrations are quoted separately.</p>"
      }
    ],
    "date": "2026-12-26"
  },
  {
    "slug": "seo-care-plan",
    "crumb": "SEO care plan",
    "title": "SEO care plan: a practical checklist to improve your rankings",
    "seo": "SEO Care Plan: A Practical Checklist | SoyeStudio",
    "desc": "A practical SEO care plan checklist: what to set up once, what to check every month, what your report should show and how long results take.",
    "lead": "What to set up once, what to check every month and how long results really take. This is the SEO checklist we follow, with examples.",
    "card": "What to set up once, what to check every month and how long results really take.",
    "topic": "SEO",
    "mins": 5,
    "hero": "seo-care-plan",
    "alt": "SEO care plan: a car body shop’s search result moving up from position 9 to 2",
    "related": [
      "webflow-page-speed",
      "webflow-seo-checklist",
      "webflow-vs-wordpress"
    ],
    "blocks": [
      {
        "html": "<p>An SEO care plan is regular work on your content, your website’s technical setup and your Google listings, so people keep finding you after launch. You set the foundations up once, check them every month and use what you learn to decide what to publish next.</p><p>It’s different from a <a href=\"/blog/website-care-plan/\">website care plan</a>, which keeps the site itself online, backed up and secure. Here’s the checklist we work through.</p><h2 id=\"start-with-genuine-content\">Start with genuine content</h2><p>No setting or plugin makes up for a page that doesn’t help anyone. If you offer a solid service and explain it clearly, you already have the hardest part. Then make each page easy to understand:</p><ul><li><strong>One clear H1 per page:</strong> name the service in the words your customers would type.</li><li><strong>Match the search:</strong> someone looking up “dent repair cost” wants prices, so give them prices first.</li><li><strong>Useful alt text:</strong> describe what each image shows, for people who can’t see it and for search engines.</li><li><strong>No bulk AI pages:</strong> AI can help you draft. Pages made in bulk with nothing new to say fall under <a href=\"https://developers.google.com/search/docs/essentials/spam-policies\" rel=\"noopener\">Google’s spam policies</a>.</li></ul><h3 id=\"dont-copy-one-page-for-every-city\">Don’t copy one page for every city</h3><p>Say you repair car dents in Leeds and York. If both pages share the same text, prices, reviews and photos, and only the city name in the heading changes, visitors learn nothing new. Google also warns against near-identical city pages. Change what’s really different: the photos, the jobs you do there, prices, reviews, FAQs and how quickly you can get to them.</p>"
      },
      {
        "img": "seo-city-pages",
        "alt": "Two web pages for one car body shop: a workshop respray page for Leeds and a mobile dent repair page for York, with different photos, times and buttons",
        "caption": "Two city pages that each earn their place: different photo, service, timing and next step. Example business."
      },
      {
        "html": "<h2 id=\"get-the-technical-setup-right\">Get the technical setup right</h2><p>This is mostly one-time work. Do it well, then keep an eye on it.</p><ul><li><strong>Structure and accessibility:</strong> headings in order, clear page sections and labelled buttons and forms. ARIA labels help screen reader users where plain HTML can’t. Start with our <a href=\"/blog/website-accessibility-basics/\">accessibility basics</a>.</li><li><strong>Schema markup:</strong> tells search engines whether a page is a business, a service or an article, and can make it eligible for richer results.</li><li><strong>Readable URLs:</strong> /car-dent-repair-leeds beats /page-27.</li><li><strong>Light images:</strong> SVG for logos and icons, WebP or AVIF for photos.</li><li><strong>Page speed:</strong> aim for the main content in 2.5 seconds or less. Here’s <a href=\"/blog/webflow-page-speed/\">how to speed up a slow site</a>.</li><li><strong>Sitemap and robots.txt:</strong> show Google which pages exist and which to skip.</li><li><strong>Open Graph:</strong> sets the title and image people see when your page is shared.</li></ul><p>Building on Webflow? Our <a href=\"/blog/webflow-seo-checklist/\">Webflow SEO checklist</a> covers each setting.</p><aside class=\"post__box\"><div><p class=\"post__box-title\">Not sure what’s holding your site back?</p><p>Send us your website and we’ll reply with what we’d fix first.</p></div><a class=\"btn\" href=\"mailto:info@soyestudio.com?subject=SEO%20care%20plan%20enquiry&amp;body=Hi%20Soye%20Studio%2C%0A%0AI%27d%20like%20to%20know%20more%20about%20your%20SEO%20care%20plan.%0A%0AWebsite%3A%0AWhat%20I%20need%20help%20with%3A%0A\" data-cta=\"SEO care plan email, mid-article\"><span class=\"btn__label\"><span>Ask about SEO care</span><span aria-hidden=\"true\">Ask about SEO care</span></span></a></aside><h2 id=\"use-google-search-console-to-plan-whats-next\">Use Google Search Console to plan what’s next</h2><p>Search Console is free and shows the searches you appear for, which pages get clicks and which pages Google can’t index. It tells you what customers want in their own words.</p><p>Take the body shop again. In 28 days, Google showed it 640 times for “car dent repair cost”, but only 3 people clicked. Customers want prices and the site doesn’t have a page that answers them, so a pricing guide is the obvious next page to write.</p>"
      },
      {
        "img": "seo-search-console",
        "alt": "Search Console table of searches for a car body shop, with “car dent repair cost” highlighted: 3 clicks from 640 impressions",
        "caption": "Lots of impressions and few clicks: a clear sign of what to write next. Example data."
      },
      {
        "html": "<p>Look for searches with plenty of impressions and few clicks. Each one is a hint for your next blog post, case study or pricing page. When it’s live, submit it with the URL Inspection tool. That asks Google to crawl it, which can still take <a href=\"https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl\" rel=\"noopener\">a few days to a few weeks</a>.</p><h2 id=\"set-up-your-google-business-profile\">Set up your Google Business Profile</h2><p>If customers find you locally, this is one of the simplest things you can do. Google ranks local results mainly on <a href=\"https://support.google.com/business/answer/7091\" rel=\"noopener\">relevance, distance and popularity</a>, and you can’t pay for a better spot. What you can do is fill in everything:</p><ul><li>Pick the category that fits your main service.</li><li>Add opening hours, phone number, website, services and the areas you cover.</li><li>Upload real photos of your work, team and premises.</li><li>Ask happy customers for a review and reply to every one.</li><li>Keep your name, address and phone number the same as on your website.</li></ul>"
      },
      {
        "img": "seo-business-profile",
        "alt": "A car body shop on a map, with its photo, 4.8 star rating, address, opening hours, website and phone number filled in",
        "caption": "A complete profile answers the basics before anyone opens your website. Example business."
      },
      {
        "html": "<h2 id=\"does-seo-help-you-show-up-in-ai-search\">Does SEO help you show up in AI search?</h2><p>Yes. Google says its AI results need <a href=\"https://developers.google.com/search/docs/appearance/ai-features\" rel=\"noopener\">no special markup</a>. Your page has to be indexed and able to appear in normal search first, so the work above counts for both. It also helps to answer the main question early, use clear headings and keep facts up to date.</p><h2 id=\"what-we-check-every-month\">What we check every month</h2><ul><li><strong>Rankings and traffic:</strong> track your main keywords and look into any drops in Analytics.</li><li><strong>Broken links:</strong> find 404 errors and redirect them to the right page.</li><li><strong>Indexing:</strong> fix Search Console errors and request indexing for key pages that are missing.</li><li><strong>Core Web Vitals:</strong> keep pages quick to load, quick to respond and steady on screen.</li><li><strong>Content refresh:</strong> update posts that are losing traffic, rewrite weak titles and descriptions, and make sure two pages aren’t competing for the same search.</li><li><strong>Internal links:</strong> connect new pages to the ones that matter most.</li></ul><h2 id=\"whats-in-your-monthly-seo-report\">What’s in your monthly SEO report</h2><p>You shouldn’t need to be an SEO expert to read it. Each report answers four questions:</p><ul><li><strong>Are more people finding you?</strong> Clicks, impressions and average position, compared with last month and the same month last year.</li><li><strong>Is it bringing in work?</strong> Form submissions and calls, and the pages they came from.</li><li><strong>What did we do?</strong> Every fix, update and new page, in plain English.</li><li><strong>What’s next?</strong> The two or three things we’ll work on next month, and why.</li></ul>"
      },
      {
        "img": "seo-monthly-report",
        "alt": "Sample monthly SEO report with clicks, impressions, average position, leads, a 13-month chart, what was fixed and what comes next",
        "caption": "A sample monthly report. The figures are made up to show the layout."
      },
      {
        "html": "<h2 id=\"how-long-does-seo-take\">How long does SEO take?</h2><p>Longer than 5 to 10 days. Google says some changes show up within hours and <a href=\"https://developers.google.com/search/docs/fundamentals/seo-starter-guide\" rel=\"noopener\">others take several months</a>, and suggests waiting a few weeks before you judge a change. Nobody can promise you the top spot.</p><p>What works is staying active: helpful articles, landing pages that explain your service well, an up-to-date Business Profile and a presence where your customers spend time.</p><h2 id=\"is-an-seo-care-plan-worth-it\">Is an SEO care plan worth it?</h2><p><strong>Yes,</strong> if search brings you leads or sales, you publish often or you compete for local customers.</p><p><strong>Maybe not yet,</strong> if your site is small and rarely changes. A one-time setup and a check every few months may be enough.</p><h2 id=\"want-us-to-take-care-of-your-seo\">Want us to take care of your SEO?</h2><p>Email us at <a href=\"mailto:info@soyestudio.com?subject=SEO%20care%20plan%20enquiry\">info@soyestudio.com</a> with your website and what you’d like more of: calls, bookings or sales. We’ll reply with what we’d work on first.</p><p class=\"post__cta\"><a class=\"btn\" href=\"mailto:info@soyestudio.com?subject=SEO%20care%20plan%20enquiry&amp;body=Hi%20Soye%20Studio%2C%0A%0AI%27d%20like%20to%20know%20more%20about%20your%20SEO%20care%20plan.%0A%0AWebsite%3A%0AWhat%20I%20need%20help%20with%3A%0A\" data-cta=\"SEO care plan email\"><span class=\"btn__label\"><span>Ask about SEO care</span><span aria-hidden=\"true\">Ask about SEO care</span></span></a></p>"
      }
    ],
    "date": "2026-12-24"
  },
  {
    "slug": "website-care-plan",
    "crumb": "Website care plans",
    "title": "Website care plan: what your website needs after launch",
    "seo": "Website Care Plan: What You Need After Launch | SoyeStudio",
    "desc": "See what our website care plan covers, what you can update yourself and whether you need one. $200 a month, cancel anytime with 14 days’ notice.",
    "lead": "We love launch day as much as you do, but we don’t see it as the end. Your website still needs regular care to stay healthy and useful to your business. That’s exactly what our website care plan provides, so your website keeps running smoothly and doing its job long after launch.",
    "card": "What our website care plan covers, what you can do yourself and whether you need one.",
    "topic": "Webflow",
    "mins": 2,
    "hero": "website-care",
    "alt": "Webflow website care, $200 a month: a radar watching over security, backups, speed and search",
    "related": [
      "webflow-page-speed",
      "webflow-seo-checklist",
      "webflow-vs-wordpress"
    ],
    "blocks": [
      {
        "html": "<p>Would you buy a nice car and never service it? Probably not, and a website is no different. It may run well at first, but over time links may break, content gets old and pages can slow down. Your business keeps changing too, and so do the tools people use to find you online and your website needs to keep up with both.</p><p>Our website care plan keeps those small issues from turning into expensive ones. This guide covers what our plan includes, what you can do yourself and whether you even need it or not.</p><h2 id=\"who-is-this-website-care-plan-for\">Who is this website care plan for?</h2><p>First things first, do you even need our website care plan? If you have a business website, then yes, you’ll probably benefit from it the most. Your content may not stay accurate for long as your business changes, and you might need new blog posts, news pages, events or landing pages along the way.</p><p>Keeping up with all that hassle can take a lot of your business resources, so we’ll take it off your plate and take care of it for you. Fresh content shows potential customers that you care about them and know your services. Search engines like it too, which helps more people find you.</p><p>However, a simple one or two page landing page is different. You put it up for a campaign, it does its job, and then it probably goes offline. In that case, there’s no point in subscribing to our website care plan.</p><h2 id=\"what-a-website-care-plan-covers\">What a website care plan covers</h2><p><strong>24/7 website monitoring:</strong> We are always on the lookout for your website, even when you are sleeping. We make sure it’s running at its best and working as it’s supposed to.</p><p><strong>Content updates:</strong> We take care of simple text and image changes, and add new content using the design elements already on your website, without breaking the existing content and layout. For example, new team members, blog posts, event pages and so on.</p><p><strong>Bug fixes:</strong> If anything isn’t working on your website, we fix it. We pay extra attention whenever we add new content or functionality, since that’s when bugs are most likely to show up.</p><p><strong>Speed and SEO checks:</strong> At the end of every month, we check your website’s speed score, Core Web Vitals and any pages that aren’t indexed on Google. We look closely at newly added pages and make improvements where they’re needed, so your speed and SEO stay at the highest standard possible.</p><p><strong>Backups and security:</strong> We back up your website at least once a month, and more often when we are making updates. If a change goes live by mistake or causes a bug, we can roll it back. We also try to catch problems with forms, integrations, content and other functionality early on.</p><p><strong>Monthly reports:</strong> Content updates, bug fixes and security alone aren’t enough for us. We also give you detailed insights into your website traffic: where it’s coming from, which keywords you are ranking for and what sort of content you can focus on next. We use Google Search Console, Google Analytics and Google Tag Manager, but if you prefer other tools, let us know and we will integrate them for you.</p>"
      },
      {
        "img": "care-plan-search-console",
        "alt": "Google Search Console performance report showing 140 clicks, 2.26k impressions and the top search queries",
        "caption": "Google Search Console shows who finds you and what they searched for"
      },
      {
        "html": "<h2 id=\"what-a-website-care-plan-doesnt-cover\">What a website care plan doesn’t cover</h2><p>New pages with different designs and features are bigger work, usually quoted separately. With Webflow websites, we already have built-in tools like backups, security checks, bandwidth for the website and so on, so most of our effort will go into content, speed and SEO.</p><h2 id=\"what-you-can-do-yourself\">What you can do yourself</h2><p>Webflow has a very user friendly interface so most of the simple content updates, text changes, image updates or event link changes can be done by yourself with the content editor role and we will set up everything for your team. We also provide a personalized video guide recorded just for your website to you so you can do the same.</p>"
      },
      {
        "img": "care-plan-webflow-editor",
        "alt": "A paragraph selected on a website page in Webflow, with its text settings open on the right",
        "caption": "Preview of Webflow editor mode to change text and images"
      },
      {
        "html": "<p>We also provide access to Google Search Console, so you can have a quick look into how your website is performing and where it’s doing better and what sort of content you can focus on. Of course, we will also send you a monthly report of that at the end of the month but if you want to, you can view it anytime as well.</p><h2 id=\"is-a-care-plan-worth-it\">Is a care plan worth it?</h2><p>Yes if your site brings in leads or sales, changes often or has nobody to look after it. If it rarely changes, the free support after launch and an occasional check-up may be enough.</p><h2 id=\"how-our-website-care-works\">How our Website Care works</h2><p>Every project includes 14 days of free support after the website launch. After that, Website Care is $200 a month with 24/7 monitoring, content updates and bug fixes, backups, security and monthly performance reports. You can cancel it anytime with 14 days’ notice.</p><p>If you are interested in our website care plan, <a href=\"https://cal.com/soyestudio/book-a-call\" target=\"_blank\" rel=\"noopener\">Book a free discovery call</a> and we will walk you through the whole process and answer any questions you have.</p>"
      }
    ],
    "date": "2026-12-01",
    "updated": "2027-01-02"
  },
  {
    "slug": "webflow-vs-wordpress",
    "crumb": "Webflow vs WordPress",
    "title": "Webflow vs WordPress: which fits your business?",
    "seo": "Webflow vs WordPress for Business | SoyeStudio",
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
    "date": "2026-09-10"
  },
  {
    "slug": "webflow-design-system",
    "crumb": "Webflow design system",
    "title": "Webflow design system: how we build consistent websites faster",
    "seo": "Webflow Design System Guide | SoyeStudio",
    "desc": "See what’s inside a Webflow design system: variables, class naming, components, CMS templates and shared libraries that keep websites consistent.",
    "lead": "A Webflow design system is a shared set of variables, styles and components that every page is built from. Here’s what’s inside ours and why it helps your website.",
    "card": "The variables, styles and components behind every SoyeStudio build, and why they matter.",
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
        "html": "<h3 id=\"page-templates-and-webflow-cms\">Page templates and Webflow CMS</h3><p>Smaller sites use static page templates, such as a landing page or a service page. When a site needs many pages of the same type, like blog posts, news or events, we build them with Webflow CMS collections.</p><h3 id=\"shared-webflow-libraries\">Shared Webflow libraries</h3><p>We keep a Webflow project called Launchpad that holds our default variables and styles: heading 1, heading 2, display headings, text colors, primary and brand colors, and every other starting point a website needs. We share it as a Webflow library with each new project, so no build starts from scratch. And because we know the system well, every build starts fast.</p><h2 id=\"how-we-keep-our-design-system-up-to-date\">How we keep our design system up to date</h2><p>A design system is never finished. AI is changing how websites are designed and built, and Webflow development is changing with it. When we find something that makes us faster, we act on it right away: we add it, update it or remove it. This keeps the system lean, current and useful.</p><p>Staying open to learning is the main goal. Each project teaches us something, and the design system is where those lessons end up.</p><h2 id=\"what-this-means-for-your-webflow-website\">What this means for your Webflow website</h2><p>Our design system is the foundation of Webflow development at SoyeStudio. Variables, Client-First styles, components, templates, CMS and shared libraries give every project a head start, and regular updates keep it ready for what comes next. Want a Webflow website built on a clean, fast and well-organized foundation? <a href=\"https://cal.com/soyestudio/book-a-call\" target=\"_blank\" rel=\"noopener\">Book a free discovery call</a> with SoyeStudio.</p>"
      }
    ],
    "date": "2026-07-28"
  },
  {
    "slug": "figma-to-webflow-checklist",
    "crumb": "Figma to Webflow checklist",
    "title": "Figma to Webflow: a handoff checklist that prevents rebuilds",
    "seo": "Figma to Webflow Handoff Checklist | SoyeStudio",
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
    "date": "2026-05-19"
  },
  {
    "slug": "website-accessibility-basics",
    "crumb": "Website accessibility basics",
    "title": "Website accessibility basics every small business should fix",
    "seo": "Website Accessibility Basics | SoyeStudio",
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
    "date": "2026-04-07"
  },
  {
    "slug": "webflow-seo-checklist",
    "crumb": "Webflow SEO checklist",
    "title": "Webflow SEO checklist: what to set up before launch",
    "seo": "Webflow SEO Checklist Before Launch | SoyeStudio",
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
        "html": "<h2 id=\"protect-your-rankings-from-day-one\">Protect your rankings from day one</h2><p>Broken URLs and missing redirects can cost you rankings you already earned, and they take far longer to fix after launch.</p><ul><li><strong>Redirects:</strong> add a 301 from every changed URL in Site settings, under Publishing.</li><li><strong>URLs:</strong> keep slugs short and descriptive, like /services/webflow-development.</li><li><strong>Staging:</strong> turn off indexing for your webflow.io domain so it doesn’t compete with your real one.</li></ul><h2 id=\"earn-the-click\">Earn the click</h2><ul><li><strong>Titles:</strong> unique, around 50 to 60 characters, with the main keyword near the front.</li><li><strong>Meta descriptions:</strong> about 150 characters that give people a reason to visit.</li><li><strong>Open Graph:</strong> set the image and text people see on LinkedIn, WhatsApp or Slack.</li><li><strong>CMS pages:</strong> connect these to CMS fields so every new post gets them automatically.</li></ul><h2 id=\"help-search-engines-and-ai-understand-you\">Help search engines and AI understand you</h2><ul><li><strong>Sitemap:</strong> turn on the auto-generated sitemap and check robots.txt isn’t blocking key pages.</li><li><strong>Structure:</strong> use one H1, descriptive alt text and clear anchor text between related pages.</li><li><strong>Schema:</strong> add Organization or LocalBusiness and Article markup in the Schema markup field in Page settings.</li></ul><h2 id=\"check-speed-then-keep-watching\">Check speed, then keep watching</h2><p>Run key pages through PageSpeed Insights. Good Core Web Vitals means LCP within 2.5 seconds, INP under 200 milliseconds and CLS under 0.1.</p><p>After launch, verify your site in Google Search Console, submit your sitemap and check for indexing errors in the first few weeks.</p><h2 id=\"want-it-done-for-you\">Want it done for you?</h2><p>SEO and speed optimization are included in every business website we build. <a href=\"https://cal.com/soyestudio/book-a-call\" target=\"_blank\" rel=\"noopener\">Book a free discovery call</a> and we’ll check your Webflow setup.</p>"
      }
    ],
    "date": "2026-03-20"
  },
  {
    "slug": "webflow-page-speed",
    "crumb": "Webflow page speed",
    "title": "Slow Webflow site? How to improve your page speed",
    "seo": "How to Speed Up a Webflow Site | SoyeStudio",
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
        "html": "<h2 id=\"animations-and-videos\">Animations and videos</h2><p>Animations make a site feel alive, but anything that moves costs processing power. The rule we follow: only animate what the visitor can see.</p><ul><li><strong>Pause loops off screen.</strong> Text marquees, looping sliders and background animations should stop when they leave the viewport and start again when they come back.</li><li><strong>Treat videos the same way.</strong> Play background videos only while they are in view, and don’t load a video until it’s needed.</li><li><strong>Animate transform and opacity</strong> instead of width, height or position. They are cheaper for the browser to render.</li><li><strong>Respect reduced motion.</strong> Visitors who turn on reduced motion in their system settings should get a calmer version of the site.</li><li><strong>Test on a mid-range phone,</strong> not only on your laptop.</li></ul><p>In Webflow, use scroll-into-view triggers for interactions. With GSAP or custom code, an IntersectionObserver can pause and play animations as they enter and leave the screen.</p><h2 id=\"how-to-test-your-website-speed\">How to test your website speed</h2><p>Google has free tools that show how fast your site is and what to fix first:</p><ul><li><strong>PageSpeed Insights:</strong> enter your URL to get a performance score for mobile and desktop, your Core Web Vitals and a list of fixes.</li><li><strong>Lighthouse:</strong> built into Chrome DevTools, so you can test pages before they go live.</li><li><strong>Search Console:</strong> its Core Web Vitals report shows how real visitors experience your pages over time.</li></ul><p>Fix images first, then scripts, then animations, and test again after each step.</p><h2 id=\"need-help-speeding-up-your-website\">Need help speeding up your website?</h2><p>Website speed optimization is part of what we do at SoyeStudio. We audit your site, fix images, scripts and animations, and test the result on mobile and desktop. If your site feels slow, <a href=\"https://cal.com/soyestudio/book-a-call\" target=\"_blank\" rel=\"noopener\">book a free discovery call</a> and we’ll take a look.</p>"
      }
    ],
    "date": "2026-02-03"
  }
];

// Newest first everywhere, whatever order the entries are written in.
posts.sort((a, b) => b.date.localeCompare(a.date));
