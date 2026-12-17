/**
 * Custom system-prompt injection applied to the canonical request before
 * dispatch.
 *
 * A tenant can configure a global default system prompt (console settings), and
 * each API key can carry its own system prompt that overrides that default for
 * requests on that key. The resolved prompt is *prepended* ahead of whatever
 * system content the caller sent, so the caller's own system message still
 * applies after it. Like the other canonical-request transforms this runs on
 * the provider-neutral shape, so it covers every surface (chat, responses,
 * messages) and every provider without per-wire surgery.
 */
import type { CanonicalRequest } from "../canonical-model";

/** Upper bound on a stored/applied system prompt, mirrored by the API validators. */
export const SYSTEM_PROMPT_MAX = 32_000;

/**
 * Resolves the effective custom system prompt for a request: the per-key prompt
 * when set and non-empty, otherwise the enabled global default. Returns
 * `undefined` when neither applies.
 */
export function resolveSystemPrompt(input: {
  readonly perKey?: string | null | undefined;
  readonly globalEnabled?: boolean | undefined;
  readonly globalPrompt?: string | undefined;
}): string | undefined {
  const perKey = typeof input.perKey === "string" ? input.perKey.trim() : "";
  if (perKey !== "") return perKey;
  if (input.globalEnabled === true) {
    const globalPrompt = typeof input.globalPrompt === "string" ? input.globalPrompt.trim() : "";
    if (globalPrompt !== "") return globalPrompt;
  }
  return undefined;
}

/**
 * Prepends a system-prompt text part ahead of the request's existing system
 * content. Idempotent: when the leading system part is already exactly this
 * text, the request is returned unchanged (so a retry or a double-apply does not
 * stack the prompt). Returns the same object by identity when nothing changed.
 */
export function prependSystemPrompt(request: CanonicalRequest, text: string): CanonicalRequest {
  if (text === "") return request;
  const system = request.system ?? [];
  const first = system[0];
  if (first !== undefined && first.kind === "text" && first.text === text) return request;
  return { ...request, system: [{ kind: "text", text }, ...system] };
}
