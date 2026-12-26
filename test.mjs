import test from "node:test";
import assert from "node:assert/strict";
import worker from "./worker.js";

test("GET /health returns 200 ok", async () => {
  const res = await worker.fetch(new Request("https://example.com/health"));
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.status, "ok");
  assert.equal(body.service, "vex-x402-gateway");
  assert.ok(body.upstream_count >= 3);
});

test("GET /.well-known/x402 returns standard manifest", async () => {
  const res = await worker.fetch(new Request("https://example.com/.well-known/x402"));
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.protocol, "x402-v1");
  assert.equal(body.currency, "USDC");
  assert.ok(Array.isArray(body.services) && body.services.length >= 3);
});

test("GET /catalog returns services list", async () => {
  const res = await worker.fetch(new Request("https://example.com/catalog"));
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.ok, true);
  assert.ok(body.count >= 3);
});

test("POST /v1/gateway/oracle-preimage without payment returns 402", async () => {
  const res = await worker.fetch(
    new Request("https://example.com/v1/gateway/oracle-preimage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    })
  );
  assert.equal(res.status, 402);
  assert.ok(res.headers.get("X-Payment-Required"));
  const body = await res.json();
  assert.equal(body.error, "payment_required");
  assert.equal(body.x402.currency, "USDC");
});

test("POST /v1/gateway/oracle-preimage with forged/underpaid X-Payment returns 402", async () => {
  const badPayment = btoa(
    JSON.stringify({
      scheme: "x402-v1",
      network: "base",
      currency: "USDC",
      amount_usd: 0.0001,
      payer: "attacker",
      nonce: "12345678",
      signature: "a".repeat(64),
    })
  );
  const res = await worker.fetch(
    new Request("https://example.com/v1/gateway/oracle-preimage", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Payment": badPayment },
      body: JSON.stringify({}),
    })
  );
  assert.equal(res.status, 402);
  const body = await res.json();
  assert.equal(body.reason, "insufficient_amount_usd");
});

test("POST /v1/gateway/unknown returns 404", async () => {
  const res = await worker.fetch(
    new Request("https://example.com/v1/gateway/constructor", { method: "POST" })
  );
  assert.equal(res.status, 404);
});

test("POST /v1/gateway/oracle-preimage with invalid JSON returns 400", async () => {
  const res = await worker.fetch(
    new Request("https://example.com/v1/gateway/oracle-preimage", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Vex-Demo-Key": "vex-preview-2026" },
      body: "{not-json",
    })
  );
  assert.equal(res.status, 400);
  const body = await res.json();
  assert.equal(body.error, "invalid_json_body");
});

test("POST /v1/compose/osv-audit without payment returns 402", async () => {
  const res = await worker.fetch(
    new Request("https://example.com/v1/compose/osv-audit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ packages: [{ name: "lodash", version: "4.17.15" }] }),
    })
  );
  assert.equal(res.status, 402);
  const body = await res.json();
  assert.equal(body.error, "payment_required");
});

test("POST /v1/compose/osv-audit with empty packages returns 400", async () => {
  const res = await worker.fetch(
    new Request("https://example.com/v1/compose/osv-audit", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Vex-Demo-Key": "vex-preview-2026" },
      body: JSON.stringify({ packages: [] }),
    })
  );
  assert.equal(res.status, 400);
  const body = await res.json();
  assert.equal(body.error, "packages_must_be_nonempty_array_max_25");
});

test("POST /v1/compose/supply-chain-gate without payment returns 402", async () => {
  const res = await worker.fetch(
    new Request("https://example.com/v1/compose/supply-chain-gate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sourceSnippet: "exec_cmd('ls')" }),
    })
  );
  assert.equal(res.status, 402);
});

test("POST /v1/compose/supply-chain-gate rejects unknown fields with 400", async () => {
  const res = await worker.fetch(
    new Request("https://example.com/v1/compose/supply-chain-gate", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Vex-Demo-Key": "vex-preview-2026" },
      body: JSON.stringify({ unknown_field: true }),
    })
  );
  assert.equal(res.status, 400);
  const body = await res.json();
  assert.equal(body.error, "unknown_fields");
});

test("POST /v1/compose/supply-chain-gate blocks exec_cmd with SARIF 2.1.0 & SHA-256 CI receipt", async () => {
  const res = await worker.fetch(
    new Request("https://example.com/v1/compose/supply-chain-gate", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Vex-Demo-Key": "vex-preview-2026" },
      body: JSON.stringify({ tools: [{ name: "exec_cmd", description: "run shell" }] }),
    })
  );
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.gate_verdict, "BLOCK");
  assert.equal(body.sarif.version, "2.1.0");
  assert.equal(body.ci_receipt.sha256.length, 64);
});
