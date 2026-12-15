import assert from "node:assert/strict";
import { POKEDEX_FAMILIES } from "../../module/data/pokemon-pokedex.mjs";

const owners = new Map();
for (const [family, { branches }] of Object.entries(POKEDEX_FAMILIES)) {
  for (const branch of branches) {
    const owner = `${family}/${branch.species}`;
    owners.set(branch.id, [...owners.get(branch.id) ?? [], owner]);
  }
}
const duplicates = [...owners].filter(([, list]) => list.length > 1)
  .map(([id, list]) => `${id}: ${list.join(", ")}`);
assert.deepEqual(duplicates, [], `Duplicate Pokémon branch ids:\n${duplicates.join("\n")}`);
console.log(`branchidcheck: ${owners.size} unique branch ids across ${Object.keys(POKEDEX_FAMILIES).length} families`);
