export interface LeadershipProfile {
  name: string;
  role: string;
  quote: string;
  initials: string;
}

export interface WelcomeContent {
  title: string;
  readMoreHref: string;
  paragraphs: string[];
  leadership: LeadershipProfile[];
}

export const welcomeData: WelcomeContent = {
  title: "Welcome to Pavna School, Aligarh",
  readMoreHref: "https://pavnaschoolaligarh.com/overview/",
  paragraphs: [
    "Founded in 1998 by Shri Pawan Jain (Founder, Pavna Group), Pavna School (formerly DPS Aligarh) began as a dream to provide innovative, world-class education, shaping young minds in a supportive environment.",
    "We strive to ignite a passion for learning and develop practical skills for a rapidly evolving world. Our cultural tapestry cohesively envelops a nurturing, inclusive community where every student is empowered to achieve their full potential.",
    "Guided by our commitment to excellence, we dedicate ourselves to preparing students to be ethical, knowledgeable, and impactful leaders, ready to contribute to society and excel in their chosen fields."
  ],
  leadership: [
    {
      name: "Ms. Priya Jain",
      role: "Our Chairperson",
      quote: "At Pavna School (formerly DPS Aligarh), we take pride in shaping not only bright minds but also compassionate hearts. For us, education is a holistic journey that extends beyond academic success, nurturing emotional well-being, moral values, and resilience. We believe learning should be a joyful and enriching experience, free from undue pressure. By fostering a positive and stress-free environment, we empower students to explore their unique potential with confidence. This approach instills a genuine love for learning, sharpens focus, and helps shape well-rounded individuals prepared to thrive in all aspects of life.",
      initials: "PJ"
    },
    {
      name: "Ms. Arti Jha",
      role: "Principal",
      quote: "I am pleased and privileged to be the principal of Pavna School, Aligarh. Formerly known as DPS Aligarh, the institution has established a reputation for academic and holistic excellence through the hard work of our students, teachers, parents, and staff at a school with such a rich tradition both in and out of the classroom. We, on the other hand, do not believe in complacency. Our country’s education is changing into a new form, shifting from content to concept. We, too, are committed and dedicated to overcoming the paradigm shift difficulty. The school is embracing and adjusting the modifications in a comprehensive manner.",
      initials: "AJ"
    }
  ]
};
