export interface NoticeItem {
  id: string;
  title: string;
  date: string;
  category: "Academic" | "Admissions" | "General" | "Disclosure";
  fileUrl?: string;
  isImportant?: boolean;
}

export const noticesData: NoticeItem[] = [
  {
    id: "calendar-2026-27",
    title: "Annual Academic Calendar for Session 2026-27",
    date: "July 2026",
    category: "Academic",
    fileUrl: "https://pavnaschoolaligarh.com/wp-content/uploads/2026/04/ACADEMIC-CALENDAR-2026-27.pdf",
    isImportant: true
  },
  {
    id: "successful-candidates",
    title: "List of Successful Candidates for Admissions",
    date: "June 2026",
    category: "Admissions",
    fileUrl: "https://pavnaschoolaligarh.com/admissions/",
    isImportant: true
  },
  {
    id: "fee-policy-notice",
    title: "Fee Policy, Rules, and Regulation Documents",
    date: "April 2026",
    category: "General",
    fileUrl: "https://pavnaschoolaligarh.com/fee-structure/"
  },
  {
    id: "cbse-disclosure",
    title: "Mandatory Public Disclosure Compliance Certifications",
    date: "March 2026",
    category: "Disclosure",
    fileUrl: "https://pavnaschoolaligarh.com/mandatory-public-disclosure/",
    isImportant: true
  },
  {
    id: "child-protection-policy",
    title: "Child Protection and Safety Policy Framework",
    date: "January 2026",
    category: "General",
    fileUrl: "https://pavnaschoolaligarh.com/policies/"
  }
];
