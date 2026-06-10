export type ProgramCategory =
  | "Bootcamp"
  | "Hackathon"
  | "Meetup"
  | "Workshop";

export type Program = {
  id: string;
  title: string;
  category: ProgramCategory;
  featured?: boolean;
  level: string;
  location: string;
  duration: string;
  schedule: string;
  cohortSize: string;
  summary: string;
  description: string;
  highlights: string[];
  applyUrl: string;
};
