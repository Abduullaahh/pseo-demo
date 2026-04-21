/**
 * Lightweight keyword expansion for PSEO clustering.
 * Turns a head term like "real estate hooks" into adjacent intents.
 */
export function clusterKeywordPhrase(input: string): string[] {
  const normalized = input.trim().toLowerCase().replace(/\s+/g, " ");
  const topic = normalized.replace(/\bhooks?\b\s*$/i, "").replace(/\s+/g, " ").trim();

  if (!topic) {
    return [];
  }

  return [
    `${topic} hooks for listings`,
    `${topic} cold DM hooks`,
    `${topic} ad hooks`,
  ];
}
