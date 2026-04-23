import type { Continent } from "../../shared/types/continent";

export type CountryCode = string; // ISO-3166 alpha-2

export interface Country {
  code: CountryCode;
  name: string;
  continent: Continent;
}
