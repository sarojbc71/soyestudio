// Content for the Privacy policy and Terms & Conditions pages, written from the notes in the
// Figma file ("legal pages"). Each section has a one-line summary and the detail as HTML.
export type LegalSection = { id: string; title: string; short: string; body: string };
export type LegalDoc = {
  title: string;
  lead: string;
  updated: string;
  summary: string[];
  sections: LegalSection[];
};

// Email links open with a subject that says what the message is about.
const mail = (subject: string) =>
  `<a href="mailto:info@soyestudio.com?subject=${encodeURIComponent(subject)}">info@soyestudio.com</a>`;
const email = mail('Question about my data');
const termsEmail = mail('Question about your terms');

export const privacy: LegalDoc = {
  title: 'Privacy policy',
  lead: 'What we collect when you visit our site or work with us, why we need it, and how you stay in control of it.',
  updated: '11 December 2026',
  summary: [
    'We collect only what we need to reply to you, run your project and understand how our site is used.',
    'We never sell your personal data.',
    'We keep client records for 2 years for tax purposes.',
    `You can ask to see, correct or delete your data at any time by emailing ${email}.`,
  ],
  sections: [
    {
      id: 'who-we-are',
      title: 'Who we are',
      short: 'Soye Studio is a website design and Webflow development studio in Kathmandu, Nepal.',
      body: `<p>This policy covers soyestudio.com and the services we provide. We are Soye Studio, Kathmandu, Nepal 44600. For anything about your data, email us at ${email}.</p>`,
    },
    {
      id: 'what-we-collect',
      title: 'What we collect',
      short: 'Your contact details, your project details and how you use our site.',
      body: `<ul>
<li><strong>Contact form:</strong> your name, email, what you need help with, your message and whether you want updates from us.</li>
<li><strong>Call bookings:</strong> your name, email and the time you choose, through our booking tool, Cal.com.</li>
<li><strong>Client projects:</strong> the files, content and brand assets you send us, and access to your Webflow, hosting and domain accounts.</li>
<li><strong>Contracts:</strong> before every project we sign a contract that sets out its terms, so we keep a copy of it.</li>
<li><strong>Payments:</strong> handled by your bank or payment provider. We never see or store your card details.</li>
<li><strong>Website usage:</strong> how visitors use our site, collected with Google Analytics and Google Tag Manager.</li>
</ul>`,
    },
    {
      id: 'why-we-use-it',
      title: 'Why we use it',
      short: 'To reply to you, deliver your project, send invoices and meet our legal duties.',
      body: `<p>We use your data to:</p>
<ul>
<li>reply to your enquiries and book calls (to take steps before a contract)</li>
<li>deliver your project and send invoices (to fulfil our contract with you)</li>
<li>send occasional updates and offers, only if you opted in (your consent, which you can withdraw at any time)</li>
<li>understand how our site is used so we can improve it (our legitimate interest)</li>
<li>keep records for tax and accounting (our legal obligation)</li>
</ul>`,
    },
    {
      id: 'cookies',
      title: 'Cookies and analytics',
      short: 'We use Google Analytics and Google Tag Manager to understand how visitors use our site.',
      body: `<p>Google Analytics sets cookies that tell us which pages people visit, how they found us and how long they stay. We use this only to understand and improve our own site. Google Tag Manager loads these tools for us. You can block or delete cookies in your browser settings at any time.</p>`,
    },
    {
      id: 'sharing',
      title: 'Who we share it with',
      short: 'Only the services we need to run the studio. We never sell your data.',
      body: `<p>Some services process data for us: Cal.com for bookings, Google Analytics and Google Tag Manager for site analytics, our email and hosting providers, payment providers for invoices, and Webflow and hosting platforms for client projects. Each one only gets what it needs to do its job.</p>
<p>We never sell, rent or trade your personal data.</p>`,
    },
    {
      id: 'transfers',
      title: 'International transfers',
      short: 'We are based in Nepal and some of our tools store data in the US or EU.',
      body: `<p>We work with clients all around the world, and some of the services we use store data outside your country, mainly in the United States and the European Union. These providers protect your data with their own safeguards, such as standard contractual clauses for transfers out of the EU and UK.</p>`,
    },
    {
      id: 'retention',
      title: 'How long we keep it',
      short: 'Client and tax records for 2 years. Everything else only as long as we need it.',
      body: `<ul>
<li><strong>Client records, contracts and invoices:</strong> 2 years, for tax purposes.</li>
<li><strong>Enquiries that don’t become projects:</strong> deleted once we no longer need them to reply to you.</li>
<li><strong>Mailing list:</strong> until you unsubscribe.</li>
</ul>`,
    },
    {
      id: 'security',
      title: 'How we protect it',
      short: 'Limited access, two-factor login and client logins removed after launch.',
      body: `<p>Only the people working on your project can access your data. We use two-factor login and a password manager, and when your project launches we remove our access to your accounts or hand the logins back to you.</p>`,
    },
    {
      id: 'your-rights',
      title: 'Your rights',
      short: 'You can see, correct, delete or export your data, and we reply within 30 days.',
      body: `<p>Depending on where you live, including under the GDPR, UK GDPR and California’s CCPA, you can:</p>
<ul>
<li>see the data we hold about you</li>
<li>correct it or ask us to delete it</li>
<li>get a copy to take elsewhere</li>
<li>object to how we use it, or withdraw your consent</li>
<li>complain to your local data protection authority</li>
</ul>
<p>To ask, email ${email}. We reply within 30 days.</p>`,
    },
    {
      id: 'client-websites',
      title: 'Websites we build for you',
      short: 'For your own visitors, you are in charge of their data and we act on your behalf.',
      body: `<p>When we build or look after your website, you are the data controller for your visitors’ data, such as form entries and analytics, and we act on your instructions. We can sign a data processing agreement on request.</p>`,
    },
    {
      id: 'children',
      title: 'Children',
      short: 'Our services are not for children under 16.',
      body: `<p>We don’t knowingly collect data from children under 16. If you think a child has sent us their details, email us and we will delete them.</p>`,
    },
    {
      id: 'changes',
      title: 'Changes and contact',
      short: 'If this policy changes, we update the date at the top of this page.',
      body: `<p>We may update this policy from time to time. The “Last updated” date at the top shows when it last changed. Questions about your privacy? Email ${email} or write to us at Soye Studio, Kathmandu, Nepal 44600.</p>`,
    },
  ],
};

export const terms: LegalDoc = {
  title: 'Terms & Conditions',
  lead: 'How we work together, from the first call to launch and beyond. Plain words, no surprises.',
  updated: '11 December 2026',
  summary: [
    'You pay 40% before we start and 60% once you approve the design.',
    'The delivery date is set in your contract, and revisions are unlimited within the agreed scope.',
    'Every project includes 14 days of free support, or 30 days with Ecommerce.',
    'You own the final design and website once it is fully paid.',
  ],
  sections: [
    {
      id: 'about',
      title: 'About these terms',
      short: 'These terms apply to every project. If your signed contract says something different, the contract wins.',
      body: `<p>These terms apply to everyone who hires Soye Studio. Each project also has its own signed contract with the scope, price and delivery date. If the two ever disagree, your contract takes priority.</p>`,
    },
    {
      id: 'services',
      title: 'Our services',
      short: 'Design, Webflow builds, online stores, SEO and speed work, and Website Care.',
      body: `<p>We offer website design in Figma, Webflow development, online stores, SEO and speed work, and Website Care. The exact scope of your project is set out in your proposal and contract.</p>`,
    },
    {
      id: 'starting',
      title: 'Starting a project',
      short: 'A free call, a quote and timeline, a signed contract, then a 40% deposit.',
      body: `<ol>
<li>Book a free discovery call and tell us about your project.</li>
<li>We send you a quote and a timeline.</li>
<li>If both work for you, we both sign the contract.</li>
<li>Your 40% deposit books your start date.</li>
</ol>`,
    },
    {
      id: 'payment',
      title: 'Prices and payment',
      short: 'Prices are in USD. 40% upfront and 60% after you approve the design.',
      body: `<ul>
<li>All prices are in US dollars.</li>
<li>You pay 40% before we start and the remaining 60% after you approve the design, before development begins.</li>
<li>Third-party costs are paid by you, such as your Webflow plan, hosting, domain, fonts, plugins and stock images.</li>
<li>If you are unresponsive for 30 days after the design phase is complete, we may end the project.</li>
</ul>`,
    },
    {
      id: 'timelines',
      title: 'Timelines',
      short: 'Your delivery date is fixed in the contract before we start.',
      body: `<p>We agree the delivery date in your contract before the project starts. To keep to it, we need your content and access to your accounts on time. Late content or feedback may move the launch date.</p>`,
    },
    {
      id: 'your-part',
      title: 'What we need from you',
      short: 'Your content, brand assets, timely feedback and access to your accounts.',
      body: `<p>To build your site we need your content, brand assets, timely feedback and access to the accounts involved. By sending us text, images or other material, you confirm you have the right to use it.</p>`,
    },
    {
      id: 'revisions',
      title: 'Revisions and changes',
      short: 'Unlimited revisions within the agreed scope. New work is quoted separately.',
      body: `<p>You get unlimited revisions within the scope agreed in your contract, as long as we have your content and account access. Anything outside that scope, such as extra pages or new features, we quote separately before we start it.</p>`,
    },
    {
      id: 'ownership',
      title: 'Ownership',
      short: 'Once fully paid, the final design and website are yours.',
      body: `<ul>
<li>You own the final design and website once the project is fully paid.</li>
<li>Third-party assets, such as fonts, plugins and stock images, stay under their own licences.</li>
<li>We may show the finished work in our portfolio. If you’d rather we didn’t, just tell us.</li>
</ul>`,
    },
    {
      id: 'support',
      title: 'Support and Website Care',
      short: '14 days of free support after launch, or 30 days with Ecommerce. Website Care is $125 a month.',
      body: `<ul>
<li>Every project includes 14 days of free support after launch, or 30 days with the Ecommerce package. It covers fixing bugs, not building new features.</li>
<li>Website Care costs $125 a month, billed on the 15th of each month for that month.</li>
<li>To cancel Website Care, give us 14 days’ notice.</li>
</ul>`,
    },
    {
      id: 'cancellations',
      title: 'Cancellations and refunds',
      short: 'You can cancel at any time. Fees already paid are not refunded.',
      body: `<p>You can cancel your project at any time. Fees you have already paid are not refundable. When a project is cancelled we stop all work, and we only hand over files or assets if you ask us to.</p>`,
    },
    {
      id: 'third-parties',
      title: 'Third-party platforms',
      short: 'Webflow, hosting and payment providers set their own prices and uptime.',
      body: `<p>Your site runs on services we don’t control, such as Webflow, hosting and payment providers. They set their own prices, terms and uptime, and we are not responsible for their outages or changes.</p>`,
    },
    {
      id: 'confidentiality',
      title: 'Confidentiality',
      short: 'We keep what you share with us private, and you do the same.',
      body: `<p>Both of us keep any private information shared during the project confidential. We are happy to sign an NDA on request.</p>`,
    },
    {
      id: 'liability',
      title: 'Liability',
      short: 'We build to the agreed scope. Our liability is limited to the fees you paid.',
      body: `<p>We build to the agreed scope and test on all major browsers. We can’t guarantee search rankings, traffic or sales. Our total liability for any project is limited to the fees you paid for it.</p>`,
    },
    {
      id: 'ending',
      title: 'Ending the agreement',
      short: 'Either of us can end a project. You pay for the work done up to that point.',
      body: `<p>You can end a project at any time, as described under Cancellations. We may end a project if you are unresponsive for 30 days after the design phase, or if these terms are seriously broken. Either way, fees already paid are not refunded.</p>`,
    },
    {
      id: 'law',
      title: 'Law, changes and contact',
      short: 'These terms follow the laws of Nepal. If something goes wrong, we talk it through first.',
      body: `<p>These terms are governed by the laws of Nepal. If a disagreement comes up, we will always try to resolve it together first, before any formal process.</p>
<p>We may update these terms, including at a client’s request. The “Last updated” date at the top shows when they last changed. Questions? Email ${termsEmail}.</p>`,
    },
  ],
};
