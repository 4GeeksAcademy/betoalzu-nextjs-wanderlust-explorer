"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ExperienceCard } from "@/components/ExperienceCard";
import { FilterBar } from "@/components/FilterBar";
import { SearchBar } from "@/components/SearchBar";
import { categories, destinations, experiences } from "@/data/experiences";
import { useFavorites } from "@/context/favorites-context";
import { useExperiences } from "@/hooks/useExperiences";
import type { ExperienceCategory } from "@/types/experience";

export default function ExperiencesPage() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const { favoriteIds, toggleFavorite } = useFavorites();

  const searchTerm = searchParams.get("search") ?? "";
  const selectedCategory =
    (searchParams.get("category") as ExperienceCategory | "") ?? "";
  const selectedDestination = searchParams.get("destination") ?? "";

  const filteredExperiences = useExperiences({
    experiences,
    searchTerm,
    category: selectedCategory,
    destination: selectedDestination,
  });

  const summary = useMemo(
    () => `${filteredExperiences.length} experiencias encontradas`,
    [filteredExperiences.length],
  );

  const updateQueryParams = (next: {
    search?: string;
    category?: ExperienceCategory | "";
    destination?: string;
  }) => {
    const params = new URLSearchParams(searchParams.toString());

    const finalSearch = next.search ?? searchTerm;
    const finalCategory = next.category ?? selectedCategory;
    const finalDestination = next.destination ?? selectedDestination;

    if (finalSearch.trim()) {
      params.set("search", finalSearch.trim());
    } else {
      params.delete("search");
    }

    if (finalCategory) {
      params.set("category", finalCategory);
    } else {
      params.delete("category");
    }

    if (finalDestination.trim()) {
      params.set("destination", finalDestination.trim());
    } else {
      params.delete("destination");
    }

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname);
  };

  return (
    <main className="page-shell" itemScope itemType="https://schema.org/CollectionPage">
      <section className="section-stack" aria-labelledby="explorer-heading">
        <header className="space-y-3">
          <p className="eyebrow">Explorador de experiencias</p>
          <h1 id="explorer-heading" className="page-title">
            Encuentra tu proxima aventura
          </h1>
          <p className="page-subtitle">
            Usa busqueda, categoria y destino para crear enlaces compartibles con
            filtros activos.
          </p>
        </header>

        <form className="filter-panel" role="search" aria-label="Filtros de experiencias">
          <SearchBar
            value={searchTerm}
            onChange={(value) => {
              updateQueryParams({ search: value });
            }}
          />

          <FilterBar
            categories={categories}
            destinations={destinations}
            selectedCategory={selectedCategory}
            selectedDestination={selectedDestination}
            onCategoryChange={(value) => {
              updateQueryParams({ category: value });
            }}
            onDestinationChange={(value) => {
              updateQueryParams({ destination: value });
            }}
          />
        </form>

        <p className="result-counter" aria-live="polite">
          {summary}
        </p>

        {filteredExperiences.length === 0 ? (
          <p className="empty-state">No se encontraron resultados.</p>
        ) : (
          <section className="experience-grid" aria-label="Resultados">
            {filteredExperiences.map((experience) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                isFavorite={favoriteIds.includes(experience.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </section>
        )}
      </section>
    </main>
  );
}
