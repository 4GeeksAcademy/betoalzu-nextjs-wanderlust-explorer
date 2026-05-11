"use client";

import Link from "next/link";
import { ExperienceCard } from "@/components/ExperienceCard";
import { experiences } from "@/data/experiences";
import { useFavorites } from "@/context/favorites-context";

export default function FavoritesPage() {
  const { favoriteIds, toggleFavorite } = useFavorites();
  const favorites = experiences.filter((experience) =>
    favoriteIds.includes(experience.id),
  );

  return (
    <main className="page-shell" itemScope itemType="https://schema.org/CollectionPage">
      <section className="section-stack" aria-labelledby="favorites-heading">
        <header className="space-y-3">
          <p className="eyebrow">Favoritos</p>
          <h1 id="favorites-heading" className="page-title">
            Experiencias guardadas
          </h1>
          <p className="page-subtitle">
            Aqui veras todas las experiencias que marcaste con corazon.
          </p>
        </header>

        {favorites.length === 0 ? (
          <div className="empty-state-block">
            <p className="empty-state">Aun no tienes favoritos guardados.</p>
            <Link href="/experiences" className="detail-link">
              Explorar experiencias
            </Link>
          </div>
        ) : (
          <section className="experience-grid" aria-label="Lista de favoritos">
            {favorites.map((experience) => (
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
