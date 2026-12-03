// RFC-0003 draft: what a release-group minimum costs in descriptive detail.
//
// Draft profile P6 withholds a descriptive attribute of an origin-free record
// until the group of records sharing that attribute spans at least a minimum
// number of contributing parties and no single party holds more than a maximum
// share of the group. Detail is given up in steps: exact version, major
// version, model only, class only, withheld.
//
// This script builds a made-up population of contributing parties, each with a
// few preferred equipment models, and reports how much detail survives at
// several settings of the two thresholds.
//
// Everything here is synthetic and deterministic (fixed seed). The population
// shape is an assumption, stated in ASSUMPTIONS. The output shows the direction
// and rough size of the cost of the control. It is not a measurement of any
// real population, and the thresholds shown are placeholders, not recommended
// values.
//
// Usage (from the repository root):
//   node conformance/draft/rfc-0003/measurements/release-group-cost.mjs            compare with release-group-cost-expected.json
//   node conformance/draft/rfc-0003/measurements/release-group-cost.mjs --write    rewrite release-group-cost-expected.json
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

const ASSUMPTIONS = {
  seed: 20260310,
  parties: 60,
  equipment_models: 240,
  equipment_classes: 12,
  model_popularity: "proportional to 1 / rank^1.1",
  preferred_models_per_party: "3 to 11, drawn by popularity",
  structures_per_party: "1 to 8",
  assets_per_structure: "2 to 29, each of one of the party's preferred models",
  versions: "major 1 to 3, minor 0 to 5, uniform"
};

// Small deterministic generator (mulberry32), so that the result does not depend
// on the JavaScript engine's Math.random.
function generator(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const random = generator(ASSUMPTIONS.seed);
const integer = (low, highExclusive) => low + Math.floor(random() * (highExclusive - low));

const modelClass = Array.from({ length: ASSUMPTIONS.equipment_models }, () => integer(0, ASSUMPTIONS.equipment_classes));
const weights = Array.from({ length: ASSUMPTIONS.equipment_models }, (_, index) => 1 / (index + 1) ** 1.1);

function drawWithoutReplacement(count) {
  const chosen = [];
  const available = weights.map((weight, index) => ({ weight, index }));
  for (let pick = 0; pick < count; pick += 1) {
    const total = available.reduce((sum, entry) => sum + entry.weight, 0);
    let point = random() * total;
    let position = 0;
    while (position < available.length - 1 && point >= available[position].weight) {
      point -= available[position].weight;
      position += 1;
    }
    chosen.push(available[position].index);
    available.splice(position, 1);
  }
  return chosen;
}

const assets = [];
let structures = 0;
for (let party = 0; party < ASSUMPTIONS.parties; party += 1) {
  const preferred = drawWithoutReplacement(integer(3, 12));
  const structureCount = integer(1, 9);
  for (let structure = 0; structure < structureCount; structure += 1) {
    structures += 1;
    const assetCount = integer(2, 30);
    for (let asset = 0; asset < assetCount; asset += 1) {
      const model = preferred[integer(0, preferred.length)];
      assets.push({ party, model, major: integer(1, 4), minor: integer(0, 6) });
    }
  }
}

const levels = [
  ["exact_version", (asset) => `${asset.model}|${asset.major}|${asset.minor}`],
  ["major_version", (asset) => `${asset.model}|${asset.major}`],
  ["model_only", (asset) => `${asset.model}`],
  ["class_only", (asset) => `class ${modelClass[asset.model]}`]
];

function groupBy(indices, keyOf) {
  const groups = new Map();
  for (const index of indices) {
    const key = keyOf(assets[index]);
    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key).push(index);
  }
  return groups;
}

const round = (value) => Math.round(value * 10000) / 10000;
const all = assets.map((_, index) => index);

function shareInGroupsBelow(keyOf, minimumParties) {
  let count = 0;
  for (const members of groupBy(all, keyOf).values()) {
    if (new Set(members.map((index) => assets[index].party)).size < minimumParties) {
      count += members.length;
    }
  }
  return round(count / assets.length);
}

function detailKept(minimumParties, maximumShare) {
  let remaining = all;
  const kept = {};
  for (const [name, keyOf] of levels) {
    let passed = 0;
    const next = [];
    for (const members of groupBy(remaining, keyOf).values()) {
      const perParty = new Map();
      for (const index of members) {
        perParty.set(assets[index].party, (perParty.get(assets[index].party) || 0) + 1);
      }
      const largest = Math.max(...perParty.values());
      if (perParty.size >= minimumParties && largest / members.length <= maximumShare) {
        passed += members.length;
      } else {
        next.push(...members);
      }
    }
    kept[name] = round(passed / assets.length);
    remaining = next;
  }
  kept.withheld = round(remaining.length / assets.length);
  return kept;
}

const result = {
  label: "synthetic population generated by this script; thresholds are placeholders",
  assumptions: ASSUMPTIONS,
  population: {
    parties: ASSUMPTIONS.parties,
    structures,
    assets: assets.length,
    models_in_use: new Set(assets.map((asset) => asset.model)).size
  },
  share_of_assets_whose_group_has_one_party_only: Object.fromEntries(levels.map(([name, keyOf]) => [name, shareInGroupsBelow(keyOf, 2)])),
  share_of_assets_whose_group_has_fewer_than_5_parties: Object.fromEntries(levels.map(([name, keyOf]) => [name, shareInGroupsBelow(keyOf, 5)])),
  detail_kept_under_a_group_minimum: Object.fromEntries(
    [
      [3, 0.5],
      [5, 0.4],
      [10, 0.4],
      [20, 0.25]
    ].map(([minimumParties, maximumShare]) => [`minimum_parties=${minimumParties},maximum_share=${maximumShare}`, detailKept(minimumParties, maximumShare)])
  )
};

console.log(JSON.stringify(result, null, 2));

const expectedPath = path.join(here, "release-group-cost-expected.json");
if (process.argv.includes("--write")) {
  fs.writeFileSync(expectedPath, JSON.stringify(result, null, 2) + "\n");
  console.log(`Wrote ${path.relative(process.cwd(), expectedPath)}`);
} else {
  const same = JSON.stringify(JSON.parse(fs.readFileSync(expectedPath, "utf8"))) === JSON.stringify(result);
  console.log(same ? "RFC-0003 release-group cost: result equals release-group-cost-expected.json" : "RFC-0003 release-group cost: result DIFFERS from release-group-cost-expected.json");
  process.exit(same ? 0 : 1);
}
