import { LocalStorageRepository } from "../infrastructure/storage/local-storage-repository";

/**
 * Minimal app bootstrap placeholder.
 * Replace this with React root setup once UI scaffold is added.
 */
export function bootstrapApp(): void {
  const repository = new LocalStorageRepository();
  const state = repository.load();
  repository.save(state);
}
