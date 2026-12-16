# Selected-attempt analysis

Selected attempts: 64. Populations: 1.

All selected outcomes. Task coverage can differ; these are descriptive summaries, not a ranking. Cost per task is the mean across repetitions, then equally averaged across tasks. Whole benchmark cost sums every selected run, including failures. Cache and tokens are medians per measured attempt. Partial costs are known lower bounds. Cost is a static estimate, not billing. Cache rate is the median attempt cached-input percentage, not a pooled token ratio. Input includes cached tokens; token counters cover successful model responses. Missing measurements are not zero.

## Comparison 1: deepseek/deepseek-v4.1-flash-1214 · linux

### At a glance

| Harness | Pass rate | Average reference cost / task | Whole benchmark cost | Cache rate | Tokens in | Tokens out | Task identities |
| --- | --- | --- | --- | --- | --- | --- | --- |
| codex @ codex-cli 0.177.4 | 87.5% · 14/16 · 100.0% of best | $0.256 · 20.3% of best (16/16 measured) | $4.101 · 20.3% of best (16/16 measured) | 95.6% · 97.4% of best (16/16 measured) | 11.23M · 21.3% of best (16/16 measured) | 141.1K · 37.0% of best (16/16 measured) | 8 |
| hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 | 75.0% · 12/16 · 85.7% of best | $0.052 · 100.0% of best (16/16 measured) | $0.832 · 100.0% of best (16/16 measured) | 96.6% · 98.5% of best (16/16 measured) | 2.39M · 100.0% of best (16/16 measured) | 52.2K · 100.0% of best (16/16 measured) | 8 |
| omp @ omp/19.6.1 | 68.8% · 11/16 · 78.6% of best | $0.060 · 87.0% of best (16/16 measured) | $0.956 · 87.0% of best (16/16 measured) | 98.1% · 100.0% of best (16/16 measured) | 3.91M · 61.2% of best (16/16 measured) | 62.4K · 83.6% of best (16/16 measured) | 8 |
| pi @ 1.10.0 | 81.3% · 13/16 · 92.9% of best | $0.055 · 94.2% of best (16/16 measured) | $0.883 · 94.2% of best (16/16 measured) | 97.9% · 99.8% of best (16/16 measured) | 2.84M · 84.3% of best (16/16 measured) | 61.5K · 84.8% of best (16/16 measured) | 8 |

All harnesses combined: $6.772 for 64 selected runs at the shared reference prices.

### Cost by task

Average across each task’s repetitions; all-repetition totals sum to the whole benchmark. ≥ marks a known lower bound where accounting is incomplete.

| Harness | Task | Runs | Average cost / task | All repetitions cost | Complete cost coverage |
| --- | --- | --- | --- | --- | --- |
| codex | cattrs-partial-structuring-recovery | 2 | $0.273 | $0.547 | 2/2 |
| codex | happy-dom-deterministic-intersectionobserver | 2 | $0.227 | $0.455 | 2/2 |
| codex | ink-grid-box-layout | 2 | $0.332 | $0.664 | 2/2 |
| codex | psd-tools-blend-range-api | 2 | $0.249 | $0.498 | 2/2 |
| codex | superjson-error-stack-serialization | 2 | $0.115 | $0.231 | 2/2 |
| codex | textual-richlog-follow-state | 2 | $0.305 | $0.610 | 2/2 |
| codex | tomlkit-toml-table-converters | 2 | $0.434 | $0.868 | 2/2 |
| codex | true-myth-iterable-collection-combinators | 2 | $0.115 | $0.230 | 2/2 |
| hermes | cattrs-partial-structuring-recovery | 2 | $0.047 | $0.095 | 2/2 |
| hermes | happy-dom-deterministic-intersectionobserver | 2 | $0.048 | $0.096 | 2/2 |
| hermes | ink-grid-box-layout | 2 | $0.060 | $0.120 | 2/2 |
| hermes | psd-tools-blend-range-api | 2 | $0.047 | $0.094 | 2/2 |
| hermes | superjson-error-stack-serialization | 2 | $0.051 | $0.102 | 2/2 |
| hermes | textual-richlog-follow-state | 2 | $0.054 | $0.107 | 2/2 |
| hermes | tomlkit-toml-table-converters | 2 | $0.055 | $0.110 | 2/2 |
| hermes | true-myth-iterable-collection-combinators | 2 | $0.054 | $0.107 | 2/2 |
| omp | cattrs-partial-structuring-recovery | 2 | $0.063 | $0.126 | 2/2 |
| omp | happy-dom-deterministic-intersectionobserver | 2 | $0.043 | $0.086 | 2/2 |
| omp | ink-grid-box-layout | 2 | $0.061 | $0.122 | 2/2 |
| omp | psd-tools-blend-range-api | 2 | $0.038 | $0.075 | 2/2 |
| omp | superjson-error-stack-serialization | 2 | $0.053 | $0.105 | 2/2 |
| omp | textual-richlog-follow-state | 2 | $0.076 | $0.151 | 2/2 |
| omp | tomlkit-toml-table-converters | 2 | $0.075 | $0.150 | 2/2 |
| omp | true-myth-iterable-collection-combinators | 2 | $0.070 | $0.140 | 2/2 |
| pi | cattrs-partial-structuring-recovery | 2 | $0.043 | $0.085 | 2/2 |
| pi | happy-dom-deterministic-intersectionobserver | 2 | $0.057 | $0.113 | 2/2 |
| pi | ink-grid-box-layout | 2 | $0.069 | $0.139 | 2/2 |
| pi | psd-tools-blend-range-api | 2 | $0.039 | $0.078 | 2/2 |
| pi | superjson-error-stack-serialization | 2 | $0.036 | $0.073 | 2/2 |
| pi | textual-richlog-follow-state | 2 | $0.060 | $0.119 | 2/2 |
| pi | tomlkit-toml-table-converters | 2 | $0.069 | $0.139 | 2/2 |
| pi | true-myth-iterable-collection-combinators | 2 | $0.068 | $0.137 | 2/2 |

Reference cost at fixed prices from deepseek-v41-1214-reference-2026-12-14: $0.15/M uncached input + $0.003/M cached input + $0.6/M output tokens. Calculated from exact request counters, averaged across repetitions per task and summed for the whole benchmark; not actual billing. Original price books remain in the evidence below.



Percent of observed best: higher pass/cache values score higher; lower cost/token values score higher. Each metric has its own 100% baseline. Partial measurement coverage is unscored. These descriptive indices are not a composite quality score; task coverage can differ.

## Detailed original accounting

## Population 1: deepseek/deepseek-v4.1-flash-1214 · linux · deepseek-v41-1214-reference-2026-12-14

### Recorded population identity

| Recorded identity | Value |
| --- | --- |
| Condition | pinned |
| Model | deepseek/deepseek-v4.1-flash-1214 |
| Price book | deepseek-v41-1214-reference-2026-12-14 |
| Host OS | linux |
| Host CPU | x64 |
| Host RAM (GiB; rounded) | 30.17 |
| Source | public-task-pack |
| Repository | https://github.com/datacurve-ai/deep-swe.git |
| Source revision | 0b9fabbb63b9104d678fe965e1632f2dd9eaa2ea |
| Regime | extended |
| Ignored providers | relace |
| Only provider | deepseek |
| Allow fallbacks | false |
| Configuration | unavailable |
| ORI version | unavailable |

### Coverage

| Harness @ version | Selected | Pass | Verify fail | Other | Tasks | Timing n | Timing tasks | Turns n | Input n | Output n | Cache n | Cost n | IQR tasks / successful timing tasks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| codex @ codex-cli 0.177.4 | 16 | 14 | 2 | 0 | 8 | 16 | 8 | 16 | 16 | 16 | 16 | 16 | 6 / 8 |
| hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 | 16 | 12 | 4 | 0 | 8 | 16 | 8 | 16 | 16 | 16 | 16 | 16 | 5 / 7 |
| omp @ omp/19.6.1 | 16 | 11 | 5 | 0 | 8 | 16 | 8 | 16 | 16 | 16 | 16 | 16 | 5 / 6 |
| pi @ 1.10.0 | 16 | 13 | 3 | 0 | 8 | 16 | 8 | 16 | 16 | 16 | 16 | 16 | 5 / 8 |

### Selected spend by outcome

| Harness @ version | Outcome | Selected | Priced n | Missing n | Selected static spend (USD) |
| --- | --- | --- | --- | --- | --- |
| codex @ codex-cli 0.177.4 | Pass (completed) | 14 | 14 | 0 | Total: 3.57205 |
| codex @ codex-cli 0.177.4 | Verification failure (verify\_error) | 2 | 2 | 0 | Total: 0.5293486 |
| hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 | Pass (completed) | 12 | 12 | 0 | Total: 0.6345282 |
| hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 | Verification failure (verify\_error) | 4 | 4 | 0 | Total: 0.1973275 |
| omp @ omp/19.6.1 | Verification failure (verify\_error) | 5 | 5 | 0 | Total: 0.2845771 |
| omp @ omp/19.6.1 | Pass (completed) | 11 | 11 | 0 | Total: 0.6714994 |
| pi @ 1.10.0 | Pass (completed) | 13 | 13 | 0 | Total: 0.7187296 |
| pi @ 1.10.0 | Verification failure (verify\_error) | 3 | 3 | 0 | Total: 0.1639614 |

### Request-level summaries

| Harness @ version | Outcome | Runs | Median calls | Median of run median durations | Median of run median waits | Median of run median transfers | Median of run median gaps | Median time after last |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| codex @ codex-cli 0.177.4 | Pass (completed) | 14 | 78.5 (available n=14; missing n=0) | 3.25s (available n=14; missing n=0) | 1.01s (available n=14; missing n=0) | 2.24s (available n=14; missing n=0) | 32.22966 ms (available n=14; missing n=0) | 5.14s (available n=14; missing n=0) |
| codex @ codex-cli 0.177.4 | Verification failure (verify\_error) | 2 | 97 (available n=2; missing n=0) | 3.7s (available n=2; missing n=0) | 1.04s (available n=2; missing n=0) | 2.7s (available n=2; missing n=0) | 45.63573 ms (available n=2; missing n=0) | 5.16s (available n=2; missing n=0) |
| hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 | Pass (completed) | 12 | 31.5 (available n=12; missing n=0) | 2.98s (available n=12; missing n=0) | 1s (available n=12; missing n=0) | 1.81s (available n=12; missing n=0) | 184.3428 ms (available n=12; missing n=0) | 879.8615 ms (available n=12; missing n=0) |
| hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 | Verification failure (verify\_error) | 4 | 30.5 (available n=4; missing n=0) | 2.46s (available n=4; missing n=0) | 1.01s (available n=4; missing n=0) | 1.52s (available n=4; missing n=0) | 154.3737 ms (available n=4; missing n=0) | 892.9404 ms (available n=4; missing n=0) |
| omp @ omp/19.6.1 | Verification failure (verify\_error) | 5 | 47 (available n=5; missing n=0) | 2.17s (available n=5; missing n=0) | 923.5376 ms (available n=5; missing n=0) | 1.12s (available n=5; missing n=0) | 43.15703 ms (available n=5; missing n=0) | 211.829 ms (available n=5; missing n=0) |
| omp @ omp/19.6.1 | Pass (completed) | 11 | 53 (available n=11; missing n=0) | 2.23s (available n=11; missing n=0) | 993.8278 ms (available n=11; missing n=0) | 1.14s (available n=11; missing n=0) | 222.3265 ms (available n=11; missing n=0) | 209.1694 ms (available n=11; missing n=0) |
| pi @ 1.10.0 | Pass (completed) | 13 | 39 (available n=13; missing n=0) | 3.04s (available n=13; missing n=0) | 987.1253 ms (available n=13; missing n=0) | 1.88s (available n=13; missing n=0) | 45.88964 ms (available n=13; missing n=0) | 135.2239 ms (available n=13; missing n=0) |
| pi @ 1.10.0 | Verification failure (verify\_error) | 3 | 40 (available n=3; missing n=0) | 2.97s (available n=3; missing n=0) | 887.6855 ms (available n=3; missing n=0) | 1.93s (available n=3; missing n=0) | 32.70136 ms (available n=3; missing n=0) | 130.9833 ms (available n=3; missing n=0) |

### Common successful tasks

#### codex @ codex-cli 0.177.4 (left) vs hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 (right)

Common successful tasks: 7. Left median of task medians: 584392.9 ms. Right median of task medians: 300077.4 ms. Median task ratio (right / left): 0.4118926.

| Common successful task | Left n | Left median (ms) | Right n | Right median (ms) | Right / left |
| --- | --- | --- | --- | --- | --- |
| cattrs-partial-structuring-recovery | 2 | 510026.2 | 2 | 270843.9 | 0.5310391 |
| ink-grid-box-layout | 1 | 1018261 | 2 | 359536.6 | 0.3530889 |
| psd-tools-blend-range-api | 2 | 492848.2 | 2 | 229744.9 | 0.4661575 |
| superjson-error-stack-serialization | 2 | 584392.9 | 1 | 300077.4 | 0.5134857 |
| textual-richlog-follow-state | 2 | 1125441 | 2 | 463560.6 | 0.4118926 |
| tomlkit-toml-table-converters | 2 | 1852110 | 1 | 333275.3 | 0.1799436 |
| true-myth-iterable-collection-combinators | 2 | 486503.4 | 2 | 194159.4 | 0.3990915 |

#### codex @ codex-cli 0.177.4 (left) vs omp @ omp/19.6.1 (right)

Common successful tasks: 6. Left median of task medians: 771098.6 ms. Right median of task medians: 324164.5 ms. Median task ratio (right / left): 0.3657878.

| Common successful task | Left n | Left median (ms) | Right n | Right median (ms) | Right / left |
| --- | --- | --- | --- | --- | --- |
| happy-dom-deterministic-intersectionobserver | 1 | 523936.2 | 1 | 210406.1 | 0.4015873 |
| ink-grid-box-layout | 1 | 1018261 | 2 | 360524.3 | 0.3540588 |
| psd-tools-blend-range-api | 2 | 492848.2 | 2 | 184657 | 0.3746731 |
| textual-richlog-follow-state | 2 | 1125441 | 2 | 401672.5 | 0.3569024 |
| tomlkit-toml-table-converters | 2 | 1852110 | 2 | 449413.3 | 0.2426493 |
| true-myth-iterable-collection-combinators | 2 | 486503.4 | 2 | 287804.8 | 0.5915781 |

#### codex @ codex-cli 0.177.4 (left) vs pi @ 1.10.0 (right)

Common successful tasks: 8. Left median of task medians: 554164.6 ms. Right median of task medians: 307057.1 ms. Median task ratio (right / left): 0.4425682.

| Common successful task | Left n | Left median (ms) | Right n | Right median (ms) | Right / left |
| --- | --- | --- | --- | --- | --- |
| cattrs-partial-structuring-recovery | 2 | 510026.2 | 2 | 237700.8 | 0.466056 |
| happy-dom-deterministic-intersectionobserver | 1 | 523936.2 | 1 | 312692 | 0.5968131 |
| ink-grid-box-layout | 1 | 1018261 | 1 | 738881.5 | 0.7256308 |
| psd-tools-blend-range-api | 2 | 492848.2 | 2 | 185987.2 | 0.3773722 |
| superjson-error-stack-serialization | 2 | 584392.9 | 1 | 244907.7 | 0.4190805 |
| textual-richlog-follow-state | 2 | 1125441 | 2 | 326199.2 | 0.2898413 |
| tomlkit-toml-table-converters | 2 | 1852110 | 2 | 396012.4 | 0.2138169 |
| true-myth-iterable-collection-combinators | 2 | 486503.4 | 2 | 301422.2 | 0.6195686 |

#### hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 (left) vs omp @ omp/19.6.1 (right)

Common successful tasks: 5. Left median of task medians: 333275.3 ms. Right median of task medians: 360524.3 ms. Median task ratio (right / left): 1.002747.

| Common successful task | Left n | Left median (ms) | Right n | Right median (ms) | Right / left |
| --- | --- | --- | --- | --- | --- |
| ink-grid-box-layout | 2 | 359536.6 | 2 | 360524.3 | 1.002747 |
| psd-tools-blend-range-api | 2 | 229744.9 | 2 | 184657 | 0.8037479 |
| textual-richlog-follow-state | 2 | 463560.6 | 2 | 401672.5 | 0.866494 |
| tomlkit-toml-table-converters | 1 | 333275.3 | 2 | 449413.3 | 1.348475 |
| true-myth-iterable-collection-combinators | 2 | 194159.4 | 2 | 287804.8 | 1.482312 |

#### hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 (left) vs pi @ 1.10.0 (right)

Common successful tasks: 7. Left median of task medians: 300077.4 ms. Right median of task medians: 301422.2 ms. Median task ratio (right / left): 0.8776302.

| Common successful task | Left n | Left median (ms) | Right n | Right median (ms) | Right / left |
| --- | --- | --- | --- | --- | --- |
| cattrs-partial-structuring-recovery | 2 | 270843.9 | 2 | 237700.8 | 0.8776302 |
| ink-grid-box-layout | 2 | 359536.6 | 1 | 738881.5 | 2.055094 |
| psd-tools-blend-range-api | 2 | 229744.9 | 2 | 185987.2 | 0.809538 |
| superjson-error-stack-serialization | 1 | 300077.4 | 1 | 244907.7 | 0.8161484 |
| textual-richlog-follow-state | 2 | 463560.6 | 2 | 326199.2 | 0.7036817 |
| tomlkit-toml-table-converters | 1 | 333275.3 | 2 | 396012.4 | 1.188244 |
| true-myth-iterable-collection-combinators | 2 | 194159.4 | 2 | 301422.2 | 1.552447 |

#### omp @ omp/19.6.1 (left) vs pi @ 1.10.0 (right)

Common successful tasks: 6. Left median of task medians: 324164.5 ms. Right median of task medians: 319445.6 ms. Median task ratio (right / left): 1.027259.

| Common successful task | Left n | Left median (ms) | Right n | Right median (ms) | Right / left |
| --- | --- | --- | --- | --- | --- |
| happy-dom-deterministic-intersectionobserver | 1 | 210406.1 | 1 | 312692 | 1.486135 |
| ink-grid-box-layout | 2 | 360524.3 | 1 | 738881.5 | 2.049464 |
| psd-tools-blend-range-api | 2 | 184657 | 2 | 185987.2 | 1.007204 |
| textual-richlog-follow-state | 2 | 401672.5 | 2 | 326199.2 | 0.8121023 |
| tomlkit-toml-table-converters | 2 | 449413.3 | 2 | 396012.4 | 0.8811765 |
| true-myth-iterable-collection-combinators | 2 | 287804.8 | 2 | 301422.2 | 1.047315 |

### Per-task outcome distributions

#### cattrs-partial-structuring-recovery — codex @ codex-cli 0.177.4 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;cattrs-partial-structuring-recovery&quot;,&quot;91df27b2a20f26c35777a92f4555438b62c06345&quot;,&quot;sha256:b985f2bd17e9e80bee0fa9b7c0747b2ded92d54d070b32ebfe102e8829a44076&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 510026.2 | 474687.6 | 545364.9 | 439348.9 | 580703.5 |
| Model (ms) | 2 | 0 | 422118.9 | 408279.2 | 435958.6 | 394439.5 | 449798.3 |
| Non-model (ms) | 2 | 0 | 87383.99 | 65860.3 | 108907.7 | 44336.62 | 130431.4 |
| Startup (ms) | 2 | 0 | 523.3764 | 498.6272 | 548.1256 | 473.878 | 572.8747 |
| First byte (ms) | 2 | 0 | 1054.585 | 1009.671 | 1099.5 | 964.7558 | 1144.415 |
| API turns | 2 | 0 | 71.5 | 71.25 | 71.75 | 71 | 72 |
| Input tokens | 2 | 0 | 9705034 | 9693953 | 9716116 | 9682871 | 9727197 |
| Output tokens | 2 | 0 | 100830 | 100473.5 | 101186.5 | 100117 | 101543 |
| Cached input (%) | 2 | 0 | 87.1366 | 84.83486 | 89.43833 | 82.53313 | 91.74006 |
| Static cost (USD) | 2 | 0 | 0.2732775 | 0.2404112 | 0.3061439 | 0.2075449 | 0.3390102 |
| Model request count | 2 | 0 | 71.5 | 71.25 | 71.75 | 71 | 72 |
| Within-run median request duration (ms) | 2 | 0 | 3150.182 | 3120.323 | 3180.042 | 3090.463 | 3209.901 |
| Within-run median request wait (ms) | 2 | 0 | 1054.585 | 1009.671 | 1099.5 | 964.7558 | 1144.415 |
| Within-run median request transfer (ms) | 2 | 0 | 2028.14 | 2010.325 | 2045.954 | 1992.511 | 2063.768 |
| Within-run median inter-request gap (ms) | 2 | 0 | 45.75502 | 35.99717 | 55.51287 | 26.23933 | 65.27072 |
| Largest request duration (ms) | 2 | 0 | 36011.27 | 35619.48 | 36403.07 | 35227.68 | 36794.86 |
| Largest inter-request gap (ms) | 2 | 0 | 17594.28 | 11304.9 | 23883.65 | 5015.524 | 30173.03 |
| Time after last model response (ms) | 2 | 0 | 5145.52 | 5140.58 | 5150.461 | 5135.64 | 5155.401 |

#### happy-dom-deterministic-intersectionobserver — codex @ codex-cli 0.177.4 — Pass (completed)

Selected attempts: 1. Task identity: \[&quot;happy-dom-deterministic-intersectionobserver&quot;,&quot;32b2a8e60eab482c023af377160bf294d6da0318&quot;,&quot;sha256:a4df294272f2165ce894306ab1eec5284fe426ddaa66cf08bb3c4755a9f8faa2&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 523936.2 | unavailable | unavailable | 523936.2 | 523936.2 |
| Model (ms) | 1 | 0 | 434961 | unavailable | unavailable | 434961 | 434961 |
| Non-model (ms) | 1 | 0 | 87827.29 | unavailable | unavailable | 87827.29 | 87827.29 |
| Startup (ms) | 1 | 0 | 1147.9 | unavailable | unavailable | 1147.9 | 1147.9 |
| First byte (ms) | 1 | 0 | 984.3573 | unavailable | unavailable | 984.3573 | 984.3573 |
| API turns | 1 | 0 | 78 | unavailable | unavailable | 78 | 78 |
| Input tokens | 1 | 0 | 10882260 | unavailable | unavailable | 10882260 | 10882260 |
| Output tokens | 1 | 0 | 107203 | unavailable | unavailable | 107203 | 107203 |
| Cached input (%) | 1 | 0 | 89.92487 | unavailable | unavailable | 89.92487 | 89.92487 |
| Static cost (USD) | 1 | 0 | 0.2581397 | unavailable | unavailable | 0.2581397 | 0.2581397 |
| Model request count | 1 | 0 | 78 | unavailable | unavailable | 78 | 78 |
| Within-run median request duration (ms) | 1 | 0 | 2370.251 | unavailable | unavailable | 2370.251 | 2370.251 |
| Within-run median request wait (ms) | 1 | 0 | 984.3573 | unavailable | unavailable | 984.3573 | 984.3573 |
| Within-run median request transfer (ms) | 1 | 0 | 1336.39 | unavailable | unavailable | 1336.39 | 1336.39 |
| Within-run median inter-request gap (ms) | 1 | 0 | 24.37816 | unavailable | unavailable | 24.37816 | 24.37816 |
| Largest request duration (ms) | 1 | 0 | 32761.7 | unavailable | unavailable | 32761.7 | 32761.7 |
| Largest inter-request gap (ms) | 1 | 0 | 23634.11 | unavailable | unavailable | 23634.11 | 23634.11 |
| Time after last model response (ms) | 1 | 0 | 5133.066 | unavailable | unavailable | 5133.066 | 5133.066 |

#### happy-dom-deterministic-intersectionobserver — codex @ codex-cli 0.177.4 — Verification failure (verify_error)

Selected attempts: 1. Task identity: \[&quot;happy-dom-deterministic-intersectionobserver&quot;,&quot;32b2a8e60eab482c023af377160bf294d6da0318&quot;,&quot;sha256:a4df294272f2165ce894306ab1eec5284fe426ddaa66cf08bb3c4755a9f8faa2&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 881338 | unavailable | unavailable | 881338 | 881338 |
| Model (ms) | 1 | 0 | 818052.2 | unavailable | unavailable | 818052.2 | 818052.2 |
| Non-model (ms) | 1 | 0 | 62144.95 | unavailable | unavailable | 62144.95 | 62144.95 |
| Startup (ms) | 1 | 0 | 1140.868 | unavailable | unavailable | 1140.868 | 1140.868 |
| First byte (ms) | 1 | 0 | 1139.43 | unavailable | unavailable | 1139.43 | 1139.43 |
| API turns | 1 | 0 | 97 | unavailable | unavailable | 97 | 97 |
| Input tokens | 1 | 0 | 12051970 | unavailable | unavailable | 12051970 | 12051970 |
| Output tokens | 1 | 0 | 184397 | unavailable | unavailable | 184397 | 184397 |
| Cached input (%) | 1 | 0 | 97.19823 | unavailable | unavailable | 97.19823 | 97.19823 |
| Static cost (USD) | 1 | 0 | 0.1964313 | unavailable | unavailable | 0.1964313 | 0.1964313 |
| Model request count | 1 | 0 | 97 | unavailable | unavailable | 97 | 97 |
| Within-run median request duration (ms) | 1 | 0 | 4482.982 | unavailable | unavailable | 4482.982 | 4482.982 |
| Within-run median request wait (ms) | 1 | 0 | 1139.43 | unavailable | unavailable | 1139.43 | 1139.43 |
| Within-run median request transfer (ms) | 1 | 0 | 3289.392 | unavailable | unavailable | 3289.392 | 3289.392 |
| Within-run median inter-request gap (ms) | 1 | 0 | 24.4466 | unavailable | unavailable | 24.4466 | 24.4466 |
| Largest request duration (ms) | 1 | 0 | 79175.87 | unavailable | unavailable | 79175.87 | 79175.87 |
| Largest inter-request gap (ms) | 1 | 0 | 20072.82 | unavailable | unavailable | 20072.82 | 20072.82 |
| Time after last model response (ms) | 1 | 0 | 5169.515 | unavailable | unavailable | 5169.515 | 5169.515 |

#### ink-grid-box-layout — codex @ codex-cli 0.177.4 — Pass (completed)

Selected attempts: 1. Task identity: \[&quot;ink-grid-box-layout&quot;,&quot;477fda7df7781406d2ba046eb48dd5391e964b72&quot;,&quot;sha256:73daa7eb11dec0d43e523434d28a66ee9d3ac063fda33d9e26183d867739dbb1&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 1018261 | unavailable | unavailable | 1018261 | 1018261 |
| Model (ms) | 1 | 0 | 734648.1 | unavailable | unavailable | 734648.1 | 734648.1 |
| Non-model (ms) | 1 | 0 | 281149.4 | unavailable | unavailable | 281149.4 | 281149.4 |
| Startup (ms) | 1 | 0 | 2463.346 | unavailable | unavailable | 2463.346 | 2463.346 |
| First byte (ms) | 1 | 0 | 1006.471 | unavailable | unavailable | 1006.471 | 1006.471 |
| API turns | 1 | 0 | 100 | unavailable | unavailable | 100 | 100 |
| Input tokens | 1 | 0 | 11735240 | unavailable | unavailable | 11735240 | 11735240 |
| Output tokens | 1 | 0 | 167628 | unavailable | unavailable | 167628 | 167628 |
| Cached input (%) | 1 | 0 | 88.6667 | unavailable | unavailable | 88.6667 | 88.6667 |
| Static cost (USD) | 1 | 0 | 0.331291 | unavailable | unavailable | 0.331291 | 0.331291 |
| Model request count | 1 | 0 | 100 | unavailable | unavailable | 100 | 100 |
| Within-run median request duration (ms) | 1 | 0 | 3533.674 | unavailable | unavailable | 3533.674 | 3533.674 |
| Within-run median request wait (ms) | 1 | 0 | 1006.471 | unavailable | unavailable | 1006.471 | 1006.471 |
| Within-run median request transfer (ms) | 1 | 0 | 2394.03 | unavailable | unavailable | 2394.03 | 2394.03 |
| Within-run median inter-request gap (ms) | 1 | 0 | 189.076 | unavailable | unavailable | 189.076 | 189.076 |
| Largest request duration (ms) | 1 | 0 | 54060.46 | unavailable | unavailable | 54060.46 | 54060.46 |
| Largest inter-request gap (ms) | 1 | 0 | 30169.5 | unavailable | unavailable | 30169.5 | 30169.5 |
| Time after last model response (ms) | 1 | 0 | 5173.184 | unavailable | unavailable | 5173.184 | 5173.184 |

#### ink-grid-box-layout — codex @ codex-cli 0.177.4 — Verification failure (verify_error)

Selected attempts: 1. Task identity: \[&quot;ink-grid-box-layout&quot;,&quot;477fda7df7781406d2ba046eb48dd5391e964b72&quot;,&quot;sha256:73daa7eb11dec0d43e523434d28a66ee9d3ac063fda33d9e26183d867739dbb1&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 999975.5 | unavailable | unavailable | 999975.5 | 999975.5 |
| Model (ms) | 1 | 0 | 698719.6 | unavailable | unavailable | 698719.6 | 698719.6 |
| Non-model (ms) | 1 | 0 | 300224.2 | unavailable | unavailable | 300224.2 | 300224.2 |
| Startup (ms) | 1 | 0 | 1031.741 | unavailable | unavailable | 1031.741 | 1031.741 |
| First byte (ms) | 1 | 0 | 933.2938 | unavailable | unavailable | 933.2938 | 933.2938 |
| API turns | 1 | 0 | 97 | unavailable | unavailable | 97 | 97 |
| Input tokens | 1 | 0 | 11568760 | unavailable | unavailable | 11568760 | 11568760 |
| Output tokens | 1 | 0 | 175613 | unavailable | unavailable | 175613 | 175613 |
| Cached input (%) | 1 | 0 | 88.66033 | unavailable | unavailable | 88.66033 | 88.66033 |
| Static cost (USD) | 1 | 0 | 0.3329173 | unavailable | unavailable | 0.3329173 | 0.3329173 |
| Model request count | 1 | 0 | 97 | unavailable | unavailable | 97 | 97 |
| Within-run median request duration (ms) | 1 | 0 | 2925.766 | unavailable | unavailable | 2925.766 | 2925.766 |
| Within-run median request wait (ms) | 1 | 0 | 933.2938 | unavailable | unavailable | 933.2938 | 933.2938 |
| Within-run median request transfer (ms) | 1 | 0 | 2104.061 | unavailable | unavailable | 2104.061 | 2104.061 |
| Within-run median inter-request gap (ms) | 1 | 0 | 66.82487 | unavailable | unavailable | 66.82487 | 66.82487 |
| Largest request duration (ms) | 1 | 0 | 70015.96 | unavailable | unavailable | 70015.96 | 70015.96 |
| Largest inter-request gap (ms) | 1 | 0 | 30171.17 | unavailable | unavailable | 30171.17 | 30171.17 |
| Time after last model response (ms) | 1 | 0 | 5151.109 | unavailable | unavailable | 5151.109 | 5151.109 |

#### psd-tools-blend-range-api — codex @ codex-cli 0.177.4 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;psd-tools-blend-range-api&quot;,&quot;01595992c5f4d4695251fdf58b3edb5302d3ba46&quot;,&quot;sha256:fbfcc5b7e68a2d8fd97688c69808049d582113368f388929d7d46ac44a592cd9&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 492848.2 | 475383.1 | 510313.2 | 457918.1 | 527778.2 |
| Model (ms) | 2 | 0 | 465393.9 | 444594.7 | 486193 | 423795.5 | 506992.2 |
| Non-model (ms) | 2 | 0 | 26559.21 | 23383.28 | 29735.14 | 20207.35 | 32911.06 |
| Startup (ms) | 2 | 0 | 895.0773 | 736.8729 | 1053.282 | 578.6685 | 1211.486 |
| First byte (ms) | 2 | 0 | 1087.454 | 1008.626 | 1166.283 | 929.7975 | 1245.111 |
| API turns | 2 | 0 | 74.5 | 72.25 | 76.75 | 70 | 79 |
| Input tokens | 2 | 0 | 8974295 | 8949219 | 8999371 | 8924143 | 9024447 |
| Output tokens | 2 | 0 | 109503.5 | 107743.3 | 111263.8 | 105983 | 113024 |
| Cached input (%) | 2 | 0 | 88.14534 | 87.93078 | 88.35991 | 87.71622 | 88.57447 |
| Static cost (USD) | 2 | 0 | 0.2490458 | 0.2446469 | 0.2534447 | 0.240248 | 0.2578436 |
| Model request count | 2 | 0 | 74.5 | 72.25 | 76.75 | 70 | 79 |
| Within-run median request duration (ms) | 2 | 0 | 4025.432 | 3630.416 | 4420.448 | 3235.4 | 4815.464 |
| Within-run median request wait (ms) | 2 | 0 | 1087.454 | 1008.626 | 1166.283 | 929.7975 | 1245.111 |
| Within-run median request transfer (ms) | 2 | 0 | 2935.728 | 2638.539 | 3232.916 | 2341.351 | 3530.105 |
| Within-run median inter-request gap (ms) | 2 | 0 | 29.11104 | 27.96916 | 30.25293 | 26.82727 | 31.39482 |
| Largest request duration (ms) | 2 | 0 | 28730.47 | 24550.91 | 32910.03 | 20371.36 | 37089.59 |
| Largest inter-request gap (ms) | 2 | 0 | 3388.106 | 2279.659 | 4496.553 | 1171.211 | 5605 |
| Time after last model response (ms) | 2 | 0 | 5169.17 | 5167.014 | 5171.326 | 5164.857 | 5173.482 |

#### superjson-error-stack-serialization — codex @ codex-cli 0.177.4 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;superjson-error-stack-serialization&quot;,&quot;f143004734ea2dd4090e45013a07f091f5bbaee7&quot;,&quot;sha256:dcc10590630fcc927468099eb5118e4bc7170a1f12e01ca5c9404011de072444&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 584392.9 | 571036 | 597749.8 | 557679 | 611106.8 |
| Model (ms) | 2 | 0 | 563568.3 | 551697.7 | 575439 | 539827.1 | 587309.6 |
| Non-model (ms) | 2 | 0 | 19633.13 | 18175.19 | 21091.08 | 16717.25 | 22549.02 |
| Startup (ms) | 2 | 0 | 1191.428 | 1163.04 | 1219.816 | 1134.652 | 1248.204 |
| First byte (ms) | 2 | 0 | 1083.128 | 1051.713 | 1114.543 | 1020.297 | 1145.958 |
| API turns | 2 | 0 | 59.5 | 58.25 | 60.75 | 57 | 62 |
| Input tokens | 2 | 0 | 7189951 | 6840614 | 7539288 | 6491277 | 7888625 |
| Output tokens | 2 | 0 | 141084.5 | 140547.3 | 141621.8 | 140010 | 142159 |
| Cached input (%) | 2 | 0 | 99.15124 | 99.11247 | 99.19002 | 99.07369 | 99.2288 |
| Static cost (USD) | 2 | 0 | 0.1152709 | 0.1130548 | 0.117487 | 0.1108388 | 0.119703 |
| Model request count | 2 | 0 | 59.5 | 58.25 | 60.75 | 57 | 62 |
| Within-run median request duration (ms) | 2 | 0 | 3008.306 | 2883.904 | 3132.708 | 2759.502 | 3257.11 |
| Within-run median request wait (ms) | 2 | 0 | 1083.128 | 1051.713 | 1114.543 | 1020.297 | 1145.958 |
| Within-run median request transfer (ms) | 2 | 0 | 1876.991 | 1748.68 | 2005.302 | 1620.369 | 2133.613 |
| Within-run median inter-request gap (ms) | 2 | 0 | 35.18121 | 32.48403 | 37.87838 | 29.78685 | 40.57556 |
| Largest request duration (ms) | 2 | 0 | 115438 | 107442.4 | 123433.5 | 99446.86 | 131429.1 |
| Largest inter-request gap (ms) | 2 | 0 | 2031.914 | 2029.736 | 2034.092 | 2027.558 | 2036.27 |
| Time after last model response (ms) | 2 | 0 | 5405.406 | 5267.174 | 5543.638 | 5128.942 | 5681.87 |

#### textual-richlog-follow-state — codex @ codex-cli 0.177.4 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;textual-richlog-follow-state&quot;,&quot;a12215b791587a6d94227bd30a0e9291de932106&quot;,&quot;sha256:73fd3d800de9d5dae47edd9b5269e40966664b72d49d8f598964b8b91fdd0b92&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 1125441 | 1086134 | 1164748 | 1046827 | 1204055 |
| Model (ms) | 2 | 0 | 887912.9 | 843345.9 | 932480 | 798778.8 | 977047.1 |
| Non-model (ms) | 2 | 0 | 236955.6 | 231699.9 | 242211.4 | 226444.1 | 247467.2 |
| Startup (ms) | 2 | 0 | 572.0682 | 567.6889 | 576.4475 | 563.3096 | 580.8268 |
| First byte (ms) | 2 | 0 | 1060.819 | 1010.894 | 1110.743 | 960.9702 | 1160.667 |
| API turns | 2 | 0 | 146.5 | 145.75 | 147.25 | 145 | 148 |
| Input tokens | 2 | 0 | 18854250 | 18484200 | 19224290 | 18114160 | 19594340 |
| Output tokens | 2 | 0 | 209060 | 204532.5 | 213587.5 | 200005 | 218115 |
| Cached input (%) | 2 | 0 | 95.57702 | 95.44897 | 95.70506 | 95.32092 | 95.83311 |
| Static cost (USD) | 2 | 0 | 0.3048636 | 0.2950821 | 0.3146451 | 0.2853006 | 0.3244266 |
| Model request count | 2 | 0 | 146.5 | 145.75 | 147.25 | 145 | 148 |
| Within-run median request duration (ms) | 2 | 0 | 3754.171 | 3738.567 | 3769.776 | 3722.962 | 3785.38 |
| Within-run median request wait (ms) | 2 | 0 | 1060.819 | 1010.894 | 1110.743 | 960.9702 | 1160.667 |
| Within-run median request transfer (ms) | 2 | 0 | 2647.989 | 2611.829 | 2684.15 | 2575.668 | 2720.311 |
| Within-run median inter-request gap (ms) | 2 | 0 | 38.3628 | 35.71365 | 41.01195 | 33.06449 | 43.6611 |
| Largest request duration (ms) | 2 | 0 | 31739.1 | 29277.6 | 34200.6 | 26816.09 | 36662.11 |
| Largest inter-request gap (ms) | 2 | 0 | 30093.11 | 30054.23 | 30131.99 | 30015.35 | 30170.87 |
| Time after last model response (ms) | 2 | 0 | 5135.46 | 5135.233 | 5135.686 | 5135.006 | 5135.913 |

#### tomlkit-toml-table-converters — codex @ codex-cli 0.177.4 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;tomlkit-toml-table-converters&quot;,&quot;962de91aaf103135f400e5108a798a59a10dc17e&quot;,&quot;sha256:68dd891458463c9f930dcbbd59b4442065c145d66ce3b5813af82ca5ec8f4966&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 1852110 | 1468019 | 2236201 | 1083928 | 2620292 |
| Model (ms) | 2 | 0 | 1718522 | 1356493 | 2080552 | 994463.7 | 2442581 |
| Non-model (ms) | 2 | 0 | 133023.9 | 110960.1 | 155087.7 | 88896.26 | 177151.5 |
| Startup (ms) | 2 | 0 | 563.9658 | 561.8453 | 566.0862 | 559.7248 | 568.2067 |
| First byte (ms) | 2 | 0 | 1009.324 | 984.7797 | 1033.868 | 960.2354 | 1058.413 |
| API turns | 2 | 0 | 260 | 216.5 | 303.5 | 173 | 347 |
| Input tokens | 2 | 0 | 36803090 | 30231680 | 43374500 | 23660270 | 49945920 |
| Output tokens | 2 | 0 | 408267.5 | 327663.3 | 488871.8 | 247059 | 569476 |
| Cached input (%) | 2 | 0 | 98.57236 | 98.53933 | 98.60539 | 98.50629 | 98.63842 |
| Static cost (USD) | 2 | 0 | 0.4338824 | 0.3502276 | 0.5175372 | 0.2665728 | 0.601192 |
| Model request count | 2 | 0 | 260 | 216.5 | 303.5 | 173 | 347 |
| Within-run median request duration (ms) | 2 | 0 | 3494.726 | 3188.516 | 3800.935 | 2882.306 | 4107.145 |
| Within-run median request wait (ms) | 2 | 0 | 1009.324 | 984.7797 | 1033.868 | 960.2354 | 1058.413 |
| Within-run median request transfer (ms) | 2 | 0 | 2442.966 | 2184.485 | 2701.448 | 1926.003 | 2959.93 |
| Within-run median inter-request gap (ms) | 2 | 0 | 51.13015 | 50.43663 | 51.82367 | 49.74311 | 52.51719 |
| Largest request duration (ms) | 2 | 0 | 74140.84 | 68653.48 | 79628.2 | 63166.12 | 85115.56 |
| Largest inter-request gap (ms) | 2 | 0 | 27133.31 | 25785.53 | 28481.08 | 24437.75 | 29828.86 |
| Time after last model response (ms) | 2 | 0 | 5118.645 | 5114.72 | 5122.57 | 5110.795 | 5126.495 |

#### true-myth-iterable-collection-combinators — codex @ codex-cli 0.177.4 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;true-myth-iterable-collection-combinators&quot;,&quot;5945ad1b96e228ff716275d8a273282101152508&quot;,&quot;sha256:0ecebbb45e561b37ee5d7bcbe80588427f4890fb80fffbbb73ca6b94c7cb8855&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 486503.4 | 433188.2 | 539818.6 | 379873.1 | 593133.7 |
| Model (ms) | 2 | 0 | 422096.7 | 372891.5 | 471301.9 | 323686.3 | 520507.1 |
| Non-model (ms) | 2 | 0 | 63512.51 | 59524.29 | 67500.73 | 55536.07 | 71488.95 |
| Startup (ms) | 2 | 0 | 894.1878 | 772.4448 | 1015.931 | 650.7017 | 1137.674 |
| First byte (ms) | 2 | 0 | 1101.276 | 1017.554 | 1184.999 | 933.831 | 1268.722 |
| API turns | 2 | 0 | 73.5 | 70.75 | 76.25 | 68 | 79 |
| Input tokens | 2 | 0 | 10218000 | 9294778 | 11141220 | 8371555 | 12064450 |
| Output tokens | 2 | 0 | 110902.5 | 101423.3 | 120381.8 | 91944 | 129861 |
| Cached input (%) | 2 | 0 | 98.80594 | 98.77626 | 98.83563 | 98.74658 | 98.86531 |
| Static cost (USD) | 2 | 0 | 0.1149696 | 0.1053378 | 0.1246015 | 0.09570592 | 0.1342334 |
| Model request count | 2 | 0 | 73.5 | 70.75 | 76.25 | 68 | 79 |
| Within-run median request duration (ms) | 2 | 0 | 3376.68 | 3109.985 | 3643.375 | 2843.29 | 3910.069 |
| Within-run median request wait (ms) | 2 | 0 | 1101.276 | 1017.554 | 1184.999 | 933.831 | 1268.722 |
| Within-run median request transfer (ms) | 2 | 0 | 2263.307 | 2115.682 | 2410.932 | 1968.056 | 2558.557 |
| Within-run median inter-request gap (ms) | 2 | 0 | 24.1764 | 22.81973 | 25.53307 | 21.46306 | 26.88974 |
| Largest request duration (ms) | 2 | 0 | 27267.86 | 25067.72 | 29468 | 22867.58 | 31668.14 |
| Largest inter-request gap (ms) | 2 | 0 | 6164.773 | 6132.375 | 6197.171 | 6099.977 | 6229.568 |
| Time after last model response (ms) | 2 | 0 | 5157.628 | 5154.258 | 5160.999 | 5150.887 | 5164.37 |

#### cattrs-partial-structuring-recovery — hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;cattrs-partial-structuring-recovery&quot;,&quot;91df27b2a20f26c35777a92f4555438b62c06345&quot;,&quot;sha256:b985f2bd17e9e80bee0fa9b7c0747b2ded92d54d070b32ebfe102e8829a44076&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 270843.9 | 251814.6 | 289873.2 | 232785.3 | 308902.5 |
| Model (ms) | 2 | 0 | 202006.5 | 196823.9 | 207189 | 191641.3 | 212371.6 |
| Non-model (ms) | 2 | 0 | 57815.17 | 33457.83 | 82172.5 | 9100.497 | 106529.8 |
| Startup (ms) | 2 | 0 | 11022.26 | 10876.8 | 11167.71 | 10731.35 | 11313.16 |
| First byte (ms) | 2 | 0 | 1000.715 | 974.6658 | 1026.764 | 948.6167 | 1052.813 |
| API turns | 2 | 0 | 24.5 | 24.25 | 24.75 | 24 | 25 |
| Input tokens | 2 | 0 | 2081719 | 2076211 | 2087228 | 2070702 | 2092736 |
| Output tokens | 2 | 0 | 47489 | 46595 | 48383 | 45701 | 49277 |
| Cached input (%) | 2 | 0 | 95.86661 | 95.75128 | 95.98194 | 95.63595 | 96.09727 |
| Static cost (USD) | 2 | 0 | 0.04739099 | 0.04725751 | 0.04752448 | 0.04712402 | 0.04765796 |
| Model request count | 2 | 0 | 24.5 | 24.25 | 24.75 | 24 | 25 |
| Within-run median request duration (ms) | 2 | 0 | 3009.23 | 2779.524 | 3238.937 | 2549.818 | 3468.643 |
| Within-run median request wait (ms) | 2 | 0 | 1000.715 | 974.6658 | 1026.764 | 948.6167 | 1052.813 |
| Within-run median request transfer (ms) | 2 | 0 | 1934.065 | 1771.486 | 2096.644 | 1608.907 | 2259.222 |
| Within-run median inter-request gap (ms) | 2 | 0 | 194.4469 | 177.5441 | 211.3498 | 160.6412 | 228.2526 |
| Largest request duration (ms) | 2 | 0 | 82012.09 | 78036.19 | 85988 | 74060.29 | 89963.9 |
| Largest inter-request gap (ms) | 2 | 0 | 33985.15 | 17532.72 | 50437.58 | 1080.283 | 66890.01 |
| Time after last model response (ms) | 2 | 0 | 892.255 | 869.7514 | 914.7586 | 847.2478 | 937.2622 |

#### happy-dom-deterministic-intersectionobserver — hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 — Verification failure (verify_error)

Selected attempts: 2. Task identity: \[&quot;happy-dom-deterministic-intersectionobserver&quot;,&quot;32b2a8e60eab482c023af377160bf294d6da0318&quot;,&quot;sha256:a4df294272f2165ce894306ab1eec5284fe426ddaa66cf08bb3c4755a9f8faa2&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 268699.8 | 252429.5 | 284970.1 | 236159.2 | 301240.4 |
| Model (ms) | 2 | 0 | 218274.3 | 205783.4 | 230765.3 | 193292.5 | 243256.2 |
| Non-model (ms) | 2 | 0 | 36708.52 | 32747 | 40670.04 | 28785.48 | 44631.57 |
| Startup (ms) | 2 | 0 | 13716.94 | 13534.8 | 13899.09 | 13352.65 | 14081.24 |
| First byte (ms) | 2 | 0 | 923.222 | 875.2434 | 971.2005 | 827.2649 | 1019.179 |
| API turns | 2 | 0 | 36.5 | 33.75 | 39.25 | 31 | 42 |
| Input tokens | 2 | 0 | 2547002 | 2285562 | 2808441 | 2024122 | 3069881 |
| Output tokens | 2 | 0 | 49744 | 46793 | 52695 | 43842 | 55646 |
| Cached input (%) | 2 | 0 | 97.02988 | 96.79662 | 97.26315 | 96.56335 | 97.49642 |
| Static cost (USD) | 2 | 0 | 0.0482492 | 0.04542619 | 0.05107221 | 0.04260318 | 0.05389522 |
| Model request count | 2 | 0 | 36.5 | 33.75 | 39.25 | 31 | 42 |
| Within-run median request duration (ms) | 2 | 0 | 2455.802 | 2430.822 | 2480.782 | 2405.842 | 2505.762 |
| Within-run median request wait (ms) | 2 | 0 | 923.222 | 875.2434 | 971.2005 | 827.2649 | 1019.179 |
| Within-run median request transfer (ms) | 2 | 0 | 1516.932 | 1481.878 | 1551.986 | 1446.825 | 1587.039 |
| Within-run median inter-request gap (ms) | 2 | 0 | 140.7552 | 131.4596 | 150.0508 | 122.164 | 159.3463 |
| Largest request duration (ms) | 2 | 0 | 39440.67 | 36100.08 | 42781.27 | 32759.49 | 46121.86 |
| Largest inter-request gap (ms) | 2 | 0 | 8622.646 | 7341.842 | 9903.45 | 6061.037 | 11184.25 |
| Time after last model response (ms) | 2 | 0 | 827.8585 | 804.4697 | 851.2473 | 781.0808 | 874.6362 |

#### ink-grid-box-layout — hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;ink-grid-box-layout&quot;,&quot;477fda7df7781406d2ba046eb48dd5391e964b72&quot;,&quot;sha256:73daa7eb11dec0d43e523434d28a66ee9d3ac063fda33d9e26183d867739dbb1&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 359536.6 | 336765.1 | 382308.1 | 313993.7 | 405079.5 |
| Model (ms) | 2 | 0 | 246860.9 | 242361.9 | 251360 | 237862.8 | 255859 |
| Non-model (ms) | 2 | 0 | 100465.5 | 82319.9 | 118611.2 | 64174.26 | 136756.8 |
| Startup (ms) | 2 | 0 | 12210.14 | 12083.37 | 12336.91 | 11956.6 | 12463.68 |
| First byte (ms) | 2 | 0 | 981.8786 | 948.378 | 1015.379 | 914.8774 | 1048.88 |
| API turns | 2 | 0 | 42 | 41 | 43 | 40 | 44 |
| Input tokens | 2 | 0 | 4079544 | 3891450 | 4267639 | 3703355 | 4455733 |
| Output tokens | 2 | 0 | 54218.5 | 53218.25 | 55218.75 | 52218 | 56219 |
| Cached input (%) | 2 | 0 | 97.43298 | 97.39537 | 97.47058 | 97.35777 | 97.50818 |
| Static cost (USD) | 2 | 0 | 0.06012241 | 0.05847369 | 0.06177114 | 0.05682496 | 0.06341986 |
| Model request count | 2 | 0 | 42 | 41 | 43 | 40 | 44 |
| Within-run median request duration (ms) | 2 | 0 | 2543.639 | 2426.999 | 2660.28 | 2310.358 | 2776.92 |
| Within-run median request wait (ms) | 2 | 0 | 981.8786 | 948.378 | 1015.379 | 914.8774 | 1048.88 |
| Within-run median request transfer (ms) | 2 | 0 | 1486.251 | 1411.003 | 1561.499 | 1335.755 | 1636.747 |
| Within-run median inter-request gap (ms) | 2 | 0 | 163.1262 | 156.0587 | 170.1938 | 148.9911 | 177.2614 |
| Largest request duration (ms) | 2 | 0 | 38051.93 | 37665.49 | 38438.36 | 37279.05 | 38824.8 |
| Largest inter-request gap (ms) | 2 | 0 | 53186.66 | 34229.45 | 72143.87 | 15272.25 | 91101.07 |
| Time after last model response (ms) | 2 | 0 | 923.7911 | 903.7219 | 943.8604 | 883.6526 | 963.9296 |

#### psd-tools-blend-range-api — hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;psd-tools-blend-range-api&quot;,&quot;01595992c5f4d4695251fdf58b3edb5302d3ba46&quot;,&quot;sha256:fbfcc5b7e68a2d8fd97688c69808049d582113368f388929d7d46ac44a592cd9&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 229744.9 | 205186.7 | 254303 | 180628.6 | 278861.1 |
| Model (ms) | 2 | 0 | 189401.6 | 169318.9 | 209484.3 | 149236.2 | 229567 |
| Non-model (ms) | 2 | 0 | 28502.92 | 24048.67 | 32957.16 | 19594.42 | 37411.41 |
| Startup (ms) | 2 | 0 | 11840.32 | 11819.14 | 11861.51 | 11797.95 | 11882.69 |
| First byte (ms) | 2 | 0 | 949.7405 | 925.0156 | 974.4654 | 900.2907 | 999.1903 |
| API turns | 2 | 0 | 39 | 36 | 42 | 33 | 45 |
| Input tokens | 2 | 0 | 2967020 | 2681955 | 3252086 | 2396889 | 3537151 |
| Output tokens | 2 | 0 | 43453 | 39117.5 | 47788.5 | 34782 | 52124 |
| Cached input (%) | 2 | 0 | 97.17297 | 96.92648 | 97.41946 | 96.67999 | 97.66595 |
| Static cost (USD) | 2 | 0 | 0.04688986 | 0.04332377 | 0.05045594 | 0.03975769 | 0.05402203 |
| Model request count | 2 | 0 | 39 | 36 | 42 | 33 | 45 |
| Within-run median request duration (ms) | 2 | 0 | 2914.034 | 2684.402 | 3143.667 | 2454.769 | 3373.3 |
| Within-run median request wait (ms) | 2 | 0 | 949.7405 | 925.0156 | 974.4654 | 900.2907 | 999.1903 |
| Within-run median request transfer (ms) | 2 | 0 | 1855.973 | 1667.764 | 2044.182 | 1479.556 | 2232.39 |
| Within-run median inter-request gap (ms) | 2 | 0 | 192.1418 | 191.783 | 192.5007 | 191.4242 | 192.8595 |
| Largest request duration (ms) | 2 | 0 | 29661.86 | 28933.2 | 30390.51 | 28204.55 | 31119.16 |
| Largest inter-request gap (ms) | 2 | 0 | 6613.511 | 5269.269 | 7957.753 | 3925.027 | 9301.995 |
| Time after last model response (ms) | 2 | 0 | 742.4695 | 704.0128 | 780.9263 | 665.556 | 819.3831 |

#### superjson-error-stack-serialization — hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 — Pass (completed)

Selected attempts: 1. Task identity: \[&quot;superjson-error-stack-serialization&quot;,&quot;f143004734ea2dd4090e45013a07f091f5bbaee7&quot;,&quot;sha256:dcc10590630fcc927468099eb5118e4bc7170a1f12e01ca5c9404011de072444&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 300077.4 | unavailable | unavailable | 300077.4 | 300077.4 |
| Model (ms) | 1 | 0 | 272757.7 | unavailable | unavailable | 272757.7 | 272757.7 |
| Non-model (ms) | 1 | 0 | 15214.92 | unavailable | unavailable | 15214.92 | 15214.92 |
| Startup (ms) | 1 | 0 | 12104.76 | unavailable | unavailable | 12104.76 | 12104.76 |
| First byte (ms) | 1 | 0 | 1024.646 | unavailable | unavailable | 1024.646 | 1024.646 |
| API turns | 1 | 0 | 21 | unavailable | unavailable | 21 | 21 |
| Input tokens | 1 | 0 | 1587591 | unavailable | unavailable | 1587591 | 1587591 |
| Output tokens | 1 | 0 | 68131 | unavailable | unavailable | 68131 | 68131 |
| Cached input (%) | 1 | 0 | 96.41173 | unavailable | unavailable | 96.41173 | 96.41173 |
| Static cost (USD) | 1 | 0 | 0.05401552 | unavailable | unavailable | 0.05401552 | 0.05401552 |
| Model request count | 1 | 0 | 21 | unavailable | unavailable | 21 | 21 |
| Within-run median request duration (ms) | 1 | 0 | 4766.861 | unavailable | unavailable | 4766.861 | 4766.861 |
| Within-run median request wait (ms) | 1 | 0 | 1024.646 | unavailable | unavailable | 1024.646 | 1024.646 |
| Within-run median request transfer (ms) | 1 | 0 | 3852.16 | unavailable | unavailable | 3852.16 | 3852.16 |
| Within-run median inter-request gap (ms) | 1 | 0 | 220.1411 | unavailable | unavailable | 220.1411 | 220.1411 |
| Largest request duration (ms) | 1 | 0 | 81724.06 | unavailable | unavailable | 81724.06 | 81724.06 |
| Largest inter-request gap (ms) | 1 | 0 | 2285.71 | unavailable | unavailable | 2285.71 | 2285.71 |
| Time after last model response (ms) | 1 | 0 | 1041.119 | unavailable | unavailable | 1041.119 | 1041.119 |

#### superjson-error-stack-serialization — hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 — Verification failure (verify_error)

Selected attempts: 1. Task identity: \[&quot;superjson-error-stack-serialization&quot;,&quot;f143004734ea2dd4090e45013a07f091f5bbaee7&quot;,&quot;sha256:dcc10590630fcc927468099eb5118e4bc7170a1f12e01ca5c9404011de072444&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 258079.4 | unavailable | unavailable | 258079.4 | 258079.4 |
| Model (ms) | 1 | 0 | 239683 | unavailable | unavailable | 239683 | 239683 |
| Non-model (ms) | 1 | 0 | 6235.405 | unavailable | unavailable | 6235.405 | 6235.405 |
| Startup (ms) | 1 | 0 | 12161 | unavailable | unavailable | 12161 | 12161 |
| First byte (ms) | 1 | 0 | 1148.431 | unavailable | unavailable | 1148.431 | 1148.431 |
| API turns | 1 | 0 | 15 | unavailable | unavailable | 15 | 15 |
| Input tokens | 1 | 0 | 962191 | unavailable | unavailable | 962191 | 962191 |
| Output tokens | 1 | 0 | 58801 | unavailable | unavailable | 58801 | 58801 |
| Cached input (%) | 1 | 0 | 93.14741 | unavailable | unavailable | 93.14741 | 93.14741 |
| Static cost (USD) | 1 | 0 | 0.04785962 | unavailable | unavailable | 0.04785962 | 0.04785962 |
| Model request count | 1 | 0 | 15 | unavailable | unavailable | 15 | 15 |
| Within-run median request duration (ms) | 1 | 0 | 6092.319 | unavailable | unavailable | 6092.319 | 6092.319 |
| Within-run median request wait (ms) | 1 | 0 | 1148.431 | unavailable | unavailable | 1148.431 | 1148.431 |
| Within-run median request transfer (ms) | 1 | 0 | 4934.119 | unavailable | unavailable | 4934.119 | 4934.119 |
| Within-run median inter-request gap (ms) | 1 | 0 | 159.0303 | unavailable | unavailable | 159.0303 | 159.0303 |
| Largest request duration (ms) | 1 | 0 | 80745.09 | unavailable | unavailable | 80745.09 | 80745.09 |
| Largest inter-request gap (ms) | 1 | 0 | 2254.078 | unavailable | unavailable | 2254.078 | 2254.078 |
| Time after last model response (ms) | 1 | 0 | 1335.097 | unavailable | unavailable | 1335.097 | 1335.097 |

#### textual-richlog-follow-state — hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;textual-richlog-follow-state&quot;,&quot;a12215b791587a6d94227bd30a0e9291de932106&quot;,&quot;sha256:73fd3d800de9d5dae47edd9b5269e40966664b72d49d8f598964b8b91fdd0b92&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 463560.6 | 443016.3 | 484105 | 422472 | 504649.3 |
| Model (ms) | 2 | 0 | 259184.2 | 240610.7 | 277757.8 | 222037.2 | 296331.3 |
| Non-model (ms) | 2 | 0 | 191639.1 | 189179.6 | 194098.6 | 186720.1 | 196558.1 |
| Startup (ms) | 2 | 0 | 12737.3 | 12248.6 | 13226 | 11759.89 | 13714.7 |
| First byte (ms) | 2 | 0 | 967.7431 | 950.0584 | 985.4278 | 932.3737 | 1003.112 |
| API turns | 2 | 0 | 36.5 | 35.25 | 37.75 | 34 | 39 |
| Input tokens | 2 | 0 | 2733266 | 2453932 | 3012599 | 2174598 | 3291933 |
| Output tokens | 2 | 0 | 58525 | 54384 | 62666 | 50243 | 66807 |
| Cached input (%) | 2 | 0 | 97.40398 | 97.31566 | 97.49229 | 97.22735 | 97.5806 |
| Static cost (USD) | 2 | 0 | 0.05360031 | 0.04956656 | 0.05763406 | 0.04553281 | 0.06166781 |
| Model request count | 2 | 0 | 36.5 | 35.25 | 37.75 | 34 | 39 |
| Within-run median request duration (ms) | 2 | 0 | 3229.462 | 3069.309 | 3389.615 | 2909.156 | 3549.768 |
| Within-run median request wait (ms) | 2 | 0 | 967.7431 | 950.0584 | 985.4278 | 932.3737 | 1003.112 |
| Within-run median request transfer (ms) | 2 | 0 | 2131.64 | 1958.612 | 2304.667 | 1785.585 | 2477.694 |
| Within-run median inter-request gap (ms) | 2 | 0 | 338.5635 | 338.1134 | 339.0136 | 337.6633 | 339.4637 |
| Largest request duration (ms) | 2 | 0 | 88266.73 | 85381.81 | 91151.65 | 82496.89 | 94036.56 |
| Largest inter-request gap (ms) | 2 | 0 | 165996.6 | 165131.5 | 166861.8 | 164266.3 | 167727 |
| Time after last model response (ms) | 2 | 0 | 876.4698 | 825.5112 | 927.4284 | 774.5527 | 978.3869 |

#### tomlkit-toml-table-converters — hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 — Pass (completed)

Selected attempts: 1. Task identity: \[&quot;tomlkit-toml-table-converters&quot;,&quot;962de91aaf103135f400e5108a798a59a10dc17e&quot;,&quot;sha256:68dd891458463c9f930dcbbd59b4442065c145d66ce3b5813af82ca5ec8f4966&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 333275.3 | unavailable | unavailable | 333275.3 | 333275.3 |
| Model (ms) | 1 | 0 | 312138.5 | unavailable | unavailable | 312138.5 | 312138.5 |
| Non-model (ms) | 1 | 0 | 9566.393 | unavailable | unavailable | 9566.393 | 9566.393 |
| Startup (ms) | 1 | 0 | 11570.41 | unavailable | unavailable | 11570.41 | 11570.41 |
| First byte (ms) | 1 | 0 | 942.6881 | unavailable | unavailable | 942.6881 | 942.6881 |
| API turns | 1 | 0 | 30 | unavailable | unavailable | 30 | 30 |
| Input tokens | 1 | 0 | 2363954 | unavailable | unavailable | 2363954 | 2363954 |
| Output tokens | 1 | 0 | 63349 | unavailable | unavailable | 63349 | 63349 |
| Cached input (%) | 1 | 0 | 96.52709 | unavailable | unavailable | 96.52709 | 96.52709 |
| Static cost (USD) | 1 | 0 | 0.05716967 | unavailable | unavailable | 0.05716967 | 0.05716967 |
| Model request count | 1 | 0 | 30 | unavailable | unavailable | 30 | 30 |
| Within-run median request duration (ms) | 1 | 0 | 3633.034 | unavailable | unavailable | 3633.034 | 3633.034 |
| Within-run median request wait (ms) | 1 | 0 | 942.6881 | unavailable | unavailable | 942.6881 | 942.6881 |
| Within-run median request transfer (ms) | 1 | 0 | 2578.046 | unavailable | unavailable | 2578.046 | 2578.046 |
| Within-run median inter-request gap (ms) | 1 | 0 | 166.1427 | unavailable | unavailable | 166.1427 | 166.1427 |
| Largest request duration (ms) | 1 | 0 | 129682.2 | unavailable | unavailable | 129682.2 | 129682.2 |
| Largest inter-request gap (ms) | 1 | 0 | 1695.226 | unavailable | unavailable | 1695.226 | 1695.226 |
| Time after last model response (ms) | 1 | 0 | 856.1274 | unavailable | unavailable | 856.1274 | 856.1274 |

#### tomlkit-toml-table-converters — hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 — Verification failure (verify_error)

Selected attempts: 1. Task identity: \[&quot;tomlkit-toml-table-converters&quot;,&quot;962de91aaf103135f400e5108a798a59a10dc17e&quot;,&quot;sha256:68dd891458463c9f930dcbbd59b4442065c145d66ce3b5813af82ca5ec8f4966&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 280311.8 | unavailable | unavailable | 280311.8 | 280311.8 |
| Model (ms) | 1 | 0 | 260318.9 | unavailable | unavailable | 260318.9 | 260318.9 |
| Non-model (ms) | 1 | 0 | 8000.815 | unavailable | unavailable | 8000.815 | 8000.815 |
| Startup (ms) | 1 | 0 | 11992.05 | unavailable | unavailable | 11992.05 | 11992.05 |
| First byte (ms) | 1 | 0 | 1008.625 | unavailable | unavailable | 1008.625 | 1008.625 |
| API turns | 1 | 0 | 30 | unavailable | unavailable | 30 | 30 |
| Input tokens | 1 | 0 | 2387703 | unavailable | unavailable | 2387703 | 2387703 |
| Output tokens | 1 | 0 | 58565 | unavailable | unavailable | 58565 | 58565 |
| Cached input (%) | 1 | 0 | 96.9608 | unavailable | unavailable | 96.9608 | 96.9608 |
| Static cost (USD) | 1 | 0 | 0.05296946 | unavailable | unavailable | 0.05296946 | 0.05296946 |
| Model request count | 1 | 0 | 30 | unavailable | unavailable | 30 | 30 |
| Within-run median request duration (ms) | 1 | 0 | 2208.116 | unavailable | unavailable | 2208.116 | 2208.116 |
| Within-run median request wait (ms) | 1 | 0 | 1008.625 | unavailable | unavailable | 1008.625 | 1008.625 |
| Within-run median request transfer (ms) | 1 | 0 | 1379.454 | unavailable | unavailable | 1379.454 | 1379.454 |
| Within-run median inter-request gap (ms) | 1 | 0 | 149.7172 | unavailable | unavailable | 149.7172 | 149.7172 |
| Largest request duration (ms) | 1 | 0 | 110488.7 | unavailable | unavailable | 110488.7 | 110488.7 |
| Largest inter-request gap (ms) | 1 | 0 | 1654.764 | unavailable | unavailable | 1654.764 | 1654.764 |
| Time after last model response (ms) | 1 | 0 | 911.2446 | unavailable | unavailable | 911.2446 | 911.2446 |

#### true-myth-iterable-collection-combinators — hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;true-myth-iterable-collection-combinators&quot;,&quot;5945ad1b96e228ff716275d8a273282101152508&quot;,&quot;sha256:0ecebbb45e561b37ee5d7bcbe80588427f4890fb80fffbbb73ca6b94c7cb8855&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 194159.4 | 187926.7 | 200392.1 | 181694 | 206624.8 |
| Model (ms) | 2 | 0 | 155273.6 | 148537.8 | 162009.5 | 141802 | 168745.3 |
| Non-model (ms) | 2 | 0 | 27395.15 | 26946.28 | 27844.03 | 26497.41 | 28292.9 |
| Startup (ms) | 2 | 0 | 11490.58 | 11436.31 | 11544.86 | 11382.04 | 11599.13 |
| First byte (ms) | 2 | 0 | 1053.695 | 1043.723 | 1063.667 | 1033.752 | 1073.638 |
| API turns | 2 | 0 | 24 | 23 | 25 | 22 | 26 |
| Input tokens | 2 | 0 | 3056894 | 2904913 | 3208874 | 2752932 | 3360855 |
| Output tokens | 2 | 0 | 40215.5 | 39587.25 | 40843.75 | 38959 | 41472 |
| Cached input (%) | 2 | 0 | 95.41337 | 95.14178 | 95.68495 | 94.8702 | 95.95653 |
| Static cost (USD) | 2 | 0 | 0.05366793 | 0.05303073 | 0.05430513 | 0.05239354 | 0.05494233 |
| Model request count | 2 | 0 | 24 | 23 | 25 | 22 | 26 |
| Within-run median request duration (ms) | 2 | 0 | 2636.817 | 2434.502 | 2839.131 | 2232.187 | 3041.446 |
| Within-run median request wait (ms) | 2 | 0 | 1053.695 | 1043.723 | 1063.667 | 1033.752 | 1073.638 |
| Within-run median request transfer (ms) | 2 | 0 | 1490.135 | 1320.238 | 1660.031 | 1150.342 | 1829.928 |
| Within-run median inter-request gap (ms) | 2 | 0 | 147.7678 | 147.7467 | 147.7888 | 147.7256 | 147.8099 |
| Largest request duration (ms) | 2 | 0 | 40758.76 | 38294.88 | 43222.63 | 35831.01 | 45686.51 |
| Largest inter-request gap (ms) | 2 | 0 | 7364.552 | 6709.455 | 8019.65 | 6054.357 | 8674.748 |
| Time after last model response (ms) | 2 | 0 | 885.8833 | 880.9768 | 890.7898 | 876.0704 | 895.6962 |

#### cattrs-partial-structuring-recovery — omp @ omp/19.6.1 — Verification failure (verify_error)

Selected attempts: 2. Task identity: \[&quot;cattrs-partial-structuring-recovery&quot;,&quot;91df27b2a20f26c35777a92f4555438b62c06345&quot;,&quot;sha256:b985f2bd17e9e80bee0fa9b7c0747b2ded92d54d070b32ebfe102e8829a44076&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 329008.7 | 285608.9 | 372408.4 | 242209.2 | 415808.1 |
| Model (ms) | 2 | 0 | 303415.8 | 258190.1 | 348641.6 | 212964.3 | 393867.4 |
| Non-model (ms) | 2 | 0 | 24347.89 | 22533.32 | 26162.47 | 20718.74 | 27977.05 |
| Startup (ms) | 2 | 0 | 1244.928 | 1233.451 | 1256.404 | 1221.974 | 1267.881 |
| First byte (ms) | 2 | 0 | 996.9667 | 915.5722 | 1078.361 | 834.1776 | 1159.756 |
| API turns | 2 | 0 | 57.5 | 52.25 | 62.75 | 47 | 68 |
| Input tokens | 2 | 0 | 4563426 | 3562371 | 5564480 | 2561316 | 6565535 |
| Output tokens | 2 | 0 | 63448 | 55556 | 71340 | 47664 | 79232 |
| Cached input (%) | 2 | 0 | 98.03627 | 97.73309 | 98.33945 | 97.42991 | 98.64262 |
| Static cost (USD) | 2 | 0 | 0.06314768 | 0.05455337 | 0.07174199 | 0.04595906 | 0.0803363 |
| Model request count | 2 | 0 | 57.5 | 52.25 | 62.75 | 47 | 68 |
| Within-run median request duration (ms) | 2 | 0 | 2024.499 | 1795.629 | 2253.369 | 1566.759 | 2482.238 |
| Within-run median request wait (ms) | 2 | 0 | 996.9667 | 915.5722 | 1078.361 | 834.1776 | 1159.756 |
| Within-run median request transfer (ms) | 2 | 0 | 889.4673 | 772.1774 | 1006.757 | 654.8875 | 1124.047 |
| Within-run median inter-request gap (ms) | 2 | 0 | 52.16211 | 47.65957 | 56.66465 | 43.15703 | 61.16718 |
| Largest request duration (ms) | 2 | 0 | 47899.69 | 38832.16 | 56967.21 | 29764.63 | 66034.74 |
| Largest inter-request gap (ms) | 2 | 0 | 8271.865 | 4518.963 | 12024.77 | 766.0623 | 15777.67 |
| Time after last model response (ms) | 2 | 0 | 205.033 | 201.6351 | 208.431 | 198.2371 | 211.829 |

#### happy-dom-deterministic-intersectionobserver — omp @ omp/19.6.1 — Pass (completed)

Selected attempts: 1. Task identity: \[&quot;happy-dom-deterministic-intersectionobserver&quot;,&quot;32b2a8e60eab482c023af377160bf294d6da0318&quot;,&quot;sha256:a4df294272f2165ce894306ab1eec5284fe426ddaa66cf08bb3c4755a9f8faa2&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 210406.1 | unavailable | unavailable | 210406.1 | 210406.1 |
| Model (ms) | 1 | 0 | 186907 | unavailable | unavailable | 186907 | 186907 |
| Non-model (ms) | 1 | 0 | 21720.08 | unavailable | unavailable | 21720.08 | 21720.08 |
| Startup (ms) | 1 | 0 | 1779.033 | unavailable | unavailable | 1779.033 | 1779.033 |
| First byte (ms) | 1 | 0 | 857.7776 | unavailable | unavailable | 857.7776 | 857.7776 |
| API turns | 1 | 0 | 30 | unavailable | unavailable | 30 | 30 |
| Input tokens | 1 | 0 | 1017593 | unavailable | unavailable | 1017593 | 1017593 |
| Output tokens | 1 | 0 | 39575 | unavailable | unavailable | 39575 | 39575 |
| Cached input (%) | 1 | 0 | 95.69877 | unavailable | unavailable | 95.69877 | 95.69877 |
| Static cost (USD) | 1 | 0 | 0.03323182 | unavailable | unavailable | 0.03323182 | 0.03323182 |
| Model request count | 1 | 0 | 30 | unavailable | unavailable | 30 | 30 |
| Within-run median request duration (ms) | 1 | 0 | 2225.948 | unavailable | unavailable | 2225.948 | 2225.948 |
| Within-run median request wait (ms) | 1 | 0 | 857.7776 | unavailable | unavailable | 857.7776 | 857.7776 |
| Within-run median request transfer (ms) | 1 | 0 | 1113.859 | unavailable | unavailable | 1113.859 | 1113.859 |
| Within-run median inter-request gap (ms) | 1 | 0 | 222.3265 | unavailable | unavailable | 222.3265 | 222.3265 |
| Largest request duration (ms) | 1 | 0 | 41960.58 | unavailable | unavailable | 41960.58 | 41960.58 |
| Largest inter-request gap (ms) | 1 | 0 | 5046.069 | unavailable | unavailable | 5046.069 | 5046.069 |
| Time after last model response (ms) | 1 | 0 | 189.1451 | unavailable | unavailable | 189.1451 | 189.1451 |

#### happy-dom-deterministic-intersectionobserver — omp @ omp/19.6.1 — Verification failure (verify_error)

Selected attempts: 1. Task identity: \[&quot;happy-dom-deterministic-intersectionobserver&quot;,&quot;32b2a8e60eab482c023af377160bf294d6da0318&quot;,&quot;sha256:a4df294272f2165ce894306ab1eec5284fe426ddaa66cf08bb3c4755a9f8faa2&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 285539.2 | unavailable | unavailable | 285539.2 | 285539.2 |
| Model (ms) | 1 | 0 | 248286.2 | unavailable | unavailable | 248286.2 | 248286.2 |
| Non-model (ms) | 1 | 0 | 35352.59 | unavailable | unavailable | 35352.59 | 35352.59 |
| Startup (ms) | 1 | 0 | 1900.431 | unavailable | unavailable | 1900.431 | 1900.431 |
| First byte (ms) | 1 | 0 | 923.5376 | unavailable | unavailable | 923.5376 | 923.5376 |
| API turns | 1 | 0 | 66 | unavailable | unavailable | 66 | 66 |
| Input tokens | 1 | 0 | 3973654 | unavailable | unavailable | 3973654 | 3973654 |
| Output tokens | 1 | 0 | 52098 | unavailable | unavailable | 52098 | 52098 |
| Cached input (%) | 1 | 0 | 98.31475 | unavailable | unavailable | 98.31475 | 98.31475 |
| Static cost (USD) | 1 | 0 | 0.05302376 | unavailable | unavailable | 0.05302376 | 0.05302376 |
| Model request count | 1 | 0 | 66 | unavailable | unavailable | 66 | 66 |
| Within-run median request duration (ms) | 1 | 0 | 1557.131 | unavailable | unavailable | 1557.131 | 1557.131 |
| Within-run median request wait (ms) | 1 | 0 | 923.5376 | unavailable | unavailable | 923.5376 | 923.5376 |
| Within-run median request transfer (ms) | 1 | 0 | 584.6776 | unavailable | unavailable | 584.6776 | 584.6776 |
| Within-run median inter-request gap (ms) | 1 | 0 | 22.23551 | unavailable | unavailable | 22.23551 | 22.23551 |
| Largest request duration (ms) | 1 | 0 | 31387.96 | unavailable | unavailable | 31387.96 | 31387.96 |
| Largest inter-request gap (ms) | 1 | 0 | 4476.12 | unavailable | unavailable | 4476.12 | 4476.12 |
| Time after last model response (ms) | 1 | 0 | 204.7483 | unavailable | unavailable | 204.7483 | 204.7483 |

#### ink-grid-box-layout — omp @ omp/19.6.1 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;ink-grid-box-layout&quot;,&quot;477fda7df7781406d2ba046eb48dd5391e964b72&quot;,&quot;sha256:73daa7eb11dec0d43e523434d28a66ee9d3ac063fda33d9e26183d867739dbb1&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 360524.3 | 344034.1 | 377014.5 | 327543.9 | 393504.7 |
| Model (ms) | 2 | 0 | 316741.5 | 298102.2 | 335380.8 | 279462.8 | 354020.2 |
| Non-model (ms) | 2 | 0 | 41917.23 | 39819.23 | 44015.23 | 37721.24 | 46113.22 |
| Startup (ms) | 2 | 0 | 1865.546 | 1814.404 | 1916.688 | 1763.262 | 1967.83 |
| First byte (ms) | 2 | 0 | 928.3645 | 893.5593 | 963.1697 | 858.7542 | 997.9748 |
| API turns | 2 | 0 | 53.5 | 51.75 | 55.25 | 50 | 57 |
| Input tokens | 2 | 0 | 3608079 | 3332465 | 3883692 | 3056852 | 4159305 |
| Output tokens | 2 | 0 | 68431 | 64205 | 72657 | 59979 | 76883 |
| Cached input (%) | 2 | 0 | 98.26155 | 98.15794 | 98.36515 | 98.05434 | 98.46876 |
| Static cost (USD) | 2 | 0 | 0.06093546 | 0.0574182 | 0.06445273 | 0.05390093 | 0.06797 |
| Model request count | 2 | 0 | 53.5 | 51.75 | 55.25 | 50 | 57 |
| Within-run median request duration (ms) | 2 | 0 | 2145.397 | 2062.955 | 2227.838 | 1980.514 | 2310.279 |
| Within-run median request wait (ms) | 2 | 0 | 928.3645 | 893.5593 | 963.1697 | 858.7542 | 997.9748 |
| Within-run median request transfer (ms) | 2 | 0 | 1223.547 | 1132.751 | 1314.344 | 1041.954 | 1405.14 |
| Within-run median inter-request gap (ms) | 2 | 0 | 362.1236 | 238.9513 | 485.2959 | 115.7791 | 608.4682 |
| Largest request duration (ms) | 2 | 0 | 66181.75 | 57381.12 | 74982.37 | 48580.5 | 83782.99 |
| Largest inter-request gap (ms) | 2 | 0 | 9649.901 | 7849.185 | 11450.62 | 6048.468 | 13251.33 |
| Time after last model response (ms) | 2 | 0 | 217.8347 | 213.5021 | 222.1674 | 209.1694 | 226.5001 |

#### psd-tools-blend-range-api — omp @ omp/19.6.1 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;psd-tools-blend-range-api&quot;,&quot;01595992c5f4d4695251fdf58b3edb5302d3ba46&quot;,&quot;sha256:fbfcc5b7e68a2d8fd97688c69808049d582113368f388929d7d46ac44a592cd9&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 184657 | 161191.4 | 208122.6 | 137725.7 | 231588.2 |
| Model (ms) | 2 | 0 | 161773.2 | 142577.1 | 180969.3 | 123381 | 200165.4 |
| Non-model (ms) | 2 | 0 | 21553.53 | 17308 | 25799.05 | 13062.47 | 30044.58 |
| Startup (ms) | 2 | 0 | 1330.19 | 1306.214 | 1354.166 | 1282.238 | 1378.142 |
| First byte (ms) | 2 | 0 | 870.1564 | 863.9248 | 876.388 | 857.6932 | 882.6196 |
| API turns | 2 | 0 | 38.5 | 36.75 | 40.25 | 35 | 42 |
| Input tokens | 2 | 0 | 1979428 | 1688344 | 2270513 | 1397259 | 2561597 |
| Output tokens | 2 | 0 | 37164 | 32565 | 41763 | 27966 | 46362 |
| Cached input (%) | 2 | 0 | 96.62514 | 96.31054 | 96.93973 | 95.99595 | 97.25433 |
| Static cost (USD) | 2 | 0 | 0.03751826 | 0.03335692 | 0.0416796 | 0.02919559 | 0.04584094 |
| Model request count | 2 | 0 | 38.5 | 36.75 | 40.25 | 35 | 42 |
| Within-run median request duration (ms) | 2 | 0 | 1879.103 | 1747.411 | 2010.796 | 1615.718 | 2142.489 |
| Within-run median request wait (ms) | 2 | 0 | 870.1564 | 863.9248 | 876.388 | 857.6932 | 882.6196 |
| Within-run median request transfer (ms) | 2 | 0 | 925.9026 | 819.6769 | 1032.128 | 713.4512 | 1138.354 |
| Within-run median inter-request gap (ms) | 2 | 0 | 133.0214 | 91.41139 | 174.6314 | 49.80137 | 216.2415 |
| Largest request duration (ms) | 2 | 0 | 31669.32 | 29637.1 | 33701.54 | 27604.88 | 35733.76 |
| Largest inter-request gap (ms) | 2 | 0 | 6881.944 | 5306.824 | 8457.064 | 3731.704 | 10032.18 |
| Time after last model response (ms) | 2 | 0 | 208.4214 | 204.4637 | 212.379 | 200.506 | 216.3367 |

#### superjson-error-stack-serialization — omp @ omp/19.6.1 — Verification failure (verify_error)

Selected attempts: 2. Task identity: \[&quot;superjson-error-stack-serialization&quot;,&quot;f143004734ea2dd4090e45013a07f091f5bbaee7&quot;,&quot;sha256:dcc10590630fcc927468099eb5118e4bc7170a1f12e01ca5c9404011de072444&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 306162 | 301126.3 | 311197.7 | 296090.6 | 316233.4 |
| Model (ms) | 2 | 0 | 284091.9 | 277784.4 | 290399.5 | 271476.9 | 296707 |
| Non-model (ms) | 2 | 0 | 20227.58 | 18958.67 | 21496.49 | 17689.75 | 22765.4 |
| Startup (ms) | 2 | 0 | 1842.478 | 1839.577 | 1845.378 | 1836.677 | 1848.278 |
| First byte (ms) | 2 | 0 | 921.2197 | 919.5569 | 922.8824 | 917.8941 | 924.5452 |
| API turns | 2 | 0 | 33.5 | 32.25 | 34.75 | 31 | 36 |
| Input tokens | 2 | 0 | 1714963 | 1634024 | 1795903 | 1553084 | 1876842 |
| Output tokens | 2 | 0 | 67940 | 66381.5 | 69498.5 | 64823 | 71057 |
| Cached input (%) | 2 | 0 | 97.28598 | 97.02981 | 97.54215 | 96.77365 | 97.79832 |
| Static cost (USD) | 2 | 0 | 0.05262899 | 0.05161383 | 0.05364416 | 0.05059866 | 0.05465933 |
| Model request count | 2 | 0 | 33.5 | 32.25 | 34.75 | 31 | 36 |
| Within-run median request duration (ms) | 2 | 0 | 2217.029 | 2195.683 | 2238.375 | 2174.336 | 2259.722 |
| Within-run median request wait (ms) | 2 | 0 | 921.2197 | 919.5569 | 922.8824 | 917.8941 | 924.5452 |
| Within-run median request transfer (ms) | 2 | 0 | 1211.433 | 1184.959 | 1237.908 | 1158.485 | 1264.382 |
| Within-run median inter-request gap (ms) | 2 | 0 | 324.3111 | 174.0136 | 474.6085 | 23.71614 | 624.906 |
| Largest request duration (ms) | 2 | 0 | 120336 | 110084.8 | 130587.3 | 99833.63 | 140838.5 |
| Largest inter-request gap (ms) | 2 | 0 | 2666.259 | 2626.683 | 2705.835 | 2587.107 | 2745.412 |
| Time after last model response (ms) | 2 | 0 | 280.4029 | 247.4432 | 313.3626 | 214.4835 | 346.3223 |

#### textual-richlog-follow-state — omp @ omp/19.6.1 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;textual-richlog-follow-state&quot;,&quot;a12215b791587a6d94227bd30a0e9291de932106&quot;,&quot;sha256:73fd3d800de9d5dae47edd9b5269e40966664b72d49d8f598964b8b91fdd0b92&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 401672.5 | 386132.7 | 417212.3 | 370592.9 | 432752.2 |
| Model (ms) | 2 | 0 | 343537.9 | 334731 | 352344.7 | 325924.1 | 361151.6 |
| Non-model (ms) | 2 | 0 | 56899.81 | 50179.45 | 63620.18 | 43459.09 | 70340.54 |
| Startup (ms) | 2 | 0 | 1234.836 | 1222.239 | 1247.434 | 1209.641 | 1260.032 |
| First byte (ms) | 2 | 0 | 1022.689 | 1007.595 | 1037.782 | 992.5015 | 1052.876 |
| API turns | 2 | 0 | 67.5 | 65.25 | 69.75 | 63 | 72 |
| Input tokens | 2 | 0 | 5703484 | 5413899 | 5993070 | 5124313 | 6282655 |
| Output tokens | 2 | 0 | 74982 | 74169.5 | 75794.5 | 73357 | 76607 |
| Cached input (%) | 2 | 0 | 98.36057 | 98.2552 | 98.46595 | 98.14982 | 98.57132 |
| Static cost (USD) | 2 | 0 | 0.0756654 | 0.07449473 | 0.07683607 | 0.07332406 | 0.07800674 |
| Model request count | 2 | 0 | 67.5 | 65.25 | 69.75 | 63 | 72 |
| Within-run median request duration (ms) | 2 | 0 | 2901.312 | 2812.804 | 2989.819 | 2724.297 | 3078.326 |
| Within-run median request wait (ms) | 2 | 0 | 1022.689 | 1007.595 | 1037.782 | 992.5015 | 1052.876 |
| Within-run median request transfer (ms) | 2 | 0 | 1779.501 | 1640.814 | 1918.188 | 1502.128 | 2056.874 |
| Within-run median inter-request gap (ms) | 2 | 0 | 610.3228 | 603.1156 | 617.5299 | 595.9085 | 624.737 |
| Largest request duration (ms) | 2 | 0 | 42962.8 | 41104.75 | 44820.85 | 39246.7 | 46678.9 |
| Largest inter-request gap (ms) | 2 | 0 | 7981.878 | 6792.443 | 9171.312 | 5603.009 | 10360.75 |
| Time after last model response (ms) | 2 | 0 | 204.3593 | 197.2858 | 211.4327 | 190.2124 | 218.5061 |

#### tomlkit-toml-table-converters — omp @ omp/19.6.1 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;tomlkit-toml-table-converters&quot;,&quot;962de91aaf103135f400e5108a798a59a10dc17e&quot;,&quot;sha256:68dd891458463c9f930dcbbd59b4442065c145d66ce3b5813af82ca5ec8f4966&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 449413.3 | 438185.6 | 460640.9 | 426958 | 471868.6 |
| Model (ms) | 2 | 0 | 421029.4 | 411074.4 | 430984.3 | 401119.5 | 440939.2 |
| Non-model (ms) | 2 | 0 | 26952.95 | 25608.93 | 28296.98 | 24264.91 | 29641 |
| Startup (ms) | 2 | 0 | 1430.969 | 1359.663 | 1502.275 | 1288.357 | 1573.581 |
| First byte (ms) | 2 | 0 | 1021.678 | 1020.254 | 1023.102 | 1018.83 | 1024.526 |
| API turns | 2 | 0 | 55.5 | 54.25 | 56.75 | 53 | 58 |
| Input tokens | 2 | 0 | 4233347 | 4041935 | 4424760 | 3850522 | 4616172 |
| Output tokens | 2 | 0 | 87540 | 86918 | 88162 | 86296 | 88784 |
| Cached input (%) | 2 | 0 | 98.4658 | 98.42205 | 98.50954 | 98.37831 | 98.55329 |
| Static cost (USD) | 2 | 0 | 0.07482064 | 0.0739157 | 0.07572559 | 0.07301075 | 0.07663054 |
| Model request count | 2 | 0 | 55.5 | 54.25 | 56.75 | 53 | 58 |
| Within-run median request duration (ms) | 2 | 0 | 3135.687 | 3064.675 | 3206.699 | 2993.663 | 3277.711 |
| Within-run median request wait (ms) | 2 | 0 | 1021.678 | 1020.254 | 1023.102 | 1018.83 | 1024.526 |
| Within-run median request transfer (ms) | 2 | 0 | 1906.404 | 1843.222 | 1969.586 | 1780.039 | 2032.769 |
| Within-run median inter-request gap (ms) | 2 | 0 | 642.6469 | 642.1614 | 643.1324 | 641.676 | 643.6179 |
| Largest request duration (ms) | 2 | 0 | 70746.09 | 65892.92 | 75599.26 | 61039.75 | 80452.42 |
| Largest inter-request gap (ms) | 2 | 0 | 2136.768 | 1961.9 | 2311.636 | 1787.032 | 2486.504 |
| Time after last model response (ms) | 2 | 0 | 203.1116 | 199.5451 | 206.6781 | 195.9785 | 210.2446 |

#### true-myth-iterable-collection-combinators — omp @ omp/19.6.1 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;true-myth-iterable-collection-combinators&quot;,&quot;5945ad1b96e228ff716275d8a273282101152508&quot;,&quot;sha256:0ecebbb45e561b37ee5d7bcbe80588427f4890fb80fffbbb73ca6b94c7cb8855&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 287804.8 | 286080.3 | 289529.2 | 284355.9 | 291253.6 |
| Model (ms) | 2 | 0 | 247832.4 | 244787.3 | 250877.4 | 241742.3 | 253922.4 |
| Non-model (ms) | 2 | 0 | 38638.93 | 37354.22 | 39923.64 | 36069.52 | 41208.35 |
| Startup (ms) | 2 | 0 | 1333.471 | 1297.564 | 1369.378 | 1261.656 | 1405.285 |
| First byte (ms) | 2 | 0 | 1007.58 | 1000.704 | 1014.456 | 993.8278 | 1021.332 |
| API turns | 2 | 0 | 55.5 | 52.25 | 58.75 | 49 | 62 |
| Input tokens | 2 | 0 | 6204131 | 5634881 | 6773380 | 5065631 | 7342630 |
| Output tokens | 2 | 0 | 56090.5 | 55481.75 | 56699.25 | 54873 | 57308 |
| Cached input (%) | 2 | 0 | 97.98873 | 97.86457 | 98.1129 | 97.7404 | 98.23706 |
| Static cost (USD) | 2 | 0 | 0.070194 | 0.06830088 | 0.07208713 | 0.06640775 | 0.07398025 |
| Model request count | 2 | 0 | 55.5 | 52.25 | 58.75 | 49 | 62 |
| Within-run median request duration (ms) | 2 | 0 | 1951.988 | 1877.355 | 2026.621 | 1802.722 | 2101.254 |
| Within-run median request wait (ms) | 2 | 0 | 1007.58 | 1000.704 | 1014.456 | 993.8278 | 1021.332 |
| Within-run median request transfer (ms) | 2 | 0 | 879.3218 | 822.4525 | 936.1912 | 765.5831 | 993.0605 |
| Within-run median inter-request gap (ms) | 2 | 0 | 71.90945 | 56.77852 | 87.04037 | 41.6476 | 102.1713 |
| Largest request duration (ms) | 2 | 0 | 37192.8 | 36232.03 | 38153.58 | 35271.25 | 39114.36 |
| Largest inter-request gap (ms) | 2 | 0 | 6360.33 | 6266.041 | 6454.618 | 6171.753 | 6548.906 |
| Time after last model response (ms) | 2 | 0 | 205.839 | 203.1612 | 208.5168 | 200.4835 | 211.1945 |

#### cattrs-partial-structuring-recovery — pi @ 1.10.0 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;cattrs-partial-structuring-recovery&quot;,&quot;91df27b2a20f26c35777a92f4555438b62c06345&quot;,&quot;sha256:b985f2bd17e9e80bee0fa9b7c0747b2ded92d54d070b32ebfe102e8829a44076&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 237700.8 | 228965.9 | 246435.6 | 220231.1 | 255170.5 |
| Model (ms) | 2 | 0 | 204089.8 | 196867 | 211312.6 | 189644.2 | 218535.5 |
| Non-model (ms) | 2 | 0 | 33139.77 | 31632.05 | 34647.49 | 30124.32 | 36155.22 |
| Startup (ms) | 2 | 0 | 471.1992 | 466.8931 | 475.5053 | 462.587 | 479.8114 |
| First byte (ms) | 2 | 0 | 929.7565 | 912.3823 | 947.1307 | 895.0081 | 964.5049 |
| API turns | 2 | 0 | 31.5 | 28.75 | 34.25 | 26 | 37 |
| Input tokens | 2 | 0 | 2127044 | 1867480 | 2386608 | 1607916 | 2646172 |
| Output tokens | 2 | 0 | 46627 | 44849 | 48405 | 43071 | 50183 |
| Cached input (%) | 2 | 0 | 97.18609 | 96.91397 | 97.4582 | 96.64186 | 97.73031 |
| Static cost (USD) | 2 | 0 | 0.04274045 | 0.0406721 | 0.04480879 | 0.03860376 | 0.04687714 |
| Model request count | 2 | 0 | 31.5 | 28.75 | 34.25 | 26 | 37 |
| Within-run median request duration (ms) | 2 | 0 | 2312.003 | 2210.938 | 2413.068 | 2109.873 | 2514.133 |
| Within-run median request wait (ms) | 2 | 0 | 929.7565 | 912.3823 | 947.1307 | 895.0081 | 964.5049 |
| Within-run median request transfer (ms) | 2 | 0 | 1334.375 | 1170.644 | 1498.106 | 1006.913 | 1661.837 |
| Within-run median inter-request gap (ms) | 2 | 0 | 32.03842 | 31.22354 | 32.8533 | 30.40865 | 33.66819 |
| Largest request duration (ms) | 2 | 0 | 43815.08 | 37530.04 | 50100.12 | 31245 | 56385.16 |
| Largest inter-request gap (ms) | 2 | 0 | 21102.6 | 18247.69 | 23957.5 | 15392.79 | 26812.4 |
| Time after last model response (ms) | 2 | 0 | 125.28 | 120.6317 | 129.9283 | 115.9834 | 134.5766 |

#### happy-dom-deterministic-intersectionobserver — pi @ 1.10.0 — Pass (completed)

Selected attempts: 1. Task identity: \[&quot;happy-dom-deterministic-intersectionobserver&quot;,&quot;32b2a8e60eab482c023af377160bf294d6da0318&quot;,&quot;sha256:a4df294272f2165ce894306ab1eec5284fe426ddaa66cf08bb3c4755a9f8faa2&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 312692 | unavailable | unavailable | 312692 | 312692 |
| Model (ms) | 1 | 0 | 284327.4 | unavailable | unavailable | 284327.4 | 284327.4 |
| Non-model (ms) | 1 | 0 | 27368.59 | unavailable | unavailable | 27368.59 | 27368.59 |
| Startup (ms) | 1 | 0 | 996.0399 | unavailable | unavailable | 996.0399 | 996.0399 |
| First byte (ms) | 1 | 0 | 1049.441 | unavailable | unavailable | 1049.441 | 1049.441 |
| API turns | 1 | 0 | 47 | unavailable | unavailable | 47 | 47 |
| Input tokens | 1 | 0 | 2746247 | unavailable | unavailable | 2746247 | 2746247 |
| Output tokens | 1 | 0 | 56163 | unavailable | unavailable | 56163 | 56163 |
| Cached input (%) | 1 | 0 | 97.16125 | unavailable | unavailable | 97.16125 | 97.16125 |
| Static cost (USD) | 1 | 0 | 0.05339651 | unavailable | unavailable | 0.05339651 | 0.05339651 |
| Model request count | 1 | 0 | 47 | unavailable | unavailable | 47 | 47 |
| Within-run median request duration (ms) | 1 | 0 | 3036.92 | unavailable | unavailable | 3036.92 | 3036.92 |
| Within-run median request wait (ms) | 1 | 0 | 1049.441 | unavailable | unavailable | 1049.441 | 1049.441 |
| Within-run median request transfer (ms) | 1 | 0 | 1875.69 | unavailable | unavailable | 1875.69 | 1875.69 |
| Within-run median inter-request gap (ms) | 1 | 0 | 19.64385 | unavailable | unavailable | 19.64385 | 19.64385 |
| Largest request duration (ms) | 1 | 0 | 34693.28 | unavailable | unavailable | 34693.28 | 34693.28 |
| Largest inter-request gap (ms) | 1 | 0 | 4632.279 | unavailable | unavailable | 4632.279 | 4632.279 |
| Time after last model response (ms) | 1 | 0 | 139.0062 | unavailable | unavailable | 139.0062 | 139.0062 |

#### happy-dom-deterministic-intersectionobserver — pi @ 1.10.0 — Verification failure (verify_error)

Selected attempts: 1. Task identity: \[&quot;happy-dom-deterministic-intersectionobserver&quot;,&quot;32b2a8e60eab482c023af377160bf294d6da0318&quot;,&quot;sha256:a4df294272f2165ce894306ab1eec5284fe426ddaa66cf08bb3c4755a9f8faa2&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 320707.6 | unavailable | unavailable | 320707.6 | 320707.6 |
| Model (ms) | 1 | 0 | 290504.8 | unavailable | unavailable | 290504.8 | 290504.8 |
| Non-model (ms) | 1 | 0 | 29200.23 | unavailable | unavailable | 29200.23 | 29200.23 |
| Startup (ms) | 1 | 0 | 1002.646 | unavailable | unavailable | 1002.646 | 1002.646 |
| First byte (ms) | 1 | 0 | 887.6855 | unavailable | unavailable | 887.6855 | 887.6855 |
| API turns | 1 | 0 | 40 | unavailable | unavailable | 40 | 40 |
| Input tokens | 1 | 0 | 3107835 | unavailable | unavailable | 3107835 | 3107835 |
| Output tokens | 1 | 0 | 68169 | unavailable | unavailable | 68169 | 68169 |
| Cached input (%) | 1 | 0 | 97.93673 | unavailable | unavailable | 97.93673 | 97.93673 |
| Static cost (USD) | 1 | 0 | 0.05965099 | unavailable | unavailable | 0.05965099 | 0.05965099 |
| Model request count | 1 | 0 | 40 | unavailable | unavailable | 40 | 40 |
| Within-run median request duration (ms) | 1 | 0 | 2395.076 | unavailable | unavailable | 2395.076 | 2395.076 |
| Within-run median request wait (ms) | 1 | 0 | 887.6855 | unavailable | unavailable | 887.6855 | 887.6855 |
| Within-run median request transfer (ms) | 1 | 0 | 1723.164 | unavailable | unavailable | 1723.164 | 1723.164 |
| Within-run median inter-request gap (ms) | 1 | 0 | 32.70136 | unavailable | unavailable | 32.70136 | 32.70136 |
| Largest request duration (ms) | 1 | 0 | 36951.84 | unavailable | unavailable | 36951.84 | 36951.84 |
| Largest inter-request gap (ms) | 1 | 0 | 3925.541 | unavailable | unavailable | 3925.541 | 3925.541 |
| Time after last model response (ms) | 1 | 0 | 130.9833 | unavailable | unavailable | 130.9833 | 130.9833 |

#### ink-grid-box-layout — pi @ 1.10.0 — Pass (completed)

Selected attempts: 1. Task identity: \[&quot;ink-grid-box-layout&quot;,&quot;477fda7df7781406d2ba046eb48dd5391e964b72&quot;,&quot;sha256:73daa7eb11dec0d43e523434d28a66ee9d3ac063fda33d9e26183d867739dbb1&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 738881.5 | unavailable | unavailable | 738881.5 | 738881.5 |
| Model (ms) | 1 | 0 | 324266 | unavailable | unavailable | 324266 | 324266 |
| Non-model (ms) | 1 | 0 | 413711.2 | unavailable | unavailable | 413711.2 | 413711.2 |
| Startup (ms) | 1 | 0 | 904.2803 | unavailable | unavailable | 904.2803 | 904.2803 |
| First byte (ms) | 1 | 0 | 905.7699 | unavailable | unavailable | 905.7699 | 905.7699 |
| API turns | 1 | 0 | 54 | unavailable | unavailable | 54 | 54 |
| Input tokens | 1 | 0 | 4575427 | unavailable | unavailable | 4575427 | 4575427 |
| Output tokens | 1 | 0 | 67266 | unavailable | unavailable | 67266 | 67266 |
| Cached input (%) | 1 | 0 | 98.48226 | unavailable | unavailable | 98.48226 | 98.48226 |
| Static cost (USD) | 1 | 0 | 0.064294 | unavailable | unavailable | 0.064294 | 0.064294 |
| Model request count | 1 | 0 | 54 | unavailable | unavailable | 54 | 54 |
| Within-run median request duration (ms) | 1 | 0 | 2446.606 | unavailable | unavailable | 2446.606 | 2446.606 |
| Within-run median request wait (ms) | 1 | 0 | 905.7699 | unavailable | unavailable | 905.7699 | 905.7699 |
| Within-run median request transfer (ms) | 1 | 0 | 1417.64 | unavailable | unavailable | 1417.64 | 1417.64 |
| Within-run median inter-request gap (ms) | 1 | 0 | 52.65286 | unavailable | unavailable | 52.65286 | 52.65286 |
| Largest request duration (ms) | 1 | 0 | 35119.73 | unavailable | unavailable | 35119.73 | 35119.73 |
| Largest inter-request gap (ms) | 1 | 0 | 90599.48 | unavailable | unavailable | 90599.48 | 90599.48 |
| Time after last model response (ms) | 1 | 0 | 147.6675 | unavailable | unavailable | 147.6675 | 147.6675 |

#### ink-grid-box-layout — pi @ 1.10.0 — Verification failure (verify_error)

Selected attempts: 1. Task identity: \[&quot;ink-grid-box-layout&quot;,&quot;477fda7df7781406d2ba046eb48dd5391e964b72&quot;,&quot;sha256:73daa7eb11dec0d43e523434d28a66ee9d3ac063fda33d9e26183d867739dbb1&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 639282.3 | unavailable | unavailable | 639282.3 | 639282.3 |
| Model (ms) | 1 | 0 | 403046 | unavailable | unavailable | 403046 | 403046 |
| Non-model (ms) | 1 | 0 | 235297 | unavailable | unavailable | 235297 | 235297 |
| Startup (ms) | 1 | 0 | 939.3088 | unavailable | unavailable | 939.3088 | 939.3088 |
| First byte (ms) | 1 | 0 | 1061.046 | unavailable | unavailable | 1061.046 | 1061.046 |
| API turns | 1 | 0 | 54 | unavailable | unavailable | 54 | 54 |
| Input tokens | 1 | 0 | 4931067 | unavailable | unavailable | 4931067 | 4931067 |
| Output tokens | 1 | 0 | 84390 | unavailable | unavailable | 84390 | 84390 |
| Cached input (%) | 1 | 0 | 98.78527 | unavailable | unavailable | 98.78527 | 98.78527 |
| Static cost (USD) | 1 | 0 | 0.07423235 | unavailable | unavailable | 0.07423235 | 0.07423235 |
| Model request count | 1 | 0 | 54 | unavailable | unavailable | 54 | 54 |
| Within-run median request duration (ms) | 1 | 0 | 2972.309 | unavailable | unavailable | 2972.309 | 2972.309 |
| Within-run median request wait (ms) | 1 | 0 | 1061.046 | unavailable | unavailable | 1061.046 | 1061.046 |
| Within-run median request transfer (ms) | 1 | 0 | 1927.1 | unavailable | unavailable | 1927.1 | 1927.1 |
| Within-run median inter-request gap (ms) | 1 | 0 | 62.39224 | unavailable | unavailable | 62.39224 | 62.39224 |
| Largest request duration (ms) | 1 | 0 | 64254.25 | unavailable | unavailable | 64254.25 | 64254.25 |
| Largest inter-request gap (ms) | 1 | 0 | 90678.89 | unavailable | unavailable | 90678.89 | 90678.89 |
| Time after last model response (ms) | 1 | 0 | 159.5176 | unavailable | unavailable | 159.5176 | 159.5176 |

#### psd-tools-blend-range-api — pi @ 1.10.0 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;psd-tools-blend-range-api&quot;,&quot;01595992c5f4d4695251fdf58b3edb5302d3ba46&quot;,&quot;sha256:fbfcc5b7e68a2d8fd97688c69808049d582113368f388929d7d46ac44a592cd9&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 185987.2 | 169862.9 | 202111.5 | 153738.6 | 218235.8 |
| Model (ms) | 2 | 0 | 172737.5 | 159604.1 | 185870.8 | 146470.8 | 199004.1 |
| Non-model (ms) | 2 | 0 | 12774.24 | 9787.234 | 15761.26 | 6800.223 | 18748.27 |
| Startup (ms) | 2 | 0 | 475.4936 | 471.5153 | 479.4719 | 467.5371 | 483.4502 |
| First byte (ms) | 2 | 0 | 948.0465 | 909.7689 | 986.3241 | 871.4912 | 1024.602 |
| API turns | 2 | 0 | 33.5 | 30.75 | 36.25 | 28 | 39 |
| Input tokens | 2 | 0 | 2205196 | 1978226 | 2432165 | 1751256 | 2659135 |
| Output tokens | 2 | 0 | 38701.5 | 37187.75 | 40215.25 | 35674 | 41729 |
| Cached input (%) | 2 | 0 | 97.0973 | 96.85775 | 97.33684 | 96.6182 | 97.57639 |
| Static cost (USD) | 2 | 0 | 0.0389263 | 0.0371452 | 0.04070741 | 0.0353641 | 0.04248851 |
| Model request count | 2 | 0 | 33.5 | 30.75 | 36.25 | 28 | 39 |
| Within-run median request duration (ms) | 2 | 0 | 2546.822 | 2499.744 | 2593.9 | 2452.667 | 2640.978 |
| Within-run median request wait (ms) | 2 | 0 | 948.0465 | 909.7689 | 986.3241 | 871.4912 | 1024.602 |
| Within-run median request transfer (ms) | 2 | 0 | 1572.816 | 1526.128 | 1619.503 | 1479.44 | 1666.191 |
| Within-run median inter-request gap (ms) | 2 | 0 | 52.50351 | 41.63941 | 63.3676 | 30.77532 | 74.2317 |
| Largest request duration (ms) | 2 | 0 | 29651.38 | 28984.51 | 30318.25 | 28317.64 | 30985.12 |
| Largest inter-request gap (ms) | 2 | 0 | 3899.33 | 2865.251 | 4933.409 | 1831.172 | 5967.488 |
| Time after last model response (ms) | 2 | 0 | 138.7951 | 138.1875 | 139.4026 | 137.5799 | 140.0102 |

#### superjson-error-stack-serialization — pi @ 1.10.0 — Pass (completed)

Selected attempts: 1. Task identity: \[&quot;superjson-error-stack-serialization&quot;,&quot;f143004734ea2dd4090e45013a07f091f5bbaee7&quot;,&quot;sha256:dcc10590630fcc927468099eb5118e4bc7170a1f12e01ca5c9404011de072444&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 244907.7 | unavailable | unavailable | 244907.7 | 244907.7 |
| Model (ms) | 1 | 0 | 234280.1 | unavailable | unavailable | 234280.1 | 234280.1 |
| Non-model (ms) | 1 | 0 | 9281.415 | unavailable | unavailable | 9281.415 | 9281.415 |
| Startup (ms) | 1 | 0 | 1346.184 | unavailable | unavailable | 1346.184 | 1346.184 |
| First byte (ms) | 1 | 0 | 881.4823 | unavailable | unavailable | 881.4823 | 881.4823 |
| API turns | 1 | 0 | 29 | unavailable | unavailable | 29 | 29 |
| Input tokens | 1 | 0 | 1505454 | unavailable | unavailable | 1505454 | 1505454 |
| Output tokens | 1 | 0 | 57180 | unavailable | unavailable | 57180 | 57180 |
| Cached input (%) | 1 | 0 | 98.27095 | unavailable | unavailable | 98.27095 | 98.27095 |
| Static cost (USD) | 1 | 0 | 0.04265077 | unavailable | unavailable | 0.04265077 | 0.04265077 |
| Model request count | 1 | 0 | 29 | unavailable | unavailable | 29 | 29 |
| Within-run median request duration (ms) | 1 | 0 | 3336.75 | unavailable | unavailable | 3336.75 | 3336.75 |
| Within-run median request wait (ms) | 1 | 0 | 881.4823 | unavailable | unavailable | 881.4823 | 881.4823 |
| Within-run median request transfer (ms) | 1 | 0 | 2419.611 | unavailable | unavailable | 2419.611 | 2419.611 |
| Within-run median inter-request gap (ms) | 1 | 0 | 35.16214 | unavailable | unavailable | 35.16214 | 35.16214 |
| Largest request duration (ms) | 1 | 0 | 94894.78 | unavailable | unavailable | 94894.78 | 94894.78 |
| Largest inter-request gap (ms) | 1 | 0 | 1912.792 | unavailable | unavailable | 1912.792 | 1912.792 |
| Time after last model response (ms) | 1 | 0 | 143.2554 | unavailable | unavailable | 143.2554 | 143.2554 |

#### superjson-error-stack-serialization — pi @ 1.10.0 — Verification failure (verify_error)

Selected attempts: 1. Task identity: \[&quot;superjson-error-stack-serialization&quot;,&quot;f143004734ea2dd4090e45013a07f091f5bbaee7&quot;,&quot;sha256:dcc10590630fcc927468099eb5118e4bc7170a1f12e01ca5c9404011de072444&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 175708.2 | unavailable | unavailable | 175708.2 | 175708.2 |
| Model (ms) | 1 | 0 | 169837.8 | unavailable | unavailable | 169837.8 | 169837.8 |
| Non-model (ms) | 1 | 0 | 4833.073 | unavailable | unavailable | 4833.073 | 4833.073 |
| Startup (ms) | 1 | 0 | 1037.39 | unavailable | unavailable | 1037.39 | 1037.39 |
| First byte (ms) | 1 | 0 | 808.8728 | unavailable | unavailable | 808.8728 | 808.8728 |
| API turns | 1 | 0 | 18 | unavailable | unavailable | 18 | 18 |
| Input tokens | 1 | 0 | 656525 | unavailable | unavailable | 656525 | 656525 |
| Output tokens | 1 | 0 | 42203 | unavailable | unavailable | 42203 | 42203 |
| Cached input (%) | 1 | 0 | 97.11252 | unavailable | unavailable | 97.11252 | 97.11252 |
| Static cost (USD) | 1 | 0 | 0.03007805 | unavailable | unavailable | 0.03007805 | 0.03007805 |
| Model request count | 1 | 0 | 18 | unavailable | unavailable | 18 | 18 |
| Within-run median request duration (ms) | 1 | 0 | 3196.142 | unavailable | unavailable | 3196.142 | 3196.142 |
| Within-run median request wait (ms) | 1 | 0 | 808.8728 | unavailable | unavailable | 808.8728 | 808.8728 |
| Within-run median request transfer (ms) | 1 | 0 | 2070.608 | unavailable | unavailable | 2070.608 | 2070.608 |
| Within-run median inter-request gap (ms) | 1 | 0 | 24.50086 | unavailable | unavailable | 24.50086 | 24.50086 |
| Largest request duration (ms) | 1 | 0 | 75812.67 | unavailable | unavailable | 75812.67 | 75812.67 |
| Largest inter-request gap (ms) | 1 | 0 | 1939.684 | unavailable | unavailable | 1939.684 | 1939.684 |
| Time after last model response (ms) | 1 | 0 | 113.442 | unavailable | unavailable | 113.442 | 113.442 |

#### textual-richlog-follow-state — pi @ 1.10.0 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;textual-richlog-follow-state&quot;,&quot;a12215b791587a6d94227bd30a0e9291de932106&quot;,&quot;sha256:73fd3d800de9d5dae47edd9b5269e40966664b72d49d8f598964b8b91fdd0b92&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 326199.2 | 320913.3 | 331485 | 315627.5 | 336770.8 |
| Model (ms) | 2 | 0 | 302017.5 | 295754.7 | 308280.3 | 289491.8 | 314543.1 |
| Non-model (ms) | 2 | 0 | 23720.06 | 22742.42 | 24697.7 | 21764.78 | 25675.34 |
| Startup (ms) | 2 | 0 | 461.6392 | 460.9828 | 462.2955 | 460.3265 | 462.9519 |
| First byte (ms) | 2 | 0 | 985.9821 | 976.6277 | 995.3364 | 967.2734 | 1004.691 |
| API turns | 2 | 0 | 44 | 42 | 46 | 40 | 48 |
| Input tokens | 2 | 0 | 3079605 | 2877597 | 3281612 | 2675589 | 3483620 |
| Output tokens | 2 | 0 | 70379 | 67929.5 | 72828.5 | 65480 | 75278 |
| Cached input (%) | 2 | 0 | 98.14315 | 98.019 | 98.2673 | 97.89486 | 98.39144 |
| Static cost (USD) | 2 | 0 | 0.05972475 | 0.05885045 | 0.06059904 | 0.05797615 | 0.06147334 |
| Model request count | 2 | 0 | 44 | 42 | 46 | 40 | 48 |
| Within-run median request duration (ms) | 2 | 0 | 4015.535 | 3931.955 | 4099.116 | 3848.374 | 4182.696 |
| Within-run median request wait (ms) | 2 | 0 | 985.9821 | 976.6277 | 995.3364 | 967.2734 | 1004.691 |
| Within-run median request transfer (ms) | 2 | 0 | 2927.379 | 2880.576 | 2974.182 | 2833.773 | 3020.985 |
| Within-run median inter-request gap (ms) | 2 | 0 | 92.99858 | 73.52755 | 112.4696 | 54.05653 | 131.9406 |
| Largest request duration (ms) | 2 | 0 | 46069.32 | 40935.82 | 51202.83 | 35802.31 | 56336.34 |
| Largest inter-request gap (ms) | 2 | 0 | 7993.413 | 6592.599 | 9394.227 | 5191.785 | 10795.04 |
| Time after last model response (ms) | 2 | 0 | 129.4692 | 128.0153 | 130.9232 | 126.5614 | 132.3771 |

#### tomlkit-toml-table-converters — pi @ 1.10.0 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;tomlkit-toml-table-converters&quot;,&quot;962de91aaf103135f400e5108a798a59a10dc17e&quot;,&quot;sha256:68dd891458463c9f930dcbbd59b4442065c145d66ce3b5813af82ca5ec8f4966&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 396012.4 | 392596 | 399428.8 | 389179.6 | 402845.2 |
| Model (ms) | 2 | 0 | 387468.5 | 383514 | 391423 | 379559.5 | 395377.5 |
| Non-model (ms) | 2 | 0 | 8093.545 | 7558.449 | 8628.642 | 7023.352 | 9163.738 |
| Startup (ms) | 2 | 0 | 450.3619 | 447.3563 | 453.3675 | 444.3507 | 456.3731 |
| First byte (ms) | 2 | 0 | 1028.352 | 1007.739 | 1048.965 | 987.1253 | 1069.579 |
| API turns | 2 | 0 | 39 | 37.5 | 40.5 | 36 | 42 |
| Input tokens | 2 | 0 | 3202674 | 3066048 | 3339300 | 2929422 | 3475926 |
| Output tokens | 2 | 0 | 86215 | 85334 | 87096 | 84453 | 87977 |
| Cached input (%) | 2 | 0 | 98.2902 | 98.1988 | 98.38159 | 98.10741 | 98.47298 |
| Static cost (USD) | 2 | 0 | 0.06931324 | 0.06910764 | 0.06951884 | 0.06890204 | 0.06972444 |
| Model request count | 2 | 0 | 39 | 37.5 | 40.5 | 36 | 42 |
| Within-run median request duration (ms) | 2 | 0 | 3540.857 | 3488.655 | 3593.059 | 3436.452 | 3645.261 |
| Within-run median request wait (ms) | 2 | 0 | 1028.352 | 1007.739 | 1048.965 | 987.1253 | 1069.579 |
| Within-run median request transfer (ms) | 2 | 0 | 2463.863 | 2406.063 | 2521.664 | 2348.262 | 2579.464 |
| Within-run median inter-request gap (ms) | 2 | 0 | 46.15431 | 46.02197 | 46.28664 | 45.88964 | 46.41897 |
| Largest request duration (ms) | 2 | 0 | 83657.09 | 73753.25 | 93560.94 | 63849.4 | 103464.8 |
| Largest inter-request gap (ms) | 2 | 0 | 2789.66 | 2159.556 | 3419.765 | 1529.451 | 4049.87 |
| Time after last model response (ms) | 2 | 0 | 121.4493 | 118.0138 | 124.8848 | 114.5783 | 128.3203 |

#### true-myth-iterable-collection-combinators — pi @ 1.10.0 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;true-myth-iterable-collection-combinators&quot;,&quot;5945ad1b96e228ff716275d8a273282101152508&quot;,&quot;sha256:0ecebbb45e561b37ee5d7bcbe80588427f4890fb80fffbbb73ca6b94c7cb8855&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 301422.2 | 298866.5 | 303978 | 296310.8 | 306533.7 |
| Model (ms) | 2 | 0 | 252152.6 | 248766.1 | 255539.1 | 245379.7 | 258925.5 |
| Non-model (ms) | 2 | 0 | 48782.1 | 47958.21 | 49606 | 47134.31 | 50429.9 |
| Startup (ms) | 2 | 0 | 487.5521 | 480.7218 | 494.3824 | 473.8916 | 501.2127 |
| First byte (ms) | 2 | 0 | 1071.584 | 1053.592 | 1089.575 | 1035.6 | 1107.567 |
| API turns | 2 | 0 | 40 | 39 | 41 | 38 | 42 |
| Input tokens | 2 | 0 | 4907416 | 4701471 | 5113360 | 4495527 | 5319304 |
| Output tokens | 2 | 0 | 61539 | 60444.5 | 62633.5 | 59350 | 63728 |
| Cached input (%) | 2 | 0 | 97.64718 | 97.54046 | 97.7539 | 97.43374 | 97.86062 |
| Static cost (USD) | 2 | 0 | 0.06848942 | 0.06839297 | 0.06858588 | 0.06829651 | 0.06868233 |
| Model request count | 2 | 0 | 40 | 39 | 41 | 38 | 42 |
| Within-run median request duration (ms) | 2 | 0 | 3399.41 | 2873.649 | 3925.172 | 2347.887 | 4450.933 |
| Within-run median request wait (ms) | 2 | 0 | 1071.584 | 1053.592 | 1089.575 | 1035.6 | 1107.567 |
| Within-run median request transfer (ms) | 2 | 0 | 2257.664 | 1754.02 | 2761.307 | 1250.377 | 3264.951 |
| Within-run median inter-request gap (ms) | 2 | 0 | 430.9376 | 236.5303 | 625.3449 | 42.12298 | 819.7522 |
| Largest request duration (ms) | 2 | 0 | 39104.23 | 37572.49 | 40635.98 | 36040.74 | 42167.72 |
| Largest inter-request gap (ms) | 2 | 0 | 3816.676 | 3649.492 | 3983.86 | 3482.308 | 4151.044 |
| Time after last model response (ms) | 2 | 0 | 138.3849 | 136.8044 | 139.9654 | 135.2239 | 141.5459 |

### Annotated request timelines

#### pinned:codex:tomlkit-toml-table-converters:1:flashcodex16 — most model calls among passes

codex @ codex-cli 0.177.4 · tomlkit-toml-table-converters · Pass (completed). Calls 347 (347 successful). Median duration 4.11s; largest gap 24.44s; time after last 5.13s.

#### pinned:hermes:textual-richlog-follow-state:1:fixedhighhermes15 — largest inter-request gap among passes

hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 · textual-richlog-follow-state · Pass (completed). Calls 39 (39 successful). Median duration 3.55s; largest gap 2m 47.73s; time after last 978.3869 ms.

#### pinned:codex:superjson-error-stack-serialization:1:flashcodex14 — longest tail after last model response among passes

codex @ codex-cli 0.177.4 · superjson-error-stack-serialization · Pass (completed). Calls 57 (57 successful). Median duration 2.76s; largest gap 2.03s; time after last 5.68s.

#### pinned:codex:superjson-error-stack-serialization:0:flashcodex04 — longest single model call among passes

codex @ codex-cli 0.177.4 · superjson-error-stack-serialization · Pass (completed). Calls 62 (62 successful). Median duration 3.26s; largest gap 2.04s; time after last 5.13s.

#### pinned:codex:happy-dom-deterministic-intersectionobserver:1:flashcodex11 — most model calls among verification failures

codex @ codex-cli 0.177.4 · happy-dom-deterministic-intersectionobserver · Verification failure (verify_error). Calls 97 (97 successful). Median duration 4.48s; largest gap 20.07s; time after last 5.17s.

## Measurement notes

Pass = completed native verification; verification failure = verify\_error; other = timeout or adapter\_error. verify\_error alone does not distinguish task failure from verifier infrastructure failure. Failure timing stays separate and is not ranked against passes.

Coverage counts all selected attempts. Each metric has its own valid n and missing n; timing, usage, caching and cost denominators can differ. Unavailable is not zero.

IQR tasks counts successful timing tasks with at least two eligible repetitions, out of all successful timing tasks. Headline spread is the median measurable within-task IQR, not pooled spread.

Outcome spend is the sum of selected static estimates. When any costs are missing, the displayed amount is only a known subtotal. Failed attempts and other outcomes are reported separately from pass spend.

Distributions describe repetitions within one task, harness/version and outcome. Q1–Q3 and min–max describe observed samples, not confidence intervals; singleton quartiles are unavailable.

Matched comparisons include only common successful task identities. Each task contributes one within-task median; summary times are medians across those task medians. The descriptive ratio is the median of right / left task ratios, not a causal effect or ratio of unrelated headline medians.

Task identity includes base revision, verifier image and environment. Repetitions are not paired seeds; execution windows can differ. Recorded host fields do not establish machine identity.

Request metrics come from sanitized C1 model attempts. Wait is first-byte minus request start; transfer is last-byte minus first-byte. Synthetic first-byte markers from network failures are unavailable. Gaps exclude overlapping model intervals; time after last is reconciled adapter end minus the latest response end. Request summary duration, wait, transfer and gap columns are medians of within-run medians, with metric-specific available and missing run counts.

Timing uses the existing C1 interval-union derivation. Unreconciled timing is unavailable; outcome groups remain separate.

Usage covers successful model responses; turns count identifiable API attempts. Static costs are not invoices and exclude attempts absent from this export.

Matched comparisons use only common tasks with reconciled native passes on both sides. Repetition indices are not paired seeds. Samples and execution windows can differ.

No matched-model comparison is produced when the recorded model is unspecified.

Host fields describe recorded hardware, not unique machine identity. Same-host populations do not establish causal harness effects.

Quartiles describe observed runs, not confidence intervals. Singleton spread is unavailable. Non-model time includes unobserved tool and harness work.

Request series are sanitized C1 model attempts: duration, wait, transfer, gaps and per-call tokens/cost. Paths, bodies and logs are not exported. Relationships are within a run or matched task, not ratios of unrelated headline medians.
