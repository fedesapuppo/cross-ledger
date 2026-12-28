import { salaryRanges } from './site';

export interface Faq {
  question: string;
  answer: string;
}

const cost: Faq = {
  question: 'How much does it cost?',
  answer:
    "We charge a one-time placement fee that scales with the role's annual salary. It's well below the typical recruiter rate of 15-25%. Get the exact number on a discovery call: we'll give you a flat quote based on the role you need. If you don't hire anyone, you owe nothing.",
};

const timeline: Faq = {
  question: 'How long does the process take?',
  answer:
    'Typically 3-4 weeks from discovery call to first candidate interviews, and 4-6 weeks to a confirmed start date. Timeline depends on the role complexity and your availability for interviews.',
};

const payment: Faq = {
  question: 'Who pays the person we hire, and how?',
  answer:
    'You do, directly. Most customers use Wise, Deel Contractor, or Mercury international transfer. We can recommend a setup on the discovery call based on what works best for your business.',
};

const guarantee: Faq = {
  question: "What if the placement doesn't work out?",
  answer:
    'We offer a six-month replacement guarantee. If you terminate the placed candidate for any good-faith reason within six months of their start date, we source a replacement at no additional placement fee. The guarantee applies once per placement.',
};

const confidentiality: Faq = {
  question: 'How do you handle confidential information?',
  answer:
    'Our terms commit both parties to keep proprietary information shared during the placement process confidential. We do not sell your personal information, and we share relevant details about your business needs with candidates only with your consent.',
};

const managedService: Faq = {
  question: 'How is this different from a managed bookkeeping service?',
  answer:
    'Cross Ledger does not provide bookkeeping or accounting services. We source, vet, and present candidates. You hire the person directly, you supervise their work, and you pay them directly. Once the placement is made, there is no ongoing cost to us.',
};

export const homeFaqs: Faq[] = [
  cost,
  timeline,
  payment,
  guarantee,
  confidentiality,
  managedService,
];

export const faqs: Faq[] = [
  cost,
  {
    question: "What's the typical salary range for the bookkeepers you place?",
    answer: `Part-time roles typically run ${salaryRanges['Part-time']}. Full-time roles run ${salaryRanges['Full-time']}, depending on seniority and stack complexity. We'll give you a specific range based on your requirements during the discovery call.`,
  },
  timeline,
  payment,
  guarantee,
  confidentiality,
  managedService,
  {
    question: 'How is this different from a traditional staffing agency?',
    answer:
      "Traditional staffing agencies charge a monthly markup: you pay them, they pay the person, and you never stop paying the premium. We charge a one-time placement fee. You hire the bookkeeper directly, you pay them directly, and there's no ongoing cost to us. Our fee is also well below the standard recruiter rate of 15-25%.",
  },
  {
    question: 'How is this different from Toptal, Upwork, or a freelancer marketplace?',
    answer:
      "On a marketplace, you're still doing the work: writing the job post, filtering proposals, and interviewing. We do that for you. Every candidate goes through structured interviews, English fluency checks, and practical accounting simulations before you see them. And you hire the person directly, with no marketplace in the middle taking a cut.",
  },
  {
    question: 'How is this different from hiring in other offshore regions?',
    answer:
      'Three things. First, time zones: Latin American bookkeepers work during US business hours, so questions get answered the same day. Second, English: we check spoken and written English in a live conversation, so candidates can get on a call with your CPA. Third, tools: we test candidates on the tools you use, such as QuickBooks, Stripe, and Shopify.',
  },
  {
    question: 'What countries do your candidates come from?',
    answer:
      'Argentina, Mexico, and Colombia. Their time zones overlap with US business hours.',
  },
  {
    question: 'What tools do your candidates know?',
    answer:
      'QuickBooks Online and Desktop, Xero, NetSuite, Stripe, Shopify, Gusto, Bill.com, Excel/Google Sheets, and Slack. We match candidates to your specific stack. If you use it, we test for it.',
  },
  {
    question: 'Are your candidates contractors or employees?',
    answer:
      "Your relationship with the bookkeeper is yours to set. Most of our customers run them as 1099 contractors. We don't sit in the middle. Once the placement is made, the working relationship is entirely between you and the bookkeeper.",
  },
  {
    question: 'Can I hire someone part-time?',
    answer:
      "Yes. If you don't need a full-time bookkeeper, we'll scope a part-time role on the discovery call and find someone who fits.",
  },
  {
    question: 'Do you offer payroll or EOR services?',
    answer:
      'Not directly. If you want a managed payroll or employer-of-record setup, we can introduce you to Deel as a partner. Most of our customers handle payment directly through Wise or Mercury.',
  },
  {
    question: 'Do you place anyone other than bookkeepers and staff accountants?',
    answer:
      "No. We're deliberately narrow because that's how we go deep on the skill profile.",
  },
  {
    question: 'Where is Cross Ledger legally based?',
    answer: 'Cross Ledger LLC is a Wyoming, USA limited liability company.',
  },
];
