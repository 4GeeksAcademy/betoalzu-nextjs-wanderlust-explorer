import Image from "next/image";
import Link from "next/link";
import type { Experience } from "@/types/experience";

interface ExperienceCardProps {
  experience: Experience;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export function ExperienceCard({
  experience,
  isFavorite,
  onToggleFavorite,
}: ExperienceCardProps) {
  return (
    <article
      className="experience-card"
      itemScope
      itemType="https://schema.org/TouristTrip"
    >
      <div className="relative">
        <Image
          src={experience.imageUrl}
          alt={experience.title}
          width={800}
          height={500}
          className="experience-image"
        />

        <button
          type="button"
          onClick={() => onToggleFavorite(experience.id)}
          className="favorite-button"
          aria-label={
            isFavorite
              ? `Quitar ${experience.title} de favoritos`
              : `Agregar ${experience.title} a favoritos`
          }
          aria-pressed={isFavorite}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold text-ink" itemProp="name">
            {experience.title}
          </h3>
          <span className="badge">{experience.category}</span>
        </div>

        <p className="line-clamp-3 text-sm text-ink/75" itemProp="description">
          {experience.description}
        </p>

        <div className="flex items-center justify-between text-sm text-ink/80">
          <p itemProp="touristType">{experience.destination}</p>
          <p>
            ⭐ <span itemProp="aggregateRating">{experience.rating}</span>
          </p>
        </div>

        <div className="flex items-center justify-between">
          <p className="font-semibold text-ink">
            ${experience.price} <span className="text-xs font-normal">USD</span>
          </p>

          <Link href={`/experiences/${experience.id}`} className="detail-link">
            Ver detalle
          </Link>
        </div>
      </div>
    </article>
  );
}
