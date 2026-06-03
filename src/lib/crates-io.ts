// crates.io owner id for patdhlk — the publisher of every taktora-* crate.
// Listing by owner (rather than a hardcoded crate list) keeps the published
// count self-maintaining: new crates appear here the moment they're released,
// so this never drifts out of sync with the workspace again.
const CRATES_IO_USER_ID = 416255;
const ROOT_CRATE = 'taktora-executor';
const USER_AGENT = 'taktora-eu-build/1.0';

export interface CrateMetadata {
  name: string;
  version: string;
}

export interface MaturitySummary {
  totalCrates: number;
  rootVersion: string;
  crates: CrateMetadata[];
}

interface CratesIoListItem {
  name: string;
  max_version: string;
}

/**
 * Fetch every published taktora-* crate owned by patdhlk.
 * Runs once at build time. Throws on network failure or unexpected shape so a
 * misbuild is loud rather than silently shipping a stale or empty count.
 */
export async function fetchMaturity(): Promise<MaturitySummary> {
  const url = `https://crates.io/api/v1/crates?user_id=${CRATES_IO_USER_ID}&per_page=100`;
  const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
  if (!res.ok) {
    throw new Error(`crates.io owner listing failed: HTTP ${res.status}`);
  }

  const json = (await res.json()) as { crates: CratesIoListItem[] };
  const crates: CrateMetadata[] = (json.crates ?? [])
    .filter((c) => c.name.startsWith('taktora-'))
    .map((c) => ({ name: c.name, version: c.max_version }))
    .sort((a, b) => a.name.localeCompare(b.name));

  if (crates.length === 0) {
    throw new Error('crates.io returned no taktora-* crates — refusing to ship an empty count');
  }

  const root = crates.find((c) => c.name === ROOT_CRATE);
  if (!root) throw new Error(`${ROOT_CRATE} not found in owner listing`);

  return {
    totalCrates: crates.length,
    rootVersion: root.version,
    crates,
  };
}
