import type { AppStateV1 } from "../models/app-state";

export interface StorageRepository {
  load(): AppStateV1;
  save(nextState: AppStateV1): void;
  clear(): void;
}
