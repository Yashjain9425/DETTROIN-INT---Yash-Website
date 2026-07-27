export interface SubNavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface NavItem {
  label: string;
  href?: string;
  isExternal?: boolean;
  items?: SubNavItem[];
}

export const navigationData: NavItem[] = [
  {
    label: "About Us",
    items: [
      { label: "Overview", href: "/overview" },
      { label: "CBSE & School Policies", href: "https://pavnaschoolaligarh.com/cbse/", isExternal: true },
      { label: "School Managing Committee", href: "https://pavnaschoolaligarh.com/school-managing-committee/", isExternal: true },
      { label: "Blog", href: "https://pavnaschoolaligarh.com/blog/", isExternal: true },
    ]
  },
  {
    label: "Academics",
    items: [
      { label: "Faculty", href: "https://pavnaschoolaligarh.com/faculty/", isExternal: true },
      { label: "Assessment & Evaluation Policy", href: "https://pavnaschoolaligarh.com/assessment-evaluation-policy/", isExternal: true },
      { label: "Beyond Academics", href: "https://pavnaschoolaligarh.com/beyond-academic/", isExternal: true },
      { label: "Infrastructure", href: "https://pavnaschoolaligarh.com/infrastructure/", isExternal: true },
    ]
  },
  {
    label: "Admission",
    items: [
      { label: "Admission Process", href: "https://pavnaschoolaligarh.com/admission-process/", isExternal: true },
      { label: "Apply Online", href: "https://entab.online/r-pvsalg", isExternal: true },
      { label: "Interaction Syllabus", href: "https://pavnaschoolaligarh.com/interaction-syllabus/", isExternal: true },
      { label: "Fee Structure", href: "https://pavnaschoolaligarh.com/fee-structure/", isExternal: true },
      { label: "Enquiry", href: "https://inquiry.pavnaschoolaligarh.com/", isExternal: true },
      { label: "Download Prospectus", href: "https://pavnaschoolaligarh.com/wp-content/uploads/2026/05/pavna-prospectus-2.pdf", isExternal: true },
      { label: "FAQ", href: "#faqs" },
    ]
  },
  {
    label: "Our Alumni",
    items: [
      { label: "Alumni Login", href: "https://alumni.dpsaligarh.org/signup.php", isExternal: true },
      { label: "Profile Display", href: "https://alumni.dpsaligarh.org/profile-display.php", isExternal: true },
      { label: "Transfer Certificate", href: "https://dpsaligarh.org/transfer-certificate.php", isExternal: true },
      { label: "Hostel", href: "https://pavnaschoolaligarh.com/hostel/", isExternal: true },
      { label: "ENTAB Login", href: "https://entab.online/PVSALG", isExternal: true },
    ]
  },
  { label: "Contact Us", href: "#campuses" }
];
