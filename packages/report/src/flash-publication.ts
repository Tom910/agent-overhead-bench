import { overviewSeries, renderFlashOverview } from "./flash-overview.js";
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
import { buildSiteData } from "./results-site.js";
import { buildDecisionSiteData } from "./validated-campaign-registry.js";

const history = "https://github.com/Tom910/agent-overhead-bench/tree/main/evidence/linux-results-2026-10-24";
const schedule = "Each CLI ran eight tasks twice on one Linux host. All successful model requests specified high effort. Codex ran in the original batch. Pi, Hermes and OMP ran together in a later batch with effort fixed by the proxy. Host load and cache state varied.";
const limits = "Time outside model calls includes CLI work and tools. Partial tool visibility prevents a clean split. The sample contains eight distinct tasks.";
const scope = "Claude Code ran alone between the two batches, with web search disabled. Its results are separate from the four-CLI comparison.";
const bootstrap = "Four setup attempts ended before inference during runner setup, version checks, entrypoint setup and Hermes home permission checks. Three further starts used the previous proxy and were stopped before grading. None of these starts enters the comparison.";
const page = "https://tom910.github.io/agent-overhead-bench/";

type SiteRow = ReturnType<typeof buildSiteData>["views"][number]["rows"][number];
function markdownTable(rows: SiteRow[]) {
  return ["| CLI | Native passes | Pass rate | Mean cost per task | Median time | Median cache rate |",
    "| --- | ---: | ---: | ---: | ---: | ---: |", ...rows.map(r =>
      `| ${r.label} | ${r.passes}/${r.selected} | ${r.display.pass} | ${r.display.cost} | ${(r.time.median! / 60000).toFixed(1)} min | ${r.display.cache} |`)].join("\n");
}

function separateCard(site: ReturnType<typeof buildSiteData>) {
  const rows = site.views.map((view, i) => {
    const r = view.rows[0]!;
    return `<dl data-separate-scope="${i}"${i ? " hidden" : ""}>
      <div><dt>Native passes</dt><dd>${r.passes}/${r.selected} · ${r.display.pass}</dd></div>
      <div><dt>Mean cost / task</dt><dd>${r.display.cost}</dd></div>
      <div><dt>Median time</dt><dd>${(r.time.median! / 60000).toFixed(1)} min</dd></div>
      <div><dt>Median cache rate</dt><dd>${r.display.cache}</dd></div>
    </dl>`;
  });
  return `<section id="separate-series" aria-labelledby="separate-heading">
    <div><h3 id="separate-heading">Claude Code 2.1.347</h3>
    <p>Separate run · Web search off · <a href="data/claude-analysis.json">Data</a> · <a href="data/claude-summary.json">Grades</a></p></div>
    ${rows.join("")}</section>`;
}

export function flashViews(c: CurrentCampaign) {
  if (c.dataset !== FLASH_DATASET) throw new ConfigError("Invalid Flash report source");
  const { analysis, diagnostics, publication } = c, attempts = analysis.attempts;
  if (!publication.separate) throw new ConfigError("Claude results missing");
  const separate = buildSiteData(publication.separate);
  const claude = separate.views[0]!.rows[0]!;
  const total = diagnostics.collection.known_reference_usd;
  if (total === null || diagnostics.collection.missing_cost_count !== 0) throw new ConfigError("Incomplete 1214 cost");
  const passed = attempts.filter(a => a.outcome === "completed").length;
  const title = "DeepSeek V4.1 Flash 1214 · 80 runs";
  const description = "Compare native pass rates, time and reference cost for Pi, Codex, Hermes and Oh My Pi on eight tasks, with separate Claude Code results.";
  const report = buildPublishedReport([c], { exported: publication.exported, sourceBindings: {
    "effort.json": String(publication.artifacts["effort.json"]),
    "claude-analysis.json": String(publication.artifacts["claude-analysis.json"]),
    "claude-summary.json": String(publication.artifacts["claude-summary.json"]),
    "summary.json": String(publication.artifacts["summary.json"]), "analysis.json": c.analysis_sha256,
  }, context: { description, reportData: "data/report.json", source: "data/summary.json", readme: "data/README.md",
    summaryLabel: "Run and verifier hashes", noticeHtml: `${separateCard(separate)}<p>${schedule} ${scope} <a href="${history}">October results</a></p>`,
    limitsHtml: limits, limitsAuditHtml: bootstrap, auditHtml: "" } });
  const presentation = { overviews: reportOverviewRows(report) };
  const rows = report.panels[0]!.views[0]!.rows;
  if (report.panels[0]!.views.some((v, i) => v.id !== separate.views[i]?.id)) {
    throw new ConfigError("Task scopes differ between series");
  }
  const intro = `## ${title}

[Explore the interactive results](${page}) · [October snapshot](${history})

Collection is complete for the four-CLI comparison on \`${MODEL_1214}\` (64/64 attempts).

${schedule} The verifier recorded ${passed} passes and ${attempts.length - passed} failures.

${markdownTable(rows)}

Reference cost for the 64 runs was **$${total.toFixed(3)}**. This estimate is not actual billing. Provider prices vary by UTC window. Each column has its own baseline in the full explorer. The table includes failed runs. ${limits}

### Claude Code · separate series

${scope} The 16 graded runs had a total reference cost of **${claude.display.benchmark}**. The credit guard stopped the first Ink attempt before grading. Its replacement is included. The incomplete attempt is outside the total.

${markdownTable([claude])}`;
  const readme = `# Agent Overhead Bench

${intro}

## Collection notes

Model \`${MODEL_1214}\` via OpenRouter with DeepSeek as the only provider. The price book is \`${REFERENCE_1214_BOOK}\`. Each CLI started with cattrs. The remaining tasks used a shared seeded order within each repetition. This descriptive snapshot cannot isolate the effect of the CLI from cache and scheduling effects.

${bootstrap}

See the [effort checks](effort.json) for the requested parameter and number of successful calls in each run. Provider reasoning work can vary.

The reviewed DeepSWE adapter preserves the upstream swe-bench-ultra lineage. The [summary](summary.json) records the review flags, upstream revision, base revisions, verifier and agent image digests, native rewards and evidence hashes. The [analysis](analysis.json) contains sanitized measurements. See the separate [Claude grades](claude-summary.json) and [Claude measurements](claude-analysis.json). The [report](report.json) supplies the interactive views. Run \`npm run report:build\` and \`npm run report:check\` from the repository root.
`;
  const rates = report.panels[0]!.rates;
  if (!rates) throw new ConfigError("Missing reference prices");
  const pairwise = pairwiseConfidence(attempts);
  const site = renderFlashOverview([
    ...overviewSeries(report.panels[0]!.views, analysis, rates),
    ...overviewSeries(separate.views, publication.separate, rates),
  ], [...attempts, ...publication.separate.attempts], pairwise, report);
  const details = renderAnalysisHtml(analysis, presentation);
  const outputs = new Map<string, string>([
    ["index.html", renderPublishedReport(report, { downloadPrefix: "" })],
    ["report.json", snapshotJson(report)], ["README.md", readme],
    ["analysis.html", details], ["report.html", details],
    ["analysis.md", renderAnalysisMarkdown(analysis, presentation)],
    ["diagnostics.json", snapshotJson(diagnostics)], ["decision-cards.json", snapshotJson(buildDecisionSiteData([c]))],
    ["comparison.json", snapshotJson({ schema_version: 1, dataset: c.dataset, analysis_sha256: c.analysis_sha256,
      method: CONFIDENCE_METHOD, pairwise, ...c.evidence })],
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
  for (const name of ["analysis.json", "summary.json", "claude-analysis.json", "claude-summary.json", "effort.json"]) {
    const bytes = readFlashFile(dir, name);
    if (snapshotHash(bytes) !== c.publication.artifacts[name]) throw new ConfigError("Flash source changed");
    views.outputs.set(name, bytes.toString());
  }
  return views;
}
