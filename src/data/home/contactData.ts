export interface CampusLocation {
  id: string;
  name: string;
  curriculum: string;
  address: string;
  pin: string;
  mapLink: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  campuses: CampusLocation[];
}

export const contactData: ContactInfo = {
  phone: "+91 80064 09344",
  email: "info@pavnaschool.com",
  campuses: [
    {
      id: "aligarh",
      name: "Pavna School, Aligarh (CBSE)",
      curriculum: "CBSE Affiliated Day & Boarding School",
      address: "Aligarh-Agra Highway, Near Gyan Mahavidyalaya, Aligarh",
      pin: "202001",
      mapLink: "https://maps.google.com/?q=Pavna+School+Aligarh"
    },
    {
      id: "sasni",
      name: "Pavna International School, Sasni (Cambridge)",
      curriculum: "Cambridge International (CAIE) Curriculum",
      address: "Aligarh-Agra Highway, Sasni, Hathras",
      pin: "204216",
      mapLink: "https://maps.google.com/?q=Pavna+International+School+Sasni"
    },
    {
      id: "hathras",
      name: "Pavna School, Hathras (CBSE)",
      curriculum: "CBSE Affiliated Day & Residential Campus",
      address: "8 Km Milestone, SH-33, Hathras-Mathura Road, Hathras",
      pin: "204213",
      mapLink: "https://maps.google.com/?q=Pavna+School+Hathras"
    }
  ]
};
