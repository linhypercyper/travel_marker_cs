import type { CountryCode } from "./country";

export type TripRating = 1 | 2 | 3 | 4 | 5;

export interface TripEntry {
  id: string;
  countryCode: CountryCode;
  startDate: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD
  rating?: TripRating;
  notes?: string;
  createdAt: string; // ISO datetime
  updatedAt: string; // ISO datetime
}

export interface AddTripInput {
  countryCode: CountryCode;
  startDate: string;
  endDate?: string;
  rating?: TripRating;
  notes?: string;
}
