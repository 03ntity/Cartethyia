-- Per-key custom system prompt. NULL (the column default) means the key uses
-- the tenant's global default system prompt, if one is enabled in console
-- settings; a non-empty value overrides that default for requests on this key.
-- The prompt is prepended ahead of the caller's own system content at dispatch.
ALTER TABLE "api_keys" ADD COLUMN IF NOT EXISTS "system_prompt" text;
