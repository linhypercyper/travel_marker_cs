import type { CountryCode } from "../models/country";
import type { AddTripInput, TripEntry } from "../models/trip-entry";

export interface TripService {
  addTrip(input: AddTripInput): TripEntry;
  listTripsByCountry(countryCode: CountryCode): TripEntry[];
  deleteTrip(tripId: string): void;
}
