"use client";

import { useFavorites } from "@/context/favorites-context";

export default function ProfilePage() {
  const { favoriteIds } = useFavorites();

  return (
    <main className="page-shell" itemScope itemType="https://schema.org/ProfilePage">
      <section className="section-stack profile-card" aria-labelledby="profile-heading">
        <p className="eyebrow">Perfil</p>
        <h1 id="profile-heading" className="page-title">
          Lea Moreau
        </h1>

        <p className="page-subtitle">
          Product Manager en Wanderlust Labs. Colecciona experiencias de cultura y
          naturaleza para su proximo viaje remoto.
        </p>

        <dl className="profile-stats">
          <div>
            <dt>Ubicacion</dt>
            <dd>Paris, Francia</dd>
          </div>
          <div>
            <dt>Idioma</dt>
            <dd>Espanol / Frances / Ingles</dd>
          </div>
          <div>
            <dt>Favoritos guardados</dt>
            <dd>{favoriteIds.length}</dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
