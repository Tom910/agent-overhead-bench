# Agent Overhead Bench

## DeepSeek V4.1 Flash 1214 · 80 runs

[Explore the interactive results](https://tom910.github.io/agent-overhead-bench/) · [October snapshot](https://github.com/Tom910/agent-overhead-bench/tree/main/evidence/linux-results-2026-10-24)

Collection is complete for the four-CLI comparison on `deepseek/deepseek-v4.1-flash-1214` (64/64 attempts).

Each CLI ran eight tasks twice on one Linux host. All successful model requests specified high effort. Codex ran in the original batch. Pi, Hermes and OMP ran together in a later batch with effort fixed by the proxy. Host load and cache state varied. The verifier recorded 50 passes and 14 failures.

| CLI | Native passes | Pass rate | Mean cost per task | Median time | Median cache rate |
| --- | ---: | ---: | ---: | ---: | ---: |
| codex @ codex-cli 0.177.4 | 14/16 | 87.5% | $0.256 | 10.0 min | 95.6% |
| hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 | 12/16 | 75.0% | $0.052 | 4.8 min | 96.6% |
| omp @ omp/19.6.1 | 11/16 | 68.8% | $0.060 | 5.1 min | 98.1% |
| pi @ 1.10.0 | 13/16 | 81.3% | $0.055 | 5.2 min | 97.9% |

Reference cost for the 64 runs was **$6.772**. This estimate is not actual billing. Provider prices vary by UTC window. The full explorer includes a baseline for each metric. The table includes failed runs. Time outside model calls includes CLI work and tools. Partial tool visibility prevents a clean split. The sample contains eight distinct tasks.

### Claude Code · separate series

Claude Code ran alone between the two batches, with web search disabled. Its results are separate from the four-CLI comparison. The 16 graded runs had a total reference cost of **$1.130**. The credit guard stopped the first Ink attempt before grading. Its replacement is included. The incomplete attempt is outside the total.

| CLI | Native passes | Pass rate | Mean cost per task | Median time | Median cache rate |
| --- | ---: | ---: | ---: | ---: | ---: |
| claude-code @ 2.1.347 (Claude Code) | 12/16 | 75.0% | $0.071 | 4.2 min | 94.0% |

## Collection notes

Model `deepseek/deepseek-v4.1-flash-1214` via OpenRouter with DeepSeek as the only provider. The price book is `deepseek-v41-1214-reference-2026-12-14`. Each CLI started with cattrs. The remaining tasks used a shared seeded order within each repetition. This descriptive snapshot cannot isolate the effect of the CLI from cache and scheduling effects.

Four setup attempts ended before inference during runner setup, version checks, entrypoint setup and Hermes home permission checks. Three further starts used the previous proxy and were stopped before grading. None of these starts enters the comparison.

See the [effort checks](effort.json) for the requested parameter and number of successful calls in each run. Provider reasoning work can vary.

The reviewed DeepSWE adapter preserves the upstream swe-bench-ultra lineage. The [summary](summary.json) records the review flags, upstream revision, base revisions, verifier and agent image digests, native rewards and evidence hashes. The [analysis](analysis.json) contains sanitized measurements. See the separate [Claude grades](claude-summary.json) and [Claude measurements](claude-analysis.json). The [report](report.json) supplies the interactive views. Run `npm run report:build` and `npm run report:check` from the repository root.
