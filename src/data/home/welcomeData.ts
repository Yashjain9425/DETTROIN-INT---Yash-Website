export interface LeadershipProfile {
  name: string;
  role: string;
  quote?: string;
  image?: string;
}

export interface WelcomeContent {
  title: string;
  subtitle: string;
  paragraphs: string[];
  leadership: LeadershipProfile[];
  values: {
    title: string;
    description: string;
  }[];
}

export const welcomeData: WelcomeContent = {
  title: "The Pavna Promise",
  subtitle: "A profound belief that education is not merely a destination, but a beautiful journey of becoming.",
  paragraphs: [
    "Pavna School (formerly Delhi Public School, Aligarh / DPS Aligarh) was founded in 1998 under the vision of Shri Pawan Jain. Our educational philosophy is guided by the core belief that every learner has the capacity to leave an indelible, compassionate mark on the global canvas.",
    "Under our 'One Pavna, One System' philosophy, we integrate child-led Montessori pedagogy for early year development with the Social, Emotional, and Ethical Learning (SEEL) curriculum, ensuring an environment that balances academic rigor with mental and emotional well-being.",
    "We offer a values-based learning environment that pairs state-of-the-art facilities like digital classrooms, science labs, and sports arenas with traditional morals, empowering students to build resilience, cultivate curiosity, and lead with purpose."
  ],
  leadership: [
    {
      name: "Mr. Ashank Bhandari",
      role: "Chairman",
      quote: "Blending intellect with humility and tradition with innovation to nurture the next generation of global leaders."
    },
    {
      name: "Mrs. Arti Jha",
      role: "Principal",
      quote: "Empowering children to discover their best versions through experiential, child-centric, and inquiry-led learning."
    }
  ],
  values: [
    { title: "Resilience", description: "Learning to view challenges as opportunities for growth." },
    { title: "Hustle", description: "Combining passionate effort with focus and determination." },
    { title: "Compassion", description: "Acting with empathy, kindness, and mindfulness." },
    { title: "Respect", description: "Valuing self, others, and the world around us." },
    { title: "Curiosity", description: "Encouraging inquiries, questions, and continuous learning." },
    { title: "Intellect", description: "Fostering deep knowledge, problem-solving, and logic." },
    { title: "Inclusivity", description: "Celebrating diversity and welcoming every voice." }
  ]
};
