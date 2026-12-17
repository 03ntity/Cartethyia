# Console Router API — panduan untuk agen AI

> Sumber kode: `src/console/console-router.ts` (`createConsoleRouter`, prefix `/console/api`)
> + `src/console/domain-registration.ts` (`registerConsoleDomains`).
> Dokumen ini adalah cermin ringkas dari kode. Jika ragu, baca file `routes.ts`/`contracts.ts`
> yang tercantum di kolom Sumber — jangan menebak path.

## 1. Model dasar

| Aspek | Nilai |
|---|---|
| Base URL console | `<gateway>/console/api` + prefix domain di bawah |
| Framework | Elysia; semua body/query divalidasi skema (`t.Object`, dsb.) |
| Auth browser | Cookie sesi (`POST /console/api/auth/login`) + cookie CSRF; mutasi butuh CSRF |
| Auth alternatif | `Authorization: Bearer <tenant-api-key>` — hanya untuk route katalog yang scope-nya mengizinkan (komentar di `console-router.ts:122-141`) |
| Tenant | Semua route butuh `tenantId` dari keputusan akses; `tenantId === null` → `403 tenant_required` |
| Scope sesi | `dashboard:read` (baca), `dashboard:write` (tulis) |
| Scope katalog provider | `providers:read` / `providers:write`; model: `models:read` / `models:write` (`src/console/providers/catalog/contracts.ts:48-51`). `dashboard:write` **tidak** termasuk — sesi browser diberi scope katalog secara eksplisit via `resolveConsoleAccess` |
| Scope lain | `requireTenantScope(access, ...)` / `requireTenantAnyScope` / `requireGlobalAdmin` / `requireAnyScope` di `src/console/shared/errors.ts` |
| Rate limit + CSRF | `createConsoleCsrfMiddleware`, `createConsoleMutationLimiterMiddleware` di semua `/console/api` |
| Kompresi | Respons JSON dikompresi gzip via `console.wrap(gzipResponse)` — hanya console; `/v1/*` tidak |
| Error | `{ error: string, code?: string }` atau via `errorResponse(error, set, fallback)`; status HTTP mengikuti `ConsoleDomainError` |
| Audit | Mutasi penting mencatat ke `admin_audit_log` via `auditSink.record({ action, target, detail })`; ekspor kredensial mencatat `accountIds` saja, tidak pernah secret |
| Snapshot routing | Tulis yang mengubah routing/provider/key/pool memanggil `snapshotInvalidator.invalidate()` — data plane membaca ulang katalog |

### Cara memanggil (urutan untuk agen)

1. `POST /console/api/auth/login` `{ username|email, password }` → simpan cookie sesi + CSRF.
   Atau pakai Bearer key bila route-nya mendukung (katalog provider/model).
2. `GET /console/api/auth/session` untuk cek `{ status: "authenticated" | "unauthenticated" }`.
3. Panggil `METHOD /console/api<domain-prefix><path>` di bawah dengan `Content-Type: application/json`.
4. Untuk ekspor/backup sensitif, siapkan **password operator** (bukan sesi saja).
5. Jangan kirim `tenantId` di body — tenant diambil dari kredensial pemanggil.

## 2. Auth — prefix `/auth` (`src/console/auth/session.ts`)

| Method & path penuh | Body / query | Respons sukses | Catatan |
|---|---|---|---|
| `POST /console/api/auth/login` | `{ username?: string, email?: string, password: string }` | `200 { status:"success", user_id, requires_setup }` + cookie sesi + CSRF | Lockout per `username:ip` → `429 + retry-after`; tanpa peer address → `503` |
| `GET /console/api/auth/session` | — | `{ status:"authenticated", user_id,... }` atau `{ status:"unauthenticated" }` | Baca cookie sesi |
| `POST /console/api/auth/logout` | — | `{ status:"success" }` | Hapus sesi + cookie |
| `GET /console/api/auth/first-boot` | — | `{ requires_setup: boolean }` | Tanpa auth |
| `POST /console/api/auth/setup` | `{ password: string, username?: string, display_name?: string }` | `{ status:"success", message }` | Hanya bila `requiresSetup()`; kalau sudah → `400 Setup already completed` |
| `POST /console/api/auth/change-password` | `{ currentPassword: string, newPassword: string(min 8) }` | `{ status:"success" }` | Butuh sesi; ganti hash + hapus sesi lain + audit `console.password_changed` |

## 3. Provider — prefix `/providers` (tiga grup route)

### 3a. Katalog provider & akun & model (`src/console/providers/catalog/routes.ts`, operasi `provider-operations.ts` + `model-operations.ts`)

Auth: `PROVIDER_READ_SCOPES` untuk GET, `PROVIDER_WRITE_SCOPES` untuk tulis. Global (`/platform/global/*`) butuh `requireGlobalAdmin`.

| Method & path penuh | Body | Sukses |
|---|---|---|
| `GET /console/api/providers/` | — | `ProviderResponse[]` (+ `configured`, `oauthFlows`, `supportsModelDiscovery`) |
| `GET /console/api/providers/models/flat` | — | Daftar model datar (termasuk alias/combo bila dikonfigurasi) |
| `POST /console/api/providers/connection-test` | `{ baseUrl, apiKey, wireFamily, cliIdentity?, extraHeaders? }` | Hasil tes koneksi BYOK ad-hoc (provider belum disimpan) |
| `GET /console/api/providers/:providerId` | — | `ProviderResponse` **dengan secret** (`capabilityProfile`, `baseUrl`, `compatibilityProfile`) |
| `POST /console/api/providers/` → `201` | `{ providerId: slug lowercase, label?, enabled?, capabilityProfile?, wireFamily?: chat\|responses\|messages, baseUrl?, compatibilityProfile?, models?: string[] }` | `ProviderResponse` (dengan secret); `providerId` reserved (bundled) → `409`; sekaligus `syncByokProvider` agar langsung dispatchable |
| `PATCH /console/api/providers/:providerId` | `{ label?, enabled?, capabilityProfile?, baseUrl?, compatibilityProfile? }` (parsial) | `ProviderResponse` |
| `DELETE /console/api/providers/:providerId` | — | `{ success:true }` |
| `PATCH /console/api/providers/platform/global/:providerId` | sama seperti update | `ProviderResponse` (global admin) |
| `DELETE /console/api/providers/platform/global/:providerId` | — | `{ success:true }` (global admin) |
| `GET /console/api/providers/:providerId/models` | — | Daftar model provider |
| `POST /console/api/providers/:providerId/models` | `{ modelIds: string[], wireFamily? }` | Registrasi model |
| `POST /console/api/providers/:providerId/models/probe` | `{ modelId, route?, wireFamily?, accountId?, prompt?, reasoningEffort?, maxOutputTokens 1..131072, stream? }` | Hasil probe satu model |
| `POST /console/api/providers/:providerId/models/test-models` | — | Probe semua model provider |
| `POST /console/api/providers/:providerId/accounts/probe` | body probe sama | Probe semua akun provider |
| `PATCH /console/api/providers/:providerId/models` | `{ modelId, route, enabled: boolean }` | Set enable model |
| `DELETE /console/api/providers/:providerId/models` | `{ modelId, route }` | Hapus satu model |
| `DELETE /console/api/providers/:providerId/models/bulk` | `{ items: [{ modelId, route }] (1..1000) }` | Hapus massal |
| `POST /console/api/providers/:providerId/models/sync` | — | Sinkronisasi model (discovery) |
| `GET /console/api/providers/:providerId/accounts` | — | `ProviderAccountResponse[]` (tanpa secret) |
| `POST /console/api/providers/:providerId/accounts` → `201` | `{ label?, credentialKind: api_key\|oauth\|none, secret: string, authState? }` | `ProviderAccountResponse` |
| `PATCH /console/api/providers/:providerId/accounts/:accountId` | `{ label?, secret?, status?: active\|disabled, staticToken? }` | `ProviderAccountResponse` |
| `GET /console/api/providers/:providerId/accounts/:accountId/health-events` | — | `AccountHealthEventRecord[]` |
| `POST /console/api/providers/:providerId/accounts/:accountId/recover` | — | `{ success:true }` |
| `POST /console/api/providers/:providerId/accounts/export` | `{ accountIds: string[] }` | `{ exportedAt, accounts: ProviderAccountExport[] }` — lihat §8 |

### 3b. Detail routing per-provider (`src/console/providers/detail/routes.ts`)

| Method & path penuh | Body | Sukses |
|---|---|---|
| `GET /console/api/providers/:providerId/routing` | — | Pengaturan routing provider |
| `GET /console/api/providers/:providerId/account-inflight` | — | Beban in-flight per akun (bila `readRoutingAccountInflight` dikonfigurasi) |
| `PATCH /console/api/providers/:providerId/routing` | `updateRoutingBody` (batas `ROUTING_BOUNDS`, mis. credit floor) | Pengaturan baru |

### 3c. OAuth provider (`src/console/providers/oauth/routes.ts`)

| Method & path penuh | Body / query | Sukses |
|---|---|---|
| `POST /console/api/providers/:providerId/oauth/authorize` → `201` | `{ accountLabel?: string, parameters?: object }` | `beginAuthorize` (URL + state) |
| `GET /console/api/providers/:providerId/oauth/callback?code&state&error` | query provider; `Accept: application/json` → JSON, selain itu halaman HTML | `handleCallback` / `handleCallbackError`; `state` boleh absen untuk server yang tidak menggemakan state (OpenRouter → korelasi per-provider) |
| `POST /console/api/providers/:providerId/oauth/device/start` → `201` | `{ accountLabel?, parameters? }` | `startDevice` |
| `POST /console/api/providers/:providerId/oauth/device/poll` | `{ deviceAuthId: string }` | `pollDevice` |
| `POST /console/api/providers/:providerId/oauth/import` → `201` | `{ accountLabel?, credential: string, fields?: object }` | `importCredential` |

## 4. Backup — prefix `/backup` (`src/console/backup/routes.ts`, `service.ts`)

Keduanya butuh scope `dashboard:write` **dan** password operator (bukan sesi saja).
Kunci tenant diambil dari akses pemanggil — body tidak boleh menamai tenant lain.

| Method & path penuh | Input | Sukses |
|---|---|---|
| `GET /console/api/backup/export?password=...&sections=config,telemetry` | query `password` (wajib), `sections` opsional (default `config`; tolak selain `config\|telemetry`) | File JSON + header `content-disposition: attachment; filename="cartethyia-backup-<ts>.json"`, `cache-control: no-store`. Berisi **seluruh konfigurasi plaintext termasuk kredensial provider & hash API-key** |
| `POST /console/api/backup/import` | `{ password: string, backup: unknown }`; batas `MAX_BACKUP_BYTES` diukur dari body aktual | `{ restored, skipped, report?, format: "native" \| "nine_router" }`; mendeteksi format dulu; `nine_router` dikonversi via `convert9RouterBackup` lalu melewati validasi+transaksi yang sama; selalu `invalidate()` snapshot; bila `api_keys` direstore → `invalidateApiKeyCache()` + `purgeKey` semua key tenant |

## 5. API keys — prefix `/api-keys` (`src/console/domains/api-keys/routes.ts`)

Baca: `dashboard:read`; tulis: `dashboard:write`. `secret` hanya kembali saat create/regenerate.

| Method & path penuh | Body | Sukses |
|---|---|---|
| `GET /console/api/api-keys/` | — | `ApiKeyResponse[]` (top-level saja; template `share` angkanya = template + semua anak) |
| `POST /console/api/api-keys/reorder` | `{ keyIds: string[] }` (harus semua top-level, tepat sekali) | `{ success:true }` |
| `GET /console/api/api-keys/:keyId` | — | `ApiKeyResponse` |
| `GET /console/api/api-keys/:keyId/share-popup-image` | — | Biner gambar (`private, max-age=300`) |
| `GET /console/api/api-keys/:keyId/shares` | — | `ShareLinkResponse[]` (hanya template `share`) |
| `GET /console/api/api-keys/:keyId/shared-keys` | — | Ringkasan child keys |
| `GET /console/api/api-keys/:keyId/shared-keys/:childKeyId/activity` | — | Detail aktivitas child |
| `DELETE /console/api/api-keys/:keyId/shares/:shareId` | — | `{ success:true }` |
| `POST /console/api/api-keys/` | `{ label?, keyMode?: personal\|share, scopes?, keyPrefix?, key? (custom), requestsPerMinute?, dailyTokenLimit?, monthlyTokenLimit?, lifetimeTokenBudget?, maxConcurrentRequests? (`null`=hapus limit), modelPrefix?, modelAllowlist?, modelDenylist?, clientRouterDenylist?, notesTitle?, notesSubtitle?, notesBody?, sharePopup* }` | `CreateApiKeyResponse` (+ `secret` bila `personal`) |
| `PATCH /console/api/api-keys/:keyId` | Parsial dari body di atas | `UpdateApiKeyResponse` (+ `secret` bila kredensial dirotasi); hanya limit yang **diperketat** mem-`purgeKey`; limit baru di-seed dari spend berjalan |
| `DELETE /console/api/api-keys/:keyId` | — | Revoke + `purgeKey` + invalidasi cache (termasuk anak) |
| `GET /console/api/api-keys/:keyId/share` | — | `ShareKeyResponse` atau literal JSON `null` bila belum ada link |
| `POST /console/api/api-keys/:keyId/share` | `{ expiresAt?: ISO\|null, regenerate?: boolean }` opsional | `ShareKeyResponse { id, url, token, kind: enroll\|handoff, expiresAt }`; tanpa `regenerate` mengembalikan link tersimpan |
| `POST /console/api/api-keys/:keyId/regenerate` | — | `{ secret, share }`; hanya `personal`; share lama dirotasi ke `handoff` baru |

## 6. Routing model — prefix `/routing` (`src/console/routing/model/contracts.ts`)

| Method & path penuh | Body | Sukses |
|---|---|---|
| `GET /console/api/routing/aliases` | — | Daftar alias |
| `POST /console/api/routing/aliases` → `201` | `createAliasBody` | Alias baru |
| `PATCH /console/api/routing/aliases/:id` | `updateAliasBody` | Alias diubah |
| `DELETE /console/api/routing/aliases/:id` | — | Dihapus |
| `POST /console/api/routing/aliases/reorder` | `{ ids: string[] }` | `{ success:true }` |
| `GET /console/api/routing/combos` | — | Daftar combo |
| `POST /console/api/routing/combos` → `201` | `createComboBody` | Combo baru |
| `POST /console/api/routing/combos/reorder` | `{ ids }` | `{ success:true }` |
| `POST /console/api/routing/combos/:id/clone` → `201` | — | Salinan combo |
| `PATCH /console/api/routing/combos/:id` | `updateComboBody` | Combo diubah |
| `DELETE /console/api/routing/combos/:id` | — | Dihapus |

Semua tulis meng-`invalidate()` snapshot routing.

## 7. Network pools — prefix `/network/pools` (`src/console/routing/pools/contracts.ts`)

| Method & path penuh | Body | Sukses |
|---|---|---|
| `GET /console/api/network/pools/` | — | Daftar pool |
| `GET /console/api/network/pools/:poolId` | — | Detail pool |
| `POST /console/api/network/pools/` → `201` | `createPoolBody` | Pool baru |
| `PATCH /console/api/network/pools/:poolId` | `updatePoolBody` (parsial) | Pool diubah |
| `DELETE /console/api/network/pools/:poolId` | — | Dihapus |
| `GET /console/api/network/pools/:poolId/health-events` | — | Event kesehatan |
| `POST /console/api/network/pools/:poolId/recover` | — | `{ ... }` pulih |
| `POST /console/api/network/pools/:poolId/health-check` | — | Hasil health check |
| `POST /console/api/network/pools/:poolId/speed-test` | `{ bytes?: number }` opsional | Hasil speed test |
| `POST /console/api/network/pools/test` | `createPoolBody` | Probe pool ad-hoc (tidak disimpan) |
| `POST /console/api/network/pools/test-batch` | `{ targets: CreateNetworkPoolRequest[] }` | Probe banyak target |
| `POST /console/api/network/pools/:poolId/cooldowns/clear` | `{ providerId?: string }` opsional | Cooldown dibersihkan |
| `POST /console/api/network/pools/relay/deploy` | `deployRelayBody` | Deploy relay (fetch SSRF-validated) |
| `GET /console/api/network/pools/strategy` | — | Strategi seleksi pool tenant |
| `PATCH /console/api/network/pools/strategy` | `{ strategy?: least_loaded\|round_robin, rotateCount? }` | Strategi baru |

## 8. Ekspor provider — jawaban rinci

Tidak ada satu endpoint `-export provider definition`. Yang ada:

1. **Ekspor kredensial akun per-provider (tere­kspos):**
   `POST /console/api/providers/:providerId/accounts/export`
   (`routes.ts:296-306` → `provider-operations.ts:479-528`).
   - Auth: `PROVIDER_WRITE_SCOPES` (baca saja tidak cukup).
   - Body: `{ accountIds: string[] }` (wajib; id di luar provider/tenant di-skip diam-diam; akun global `tenantId null` tidak diekspor).
   - Kredensial didekripsi via `resolveExportCredentials` tanpa codec dispatch; gagal refresh → akun tetap diekspor dengan `accessToken: ""`.
   - Respons: `{ exportedAt: ISO, accounts: [{ id, providerId, label, credentialKind, status, accessToken, refreshToken?, inflight?, createdAt, cooldownUntil?, lastErrorCategory? }] }`.
   - Audit `provider_account.exported` (hanya id).
2. **Detail provider dengan secret:**
   `GET /console/api/providers/:providerId` mengembalikan `capabilityProfile`, `baseUrl`, `compatibilityProfile` (`includeSecrets=true`). Bukan file unduhan — dipakai dashboard/form.
3. **Ekspor penuh (termasuk semua provider):**
   `GET /console/api/backup/export?password=...` (§4). Satu-satunya unduhan utuh; setara isi DB dan sensitif.

Contoh agen:

```bash
# 1) login (simpan cookie)
curl -c jar -X POST $GW/console/api/auth/login \
  -H 'content-type: application/json' \
  -d '{"username":"admin","password":"..."}'

# 2) daftar akun lalu ekspor yang dimiliki tenant
curl -b jar $GW/console/api/providers/anthropic/accounts
curl -b jar -X POST $GW/console/api/providers/anthropic/accounts/export \
  -H 'content-type: application/json' \
  -d '{"accountIds":["<uuid-1>","<uuid-2>"]}'

# 3) backup penuh (butuh password lagi di query)
curl -b jar "$GW/console/api/backup/export?password=...&sections=config" -o backup.json
```

## 9. Observabilitas / log / audit / studio / lainnya

Tanpa prefix Elysia (path absolut di bawah `/console/api`):

| Method & path penuh | Query / body | Sumber |
|---|---|---|
| `GET /console/api/system/health` | — | `observability/contracts.ts:401` |
| `GET /console/api/system/usage?period=` | `period` | `:404` |
| `GET /console/api/system/usage/summary?period=` | `period` | `:407` |
| `GET /console/api/system/usage/chart?period=` | `period` | `:410` |
| `GET /console/api/system/usage/by-:dimension?period=` | `dimension ∈ USAGE_DIMENSIONS`, `period` | `:415` |
| `GET /console/api/system/usage/cache?period=` | `period` | `:430` |
| `GET /console/api/system/usage/requests?period&limit&httpStatus` | pagination | `:433` |
| `GET /console/api/system/usage/requests/:requestId` | — | `:441` |
| `GET /console/api/telemetry/events?limit&cursor` | cursor opaque `(createdAt,id)` | `:444` |
| `GET /console/api/telemetry/events/:eventId?includePayload=true&createdAt=` | `includePayload=true` untuk payload | `:451` |
| `GET /console/api/live/in-flight` | — (snapshot gauge) | `observability/live.ts:66` |
| `GET /console/api/live/in-flight/stream` | SSE | `:74` |
| `GET /console/api/live/pools` | — | `:93` |
| `GET /console/api/live/pools/stream` | SSE | `:103` |
| `GET /console/api/logs?...` | filter log | `observability/logs.ts:53` |
| `DELETE /console/api/logs` | — (tulis) | `:60` |
| `GET /console/api/logs/stream` | SSE | `:70` |
| `GET /console/api/system/performance` | — | `observability/performance.ts:15` |
| `GET /console/api/audit?...` | `action?, actor? (id atau nama), limit, cursor` | `domains/audit/contracts.ts:89`; cursor `(createdAt,id)` |
| `GET /console/api/model-bans` | — (bila `modelStrikes` dikonfigurasi) | `domains/model-abuse/contracts.ts:25` |
| `DELETE /console/api/model-bans` | `{ ...unbanBody }` | `:34` |

Prefix lain:

| Grup | Prefix penuh | Endpoint (ringkas) | Sumber |
|---|---|---|---|
| Settings | `/console/api/settings/runtime` | `GET /`, `PATCH /` (`runtimeUpdateBody`) | `settings/contracts.ts:149,156` |
| Quota tenant | `/console/api` (absolut) | `GET /quota/overview`; `GET /accounts/:id/quota`; `POST /accounts/:id/quota/refresh`; `POST /quota/refresh {accountIds\|ids[]}`; `PATCH /accounts/:id {active\|status}`; `PATCH /accounts/batch {ids[], active}`; `DELETE /accounts/:id`; `POST /accounts/:id/checkin`; `POST /accounts/:id/activity-report`; `GET /accounts/:id/resets`; `POST /accounts/:id/reset` | `quota/account-quota-tenant.ts`, `quota/account-quota.ts` |
| Quota global | `/console/api` | `GET /global/accounts`; `PATCH /global/accounts/:id {active\|status}`; `DELETE /global/accounts/:id`; `POST /global/accounts/:id/quota/refresh` — semua `requireGlobalAdmin` | `quota/account-quota-global.ts:35,43,94,122` |
| CLI tools | `/console/api/cli-tools` | `GET /registry`; `GET /all-statuses`; `GET /:toolId`; `GET /:toolId/mappings`; `POST /:toolId/mappings`; `POST /:toolId/mappings/reset {keyId}`; `POST /:toolId/download`; `POST /:toolId/apply` | `cli-tools/routes.ts:150-296` |
| Studio | `/console/api/studio` | `GET /sessions`; `GET /sessions/:id`; `POST /sessions {title?, model?, systemPrompt?}` →201; `PATCH /sessions/:id`; `DELETE /sessions/:id`; `POST /web-fetch {url, maxChars?}`; `POST /key` | `domains/studio/routes.ts:273-330` |

Permukaan publik share (bukan `/console/api`, tanpa sesi console):

| Method & path | Catatan | Sumber |
|---|---|---|
| `GET /share/:token/data` | Data share publik | `share/share-router.ts:260` |
| `GET /share/:token/popup-image` | Gambar popup | `:331` |
| `POST /share/:token/issue` | Terbitkan child key | `:349` |
| `GET /share/:token/stats` | Statistik | `:408` |
| `GET /share/:token/stats/stream` | SSE statistik | `:428` |

## 10. Peta file (sumber kebenaran)

| Lapisan | File |
|---|---|
| Komposisi | `src/console/console-router.ts`, `src/console/domain-registration.ts` |
| Auth | `src/console/auth/session.ts`, `src/console/auth/access.ts`, `src/console/auth/service.ts` |
| Provider katalog | `src/console/providers/catalog/routes.ts`, `contracts.ts`, `provider-operations.ts`, `model-operations.ts`, `store.ts` |
| Provider detail/OAuth | `src/console/providers/detail/routes.ts`, `src/console/providers/oauth/routes.ts` |
| Backup | `src/console/backup/routes.ts`, `service.ts`, `contracts.ts`, `store.ts`, `validate.ts`, `nine-router.ts` |
| Keys | `src/console/domains/api-keys/routes.ts`, `contracts.ts` |
| Routing/pool/setting | `src/console/routing/model/contracts.ts`, `src/console/routing/pools/contracts.ts`, `src/console/settings/contracts.ts` |
| Kuota/CLI | `src/console/quota/account-quota*.ts`, `src/console/cli-tools/routes.ts` |
| Observabilitas | `src/console/observability/contracts.ts`, `live.ts`, `logs.ts`, `performance.ts` |
| Audit/bans/studio | `src/console/domains/audit/contracts.ts`, `src/console/domains/model-abuse/contracts.ts`, `src/console/domains/studio/routes.ts` |
| Share publik | `src/console/share/share-router.ts` |
| Guard bersama | `src/console/shared/errors.ts`, `src/console/shared/elysia-schema.ts`, `src/transport/middleware/gateway-guards.ts`, `src/console/response-compression.ts` |
