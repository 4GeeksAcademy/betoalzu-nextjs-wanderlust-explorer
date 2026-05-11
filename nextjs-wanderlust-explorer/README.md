# Wanderlust Explorer

MVP multipagina de descubrimiento de experiencias para Wanderlust Labs.

La aplicacion incluye:
- Home con hero y CTA hacia el explorador.
- Explorador de 100 experiencias con busqueda por regex y filtros por categoria/destino.
- Sincronizacion de filtros en URL mediante query params.
- Detalle dinamico por id.
- Favoritos con corazon toggle usando estado compartido con useState.
- Perfil estatico con contador de favoritos guardados.

## Tech Stack

- Next.js App Router
- React + TypeScript
- Tailwind CSS v4 (estilos con CSS global utilitario)
- Dataset local JSON en src/data/experiences.json

## Estructura principal

- src/app: rutas de Home, Explorador, Detalle, Favoritos y Perfil
- src/components: Navbar, ExperienceCard, SearchBar, FilterBar
- src/context: estado compartido de favoritos
- src/hooks: hook custom de filtrado useExperiences
- src/data: dataset de experiencias y utilidades de datos
- src/types: interface Experience y tipos relacionados

## Design References

Interfaces reales usadas como referencia de lenguaje visual y patrones de descubrimiento:

1. Airbnb Experiences
https://www.airbnb.com/experiences

2. GetYourGuide
https://www.getyourguide.com/

3. Klook Activities
https://www.klook.com/en-US/

## Run Local

1. Instalar dependencias

```bash
npm install
```

2. Levantar entorno local

```bash
npm run dev
```

3. Abrir en navegador

http://localhost:3000
