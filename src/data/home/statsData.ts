export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  description: string;
}

export const statsData: StatItem[] = [
  { value: 28, suffix: "+", label: "Years of Legacy", description: "Educating young minds since 1998." },
  { value: 30000, suffix: "+", label: "Learners Base", description: "A vast community of students across campuses." },
  { value: 250, suffix: "+", label: "Educators", description: "Experienced, passionate, and dedicated teachers." },
  { value: 6000, suffix: "+", label: "Alumni Base", description: "Innovating and leading worldwide." },
  { value: 20000, suffix: "+", label: "Happy Parents", description: "Trusting our holistic approach to growth." },
];
