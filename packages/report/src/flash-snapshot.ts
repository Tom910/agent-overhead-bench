import { ConfigError } from "@aob/contracts";
import { lstatSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { replayAnalysis } from "./analysis-replay.js";
import type { AnalysisExport } from "./analysis.js";
import { buildCollectionLedger } from "./collection-ledger.js";
import { comparisonGroups, referenceCost } from "./comparison-overview.js";
import { snapshotHash, snapshotJson } from "./current-1017-snapshot.js";
import type { CurrentCampaign } from "./current-campaign.js";
import { MODEL_1214, REFERENCE_1214_BOOK } from "./reference-pricing.js";
import { buildValidityDiagnostics } from "./validity-diagnostics.js";

export const FLASH_DATASET = "linux-results-2026-12-16";
const primaryVersions = new Map([
  ["codex", "codex-cli 0.177.4"], ["pi", "1.10.0"], ["omp", "omp/19.6.1"],
  ["hermes", "Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077"],
]);
const claudeVersions = new Map([["claude-code", "2.1.347 (Claude Code)"]]);
const approved = {
  "analysis.json": "sha256:3bdf80a7141d33ba079299ce0234c57f7986631f11017665a8ff10c6628a6e0e",
  "summary.json": "sha256:47935721c392113568c507e700274305e62dc828225ce543bd1fc0632e9e60dd",
  "claude-analysis.json": "sha256:c97bb6bda63336bbaaee13f279668a12165c2a90da54a6f617ab68801c23598d",
  "claude-summary.json": "sha256:b6021a9f83b78eb11cc07fb1e8a2f1a21cedeecf18312a857c365454c52a51db",
  "effort.json": "sha256:4272abf85355006ed71ed0ef469caffc6cbc044797464cea17f373977d193cb3"
};
type Slot = { run_id: string; harness: string; version: string; task: string; rep: number; outcome: string;
  run_sha256: string; events_sha256: string; native_sha256: string; reward: number; requests: number;
  verifier: string; agent_image: string; base: string; cost: number; host: string; price_book: string };
type Summary = { selected_slots: number; expected_slots: number; slots: Slot[]; as_of: string; official_release: boolean; model: string; regime: string; price_book: string;
  lineage: { manifest_sha256: string; repository: string; revision: string; source_adapter: string; source_dataset: string;
    review: { source_reviewed: boolean; reference_results_verified: boolean; maintainer_signed_off: boolean;
      calibration_complete: boolean; reviewed_task_ids: string[] } } };

function check(condition: unknown, message: string): asserts condition {
  if (!condition) throw new ConfigError("Flash 1214 snapshot: " + message);
}
export function checkFlashSlots(data: AnalysisExport, summary: Summary, primary?: AnalysisExport) {
  const versions = primary ? claudeVersions : primaryVersions;
  const configuration = primary ? "claude-code-no-web-search" : null;
  const count = versions.size * 8 * 2;
  const { lineage, slots } = summary, review = lineage.review;
  check(summary.official_release === false && summary.model === MODEL_1214 && summary.regime === "extended" &&
    summary.price_book === REFERENCE_1214_BOOK && Number.isFinite(Date.parse(summary.as_of)), "scope differs");
  check(lineage.source_adapter === "deepswe" && lineage.source_dataset === "swe-bench-ultra" &&
    lineage.manifest_sha256 === "sha256:4ba4943022740479afb1479980c84fe943af232cc1788c95bb0864e47aefbc6b" &&
    review.source_reviewed && review.reference_results_verified && review.maintainer_signed_off && review.calibration_complete,
    "source qualification missing");
  const groups = comparisonGroups(data), group = groups[0];
  check(groups.length === 1 && group?.rates && group.reference_book === REFERENCE_1214_BOOK, "mixed population or reference price");
  const byId = new Map(slots.map(s => [s.run_id, s]));
  const pending = new Set(review.reviewed_task_ids.flatMap(task =>
    [...versions.keys()].flatMap(tool => [0, 1].map(rep => JSON.stringify([task, tool, rep])))));
  check(summary.expected_slots === count && summary.selected_slots === slots.length && pending.size === count && byId.size === count && slots.length === count && data.attempts.length === count, "incomplete matrix");
  const tasks = new Map<string, string>(), images = new Map<string, string>();
  for (const a of data.attempts) {
    const s = byId.get(a.run_id);
    check(s && pending.delete(JSON.stringify([a.task, a.harness, a.rep])) && a.harness === s.harness &&
      a.version === versions.get(a.harness) && a.version === s.version && a.task === s.task && a.rep === s.rep, "slot mismatch");
    check(a.condition === "pinned" && a.host.os === "linux" && a.host.os === s.host && a.model === MODEL_1214 &&
      a.price_book === summary.price_book && s.price_book === a.price_book && a.configuration === configuration &&
      a.regime === summary.regime && a.routing?.only_provider === "deepseek" && a.routing.allow_fallbacks === false &&
      a.source.repository === lineage.repository && a.source.revision === lineage.revision, "run conditions differ");
    check(s.run_sha256 === a.hashes.run && s.events_sha256 === a.hashes.events && s.verifier === a.verifier_image &&
      s.base === a.task_base_revision && s.outcome === a.outcome && /^sha256:[a-f0-9]{64}$/.test(s.native_sha256) &&
      ((s.reward === 1 && a.outcome === "completed") || (s.reward === 0 && a.outcome === "verify_error")), "native grade binding differs");
    if (primary) {
      const reference = primary.attempts.find(other => other.task === a.task && other.rep === a.rep);
      check(reference && reference.task_base_revision === a.task_base_revision && reference.verifier_image === a.verifier_image &&
        reference.source.revision === a.source.revision && reference.source.repository === a.source.repository,
        "separate series has a different task or verifier");
    }
    const task = JSON.stringify([s.base, s.verifier]), key = JSON.stringify([a.harness, a.task]);
    check((tasks.get(a.task) ?? task) === task && (images.get(key) ?? s.agent_image) === s.agent_image, "image or revision drift");
    tasks.set(a.task, task);
    images.set(key, s.agent_image);
    const cost = referenceCost(a, group.rates);
    check(a.timing && cost !== null && a.cost_usd !== null && Math.abs(cost - s.cost) < 1e-9 &&
      Math.abs(cost - a.cost_usd) < 1e-9 && s.requests === a.request_summary.n_success, "cost, requests or timing differ");
  }
  return group;
}

export function checkEffort(records: Record<string, {effort:string; parameter:string; successful_requests:number;
    upstream_sha256:string;events_sha256:string;reasoning_output:number}>, attempts: AnalysisExport["attempts"]) {
  check(Object.keys(records).length === attempts.length, "effort record count differs");
  for (const a of attempts) {
    const entry = records[a.run_id];
    const key = a.harness === "codex" ? "reasoning.effort" : a.harness === "claude-code" ? "output_config.effort" : "reasoning_effort";
    check(entry?.effort === "high" && entry.parameter === key && entry.events_sha256 === a.hashes.events &&
      /^sha256:[a-f0-9]{64}$/.test(entry.upstream_sha256) && entry.successful_requests === a.request_summary.n_success &&
      entry.successful_requests > 0 && Number.isSafeInteger(entry.reasoning_output) && entry.reasoning_output >= 0 &&
      entry.reasoning_output <= (a.request_summary.cumulative_output ?? -1), "effort mismatch for " + a.run_id);
  }
}

export function readFlashFile(dir: string, name: string): Buffer {
  const path = join(dir, name), stat = lstatSync(path);
  check(stat.isFile() && stat.size < 32 * 1024 * 1024, "invalid file " + name);
  return readFileSync(path);
}
export function loadFlash(root: string, pointer: Record<string, unknown>, mode: "stored" | "derive"): CurrentCampaign {
  try {
    check(pointer.schema_version === 3 && pointer.dataset === FLASH_DATASET &&
      pointer.kind === "flash-1214-descriptive-snapshot" && Object.keys(pointer).length === 3, "invalid pointer");
    const dir = join(root, "evidence", FLASH_DATASET);
    check(lstatSync(dir).isDirectory(), "invalid directory");
    function source(name: keyof typeof approved) {
      const bytes = readFlashFile(dir, name);
      check(snapshotHash(bytes) === approved[name], "source hash differs for " + name);
      return JSON.parse(bytes.toString());
    }
    const analysis = replayAnalysis(source("analysis.json")), summary: Summary = source("summary.json");
    const group = checkFlashSlots(analysis, summary), analysis_sha256 = approved["analysis.json"];
    const separate = replayAnalysis(source("claude-analysis.json"));
    const claudeSummary: Summary = source("claude-summary.json");
    checkFlashSlots(separate, claudeSummary, analysis);
    checkEffort(source("effort.json"), [...analysis.attempts,...separate.attempts]);
    const collection = buildCollectionLedger({ selected: analysis.attempts, superseded: [], interrupted: [],
      selected_dataset: FLASH_DATASET, prior_dataset: null, rates: group.rates });
    const diagnostics = buildValidityDiagnostics({ dataset: FLASH_DATASET, analysis_sha256, attempts: analysis.attempts,
      population_key: group.key, rates: group.rates, audit: null, audit_dataset: null, collection });
    if (mode === "stored") check(readFlashFile(dir, "diagnostics.json").toString() === snapshotJson(diagnostics), "stale diagnostics");
    return { dataset: FLASH_DATASET, analysis_sha256, analysis, diagnostics, groups: [group],
      evidence: { audit: null, audit_dataset: null, conditions: null, conditions_dataset: null },
      publication: { separate, exported: summary.as_of, replacementNote: "", collectionNote: "", provenance: {},
        artifacts: { ...approved }, evidenceHashes: {} } };
  } catch (error) {
    if (error instanceof ConfigError) throw error;
    throw new ConfigError("Cannot load Flash 1214 snapshot");
  }
}
