import fs from "node:fs";
import path from "node:path";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";

// RFC-0004 draft harness.
//
// Checks the draft schemas and fixtures of RFC-0004 and nothing else. It does not
// repeat the checks of the published harness (conformance/validate-schemas.mjs) or
// of the RFC-0003 draft harness (conformance/draft/rfc-0003/validate-draft.mjs).
//
// Schemas: every file in schemas/jsonschema, with each file of the same name in
// schemas/draft/rfc-0003/jsonschema taking its place (the RFC-0003 overlay), and
// then the new schemas of schemas/draft/rfc-0004/jsonschema. An RFC-0004 schema
// never replaces a schema of the release or of RFC-0003.
const rootDir = process.cwd();
const publishedDir = path.join(rootDir, "schemas", "jsonschema");
const rfc0003Dir = path.join(rootDir, "schemas", "draft", "rfc-0003", "jsonschema");
const rfc0004Dir = path.join(rootDir, "schemas", "draft", "rfc-0004", "jsonschema");
const fixtureRoot = "conformance/draft/rfc-0004/fixtures";

const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);

const jsonNames = (directory) => fs.readdirSync(directory).filter((name) => name.endsWith(".json")).sort();
const schemaFiles = new Map();
for (const directory of [publishedDir, rfc0003Dir]) {
  for (const name of jsonNames(directory)) schemaFiles.set(name, path.join(directory, name));
}
const rfc0004Names = jsonNames(rfc0004Dir);
for (const name of rfc0004Names) {
  if (schemaFiles.has(name)) {
    console.error(`RFC-0004 draft schema ${name} has the name of a published or RFC-0003 schema. RFC-0004 adds schemas and replaces none.`);
    process.exit(1);
  }
  schemaFiles.set(name, path.join(rfc0004Dir, name));
}
for (const [name, filePath] of schemaFiles) {
  const schema = JSON.parse(fs.readFileSync(filePath, "utf8"));
  ajv.addSchema(schema, schema.$id || name);
  ajv.addSchema(schema, name);
}

function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(path.join(rootDir, relativePath), "utf8"));
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function checkSchema(schemaName, record, label) {
  const validate = ajv.getSchema(schemaName);
  assert(validate, `schema ${schemaName} is not loaded.`);
  if (!validate(record)) {
    throw new Error(`${label} does not match ${schemaName}: ${ajv.errorsText(validate.errors, { separator: "; " })}`);
  }
}

const unitRegistry = readJson("schemas/draft/rfc-0003/registry/core-quantity-kind-unit-vocabulary.json");
const unitKinds = new Map(unitRegistry.units.map((unit) => [unit.unit_code, new Set(unit.quantity_kinds)]));
const relationshipRegistry = readJson("schemas/registry/core-relationship-vocabulary.json");
const canonicalRelationships = new Set(relationshipRegistry.entries.map((entry) => entry.canonical_code));

const instant = (value, label) => {
  const parsed = Date.parse(value);
  assert(!Number.isNaN(parsed), `${label} is not a time.`);
  return parsed;
};

// ---------- Part 1: operating history in an origin-free release ----------

const historyKinds = [
  { key: "alarms", schema: "profile-origin-free-alarm.json", id: "alarm_id", subject: "subject_ref", time: "raised_at", refs: (r) => [r.observation_ref] },
  { key: "failure_events", schema: "profile-origin-free-failure-event.json", id: "failure_event_id", subject: "subject_ref", time: "occurred_at", refs: (r) => r.evidence_refs },
  { key: "actions", schema: "profile-origin-free-action.json", id: "action_id", subject: "target_ref", time: "executed_at", refs: (r) => r.basis_refs },
  { key: "outcomes", schema: "profile-origin-free-outcome.json", id: "outcome_id", subject: "subject_ref", time: "assessed_at", refs: (r) => [r.action_ref, ...r.evidence_refs] }
];

function validateOriginFreeHistoryRelease(relativePath) {
  const release = readJson(relativePath);
  const manifest = release.release_manifest;
  checkSchema("profile-origin-free-release-manifest.json", manifest, "release manifest");
  for (const asset of release.assets) checkSchema("profile-origin-free-asset.json", asset, `asset ${asset.asset_id}`);
  for (const relationship of release.relationships || []) checkSchema("profile-origin-free-relationship.json", relationship, `relationship ${relationship.relationship_id}`);
  for (const observation of release.observations || []) checkSchema("profile-origin-free-observation.json", observation, `observation ${observation.record_id}`);

  const releasedAt = instant(manifest.released_at, "released_at");
  const holdingMs = manifest.holding.holding_window_days * 86400000;
  const assets = new Set(release.assets.map((asset) => asset.asset_id));
  const known = new Set((release.observations || []).map((observation) => observation.record_id));
  const signals = new Set((release.observations || []).map((observation) => observation.signal_ref));

  for (const kind of historyKinds) {
    for (const record of release[kind.key] || []) {
      checkSchema(kind.schema, record, `${kind.key} record ${record[kind.id]}`);
      assert(!known.has(record[kind.id]), `${record[kind.id]} appears twice in the release.`);
      known.add(record[kind.id]);
    }
  }
  for (const kind of historyKinds) {
    for (const record of release[kind.key] || []) {
      const label = `${kind.key} record ${record[kind.id]}`;
      assert(assets.has(record[kind.subject]), `${label} is about an asset that is not in the release.`);
      for (const ref of kind.refs(record).filter((value) => value !== undefined)) {
        assert(known.has(ref), `${label} refers to ${ref}, which is not in the release.`);
      }
      assert(record.provenance.source_authority_id === manifest.release_ref, `${label} names a release other than the one it is in.`);
      assert(record.provenance.lineage_id === record[kind.id] && record.provenance.source_reference === record[kind.id], `${label} must carry its own token as source reference and lineage.`);
      const transportTimes = [record.provenance.ingest_time, record.provenance.processing_time, record.temporal_integrity.receive_time, record.temporal_integrity.processing_time];
      assert(
        transportTimes.every((value) => instant(value, label) === releasedAt),
        `${label} keeps a transport time of its source; every receive, ingest and processing time carries the release time.`
      );
      assert(instant(record.temporal_integrity.event_time, label) === instant(record[kind.time], label), `${label} states two different event times.`);
      assert(instant(record[kind.time], label) + holdingMs <= releasedAt, `${label} is released inside the holding window.`);
      if (record.cleared_at !== undefined) {
        assert(instant(record.cleared_at, label) >= instant(record.raised_at, label), `${label} is cleared before it is raised.`);
        assert(instant(record.cleared_at, label) + holdingMs <= releasedAt, `${label} is released inside the holding window.`);
      }
    }
  }

  const bundle = {
    signalRefs: signals,
    observations: release.observations || [],
    alarms: release.alarms || [],
    failure_events: release.failure_events || [],
    actions: release.actions || [],
    outcomes: release.outcomes || [],
    relationships: release.relationships || []
  };
  for (const episode of release.episodes || []) {
    checkSchema("profile-origin-free-episode.json", episode, `episode ${episode.episode_id}`);
    assert(assets.has(episode.subject_ref), `episode ${episode.episode_id} is about an asset that is not in the release.`);
    assert(episode.provenance.source_authority_id === manifest.release_ref, `episode ${episode.episode_id} names a release other than the one it is in.`);
    assert(instant(episode.assembly.assembled_at, "assembled_at") === releasedAt, `episode ${episode.episode_id} keeps the time it was assembled at its source; assembled_at carries the release time.`);
    assert(instant(episode.end_time, "end_time") + holdingMs <= releasedAt, `episode ${episode.episode_id} is released inside the holding window.`);
    ensureEpisodeSemantics(episode, bundle);
  }
  return release;
}

// ---------- Part 2: the episode ----------

function ensureEpisodeSemantics(episode, bundle) {
  const label = `episode ${episode.episode_id}`;
  const start = instant(episode.start_time, `${label} start_time`);
  const end = instant(episode.end_time, `${label} end_time`);
  assert(start < end, `${label} ends before it starts.`);

  const subjects = new Set([episode.subject_ref, ...(episode.related_subject_refs || [])]);
  for (const related of episode.related_subject_refs || []) {
    const joined = bundle.relationships.some(
      (relationship) =>
        (relationship.from_ref === episode.subject_ref && relationship.to_ref === related) ||
        (relationship.to_ref === episode.subject_ref && relationship.from_ref === related)
    );
    assert(joined, `${label} names related asset ${related} and no relationship joins it to the subject.`);
  }

  const inWindow = (value) => instant(value, label) >= start && instant(value, label) <= end;
  const memberKinds = [
    { key: "alarm_refs", records: bundle.alarms, id: "alarm_id", subject: "subject_ref", time: "raised_at", name: "alarm" },
    { key: "failure_event_refs", records: bundle.failure_events, id: "failure_event_id", subject: "subject_ref", time: "occurred_at", name: "failure event" },
    { key: "action_refs", records: bundle.actions, id: "action_id", subject: "target_ref", time: "executed_at", name: "work" },
    { key: "observation_refs", records: bundle.observations, id: "record_id", subject: "subject_ref", time: "event_time", name: "reading" }
  ];
  const memberIds = new Set();
  for (const kind of memberKinds) {
    for (const ref of episode.members[kind.key] || []) {
      const record = kind.records.find((candidate) => candidate[kind.id] === ref);
      assert(record, `${label} names ${kind.name} ${ref}, which is not supplied.`);
      assert(subjects.has(record[kind.subject]), `${label} names ${kind.name} ${ref} of an asset that is neither its subject nor a related asset.`);
      assert(inWindow(record[kind.time]), `${label} names ${kind.name} ${ref}, which lies outside its two ends.`);
      memberIds.add(ref);
    }
  }
  for (const ref of episode.members.signal_refs || []) {
    assert(bundle.signalRefs.has(ref), `${label} names signal ${ref}, which is not supplied.`);
    memberIds.add(ref);
  }

  if (episode.outcome_state === "known") {
    const outcome = bundle.outcomes.find((candidate) => candidate.outcome_id === episode.outcome_ref);
    assert(outcome, `${label} names outcome ${episode.outcome_ref}, which is not supplied.`);
    assert(subjects.has(outcome.subject_ref), `${label} names an outcome of an asset that is neither its subject nor a related asset.`);
    assert(inWindow(outcome.assessed_at), `${label} names an outcome assessed outside its two ends.`);
    if (outcome.action_ref !== undefined) {
      assert((episode.members.action_refs || []).includes(outcome.action_ref), `${label} names an outcome of work that is not a member of the episode.`);
    }
    memberIds.add(episode.outcome_ref);
  }
  for (const end of ["start_ref", "end_ref"]) {
    const ref = episode.boundary[end];
    assert(ref === undefined || memberIds.has(ref), `${label} boundary ${end} is not a member of the episode.`);
  }

  if (episode.membership_state === "complete") {
    for (const kind of memberKinds.slice(0, 3)) {
      for (const record of kind.records) {
        if (subjects.has(record[kind.subject]) && inWindow(record[kind.time])) {
          assert(
            (episode.members[kind.key] || []).includes(record[kind.id]),
            `${label} states complete membership and omits ${kind.name} ${record[kind.id]}.`
          );
        }
      }
    }
  }
}

function validateEpisodeBundle(relativePath) {
  const bundle = readJson(relativePath);
  for (const signal of bundle.signals || []) checkSchema("signal.json", signal, `signal ${signal.signal_id}`);
  for (const relationship of bundle.relationships || []) checkSchema("relationship.json", relationship, `relationship ${relationship.relationship_id}`);
  for (const alarm of bundle.alarms || []) checkSchema("alarm.json", alarm, `alarm ${alarm.alarm_id}`);
  for (const failure of bundle.failure_events || []) checkSchema("failure-event.json", failure, `failure event ${failure.failure_event_id}`);
  for (const action of bundle.actions || []) checkSchema("action.json", action, `action ${action.action_id}`);
  for (const outcome of bundle.outcomes || []) checkSchema("outcome.json", outcome, `outcome ${outcome.outcome_id}`);
  assert((bundle.episodes || []).length > 0, "an episode bundle holds at least one episode.");
  const context = {
    signalRefs: new Set((bundle.signals || []).map((signal) => signal.signal_id)),
    observations: bundle.observations || [],
    alarms: bundle.alarms || [],
    failure_events: bundle.failure_events || [],
    actions: bundle.actions || [],
    outcomes: bundle.outcomes || [],
    relationships: bundle.relationships || []
  };
  for (const episode of bundle.episodes) {
    checkSchema("episode.json", episode, `episode ${episode.episode_id}`);
    ensureEpisodeSemantics(episode, context);
  }
  return bundle;
}

// ---------- Part 3: class templates ----------

function ensureClassTemplateSemantics(template) {
  const label = `class template ${template.template_id}`;
  const metrics = new Set();
  for (const expected of template.expected_signals) {
    assert(!metrics.has(expected.metric), `${label} lists metric ${expected.metric} twice.`);
    metrics.add(expected.metric);
    if (expected.quantity_kind !== undefined) {
      const kinds = unitKinds.get(expected.unit.unit_code);
      assert(kinds, `${label} names unit ${expected.unit.unit_code}, which the draft unit registry does not hold.`);
      assert(kinds.has(expected.quantity_kind), `${label} names unit ${expected.unit.unit_code} for ${expected.metric}, which is not a unit of ${expected.quantity_kind}.`);
    }
  }
  for (const expected of template.expected_relationships || []) {
    assert(canonicalRelationships.has(expected.relationship_type), `${label} names relationship ${expected.relationship_type}, which is not a canonical term of the relationship registry.`);
  }
}

// What an Asset has and lacks against the template of its class. A gap is reported and is never an error.
// A Signal that uses a metric of the template with another quantity kind or value kind is an error.
function reportAgainstTemplate(template, asset, bundle) {
  const label = `asset ${asset.asset_id}`;
  assert(asset.asset_class_ref === template.asset_class_ref, `${label} is not of the class of ${template.template_id}.`);
  const own = bundle.signals.filter((signal) => signal.subject_ref === asset.asset_id);
  const byMetric = new Map(template.expected_signals.map((expected) => [expected.metric, expected]));
  for (const signal of own) {
    const expected = byMetric.get(signal.metric);
    if (!expected) continue;
    assert(
      signal.signal_context.value_kind === expected.value_kind,
      `${label} has signal ${signal.metric} with value kind ${signal.signal_context.value_kind}; the template of its class says ${expected.value_kind}.`
    );
    assert(
      signal.quantity_kind === expected.quantity_kind,
      `${label} has signal ${signal.metric} with quantity kind ${signal.quantity_kind}; the template of its class says ${expected.quantity_kind}.`
    );
  }
  const classOf = new Map(bundle.assets.map((candidate) => [candidate.asset_id, candidate.asset_class_ref]));
  const relationshipPresent = (expected) =>
    bundle.relationships.some((relationship) => {
      const ownEnd = expected.template_class_end === "from" ? relationship.from_ref : relationship.to_ref;
      const otherEnd = expected.template_class_end === "from" ? relationship.to_ref : relationship.from_ref;
      return relationship.relationship_type === expected.relationship_type && ownEnd === asset.asset_id && classOf.get(otherEnd) === expected.other_class_ref;
    });
  return {
    subject_ref: asset.asset_id,
    template_ref: template.template_id,
    expected_signals_absent: template.expected_signals
      .filter((expected) => expected.expectation === "expected" && !own.some((signal) => signal.metric === expected.metric))
      .map((expected) => expected.metric),
    signals_outside_the_template: own.filter((signal) => !byMetric.has(signal.metric)).map((signal) => signal.metric),
    expected_relationships_absent: (template.expected_relationships || [])
      .filter((expected) => expected.expectation === "expected" && !relationshipPresent(expected))
      .map((expected) => expected.relationship_type)
  };
}

function validateClassTemplateBundle(relativePath) {
  const bundle = readJson(relativePath);
  for (const assetClass of bundle.asset_classes) checkSchema("asset-class.json", assetClass, `asset class ${assetClass.class_id}`);
  for (const asset of bundle.assets) checkSchema("asset.json", asset, `asset ${asset.asset_id}`);
  for (const signal of bundle.signals) checkSchema("signal.json", signal, `signal ${signal.signal_id}`);
  for (const relationship of bundle.relationships) checkSchema("relationship.json", relationship, `relationship ${relationship.relationship_id}`);
  const template = bundle.class_template;
  checkSchema("asset-class-template.json", template, `class template ${template.template_id}`);
  ensureClassTemplateSemantics(template);
  const classes = new Set(bundle.asset_classes.map((assetClass) => assetClass.class_id));
  assert(classes.has(template.asset_class_ref), `class template ${template.template_id} is for a class that is not supplied.`);
  for (const expected of template.expected_relationships || []) {
    assert(classes.has(expected.other_class_ref), `class template ${template.template_id} expects a relationship to a class that is not supplied.`);
  }
  const subject = bundle.assets.find((asset) => asset.asset_id === bundle.expected_report.subject_ref);
  assert(subject, "the expected report names an asset that is not supplied.");
  const report = reportAgainstTemplate(template, subject, bundle);
  assert(
    JSON.stringify(report) === JSON.stringify(bundle.expected_report),
    `the report against the template is ${JSON.stringify(report)} and the fixture expects ${JSON.stringify(bundle.expected_report)}.`
  );
  return report;
}

// ---------- Run ----------

const results = [];
let failed = false;

function expectValid(description, check, fileName) {
  try {
    check(`${fixtureRoot}/valid/${fileName}`);
    results.push(`RFC-0004 draft: ${description}`);
  } catch (error) {
    failed = true;
    console.error(`FAILED: ${description}\n  valid/${fileName}\n  ${error.message}`);
  }
}

function expectInvalid(description, check, fileName, expectedFragment) {
  try {
    check(`${fixtureRoot}/invalid/${fileName}`);
  } catch (error) {
    if (error.message.includes(expectedFragment)) {
      results.push(`RFC-0004 draft: ${description}`);
    } else {
      failed = true;
      console.error(`FAILED: ${description}\n  invalid/${fileName} was rejected for another reason than "${expectedFragment}":\n  ${error.message}`);
    }
    return;
  }
  failed = true;
  console.error(`FAILED: ${description}\n  invalid/${fileName} unexpectedly passed.`);
}

const history = validateOriginFreeHistoryRelease;
expectValid(
  "an origin-free release carries an alarm, a failure, the work done and its outcome for a motor, tied by one episode",
  history,
  "origin-free-history-release-motor-bearing-failure-and-repair.json"
);
expectInvalid("an origin-free alarm has no place for who acknowledged it", history, "origin-free-history-alarm-with-acknowledging-operator.json", "must NOT have additional properties");
expectInvalid("origin-free work has no place for who did it", history, "origin-free-history-work-names-who-did-it.json", "must NOT have additional properties");
expectInvalid("origin-free work has no place for a work request", history, "origin-free-history-work-carries-a-work-request.json", "must NOT have additional properties");
expectInvalid("an origin-free outcome is a governed code and not a sentence", history, "origin-free-history-outcome-described-in-a-sentence.json", "must match pattern");
expectInvalid("an origin-free failure has no place for a production loss", history, "origin-free-history-failure-states-a-production-loss.json", "must NOT have additional properties");
expectInvalid("a failure of an asset outside the release is rejected", history, "origin-free-history-failure-of-an-asset-outside-the-release.json", "is about an asset that is not in the release");
expectInvalid("work that answers a record outside the release is rejected", history, "origin-free-history-work-answers-a-record-outside-the-release.json", "which is not in the release");
expectInvalid("an alarm that keeps a transport time of its source is rejected", history, "origin-free-history-alarm-keeps-a-transport-time.json", "keeps a transport time of its source");
expectInvalid("work released inside the holding window is rejected", history, "origin-free-history-work-inside-the-holding-window.json", "is released inside the holding window");
expectInvalid("a record that names another release is rejected", history, "origin-free-history-record-of-another-release.json", "names a release other than the one it is in");

const episodes = validateEpisodeBundle;
expectValid("an episode ties a signal, two alarms, a failure, the work done and its outcome across a motor and the pump it drives", episodes, "episode-bundle-motor-bearing-failure-and-repair.json");
expectValid("an episode whose outcome is not yet known says so and names no outcome", episodes, "episode-bundle-work-done-outcome-not-yet-known.json");
expectInvalid("an episode that ends before it starts is rejected", episodes, "episode-bundle-ends-before-it-starts.json", "ends before it starts");
expectInvalid("a member that lies outside the two ends is rejected", episodes, "episode-bundle-work-done-after-the-end.json", "which lies outside its two ends");
expectInvalid("a member of an asset that is neither the subject nor a related asset is rejected", episodes, "episode-bundle-alarm-of-an-unrelated-asset.json", "neither its subject nor a related asset");
expectInvalid("a member that is not supplied is rejected", episodes, "episode-bundle-member-not-in-the-bundle.json", "which is not supplied");
expectInvalid("an episode that says its outcome is known names the outcome", episodes, "episode-bundle-outcome-known-without-an-outcome.json", "must have required property 'outcome_ref'");
expectInvalid("an outcome of work outside the episode is rejected", episodes, "episode-bundle-outcome-of-work-outside-the-episode.json", "an outcome of work that is not a member");
expectInvalid("complete membership that omits an alarm in the window is rejected", episodes, "episode-bundle-complete-membership-omits-an-alarm.json", "states complete membership and omits");
expectInvalid("a related asset with no relationship to the subject is rejected", episodes, "episode-bundle-related-asset-without-a-relationship.json", "no relationship joins it to the subject");

const templates = validateClassTemplateBundle;
expectValid("a class template for a pump class is checked, and a pump of the class is reported with one expected signal absent", templates, "class-template-bundle-centrifugal-pump-with-one-gap.json");
expectInvalid("a template unit that is not a unit of the quantity kind is rejected", templates, "class-template-bundle-unit-not-of-the-quantity-kind.json", "which is not a unit of pressure");
expectInvalid("a template that lists a metric twice is rejected", templates, "class-template-bundle-metric-listed-twice.json", "twice");
expectInvalid("a template that gives a state signal a quantity kind and unit is rejected", templates, "class-template-bundle-state-signal-with-a-unit.json", "does not match asset-class-template.json");
expectInvalid("a signal that uses a template metric with another quantity kind is rejected", templates, "class-template-bundle-signal-of-another-quantity-kind.json", "the template of its class says pressure");
expectInvalid("a template for a class that is not supplied is rejected", templates, "class-template-bundle-template-for-a-class-not-supplied.json", "is for a class that is not supplied");
expectInvalid("an expected signal that is absent is reported and cannot be left out of the report", templates, "class-template-bundle-gap-not-reported.json", "and the fixture expects");

// Every fixture file is named above, so that a fixture cannot sit in the directory unchecked.
const source = fs.readFileSync(path.join(rootDir, "conformance/draft/rfc-0004/validate-draft.mjs"), "utf8");
for (const kind of ["valid", "invalid"]) {
  for (const name of jsonNames(path.join(rootDir, fixtureRoot, kind))) {
    if (!source.includes(`"${name}"`)) {
      failed = true;
      console.error(`FAILED: fixture ${kind}/${name} is not checked by this harness.`);
    }
  }
}

if (failed) {
  console.error("SSOM RFC-0004 draft validation failed.");
  process.exit(1);
}

console.log(`SSOM RFC-0004 draft validation passed (${rfc0004Names.length} draft schemas, ${results.length} results):`);
for (const result of results) console.log(`- ${result}`);
