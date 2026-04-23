import type { CountryCode } from "../models/country";
import type { BucketItem } from "../models/bucket-item";

export interface BucketService {
  addToBucket(countryCode: CountryCode, rank: number): void;
  removeFromBucket(countryCode: CountryCode): void;
  reorderBucket(countryCodesInOrder: CountryCode[]): void;
  listBucket(): BucketItem[];
}
