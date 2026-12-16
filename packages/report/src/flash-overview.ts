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

export function renderFlashOverview(series: ReturnType<typeof overviewSeries>) {
  const template = readFileSync(new URL("./flash-overview.html", import.meta.url), "utf8");
  const rows = series.map((a) => {
    const row = a.entries[0]!;
    return `<tr><th>${a.id}</th><td>${row.passed}/${row.n}</td><td>$${row.cost.toFixed(3)}</td><td>${row.time.toFixed(1)} min</td></tr>`;
  });
  return template
    .replace("STATIC_ROWS", () => rows.join(""))
    .replace("DATA_HERE", () => JSON.stringify(series).replaceAll("<", "\\u003c"));
}
