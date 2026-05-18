const TAKTORA_CRATES = [
  'taktora-bounded-alloc',
  'taktora-connector-can',
  'taktora-connector-codec',
  'taktora-connector-core',
  'taktora-connector-ethercat',
  'taktora-connector-host',
  'taktora-connector-transport-iox',
  'taktora-connector-zenoh',
  'taktora-executor',
  'taktora-executor-tracing',
];

export interface CrateMetadata {
  name: string;
  version: string;
}

export interface MaturitySummary {
  totalCrates: number;
  rootVersion: string;
  crates: CrateMetadata[];
}

/**
 * Fetch published version for every taktora-* crate.
 * Runs once at build time. Throws on network failure so a misbuild is loud.
 */
export async function fetchMaturity(): Promise<MaturitySummary> {
  const results = await Promise.all(
    TAKTORA_CRATES.map(async (name) => {
      const res = await fetch(`https://crates.io/api/v1/crates/${name}`, {
        headers: { 'User-Agent': 'taktora-eu-build/1.0' },
      });
      if (!res.ok) {
        throw new Error(`crates.io fetch failed for ${name}: HTTP ${res.status}`);
      }
      const json = (await res.json()) as { crate: { max_version: string } };
      return { name, version: json.crate.max_version };
    }),
  );

  const root = results.find((c) => c.name === 'taktora-executor');
  if (!root) throw new Error('taktora-executor not found in fetch results');

  return {
    totalCrates: results.length,
    rootVersion: root.version,
    crates: results,
  };
}
