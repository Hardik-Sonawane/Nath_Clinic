export function createId(prefix: string): string {
  // Good enough for local-only storage; replace with backend IDs later.
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

