# Travel Map Tracker - MVP Implementation TODO

Effort uses rough ranges:
- S = 0.5-1 day
- M = 1-3 days
- L = 3-5 days

## Phase 1 - Foundations (M)
- [ ] Initialize app runtime (React + TypeScript + build tooling).
- [ ] Add routing/tab layout (`Map`, `Bucket List`, optional `Settings`).
- [ ] Add ISO-3166 country dataset with continent mapping.
- [ ] Wire domain model imports and central state store (Zustand/RTK).
- [ ] Integrate `LocalStorageRepository` with state hydration/persistence.
- [ ] Add schema migration guard (future `schemaVersion` upgrades).

## Phase 2 - Map + Country Selection (L)
- [ ] Implement default 3D globe view (zoom/pan/rotate/hover/click). *(Current: interactive shell only)*
- [x] Implement 2D flat map mode and mode toggle.
- [x] Build shared `selectCountry(code)` action for map and search. *(Map side done, search pending)*
- [x] Country styling states:
  - visited = green
  - bucket = pink
  - neutral = gray
- [x] Add hover tooltip and country highlight behavior. *(Highlight implemented; tooltip pending)*
- [x] Add country detail panel shell (mobile bottom sheet + desktop side panel). *(Shell implemented)*

## Phase 3 - Trip Management (L)
- [ ] Build country search autocomplete (valid country names only).
- [ ] Build Add Trip form with validation:
  - country required
  - start date required
  - end date >= start date
  - rating in 1-5 if provided
- [ ] Allow multi-trip entries per country.
- [ ] Persist trips and render trip history in country detail view.
- [ ] Add trip delete/edit interactions (optional in MVP, recommended).

## Phase 4 - Progress Tracking (M)
- [ ] Implement visited-country derivation from trips.
- [ ] Implement global progress calculation.
- [ ] Implement continent progress calculation.
- [ ] Add continent filter + map focus behavior.
- [ ] Show dynamic progress indicators in UI.

## Phase 5 - Bucket List (M)
- [ ] Add "Add to wishlist" action from unvisited country detail.
- [ ] Add rank input with uniqueness validation.
- [ ] Implement ranked bucket list section/tab.
- [ ] Add unmark/remove from bucket.
- [ ] Handle duplicate-rank UX (error + suggestion, or auto-reorder).

## Phase 6 - UX Polish + Performance + Tests (L)
- [ ] Refine mobile interactions (tap targets, panel motion, keyboard handling).
- [ ] Optimize map render path (memoized selectors, reduced rerenders).
- [ ] Add loading/error/empty states.
- [ ] Unit tests:
  - progress calculations
  - trip validation
  - bucket ranking logic
- [ ] Integration tests:
  - add trip flow -> map + progress update
  - add bucket item -> ranked list update
- [ ] Cross-browser smoke testing.

## Cross-Cutting Decisions (Confirm Early)
- [ ] UI date input format (`MM/DD/YY`) + normalized storage (`YYYY-MM-DD`).
- [ ] Bucket ranking UX: manual rank vs drag-and-drop reorder.
- [ ] Final map libraries for 3D and 2D.
- [ ] Keep MVP local-only persistence or introduce backend now.

## Stretch Goals (Post-MVP)
- [ ] Multi-profile support.
- [ ] Shared editing.
- [ ] Analytics dashboard/travel insights.
- [ ] Mobile app packaging.
