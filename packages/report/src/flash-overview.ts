import { readFileSync } from "node:fs";
import { ConfigError } from "@aob/contracts";
import type { AnalysisExport } from "./analysis.js";
import type { buildSiteData } from "./results-site.js";

type Views = ReturnType<typeof buildSiteData>["views"];

// Project existing validated report views. Reconcile the cost components
// against the report instead of deriving a separate total for the browser.
export function overviewSeries(
  views: Views,
  data: AnalysisExport,
  rates: { input: number; cached_input: number; output: number },
) {
  return views[0]!.rows.map((agent) => {
    const runs = data.attempts.filter((a) => a.harness === agent.harness);
    const entries = views.map((view) => {
      const row = view.rows.find((a) => a.harness === agent.harness);
      const attempts = runs.filter((a) => !view.task || a.task === view.task);
      if (
        !row ||
        !row.meanTimes ||
        row.time.median == null ||
        row.cost.value == null ||
        attempts.length !== row.selected
      )
        throw new ConfigError("Incomplete overview for " + agent.harness);
      let uncached = 0,
        cached = 0,
        output = 0,
        requests = 0;
      for (const { request_summary: s } of attempts) {
        if (s.cumulative_input == null || s.cumulative_cached_input == null || s.cumulative_output == null)
          throw new ConfigError("Missing usage for " + agent.harness);
        uncached += s.cumulative_input - s.cumulative_cached_input;
        cached += s.cumulative_cached_input;
        output += s.cumulative_output;
        requests += s.n_success;
      }
      const split = [uncached * rates.input, cached * rates.cached_input, output * rates.output].map(
        (cost) => cost / row.selected,
      );
      if (Math.abs(split.reduce((a, b) => a + b, 0) - row.cost.value) > 1e-9)
        throw new ConfigError("Reference costs differ for " + agent.harness);
      return {
        task: view.task,
        rate: row.pass_rate,
        passed: row.passes,
        n: row.selected,
        requests,
        cost: row.cost.value,
        split,
        time: row.time.median / 60000,
        cache: row.cache.value,
        input: row.input.value,
        output: row.output.value,
        mean: row.meanTimes,
        total: row.benchmark.value,
      };
    });
    return { id: agent.harness, version: agent.version, entries };
  });
}

import type { PublishedReport } from "./report-document.js";
import type { pairwiseConfidence } from "./comparison-confidence.js";
import { snapshotHash } from "./current-1017-snapshot.js";

const archives = [
  ["10-24", "4e19f8c042e0cf4eccaea847b222131079b425fe0d29a382b8cf03e4170c0bd6"],
  ["12-14", "d7795f912deb76e1dadc12bceea9fda2f9f8faf115ebfd0e8f0289e4484a348d"],
] as const;

function requestTrace(a: AnalysisExport["attempts"][number]) {
  if (!a.timing || !a.requests.length) throw new ConfigError("Missing timeline");
  return {
    pass: a.outcome === "completed",
    ms: a.timing.end_to_end,
    start: a.timing.startup,
    requests: a.requests.map((r) => [
      r.t_start_ms,
      r.t_end_ms,
      r.wait_ms,
      r.input_tokens,
      r.cached_input_tokens,
      r.output_tokens,
      r.cost_usd,
      r.status,
    ]),
  };
}

export function renderFlashOverview(
  series: ReturnType<typeof overviewSeries>,
  attempts: AnalysisExport["attempts"],
  pairs: ReturnType<typeof pairwiseConfidence>,
  report: PublishedReport,
) {
  const traces: Record<string, ReturnType<typeof requestTrace>> = {};
  for (const a of attempts) {
    const j = series.find((s) => s.id === a.harness)?.entries.findIndex((e) => e.task === a.task);
    const key = [a.harness, j, a.rep].join("/");
    if (!j || j < 1 || traces[key] || ![0, 1].includes(a.rep)) throw new ConfigError("Invalid timeline slot");
    traces[key] = requestTrace(a);
  }
  if (Object.keys(traces).length !== 80) throw new ConfigError("Incomplete timeline collection");
  const previous = archives.map(([date, hash]) => {
    const bytes = readFileSync(
      new URL("../../../evidence/linux-results-2026-" + date + "/report.json", import.meta.url),
    );
    if (snapshotHash(bytes) !== "sha256:" + hash) throw new ConfigError("Historical report changed: " + date);
    return JSON.parse(bytes.toString()) as PublishedReport;
  });
  const history = [...previous, report].map((p) =>
    p.panels
      .flatMap((panel) => panel.views[0]!.rows)
      .filter((r) => series.some((a) => a.id === r.harness))
      .map((r) => [r.harness, r.version, r.passes, r.selected, r.cost.value, r.time.median! / 60000]),
  );
  const template = readFileSync(new URL("./flash-overview.html", import.meta.url), "utf8");
  const rows = series.map((a) => {
    const row = a.entries[0]!;
    return `<tr><th>${a.id}</th><td>${row.passed}/${row.n}</td><td>$${row.cost.toFixed(3)}</td><td>${row.time.toFixed(1)} min</td></tr>`;
  });
  return template
    .replace(/LOGO:([a-z]+[.][a-z]+)/g, (_, domain: string) => {
      const logo = readFileSync(new URL(`./logos/${domain}.png`, import.meta.url));
      return "data:image/png;base64," + logo.toString("base64");
    })
    .replace("STATIC_ROWS", () => rows.join(""))
    .replace("EXPLORER_DATA", () => JSON.stringify({ traces, history, pairs }).replaceAll("<", "\\u003c"))
    .replace("DATA_HERE", () => JSON.stringify(series).replaceAll("<", "\\u003c"));
}
