import { ConfigError } from "@aob/contracts";
import { piAdapter } from "./pi.js";
import type { Adapter } from "./types.js";

/** OMP accepts JSON as YAML. Keep the same isolated provider as Pi. */
export const ompAdapter: Adapter = {
  name: "omp",
  capabilities: { ...piAdapter.capabilities },
  containerInvocation(opts) {
    const base = piAdapter.containerInvocation!(opts);
    return {
      ...base,
      image: "aob-omp:s2",
      toolVersion: "omp/19.6.1",
      versionArgv: ["omp", "--version"],
      env: { ...base.env, PI_CODING_AGENT_DIR: "/work/workspace/.aob-pi-home/.pi/agent" },
      setupFiles: base.setupFiles!.map(file => ({ ...file, path: file.path.replace(/models\.json$/, "models.yml") })),
      argv: base.argv.flatMap((arg, index) =>
        arg === "pi" && base.argv[index + 1] === "--print" ? ["omp", "--offline"] : [arg]),
    };
  },
  async version() { throw new ConfigError("Query OMP in its container"); },
  async run() { throw new ConfigError("Use the OMP container invocation"); },
};
