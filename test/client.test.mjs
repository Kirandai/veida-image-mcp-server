import test from "node:test";
import assert from "node:assert/strict";
import { buildMcpRequest, computePrintDimensions, callVeidaMcp } from "../src/client.mjs";

test("computePrintDimensions computes 4K 16:9 at 300 DPI", () => {
  const d = computePrintDimensions({ basePx: 4096, aspectRatio: "16:9", dpi: 300 });
  assert.equal(d.width, 4096);
  assert.equal(d.height, 2304);
  assert.equal(d.megapixels, 9.44);
  assert.equal(d.inches.width, 13.65);
});

test("buildMcpRequest creates valid JSON-RPC 2.0 envelope", () => {
  const req = buildMcpRequest("tools/list", {}, 7);
  assert.deepEqual(req, { jsonrpc: "2.0", id: 7, method: "tools/list", params: {} });
});

test("callVeidaMcp parses SSE event-stream responses", async () => {
  const mockFetch = async () => ({
    ok: true,
    status: 200,
    text: async () => "event: message\ndata: {\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{\"tools\":[]}}\n\n"
  });
  const out = await callVeidaMcp("tools/list", {}, { fetchImpl: mockFetch });
  assert.deepEqual(out.result.tools, []);
});
