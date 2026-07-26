export interface PillarItem {
  id: string;
  title: string;
  description: string;
  details: string[];
  icon: string;
  imageFallback: string;
}

export const experienceData: PillarItem[] = [
  {
    id: "ai-robotics",
    title: "AI & Robotics Lab",
    description: "Hands-on STEM learning preparing students for the technology-driven future.",
    details: [
      "Dedicated, advanced electronics and robotics setup",
      "Inquiry-driven programming, coding, and electronics curriculum",
      "Experiential problem-solving using modular robotics kits"
    ],
    icon: "Cpu",
    imageFallback: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "sports-excellence",
    title: "Sports Excellence",
    description: "Nurturing fitness, athletic talent, team spirit, and sportsmanship.",
    details: [
      "Professional playfields, courts, and multi-sport infrastructure",
      "Expert coaching programs across basketball, football, and athletics",
      "Active participation and accolades in inter-school tournaments"
    ],
    icon: "Trophy",
    imageFallback: "https://images.unsplash.com/photo-1541252260730-0412e8e2108e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "holistic-seel",
    title: "Holistic Growth & SEEL",
    description: "Integrating Social, Emotional, and Ethical Learning into daily academics.",
    details: [
      "Structured curriculum promoting self-awareness and emotional health",
      "Mindfulness activities, group collaboration, and ethical frameworks",
      "Nurturing compassion, kindness, and strong values of inclusion"
    ],
    icon: "Heart",
    imageFallback: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "boarding-life",
    title: "Smart Boarding Life",
    description: "A supportive residential environment that feels like a second home.",
    details: [
      "Air-purified, air-conditioned, and biometrically secure dormitories",
      "Nutritious, pure vegetarian dining facilities matching high standards",
      "Supervised study sessions, routine schedules, and recreation centers"
    ],
    icon: "Home",
    imageFallback: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80"
  }
];
