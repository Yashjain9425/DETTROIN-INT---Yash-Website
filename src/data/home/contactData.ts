export interface CampusLocation {
  id: string;
  name: string;
  address: string;
  phone: string;
  phoneRaw: string;
  mapLink: string;
}

export interface ContactContent {
  title: string;
  description: string;
  brochureUrl: string;
  applyUrl: string;
  getDirectionsUrl: string;
  campuses: CampusLocation[];
}

export const contactData: ContactContent = {
  title: "Begin Your Journey at Pavna",
  description: "Step into a world of limitless possibilities. Join a vibrant community of scholars, innovators, and future leaders today.",
  brochureUrl: "https://pavnaschoolaligarh.com/wp-content/uploads/2026/05/pavna-prospectus-2.pdf",
  applyUrl: "https://entab.online/r-pvsalg",
  getDirectionsUrl: "https://www.google.com/maps?cid=8932326795873297309&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF&hl=en-IN&source=embed",
  campuses: [
    {
      id: "aligarh",
      name: "Pavna School, Aligarh",
      address: "Agra Highway, Near Gyan Mahavidyalaya, Aligarh - 202001, Uttar Pradesh, India",
      phone: "+91 8006409344",
      phoneRaw: "8006409344",
      mapLink: "https://www.google.com/maps?cid=8932326795873297309&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF&hl=en-IN&source=embed"
    },
    {
      id: "sasni",
      name: "Pavna International School , Sasni",
      address: "Pavna International School, Aligarh–Agra Highway, Sasni, Hathras, Uttar Pradesh – 204216, India",
      phone: "+91 82669 54007",
      phoneRaw: "8266954007",
      mapLink: "https://www.google.com/maps?q=Agra+Highway,+Near+Gyan+Mahavidyalaya,+Aligarh+-+202001,+Uttar+Pradesh,+India"
    },
    {
      id: "hathras",
      name: "Pavna School, Hathras",
      address: "8 Km Milestone on SH-33, Hathras–Mathura Road, Hathras – 204213 (U.P.), India",
      phone: "+91 7500182182",
      phoneRaw: "+91%207500182182",
      mapLink: "https://www.google.com/maps?q=Pavna+International+School,+Aligarh-Agra+Highway,+Sasni,+Hathras,+Uttar+Pradesh+-+204216"
    }
  ]
};
