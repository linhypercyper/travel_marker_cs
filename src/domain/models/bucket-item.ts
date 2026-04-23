import type { CountryCode } from "./country";

export interface BucketItem {
  countryCode: CountryCode;
  rank: number;
  addedAt: string; // ISO datetime
}
