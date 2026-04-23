# Technical Design (TD): Travel Map Tracker (MVP)

## 1) Purpose
This document translates the PRD into an implementation-ready technical design for an MVP, optimized for mobile-first web and future expansion to multi-user accounts.

## 2) Scope
### In Scope (MVP)
- Single combined profile (you + husband).
- Interactive map with:
  - 3D globe (default): zoom, pan, rotate, hover, click.
  - 2D flat map: zoom, pan, hover, click.
- Trip logging (multiple trips per country).
- Country detail panel with visited/unvisited states.
- Progress tracking (global + continent).
- Bucket list with unique ranking per country.
- Client-side persistence.

### Out of Scope (MVP)
- Multi-user accounts and auth.
- Social sharing.
- City-level tracking.
- Offline mode.
- Media upload.

## 3) Architecture
### 3.1 Frontend
- Platform: Responsive web app (mobile-first).
- Suggested stack:
  - React + TypeScript.
  - Map rendering:
    - 3D: `react-globe.gl` (or equivalent Three.js-based globe lib).
    - 2D: `react-simple-maps` or maplibre + GeoJSON layer.
  - UI: lightweight component library (optional) + custom styles.
  - State: Zustand (or Redux Toolkit if preferred).
  - Form validation: Zod + React Hook Form.

### 3.2 Data Layer (MVP)
- Storage: `localStorage` (single user profile).
- Country dataset:
  - ISO-3166 country list (~195) with country code, display name, continent.
  - Pre-bundled JSON file in app assets.
- Migration-ready repository abstraction:
  - `StorageRepository` interface with local implementation now.
  - Later replace with backend implementation without rewriting business logic.

### 3.3 High-Level Modules
- `MapModule`
  - Renders 2D/3D map.
  - Hover/click country interactions.
  - Country color state (visited, bucket, neutral).
- `TripModule`
  - Add/edit/delete trip entries.
  - Per-country trip aggregation.
- `CountryDetailModule`
  - Country summary + full trip history.
  - Unvisited actions (mark visited / add to wishlist).
- `ProgressModule`
  - Global and continent percentage calculations.
- `BucketListModule`
  - Add/remove countries.
  - Unique ranking validation and reorder logic.
- `PersistenceModule`
  - Read/write app state and schema versioning.

## 4) Data Model
## 4.1 Entities
```ts
type CountryCode = string; // ISO-3166 alpha-2 (e.g., "VN")

interface Country {
  code: CountryCode;
  name: string;
  continent: "Africa" | "Antarctica" | "Asia" | "Europe" | "North America" | "Oceania" | "South America";
}

interface TripEntry {
  id: string; // uuid
  countryCode: CountryCode;
  startDate: string; // ISO date string: YYYY-MM-DD
  endDate?: string;  // ISO date string
  rating?: 1 | 2 | 3 | 4 | 5;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

interface BucketItem {
  countryCode: CountryCode;
  rank: number; // unique positive integer
  addedAt: string;
}

interface AppStateV1 {
  schemaVersion: 1;
  trips: TripEntry[];
  bucketList: BucketItem[];
  ui: {
    mapMode: "globe3d" | "flat2d";
    selectedContinent: "global" | Country["continent"];
  };
}
```

### 4.2 Derived State
- `visitedCountryCodes`: set of country codes present in `trips`.
- `countrySummary[countryCode]`:
  - `tripCount`
  - `averageRating` (ignore unrated trips)
  - `mostRecentTripStartDate`
- `globalProgress = visitedCountries / totalCountries`.
- `continentProgress = visitedInContinent / totalInContinent`.

## 5) Functional Design by Feature
### 5.1 Interactive Travel Map
#### Behavior
- Default mode: 3D globe.
- Toggle between 3D and 2D modes while preserving selected country.
- Country color priority:
  1. Visited (green)
  2. Bucket list (pink)
  3. Neutral (gray)
- Hover: highlight boundary + tooltip (`country name`, quick status).
- Click: open country detail panel.
- Search selection and map click both drive the same `selectCountry(code)` action.

#### Performance Notes
- Precompute country status map (`code -> visited/bucket/neutral`) in memoized selector.
- Debounce expensive hover updates (e.g., 16-32ms).
- Lazy-load map mode not currently visible if bundle size grows.

### 5.2 Add Travel Entry
#### Input Paths
- Search autocomplete (country names only).
- From selected country in map/detail panel.

#### Validation Rules
- Country must exist in ISO dataset.
- `startDate` required.
- `endDate` optional.
- If `endDate` exists, enforce `endDate >= startDate`.
- Rating optional; if present, must be 1-5.
- Multiple trips for the same country are allowed.

> Note: PRD line says "Start date to be later than end date". This appears reversed. TD implements the expected rule: end date cannot be earlier than start date.

### 5.3 Country Detail View
#### For Visited Countries
- Show:
  - Total trips.
  - Average rating.
  - Most recent trip start date.
- Expandable trip history list:
  - Date range.
  - Rating.
  - Notes.

#### For Unvisited Countries
- CTA 1: Mark as visited (opens same trip input flow).
- CTA 2: Add to wishlist + assign rank.
- If already in wishlist, show label: `{rank} in your wishlist`.

### 5.4 Travel Progress Tracking
- Default display: Global progress.
- Continent filter/view:
  - Re-focus map to continent bounds.
  - Recompute progress for selected continent.
- One trip in a country updates:
  - Global visited count.
  - The corresponding continent visited count.

### 5.5 Bucket List
- Add/remove countries.
- Rank must be unique.
- Re-ranking options:
  - Option A: manual rank input with conflict error.
  - Option B (recommended): list reorder; ranks auto-reassigned 1..N.
- Dedicated tab/section for full wishlist view.

## 6) UX Flow
### Core Happy Path
1. User opens app (3D map visible).
2. User searches country or clicks map.
3. Country detail opens.
4. User adds trip.
5. Country becomes visited color.
6. Progress bars update instantly.

### Alternate Path (Bucket)
1. User opens unvisited country.
2. Adds to bucket list + rank.
3. Country turns bucket color.
4. Bucket tab shows ranked list.

## 7) API/Service Boundary (MVP Local Only)
No backend API in MVP. Use internal service interfaces to prepare for backend migration:

```ts
interface TripService {
  addTrip(input: AddTripInput): TripEntry;
  listTripsByCountry(countryCode: CountryCode): TripEntry[];
  deleteTrip(tripId: string): void;
}

interface BucketService {
  addToBucket(countryCode: CountryCode, rank: number): void;
  removeFromBucket(countryCode: CountryCode): void;
  reorderBucket(countryCodesInOrder: CountryCode[]): void;
  listBucket(): BucketItem[];
}

interface ProgressService {
  getGlobalProgress(): number; // 0..1
  getContinentProgress(continent: Country["continent"]): number; // 0..1
}
```

## 8) Non-Functional Design
- Interaction latency target: <200ms for user-visible actions.
- Rendering:
  - Keep map component pure and memoized.
  - Avoid full map rerender for non-map state changes.
- Persistence:
  - Save changes transactionally after write actions.
  - Include `schemaVersion` for future migrations.
- Mobile-first:
  - Bottom sheet for country detail on small screens.
  - Minimum tap target 44x44 px.

## 9) Error Handling
- Invalid country input: inline error + prevent submit.
- Invalid date range: form error message.
- Duplicate bucket rank:
  - Show conflict error and suggest next available rank.
- Storage failure (quota or parsing):
  - Show non-blocking warning.
  - Fallback to in-memory state for session.

## 10) Analytics/Telemetry (Optional MVP+)
- Track events:
  - `country_selected`
  - `trip_added`
  - `bucket_added`
  - `map_mode_changed`
- Use this later to optimize UX friction points.

## 11) Testing Strategy
### Unit Tests
- Progress calculations (global/continent).
- Country summary aggregation.
- Trip validation logic.
- Bucket unique rank validation and reorder logic.

### Component Tests
- Country detail visited vs unvisited rendering.
- Add Trip form validation states.
- Bucket list add/remove/reorder interactions.

### Integration/E2E (happy paths)
- Add trip from search -> map color and progress update.
- Add unvisited country to bucket -> appears in ranked list.
- Switch 2D/3D map mode -> selected country state preserved.

## 12) Security & Privacy (MVP)
- No account system yet; no sensitive PII beyond optional notes.
- If notes can contain personal data, keep data local only by default.
- Prepare for future encryption-at-rest if backend is introduced.

## 13) Delivery Plan
### Phase 1: Foundations
- Project setup, routing/tab layout, country dataset.
- State management and local storage repository.

### Phase 2: Map + Selection
- 3D default map + 2D mode.
- Hover/click + country detail panel shell.

### Phase 3: Trips
- Add trip flow with validation.
- Country summary and trip history rendering.

### Phase 4: Progress
- Global/continent calculations + UI indicators.
- Continent focus behavior.

### Phase 5: Bucket List
- Add/remove countries.
- Ranking uniqueness + dedicated list view.

### Phase 6: Polish
- Mobile UX refinements.
- Performance tuning.
- Test coverage + bug fixes.

## 14) Open Questions / Decisions Needed
1. Confirm date format UX:
   - UI accepts `MM/DD/YY`, but store normalized `YYYY-MM-DD`?
2. Bucket ranking UX:
   - manual rank entry only, or drag-and-drop reorder?
3. Map library preference:
   - prioritize visual richness (3D) vs bundle size/performance?
4. Local-only persistence for MVP confirmed, or lightweight backend now?

---
This TD is aligned to the provided PRD and intentionally structured so backend, multi-profile support, and analytics can be added later without rewriting core domain logic.
