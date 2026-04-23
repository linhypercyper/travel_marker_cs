import { useEffect, useMemo, useState } from "react";
import { LocalStorageRepository } from "./infrastructure/storage/local-storage-repository";
import type { AppStateV1 } from "./domain/models/app-state";
import type { CountryCode } from "./domain/models/country";
import { MapModeToggle } from "./modules/map/map-mode-toggle";
import { MapView } from "./modules/map/map-view";
import { CountryDetailPanel } from "./modules/country-detail/country-detail-panel";

export default function App() {
  const repository = useMemo(() => new LocalStorageRepository(), []);
  const [appState, setAppState] = useState<AppStateV1>(() => repository.load());
  const [selectedCountryCode, setSelectedCountryCode] = useState<CountryCode | undefined>();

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

  return (
    <main className="page">
      <h1>Travel Map Tracker</h1>
      <p className="intro-text">Phase 2: map interaction and country detail shell.</p>

      <MapModeToggle mode={appState.ui.mapMode} onChange={updateMapMode} />

      <section className="app-layout">
        <MapView
          mode={appState.ui.mapMode}
          selectedCountryCode={selectedCountryCode}
          visitedCountryCodes={visitedCountryCodes}
          bucketCountryCodes={bucketCountryCodes}
          onSelectCountry={setSelectedCountryCode}
        />
        <CountryDetailPanel selectedCountryCode={selectedCountryCode} trips={appState.trips} />
      </section>
    </main>
  );
}
