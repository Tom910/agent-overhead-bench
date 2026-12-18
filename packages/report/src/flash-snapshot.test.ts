import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { expect, it } from "vitest";
import { checkFlashSlots, FLASH_DATASET } from "./flash-snapshot.js";
import { referenceBookForAttempts, MODEL_1214, REFERENCE_1214_BOOK, referencePricing } from "./reference-pricing.js";
import { loadValidatedCurrentCampaign } from "./current-campaign.js";
import { loadPublishedReport } from "./current-report.js";
import { replayAnalysis } from "./analysis-replay.js";

const source = new URL(`../../../evidence/${FLASH_DATASET}/`, import.meta.url);
const read = (name: string) => JSON.parse(readFileSync(new URL(name, source), "utf8"));
it("reconciles all native rewards, request counts and exact prices", () => {
  const analysis = replayAnalysis(read("analysis.json"));
  const group = checkFlashSlots(analysis, read("summary.json"));
  expect(group.reference_book).toBe(REFERENCE_1214_BOOK);
  expect(analysis.attempts.filter(a => a.outcome === "completed")).toHaveLength(50);
  expect(analysis.attempts.reduce((sum,a) => sum + a.cost_usd!, 0)).toBeCloseTo(6.772022304, 8);
  expect(referencePricing(MODEL_1214 + ":free")).toBeNull();
  expect(() => referenceBookForAttempts(analysis.attempts, { ...group.rates!, input: 0 })).toThrow(/1214/);
});
it.each(["missing", "reward", "cost", "requests", "review", "hash", "image"])("rejects changed %s", change => {
  const summary = read("summary.json"), first = summary.slots[0];
  if (change === "missing") summary.slots.pop();
  if (change === "reward") first.reward = 1 - first.reward;
  if (change === "cost") first.cost += 0.01;
  if (change === "requests") first.requests++;
  if (change === "review") summary.lineage.review.maintainer_signed_off = false;
  if (change === "hash") first.events_sha256 = first.run_sha256;
  if (change === "image") first.agent_image = first.verifier;
  expect(() => checkFlashSlots(replayAnalysis(read("analysis.json")), summary)).toThrow(/1214/);
});
it("rejects stale views and changes to the approved raw inputs", () => {
  const root = mkdtempSync(join(tmpdir(), "aob-flash-")), dir = join(root, "evidence", FLASH_DATASET);
  try {
    cpSync(source, dir, { recursive: true });
    writeFileSync(join(root, "evidence/current-campaign.json"), JSON.stringify({
      schema_version: 3, kind: "flash-1214-descriptive-snapshot", dataset: FLASH_DATASET }));
    expect(loadValidatedCurrentCampaign(root).diagnostics.collection.selected_count).toBe(64);
    expect(loadPublishedReport(root).panels[0]!.views[0]!.rows).toHaveLength(4);
    writeFileSync(join(dir, "report.json"), "{}");
    expect(() => loadPublishedReport(root)).toThrow(/Stale/);
    writeFileSync(join(dir, "analysis.json"), "{}");
    expect(() => loadValidatedCurrentCampaign(root, "derive")).toThrow(/hash/);
  } finally { rmSync(root, { recursive: true, force: true }); }
});

it("keeps Claude in a separate matched series with its own task scopes", () => {
  const primary = replayAnalysis(read("analysis.json"));
  const analysis = replayAnalysis(read("claude-analysis.json"));
  const summary = read("claude-summary.json");
  expect(checkFlashSlots(analysis, summary, primary).attempts).toHaveLength(16);
  expect(() => checkFlashSlots(analysis, summary)).toThrow(/matrix/);
  const altered = structuredClone(primary);
  altered.attempts.forEach(a => { a.verifier_image = "different"; });
  expect(() => checkFlashSlots(analysis, summary, altered)).toThrow(/verifier/);
  const report = read("report.json");
  expect(report.panels[0].views[0].rows.map((row: { harness: string }) => row.harness).sort())
    .toEqual(["codex", "hermes", "omp", "pi"]);
  expect(report.context.noticeHtml.match(/data-separate-scope=/g)).toHaveLength(9);
  expect(report.context.noticeHtml).toContain("Claude Code 2.1.347");
});

it("requires high effort bound to every selected run and successful request", async () => {
  const {checkEffort} = await import("./flash-snapshot.js");
  const attempts = ["analysis.json", "claude-analysis.json"].flatMap(name => replayAnalysis(read(name)).attempts);
  const records = read("effort.json");
  checkEffort(records, attempts);
  for (const field of ["effort","successful_requests","parameter","events_sha256"]) {
    const altered = structuredClone(records);
    altered[attempts[0]!.run_id][field] = null;
    expect(() => checkEffort(altered,attempts)).toThrow(/effort/);
  }
});

it("keeps the detailed explorer and reconciled dashboard available offline", async () => {
  const {flashViews} = await import("./flash-publication.js");
  const root = new URL("../../../", import.meta.url);
  const {site,outputs} = flashViews(loadValidatedCurrentCampaign(decodeURIComponent(root.pathname)));
  expect(site).toContain("Versions and usage");
  expect(site).toContain("explorer.html");
  expect(site).not.toContain("DATA_HERE");
  expect(site).not.toContain("STATIC_ROWS");
  expect(site).not.toContain("LOGO:");
  expect(new Set(site.match(/data:image\/png;base64,[A-Za-z0-9+/=]+/g)).size).toBe(6);
  expect(site).not.toContain("EXPLORER_DATA");
  const embedded = JSON.parse(site.match(/const dataset = (.*);/)![1]!);
  expect(Object.keys(embedded.traces)).toHaveLength(80);
  expect(embedded.history).toHaveLength(3);
  expect(embedded.pairs).toEqual(read("comparison.json").pairwise);
  expect(embedded.traces["codex/7/1"].requests).toHaveLength(347);
  const calls = Object.values(embedded.traces as Record<string, {requests: unknown[][]}>)
    .flatMap(trace => trace.requests);
  expect(calls.filter(r => r[6] !== null)).toHaveLength(4264);
  expect(outputs.get("index.html")).toContain("data-separate-scope");
});
