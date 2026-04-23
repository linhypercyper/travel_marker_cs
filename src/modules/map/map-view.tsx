import { useMemo, useState } from "react";
import type { CountryCode } from "../../domain/models/country";
import { COUNTRIES } from "./countries";

interface MapViewProps {
  mode: "globe3d" | "flat2d";
  selectedCountryCode?: CountryCode;
  visitedCountryCodes: Set<CountryCode>;
  bucketCountryCodes: Set<CountryCode>;
  onSelectCountry: (countryCode: CountryCode) => void;
}

export function MapView({
  mode,
  selectedCountryCode,
  visitedCountryCodes,
  bucketCountryCodes,
  onSelectCountry,
}: MapViewProps) {
  const [hoveredCountryCode, setHoveredCountryCode] = useState<CountryCode | undefined>();

  const sortedCountries = useMemo(
    () => [...COUNTRIES].sort((a, b) => a.name.localeCompare(b.name)),
    []
  );

  return (
    <section className="map-shell">
      <header className="map-shell__header">
        <h2>{mode === "globe3d" ? "3D Globe View" : "2D Flat Map View"}</h2>
        <p>
          Phase 2 shell: hover and click countries to drive selection and detail panel.
        </p>
      </header>

      <div className={`map-canvas ${mode}`}>
        {sortedCountries.map((country) => {
          const isSelected = selectedCountryCode === country.code;
          const isHovered = hoveredCountryCode === country.code;
          const isVisited = visitedCountryCodes.has(country.code);
          const isBucket = bucketCountryCodes.has(country.code);
          const statusClass = isVisited ? "visited" : isBucket ? "bucket" : "neutral";

          return (
            <button
              key={country.code}
              type="button"
              className={`country-chip ${statusClass} ${isSelected ? "is-selected" : ""} ${isHovered ? "is-hovered" : ""}`}
              onMouseEnter={() => setHoveredCountryCode(country.code)}
              onMouseLeave={() => setHoveredCountryCode(undefined)}
              onClick={() => onSelectCountry(country.code)}
              aria-label={`Select ${country.name}`}
            >
              <span className="country-chip__name">{country.name}</span>
              <span className="country-chip__meta">{country.continent}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
