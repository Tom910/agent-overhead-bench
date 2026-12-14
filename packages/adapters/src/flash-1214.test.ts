import { expect, it } from "vitest";
import { getAdapter } from "./registry.js";

const model = "deepseek/deepseek-v4.1-flash-1214";
const opts = { condition: "pinned" as const, model, workspaceDir: "/work/workspace",
  promptFile: new URL("./flash-1214.test.ts", import.meta.url).pathname,
  env: {}, proxyUrl: "http://localhost:8080", timeoutS: 30 };

it.each([
  ["pi", "1.10.0"], ["omp", "omp/19.6.1"], ["hermes", "Hermes Agent v1.0.4"],
  ["codex", "codex-cli 0.177.4"], ["claude-code", "2.1.347"],
] as const)("pins %s for the Flash refresh", (name, version) => {
  const invocation = getAdapter(name).containerInvocation!(opts);
  expect(invocation.toolVersion).toEqual(version);
  expect(invocation.versionArgv).toContain("--version");
});

it("routes OMP through the isolated proxy and disables context discovery", () => {
  const invocation = getAdapter("omp").containerInvocation!(opts);
  const file = invocation.setupFiles!.find(f => f.path.endsWith("/models.yml"))!;
  expect(file.path).toBe(invocation.env.PI_CODING_AGENT_DIR + "/models.yml");
  expect(JSON.parse(file.contents).providers.aob).toMatchObject({
    baseUrl: opts.proxyUrl + "/v1", models: [{ id: model, contextWindow: 1048576 }],
  });
  expect(invocation.argv).toContain("--no-context-files");
  expect(invocation.argv[0]).toBe("omp");
});
