import { useMemo } from "react";
import type { Experience, ExperienceCategory } from "@/types/experience";

interface UseExperiencesParams {
  experiences: Experience[];
  searchTerm: string;
  category: ExperienceCategory | "";
  destination: string;
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function useExperiences({
  experiences,
  searchTerm,
  category,
  destination,
}: UseExperiencesParams) {
  return useMemo(() => {
    const normalizedSearch = searchTerm.trim();
    const searchRegex = normalizedSearch
      ? new RegExp(escapeRegExp(normalizedSearch), "i")
      : null;

    return experiences.filter((experience) => {
      const matchesTitle = searchRegex ? searchRegex.test(experience.title) : true;
      const matchesCategory = category ? experience.category === category : true;
      const matchesDestination = destination
        ? experience.destination.toLowerCase().includes(destination.toLowerCase())
        : true;

      return matchesTitle && matchesCategory && matchesDestination;
    });
  }, [experiences, searchTerm, category, destination]);
}
