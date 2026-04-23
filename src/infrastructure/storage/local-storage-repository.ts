import { DEFAULT_APP_STATE, type AppStateV1 } from "../../domain/models/app-state";
import type { StorageRepository } from "../../domain/repositories/storage-repository";

const STORAGE_KEY = "travel-map-tracker:app-state:v1";

export class LocalStorageRepository implements StorageRepository {
  load(): AppStateV1 {
    const rawValue = window.localStorage.getItem(STORAGE_KEY);
    if (!rawValue) {
      return DEFAULT_APP_STATE;
    }

    try {
      const parsed = JSON.parse(rawValue) as Partial<AppStateV1>;
      return {
        ...DEFAULT_APP_STATE,
        ...parsed,
        ui: {
          ...DEFAULT_APP_STATE.ui,
          ...(parsed.ui ?? {}),
        },
        trips: Array.isArray(parsed.trips) ? parsed.trips : [],
        bucketList: Array.isArray(parsed.bucketList) ? parsed.bucketList : [],
      };
    } catch {
      return DEFAULT_APP_STATE;
    }
  }

  save(nextState: AppStateV1): void {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
  }

  clear(): void {
    window.localStorage.removeItem(STORAGE_KEY);
  }
}
