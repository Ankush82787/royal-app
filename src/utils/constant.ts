interface FAQItem {
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  {
    question: "What is Royal?",
    answer:
      "Royal is a royalty management platform that enables businesses and creatives to collaborate using performance-based payments.\nInstead of paying upfront, businesses can compensate creatives through royalties—while Royal handles tracking, billing, and payouts automatically.",
  },
  {
    question: "How does Royal work?",
    answer:
      "Royal operates through a plugin that connects to your Shopify store.\nHere’s how it works:\n    • Set royalty terms for a product (e.g., 10% per sale)\n    • Royal tracks sales performance through your store\n  • Royal calculates what is owed based on those sales\n    • The business’s Shopify account is billed once per month based on that performance\n • Funds are distributed to creatives through the platform.\n • Creatives can withdraw funds at any time once they are reflected in the app.\nRoyal acts as the infrastructure that manages this entire flow.",
  },
  {
    question: "What makes Royal different?",
    answer:
      "Royal is not a payment processor or marketplace.\nInstead, it focuses specifically on:\n    •    Tracking royalty agreements\n    •    Calculating earnings based on sales\n    •    Billing businesses based on performance\n    •    Distributing funds to creatives\nIt sits on top of your existing store and payment systems.",
  },
  {
    question: "Who is Royal for?",
    answer:
      "Royal is built for:\nCreatives:\n    •    Designers\n    •    Artists\n    •    Product creators\nBusinesses:\n    •    E-commerce brands\n    •    Startups with limited upfront capital\n    •    Founders launching new products",
  },
  {
    question: "How do royalties work on Royal?",
    answer:
      "Royal allows you to define royalty terms per product, such as:\n    •    Percentage of each sale\n    •    Revenue share agreements\n    •    Split royalties between multiple contributors\nRoyal automatically calculates what is owed based on actual sales data.",
  },
  {
    question: "How are sales tracked?",
    answer:
      "Sales are tracked directly through your Shopify store using the Royal plugin.\nThis ensures:\n    •    Accurate, real-time performance tracking\n    •    Transparent reporting\n    •    Reliable royalty calculations",
  },
  {
    question: "How are businesses charged?",
    answer:
      "Businesses are billed based on actual product performance through their Shopify account once a monthly basis.\nThis means:\n    •    No large upfront design costs\n    •    Payments are tied directly to revenue\n    •    Costs scale with success\nRoyal calculates the royalty owed and bills accordingly.",
  },
  {
    question: "How do creatives get paid?",
    answer:
      "Once royalties are calculated and collected:\n    •    Funds are allocated to creatives inside Royal\n    •    Earnings are tracked in their dashboard\n    •    Creatives can withdraw their balance via Stripe",
  },
  {
    question: "When can I withdraw my earnings?",
    answer:
      "Earnings become available once sales have been processed and cleared from the business’s Shopify store.\nBecause stores typically operate on a ~30-day payout cycle, funds are available after that clearing period.\nOnce cleared:\n    •    Earnings move from pending → available\n • You can withdraw them at any time via Stripe",
  },
  {
    question: "Why is there a delay before funds are available?",
    answer:
      "The delay ensures that:\n    •    Payments from customers are fully settled with the business\n    •    Refund and dispute windows have passed or been resolved\n    •    Revenue is accurately finalized\nThis protects both businesses and creatives.",
  },
  {
    question: "Does Royal handle payments from customers?",
    answer:
      "No. Royal does not process customer payments.\nYour Shopify store continues to handle:\n    •    Customer checkout\n    •    Payment processing\n    •    Order management\nRoyal only manages royalty tracking, billing, and distribution.",
  },
  {
    question: "Can multiple creatives earn from one product?",
    answer:
      "Yes. Royal supports split royalties, allowing multiple contributors to receive a share of revenue automatically. Simply attach multiple creator ID numbers to the same product using the Shopify app.",
  },
  {
    question: "Can I still pay creatives upfront?",
    answer:
      "Royal is only a royalty management system.\nAny upfront or fixed-fee payments between businesses and creatives are handled outside of Royal.",
  },
  {
    question: "Is everything automated?",
    answer:
      "Yes. Royal automates:\n    •    Sales tracking\n    •    Royalty calculations\n    •    Business billing\n    •    Earnings distribution\nNo manual spreadsheets or payment tracking required.",
  },
  {
    question: "Is Royal secure?",
    answer:
      "Yes. Royal uses secure infrastructure and trusted payment systems like Stripe to ensure safe and accurate payouts.",
  },
  {
    question: "How do I get started?",
    answer:
      "Getting started with Royal is simple:\n    • Sign up at royalapp.io\n   • Install the Royal app on your Shopify store\n    • Select the products you want to apply royalties to\n    • Set your royalty terms\n    • Enter your User ID provided during signup\n   • Start selling—Royal handles tracking, billing, and payouts automatically",
  },
  {
    question: "How can I contact Royal?",
    answer: "Support@royalapp.io",
  },
];

export const MIN_WITHDRAWAL = 5;

export const calculatePlatformFee = (value: string) => {
  const num = parseFloat(value || "0");
  return isNaN(num) ? 0 : parseFloat((num * 0.10).toFixed(2));
};