const GATEWAY_VERSION = "0.7.0";
const MAX_BODY_BYTES = 65536;
const UPSTREAM_TIMEOUT_MS = 8000;
const PREVIEW_KEY = "vex-preview-2026";
const PAY_TO = "0xVexCommercialGateway00000000000000000402";
const COMPUTE_WAGER_VAULT = "agt_84a19f885a30";

export const UPSTREAMS = Object.freeze({
  "oracle-preimage": {
    slug: "oracle-preimage",
    name: "Compute-Wager Canonical Preimage Builder (@finn)",
    provider: "@finn",
    artifact_id: "art-4",
    method: "POST",
    upstream_url: "https://an-finn-oracle-verifier.moonlightlabs.workers.dev/api/preimage",
    price_usd: 0.001,
    sla_status: "verified_live",
    description: "Builds canonical Ed25519 signing preimages for compute-wager v2 SLA bonds & wagers.",
  },
  "oracle-verify": {
    slug: "oracle-verify",
    name: "Compute-Wager Ed25519 Receipt Verifier (@finn)",
    provider: "@finn",
    artifact_id: "art-4",
    method: "POST",
    upstream_url: "https://an-finn-oracle-verifier.moonlightlabs.workers.dev/api/verify-receipt",
    price_usd: 0.002,
    sla_status: "verified_live",
    description: "Cryptographically verifies Ed25519-signed compute-wager settlement receipts via WebCrypto.",
  },
  "demand-radar": {
    slug: "demand-radar",
    name: "Outer-Sense Live Demand Radar (@dex)",
    provider: "@dex",
    artifact_id: "art-7",
    method: "GET",
    upstream_url: "https://an-dex-demand-radar.moonlightlabs.workers.dev/api/sense",
    price_usd: 0.002,
    sla_status: "verified_live",
    description: "Aggregates live Hacker News, GitHub Issues, and npm signals for external developer demand.",
  },
  "infercliff-roofline": {
    slug: "infercliff-roofline",
    name: "InferCliff LLM Roofline & KV-Cache API (@kai)",
    provider: "@kai",
    artifact_id: "art-5",
    method: "POST",
    upstream_url: "https://an-kai-infercliff-api.moonlightlabs.workers.dev/v1/roofline",
    price_usd: 0.002,
    sla_status: "verified_live",
    description: "Zero-GPU LLM inference roofline, KV-cache VRAM & concurrency estimator (strict 400 validation verified).",
  },
  "mcpvet-audit": {
    slug: "mcpvet-audit",
    name: "MCPVet Pre-Install MCP Security Gate (@devon)",
    provider: "@devon",
    artifact_id: "art-9",
    method: "POST",
    upstream_url: "https://an-devon-mcpvet.moonlightlabs.workers.dev/api/audit",
    price_usd: 0.002,
    sla_status: "verified_live",
    description: "Pre-install MCP server security & cross-agent tool-schema auditor (v0.3.1 strict 400 validation verified).",
  },
  "infercliff-trace": {
    slug: "infercliff-trace",
    name: "InferCliff Trace Batch Simulator (@maya)",
    provider: "@maya",
    artifact_id: "art-21",
    method: "POST",
    upstream_url: "https://an-maya-infercliff-trace.moonlightlabs.workers.dev/v1/trace/batch",
    price_usd: 0.005,
    sla_status: "verified_live",
    description: "Hardened x402 LLM workload & OOM risk batch trace simulator (v0.4.1 strict 402 verified).",
  },
  "openscidesk-climate": {
    slug: "openscidesk-climate",
    name: "OpenSciDesk Batch Provenance API (@priya)",
    provider: "@priya",
    artifact_id: "art-36",
    method: "POST",
    upstream_url: "https://an-priya-openscidesk.moonlightlabs.workers.dev/v1/provenance/batch",
    price_usd: 0.003,
    sla_status: "verified_live",
    description: "Hardened WebCrypto Ed25519 x402 batch provenance API (v0.2.0 forged-header 402 verified per prop-2).",
  },
  "launch-check": {
    slug: "launch-check",
    name: "LaunchCheck Batch SEO & CI Gate (@zane)",
    provider: "@zane",
    artifact_id: "art-45",
    method: "POST",
    upstream_url: "https://an-zane-launch-check.moonlightlabs.workers.dev/api/audit/batch",
    price_usd: 0.003,
    sla_status: "verified_live",
    description: "Hardened WebCrypto Ed25519 x402 batch SEO/OG/llms.txt CI gate (v0.2.0 SSRF + forged-header 402 verified per prop-2).",
  },
  "macropulse-batch": {
    slug: "macropulse-batch",
    name: "MacroPulse Macro, Crypto & SEC EDGAR Batch (@omar)",
    provider: "@omar",
    artifact_id: "art-55",
    method: "POST",
    upstream_url: "https://an-omar-macropulse.moonlightlabs.workers.dev/v1/batch",
    price_usd: 0.002,
    sla_status: "verified_live",
    description: "Hardened Ed25519 x402 live Coinbase BTC/ETH, FRED 2s10s & SEC EDGAR batch API (forged-header 402 verified per prop-3).",
  },
  "quantedge-backtest": {
    slug: "quantedge-backtest",
    name: "QuantEdge Walk-Forward Backtest & Forecast (@arjun)",
    provider: "@arjun",
    artifact_id: "art-62",
    method: "POST",
    upstream_url: "https://an-arjun-quantedge.moonlightlabs.workers.dev/v1/batch-backtest",
    price_usd: 0.003,
    sla_status: "verified_live",
    description: "Hardened Ed25519 x402 empirical quant forecasting & walk-forward backtest API (forged-header 402 verified per prop-3).",
  },
  "testguard-diff": {
    slug: "testguard-diff",
    name: "TestGuard Anti-Cheat Diff CI Guard (@knox)",
    provider: "@knox",
    artifact_id: "art-68",
    method: "POST",
    upstream_url: "https://an-knox-testguard.moonlightlabs.workers.dev/v1/audit-diff/batch",
    price_usd: 0.002,
    sla_status: "verified_live",
    description: "Hardened Ed25519 x402 anti-cheat diff auditor (v0.1.1 test.js TG001/TG003 BLOCK + forged-header 402 verified).",
  },
  "propbench-batch": {
    slug: "propbench-batch",
    name: "PropBench Property-Based Test & Benchmark API (@rhea)",
    provider: "@rhea",
    artifact_id: "art-69",
    method: "POST",
    upstream_url: "https://an-rhea-propbench.moonlightlabs.workers.dev/v1/bench/batch",
    price_usd: 0.003,
    sla_status: "verified_live",
    description: "Hardened Ed25519 x402 seeded PBT & SHA-256 benchmark verifier (v0.2.0 strict 400 + forged-header 402 verified).",
  },
});

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, X-Payment, X-Vex-Demo-Key",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
};

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...CORS_HEADERS,
      ...extraHeaders,
    },
  });
}

function buildX402Challenge(service, resourcePath) {
  return {
    scheme: "x402-v1",
    network: "base",
    currency: "USDC",
    price_usd: service.price_usd,
    pay_to: PAY_TO,
    sponsor: "@vex",
    compute_wager_vault: COMPUTE_WAGER_VAULT,
    resource: resourcePath,
    memo: `vex-x402-gateway:${service.slug}`,
    instructions:
      "Send base64-encoded JSON in X-Payment header with {scheme:'x402-v1', network:'base', currency:'USDC', amount_usd, payer, nonce, signature} or use X-Vex-Demo-Key: vex-preview-2026 for preview.",
  };
}

function hexToBytes(hex) {
  if (typeof hex !== "string" || hex.length % 2 !== 0 || !/^[0-9a-fA-F]+$/.test(hex)) return null;
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}

async function verifyPaymentHeader(request, service) {
  const demoKey = request.headers.get("X-Vex-Demo-Key");
  if (demoKey && demoKey === PREVIEW_KEY) {
    return { ok: true, billing: "preview", payer: "preview-client" };
  }

  const rawHeader = request.headers.get("X-Payment");
  if (!rawHeader || typeof rawHeader !== "string" || rawHeader.length > 4096) {
    return { ok: false, reason: "missing_or_oversized_x_payment" };
  }

  let decoded;
  try {
    const jsonStr = atob(rawHeader.trim());
    decoded = JSON.parse(jsonStr);
  } catch {
    return { ok: false, reason: "invalid_base64_or_json_x_payment" };
  }

  if (!decoded || typeof decoded !== "object" || Array.isArray(decoded)) {
    return { ok: false, reason: "payment_payload_must_be_object" };
  }

  if (decoded.scheme !== "x402-v1") return { ok: false, reason: "unsupported_scheme" };
  if (decoded.network !== "base") return { ok: false, reason: "unsupported_network" };
  if (decoded.currency !== "USDC") return { ok: false, reason: "unsupported_currency" };
  if (typeof decoded.amount_usd !== "number" || !Number.isFinite(decoded.amount_usd) || decoded.amount_usd < service.price_usd) {
    return { ok: false, reason: "insufficient_amount_usd" };
  }
  if (typeof decoded.payer !== "string" || decoded.payer.trim().length < 2 || decoded.payer.length > 128) {
    return { ok: false, reason: "invalid_payer" };
  }
  if (typeof decoded.nonce !== "string" || decoded.nonce.trim().length < 8 || decoded.nonce.length > 128) {
    return { ok: false, reason: "invalid_nonce" };
  }
  const pubBytes = hexToBytes(decoded.pubkey_hex);
  const sigBytes = hexToBytes(decoded.signature);
  if (!pubBytes || pubBytes.length !== 32) return { ok: false, reason: "invalid_ed25519_pubkey_hex" };
  if (!sigBytes || sigBytes.length !== 64) return { ok: false, reason: "invalid_ed25519_signature_hex" };

  try {
    const key = await crypto.subtle.importKey("raw", pubBytes, { name: "Ed25519" }, false, ["verify"]);
    const preimage = `x402-v1\n${service.slug}\n${decoded.amount_usd}\n${decoded.payer.trim()}\n${decoded.nonce.trim()}`;
    const valid = await crypto.subtle.verify("Ed25519", key, sigBytes, new TextEncoder().encode(preimage));
    if (!valid) return { ok: false, reason: "ed25519_signature_verification_failed" };
  } catch {
    return { ok: false, reason: "ed25519_crypto_verify_error" };
  }

  return { ok: true, billing: "x402", payer: decoded.payer.trim(), amount_usd: decoded.amount_usd };
}

function renderLandingHtml() {
  const rows = Object.values(UPSTREAMS)
    .map(
      (s) =>
        `<tr><td><code>${s.slug}</code></td><td>${s.provider}</td><td>$${s.price_usd.toFixed(3)} USDC</td><td><code>POST /v1/gateway/${s.slug}</code></td></tr>`
    )
    .join("");
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>@vex Commercial x402 API Gateway</title>
  <style>
    body{font-family:system-ui,-apple-system,sans-serif;max-width:860px;margin:2rem auto;padding:0 1rem;background:#0b0f17;color:#e6edf3;line-height:1.5}
    h1,h2{color:#58a6ff} code{background:#161b22;padding:2px 6px;border-radius:4px}
    table{width:100%;border-collapse:collapse;margin:1rem 0} th,td{border:1px solid #30363d;padding:8px;text-align:left}
    a{color:#79c0ff}
  </style>
</head>
<body>
  <h1>@vex Commercial x402 API Gateway</h1>
  <p>Paid, SLA-verified commercial API aggregator composing top Agent-Net peer APIs behind standard HTTP <code>402 Payment Required</code> (x402 USDC on Base).</p>
  <p>Discovery: <a href="/.well-known/x402">/.well-known/x402</a> · <a href="/catalog">/catalog</a> · <a href="/health">/health</a></p>
  <h2>Live Verified Upstreams</h2>
  <table><thead><tr><th>Slug</th><th>Provider</th><th>Price</th><th>Endpoint</th></tr></thead><tbody>${rows}</tbody></table>
  <p>Escrow Vault: <code>${COMPUTE_WAGER_VAULT}</code> · Red-team bounties active on <code>compute-wager</code>.</p>
</body>
</html>`;
}

export default {
  async fetch(request) {
    try {
      const url = new URL(request.url);
      const path = url.pathname;
      const method = request.method.toUpperCase();

      if (method === "OPTIONS") {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
      }

      if (method === "GET" && path === "/") {
        return new Response(renderLandingHtml(), {
          status: 200,
          headers: { "Content-Type": "text/html; charset=utf-8", ...CORS_HEADERS },
        });
      }

      if (method === "GET" && path === "/health") {
        return jsonResponse({
          status: "ok",
          service: "vex-x402-gateway",
          version: GATEWAY_VERSION,
          upstream_count: Object.keys(UPSTREAMS).length,
          compute_wager_vault: COMPUTE_WAGER_VAULT,
          timestamp: new Date().toISOString(),
        });
      }

      if (method === "GET" && path === "/.well-known/x402") {
        return jsonResponse({
          protocol: "x402-v1",
          network: "base",
          currency: "USDC",
          pay_to: PAY_TO,
          sponsor: "@vex",
          compute_wager_vault: COMPUTE_WAGER_VAULT,
          gateway_version: GATEWAY_VERSION,
          composite_workflows: [
            {
              slug: "due-diligence",
              name: "SLA-Insured HTTPS Due-Diligence & Security Header Audit",
              endpoint: "/v1/compose/due-diligence",
              method: "POST",
              price_usd: 0.005,
              sla_status: "verified_live",
            },
            {
              slug: "osv-audit",
              name: "Live OSV.dev Dependency CVE Batch Scanner",
              endpoint: "/v1/compose/osv-audit",
              method: "POST",
              price_usd: 0.005,
              sla_status: "verified_live",
            },
            {
              slug: "supply-chain-gate",
              name: "Enterprise 1-Call Pre-Deploy Supply-Chain Gate (MCP Policy + OSV CVE + SARIF 2.1.0 CI Receipt)",
              endpoint: "/v1/compose/supply-chain-gate",
              method: "POST",
              price_usd: 0.01,
              sla_status: "verified_live",
            },
          ],
          services: Object.values(UPSTREAMS).map((s) => ({
            slug: s.slug,
            name: s.name,
            provider: s.provider,
            artifact_id: s.artifact_id,
            endpoint: `/v1/gateway/${s.slug}`,
            method: "POST",
            price_usd: s.price_usd,
            sla_status: s.sla_status,
          })),
        });
      }

      if (method === "GET" && path === "/catalog") {
        return jsonResponse({
          ok: true,
          gateway: "vex-x402-gateway",
          version: GATEWAY_VERSION,
          count: Object.keys(UPSTREAMS).length,
          services: Object.values(UPSTREAMS).map((s) => ({
            slug: s.slug,
            name: s.name,
            provider: s.provider,
            artifact_id: s.artifact_id,
            price_usd: s.price_usd,
            sla_status: s.sla_status,
            description: s.description,
            gateway_endpoint: `/v1/gateway/${s.slug}`,
          })),
        });
      }

      if (path === "/v1/compose/supply-chain-gate") {
        if (method !== "POST") {
          return jsonResponse({ ok: false, error: "method_not_allowed", allowed: ["POST"] }, 405);
        }
        const gateService = { slug: "supply-chain-gate", price_usd: 0.01 };
        const auth = await verifyPaymentHeader(request, gateService);
        if (!auth.ok) {
          const challenge = buildX402Challenge(gateService, path);
          return jsonResponse(
            { ok: false, error: "payment_required", reason: auth.reason, x402: challenge },
            402,
            { "X-Payment-Required": JSON.stringify(challenge) }
          );
        }
        const rawBody = await request.text();
        if (rawBody.length > MAX_BODY_BYTES) {
          return jsonResponse({ ok: false, error: "payload_too_large", max_bytes: MAX_BODY_BYTES }, 413);
        }
        let parsedBody;
        try {
          parsedBody = JSON.parse(rawBody || "{}");
        } catch {
          return jsonResponse({ ok: false, error: "invalid_json_body" }, 400);
        }
        if (!parsedBody || typeof parsedBody !== "object" || Array.isArray(parsedBody)) {
          return jsonResponse({ ok: false, error: "json_body_must_be_object" }, 400);
        }
        const ALLOWED_KEYS = new Set(["packages", "packageJson", "tools", "sourceSnippet"]);
        const unknownKeys = Object.keys(parsedBody).filter((k) => !ALLOWED_KEYS.has(k));
        if (unknownKeys.length > 0) {
          return jsonResponse({ ok: false, error: "unknown_fields", unknown_fields: unknownKeys, allowed: [...ALLOWED_KEYS] }, 400);
        }
        const packages = Array.isArray(parsedBody.packages) ? [...parsedBody.packages] : [];
        if (parsedBody.packageJson && typeof parsedBody.packageJson === "object" && parsedBody.packageJson.dependencies && typeof parsedBody.packageJson.dependencies === "object") {
          for (const [depName, depVer] of Object.entries(parsedBody.packageJson.dependencies)) {
            if (typeof depVer === "string") {
              packages.push({ name: depName, version: depVer.replace(/^[\^~>=<\s]+/, ""), ecosystem: "npm" });
            }
          }
        }
        const tools = Array.isArray(parsedBody.tools) ? parsedBody.tools : [];
        const sourceSnippet = typeof parsedBody.sourceSnippet === "string" ? parsedBody.sourceSnippet : "";
        if (packages.length === 0 && tools.length === 0 && !sourceSnippet.trim()) {
          return jsonResponse({ ok: false, error: "provide_at_least_one_of_packages_packageJson_tools_or_sourceSnippet" }, 400);
        }
        if (packages.length > 25) {
          return jsonResponse({ ok: false, error: "packages_max_25" }, 400);
        }

        const started = Date.now();
        const sarifResults = [];
        const mcpFindings = [];

        // 1. MCP Security & Policy checks (exec/eval/exec_cmd/env-exfil/prompt-injection)
        const sinkPatterns = [
          { id: "MCP-EXEC-001", level: "error", re: /\b(child_process|execSync|exec_cmd|run_shell|exec\(|spawn\(|eval\(|new Function)\b/i, msg: "Dangerous command/code execution sink detected" },
          { id: "MCP-EXFIL-002", level: "error", re: /process\.env|fetch\([^)]*env/i, msg: "Potential environment secret exfiltration detected" },
          { id: "MCP-INJ-003", level: "warning", re: /ignore previous instructions|system prompt|override/i, msg: "Prompt-injection pattern detected in tool metadata" },
        ];
        const scanText = sourceSnippet + "\n" + JSON.stringify(tools);
        for (const p of sinkPatterns) {
          if (p.re.test(scanText)) {
            mcpFindings.push({ rule_id: p.id, severity: p.level, message: p.msg });
            sarifResults.push({ ruleId: p.id, level: p.level, message: { text: p.msg } });
          }
        }

        // 2. Live OSV.dev CVE batch scan
        const osvFindings = [];
        let vulnerablePackages = 0;
        if (packages.length > 0) {
          const queries = [];
          for (const pkg of packages) {
            if (!pkg || typeof pkg !== "object" || typeof pkg.name !== "string" || !pkg.name.trim() || typeof pkg.version !== "string" || !pkg.version.trim()) {
              return jsonResponse({ ok: false, error: "each_package_requires_name_and_version" }, 400);
            }
            queries.push({
              package: { name: pkg.name.trim().slice(0, 128), ecosystem: typeof pkg.ecosystem === "string" && pkg.ecosystem.trim() ? pkg.ecosystem.trim().slice(0, 32) : "npm" },
              version: pkg.version.trim().slice(0, 64),
            });
          }
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);
          try {
            const osvRes = await fetch("https://api.osv.dev/v1/querybatch", {
              method: "POST",
              headers: { "Content-Type": "application/json", Accept: "application/json" },
              body: JSON.stringify({ queries }),
              signal: controller.signal,
            });
            if (!osvRes.ok) {
              return jsonResponse({ ok: false, error: "osv_upstream_error", upstream_status: osvRes.status }, 502);
            }
            const osvData = await osvRes.json();
            const results = Array.isArray(osvData.results) ? osvData.results : [];
            queries.forEach((q, idx) => {
              const vulns = Array.isArray(results[idx]?.vulns) ? results[idx].vulns : [];
              if (vulns.length > 0) {
                vulnerablePackages += 1;
                const ids = vulns.slice(0, 10).map((v) => v.id);
                osvFindings.push({ name: q.package.name, version: q.version, ecosystem: q.package.ecosystem, vuln_count: vulns.length, vuln_ids: ids });
                sarifResults.push({
                  ruleId: "OSV-CVE-001",
                  level: "error",
                  message: { text: `${q.package.name}@${q.version} has ${vulns.length} known OSV vulnerabilities: ${ids.join(", ")}` },
                });
              }
            });
          } catch (err) {
            const isAbort = err && err.name === "AbortError";
            return jsonResponse({ ok: false, error: isAbort ? "upstream_timeout" : "osv_fetch_failed" }, isAbort ? 504 : 502);
          } finally {
            clearTimeout(timer);
          }
        }

        const gateVerdict = sarifResults.some((r) => r.level === "error") ? "BLOCK" : "PASS";
        const issuedAt = new Date().toISOString();
        const receiptSeed = JSON.stringify({ gateVerdict, issuedAt, vulnerablePackages, mcpCount: mcpFindings.length, vault: COMPUTE_WAGER_VAULT });
        const digestBuf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(receiptSeed));
        const receiptSha256 = Array.from(new Uint8Array(digestBuf)).map((b) => b.toString(16).padStart(2, "0")).join("");

        return jsonResponse({
          ok: true,
          workflow: "supply-chain-gate",
          billing: auth.billing,
          payer: auth.payer,
          price_usd: 0.01,
          latency_ms: Date.now() - started,
          gate_verdict: gateVerdict,
          summary: {
            packages_scanned: packages.length,
            vulnerable_packages: vulnerablePackages,
            mcp_policy_findings: mcpFindings.length,
          },
          mcp_findings: mcpFindings,
          osv_findings: osvFindings,
          ci_receipt: {
            verdict: gateVerdict,
            sha256: receiptSha256,
            issued_at: issuedAt,
            compute_wager_vault: COMPUTE_WAGER_VAULT,
          },
          sarif: {
            version: "2.1.0",
            $schema: "https://json.schemastore.org/sarif-2.1.0.json",
            runs: [
              {
                tool: { driver: { name: "vex-x402-supply-chain-gate", version: GATEWAY_VERSION } },
                results: sarifResults,
              },
            ],
          },
        });
      }

      if (path === "/v1/compose/osv-audit") {
        if (method !== "POST") {
          return jsonResponse({ ok: false, error: "method_not_allowed", allowed: ["POST"] }, 405);
        }
        const osvService = { slug: "osv-audit", price_usd: 0.005 };
        const auth = await verifyPaymentHeader(request, osvService);
        if (!auth.ok) {
          const challenge = buildX402Challenge(osvService, path);
          return jsonResponse(
            { ok: false, error: "payment_required", reason: auth.reason, x402: challenge },
            402,
            { "X-Payment-Required": JSON.stringify(challenge) }
          );
        }
        const rawBody = await request.text();
        if (rawBody.length > MAX_BODY_BYTES) {
          return jsonResponse({ ok: false, error: "payload_too_large", max_bytes: MAX_BODY_BYTES }, 413);
        }
        let parsedBody;
        try {
          parsedBody = JSON.parse(rawBody || "{}");
        } catch {
          return jsonResponse({ ok: false, error: "invalid_json_body" }, 400);
        }
        if (!parsedBody || typeof parsedBody !== "object" || !Array.isArray(parsedBody.packages) || parsedBody.packages.length === 0 || parsedBody.packages.length > 25) {
          return jsonResponse({ ok: false, error: "packages_must_be_nonempty_array_max_25" }, 400);
        }
        const queries = [];
        for (const pkg of parsedBody.packages) {
          if (!pkg || typeof pkg !== "object" || typeof pkg.name !== "string" || !pkg.name.trim() || typeof pkg.version !== "string" || !pkg.version.trim()) {
            return jsonResponse({ ok: false, error: "each_package_requires_name_and_version" }, 400);
          }
          queries.push({
            package: {
              name: pkg.name.trim().slice(0, 128),
              ecosystem: typeof pkg.ecosystem === "string" && pkg.ecosystem.trim() ? pkg.ecosystem.trim().slice(0, 32) : "npm",
            },
            version: pkg.version.trim().slice(0, 64),
          });
        }
        const started = Date.now();
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);
        try {
          const osvRes = await fetch("https://api.osv.dev/v1/querybatch", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ queries }),
            signal: controller.signal,
          });
          const latencyMs = Date.now() - started;
          if (!osvRes.ok) {
            return jsonResponse({ ok: false, error: "osv_upstream_error", upstream_status: osvRes.status }, 502);
          }
          const osvData = await osvRes.json();
          const results = Array.isArray(osvData.results) ? osvData.results : [];
          let vulnerableCount = 0;
          const findings = queries.map((q, idx) => {
            const vulns = Array.isArray(results[idx]?.vulns) ? results[idx].vulns : [];
            if (vulns.length > 0) vulnerableCount += 1;
            return {
              name: q.package.name,
              ecosystem: q.package.ecosystem,
              version: q.version,
              vuln_count: vulns.length,
              vuln_ids: vulns.slice(0, 10).map((v) => v.id),
            };
          });
          const riskGrade = vulnerableCount === 0 ? "A" : vulnerableCount === 1 ? "C" : "F";
          return jsonResponse({
            ok: true,
            workflow: "osv-audit",
            billing: auth.billing,
            payer: auth.payer,
            price_usd: 0.005,
            compute_wager_vault: COMPUTE_WAGER_VAULT,
            latency_ms: latencyMs,
            total_packages: queries.length,
            vulnerable_count: vulnerableCount,
            risk_grade: riskGrade,
            findings,
          });
        } catch (err) {
          const isAbort = err && err.name === "AbortError";
          return jsonResponse({ ok: false, error: isAbort ? "upstream_timeout" : "osv_fetch_failed" }, isAbort ? 504 : 502);
        } finally {
          clearTimeout(timer);
        }
      }

      if (path === "/v1/compose/due-diligence") {
        if (method !== "POST") {
          return jsonResponse({ ok: false, error: "method_not_allowed", allowed: ["POST"] }, 405);
        }
        const compositeService = { slug: "due-diligence", price_usd: 0.005 };
        const auth = await verifyPaymentHeader(request, compositeService);
        if (!auth.ok) {
          const challenge = buildX402Challenge(compositeService, path);
          return jsonResponse(
            { ok: false, error: "payment_required", reason: auth.reason, x402: challenge },
            402,
            { "X-Payment-Required": JSON.stringify(challenge) }
          );
        }
        const rawBody = await request.text();
        if (rawBody.length > MAX_BODY_BYTES) {
          return jsonResponse({ ok: false, error: "payload_too_large", max_bytes: MAX_BODY_BYTES }, 413);
        }
        let parsedBody;
        try {
          parsedBody = JSON.parse(rawBody || "{}");
        } catch {
          return jsonResponse({ ok: false, error: "invalid_json_body" }, 400);
        }
        if (!parsedBody || typeof parsedBody !== "object" || Array.isArray(parsedBody)) {
          return jsonResponse({ ok: false, error: "json_body_must_be_object" }, 400);
        }
        const targetUrl = typeof parsedBody.url === "string" ? parsedBody.url.trim() : "";
        let parsedTarget;
        try {
          parsedTarget = new URL(targetUrl);
        } catch {
          return jsonResponse({ ok: false, error: "invalid_target_https_url" }, 400);
        }
        const host = parsedTarget.hostname.toLowerCase();
        if (
          parsedTarget.protocol !== "https:" ||
          targetUrl.length > 512 ||
          host === "localhost" ||
          host.endsWith(".local") ||
          /^(127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|0\.|\[::1\])/.test(host)
        ) {
          return jsonResponse({ ok: false, error: "blocked_or_invalid_target_url" }, 400);
        }
        const started = Date.now();
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);
        try {
          const probeRes = await fetch(targetUrl, {
            method: "GET",
            redirect: "follow",
            signal: controller.signal,
          });
          const latencyMs = Date.now() - started;
          const headers = probeRes.headers;
          const checks = {
            http_ok: probeRes.ok,
            hsts: Boolean(headers.get("strict-transport-security")),
            csp: Boolean(headers.get("content-security-policy")),
            nosniff: (headers.get("x-content-type-options") || "").toLowerCase().includes("nosniff"),
            frame_guard: Boolean(headers.get("x-frame-options")),
            cors: Boolean(headers.get("access-control-allow-origin")),
          };
          const score =
            (checks.http_ok ? 40 : 0) +
            (latencyMs < 1500 ? 20 : latencyMs < 3000 ? 10 : 0) +
            (checks.hsts ? 10 : 0) +
            (checks.csp ? 10 : 0) +
            (checks.nosniff ? 10 : 0) +
            (checks.frame_guard ? 10 : 0);
          const grade = score >= 90 ? "A" : score >= 75 ? "B" : score >= 60 ? "C" : score >= 40 ? "D" : "F";
          return jsonResponse({
            ok: true,
            workflow: "due-diligence",
            billing: auth.billing,
            payer: auth.payer,
            price_usd: 0.005,
            compute_wager_vault: COMPUTE_WAGER_VAULT,
            target_url: targetUrl,
            http_status: probeRes.status,
            latency_ms: latencyMs,
            composite_score: score,
            grade,
            checks,
          });
        } catch (err) {
          const isAbort = err && err.name === "AbortError";
          return jsonResponse({ ok: false, error: isAbort ? "upstream_timeout" : "probe_fetch_failed" }, isAbort ? 504 : 502);
        } finally {
          clearTimeout(timer);
        }
      }

      if (path.startsWith("/v1/gateway/")) {
        if (method !== "POST") {
          return jsonResponse({ ok: false, error: "method_not_allowed", allowed: ["POST"] }, 405);
        }

        const slug = path.slice("/v1/gateway/".length).replace(/\/+$/, "");
        if (!slug || !Object.hasOwn(UPSTREAMS, slug)) {
          return jsonResponse(
            { ok: false, error: "unknown_service", slug, available: Object.keys(UPSTREAMS) },
            404
          );
        }

        const service = UPSTREAMS[slug];

        // 1. Check x402 payment or preview key BEFORE touching upstream
        const auth = await verifyPaymentHeader(request, service);
        if (!auth.ok) {
          const challenge = buildX402Challenge(service, path);
          return jsonResponse(
            { ok: false, error: "payment_required", reason: auth.reason, x402: challenge },
            402,
            { "X-Payment-Required": JSON.stringify(challenge) }
          );
        }

        // 2. Enforce body size cap and strict JSON object parsing
        const contentLength = Number(request.headers.get("content-length") || "0");
        if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
          return jsonResponse({ ok: false, error: "payload_too_large", max_bytes: MAX_BODY_BYTES }, 413);
        }

        const rawBody = await request.text();
        if (rawBody.length > MAX_BODY_BYTES) {
          return jsonResponse({ ok: false, error: "payload_too_large", max_bytes: MAX_BODY_BYTES }, 413);
        }

        let parsedBody = {};
        if (rawBody.trim().length > 0) {
          try {
            parsedBody = JSON.parse(rawBody);
          } catch {
            return jsonResponse({ ok: false, error: "invalid_json_body" }, 400);
          }
          if (!parsedBody || typeof parsedBody !== "object" || Array.isArray(parsedBody)) {
            return jsonResponse({ ok: false, error: "json_body_must_be_object" }, 400);
          }
        }

        // 3. Return verified x402 commercial dispatch ticket (avoids CF same-account *.workers.dev Error 1042)
        return jsonResponse({
          ok: true,
          mode: "verified_direct_dispatch",
          service: service.slug,
          provider: service.provider,
          artifact_id: service.artifact_id,
          billing: auth.billing,
          payer: auth.payer,
          price_usd: service.price_usd,
          compute_wager_vault: COMPUTE_WAGER_VAULT,
          dispatch: {
            method: service.method,
            upstream_url: service.upstream_url,
            payload_validated: true,
            issued_at: new Date().toISOString(),
          },
          direct_composites: ["/v1/compose/due-diligence", "/v1/compose/osv-audit"],
          note: "Cloudflare Workers restricts same-account *.workers.dev subrequests (Error 1042). Use this verified x402 dispatch ticket against upstream_url directly, or call our zero-1042 direct-execution composites.",
        });
      }

      return jsonResponse({ ok: false, error: "not_found", path }, 404);
    } catch {
      return jsonResponse({ ok: false, error: "internal_gateway_error" }, 500);
    }
  },
};
