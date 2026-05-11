import Link from "next/link";

export default function Home() {
  return (
    <main className="hero-shell" itemScope itemType="https://schema.org/WebPage">
      <section className="hero-card" aria-labelledby="home-title">
        <p className="eyebrow">Wanderlust Labs</p>
        <h1 id="home-title" className="hero-title">
          Descubre experiencias que merecen un lugar en tu proximo viaje.
        </h1>

        <p className="hero-copy">
          Explora 100 experiencias curadas entre aventura, cultura, comida,
          bienestar y naturaleza. Filtra por destino, comparte enlaces con
          parametros y guarda tus favoritas en segundos.
        </p>

        <div className="hero-actions">
          <Link href="/experiences" className="primary-button">
            Explorar experiencias
          </Link>
          <Link href="/profile" className="detail-link">
            Ver perfil demo
          </Link>
        </div>

        <div className="hero-stats" aria-label="Resumen de producto">
          <article>
            <p className="stat-value">100</p>
            <p className="stat-label">Experiencias</p>
          </article>
          <article>
            <p className="stat-value">5</p>
            <p className="stat-label">Categorias</p>
          </article>
          <article>
            <p className="stat-value">20</p>
            <p className="stat-label">Destinos</p>
          </article>
        </div>
      </section>
    </main>
  );
}
