// ─────────────────────────────────────────────────────────────
//  FAQs — shown on the home page and on each product page, and sent
//  to Google/AI as structured data. These are the answers assistants quote,
//  so keep them factual and specific. Add or edit freely.
// ─────────────────────────────────────────────────────────────

export const homeFaqs = [
  {
    q: 'What does Tadhkira do?',
    a: 'Tadhkira Limited builds software for organisations and governments across Africa and the Middle East. Our own products are Tadhkira ERP, Acadex (school management system), Amana (NGO management), Amber POS (restaurants) and DotGMP (pharmaceutical quality and manufacturing). We also build custom web apps, mobile apps, SaaS platforms, AI and automation, IoT and cybersecurity solutions, give IT consulting, and build national tax and revenue systems for governments.',
  },
  {
    q: 'Where is Tadhkira located?',
    a: 'Tadhkira is headquartered in Nairobi, Kenya, at 2nd Floor, 90 JGO, James Gichuru Road, Lavington. We also have a Middle East office in Dubai, UAE, at Jumeirah Business Centre 5, Al Safa Street, Jumeirah Lake Towers. Both offices are open Monday to Friday, 8:00 AM to 6:00 PM local time.',
  },
  {
    q: 'Has Tadhkira built government revenue systems?',
    a: 'Yes. Tadhkira has built national tax and revenue systems for governments in Togo, Benin, Ghana, Somalia, Rwanda and Malawi. These systems cover taxpayer registration, returns and assessment, payments and collection, reconciliation, revenue dashboards, and compliance and audit.',
  },
  {
    q: 'Who runs Tadhkira?',
    a: 'Tadhkira is led by its two co-founders and directors. Issa Ahmed leads project and product management, delivery, innovation and risk. Hassan Kirwa leads technology and AI and oversees design, development, testing and Agile delivery.',
  },
  {
    q: 'Can Tadhkira build custom software for my business?',
    a: 'Yes. Besides our own products we design and build custom ERP systems, web and mobile apps, SaaS platforms, AI agents and automation, IoT solutions and security. Tell us what you need and we will say honestly whether we are the right fit.',
  },
  {
    q: 'How does a project with Tadhkira work?',
    a: 'It starts with a free consultation. We then run discovery on your processes and goals, send a clear plan and quote with scope, timeline and cost, and build in short cycles you can see. We launch with training and stay on for support. We reply within a couple of hours on working days.',
  },
  {
    q: 'Do you provide support after launch?',
    a: 'Yes. Every product and project comes with ongoing support and updates, and Tadhkira offers 24/7 technical support.',
  },
]

// Keyed by product slug (see products.js).
export const productFaqs = {
  erp: [
    {
      q: 'What does Tadhkira ERP include?',
      a: 'Finance and accounting, inventory and procurement, sales and CRM, HR and payroll, dashboards and reports, and integrations, in one system. Because it is built around your business, you can start with the modules you need and grow from there.',
    },
    {
      q: 'Is Tadhkira ERP ready-made or built for each company?',
      a: 'It is built around your business. We map how you work first, then build the system to match your workflows, approvals and reports, instead of forcing your team into someone else’s template.',
    },
    {
      q: 'Can Tadhkira ERP connect to mobile money and banks?',
      a: 'Yes. It can connect to mobile money, banks, e-commerce and the other tools you already use.',
    },
    {
      q: 'Can my team use Tadhkira ERP on phones and away from the office?',
      a: 'Yes. It works on the web and on mobile, so staff can work from the office, the warehouse or the road, with roles and permissions controlling who sees what.',
    },
  ],
  acadex: [
    {
      q: 'What can Acadex do for a school?',
      a: 'Acadex handles admissions and student records, fees and billing, exams and report cards, attendance, timetables and classes, a parent and student portal, SMS notifications, and staff administration, all in one system.',
    },
    {
      q: 'Can parents see fees and results on their phones?',
      a: 'Yes. The parent and student portal shows fees, results and notices, and works from a phone.',
    },
    {
      q: 'Which kinds of schools use Acadex?',
      a: 'Acadex is made for primary schools, secondary schools, colleges, international schools and school groups.',
    },
    {
      q: 'Does Acadex help us collect school fees?',
      a: 'Yes. It manages fee structures, invoices, balances, receipts and payment tracking, and can send fee reminders to parents in bulk by SMS.',
    },
  ],
  amana: [
    {
      q: 'What is Amana?',
      a: 'Amana (Arabic for “trust”) is a management system for NGOs, CBOs, foundations and charities. It manages donors, grants, projects, beneficiaries and funds in one place and produces reports for donors.',
    },
    {
      q: 'Can Amana keep restricted and unrestricted funds separate?',
      a: 'Yes. Amana’s fund accounting keeps restricted and unrestricted funds separate and shows budget against actual.',
    },
    {
      q: 'Does Amana produce donor reports?',
      a: 'Yes. It tracks indicators and results and gives you ready-made reports for donors and boards, and we set up donor report templates for you.',
    },
    {
      q: 'Who is Amana for?',
      a: 'NGOs, community-based organisations, foundations, faith-based organisations and charities.',
    },
  ],
  'amber-pos': [
    {
      q: 'Does Amber accept M-Pesa?',
      a: 'Yes. Amber supports M-Pesa STK Push, Till and Paybill, and payments confirm automatically, so fake M-Pesa messages don’t work. It also takes cash, card, bank and split payments.',
    },
    {
      q: 'Does Amber work offline?',
      a: 'Yes. Amber keeps working without an internet connection. It runs on a tablet, phone or desktop and needs no expensive hardware.',
    },
    {
      q: 'How long does it take to train staff on Amber?',
      a: 'Under 30 minutes per person. Training is included when we set Amber up for you.',
    },
    {
      q: 'Can Amber control stock and stop theft?',
      a: 'Yes. Stock is tracked at recipe level, so selling a dish takes its ingredients off stock, with low-stock alerts and wastage and variance tracking. Every staff member has their own login, and voids and comps need manager approval.',
    },
    {
      q: 'What kinds of businesses use Amber?',
      a: 'Restaurants, cafés, fast food and takeaways, hotels and lodges, bars and lounges, and multi-branch chains.',
    },
  ],
  dotgmp: [
    {
      q: 'Which standards does DotGMP support?',
      a: 'DotGMP is designed to support WHO GMP, US FDA 21 CFR Part 11, EU GMP Annex 11, ISO 9001 and ICH Q10.',
    },
    {
      q: 'What does DotGMP do?',
      a: 'DotGMP is a cloud-based pharmaceutical management system. It covers document control, training and compliance, warehouse management, quality assurance (deviations, CAPAs, change control, complaints and recalls), the quality control lab, production with BOM and batch records, procurement, and a full audit trail with e-signatures.',
    },
    {
      q: 'Is DotGMP cloud-based?',
      a: 'Yes. DotGMP is cloud-based with role-based access, and we configure it for your site and workflows and migrate your data.',
    },
    {
      q: 'Does DotGMP have an audit trail and e-signatures?',
      a: 'Yes. Every change is logged with timestamp, user and before and after values, and approvals use e-signatures, so records are ready for inspection.',
    },
    {
      q: 'Does DotGMP include AI?',
      a: 'Yes. A built-in AI assistant lets staff ask questions in plain language and get answers grounded in your own SOPs and documents.',
    },
  ],
}
