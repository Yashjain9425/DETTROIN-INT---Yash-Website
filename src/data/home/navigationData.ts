export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export const navigationData: NavItem[] = [
  { label: "About Us", href: "#welcome" },
  { label: "Academics", href: "#experience-pillars" },
  { label: "Notice Board", href: "#notices" },
  { label: "Admissions", href: "#contact-enquiry" },
  { label: "Campuses", href: "#campuses" },
  { label: "Mandatory Disclosures", href: "https://pavnaschoolaligarh.com/mandatory-public-disclosure/", isExternal: true },
];
