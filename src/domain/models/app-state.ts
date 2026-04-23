import type { BucketItem } from "./bucket-item";
import type { TripEntry } from "./trip-entry";
import type { Continent } from "../../shared/types/continent";

export interface AppStateV1 {
  schemaVersion: 1;
  trips: TripEntry[];
  bucketList: BucketItem[];
  ui: {
    mapMode: "globe3d" | "flat2d";
    selectedContinent: "global" | Continent;
  };
}

export const DEFAULT_APP_STATE: AppStateV1 = {
  schemaVersion: 1,
  trips: [],
  bucketList: [],
  ui: {
    mapMode: "globe3d",
    selectedContinent: "global",
  },
};
