import type { Continent } from "../../shared/types/continent";

export interface ProgressService {
  getGlobalProgress(): number; // 0..1
  getContinentProgress(continent: Continent): number; // 0..1
}
