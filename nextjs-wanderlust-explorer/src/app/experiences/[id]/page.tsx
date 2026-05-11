"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { experiences } from "@/data/experiences";
import { useFavorites } from "@/context/favorites-context";

export default function ExperienceDetailPage() {
  const params = useParams<{ id: string }>();
  const { favoriteIds, toggleFavorite } = useFavorites();

  const experience = experiences.find((item) => item.id === params.id);

  useEffect(() => {
    document.title = experience
      ? `${experience.title} | Wanderlust Explorer`
      : "Experiencia no encontrada | Wanderlust Explorer";
  }, [experience]);

  if (!experience) {
    return (
      <main className="page-shell">
        <section className="section-stack">
          <h1 className="page-title">Experiencia no encontrada</h1>
          <p className="page-subtitle">
            Verifica el enlace o vuelve al explorador para descubrir otras opciones.
          </p>
          <Link href="/experiences" className="detail-link">
            Volver al explorador
          </Link>
        </section>
      </main>
    );
  }

  const isFavorite = favoriteIds.includes(experience.id);

  return (
    <main className="page-shell" itemScope itemType="https://schema.org/TouristTrip">
      <article className="detail-layout section-stack">
        <Image
          src={experience.imageUrl}
          alt={experience.title}
          width={1200}
          height={700}
          className="detail-image"
          priority
        />

        <header className="space-y-3">
          <p className="eyebrow">{experience.category}</p>
          <h1 className="page-title" itemProp="name">
            {experience.title}
          </h1>
          <p className="page-subtitle" itemProp="description">
            {experience.description}
          </p>
        </header>

        <section className="detail-meta" aria-label="Datos principales">
          <p>
            <strong>Destino:</strong> {experience.destination}
          </p>
          <p>
            <strong>Precio:</strong> ${experience.price} USD
          </p>
          <p>
            <strong>Rating:</strong> {experience.rating}
          </p>
        </section>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="primary-button"
            onClick={() => toggleFavorite(experience.id)}
            aria-pressed={isFavorite}
          >
            {isFavorite ? "♥ En favoritos" : "♡ Guardar en favoritos"}
          </button>
          <Link href="/experiences" className="detail-link">
            Volver al explorador
          </Link>
        </div>
      </article>
    </main>
  );
}
