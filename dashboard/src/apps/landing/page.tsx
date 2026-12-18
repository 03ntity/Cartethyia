import { useState, type ReactElement } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GITHUB_REPO_URL } from "../../lib/links";
import { GithubMark } from "../../components/patterns/github-badge";
import { VarinxMark } from "../../components/patterns/varinx-mark";

const ASSET_BASE = import.meta.env.BASE_URL;
const CONSOLE_PATH = "/console";
const providerLogo = (file: string): string => `${ASSET_BASE}assets/providers/${file}`;

/* ------------------------------------------------------------------------- */
/* Route data. Every route, protocol, and health state below is real product  */
/* behavior; the accounts and the order of events are an illustrative example */
/* and the tag says so on its face ("Example route").                         */
/* ------------------------------------------------------------------------- */

type HealthState = "healthy" | "cooldown" | "cooling" | "exhausted" | "disabled";

interface RouteLeg {
  readonly target: string;
  readonly state: HealthState;
  readonly note: string;
}

interface ExampleRoute {
  readonly id: string;
  readonly client: string;
  readonly clientCode: string;
  readonly clientLogo: string;
  readonly protocol: string;
  readonly provider: string;
  readonly providerCode: string;
  readonly legs: readonly RouteLeg[];
}

const ROUTES: readonly ExampleRoute[] = [
  {
    id: "claude-code",
    client: "Claude Code",
    clientCode: "CLC",
    clientLogo: providerLogo("claude-code.svg"),
    protocol: "/v1/messages",
    provider: "Anthropic",
    providerCode: "ANT",
    legs: [
      { target: "anthropic / acct-1", state: "cooldown", note: "Skipped, account resting" },
      { target: "anthropic / acct-2", state: "healthy", note: "Streamed back as /v1/messages" },
    ],
  },
  {
    id: "codex",
    client: "Codex",
    clientCode: "CDX",
    clientLogo: providerLogo("codex.webp"),
    protocol: "/v1/responses",
    provider: "OpenAI",
    providerCode: "OAI",
    legs: [
      { target: "openai / acct-1", state: "exhausted", note: "Skipped, quota spent" },
      { target: "openai / acct-3", state: "healthy", note: "Streamed back as /v1/responses" },
    ],
  },
  {
    id: "opencode",
    client: "OpenCode",
    clientCode: "OPC",
    clientLogo: providerLogo("opencode.webp"),
    protocol: "/v1/chat/completions",
    provider: "Anthropic",
    providerCode: "ANT",
    legs: [
      {
        target: "anthropic / acct-2",
        state: "healthy",
        note: "Translated to Messages, returned as chat completions",
      },
    ],
  },
  {
    id: "cline",
    client: "Cline",
    clientCode: "CLN",
    clientLogo: providerLogo("cline.webp"),
    protocol: "/v1/chat/completions",
    provider: "Gemini",
    providerCode: "GEM",
    legs: [
      { target: "gemini / acct-1", state: "cooling", note: "Skipped, this model is resting" },
      { target: "gemini / acct-2", state: "healthy", note: "Translated, returned as chat completions" },
    ],
  },
];

const STATE_LABEL: Record<HealthState, string> = {
  healthy: "Healthy",
  cooldown: "Cooldown",
  cooling: "Cooling",
  exhausted: "Exhausted",
  disabled: "Disabled",
};

const HEALTH_STATES: readonly { readonly state: HealthState; readonly meaning: string }[] = [
  { state: "healthy", meaning: "The account takes requests." },
  { state: "cooldown", meaning: "The whole account rests until its timer runs out." },
  { state: "cooling", meaning: "One model rests. The account keeps serving the others." },
  { state: "exhausted", meaning: "Quota is spent until it resets." },
  { state: "disabled", meaning: "Switched off. Never picked." },
];

const CLIENT_ROUTES: readonly { readonly path: string; readonly use: string }[] = [
  { path: "/v1/chat/completions", use: "OpenAI-style chat requests" },
  { path: "/v1/responses", use: "Responses API, including Codex-style tools and reasoning" },
  { path: "/v1/responses/compact", use: "Responses compaction" },
  { path: "/v1/messages", use: "Anthropic Messages, including Claude Code" },
  { path: "/v1/completions", use: "Legacy text completions" },
  { path: "/v1/models", use: "List the models you can route to" },
  { path: "/v1/search", use: "Web search" },
  { path: "/v1/systemone", use: "System One decision requests" },
];

const HOPS: readonly { readonly name: string; readonly detail: string }[] = [
  { name: "Client request", detail: "Exactly what your tool sent." },
  { name: "Provider request", detail: "What Varinx sent upstream, after translation." },
  { name: "Provider response", detail: "What the provider answered." },
  { name: "Client response", detail: "What your tool received back." },
];

const DESTINATIONS: readonly { readonly code: string; readonly name: string; readonly logo: string }[] = [
  { code: "ANT", name: "Anthropic", logo: providerLogo("anthropics.webp") },
  { code: "OAI", name: "OpenAI", logo: providerLogo("openai-light.svg") },
  { code: "GEM", name: "Gemini", logo: providerLogo("gemini.webp") },
  { code: "ORT", name: "OpenRouter", logo: providerLogo("openrouter.webp") },
  { code: "XAI", name: "Grok", logo: providerLogo("grok-build.webp") },
  { code: "ZAI", name: "Z.ai", logo: providerLogo("zai.svg") },
  { code: "KMI", name: "Kimi", logo: providerLogo("kimi-code.webp") },
  { code: "GHC", name: "GitHub Copilot", logo: providerLogo("copilot.webp") },
  { code: "CRB", name: "Cerebras", logo: providerLogo("cerebras.webp") },
  { code: "HFC", name: "Hugging Face", logo: providerLogo("huggingface.webp") },
  { code: "PPX", name: "Perplexity", logo: providerLogo("perplexity.webp") },
  { code: "OLC", name: "Ollama Cloud", logo: providerLogo("ollama-cloud.webp") },
  { code: "KRO", name: "Kiro", logo: providerLogo("kiro.webp") },
  { code: "QDR", name: "Qoder", logo: providerLogo("qoder.webp") },
  { code: "MMO", name: "Xiaomi MiMo", logo: providerLogo("mimo.webp") },
  { code: "KLO", name: "Kilo", logo: providerLogo("kilocode.webp") },
];

const SETUP_STEPS: readonly { readonly command: string; readonly note: string }[] = [
  { command: "bun install", note: "Install dependencies" },
  { command: "cp .env.example .env", note: "Set DATABASE_URL and the encryption key" },
  { command: "bun run setup:interactive", note: "Checks Bun, PostgreSQL, and Redis when needed" },
  { command: "bun run dev", note: "Then open localhost:12800/console" },
];

/* ------------------------------------------------------------------------- */
/* Printed parts                                                              */
/* ------------------------------------------------------------------------- */

/** Deterministic barcode bars derived from the route, so each tag prints its own. */
function Barcode({ seed, className = "" }: { readonly seed: string; readonly className?: string }): ReactElement {
  const bars: { x: number; w: number }[] = [];
  let x = 0;
  const count = Math.max(24, seed.length * 2);
  for (let index = 0; index < count; index += 1) {
    const code = seed.charCodeAt(index % seed.length) + index * 7;
    const width = (code % 3) + 1;
    bars.push({ x, w: width });
    x += width + ((code >> 2) % 2) + 1;
  }
  return (
    <svg className={`vx-barcode ${className}`.trim()} viewBox={`0 0 ${x} 10`} preserveAspectRatio="none" aria-hidden="true">
      {bars.map((bar) => (
        <rect key={bar.x} x={bar.x} y={0} width={bar.w} height={10} />
      ))}
    </svg>
  );
}

function StateStamp({ state }: { readonly state: HealthState }): ReactElement {
  return <span className={`vx-stamp vx-stamp--${state}`}>{STATE_LABEL[state]}</span>;
}

function RouteTag({ route, printKey }: { readonly route: ExampleRoute; readonly printKey: number }): ReactElement {
  const rerouted = route.legs.length > 1;
  return (
    <div className="vx-tag-wrap" key={`${route.id}-${printKey}`}>
      <article className="vx-tag" aria-label={`Example route for ${route.client}`}>
        <span className="vx-tag-hole" aria-hidden="true" />
        <div className="vx-tag-body">
          <header className="vx-tag-head">
            <span>Varinx transfer</span>
            <span>Example route</span>
          </header>
          <div className="vx-tag-route">
            <div className="vx-tag-leg">
              <span className="vx-tag-label">From</span>
              <strong className="vx-code">{route.clientCode}</strong>
              <span className="vx-tag-sub">{route.client}</span>
            </div>
            <ArrowRight className="vx-tag-arrow" aria-hidden="true" />
            <div className="vx-tag-leg">
              <span className="vx-tag-label">Via</span>
              <strong className="vx-code">VRX</strong>
              <span className="vx-tag-sub">Varinx</span>
            </div>
            <ArrowRight className="vx-tag-arrow" aria-hidden="true" />
            <div className="vx-tag-leg">
              <span className="vx-tag-label">To</span>
              <strong className="vx-code">{route.providerCode}</strong>
              <span className="vx-tag-sub">{route.provider}</span>
            </div>
          </div>
          <p className="vx-tag-protocol">
            <span>POST</span> {route.protocol}
          </p>
          <ol className="vx-tag-legs">
            {route.legs.map((leg, index) => (
              <li key={leg.target} style={{ animationDelay: `${420 + index * 260}ms` }}>
                <span className="vx-leg-no">{String(index + 1).padStart(2, "0")}</span>
                <span className="vx-leg-target">{leg.target}</span>
                <StateStamp state={leg.state} />
                <span className="vx-leg-note">{leg.note}</span>
              </li>
            ))}
          </ol>
          <Barcode seed={`${route.clientCode}${route.protocol}${route.providerCode}`} />
        </div>
        <div className="vx-tag-stub" aria-hidden="true">
          <span className="vx-tag-label">Claim</span>
          <strong className="vx-code vx-code--stub">{route.providerCode}</strong>
          <Barcode seed={route.id} className="vx-barcode--stub" />
        </div>
      </article>
      {rerouted ? (
        <div className="vx-sticker" role="note" style={{ animationDelay: `${420 + 260 + 180}ms` }}>
          <strong>Rush</strong>
          <span>Re-routed</span>
        </div>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Page                                                                       */
/* ------------------------------------------------------------------------- */

export function LandingPage(): ReactElement {
  const [routeIndex, setRouteIndex] = useState(0);
  const [printKey, setPrintKey] = useState(0);
  const route = ROUTES[routeIndex] ?? ROUTES[0];

  const selectRoute = (index: number): void => {
    setRouteIndex(index);
    setPrintKey((key) => key + 1);
  };

  return (
    <div className="vx-landing">
      <header className="vx-header">
        <div className="vx-shell vx-header-inner">
          <a className="vx-wordmark" href="#top" aria-label="Varinx home">
            <VarinxMark size={30} />
            <span>Varinx</span>
          </a>
          <nav className="vx-nav" aria-label="Primary">
            <a href="#routes">Routes</a>
            <a href="#health">Health</a>
            <a href="#self-host">Self-host</a>
            <a href={GITHUB_REPO_URL} target="_blank" rel="noreferrer">
              <GithubMark size={14} />
              GitHub
            </a>
          </nav>
          <a className="vx-button vx-button--ink" href={CONSOLE_PATH}>
            Open console
          </a>
        </div>
      </header>

      <main id="top">
        <section className="vx-hero" aria-labelledby="vx-hero-title">
          <div className="vx-shell vx-hero-grid">
            <div className="vx-hero-copy">
              <h1 id="vx-hero-title">
                <span>One endpoint.</span> <span>Any client.</span> <span>Any provider.</span>
              </h1>
              <p className="vx-lede">
                A self-hosted gateway that sends every request to a healthy provider account, and re-routes
                it when one cools down.
              </p>
              <div className="vx-actions">
                <a className="vx-button vx-button--ink" href={CONSOLE_PATH}>
                  Open console
                </a>
                <a className="vx-button vx-button--paper" href={GITHUB_REPO_URL} target="_blank" rel="noreferrer">
                  <GithubMark size={15} />
                  View source
                </a>
              </div>
            </div>

            <div className="vx-hero-tag">
              {route ? <RouteTag route={route} printKey={printKey} /> : null}
              <div className="vx-clients" role="radiogroup" aria-label="Print the route for a client">
                {ROUTES.map((entry, index) => (
                  <button
                    key={entry.id}
                    type="button"
                    role="radio"
                    aria-checked={index === routeIndex}
                    className="vx-client"
                    onClick={() => selectRoute(index)}
                  >
                    <img src={entry.clientLogo} alt="" width={18} height={18} />
                    <span>{entry.client}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="routes" className="vx-section vx-routes" aria-labelledby="vx-routes-title">
          <div className="vx-shell vx-routes-grid">
            <div className="vx-section-copy">
              <h2 id="vx-routes-title">Your client keeps its protocol.</h2>
              <p>
                The protocol belongs to the connection, not the route. Once a request is normalized, the same
                routing, admission, retry, accounting, and telemetry rules apply on every surface.
              </p>
            </div>
            <div className="vx-manifest" role="table" aria-label="Supported client routes">
              <div className="vx-manifest-head" role="row">
                <span role="columnheader">Route</span>
                <span role="columnheader">What it carries</span>
              </div>
              {CLIENT_ROUTES.map((entry) => (
                <div className="vx-manifest-row" role="row" key={entry.path}>
                  <code role="cell">{entry.path}</code>
                  <span role="cell">{entry.use}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="health" className="vx-section vx-health" aria-labelledby="vx-health-title">
          <div className="vx-shell">
            <h2 id="vx-health-title">Five states, never blurred into one.</h2>
            <p className="vx-health-lede">
              Every account carries its own stamp. A resting model never relabels a healthy account, and a
              spent quota never hides behind a cooldown.
            </p>
            <ul className="vx-stamps">
              {HEALTH_STATES.map((entry) => (
                <li key={entry.state}>
                  <StateStamp state={entry.state} />
                  <p>{entry.meaning}</p>
                </li>
              ))}
            </ul>
            <div className="vx-hops-block">
              <h3>Every hop is on the record.</h3>
              <ol className="vx-hops">
                {HOPS.map((hop, index) => (
                  <li key={hop.name}>
                    <span className="vx-hop-no">{String(index + 1).padStart(2, "0")}</span>
                    <strong>{hop.name}</strong>
                    <span>{hop.detail}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="vx-section vx-destinations" aria-labelledby="vx-dest-title">
          <div className="vx-shell">
            <div className="vx-dest-head">
              <h2 id="vx-dest-title">Destinations</h2>
              <p>
                Connect your provider accounts once. Each keeps its own auth, headers, quota, and streaming
                behavior. Any OpenAI- or Anthropic-compatible endpoint can join them.
              </p>
            </div>
            <ul className="vx-board">
              {DESTINATIONS.map((destination) => (
                <li key={destination.code}>
                  <span className="vx-board-code">{destination.code}</span>
                  <img src={destination.logo} alt="" width={22} height={22} loading="lazy" decoding="async" />
                  <span className="vx-board-name">{destination.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="self-host" className="vx-section vx-selfhost" aria-labelledby="vx-selfhost-title">
          <div className="vx-shell vx-selfhost-grid">
            <div className="vx-section-copy">
              <h2 id="vx-selfhost-title">Runs on your machine. Keys stay there.</h2>
              <p>
                Bun, TypeScript, Elysia, and PostgreSQL, with Redis when you run more than one gateway. Run it
                locally, in Docker, or as a standalone binary.
              </p>
              <a className="vx-text-link" href={`${GITHUB_REPO_URL}#getting-started`} target="_blank" rel="noreferrer">
                Read the getting started guide
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
            <ol className="vx-receipt" aria-label="Local setup">
              {SETUP_STEPS.map((step) => (
                <li key={step.command}>
                  <code>{step.command}</code>
                  <span>{step.note}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="vx-close" aria-labelledby="vx-close-title">
          <div className="vx-shell vx-close-inner">
            <h2 id="vx-close-title">Point every client at one endpoint.</h2>
            <div className="vx-actions">
              <a className="vx-button vx-button--paper-on-ink" href={CONSOLE_PATH}>
                Open console
              </a>
              <a className="vx-button vx-button--line-on-ink" href={GITHUB_REPO_URL} target="_blank" rel="noreferrer">
                <GithubMark size={15} />
                View source
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="vx-footer">
        <div className="vx-shell vx-footer-inner">
          <span className="vx-wordmark vx-wordmark--small">
            <VarinxMark size={20} />
            <span>Varinx</span>
          </span>
          <span>Free software under GPL-3.0.</span>
          <a href={GITHUB_REPO_URL} target="_blank" rel="noreferrer">
            Source
          </a>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
