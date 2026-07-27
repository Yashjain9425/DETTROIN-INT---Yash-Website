export interface ValueItem {
  title: string;
  description: string;
}

export interface ComparisonRow {
  traditional: string;
  pavna: string;
}

export interface ComparisonPillar {
  title: string;
  rows: ComparisonRow[];
}

export interface OverviewContent {
  intro: string;
  vision: string[];
  mission: string[];
  values: ValueItem[];
  comparison: ComparisonPillar[];
}

export const overviewData: OverviewContent = {
  intro: "With a proud legacy of 28 years, Pavna School stands as a symbol of excellence in education, dedicated to nurturing young minds through a balanced blend of academic rigor and holistic development. The school fosters a learning environment that encourages curiosity, creativity, and critical thinking, supported by experienced educators and dynamic curriculums. Emphasizing values, discipline, and life skills, Pavna School prepares students to face future challenges with confidence and integrity.",
  vision: [
    "To enable every learner to become the best version of themselves – confident in their identity, grounded in values, and inspired to learn, lead, and live with purpose.",
    "We envision Pavna Schools as vibrant ecosystems that blend intellect with humility, tradition with innovation, ambition with compassion, and individuality with community."
  ],
  mission: [
    "Our mission is to provide a nurturing and inspiring educational environment where every learner feels valued, respected, empowered to reach their full potential, and express themselves freely. We are committed to delivering holistic, experiential, inquiry-led and interdisciplinary learning that blends academic excellence with emotional, social, and ethical growth.",
    "Through innovative teaching practices, dedicated faculty, and a unified curriculum, we aim to shape confident, compassionate, and curious learners who are prepared to thrive in a dynamic world.",
    "Our goal is to make quality education accessible and impactful creating institutions that are rooted in trust, inclusivity, and a deep sense of social responsibility."
  ],
  values: [
    { title: "Resilience", description: "To persevere through challenges with courage, adaptability and grace." },
    { title: "Hustle", description: "To bring passion, initiative and determination to every pursuit." },
    { title: "Compassion", description: "To act with empathy and kindness toward all living beings." },
    { title: "Respect", description: "To honor self, others, nature and the truth that binds them all." },
    { title: "Curiosity", description: "To question, explore, and seek knowledge beyond boundaries." },
    { title: "Intellect", description: "To think critically, reason deeply and make informed, ethical choices." },
    { title: "Inclusivity", description: "To embrace diversity, respect differences, nurture collaboration and build unity in community." }
  ],
  comparison: [
    {
      title: "Academic Rigor & Pedagogy",
      rows: [
        {
          traditional: "Fixed curriculum; academic rigor is centered around rote learning, memorization, and high-pressure examinations.",
          pavna: "Inquiry-based learning where teacher training programs are in progress; year-long active calendars; child-led Montessori system introduced in early years."
        },
        {
          traditional: "Standard homework, repetitive assignments, and standard assessment preparation.",
          pavna: "Learner-led communities; socio-emotional learnings (SEEL) focus on self, environment, and community engagement; co-curricular and super-curricular activities as essentials."
        }
      ]
    },
    {
      title: "Community & Parent Partnership",
      rows: [
        {
          traditional: "Socio-emotional learnings are rarely prioritized; traditional Parent-Teacher Meetings (PTMs) and static report cards.",
          pavna: "Parent learning interventions; parents co-architecting education via feedback loops and active co-curricular participation."
        }
      ]
    }
  ]
};
