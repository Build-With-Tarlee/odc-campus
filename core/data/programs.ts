import { Program } from "@/types/program";

export const programs: Program[] = [
  {
    id: "frontend-bootcamp",
    title: "Frontend Engineering Bootcamp",
    category: "Bootcamp",
    featured: true,
    level: "Intermediate",
    location: "Monrovia Campus",
    duration: "8 weeks",
    schedule: "Starts June 24",
    cohortSize: "40 learners",
    summary:
      "A practical web development bootcamp covering React, APIs, UI design, and portfolio projects.",
    description:
      "This bootcamp helps aspiring frontend developers build real-world skills through guided labs, live coaching, and project-based collaboration. Learners finish with a polished capstone and stronger readiness for internships or junior roles.",
    highlights: [
      "Hands-on React Native and web fundamentals",
      "Weekly mentor reviews and peer collaboration",
      "Portfolio-ready capstone and demo day",
    ],
    applyUrl: "https://forms.gle/odc-frontend-bootcamp",
  },
  {
    id: "ai-hackathon",
    title: "AI for Good Hackathon",
    category: "Hackathon",
    featured: true,
    level: "Open to all",
    location: "Hybrid",
    duration: "3 days",
    schedule: "July 12 - July 14",
    cohortSize: "120 participants",
    summary:
      "A fast-paced innovation sprint where teams build civic and education solutions with AI tools.",
    description:
      "Participants form teams, validate ideas, and prototype solutions for real local challenges. The experience blends technical building, community impact, and mentorship from industry experts.",
    highlights: [
      "Team formation, idea validation, and pitching",
      "Mentors from product, engineering, and design",
      "Awards for innovation, impact, and execution",
    ],
    applyUrl: "https://forms.gle/odc-ai-hackathon",
  },
  {
    id: "product-meetup",
    title: "Product & Tech Community Meetup",
    category: "Meetup",
    level: "Beginner friendly",
    location: "Innovation Hall",
    duration: "1 evening",
    schedule: "June 18",
    cohortSize: "150 seats",
    summary:
      "A community meetup for founders, students, and builders to learn from product and engineering leaders.",
    description:
      "This meetup creates room for learning, networking, and inspiration. Speakers share product case studies, local ecosystem insights, and lessons on building useful technology for African communities.",
    highlights: [
      "Short talks from industry practitioners",
      "Networking with peers and mentors",
      "Practical lessons on product discovery and growth",
    ],
    applyUrl: "https://forms.gle/odc-product-meetup",
  },
  {
    id: "uiux-workshop",
    title: "UI/UX Design Sprint Workshop",
    category: "Workshop",
    level: "Beginner to intermediate",
    location: "ODC Lab",
    duration: "2 weeks",
    schedule: "Starts July 1",
    cohortSize: "30 designers",
    summary:
      "A focused workshop on design thinking, wireframing, prototyping, and presenting product ideas.",
    description:
      "Learners move from user problem statements to polished clickable prototypes. The workshop emphasizes practical design workflows, feedback loops, and communication with developers.",
    highlights: [
      "User research and low-fidelity ideation",
      "Figma prototyping and design critique sessions",
      "Strong collaboration between design and engineering",
    ],
    applyUrl: "https://forms.gle/odc-uiux-workshop",
  },
];
