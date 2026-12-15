# Selected-attempt analysis

Selected attempts: 64. Populations: 1.

All selected outcomes. Task coverage can differ; these are descriptive summaries, not a ranking. Cost per task is the mean across repetitions, then equally averaged across tasks. Whole benchmark cost sums every selected run, including failures. Cache and tokens are medians per measured attempt. Partial costs are known lower bounds. Cost is a static estimate, not billing. Cache rate is the median attempt cached-input percentage, not a pooled token ratio. Input includes cached tokens; token counters cover successful model responses. Missing measurements are not zero.

## Comparison 1: deepseek/deepseek-v4.1-flash-1214 · linux

### At a glance

| Harness | Pass rate | Average reference cost / task | Whole benchmark cost | Cache rate | Tokens in | Tokens out | Task identities |
| --- | --- | --- | --- | --- | --- | --- | --- |
| codex @ codex-cli 0.177.4 | 87.5% · 14/16 · 93.3% of best | $0.256 · 20.1% of best (16/16 measured) | $4.101 · 20.1% of best (16/16 measured) | 95.6% · 97.4% of best (16/16 measured) | 11.23M · 23.2% of best (16/16 measured) | 141.1K · 41.7% of best (16/16 measured) | 8 |
| hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 | 81.3% · 13/16 · 86.7% of best | $0.058 · 88.7% of best (16/16 measured) | $0.927 · 88.7% of best (16/16 measured) | 97.4% · 99.4% of best (16/16 measured) | 3.35M · 77.6% of best (16/16 measured) | 59.9K · 98.4% of best (16/16 measured) | 8 |
| omp @ omp/19.6.1 | 75.0% · 12/16 · 80.0% of best | $0.065 · 79.6% of best (16/16 measured) | $1.033 · 79.6% of best (16/16 measured) | 98.1% · 100.0% of best (16/16 measured) | 3.60M · 72.4% of best (16/16 measured) | 65.8K · 89.4% of best (16/16 measured) | 8 |
| pi @ 1.10.0 | 93.8% · 15/16 · 100.0% of best | $0.051 · 100.0% of best (16/16 measured) | $0.822 · 100.0% of best (16/16 measured) | 97.7% · 99.6% of best (16/16 measured) | 2.60M · 100.0% of best (16/16 measured) | 58.9K · 100.0% of best (16/16 measured) | 8 |

All harnesses combined: $6.884 for 64 selected runs at the shared reference prices.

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
| hermes | cattrs-partial-structuring-recovery | 2 | $0.043 | $0.085 | 2/2 |
| hermes | happy-dom-deterministic-intersectionobserver | 2 | $0.064 | $0.128 | 2/2 |
| hermes | ink-grid-box-layout | 2 | $0.079 | $0.157 | 2/2 |
| hermes | psd-tools-blend-range-api | 2 | $0.044 | $0.088 | 2/2 |
| hermes | superjson-error-stack-serialization | 2 | $0.044 | $0.088 | 2/2 |
| hermes | textual-richlog-follow-state | 2 | $0.064 | $0.127 | 2/2 |
| hermes | tomlkit-toml-table-converters | 2 | $0.063 | $0.126 | 2/2 |
| hermes | true-myth-iterable-collection-combinators | 2 | $0.063 | $0.127 | 2/2 |
| omp | cattrs-partial-structuring-recovery | 2 | $0.050 | $0.100 | 2/2 |
| omp | happy-dom-deterministic-intersectionobserver | 2 | $0.086 | $0.172 | 2/2 |
| omp | ink-grid-box-layout | 2 | $0.082 | $0.164 | 2/2 |
| omp | psd-tools-blend-range-api | 2 | $0.036 | $0.071 | 2/2 |
| omp | superjson-error-stack-serialization | 2 | $0.047 | $0.094 | 2/2 |
| omp | textual-richlog-follow-state | 2 | $0.062 | $0.125 | 2/2 |
| omp | tomlkit-toml-table-converters | 2 | $0.088 | $0.175 | 2/2 |
| omp | true-myth-iterable-collection-combinators | 2 | $0.066 | $0.132 | 2/2 |
| pi | cattrs-partial-structuring-recovery | 2 | $0.047 | $0.094 | 2/2 |
| pi | happy-dom-deterministic-intersectionobserver | 2 | $0.048 | $0.096 | 2/2 |
| pi | ink-grid-box-layout | 2 | $0.059 | $0.118 | 2/2 |
| pi | psd-tools-blend-range-api | 2 | $0.039 | $0.078 | 2/2 |
| pi | superjson-error-stack-serialization | 2 | $0.046 | $0.092 | 2/2 |
| pi | textual-richlog-follow-state | 2 | $0.055 | $0.109 | 2/2 |
| pi | tomlkit-toml-table-converters | 2 | $0.067 | $0.135 | 2/2 |
| pi | true-myth-iterable-collection-combinators | 2 | $0.050 | $0.100 | 2/2 |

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
| hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 | 16 | 13 | 3 | 0 | 8 | 16 | 8 | 16 | 16 | 16 | 16 | 16 | 5 / 8 |
| omp @ omp/19.6.1 | 16 | 12 | 4 | 0 | 8 | 16 | 8 | 16 | 16 | 16 | 16 | 16 | 4 / 8 |
| pi @ 1.10.0 | 16 | 15 | 1 | 0 | 8 | 16 | 8 | 16 | 16 | 16 | 16 | 16 | 7 / 8 |

### Selected spend by outcome

| Harness @ version | Outcome | Selected | Priced n | Missing n | Selected static spend (USD) |
| --- | --- | --- | --- | --- | --- |
| codex @ codex-cli 0.177.4 | Pass (completed) | 14 | 14 | 0 | Total: 3.57205 |
| codex @ codex-cli 0.177.4 | Verification failure (verify\_error) | 2 | 2 | 0 | Total: 0.5293486 |
| hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 | Pass (completed) | 13 | 13 | 0 | Total: 0.7536128 |
| hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 | Verification failure (verify\_error) | 3 | 3 | 0 | Total: 0.1736224 |
| omp @ omp/19.6.1 | Verification failure (verify\_error) | 4 | 4 | 0 | Total: 0.2981205 |
| omp @ omp/19.6.1 | Pass (completed) | 12 | 12 | 0 | Total: 0.735137 |
| pi @ 1.10.0 | Verification failure (verify\_error) | 1 | 1 | 0 | Total: 0.05457999 |
| pi @ 1.10.0 | Pass (completed) | 15 | 15 | 0 | Total: 0.7678893 |

### Request-level summaries

| Harness @ version | Outcome | Runs | Median calls | Median of run median durations | Median of run median waits | Median of run median transfers | Median of run median gaps | Median time after last |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| codex @ codex-cli 0.177.4 | Pass (completed) | 14 | 78.5 (available n=14; missing n=0) | 3.25s (available n=14; missing n=0) | 1.01s (available n=14; missing n=0) | 2.24s (available n=14; missing n=0) | 32.22966 ms (available n=14; missing n=0) | 5.14s (available n=14; missing n=0) |
| codex @ codex-cli 0.177.4 | Verification failure (verify\_error) | 2 | 97 (available n=2; missing n=0) | 3.7s (available n=2; missing n=0) | 1.04s (available n=2; missing n=0) | 2.7s (available n=2; missing n=0) | 45.63573 ms (available n=2; missing n=0) | 5.16s (available n=2; missing n=0) |
| hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 | Pass (completed) | 13 | 42 (available n=13; missing n=0) | 2.45s (available n=13; missing n=0) | 913.7476 ms (available n=13; missing n=0) | 1.51s (available n=13; missing n=0) | 182.1562 ms (available n=13; missing n=0) | 912.623 ms (available n=13; missing n=0) |
| hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 | Verification failure (verify\_error) | 3 | 37 (available n=3; missing n=0) | 3.73s (available n=3; missing n=0) | 901.2791 ms (available n=3; missing n=0) | 2.84s (available n=3; missing n=0) | 150.6426 ms (available n=3; missing n=0) | 957.6391 ms (available n=3; missing n=0) |
| omp @ omp/19.6.1 | Verification failure (verify\_error) | 4 | 55 (available n=4; missing n=0) | 2.36s (available n=4; missing n=0) | 820.7956 ms (available n=4; missing n=0) | 1.46s (available n=4; missing n=0) | 90.0888 ms (available n=4; missing n=0) | 235.746 ms (available n=4; missing n=0) |
| omp @ omp/19.6.1 | Pass (completed) | 12 | 52 (available n=12; missing n=0) | 2.07s (available n=12; missing n=0) | 873.6408 ms (available n=12; missing n=0) | 1.07s (available n=12; missing n=0) | 93.46458 ms (available n=12; missing n=0) | 214.1041 ms (available n=12; missing n=0) |
| pi @ 1.10.0 | Verification failure (verify\_error) | 1 | 39 (available n=1; missing n=0) | 2s (available n=1; missing n=0) | 853.3005 ms (available n=1; missing n=0) | 1.06s (available n=1; missing n=0) | 51.26305 ms (available n=1; missing n=0) | 179.5504 ms (available n=1; missing n=0) |
| pi @ 1.10.0 | Pass (completed) | 15 | 34 (available n=15; missing n=0) | 2.89s (available n=15; missing n=0) | 845.426 ms (available n=15; missing n=0) | 1.93s (available n=15; missing n=0) | 44.20814 ms (available n=15; missing n=0) | 138.1576 ms (available n=15; missing n=0) |

### Common successful tasks

#### codex @ codex-cli 0.177.4 (left) vs hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 (right)

Common successful tasks: 8. Left median of task medians: 554164.6 ms. Right median of task medians: 275810.8 ms. Median task ratio (right / left): 0.4030265.

| Common successful task | Left n | Left median (ms) | Right n | Right median (ms) | Right / left |
| --- | --- | --- | --- | --- | --- |
| cattrs-partial-structuring-recovery | 2 | 510026.2 | 2 | 234688.7 | 0.4601503 |
| happy-dom-deterministic-intersectionobserver | 1 | 523936.2 | 1 | 323864.5 | 0.6181372 |
| ink-grid-box-layout | 1 | 1018261 | 2 | 457445 | 0.4492415 |
| psd-tools-blend-range-api | 2 | 492848.2 | 2 | 175853.9 | 0.3568115 |
| superjson-error-stack-serialization | 2 | 584392.9 | 1 | 203212.1 | 0.347732 |
| textual-richlog-follow-state | 2 | 1125441 | 2 | 314315.8 | 0.2792824 |
| tomlkit-toml-table-converters | 2 | 1852110 | 1 | 326379.7 | 0.1762204 |
| true-myth-iterable-collection-combinators | 2 | 486503.4 | 2 | 237305.9 | 0.4877784 |

#### codex @ codex-cli 0.177.4 (left) vs omp @ omp/19.6.1 (right)

Common successful tasks: 8. Left median of task medians: 554164.6 ms. Right median of task medians: 288691.3 ms. Median task ratio (right / left): 0.4259667.

| Common successful task | Left n | Left median (ms) | Right n | Right median (ms) | Right / left |
| --- | --- | --- | --- | --- | --- |
| cattrs-partial-structuring-recovery | 2 | 510026.2 | 1 | 277917.5 | 0.5449081 |
| happy-dom-deterministic-intersectionobserver | 1 | 523936.2 | 1 | 331863.3 | 0.6334041 |
| ink-grid-box-layout | 1 | 1018261 | 2 | 439386.2 | 0.4315065 |
| psd-tools-blend-range-api | 2 | 492848.2 | 2 | 152996.6 | 0.3104335 |
| superjson-error-stack-serialization | 2 | 584392.9 | 1 | 245694.5 | 0.4204269 |
| textual-richlog-follow-state | 2 | 1125441 | 2 | 299465.1 | 0.266087 |
| tomlkit-toml-table-converters | 2 | 1852110 | 1 | 419710.2 | 0.2266119 |
| true-myth-iterable-collection-combinators | 2 | 486503.4 | 2 | 258653.9 | 0.531659 |

#### codex @ codex-cli 0.177.4 (left) vs pi @ 1.10.0 (right)

Common successful tasks: 8. Left median of task medians: 554164.6 ms. Right median of task medians: 252037.4 ms. Median task ratio (right / left): 0.3799798.

| Common successful task | Left n | Left median (ms) | Right n | Right median (ms) | Right / left |
| --- | --- | --- | --- | --- | --- |
| cattrs-partial-structuring-recovery | 2 | 510026.2 | 1 | 202566.9 | 0.3971695 |
| happy-dom-deterministic-intersectionobserver | 1 | 523936.2 | 2 | 256832.7 | 0.4901984 |
| ink-grid-box-layout | 1 | 1018261 | 2 | 375878.4 | 0.3691376 |
| psd-tools-blend-range-api | 2 | 492848.2 | 2 | 182165.9 | 0.3696188 |
| superjson-error-stack-serialization | 2 | 584392.9 | 2 | 247242.1 | 0.4230751 |
| textual-richlog-follow-state | 2 | 1125441 | 2 | 339563.9 | 0.3017164 |
| tomlkit-toml-table-converters | 2 | 1852110 | 2 | 347203.6 | 0.1874638 |
| true-myth-iterable-collection-combinators | 2 | 486503.4 | 2 | 189902.1 | 0.3903408 |

#### hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 (left) vs omp @ omp/19.6.1 (right)

Common successful tasks: 8. Left median of task medians: 275810.8 ms. Right median of task medians: 288691.3 ms. Median task ratio (right / left): 1.057329.

| Common successful task | Left n | Left median (ms) | Right n | Right median (ms) | Right / left |
| --- | --- | --- | --- | --- | --- |
| cattrs-partial-structuring-recovery | 2 | 234688.7 | 1 | 277917.5 | 1.184196 |
| happy-dom-deterministic-intersectionobserver | 1 | 323864.5 | 1 | 331863.3 | 1.024698 |
| ink-grid-box-layout | 2 | 457445 | 2 | 439386.2 | 0.9605224 |
| psd-tools-blend-range-api | 2 | 175853.9 | 2 | 152996.6 | 0.870021 |
| superjson-error-stack-serialization | 1 | 203212.1 | 1 | 245694.5 | 1.209054 |
| textual-richlog-follow-state | 2 | 314315.8 | 2 | 299465.1 | 0.9527526 |
| tomlkit-toml-table-converters | 1 | 326379.7 | 1 | 419710.2 | 1.285957 |
| true-myth-iterable-collection-combinators | 2 | 237305.9 | 2 | 258653.9 | 1.08996 |

#### hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 (left) vs pi @ 1.10.0 (right)

Common successful tasks: 8. Left median of task medians: 275810.8 ms. Right median of task medians: 252037.4 ms. Median task ratio (right / left): 0.9495119.

| Common successful task | Left n | Left median (ms) | Right n | Right median (ms) | Right / left |
| --- | --- | --- | --- | --- | --- |
| cattrs-partial-structuring-recovery | 2 | 234688.7 | 1 | 202566.9 | 0.8631301 |
| happy-dom-deterministic-intersectionobserver | 1 | 323864.5 | 2 | 256832.7 | 0.7930253 |
| ink-grid-box-layout | 2 | 457445 | 2 | 375878.4 | 0.8216908 |
| psd-tools-blend-range-api | 2 | 175853.9 | 2 | 182165.9 | 1.035894 |
| superjson-error-stack-serialization | 1 | 203212.1 | 2 | 247242.1 | 1.21667 |
| textual-richlog-follow-state | 2 | 314315.8 | 2 | 339563.9 | 1.080327 |
| tomlkit-toml-table-converters | 1 | 326379.7 | 2 | 347203.6 | 1.063803 |
| true-myth-iterable-collection-combinators | 2 | 237305.9 | 2 | 189902.1 | 0.8002421 |

#### omp @ omp/19.6.1 (left) vs pi @ 1.10.0 (right)

Common successful tasks: 8. Left median of task medians: 288691.3 ms. Right median of task medians: 252037.4 ms. Median task ratio (right / left): 0.8413542.

| Common successful task | Left n | Left median (ms) | Right n | Right median (ms) | Right / left |
| --- | --- | --- | --- | --- | --- |
| cattrs-partial-structuring-recovery | 1 | 277917.5 | 1 | 202566.9 | 0.7288743 |
| happy-dom-deterministic-intersectionobserver | 1 | 331863.3 | 2 | 256832.7 | 0.7739111 |
| ink-grid-box-layout | 2 | 439386.2 | 2 | 375878.4 | 0.8554625 |
| psd-tools-blend-range-api | 2 | 152996.6 | 2 | 182165.9 | 1.190654 |
| superjson-error-stack-serialization | 1 | 245694.5 | 2 | 247242.1 | 1.006299 |
| textual-richlog-follow-state | 2 | 299465.1 | 2 | 339563.9 | 1.133901 |
| tomlkit-toml-table-converters | 1 | 419710.2 | 2 | 347203.6 | 0.827246 |
| true-myth-iterable-collection-combinators | 2 | 258653.9 | 2 | 189902.1 | 0.7341939 |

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
| End-to-end (ms) | 2 | 0 | 234688.7 | 216456.8 | 252920.6 | 198224.9 | 271152.5 |
| Model (ms) | 2 | 0 | 159037.9 | 157031.9 | 161044 | 155025.8 | 163050.1 |
| Non-model (ms) | 2 | 0 | 63789.46 | 43700.06 | 83878.85 | 23610.67 | 103968.2 |
| Startup (ms) | 2 | 0 | 11861.31 | 11712.72 | 12009.91 | 11564.13 | 12158.5 |
| First byte (ms) | 2 | 0 | 863.3384 | 854.8369 | 871.8399 | 846.3355 | 880.3414 |
| API turns | 2 | 0 | 24.5 | 24.25 | 24.75 | 24 | 25 |
| Input tokens | 2 | 0 | 1875782 | 1864466 | 1887099 | 1853149 | 1898415 |
| Output tokens | 2 | 0 | 41835.5 | 40455.25 | 43215.75 | 39075 | 44596 |
| Cached input (%) | 2 | 0 | 95.69802 | 95.66658 | 95.72946 | 95.63515 | 95.76089 |
| Static cost (USD) | 2 | 0 | 0.04259302 | 0.04157267 | 0.04361336 | 0.04055233 | 0.04463371 |
| Model request count | 2 | 0 | 24.5 | 24.25 | 24.75 | 24 | 25 |
| Within-run median request duration (ms) | 2 | 0 | 3028.589 | 2723.818 | 3333.36 | 2419.048 | 3638.131 |
| Within-run median request wait (ms) | 2 | 0 | 863.3384 | 854.8369 | 871.8399 | 846.3355 | 880.3414 |
| Within-run median request transfer (ms) | 2 | 0 | 2184.293 | 1874.223 | 2494.364 | 1564.153 | 2804.434 |
| Within-run median inter-request gap (ms) | 2 | 0 | 154.3722 | 140.4802 | 168.2642 | 126.5883 | 182.1562 |
| Largest request duration (ms) | 2 | 0 | 40609.41 | 34309.52 | 46909.3 | 28009.63 | 53209.19 |
| Largest inter-request gap (ms) | 2 | 0 | 38668.29 | 24962.57 | 52374.01 | 11256.86 | 66079.73 |
| Time after last model response (ms) | 2 | 0 | 1027.647 | 909.574 | 1145.72 | 791.501 | 1263.793 |

#### happy-dom-deterministic-intersectionobserver — hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 — Pass (completed)

Selected attempts: 1. Task identity: \[&quot;happy-dom-deterministic-intersectionobserver&quot;,&quot;32b2a8e60eab482c023af377160bf294d6da0318&quot;,&quot;sha256:a4df294272f2165ce894306ab1eec5284fe426ddaa66cf08bb3c4755a9f8faa2&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 323864.5 | unavailable | unavailable | 323864.5 | 323864.5 |
| Model (ms) | 1 | 0 | 261232.1 | unavailable | unavailable | 261232.1 | 261232.1 |
| Non-model (ms) | 1 | 0 | 49602.42 | unavailable | unavailable | 49602.42 | 49602.42 |
| Startup (ms) | 1 | 0 | 13029.97 | unavailable | unavailable | 13029.97 | 13029.97 |
| First byte (ms) | 1 | 0 | 913.7476 | unavailable | unavailable | 913.7476 | 913.7476 |
| API turns | 1 | 0 | 42 | unavailable | unavailable | 42 | 42 |
| Input tokens | 1 | 0 | 3680502 | unavailable | unavailable | 3680502 | 3680502 |
| Output tokens | 1 | 0 | 65322 | unavailable | unavailable | 65322 | 65322 |
| Cached input (%) | 1 | 0 | 97.52409 | unavailable | unavailable | 97.52409 | 97.52409 |
| Static cost (USD) | 1 | 0 | 0.06363023 | unavailable | unavailable | 0.06363023 | 0.06363023 |
| Model request count | 1 | 0 | 42 | unavailable | unavailable | 42 | 42 |
| Within-run median request duration (ms) | 1 | 0 | 2432.24 | unavailable | unavailable | 2432.24 | 2432.24 |
| Within-run median request wait (ms) | 1 | 0 | 913.7476 | unavailable | unavailable | 913.7476 | 913.7476 |
| Within-run median request transfer (ms) | 1 | 0 | 1512.89 | unavailable | unavailable | 1512.89 | 1512.89 |
| Within-run median inter-request gap (ms) | 1 | 0 | 204.7097 | unavailable | unavailable | 204.7097 | 204.7097 |
| Largest request duration (ms) | 1 | 0 | 43528.29 | unavailable | unavailable | 43528.29 | 43528.29 |
| Largest inter-request gap (ms) | 1 | 0 | 6644.736 | unavailable | unavailable | 6644.736 | 6644.736 |
| Time after last model response (ms) | 1 | 0 | 964.5656 | unavailable | unavailable | 964.5656 | 964.5656 |

#### happy-dom-deterministic-intersectionobserver — hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 — Verification failure (verify_error)

Selected attempts: 1. Task identity: \[&quot;happy-dom-deterministic-intersectionobserver&quot;,&quot;32b2a8e60eab482c023af377160bf294d6da0318&quot;,&quot;sha256:a4df294272f2165ce894306ab1eec5284fe426ddaa66cf08bb3c4755a9f8faa2&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 301017.4 | unavailable | unavailable | 301017.4 | 301017.4 |
| Model (ms) | 1 | 0 | 254955.2 | unavailable | unavailable | 254955.2 | 254955.2 |
| Non-model (ms) | 1 | 0 | 33794.08 | unavailable | unavailable | 33794.08 | 33794.08 |
| Startup (ms) | 1 | 0 | 12268.05 | unavailable | unavailable | 12268.05 | 12268.05 |
| First byte (ms) | 1 | 0 | 917.2142 | unavailable | unavailable | 917.2142 | 917.2142 |
| API turns | 1 | 0 | 43 | unavailable | unavailable | 43 | 43 |
| Input tokens | 1 | 0 | 3862239 | unavailable | unavailable | 3862239 | 3862239 |
| Output tokens | 1 | 0 | 68219 | unavailable | unavailable | 68219 | 68219 |
| Cached input (%) | 1 | 0 | 97.85661 | unavailable | unavailable | 97.85661 | 97.85661 |
| Static cost (USD) | 1 | 0 | 0.06468722 | unavailable | unavailable | 0.06468722 | 0.06468722 |
| Model request count | 1 | 0 | 43 | unavailable | unavailable | 43 | 43 |
| Within-run median request duration (ms) | 1 | 0 | 2178.605 | unavailable | unavailable | 2178.605 | 2178.605 |
| Within-run median request wait (ms) | 1 | 0 | 917.2142 | unavailable | unavailable | 917.2142 | 917.2142 |
| Within-run median request transfer (ms) | 1 | 0 | 1376.569 | unavailable | unavailable | 1376.569 | 1376.569 |
| Within-run median inter-request gap (ms) | 1 | 0 | 134.0572 | unavailable | unavailable | 134.0572 | 134.0572 |
| Largest request duration (ms) | 1 | 0 | 35222.54 | unavailable | unavailable | 35222.54 | 35222.54 |
| Largest inter-request gap (ms) | 1 | 0 | 6459.203 | unavailable | unavailable | 6459.203 | 6459.203 |
| Time after last model response (ms) | 1 | 0 | 957.6391 | unavailable | unavailable | 957.6391 | 957.6391 |

#### ink-grid-box-layout — hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;ink-grid-box-layout&quot;,&quot;477fda7df7781406d2ba046eb48dd5391e964b72&quot;,&quot;sha256:73daa7eb11dec0d43e523434d28a66ee9d3ac063fda33d9e26183d867739dbb1&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 457445 | 423619.9 | 491270.1 | 389794.8 | 525095.2 |
| Model (ms) | 2 | 0 | 283362.1 | 254589.9 | 312134.3 | 225817.7 | 340906.5 |
| Non-model (ms) | 2 | 0 | 160573.1 | 155954.2 | 165192 | 151335.2 | 169810.9 |
| Startup (ms) | 2 | 0 | 13509.79 | 13075.82 | 13943.76 | 12641.86 | 14377.72 |
| First byte (ms) | 2 | 0 | 935.5642 | 929.639 | 941.4895 | 923.7137 | 947.4148 |
| API turns | 2 | 0 | 47.5 | 44.75 | 50.25 | 42 | 53 |
| Input tokens | 2 | 0 | 6091447 | 5914603 | 6268290 | 5737759 | 6445134 |
| Output tokens | 2 | 0 | 66677 | 60257.5 | 73096.5 | 53838 | 79516 |
| Cached input (%) | 2 | 0 | 97.69124 | 97.48677 | 97.89571 | 97.2823 | 98.10018 |
| Static cost (USD) | 2 | 0 | 0.07874154 | 0.07559003 | 0.08189305 | 0.07243852 | 0.08504456 |
| Model request count | 2 | 0 | 47.5 | 44.75 | 50.25 | 42 | 53 |
| Within-run median request duration (ms) | 2 | 0 | 2220.781 | 2104.614 | 2336.949 | 1988.446 | 2453.117 |
| Within-run median request wait (ms) | 2 | 0 | 935.5642 | 929.639 | 941.4895 | 923.7137 | 947.4148 |
| Within-run median request transfer (ms) | 2 | 0 | 1218.96 | 1081.737 | 1356.183 | 944.5134 | 1493.406 |
| Within-run median inter-request gap (ms) | 2 | 0 | 269.1066 | 220.7845 | 317.4287 | 172.4625 | 365.7507 |
| Largest request duration (ms) | 2 | 0 | 48473.54 | 42800.64 | 54146.45 | 37127.74 | 59819.35 |
| Largest inter-request gap (ms) | 2 | 0 | 91839.63 | 91145.95 | 92533.31 | 90452.26 | 93227 |
| Time after last model response (ms) | 2 | 0 | 1080.164 | 1044.246 | 1116.083 | 1008.327 | 1152.002 |

#### psd-tools-blend-range-api — hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;psd-tools-blend-range-api&quot;,&quot;01595992c5f4d4695251fdf58b3edb5302d3ba46&quot;,&quot;sha256:fbfcc5b7e68a2d8fd97688c69808049d582113368f388929d7d46ac44a592cd9&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 175853.9 | 171702.6 | 180005.2 | 167551.4 | 184156.4 |
| Model (ms) | 2 | 0 | 143636.1 | 137257.8 | 150014.3 | 130879.6 | 156392.6 |
| Non-model (ms) | 2 | 0 | 20268.35 | 18054.65 | 22482.04 | 15840.95 | 24695.74 |
| Startup (ms) | 2 | 0 | 11949.49 | 11936.2 | 11962.78 | 11922.91 | 11976.07 |
| First byte (ms) | 2 | 0 | 892.8942 | 860.0399 | 925.7484 | 827.1857 | 958.6027 |
| API turns | 2 | 0 | 27 | 27 | 27 | 27 | 27 |
| Input tokens | 2 | 0 | 2323964 | 2017869 | 2630058 | 1711774 | 2936153 |
| Output tokens | 2 | 0 | 39117 | 38029.5 | 40204.5 | 36942 | 41292 |
| Cached input (%) | 2 | 0 | 95.98166 | 95.88126 | 96.08206 | 95.78087 | 96.18245 |
| Static cost (USD) | 2 | 0 | 0.04398895 | 0.04095305 | 0.04702485 | 0.03791716 | 0.05006074 |
| Model request count | 2 | 0 | 27 | 27 | 27 | 27 | 27 |
| Within-run median request duration (ms) | 2 | 0 | 3766.839 | 3562.702 | 3970.976 | 3358.565 | 4175.113 |
| Within-run median request wait (ms) | 2 | 0 | 892.8942 | 860.0399 | 925.7484 | 827.1857 | 958.6027 |
| Within-run median request transfer (ms) | 2 | 0 | 2885.148 | 2719.467 | 3050.829 | 2553.786 | 3216.51 |
| Within-run median inter-request gap (ms) | 2 | 0 | 279.3402 | 255.6862 | 302.9942 | 232.0322 | 326.6483 |
| Largest request duration (ms) | 2 | 0 | 16134.59 | 15993.73 | 16275.46 | 15852.86 | 16416.33 |
| Largest inter-request gap (ms) | 2 | 0 | 5691.734 | 3910.42 | 7473.048 | 2129.106 | 9254.362 |
| Time after last model response (ms) | 2 | 0 | 743.7664 | 734.9927 | 752.54 | 726.2191 | 761.3137 |

#### superjson-error-stack-serialization — hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 — Pass (completed)

Selected attempts: 1. Task identity: \[&quot;superjson-error-stack-serialization&quot;,&quot;f143004734ea2dd4090e45013a07f091f5bbaee7&quot;,&quot;sha256:dcc10590630fcc927468099eb5118e4bc7170a1f12e01ca5c9404011de072444&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 203212.1 | unavailable | unavailable | 203212.1 | 203212.1 |
| Model (ms) | 1 | 0 | 176671.7 | unavailable | unavailable | 176671.7 | 176671.7 |
| Non-model (ms) | 1 | 0 | 13819.95 | unavailable | unavailable | 13819.95 | 13819.95 |
| Startup (ms) | 1 | 0 | 12720.5 | unavailable | unavailable | 12720.5 | 12720.5 |
| First byte (ms) | 1 | 0 | 881.3643 | unavailable | unavailable | 881.3643 | 881.3643 |
| API turns | 1 | 0 | 20 | unavailable | unavailable | 20 | 20 |
| Input tokens | 1 | 0 | 1131906 | unavailable | unavailable | 1131906 | 1131906 |
| Output tokens | 1 | 0 | 43469 | unavailable | unavailable | 43469 | 43469 |
| Cached input (%) | 1 | 0 | 96.03059 | unavailable | unavailable | 96.03059 | 96.03059 |
| Static cost (USD) | 1 | 0 | 0.03608183 | unavailable | unavailable | 0.03608183 | 0.03608183 |
| Model request count | 1 | 0 | 20 | unavailable | unavailable | 20 | 20 |
| Within-run median request duration (ms) | 1 | 0 | 2358.102 | unavailable | unavailable | 2358.102 | 2358.102 |
| Within-run median request wait (ms) | 1 | 0 | 881.3643 | unavailable | unavailable | 881.3643 | 881.3643 |
| Within-run median request transfer (ms) | 1 | 0 | 1414.58 | unavailable | unavailable | 1414.58 | 1414.58 |
| Within-run median inter-request gap (ms) | 1 | 0 | 182.1726 | unavailable | unavailable | 182.1726 | 182.1726 |
| Largest request duration (ms) | 1 | 0 | 50686.2 | unavailable | unavailable | 50686.2 | 50686.2 |
| Largest inter-request gap (ms) | 1 | 0 | 2276.229 | unavailable | unavailable | 2276.229 | 2276.229 |
| Time after last model response (ms) | 1 | 0 | 753.0462 | unavailable | unavailable | 753.0462 | 753.0462 |

#### superjson-error-stack-serialization — hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 — Verification failure (verify_error)

Selected attempts: 1. Task identity: \[&quot;superjson-error-stack-serialization&quot;,&quot;f143004734ea2dd4090e45013a07f091f5bbaee7&quot;,&quot;sha256:dcc10590630fcc927468099eb5118e4bc7170a1f12e01ca5c9404011de072444&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 281749.2 | unavailable | unavailable | 281749.2 | 281749.2 |
| Model (ms) | 1 | 0 | 255360.6 | unavailable | unavailable | 255360.6 | 255360.6 |
| Non-model (ms) | 1 | 0 | 13406.63 | unavailable | unavailable | 13406.63 | 13406.63 |
| Startup (ms) | 1 | 0 | 12981.92 | unavailable | unavailable | 12981.92 | 12981.92 |
| First byte (ms) | 1 | 0 | 901.2791 | unavailable | unavailable | 901.2791 | 901.2791 |
| API turns | 1 | 0 | 25 | unavailable | unavailable | 25 | 25 |
| Input tokens | 1 | 0 | 1902870 | unavailable | unavailable | 1902870 | 1902870 |
| Output tokens | 1 | 0 | 65351 | unavailable | unavailable | 65351 | 65351 |
| Cached input (%) | 1 | 0 | 97.36198 | unavailable | unavailable | 97.36198 | 97.36198 |
| Static cost (USD) | 1 | 0 | 0.05229832 | unavailable | unavailable | 0.05229832 | 0.05229832 |
| Model request count | 1 | 0 | 25 | unavailable | unavailable | 25 | 25 |
| Within-run median request duration (ms) | 1 | 0 | 4341.119 | unavailable | unavailable | 4341.119 | 4341.119 |
| Within-run median request wait (ms) | 1 | 0 | 901.2791 | unavailable | unavailable | 901.2791 | 901.2791 |
| Within-run median request transfer (ms) | 1 | 0 | 3410.989 | unavailable | unavailable | 3410.989 | 3410.989 |
| Within-run median inter-request gap (ms) | 1 | 0 | 150.6426 | unavailable | unavailable | 150.6426 | 150.6426 |
| Largest request duration (ms) | 1 | 0 | 76866.98 | unavailable | unavailable | 76866.98 | 76866.98 |
| Largest inter-request gap (ms) | 1 | 0 | 2344.785 | unavailable | unavailable | 2344.785 | 2344.785 |
| Time after last model response (ms) | 1 | 0 | 1413.796 | unavailable | unavailable | 1413.796 | 1413.796 |

#### textual-richlog-follow-state — hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;textual-richlog-follow-state&quot;,&quot;a12215b791587a6d94227bd30a0e9291de932106&quot;,&quot;sha256:73fd3d800de9d5dae47edd9b5269e40966664b72d49d8f598964b8b91fdd0b92&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 314315.8 | 306710.3 | 321921.2 | 299104.8 | 329526.7 |
| Model (ms) | 2 | 0 | 274905.1 | 270116.9 | 279693.3 | 265328.7 | 284481.5 |
| Non-model (ms) | 2 | 0 | 26800.66 | 24106.39 | 29494.93 | 21412.12 | 32189.2 |
| Startup (ms) | 2 | 0 | 12610 | 12487 | 12732.99 | 12364.01 | 12855.99 |
| First byte (ms) | 2 | 0 | 901.0005 | 879.2396 | 922.7613 | 857.4788 | 944.5221 |
| API turns | 2 | 0 | 53 | 51.5 | 54.5 | 50 | 56 |
| Input tokens | 2 | 0 | 4206189 | 4047902 | 4364475 | 3889616 | 4522761 |
| Output tokens | 2 | 0 | 67167.5 | 64646.25 | 69688.75 | 62125 | 72210 |
| Cached input (%) | 2 | 0 | 98.25437 | 98.19815 | 98.31059 | 98.14192 | 98.36682 |
| Static cost (USD) | 2 | 0 | 0.06366014 | 0.06161398 | 0.06570629 | 0.05956783 | 0.06775244 |
| Model request count | 2 | 0 | 53 | 51.5 | 54.5 | 50 | 56 |
| Within-run median request duration (ms) | 2 | 0 | 2594.666 | 2374.695 | 2814.637 | 2154.724 | 3034.608 |
| Within-run median request wait (ms) | 2 | 0 | 901.0005 | 879.2396 | 922.7613 | 857.4788 | 944.5221 |
| Within-run median request transfer (ms) | 2 | 0 | 1670.72 | 1421.157 | 1920.282 | 1171.595 | 2169.845 |
| Within-run median inter-request gap (ms) | 2 | 0 | 166.6418 | 157.4053 | 175.8784 | 148.1687 | 185.115 |
| Largest request duration (ms) | 2 | 0 | 43318.7 | 33957.97 | 52679.43 | 24597.24 | 62040.16 |
| Largest inter-request gap (ms) | 2 | 0 | 4268.748 | 3822.72 | 4714.777 | 3376.692 | 5160.805 |
| Time after last model response (ms) | 2 | 0 | 853.5687 | 844.7116 | 862.4257 | 835.8546 | 871.2827 |

#### tomlkit-toml-table-converters — hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 — Pass (completed)

Selected attempts: 1. Task identity: \[&quot;tomlkit-toml-table-converters&quot;,&quot;962de91aaf103135f400e5108a798a59a10dc17e&quot;,&quot;sha256:68dd891458463c9f930dcbbd59b4442065c145d66ce3b5813af82ca5ec8f4966&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 326379.7 | unavailable | unavailable | 326379.7 | 326379.7 |
| Model (ms) | 1 | 0 | 299527.5 | unavailable | unavailable | 299527.5 | 299527.5 |
| Non-model (ms) | 1 | 0 | 11831.89 | unavailable | unavailable | 11831.89 | 11831.89 |
| Startup (ms) | 1 | 0 | 15020.34 | unavailable | unavailable | 15020.34 | 15020.34 |
| First byte (ms) | 1 | 0 | 890.8474 | unavailable | unavailable | 890.8474 | 890.8474 |
| API turns | 1 | 0 | 48 | unavailable | unavailable | 48 | 48 |
| Input tokens | 1 | 0 | 4513073 | unavailable | unavailable | 4513073 | 4513073 |
| Output tokens | 1 | 0 | 70740 | unavailable | unavailable | 70740 | 70740 |
| Cached input (%) | 1 | 0 | 97.99088 | unavailable | unavailable | 97.99088 | 97.99088 |
| Static cost (USD) | 1 | 0 | 0.06931215 | unavailable | unavailable | 0.06931215 | 0.06931215 |
| Model request count | 1 | 0 | 48 | unavailable | unavailable | 48 | 48 |
| Within-run median request duration (ms) | 1 | 0 | 3944.48 | unavailable | unavailable | 3944.48 | 3944.48 |
| Within-run median request wait (ms) | 1 | 0 | 890.8474 | unavailable | unavailable | 890.8474 | 890.8474 |
| Within-run median request transfer (ms) | 1 | 0 | 2891.724 | unavailable | unavailable | 2891.724 | 2891.724 |
| Within-run median inter-request gap (ms) | 1 | 0 | 145.403 | unavailable | unavailable | 145.403 | 145.403 |
| Largest request duration (ms) | 1 | 0 | 40494.84 | unavailable | unavailable | 40494.84 | 40494.84 |
| Largest inter-request gap (ms) | 1 | 0 | 1657.061 | unavailable | unavailable | 1657.061 | 1657.061 |
| Time after last model response (ms) | 1 | 0 | 934.3364 | unavailable | unavailable | 934.3364 | 934.3364 |

#### tomlkit-toml-table-converters — hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 — Verification failure (verify_error)

Selected attempts: 1. Task identity: \[&quot;tomlkit-toml-table-converters&quot;,&quot;962de91aaf103135f400e5108a798a59a10dc17e&quot;,&quot;sha256:68dd891458463c9f930dcbbd59b4442065c145d66ce3b5813af82ca5ec8f4966&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 271357.3 | unavailable | unavailable | 271357.3 | 271357.3 |
| Model (ms) | 1 | 0 | 246848.1 | unavailable | unavailable | 246848.1 | 246848.1 |
| Non-model (ms) | 1 | 0 | 11229.56 | unavailable | unavailable | 11229.56 | 11229.56 |
| Startup (ms) | 1 | 0 | 13279.62 | unavailable | unavailable | 13279.62 | 13279.62 |
| First byte (ms) | 1 | 0 | 852.5382 | unavailable | unavailable | 852.5382 | 852.5382 |
| API turns | 1 | 0 | 37 | unavailable | unavailable | 37 | 37 |
| Input tokens | 1 | 0 | 3022837 | unavailable | unavailable | 3022837 | 3022837 |
| Output tokens | 1 | 0 | 61314 | unavailable | unavailable | 61314 | 61314 |
| Cached input (%) | 1 | 0 | 97.57403 | unavailable | unavailable | 97.57403 | 97.57403 |
| Static cost (USD) | 1 | 0 | 0.05663686 | unavailable | unavailable | 0.05663686 | 0.05663686 |
| Model request count | 1 | 0 | 37 | unavailable | unavailable | 37 | 37 |
| Within-run median request duration (ms) | 1 | 0 | 3727.472 | unavailable | unavailable | 3727.472 | 3727.472 |
| Within-run median request wait (ms) | 1 | 0 | 852.5382 | unavailable | unavailable | 852.5382 | 852.5382 |
| Within-run median request transfer (ms) | 1 | 0 | 2839.5 | unavailable | unavailable | 2839.5 | 2839.5 |
| Within-run median inter-request gap (ms) | 1 | 0 | 181.7134 | unavailable | unavailable | 181.7134 | 181.7134 |
| Largest request duration (ms) | 1 | 0 | 35085.15 | unavailable | unavailable | 35085.15 | 35085.15 |
| Largest inter-request gap (ms) | 1 | 0 | 2082.962 | unavailable | unavailable | 2082.962 | 2082.962 |
| Time after last model response (ms) | 1 | 0 | 872.0889 | unavailable | unavailable | 872.0889 | 872.0889 |

#### true-myth-iterable-collection-combinators — hermes @ Hermes Agent v1.0.4 (2026.9.24) · upstream 3158e077 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;true-myth-iterable-collection-combinators&quot;,&quot;5945ad1b96e228ff716275d8a273282101152508&quot;,&quot;sha256:0ecebbb45e561b37ee5d7bcbe80588427f4890fb80fffbbb73ca6b94c7cb8855&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 237305.9 | 202207.4 | 272404.3 | 167108.9 | 307502.8 |
| Model (ms) | 2 | 0 | 179524.8 | 158006 | 201043.6 | 136487.2 | 222562.4 |
| Non-model (ms) | 2 | 0 | 46098.31 | 32600.26 | 59596.37 | 19102.21 | 73094.42 |
| Startup (ms) | 2 | 0 | 11682.76 | 11601.14 | 11764.38 | 11519.52 | 11846 |
| First byte (ms) | 2 | 0 | 1018.563 | 1013.44 | 1023.685 | 1008.317 | 1028.808 |
| API turns | 2 | 0 | 34 | 28.5 | 39.5 | 23 | 45 |
| Input tokens | 2 | 0 | 4606205 | 3702512 | 5509898 | 2798819 | 6413591 |
| Output tokens | 2 | 0 | 48603 | 43692 | 53514 | 38781 | 58425 |
| Cached input (%) | 2 | 0 | 96.48295 | 95.82726 | 97.13864 | 95.17157 | 97.79432 |
| Static cost (USD) | 2 | 0 | 0.06331066 | 0.05742058 | 0.06920075 | 0.05153049 | 0.07509083 |
| Model request count | 2 | 0 | 34 | 28.5 | 39.5 | 23 | 45 |
| Within-run median request duration (ms) | 2 | 0 | 2381.31 | 2311.488 | 2451.132 | 2241.666 | 2520.954 |
| Within-run median request wait (ms) | 2 | 0 | 1018.563 | 1013.44 | 1023.685 | 1008.317 | 1028.808 |
| Within-run median request transfer (ms) | 2 | 0 | 1356.017 | 1285.124 | 1426.91 | 1214.231 | 1497.804 |
| Within-run median inter-request gap (ms) | 2 | 0 | 148.4512 | 132.1286 | 164.7738 | 115.806 | 181.0964 |
| Largest request duration (ms) | 2 | 0 | 34862.36 | 30620.29 | 39104.44 | 26378.21 | 43346.52 |
| Largest inter-request gap (ms) | 2 | 0 | 7272.639 | 7076.819 | 7468.46 | 6880.998 | 7664.28 |
| Time after last model response (ms) | 2 | 0 | 932.986 | 922.8045 | 943.1675 | 912.623 | 953.349 |

#### cattrs-partial-structuring-recovery — omp @ omp/19.6.1 — Pass (completed)

Selected attempts: 1. Task identity: \[&quot;cattrs-partial-structuring-recovery&quot;,&quot;91df27b2a20f26c35777a92f4555438b62c06345&quot;,&quot;sha256:b985f2bd17e9e80bee0fa9b7c0747b2ded92d54d070b32ebfe102e8829a44076&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 277917.5 | unavailable | unavailable | 277917.5 | 277917.5 |
| Model (ms) | 1 | 0 | 241508.5 | unavailable | unavailable | 241508.5 | 241508.5 |
| Non-model (ms) | 1 | 0 | 35113.27 | unavailable | unavailable | 35113.27 | 35113.27 |
| Startup (ms) | 1 | 0 | 1295.692 | unavailable | unavailable | 1295.692 | 1295.692 |
| First byte (ms) | 1 | 0 | 860.6039 | unavailable | unavailable | 860.6039 | 860.6039 |
| API turns | 1 | 0 | 37 | unavailable | unavailable | 37 | 37 |
| Input tokens | 1 | 0 | 2413739 | unavailable | unavailable | 2413739 | 2413739 |
| Output tokens | 1 | 0 | 59284 | unavailable | unavailable | 59284 | 59284 |
| Cached input (%) | 1 | 0 | 96.99143 | unavailable | unavailable | 96.99143 | 96.99143 |
| Static cost (USD) | 1 | 0 | 0.05348661 | unavailable | unavailable | 0.05348661 | 0.05348661 |
| Model request count | 1 | 0 | 37 | unavailable | unavailable | 37 | 37 |
| Within-run median request duration (ms) | 1 | 0 | 1828.314 | unavailable | unavailable | 1828.314 | 1828.314 |
| Within-run median request wait (ms) | 1 | 0 | 860.6039 | unavailable | unavailable | 860.6039 | 860.6039 |
| Within-run median request transfer (ms) | 1 | 0 | 765.7012 | unavailable | unavailable | 765.7012 | 765.7012 |
| Within-run median inter-request gap (ms) | 1 | 0 | 97.37635 | unavailable | unavailable | 97.37635 | 97.37635 |
| Largest request duration (ms) | 1 | 0 | 52922.44 | unavailable | unavailable | 52922.44 | 52922.44 |
| Largest inter-request gap (ms) | 1 | 0 | 23626.04 | unavailable | unavailable | 23626.04 | 23626.04 |
| Time after last model response (ms) | 1 | 0 | 213.3392 | unavailable | unavailable | 213.3392 | 213.3392 |

#### cattrs-partial-structuring-recovery — omp @ omp/19.6.1 — Verification failure (verify_error)

Selected attempts: 1. Task identity: \[&quot;cattrs-partial-structuring-recovery&quot;,&quot;91df27b2a20f26c35777a92f4555438b62c06345&quot;,&quot;sha256:b985f2bd17e9e80bee0fa9b7c0747b2ded92d54d070b32ebfe102e8829a44076&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 244691.7 | unavailable | unavailable | 244691.7 | 244691.7 |
| Model (ms) | 1 | 0 | 192912.5 | unavailable | unavailable | 192912.5 | 192912.5 |
| Non-model (ms) | 1 | 0 | 50583.08 | unavailable | unavailable | 50583.08 | 50583.08 |
| Startup (ms) | 1 | 0 | 1196.076 | unavailable | unavailable | 1196.076 | 1196.076 |
| First byte (ms) | 1 | 0 | 816.5806 | unavailable | unavailable | 816.5806 | 816.5806 |
| API turns | 1 | 0 | 49 | unavailable | unavailable | 49 | 49 |
| Input tokens | 1 | 0 | 2959880 | unavailable | unavailable | 2959880 | 2959880 |
| Output tokens | 1 | 0 | 47829 | unavailable | unavailable | 47829 | 47829 |
| Cached input (%) | 1 | 0 | 97.85045 | unavailable | unavailable | 97.85045 | 97.85045 |
| Static cost (USD) | 1 | 0 | 0.04692977 | unavailable | unavailable | 0.04692977 | 0.04692977 |
| Model request count | 1 | 0 | 49 | unavailable | unavailable | 49 | 49 |
| Within-run median request duration (ms) | 1 | 0 | 1655.928 | unavailable | unavailable | 1655.928 | 1655.928 |
| Within-run median request wait (ms) | 1 | 0 | 816.5806 | unavailable | unavailable | 816.5806 | 816.5806 |
| Within-run median request transfer (ms) | 1 | 0 | 731.7122 | unavailable | unavailable | 731.7122 | 731.7122 |
| Within-run median inter-request gap (ms) | 1 | 0 | 68.87912 | unavailable | unavailable | 68.87912 | 68.87912 |
| Largest request duration (ms) | 1 | 0 | 46109.02 | unavailable | unavailable | 46109.02 | 46109.02 |
| Largest inter-request gap (ms) | 1 | 0 | 19096.73 | unavailable | unavailable | 19096.73 | 19096.73 |
| Time after last model response (ms) | 1 | 0 | 256.8516 | unavailable | unavailable | 256.8516 | 256.8516 |

#### happy-dom-deterministic-intersectionobserver — omp @ omp/19.6.1 — Pass (completed)

Selected attempts: 1. Task identity: \[&quot;happy-dom-deterministic-intersectionobserver&quot;,&quot;32b2a8e60eab482c023af377160bf294d6da0318&quot;,&quot;sha256:a4df294272f2165ce894306ab1eec5284fe426ddaa66cf08bb3c4755a9f8faa2&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 331863.3 | unavailable | unavailable | 331863.3 | 331863.3 |
| Model (ms) | 1 | 0 | 295088.8 | unavailable | unavailable | 295088.8 | 295088.8 |
| Non-model (ms) | 1 | 0 | 34933.59 | unavailable | unavailable | 34933.59 | 34933.59 |
| Startup (ms) | 1 | 0 | 1840.923 | unavailable | unavailable | 1840.923 | 1840.923 |
| First byte (ms) | 1 | 0 | 892.2578 | unavailable | unavailable | 892.2578 | 892.2578 |
| API turns | 1 | 0 | 55 | unavailable | unavailable | 55 | 55 |
| Input tokens | 1 | 0 | 4093754 | unavailable | unavailable | 4093754 | 4093754 |
| Output tokens | 1 | 0 | 66598 | unavailable | unavailable | 66598 | 66598 |
| Cached input (%) | 1 | 0 | 98.2101 | unavailable | unavailable | 98.2101 | 98.2101 |
| Static cost (USD) | 1 | 0 | 0.06301134 | unavailable | unavailable | 0.06301134 | 0.06301134 |
| Model request count | 1 | 0 | 55 | unavailable | unavailable | 55 | 55 |
| Within-run median request duration (ms) | 1 | 0 | 2056.021 | unavailable | unavailable | 2056.021 | 2056.021 |
| Within-run median request wait (ms) | 1 | 0 | 892.2578 | unavailable | unavailable | 892.2578 | 892.2578 |
| Within-run median request transfer (ms) | 1 | 0 | 1035.285 | unavailable | unavailable | 1035.285 | 1035.285 |
| Within-run median inter-request gap (ms) | 1 | 0 | 30.58183 | unavailable | unavailable | 30.58183 | 30.58183 |
| Largest request duration (ms) | 1 | 0 | 53513.65 | unavailable | unavailable | 53513.65 | 53513.65 |
| Largest inter-request gap (ms) | 1 | 0 | 5461.986 | unavailable | unavailable | 5461.986 | 5461.986 |
| Time after last model response (ms) | 1 | 0 | 206.514 | unavailable | unavailable | 206.514 | 206.514 |

#### happy-dom-deterministic-intersectionobserver — omp @ omp/19.6.1 — Verification failure (verify_error)

Selected attempts: 1. Task identity: \[&quot;happy-dom-deterministic-intersectionobserver&quot;,&quot;32b2a8e60eab482c023af377160bf294d6da0318&quot;,&quot;sha256:a4df294272f2165ce894306ab1eec5284fe426ddaa66cf08bb3c4755a9f8faa2&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 482915 | unavailable | unavailable | 482915 | 482915 |
| Model (ms) | 1 | 0 | 420090.8 | unavailable | unavailable | 420090.8 | 420090.8 |
| Non-model (ms) | 1 | 0 | 61062.87 | unavailable | unavailable | 61062.87 | 61062.87 |
| Startup (ms) | 1 | 0 | 1761.295 | unavailable | unavailable | 1761.295 | 1761.295 |
| First byte (ms) | 1 | 0 | 931.5495 | unavailable | unavailable | 931.5495 | 931.5495 |
| API turns | 1 | 0 | 89 | unavailable | unavailable | 89 | 89 |
| Input tokens | 1 | 0 | 10572640 | unavailable | unavailable | 10572640 | 10572640 |
| Output tokens | 1 | 0 | 101150 | unavailable | unavailable | 101150 | 101150 |
| Cached input (%) | 1 | 0 | 98.94336 | unavailable | unavailable | 98.94336 | 98.94336 |
| Static cost (USD) | 1 | 0 | 0.10883 | unavailable | unavailable | 0.10883 | 0.10883 |
| Model request count | 1 | 0 | 89 | unavailable | unavailable | 89 | 89 |
| Within-run median request duration (ms) | 1 | 0 | 2004.006 | unavailable | unavailable | 2004.006 | 2004.006 |
| Within-run median request wait (ms) | 1 | 0 | 931.5495 | unavailable | unavailable | 931.5495 | 931.5495 |
| Within-run median request transfer (ms) | 1 | 0 | 930.8721 | unavailable | unavailable | 930.8721 | 930.8721 |
| Within-run median inter-request gap (ms) | 1 | 0 | 29.68526 | unavailable | unavailable | 29.68526 | 29.68526 |
| Largest request duration (ms) | 1 | 0 | 48680.06 | unavailable | unavailable | 48680.06 | 48680.06 |
| Largest inter-request gap (ms) | 1 | 0 | 7931.333 | unavailable | unavailable | 7931.333 | 7931.333 |
| Time after last model response (ms) | 1 | 0 | 214.6403 | unavailable | unavailable | 214.6403 | 214.6403 |

#### ink-grid-box-layout — omp @ omp/19.6.1 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;ink-grid-box-layout&quot;,&quot;477fda7df7781406d2ba046eb48dd5391e964b72&quot;,&quot;sha256:73daa7eb11dec0d43e523434d28a66ee9d3ac063fda33d9e26183d867739dbb1&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 439386.2 | 433120 | 445652.3 | 426853.8 | 451918.5 |
| Model (ms) | 2 | 0 | 365872.9 | 362476.1 | 369269.7 | 359079.3 | 372666.5 |
| Non-model (ms) | 2 | 0 | 71716.66 | 68828.53 | 74604.79 | 65940.4 | 77492.92 |
| Startup (ms) | 2 | 0 | 1796.606 | 1777.822 | 1815.39 | 1759.039 | 1834.173 |
| First byte (ms) | 2 | 0 | 890.8926 | 875.81 | 905.9752 | 860.7274 | 921.0579 |
| API turns | 2 | 0 | 74 | 72 | 76 | 70 | 78 |
| Input tokens | 2 | 0 | 6376464 | 6136336 | 6616592 | 5896208 | 6856720 |
| Output tokens | 2 | 0 | 85312 | 85265.5 | 85358.5 | 85219 | 85405 |
| Cached input (%) | 2 | 0 | 98.75406 | 98.72672 | 98.78141 | 98.69937 | 98.80876 |
| Static cost (USD) | 2 | 0 | 0.08195664 | 0.0810807 | 0.08283258 | 0.08020476 | 0.08370852 |
| Model request count | 2 | 0 | 74 | 72 | 76 | 70 | 78 |
| Within-run median request duration (ms) | 2 | 0 | 1950.696 | 1884.847 | 2016.544 | 1818.999 | 2082.392 |
| Within-run median request wait (ms) | 2 | 0 | 890.8926 | 875.81 | 905.9752 | 860.7274 | 921.0579 |
| Within-run median request transfer (ms) | 2 | 0 | 1096.126 | 1040.614 | 1151.639 | 985.1022 | 1207.151 |
| Within-run median inter-request gap (ms) | 2 | 0 | 295.9522 | 192.7525 | 399.1518 | 89.55281 | 502.3515 |
| Largest request duration (ms) | 2 | 0 | 46202.46 | 43955.87 | 48449.05 | 41709.28 | 50695.63 |
| Largest inter-request gap (ms) | 2 | 0 | 9648.407 | 7691.551 | 11605.26 | 5734.695 | 13562.12 |
| Time after last model response (ms) | 2 | 0 | 227.8353 | 221.3522 | 234.3184 | 214.8691 | 240.8015 |

#### psd-tools-blend-range-api — omp @ omp/19.6.1 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;psd-tools-blend-range-api&quot;,&quot;01595992c5f4d4695251fdf58b3edb5302d3ba46&quot;,&quot;sha256:fbfcc5b7e68a2d8fd97688c69808049d582113368f388929d7d46ac44a592cd9&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 152996.6 | 142130.6 | 163862.6 | 131264.5 | 174728.7 |
| Model (ms) | 2 | 0 | 129997.6 | 122522.7 | 137472.5 | 115047.7 | 144947.5 |
| Non-model (ms) | 2 | 0 | 21741.05 | 18343.56 | 25138.54 | 14946.07 | 28536.03 |
| Startup (ms) | 2 | 0 | 1257.953 | 1251.56 | 1264.346 | 1245.167 | 1270.739 |
| First byte (ms) | 2 | 0 | 809.1189 | 794.7448 | 823.4929 | 780.3707 | 837.867 |
| API turns | 2 | 0 | 34 | 33 | 35 | 32 | 36 |
| Input tokens | 2 | 0 | 1584076 | 1535840 | 1632312 | 1487604 | 1680548 |
| Output tokens | 2 | 0 | 35294 | 32043.5 | 38544.5 | 28793 | 41795 |
| Cached input (%) | 2 | 0 | 95.82149 | 95.35563 | 96.28734 | 94.88977 | 96.7532 |
| Static cost (USD) | 2 | 0 | 0.03552655 | 0.03422005 | 0.03683305 | 0.03291355 | 0.03813955 |
| Model request count | 2 | 0 | 34 | 33 | 35 | 32 | 36 |
| Within-run median request duration (ms) | 2 | 0 | 2147.819 | 2061.157 | 2234.482 | 1974.494 | 2321.144 |
| Within-run median request wait (ms) | 2 | 0 | 809.1189 | 794.7448 | 823.4929 | 780.3707 | 837.867 |
| Within-run median request transfer (ms) | 2 | 0 | 945.2343 | 861.0295 | 1029.439 | 776.8246 | 1113.644 |
| Within-run median inter-request gap (ms) | 2 | 0 | 72.80672 | 52.77355 | 92.83989 | 32.74038 | 112.8731 |
| Largest request duration (ms) | 2 | 0 | 14660.52 | 13443.4 | 15877.64 | 12226.28 | 17094.76 |
| Largest inter-request gap (ms) | 2 | 0 | 4766.709 | 4318.039 | 5215.379 | 3869.368 | 5664.05 |
| Time after last model response (ms) | 2 | 0 | 299.1202 | 252.6756 | 345.5649 | 206.2309 | 392.0095 |

#### superjson-error-stack-serialization — omp @ omp/19.6.1 — Pass (completed)

Selected attempts: 1. Task identity: \[&quot;superjson-error-stack-serialization&quot;,&quot;f143004734ea2dd4090e45013a07f091f5bbaee7&quot;,&quot;sha256:dcc10590630fcc927468099eb5118e4bc7170a1f12e01ca5c9404011de072444&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 245694.5 | unavailable | unavailable | 245694.5 | 245694.5 |
| Model (ms) | 1 | 0 | 225260.6 | unavailable | unavailable | 225260.6 | 225260.6 |
| Non-model (ms) | 1 | 0 | 18558.13 | unavailable | unavailable | 18558.13 | 18558.13 |
| Startup (ms) | 1 | 0 | 1875.764 | unavailable | unavailable | 1875.764 | 1875.764 |
| First byte (ms) | 1 | 0 | 886.5543 | unavailable | unavailable | 886.5543 | 886.5543 |
| API turns | 1 | 0 | 37 | unavailable | unavailable | 37 | 37 |
| Input tokens | 1 | 0 | 1817756 | unavailable | unavailable | 1817756 | 1817756 |
| Output tokens | 1 | 0 | 57852 | unavailable | unavailable | 57852 | 57852 |
| Cached input (%) | 1 | 0 | 97.64655 | unavailable | unavailable | 97.64655 | 97.64655 |
| Static cost (USD) | 1 | 0 | 0.04645313 | unavailable | unavailable | 0.04645313 | 0.04645313 |
| Model request count | 1 | 0 | 37 | unavailable | unavailable | 37 | 37 |
| Within-run median request duration (ms) | 1 | 0 | 1714.716 | unavailable | unavailable | 1714.716 | 1714.716 |
| Within-run median request wait (ms) | 1 | 0 | 886.5543 | unavailable | unavailable | 886.5543 | 886.5543 |
| Within-run median request transfer (ms) | 1 | 0 | 689.1605 | unavailable | unavailable | 689.1605 | 689.1605 |
| Within-run median inter-request gap (ms) | 1 | 0 | 37.88291 | unavailable | unavailable | 37.88291 | 37.88291 |
| Largest request duration (ms) | 1 | 0 | 49583.59 | unavailable | unavailable | 49583.59 | 49583.59 |
| Largest inter-request gap (ms) | 1 | 0 | 2968.076 | unavailable | unavailable | 2968.076 | 2968.076 |
| Time after last model response (ms) | 1 | 0 | 182.4385 | unavailable | unavailable | 182.4385 | 182.4385 |

#### superjson-error-stack-serialization — omp @ omp/19.6.1 — Verification failure (verify_error)

Selected attempts: 1. Task identity: \[&quot;superjson-error-stack-serialization&quot;,&quot;f143004734ea2dd4090e45013a07f091f5bbaee7&quot;,&quot;sha256:dcc10590630fcc927468099eb5118e4bc7170a1f12e01ca5c9404011de072444&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 262300.8 | unavailable | unavailable | 262300.8 | 262300.8 |
| Model (ms) | 1 | 0 | 247928.9 | unavailable | unavailable | 247928.9 | 247928.9 |
| Non-model (ms) | 1 | 0 | 12462.86 | unavailable | unavailable | 12462.86 | 12462.86 |
| Startup (ms) | 1 | 0 | 1909.034 | unavailable | unavailable | 1909.034 | 1909.034 |
| First byte (ms) | 1 | 0 | 776.9095 | unavailable | unavailable | 776.9095 | 776.9095 |
| API turns | 1 | 0 | 27 | unavailable | unavailable | 27 | 27 |
| Input tokens | 1 | 0 | 1209362 | unavailable | unavailable | 1209362 | 1209362 |
| Output tokens | 1 | 0 | 64651 | unavailable | unavailable | 64651 | 64651 |
| Cached input (%) | 1 | 0 | 97.04555 | unavailable | unavailable | 97.04555 | 97.04555 |
| Static cost (USD) | 1 | 0 | 0.047671 | unavailable | unavailable | 0.047671 | 0.047671 |
| Model request count | 1 | 0 | 27 | unavailable | unavailable | 27 | 27 |
| Within-run median request duration (ms) | 1 | 0 | 3447.528 | unavailable | unavailable | 3447.528 | 3447.528 |
| Within-run median request wait (ms) | 1 | 0 | 776.9095 | unavailable | unavailable | 776.9095 | 776.9095 |
| Within-run median request transfer (ms) | 1 | 0 | 2611.656 | unavailable | unavailable | 2611.656 | 2611.656 |
| Within-run median inter-request gap (ms) | 1 | 0 | 111.2985 | unavailable | unavailable | 111.2985 | 111.2985 |
| Largest request duration (ms) | 1 | 0 | 70318.44 | unavailable | unavailable | 70318.44 | 70318.44 |
| Largest inter-request gap (ms) | 1 | 0 | 1984.519 | unavailable | unavailable | 1984.519 | 1984.519 |
| Time after last model response (ms) | 1 | 0 | 497.3821 | unavailable | unavailable | 497.3821 | 497.3821 |

#### textual-richlog-follow-state — omp @ omp/19.6.1 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;textual-richlog-follow-state&quot;,&quot;a12215b791587a6d94227bd30a0e9291de932106&quot;,&quot;sha256:73fd3d800de9d5dae47edd9b5269e40966664b72d49d8f598964b8b91fdd0b92&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 299465.1 | 284334 | 314596.3 | 269202.8 | 329727.5 |
| Model (ms) | 2 | 0 | 271278.2 | 258319.9 | 284236.5 | 245361.5 | 297194.8 |
| Non-model (ms) | 2 | 0 | 26804.75 | 24695.88 | 28913.61 | 22587.02 | 31022.48 |
| Startup (ms) | 2 | 0 | 1382.207 | 1318.208 | 1446.207 | 1254.209 | 1510.206 |
| First byte (ms) | 2 | 0 | 851.4775 | 847.6227 | 855.3323 | 843.7679 | 859.1871 |
| API turns | 2 | 0 | 54.5 | 52.75 | 56.25 | 51 | 58 |
| Input tokens | 2 | 0 | 3692874 | 3394858 | 3990889 | 3096842 | 4288905 |
| Output tokens | 2 | 0 | 68125.5 | 66595.75 | 69655.25 | 65066 | 71185 |
| Cached input (%) | 2 | 0 | 98.07971 | 98.03738 | 98.12203 | 97.99505 | 98.16436 |
| Static cost (USD) | 2 | 0 | 0.06230412 | 0.05988074 | 0.0647275 | 0.05745736 | 0.06715088 |
| Model request count | 2 | 0 | 54.5 | 52.75 | 56.25 | 51 | 58 |
| Within-run median request duration (ms) | 2 | 0 | 2347.71 | 2334.056 | 2361.364 | 2320.402 | 2375.018 |
| Within-run median request wait (ms) | 2 | 0 | 851.4775 | 847.6227 | 855.3323 | 843.7679 | 859.1871 |
| Within-run median request transfer (ms) | 2 | 0 | 1439.917 | 1386.345 | 1493.489 | 1332.773 | 1547.061 |
| Within-run median inter-request gap (ms) | 2 | 0 | 121.0343 | 101.2271 | 140.8415 | 81.41987 | 160.6487 |
| Largest request duration (ms) | 2 | 0 | 42419.24 | 35004.31 | 49834.18 | 27589.38 | 57249.11 |
| Largest inter-request gap (ms) | 2 | 0 | 4962.567 | 3729.494 | 6195.639 | 2496.422 | 7428.712 |
| Time after last model response (ms) | 2 | 0 | 342.5674 | 312.6737 | 372.4611 | 282.78 | 402.3548 |

#### tomlkit-toml-table-converters — omp @ omp/19.6.1 — Pass (completed)

Selected attempts: 1. Task identity: \[&quot;tomlkit-toml-table-converters&quot;,&quot;962de91aaf103135f400e5108a798a59a10dc17e&quot;,&quot;sha256:68dd891458463c9f930dcbbd59b4442065c145d66ce3b5813af82ca5ec8f4966&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 419710.2 | unavailable | unavailable | 419710.2 | 419710.2 |
| Model (ms) | 1 | 0 | 394237 | unavailable | unavailable | 394237 | 394237 |
| Non-model (ms) | 1 | 0 | 24242.5 | unavailable | unavailable | 24242.5 | 24242.5 |
| Startup (ms) | 1 | 0 | 1230.72 | unavailable | unavailable | 1230.72 | 1230.72 |
| First byte (ms) | 1 | 0 | 899.7231 | unavailable | unavailable | 899.7231 | 899.7231 |
| API turns | 1 | 0 | 53 | unavailable | unavailable | 53 | 53 |
| Input tokens | 1 | 0 | 4539311 | unavailable | unavailable | 4539311 | 4539311 |
| Output tokens | 1 | 0 | 94181 | unavailable | unavailable | 94181 | 94181 |
| Cached input (%) | 1 | 0 | 98.41141 | unavailable | unavailable | 98.41141 | 98.41141 |
| Static cost (USD) | 1 | 0 | 0.08072685 | unavailable | unavailable | 0.08072685 | 0.08072685 |
| Model request count | 1 | 0 | 53 | unavailable | unavailable | 53 | 53 |
| Within-run median request duration (ms) | 1 | 0 | 3128.399 | unavailable | unavailable | 3128.399 | 3128.399 |
| Within-run median request wait (ms) | 1 | 0 | 899.7231 | unavailable | unavailable | 899.7231 | 899.7231 |
| Within-run median request transfer (ms) | 1 | 0 | 2024.05 | unavailable | unavailable | 2024.05 | 2024.05 |
| Within-run median inter-request gap (ms) | 1 | 0 | 643.6352 | unavailable | unavailable | 643.6352 | 643.6352 |
| Largest request duration (ms) | 1 | 0 | 105974.9 | unavailable | unavailable | 105974.9 | 105974.9 |
| Largest inter-request gap (ms) | 1 | 0 | 2241.654 | unavailable | unavailable | 2241.654 | 2241.654 |
| Time after last model response (ms) | 1 | 0 | 203.1274 | unavailable | unavailable | 203.1274 | 203.1274 |

#### tomlkit-toml-table-converters — omp @ omp/19.6.1 — Verification failure (verify_error)

Selected attempts: 1. Task identity: \[&quot;tomlkit-toml-table-converters&quot;,&quot;962de91aaf103135f400e5108a798a59a10dc17e&quot;,&quot;sha256:68dd891458463c9f930dcbbd59b4442065c145d66ce3b5813af82ca5ec8f4966&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 507168.5 | unavailable | unavailable | 507168.5 | 507168.5 |
| Model (ms) | 1 | 0 | 479794.5 | unavailable | unavailable | 479794.5 | 479794.5 |
| Non-model (ms) | 1 | 0 | 26089.21 | unavailable | unavailable | 26089.21 | 26089.21 |
| Startup (ms) | 1 | 0 | 1284.78 | unavailable | unavailable | 1284.78 | 1284.78 |
| First byte (ms) | 1 | 0 | 825.0107 | unavailable | unavailable | 825.0107 | 825.0107 |
| API turns | 1 | 0 | 61 | unavailable | unavailable | 61 | 61 |
| Input tokens | 1 | 0 | 4721320 | unavailable | unavailable | 4721320 | 4721320 |
| Output tokens | 1 | 0 | 117234 | unavailable | unavailable | 117234 | 117234 |
| Cached input (%) | 1 | 0 | 98.53244 | unavailable | unavailable | 98.53244 | 98.53244 |
| Static cost (USD) | 1 | 0 | 0.0946897 | unavailable | unavailable | 0.0946897 | 0.0946897 |
| Model request count | 1 | 0 | 61 | unavailable | unavailable | 61 | 61 |
| Within-run median request duration (ms) | 1 | 0 | 2710.901 | unavailable | unavailable | 2710.901 | 2710.901 |
| Within-run median request wait (ms) | 1 | 0 | 825.0107 | unavailable | unavailable | 825.0107 | 825.0107 |
| Within-run median request transfer (ms) | 1 | 0 | 1981.468 | unavailable | unavailable | 1981.468 | 1981.468 |
| Within-run median inter-request gap (ms) | 1 | 0 | 644.463 | unavailable | unavailable | 644.463 | 644.463 |
| Largest request duration (ms) | 1 | 0 | 69906.26 | unavailable | unavailable | 69906.26 | 69906.26 |
| Largest inter-request gap (ms) | 1 | 0 | 1645.197 | unavailable | unavailable | 1645.197 | 1645.197 |
| Time after last model response (ms) | 1 | 0 | 211.0497 | unavailable | unavailable | 211.0497 | 211.0497 |

#### true-myth-iterable-collection-combinators — omp @ omp/19.6.1 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;true-myth-iterable-collection-combinators&quot;,&quot;5945ad1b96e228ff716275d8a273282101152508&quot;,&quot;sha256:0ecebbb45e561b37ee5d7bcbe80588427f4890fb80fffbbb73ca6b94c7cb8855&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 258653.9 | 220655.8 | 296652 | 182657.7 | 334650.2 |
| Model (ms) | 2 | 0 | 217638.6 | 187956.8 | 247320.5 | 158274.9 | 277002.4 |
| Non-model (ms) | 2 | 0 | 39693.12 | 31384.54 | 48001.7 | 23075.97 | 56310.28 |
| Startup (ms) | 2 | 0 | 1322.145 | 1314.492 | 1329.798 | 1306.84 | 1337.451 |
| First byte (ms) | 2 | 0 | 902.4346 | 899.778 | 905.0912 | 897.1214 | 907.7478 |
| API turns | 2 | 0 | 48.5 | 42.25 | 54.75 | 36 | 61 |
| Input tokens | 2 | 0 | 4682791 | 3747242 | 5618339 | 2811693 | 6553888 |
| Output tokens | 2 | 0 | 59448 | 51365 | 67531 | 43282 | 75614 |
| Cached input (%) | 2 | 0 | 97.23539 | 96.72537 | 97.74542 | 96.21534 | 98.25545 |
| Static cost (USD) | 2 | 0 | 0.06594222 | 0.05799461 | 0.07388984 | 0.05004699 | 0.08183746 |
| Model request count | 2 | 0 | 48.5 | 42.25 | 54.75 | 36 | 61 |
| Within-run median request duration (ms) | 2 | 0 | 2307.76 | 1866.91 | 2748.61 | 1426.059 | 3189.46 |
| Within-run median request wait (ms) | 2 | 0 | 902.4346 | 899.778 | 905.0912 | 897.1214 | 907.7478 |
| Within-run median request transfer (ms) | 2 | 0 | 1394.496 | 1020.927 | 1768.065 | 647.3587 | 2141.633 |
| Within-run median inter-request gap (ms) | 2 | 0 | 331.0046 | 192.8664 | 469.1428 | 54.72827 | 607.2809 |
| Largest request duration (ms) | 2 | 0 | 32770.71 | 28061.36 | 37480.06 | 23352.01 | 42189.41 |
| Largest inter-request gap (ms) | 2 | 0 | 4001.55 | 3797.039 | 4206.062 | 3592.527 | 4410.574 |
| Time after last model response (ms) | 2 | 0 | 205.068 | 199.4386 | 210.6974 | 193.8091 | 216.3268 |

#### cattrs-partial-structuring-recovery — pi @ 1.10.0 — Pass (completed)

Selected attempts: 1. Task identity: \[&quot;cattrs-partial-structuring-recovery&quot;,&quot;91df27b2a20f26c35777a92f4555438b62c06345&quot;,&quot;sha256:b985f2bd17e9e80bee0fa9b7c0747b2ded92d54d070b32ebfe102e8829a44076&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 202566.9 | unavailable | unavailable | 202566.9 | 202566.9 |
| Model (ms) | 1 | 0 | 172136.9 | unavailable | unavailable | 172136.9 | 172136.9 |
| Non-model (ms) | 1 | 0 | 29989.53 | unavailable | unavailable | 29989.53 | 29989.53 |
| Startup (ms) | 1 | 0 | 440.4351 | unavailable | unavailable | 440.4351 | 440.4351 |
| First byte (ms) | 1 | 0 | 799.5585 | unavailable | unavailable | 799.5585 | 799.5585 |
| API turns | 1 | 0 | 30 | unavailable | unavailable | 30 | 30 |
| Input tokens | 1 | 0 | 1790774 | unavailable | unavailable | 1790774 | 1790774 |
| Output tokens | 1 | 0 | 43224 | unavailable | unavailable | 43224 | 43224 |
| Cached input (%) | 1 | 0 | 97.10215 | unavailable | unavailable | 97.10215 | 97.10215 |
| Static cost (USD) | 1 | 0 | 0.03893514 | unavailable | unavailable | 0.03893514 | 0.03893514 |
| Model request count | 1 | 0 | 30 | unavailable | unavailable | 30 | 30 |
| Within-run median request duration (ms) | 1 | 0 | 1853.353 | unavailable | unavailable | 1853.353 | 1853.353 |
| Within-run median request wait (ms) | 1 | 0 | 799.5585 | unavailable | unavailable | 799.5585 | 799.5585 |
| Within-run median request transfer (ms) | 1 | 0 | 966.6189 | unavailable | unavailable | 966.6189 | 966.6189 |
| Within-run median inter-request gap (ms) | 1 | 0 | 34.54777 | unavailable | unavailable | 34.54777 | 34.54777 |
| Largest request duration (ms) | 1 | 0 | 49827.52 | unavailable | unavailable | 49827.52 | 49827.52 |
| Largest inter-request gap (ms) | 1 | 0 | 18702.03 | unavailable | unavailable | 18702.03 | 18702.03 |
| Time after last model response (ms) | 1 | 0 | 132.9934 | unavailable | unavailable | 132.9934 | 132.9934 |

#### cattrs-partial-structuring-recovery — pi @ 1.10.0 — Verification failure (verify_error)

Selected attempts: 1. Task identity: \[&quot;cattrs-partial-structuring-recovery&quot;,&quot;91df27b2a20f26c35777a92f4555438b62c06345&quot;,&quot;sha256:b985f2bd17e9e80bee0fa9b7c0747b2ded92d54d070b32ebfe102e8829a44076&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 1 | 0 | 304997.4 | unavailable | unavailable | 304997.4 | 304997.4 |
| Model (ms) | 1 | 0 | 219148.1 | unavailable | unavailable | 219148.1 | 219148.1 |
| Non-model (ms) | 1 | 0 | 85374.59 | unavailable | unavailable | 85374.59 | 85374.59 |
| Startup (ms) | 1 | 0 | 474.7764 | unavailable | unavailable | 474.7764 | 474.7764 |
| First byte (ms) | 1 | 0 | 853.3005 | unavailable | unavailable | 853.3005 | 853.3005 |
| API turns | 1 | 0 | 39 | unavailable | unavailable | 39 | 39 |
| Input tokens | 1 | 0 | 3259701 | unavailable | unavailable | 3259701 | 3259701 |
| Output tokens | 1 | 0 | 58787 | unavailable | unavailable | 58787 | 58787 |
| Cached input (%) | 1 | 0 | 98.01144 | unavailable | unavailable | 98.01144 | 98.01144 |
| Static cost (USD) | 1 | 0 | 0.05457999 | unavailable | unavailable | 0.05457999 | 0.05457999 |
| Model request count | 1 | 0 | 39 | unavailable | unavailable | 39 | 39 |
| Within-run median request duration (ms) | 1 | 0 | 2001.257 | unavailable | unavailable | 2001.257 | 2001.257 |
| Within-run median request wait (ms) | 1 | 0 | 853.3005 | unavailable | unavailable | 853.3005 | 853.3005 |
| Within-run median request transfer (ms) | 1 | 0 | 1064.707 | unavailable | unavailable | 1064.707 | 1064.707 |
| Within-run median inter-request gap (ms) | 1 | 0 | 51.26305 | unavailable | unavailable | 51.26305 | 51.26305 |
| Largest request duration (ms) | 1 | 0 | 46143.21 | unavailable | unavailable | 46143.21 | 46143.21 |
| Largest inter-request gap (ms) | 1 | 0 | 73521.01 | unavailable | unavailable | 73521.01 | 73521.01 |
| Time after last model response (ms) | 1 | 0 | 179.5504 | unavailable | unavailable | 179.5504 | 179.5504 |

#### happy-dom-deterministic-intersectionobserver — pi @ 1.10.0 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;happy-dom-deterministic-intersectionobserver&quot;,&quot;32b2a8e60eab482c023af377160bf294d6da0318&quot;,&quot;sha256:a4df294272f2165ce894306ab1eec5284fe426ddaa66cf08bb3c4755a9f8faa2&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 256832.7 | 237543.9 | 276121.5 | 218255.1 | 295410.3 |
| Model (ms) | 2 | 0 | 231642.6 | 214102.4 | 249182.7 | 196562.3 | 266722.9 |
| Non-model (ms) | 2 | 0 | 24207.76 | 22447.29 | 25968.23 | 20686.82 | 27728.71 |
| Startup (ms) | 2 | 0 | 982.3787 | 970.5565 | 994.2009 | 958.7343 | 1006.023 |
| First byte (ms) | 2 | 0 | 807.3566 | 798.9464 | 815.7668 | 790.5361 | 824.177 |
| API turns | 2 | 0 | 32.5 | 28.25 | 36.75 | 24 | 41 |
| Input tokens | 2 | 0 | 1915966 | 1555651 | 2276280 | 1195337 | 2636594 |
| Output tokens | 2 | 0 | 58153.5 | 54905.25 | 61401.75 | 51657 | 64650 |
| Cached input (%) | 2 | 0 | 97.10669 | 96.77272 | 97.44066 | 96.43874 | 97.77463 |
| Static cost (USD) | 2 | 0 | 0.04808136 | 0.04445961 | 0.05170311 | 0.04083785 | 0.05532486 |
| Model request count | 2 | 0 | 32.5 | 28.25 | 36.75 | 24 | 41 |
| Within-run median request duration (ms) | 2 | 0 | 4117.365 | 3390.498 | 4844.233 | 2663.63 | 5571.1 |
| Within-run median request wait (ms) | 2 | 0 | 807.3566 | 798.9464 | 815.7668 | 790.5361 | 824.177 |
| Within-run median request transfer (ms) | 2 | 0 | 3269.501 | 2532.498 | 4006.504 | 1795.494 | 4743.508 |
| Within-run median inter-request gap (ms) | 2 | 0 | 32.0364 | 28.97284 | 35.09997 | 25.90928 | 38.16353 |
| Largest request duration (ms) | 2 | 0 | 40454.93 | 39671.55 | 41238.31 | 38888.16 | 42021.69 |
| Largest inter-request gap (ms) | 2 | 0 | 3756.175 | 3516.167 | 3996.183 | 3276.159 | 4236.192 |
| Time after last model response (ms) | 2 | 0 | 163.8361 | 157.0269 | 170.6453 | 150.2177 | 177.4545 |

#### ink-grid-box-layout — pi @ 1.10.0 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;ink-grid-box-layout&quot;,&quot;477fda7df7781406d2ba046eb48dd5391e964b72&quot;,&quot;sha256:73daa7eb11dec0d43e523434d28a66ee9d3ac063fda33d9e26183d867739dbb1&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 375878.4 | 338565 | 413191.7 | 301251.6 | 450505.1 |
| Model (ms) | 2 | 0 | 278136.8 | 267851.6 | 288422 | 257566.4 | 298707.2 |
| Non-model (ms) | 2 | 0 | 96857.99 | 69833.77 | 123882.2 | 42809.55 | 150906.4 |
| Startup (ms) | 2 | 0 | 883.6002 | 879.6349 | 887.5655 | 875.6697 | 891.5307 |
| First byte (ms) | 2 | 0 | 839.8279 | 824.4116 | 855.2442 | 808.9953 | 870.6605 |
| API turns | 2 | 0 | 43 | 42 | 44 | 41 | 45 |
| Input tokens | 2 | 0 | 3275127 | 3015302 | 3534951 | 2755477 | 3794776 |
| Output tokens | 2 | 0 | 66163.5 | 64665.75 | 67661.25 | 63168 | 69159 |
| Cached input (%) | 2 | 0 | 98.10065 | 97.97822 | 98.22308 | 97.85579 | 98.34551 |
| Static cost (USD) | 2 | 0 | 0.05885482 | 0.05586182 | 0.06184782 | 0.05286881 | 0.06484082 |
| Model request count | 2 | 0 | 43 | 42 | 44 | 41 | 45 |
| Within-run median request duration (ms) | 2 | 0 | 2678.153 | 2674.838 | 2681.467 | 2671.524 | 2684.781 |
| Within-run median request wait (ms) | 2 | 0 | 839.8279 | 824.4116 | 855.2442 | 808.9953 | 870.6605 |
| Within-run median request transfer (ms) | 2 | 0 | 1785.161 | 1735.82 | 1834.503 | 1686.478 | 1883.845 |
| Within-run median inter-request gap (ms) | 2 | 0 | 150.0844 | 107.2797 | 192.8891 | 64.47496 | 235.6938 |
| Largest request duration (ms) | 2 | 0 | 40669.74 | 39043.07 | 42296.4 | 37416.4 | 43923.07 |
| Largest inter-request gap (ms) | 2 | 0 | 53657.7 | 34886.59 | 72428.81 | 16115.48 | 91199.92 |
| Time after last model response (ms) | 2 | 0 | 150.027 | 149.356 | 150.698 | 148.685 | 151.3691 |

#### psd-tools-blend-range-api — pi @ 1.10.0 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;psd-tools-blend-range-api&quot;,&quot;01595992c5f4d4695251fdf58b3edb5302d3ba46&quot;,&quot;sha256:fbfcc5b7e68a2d8fd97688c69808049d582113368f388929d7d46ac44a592cd9&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 182165.9 | 165533.6 | 198798.3 | 148901.3 | 215430.6 |
| Model (ms) | 2 | 0 | 155917.5 | 137826.9 | 174008.1 | 119736.3 | 192098.7 |
| Non-model (ms) | 2 | 0 | 25775.5 | 24322.25 | 27228.74 | 22869.01 | 28681.99 |
| Startup (ms) | 2 | 0 | 472.9162 | 467.8835 | 477.949 | 462.8508 | 482.9817 |
| First byte (ms) | 2 | 0 | 793.3118 | 785.1066 | 801.5171 | 776.9013 | 809.7223 |
| API turns | 2 | 0 | 32 | 29.5 | 34.5 | 27 | 37 |
| Input tokens | 2 | 0 | 1963427 | 1669930 | 2256924 | 1376433 | 2550421 |
| Output tokens | 2 | 0 | 41398.5 | 37410.25 | 45386.75 | 33422 | 49375 |
| Cached input (%) | 2 | 0 | 96.84508 | 96.47253 | 97.21762 | 96.09999 | 97.59016 |
| Static cost (USD) | 2 | 0 | 0.03919232 | 0.03563296 | 0.04275167 | 0.03207361 | 0.04631103 |
| Model request count | 2 | 0 | 32 | 29.5 | 34.5 | 27 | 37 |
| Within-run median request duration (ms) | 2 | 0 | 2927.381 | 2657.536 | 3197.226 | 2387.691 | 3467.072 |
| Within-run median request wait (ms) | 2 | 0 | 793.3118 | 785.1066 | 801.5171 | 776.9013 | 809.7223 |
| Within-run median request transfer (ms) | 2 | 0 | 2134.301 | 1874.716 | 2393.885 | 1615.132 | 2653.47 |
| Within-run median inter-request gap (ms) | 2 | 0 | 87.86293 | 60.29319 | 115.4327 | 32.72345 | 143.0024 |
| Largest request duration (ms) | 2 | 0 | 31472.04 | 29706.32 | 33237.77 | 27940.59 | 35003.5 |
| Largest inter-request gap (ms) | 2 | 0 | 8507.63 | 7840.309 | 9174.951 | 7172.988 | 9842.271 |
| Time after last model response (ms) | 2 | 0 | 159.5369 | 148.8473 | 170.2266 | 138.1576 | 180.9163 |

#### superjson-error-stack-serialization — pi @ 1.10.0 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;superjson-error-stack-serialization&quot;,&quot;f143004734ea2dd4090e45013a07f091f5bbaee7&quot;,&quot;sha256:dcc10590630fcc927468099eb5118e4bc7170a1f12e01ca5c9404011de072444&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 247242.1 | 226267.1 | 268217 | 205292.1 | 289192 |
| Model (ms) | 2 | 0 | 239469 | 219597.2 | 259340.9 | 199725.4 | 279212.7 |
| Non-model (ms) | 2 | 0 | 6692.582 | 5596.486 | 7788.679 | 4500.389 | 8884.776 |
| Startup (ms) | 2 | 0 | 1080.431 | 1073.368 | 1087.494 | 1066.306 | 1094.557 |
| First byte (ms) | 2 | 0 | 829.1704 | 812.119 | 846.2218 | 795.0676 | 863.2732 |
| API turns | 2 | 0 | 21 | 19.5 | 22.5 | 18 | 24 |
| Input tokens | 2 | 0 | 1174316 | 989926.3 | 1358705 | 805537 | 1543094 |
| Output tokens | 2 | 0 | 64884.5 | 59005.25 | 70763.75 | 53126 | 76643 |
| Cached input (%) | 2 | 0 | 97.86956 | 97.68537 | 98.05376 | 97.50117 | 98.23796 |
| Static cost (USD) | 2 | 0 | 0.04593159 | 0.04159138 | 0.0502718 | 0.03725117 | 0.05461201 |
| Model request count | 2 | 0 | 21 | 19.5 | 22.5 | 18 | 24 |
| Within-run median request duration (ms) | 2 | 0 | 3546.47 | 3363.807 | 3729.134 | 3181.144 | 3911.797 |
| Within-run median request wait (ms) | 2 | 0 | 829.1704 | 812.119 | 846.2218 | 795.0676 | 863.2732 |
| Within-run median request transfer (ms) | 2 | 0 | 2519.243 | 2256.937 | 2781.549 | 1994.63 | 3043.856 |
| Within-run median inter-request gap (ms) | 2 | 0 | 32.65351 | 32.55156 | 32.75545 | 32.44961 | 32.8574 |
| Largest request duration (ms) | 2 | 0 | 74877.24 | 69938.19 | 79816.3 | 64999.13 | 84755.35 |
| Largest inter-request gap (ms) | 2 | 0 | 2087.043 | 1950.903 | 2223.184 | 1814.762 | 2359.325 |
| Time after last model response (ms) | 2 | 0 | 136.6965 | 132.9828 | 140.4101 | 129.2691 | 144.1238 |

#### textual-richlog-follow-state — pi @ 1.10.0 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;textual-richlog-follow-state&quot;,&quot;a12215b791587a6d94227bd30a0e9291de932106&quot;,&quot;sha256:73fd3d800de9d5dae47edd9b5269e40966664b72d49d8f598964b8b91fdd0b92&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 339563.9 | 284770.9 | 394356.8 | 229978 | 449149.8 |
| Model (ms) | 2 | 0 | 243549.6 | 230546 | 256553.2 | 217542.3 | 269556.9 |
| Non-model (ms) | 2 | 0 | 95557.91 | 53773.06 | 137342.8 | 11988.2 | 179127.6 |
| Startup (ms) | 2 | 0 | 456.3614 | 451.9115 | 460.8112 | 447.4617 | 465.261 |
| First byte (ms) | 2 | 0 | 887.9121 | 869.4328 | 906.3914 | 850.9535 | 924.8707 |
| API turns | 2 | 0 | 41.5 | 37.75 | 45.25 | 34 | 49 |
| Input tokens | 2 | 0 | 3087385 | 2783702 | 3391067 | 2480019 | 3694750 |
| Output tokens | 2 | 0 | 60810.5 | 59893.75 | 61727.25 | 58977 | 62644 |
| Cached input (%) | 2 | 0 | 97.93938 | 97.74093 | 98.13784 | 97.54248 | 98.33629 |
| Static cost (USD) | 2 | 0 | 0.0547461 | 0.05326578 | 0.05622642 | 0.05178547 | 0.05770674 |
| Model request count | 2 | 0 | 41.5 | 37.75 | 45.25 | 34 | 49 |
| Within-run median request duration (ms) | 2 | 0 | 2921.541 | 2904.335 | 2938.747 | 2887.129 | 2955.953 |
| Within-run median request wait (ms) | 2 | 0 | 887.9121 | 869.4328 | 906.3914 | 850.9535 | 924.8707 |
| Within-run median request transfer (ms) | 2 | 0 | 2007.618 | 1968.288 | 2046.947 | 1928.959 | 2086.276 |
| Within-run median inter-request gap (ms) | 2 | 0 | 66.8831 | 64.75383 | 69.01237 | 62.62456 | 71.14163 |
| Largest request duration (ms) | 2 | 0 | 55189.01 | 50884.36 | 59493.67 | 46579.71 | 63798.32 |
| Largest inter-request gap (ms) | 2 | 0 | 82395.8 | 42305.66 | 122485.9 | 2215.523 | 162576.1 |
| Time after last model response (ms) | 2 | 0 | 184.8534 | 157.812 | 211.8948 | 130.7705 | 238.9362 |

#### tomlkit-toml-table-converters — pi @ 1.10.0 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;tomlkit-toml-table-converters&quot;,&quot;962de91aaf103135f400e5108a798a59a10dc17e&quot;,&quot;sha256:68dd891458463c9f930dcbbd59b4442065c145d66ce3b5813af82ca5ec8f4966&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 347203.6 | 324530.9 | 369876.3 | 301858.2 | 392549 |
| Model (ms) | 2 | 0 | 342213.1 | 319523 | 364903.1 | 296833 | 387593.2 |
| Non-model (ms) | 2 | 0 | 4529.155 | 4510.59 | 4547.72 | 4492.026 | 4566.285 |
| Startup (ms) | 2 | 0 | 461.3197 | 460.1093 | 462.5301 | 458.8989 | 463.7405 |
| First byte (ms) | 2 | 0 | 852.4443 | 848.9351 | 855.9535 | 845.426 | 859.4627 |
| API turns | 2 | 0 | 44 | 40.5 | 47.5 | 37 | 51 |
| Input tokens | 2 | 0 | 3247129 | 2965826 | 3528432 | 2684523 | 3809735 |
| Output tokens | 2 | 0 | 84514 | 80595 | 88433 | 76676 | 92352 |
| Cached input (%) | 2 | 0 | 98.50268 | 98.41017 | 98.59519 | 98.31765 | 98.6877 |
| Static cost (USD) | 2 | 0 | 0.0674439 | 0.06407101 | 0.07081678 | 0.06069813 | 0.07418967 |
| Model request count | 2 | 0 | 44 | 40.5 | 47.5 | 37 | 51 |
| Within-run median request duration (ms) | 2 | 0 | 2949.815 | 2382.919 | 3516.711 | 1816.024 | 4083.607 |
| Within-run median request wait (ms) | 2 | 0 | 852.4443 | 848.9351 | 855.9535 | 845.426 | 859.4627 |
| Within-run median request transfer (ms) | 2 | 0 | 2093.533 | 1541.539 | 2645.527 | 989.5446 | 3197.521 |
| Within-run median inter-request gap (ms) | 2 | 0 | 44.55387 | 44.38101 | 44.72674 | 44.20814 | 44.89961 |
| Largest request duration (ms) | 2 | 0 | 64047.16 | 55128.8 | 72965.53 | 46210.43 | 81883.89 |
| Largest inter-request gap (ms) | 2 | 0 | 1542.096 | 1408.748 | 1675.445 | 1275.399 | 1808.793 |
| Time after last model response (ms) | 2 | 0 | 137.0079 | 136.8352 | 137.1806 | 136.6624 | 137.3533 |

#### true-myth-iterable-collection-combinators — pi @ 1.10.0 — Pass (completed)

Selected attempts: 2. Task identity: \[&quot;true-myth-iterable-collection-combinators&quot;,&quot;5945ad1b96e228ff716275d8a273282101152508&quot;,&quot;sha256:0ecebbb45e561b37ee5d7bcbe80588427f4890fb80fffbbb73ca6b94c7cb8855&quot;,&quot;prepared-local&quot;\].

| Metric | Valid n | Missing n | Median | Q1 | Q3 | Min | Max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| End-to-end (ms) | 2 | 0 | 189902.1 | 186169.3 | 193634.9 | 182436.5 | 197367.7 |
| Model (ms) | 2 | 0 | 157756.8 | 156007 | 159506.5 | 154257.3 | 161256.3 |
| Non-model (ms) | 2 | 0 | 31655.16 | 26167.2 | 37143.13 | 20679.24 | 42631.09 |
| Startup (ms) | 2 | 0 | 490.1927 | 484.7719 | 495.6134 | 479.3512 | 501.0341 |
| First byte (ms) | 2 | 0 | 967.7737 | 966.9153 | 968.6321 | 966.0569 | 969.4905 |
| API turns | 2 | 0 | 25 | 25 | 25 | 25 | 25 |
| Input tokens | 2 | 0 | 2728608 | 2648069 | 2809148 | 2567529 | 2889687 |
| Output tokens | 2 | 0 | 44471 | 43385.5 | 45556.5 | 42300 | 46642 |
| Cached input (%) | 2 | 0 | 96.17073 | 96.16895 | 96.17251 | 96.16717 | 96.17429 |
| Static cost (USD) | 2 | 0 | 0.05022698 | 0.04888785 | 0.05156612 | 0.04754871 | 0.05290526 |
| Model request count | 2 | 0 | 25 | 25 | 25 | 25 | 25 |
| Within-run median request duration (ms) | 2 | 0 | 3017.163 | 2905.925 | 3128.402 | 2794.686 | 3239.641 |
| Within-run median request wait (ms) | 2 | 0 | 967.7737 | 966.9153 | 968.6321 | 966.0569 | 969.4905 |
| Within-run median request transfer (ms) | 2 | 0 | 2053.57 | 1963.895 | 2143.244 | 1874.221 | 2232.919 |
| Within-run median inter-request gap (ms) | 2 | 0 | 133.9284 | 83.57166 | 184.2851 | 33.21492 | 234.6419 |
| Largest request duration (ms) | 2 | 0 | 32510.38 | 31012.94 | 34007.82 | 29515.5 | 35505.27 |
| Largest inter-request gap (ms) | 2 | 0 | 6922.777 | 5372.899 | 8472.655 | 3823.021 | 10022.53 |
| Time after last model response (ms) | 2 | 0 | 129.0718 | 128.8617 | 129.2819 | 128.6516 | 129.492 |

### Annotated request timelines

#### pinned:codex:tomlkit-toml-table-converters:1:flashcodex16 — most model calls among passes

codex @ codex-cli 0.177.4 · tomlkit-toml-table-converters · Pass (completed). Calls 347 (347 successful). Median duration 4.11s; largest gap 24.44s; time after last 5.13s.

#### pinned:pi:textual-richlog-follow-state:1:flashpi15 — largest inter-request gap among passes

pi @ 1.10.0 · textual-richlog-follow-state · Pass (completed). Calls 49 (49 successful). Median duration 2.89s; largest gap 2m 42.58s; time after last 130.7705 ms.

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
