export type Article = {
  tag: string;
  title: string;
  description: string;
  href: string;
  /** Image of the document's first page (public/documents/previews/). */
  preview: string;
  /** ISO date (YYYY-MM-DD); the list is shown newest first. */
  date: string;
};

// PDFs live in public/documents/.
const ALL_ARTICLES: Article[] = [
  {
    tag: "IR",
    title: "Emergency Response Guide: Compromised Google & Cloud Accounts",
    description:
      "A step-by-step incident response PDF: lock down a Google account, hunt for rogue AWS/Azure accounts, contain the damage and protect your bank after sharing account access.",
    href: "/documents/Google_and_Cloud_Account_Recovery_Guide.pdf",
    preview: "/documents/previews/Google_and_Cloud_Account_Recovery_Guide.png",
    date: "2026-12-29",
  },
];

export const ARTICLES: Article[] = [...ALL_ARTICLES].sort((a, b) =>
  b.date.localeCompare(a.date),
);

export const HOME_ARTICLES_LIMIT = 3;
