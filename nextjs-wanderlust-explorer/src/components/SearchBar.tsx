interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <label className="filter-field" htmlFor="search">
      Buscar por titulo
      <input
        id="search"
        name="search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Ej: vela, gastronomico, yoga"
        className="filter-input"
      />
    </label>
  );
}
