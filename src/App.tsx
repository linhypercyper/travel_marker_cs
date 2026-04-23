import { useEffect, useMemo, useState } from "react";
import { LocalStorageRepository } from "./infrastructure/storage/local-storage-repository";
import type { AppStateV1 } from "./domain/models/app-state";
import type { CountryCode } from "./domain/models/country";
import type { AddTripInput, TripEntry } from "./domain/models/trip-entry";
import { MapModeToggle } from "./modules/map/map-mode-toggle";
import { MapView } from "./modules/map/map-view";
import { CountryDetailPanel } from "./modules/country-detail/country-detail-panel";
import { CountrySearch } from "./modules/map/country-search";
import { TripForm } from "./modules/trips/trip-form";

export default function App() {
  const repository = useMemo(() => new LocalStorageRepository(), []);
  const [appState, setAppState] = useState<AppStateV1>(() => repository.load());
  const [selectedCountryCode, setSelectedCountryCode] = useState<CountryCode | undefined>();
  const [isTripFormOpen, setIsTripFormOpen] = useState(false);

  const visitedCountryCodes = useMemo(
    () => new Set(appState.trips.map((trip) => trip.countryCode)),
    [appState.trips]
  );
  const bucketCountryCodes = useMemo(
    () => new Set(appState.bucketList.map((item) => item.countryCode)),
    [appState.bucketList]
  );

  useEffect(() => {
    repository.save(appState);
  }, [appState, repository]);

  function updateMapMode(mode: "globe3d" | "flat2d") {
    setAppState((prev) => ({
      ...prev,
      ui: {
        ...prev.ui,
        mapMode: mode,
      },
    }));
  }

  function handleAddTrip(input: AddTripInput) {
    const now = new Date().toISOString();
    const nextTrip: TripEntry = {
      id: crypto.randomUUID(),
      countryCode: input.countryCode,
      startDate: input.startDate,
      endDate: input.endDate,
      rating: input.rating,
      notes: input.notes,
      createdAt: now,
      updatedAt: now,
    };

    setAppState((prev) => ({
      ...prev,
      trips: [...prev.trips, nextTrip],
    }));
    setSelectedCountryCode(input.countryCode);
    setIsTripFormOpen(false);
  }

  return (
    <main className="page">
      <h1>Travel Map Tracker</h1>
      <p className="intro-text">Phase 3: trip management with search, validation, and history.</p>

      <CountrySearch
        selectedCountryCode={selectedCountryCode}
        onSelectCountry={(countryCode) => {
          setSelectedCountryCode(countryCode);
          setIsTripFormOpen(false);
        }}
      />

      <MapModeToggle mode={appState.ui.mapMode} onChange={updateMapMode} />

      <section className="app-layout">
        <MapView
          mode={appState.ui.mapMode}
          selectedCountryCode={selectedCountryCode}
          visitedCountryCodes={visitedCountryCodes}
          bucketCountryCodes={bucketCountryCodes}
          onSelectCountry={(countryCode) => {
            setSelectedCountryCode(countryCode);
            setIsTripFormOpen(false);
          }}
        />
        <CountryDetailPanel
          selectedCountryCode={selectedCountryCode}
          trips={appState.trips}
          onAddTripClick={() => setIsTripFormOpen(true)}
        />
      </section>

      {isTripFormOpen && (
        <TripForm countryCode={selectedCountryCode} onSubmit={handleAddTrip} />
      )}
    </main>
  );
}
