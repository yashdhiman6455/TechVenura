export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  image: string;
};

export const team: TeamMember[] = [
  {
    name: "Product & UI/UX Lead",
    role: "Strategy & Interface Design",
    bio: "Plans user journeys, clickable prototypes and clear screens aligned with your business goals.",
    image: "/images/editorial/avatar-editorial.svg",
  },
  {
    name: "Full-Stack Engineering Lead",
    role: "Web & Mobile Delivery",
    bio: "Builds fast websites, APIs and mobile apps with clean code and weekly preview links.",
    image: "/images/editorial/avatar-editorial.svg",
  },
  {
    name: "Cloud & AI Lead",
    role: "Automation & Infrastructure",
    bio: "Sets up practical AI workflows, automated releases and dependable cloud hosting.",
    image: "/images/editorial/avatar-editorial.svg",
  },
];
