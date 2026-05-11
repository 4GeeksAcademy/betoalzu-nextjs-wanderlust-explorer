import type { ExperienceCategory } from "@/types/experience";

interface FilterBarProps {
  categories: ExperienceCategory[];
  destinations: string[];
  selectedCategory: ExperienceCategory | "";
  selectedDestination: string;
  onCategoryChange: (value: ExperienceCategory | "") => void;
  onDestinationChange: (value: string) => void;
}

export function FilterBar({
  categories,
  destinations,
  selectedCategory,
  selectedDestination,
  onCategoryChange,
  onDestinationChange,
}: FilterBarProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <label className="filter-field" htmlFor="category">
        Categoria
        <select
          id="category"
          name="category"
          value={selectedCategory}
          onChange={(event) =>
            onCategoryChange(event.target.value as ExperienceCategory | "")
          }
          className="filter-input"
        >
          <option value="">Todas</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <label className="filter-field" htmlFor="destination">
        Destino
        <input
          id="destination"
          name="destination"
          type="search"
          list="destination-list"
          value={selectedDestination}
          onChange={(event) => onDestinationChange(event.target.value)}
          placeholder="Ciudad o pais"
          className="filter-input"
        />
        <datalist id="destination-list">
          {destinations.map((destination) => (
            <option key={destination} value={destination} />
          ))}
        </datalist>
      </label>
    </div>
  );
}
