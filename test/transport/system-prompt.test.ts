/**
 * Custom system-prompt injection: resolution precedence and the prepend.
 *
 * The router lets a tenant set a global default system prompt and lets each API
 * key override it. The resolved prompt is prepended ahead of the caller's own
 * system content so the caller's system message still applies after it. These
 * are the rules the dispatch layer relies on:
 *
 * - A per-key prompt wins over the global default.
 * - The global default applies only when enabled AND non-empty.
 * - Whitespace-only is treated as empty (so a key can't "unset" into a blank).
 * - Prepending is idempotent: a re-apply does not stack the same prompt.
 */
import { describe, expect, test } from "bun:test";
import type { CanonicalRequest } from "../../src/transport/canonical-model";
import { prependSystemPrompt, resolveSystemPrompt } from "../../src/transport/request/system-prompt";

describe("resolveSystemPrompt", () => {
  test("per-key prompt overrides the global default", () => {
    expect(
      resolveSystemPrompt({ perKey: "key persona", globalEnabled: true, globalPrompt: "global" }),
    ).toBe("key persona");
  });

  test("falls back to the global default only when enabled and non-empty", () => {
    expect(resolveSystemPrompt({ globalEnabled: true, globalPrompt: "global" })).toBe("global");
    expect(resolveSystemPrompt({ globalEnabled: false, globalPrompt: "global" })).toBeUndefined();
    expect(resolveSystemPrompt({ globalEnabled: true, globalPrompt: "   " })).toBeUndefined();
  });

  test("treats a whitespace-only per-key value as unset", () => {
    expect(
      resolveSystemPrompt({ perKey: "  \n ", globalEnabled: true, globalPrompt: "global" }),
    ).toBe("global");
  });

  test("returns undefined when nothing applies", () => {
    expect(resolveSystemPrompt({})).toBeUndefined();
    expect(resolveSystemPrompt({ perKey: null })).toBeUndefined();
  });
});

describe("prependSystemPrompt", () => {
  const base: CanonicalRequest = {
    model: "m",
    messages: [],
    generation_controls: {},
    stream: false,
    source_surface: "chat",
    system: [{ kind: "text", text: "caller system" }],
  };

  test("prepends ahead of the caller's existing system content", () => {
    const next = prependSystemPrompt(base, "injected");
    expect(next.system).toEqual([
      { kind: "text", text: "injected" },
      { kind: "text", text: "caller system" },
    ]);
  });

  test("adds system content when the request had none", () => {
    const { system: _omit, ...noSystem } = base;
    const next = prependSystemPrompt(noSystem, "injected");
    expect(next.system).toEqual([{ kind: "text", text: "injected" }]);
  });

  test("is idempotent when the prompt is already the leading part", () => {
    const once = prependSystemPrompt(base, "injected");
    const twice = prependSystemPrompt(once, "injected");
    expect(twice).toBe(once);
  });

  test("returns the same request for an empty prompt", () => {
    expect(prependSystemPrompt(base, "")).toBe(base);
  });
});
