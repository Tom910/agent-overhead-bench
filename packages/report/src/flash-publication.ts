import { ConfigError } from "@aob/contracts";
import { existsSync, lstatSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { CurrentCampaign } from "./current-campaign.js";
import { snapshotHash, snapshotJson } from "./current-1017-snapshot.js";
import { FLASH_DATASET, readFlashFile } from "./flash-snapshot.js";
import { MODEL_1214, REFERENCE_1214_BOOK } from "./reference-pricing.js";
import { buildPublishedReport, renderPublishedReport, reportOverviewRows } from "./report-document.js";
import { renderAnalysisHtml, renderAnalysisMarkdown } from "./analysis-render.js";
import { CONFIDENCE_METHOD, pairwiseConfidence } from "./comparison-confidence.js";
import { buildDecisionSiteData } from "./validated-campaign-registry.js";

const history = "https://github.com/Tom910/agent-overhead-bench/tree/main/evidence/linux-results-2026-10-24";
const schedule = "Four CLIs each ran eight tasks twice on one Linux host. Runs overlapped, so host load and provider cache state varied.";
const limits = "Time outside model calls includes CLI work and tools. Partial tool visibility prevents a clean split. The sample contains eight distinct tasks.";
const scope = "Claude Code ran separately with web search disabled. It passed three tasks before the credit guard stopped the fourth. We excluded this incomplete series.";
const bootstrap = "Four setup attempts ended before inference during runner setup, version checks, entrypoint setup and Hermes home permission checks. They have no task grade.";
const page = "https://tom910.github.io/agent-overhead-bench/";

export function flashViews(c: CurrentCampaign) {
  if (c.dataset !== FLASH_DATASET) throw new ConfigError("Invalid Flash report source");
  const { analysis, diagnostics, publication } = c, attempts = analysis.attempts;
  const total = diagnostics.collection.known_reference_usd;
  if (total === null || diagnostics.collection.missing_cost_count !== 0) throw new ConfigError("Incomplete 1214 cost");
  const passed = attempts.filter(a => a.outcome === "completed").length;
  const title = "DeepSeek V4.1 Flash 1214 · 64 runs";
  const description = "Compare native pass rates, time and reference cost for Pi, Codex, Hermes and Oh My Pi on the same eight coding tasks.";
  const report = buildPublishedReport([c], { exported: publication.exported, sourceBindings: {
    "summary.json": String(publication.artifacts["summary.json"]), "analysis.json": c.analysis_sha256,
  }, context: { description, reportData: "data/report.json", source: "data/summary.json", readme: "data/README.md",
    summaryLabel: "Run and verifier hashes", noticeHtml: `<p>${schedule} ${scope} <a href="${history}">October results</a></p>`,
    limitsHtml: limits, limitsAuditHtml: bootstrap, auditHtml: "" } });
  const presentation = { overviews: reportOverviewRows(report) };
  const rows = report.panels[0]!.views[0]!.rows;
  const table = ["| CLI | Native passes | Pass rate | Mean cost per task | Median time | Median cache rate |",
    "| --- | ---: | ---: | ---: | ---: | ---: |", ...rows.map(r =>
      `| ${r.label} | ${r.passes}/${r.selected} | ${r.display.pass} | ${r.display.cost} | ${(r.time.median! / 60000).toFixed(1)} min | ${r.display.cache} |`)].join("\n");
  const intro = `## ${title}

[Explore the interactive results](${page}) · [October snapshot](${history})

Collection is complete for the four-CLI comparison on \`${MODEL_1214}\` (64/64 attempts).

${schedule} The verifier recorded ${passed} passes and ${attempts.length - passed} failures. ${scope}

${table}

Reference cost for the 64 runs was **$${total.toFixed(3)}**. This estimate is not actual billing. Provider prices vary by UTC window. Each column has its own baseline in the interactive comparison. The table includes failed runs. ${limits}`;
  const readme = `# Agent Overhead Bench

${intro}

## Collection notes

Model \`${MODEL_1214}\` via OpenRouter with DeepSeek as the only provider. The price book is \`${REFERENCE_1214_BOOK}\`. Each CLI started with cattrs. The remaining tasks used a shared seeded order within each repetition. This descriptive snapshot cannot isolate the effect of the CLI from cache and scheduling effects.

${bootstrap}

The reviewed DeepSWE adapter preserves the upstream swe-bench-ultra lineage. The [summary](summary.json) records the review flags, upstream revision, base revisions, verifier and agent image digests, native rewards and evidence hashes. The [analysis](analysis.json) contains sanitized measurements. The [report](report.json) supplies the interactive views. Run \`npm run report:build\` and \`npm run report:check\` from the repository root.
`;
  const site = renderPublishedReport(report);
  const details = renderAnalysisHtml(analysis, presentation);
  const outputs = new Map<string, string>([
    ["index.html", renderPublishedReport(report, { downloadPrefix: "" })],
    ["report.json", snapshotJson(report)], ["README.md", readme],
    ["analysis.html", details], ["report.html", details],
    ["analysis.md", renderAnalysisMarkdown(analysis, presentation)],
    ["diagnostics.json", snapshotJson(diagnostics)], ["decision-cards.json", snapshotJson(buildDecisionSiteData([c]))],
    ["comparison.json", snapshotJson({ schema_version: 1, dataset: c.dataset, analysis_sha256: c.analysis_sha256,
      method: CONFIDENCE_METHOD, pairwise: pairwiseConfidence(attempts), ...c.evidence })],
  ]);
  const artifacts = { ...publication.artifacts, ...Object.fromEntries([...outputs].map(([name, bytes]) => [name, snapshotHash(bytes)])) };
  outputs.set("provenance.json", snapshotJson({ dataset: c.dataset, official_release: false, exported: publication.exported,
    artifacts, site_index_sha256: snapshotHash(site) }));
  return { report, outputs, site, intro };
}

export function publishFlash(root: string, c: CurrentCampaign, check: boolean) {
  const dir = join(root, "evidence", c.dataset);
  const { outputs, site, intro } = flashViews(c);
  const start = "<!-- CURRENT-CAMPAIGN:START -->", end = "<!-- CURRENT-CAMPAIGN:END -->";
  const path = join(root, "README.md"), source = readFileSync(path, "utf8");
  if (source.split(start).length !== 2 || source.split(end).length !== 2 || source.indexOf(start) >= source.indexOf(end)) {
    throw new ConfigError("Expected one ordered pair of README markers");
  }
  const block = `${start}\n${intro}\n\n[Evidence and reproduction](evidence/${c.dataset}/README.md) · [Detailed analysis](evidence/${c.dataset}/analysis.md) · [September mixed-host snapshot](evidence/nonclaude-results-2026-09-14/README.md)\n${end}`;
  function emit(file: string, data: string) {
    if (existsSync(file) && !lstatSync(file).isFile()) throw new ConfigError("Unexpected report target " + file);
    if (check) {
      if (!existsSync(file) || readFileSync(file, "utf8") !== data) throw new ConfigError("Stale result " + file);
    } else writeFileSync(file, data);
  }
  for (const [name, data] of outputs) emit(join(dir, name), data);
  if (!check) mkdirSync(join(root, "site"), { recursive: true });
  emit(join(root, "site/index.html"), site);
  emit(path, source.slice(0, source.indexOf(start)) + block + source.slice(source.indexOf(end) + end.length));
}

/** Verify each saved download against regenerated bytes before copying any file. */
export function flashBundle(root: string, c: CurrentCampaign) {
  const dir = join(root, "evidence", c.dataset);
  const views = flashViews(c);
  for (const [name, data] of views.outputs) {
    if (readFlashFile(dir, name).toString() !== data) throw new ConfigError("Stale Flash download " + name);
  }
  for (const name of ["analysis.json", "summary.json"]) {
    const bytes = readFlashFile(dir, name);
    if (snapshotHash(bytes) !== c.publication.artifacts[name]) throw new ConfigError("Flash source changed");
    views.outputs.set(name, bytes.toString());
  }
  return views;
}
