/** The practical simulations described on How We Vet. The role brief on the home reads the same list. */
export const simulations = {
  ecommerce: {
    title: 'Shopify + Stripe + QuickBooks Reconciliation',
    detail: 'Match transactions across e-commerce, payment processing, and accounting.',
  },
  slack: {
    title: 'Slack Communication',
    detail:
      'Simulated async communication. Can they ask the right questions and flag issues clearly?',
  },
  bankRec: {
    title: 'Bank Reconciliation',
    detail:
      'Standard bank rec in QuickBooks with intentional discrepancies to identify and resolve.',
  },
  close: {
    title: 'Monthly Close',
    detail:
      "Record a full month's transactions and produce a clean close with accruals and adjustments.",
  },
  yearEnd: {
    title: 'Year-End Prep',
    detail: 'Organize documents, flag missing items, and prepare the file for a CPA.',
  },
  vocabulary: {
    title: 'On-Camera Vocabulary',
    detail:
      "Explain accounting concepts in plain English on video. If they can't explain it clearly, they don't know it well enough.",
  },
  profitAndLoss: {
    title: 'P&L Issue Identification',
    detail:
      "We hand them a P&L with embedded issues: miscategorized expenses, unusual variances, missing entries. They need to find them and explain what's wrong.",
  },
};
