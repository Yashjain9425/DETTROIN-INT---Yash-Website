export interface FAQItem {
  question: string;
  answer: string;
  linkText?: string;
  linkHref?: string;
}

export const faqsData: FAQItem[] = [
  {
    question: "What academic pathways are offered at Pavna School?",
    answer: "Pavna School offers academic pathways to cater to diverse learning needs. Students can choose the Central Board of Secondary Education (CBSE) for a robust national curriculum."
  },
  {
    question: "Is boarding mandatory for all grades at Pavna School?",
    answer: "While we pride ourselves on our world-class residential facilities, boarding is not mandatory for all grades. We offer Day Boarding (class VII to XII – 7 AM – 1 PM & Class PG to VI – 8.30AM – 2.30PM), Weekly Boarding (Mon-Saturday), and Full Boarding options to provide flexibility for families."
  },
  {
    question: "Where can I find details about the school's admission process?",
    answer: "All processes regarding the admission process can be found on this page.",
    linkText: "Admission Process",
    linkHref: "https://pavnaschoolaligarh.com/admission-process/"
  }
];
