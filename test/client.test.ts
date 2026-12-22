import { afterEach, describe, expect, it, vi } from "vitest"

import { SumUpApiClient } from "../src/client"

describe("SumUpApiClient.refundTransaction", () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it.each([
    { amount: 5, body: '{"amount":500}' },
    { amount: 2.55, body: '{"amount":255}' },
    { amount: undefined, body: undefined },
  ])("sends minor units or omits the body for $amount", async ({ amount, body }) => {
    const fetch = vi.fn().mockResolvedValue(new Response(null, { status: 204 }))
    vi.stubGlobal("fetch", fetch)
    const client = new SumUpApiClient({
      apiKey: "test-api-key",
      merchantCode: "merchant-1",
    })

    await client.refundTransaction("merchant-1", "transaction-1", amount)

    expect(fetch).toHaveBeenCalledOnce()
    expect(fetch.mock.calls[0][1].body).toBe(body)
  })
})
