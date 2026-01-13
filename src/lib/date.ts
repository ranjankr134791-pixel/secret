export function toDateKey(isoString: string) {
  const d = new Date(isoString);
  return d.toISOString().split("T")[0]; // YYYY-MM-DD
}

export function todayKey() {
  return new Date().toISOString().split("T")[0];
}
