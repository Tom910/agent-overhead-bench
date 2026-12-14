import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, it } from "vitest";
import { piAdapter } from "./pi.js";

function modelEntry(model: string, condition: "pinned" | "default" = "pinned") {
  const root = mkdtempSync(join(tmpdir(), "aob-pi-capacity-"));
  try {
    const promptFile = join(root, "prompt.md");
    writeFileSync(promptFile, "Return OK.");
    const invocation = piAdapter.containerInvocation!({ workspaceDir: root, promptFile,
      model, condition, proxyUrl: "http://127.0.0.1:1234", timeoutS: 10, env: {} });
    const setup = invocation.setupFiles!.find(file => file.path.endsWith("/models.json"))!;
    const config = JSON.parse(setup.contents) as {
      providers: { aob: { baseUrl: string; models: Array<Record<string, unknown>> } };
    };
    expect(config.providers.aob.baseUrl).toBe("http://127.0.0.1:1234/v1");
    return config.providers.aob.models[0];
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

it.each(["deepseek/deepseek-v4.1-flash", "deepseek/deepseek-v4.1-flash-1017", "deepseek/deepseek-v4.1-flash-1214"])("declares the observed pinned capacities for %s instead of Pi's generic limits", model => {
  expect(modelEntry(model)).toEqual({ id: model, contextWindow: 1048576, maxTokens: 393216 });
});

it.each(["mock", "deepseek/deepseek-v4-flash", "deepseek/deepseek-v4.1-flash:free", "deepseek/deepseek-v4.1-flash-1017:free"])(
  "does not assign the pinned model's capacity to %s", model => {
    expect(modelEntry(model)).toEqual({ id: model });
  },
);

it.each(["deepseek/deepseek-v4.1-flash", "deepseek/deepseek-v4.1-flash-1017", "deepseek/deepseek-v4.1-flash-1214"])("does not apply pinned capacities to the native default condition for %s", model => {
  expect(modelEntry(model, "default")).toEqual({ id: model });
});
