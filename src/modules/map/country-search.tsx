import { useEffect, useMemo, useState } from "react";
import type { CountryCode } from "../../domain/models/country";
import { COUNTRIES } from "./countries";

interface CountrySearchProps {
  selectedCountryCode?: CountryCode;
  onSelectCountry: (countryCode: CountryCode) => void;
}

export function CountrySearch({ selectedCountryCode, onSelectCountry }: CountrySearchProps) {
  const selectedCountry = COUNTRIES.find((country) => country.code === selectedCountryCode);
  const [query, setQuery] = useState(selectedCountry?.name ?? "");

  useEffect(() => {
    setQuery(selectedCountry?.name ?? "");
  }, [selectedCountry?.name]);

  const matches = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return [];
    }

    return COUNTRIES.filter((country) => country.name.toLowerCase().includes(normalized)).slice(0, 6);
  }, [query]);

  function handleSelect(countryCode: CountryCode) {
    const country = COUNTRIES.find((item) => item.code === countryCode);
    setQuery(country?.name ?? "");
    onSelectCountry(countryCode);
  }

  return (
    <section className="country-search">
      <label htmlFor="country-search-input">Search country</label>
      <input
        id="country-search-input"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Type a country name"
      />
      {matches.length > 0 && (
        <div className="country-search__list">
          {matches.map((country) => (
            <button key={country.code} type="button" onClick={() => handleSelect(country.code)}>
              {country.name}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
