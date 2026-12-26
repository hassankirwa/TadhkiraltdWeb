import issaPhoto from '../assets/team/issa-ahmed.jpg'
import hassanPhoto from '../assets/team/hassan-kirwa.jpg'

// ─────────────────────────────────────────────────────────────
//  SITE DETAILS — edit this file to update the whole website.
//  Anything in [SQUARE BRACKETS] is a placeholder to replace.
// ─────────────────────────────────────────────────────────────

export const company = {
  name: 'Tadhkira',
  legalName: 'Tadhkira Limited',
  tagline: 'Software that runs your business and remembers everything.',
  since: 2015, // carried over from DotCreative — confirm or remove
  email: 'info@tadhkiraltd.com',
  phone: '+254 703 822 480',
  phoneHref: 'tel:+254703822480',
  whatsapp: '254703822480', // international format, no "+" or spaces
  address: '2nd Floor, 90 JGO, James Gichuru Road, Lavington, Nairobi, Kenya',
  offices: [
    { city: 'Nairobi', label: 'Headquarters', address: '2nd Floor, 90 JGO, James Gichuru Road, Lavington, Nairobi, Kenya',
      street: '2nd Floor, 90 JGO, James Gichuru Road', locality: 'Lavington, Nairobi', country: 'KE', timeZone: 'Africa/Nairobi' },
    { city: 'Dubai', label: 'Middle East office', address: 'Jumeirah Business Centre 5, Al Safa Street, Jumeirah Lake Towers (Al Thanyah 5), Dubai, UAE',
      street: 'Jumeirah Business Centre 5, Al Safa Street', locality: 'Jumeirah Lake Towers (Al Thanyah 5), Dubai', country: 'AE', timeZone: 'Asia/Dubai' },
  ],
  hours: 'Mon to Fri, 8:00 AM to 6:00 PM EAT',
  // Used for structured data (Google/AI). Local time at each office.
  opens: '08:00',
  closes: '18:00',
  // The public web address. Change this if the site lives on a different domain.
  url: 'https://tadhkiraltd.com',
  // Shown in the contact section, one line per office.
  officeHours: [
    { city: 'Nairobi', hours: 'Mon to Fri, 8:00 AM to 6:00 PM', zone: 'EAT · UTC+3' },
    { city: 'Dubai', hours: 'Mon to Fri, 8:00 AM to 6:00 PM', zone: 'GST · UTC+4' },
  ],
  // Official profiles (LinkedIn, X, Facebook, Instagram, YouTube ...). Full https:// links.
  // Search engines and AI assistants use them to confirm who Tadhkira is. Leave empty if none.
  social: [],
  responsePromise: 'We reply within a couple of hours on working days.',
}

// Traffic numbers. Both are optional: leave blank to switch off.
//  ga4: your Google Analytics 4 "Measurement ID", looks like 'G-XXXXXXXXXX'
//       (analytics.google.com > Admin > Data streams > your web stream).
//  searchConsoleVerification: the code from Search Console's "HTML tag" method; only the
//       content value, e.g. 'abc123...' (search.google.com/search-console > Add property).
//  gtm: a Google Tag Manager container ID, looks like 'GTM-XXXXXXX'. Use this OR ga4, not both.
export const analytics = {
  gtm: '',
  ga4: 'G-782PVZ0ET5',
  searchConsoleVerification: '',
}

export const directors = [
  {
    name: 'Issa Ahmed',
    title: 'Co-founder & Director · Project & Product Management, Delivery, Testing, Innovation and Risk',
    bio: 'Issa leads project and product management, delivery, testing, innovation and risk at Tadhkira. He takes every client system from scoping and planning through design, build and go-live, and shapes products from first idea to launch. He keeps projects on time and on budget by finding risks early and fixing them before they become problems, and he pushes the team to bring new ideas into the work. His background spans software project management, custom systems development and risk advisory. A Strathmore University alumnus.',
    focus: ['Project management', 'Product management', 'Delivery', 'Testing', 'Innovation', 'Risk'], // shown as tags on the card
    photo: issaPhoto, // replace the file in src/assets/team/ to change it
  },
  {
    name: 'Hassan Kirwa',
    title: 'Co-founder & Director · Technology and AI, Architecture, Design, Development and Testing',
    bio: 'Hassan leads technology and AI at Tadhkira and oversees architecture, design, development and testing, so every system is designed well, built cleanly and tested properly before it reaches a client. An AI-driven full-stack lead, he has driven digital transformation across financial services, manufacturing, aviation and telecoms, and has worked as a Senior RPA Consultant on many large projects and systems. He leads large-scale automation programmes and builds with Python, Next.js, ERPNext, Odoo and PostgreSQL, turning complex business problems into simple, working systems. A University of Nairobi alumnus.',
    focus: ['Technology & AI', 'Architecture', 'Design', 'Development', 'Testing'],
    photo: hassanPhoto,
  },
]

// Organisations shown in the "Trusted by" strip at the bottom of the hero.
// Add a logo by placing the file in public/logos/ and setting `logo: '/logos/name.png'`
// (any colour — the site shows logos in a single tone automatically).
// Only show organisations that have agreed to be listed.
export const clients = [
  { name: 'Drop Access Limited', logo: '' },
  { name: 'Lomoarts', logo: '' },
  { name: 'Qareen International', logo: '' },
  { name: 'Smart Youth', logo: '' },
  { name: 'Ibaadurahman CBO', logo: '' },
  { name: 'Al Jamhara', logo: '' },
  { name: 'Consult Emerald', logo: '' },
  { name: 'Hardo NGO', logo: '' },
]

export const stats = [
  { value: 10, suffix: '+', label: 'Years building software' },
  { value: 6, suffix: '', label: 'Governments served with revenue systems' },
  { value: 5, suffix: '', label: 'Own products: ERP, Acadex, Amana, Amber POS, DotGMP' },
  { value: 24, suffix: '/7', label: 'Technical support' },
]

export const process = [
  {
    title: 'Free consultation',
    text: 'Tell us what you need. We listen, ask the right questions and tell you honestly if we are the right fit.',
  },
  {
    title: 'Discovery',
    text: 'We review your processes, systems and goals in detail, so nothing is guessed later.',
  },
  {
    title: 'A clear plan and quote',
    text: 'You get a tailored proposal: scope, timeline, cost and who does what. No surprises.',
  },
  {
    title: 'Build, launch, support',
    text: 'We build in short cycles you can see, launch with training, and stay on to support and improve.',
  },
]

export const techStack = ['React', 'Node.js', 'Python', 'Flutter', 'AWS', 'Docker', 'TensorFlow', 'OpenAI']

// "Why Tadhkira" — the five strengths shown on the home page.
// `icon` must be one of: Code, Database, Brain, Rocket, Zap
export const strengths = [
  {
    icon: 'Code',
    title: 'Software development excellence',
    text: 'Our developers build robust, scalable applications on modern technology: clean, maintainable code that solves real business problems and adapts as your needs change.',
  },
  {
    icon: 'Database',
    title: 'ERP implementation mastery',
    // Confirm "certified" is accurate before going live.
    text: 'As certified ERP engineers, we streamline your operations with custom systems that fit your existing tools, rolled out with minimal disruption and maximum return.',
  },
  {
    icon: 'Brain',
    title: 'AI & machine learning innovation',
    text: 'Our AI specialists build intelligent solutions that automate processes, uncover insights and turn your data into decisions that move the business forward.',
  },
  {
    icon: 'Rocket',
    title: 'Agile project delivery',
    text: 'We deliver in short, visible cycles. You see progress at every stage, so your project stays on track and meets every objective.',
  },
  {
    icon: 'Zap',
    title: 'A problem-solving approach',
    text: 'We don’t just write code. We solve problems. We look at your challenge from every angle and build for today’s needs and tomorrow’s goals.',
  },
]

// Governments we have built national tax & revenue systems for.
// Confirm each contract allows you to name the government publicly.
// `agency` can be changed to the exact client body (e.g. a revenue authority).
// `emblem`: path to the ministry's official emblem in public/logos/
// (e.g. '/logos/somalia-mof.png'). Until a file is added, the country code shows instead.
export const governments = [
  { code: 'TG', name: 'Togo', region: 'West Africa', agency: 'Ministry of Finance', emblem: '' },
  { code: 'BJ', name: 'Benin', region: 'West Africa', agency: 'Ministry of Finance', emblem: '' },
  { code: 'GH', name: 'Ghana', region: 'West Africa', agency: 'Ministry of Finance', emblem: '' },
  { code: 'SO', name: 'Somalia', region: 'East Africa', agency: 'Ministry of Finance', emblem: '' },
  { code: 'RW', name: 'Rwanda', region: 'East Africa', agency: 'Ministry of Finance', emblem: '' },
  { code: 'MW', name: 'Malawi', region: 'Southern Africa', agency: 'Ministry of Finance', emblem: '' },
]
