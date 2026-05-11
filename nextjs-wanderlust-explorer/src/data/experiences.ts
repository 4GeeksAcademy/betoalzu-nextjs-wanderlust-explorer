import experiencesData from "./experiences.json";
import type { Experience, ExperienceCategory } from "@/types/experience";

export const experiences: Experience[] = experiencesData as Experience[];

export const categories: ExperienceCategory[] = [
  "Adventure",
  "Culture",
  "Food",
  "Wellness",
  "Nature",
];

export const destinations: string[] = Array.from(
  new Set(experiences.map((experience) => experience.destination)),
).sort();
