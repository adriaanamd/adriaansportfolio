import { describe, expect, it } from "vitest"

import {
  assertSupportedNodeVersion,
  isSupportedNodeVersion,
} from "../../scripts/node-version.mjs"

describe("node version guard", () => {
  it("accepts supported Node 24.x and 26.x releases at or above the floor", () => {
    expect(isSupportedNodeVersion("24.22.1")).toBe(true)
    expect(isSupportedNodeVersion("24.30.0")).toBe(true)
    expect(isSupportedNodeVersion("26.13.1")).toBe(true)
    expect(isSupportedNodeVersion("26.14.0")).toBe(true)

    expect(() => assertSupportedNodeVersion("24.22.1")).not.toThrow()
    expect(() => assertSupportedNodeVersion("26.13.1")).not.toThrow()
  })

  it("rejects releases below the patched floor or on unsupported majors", () => {
    expect(isSupportedNodeVersion("24.22.0")).toBe(false)
    expect(isSupportedNodeVersion("26.13.0")).toBe(false)
    expect(isSupportedNodeVersion("22.23.4")).toBe(false)
    expect(isSupportedNodeVersion("25.0.0")).toBe(false)
    expect(isSupportedNodeVersion("invalid")).toBe(false)

    expect(() => assertSupportedNodeVersion("24.22.0")).toThrow(
      /Node\.js 24\.22\.1\+ \(24\.x\) or 26\.13\.1\+ \(26\.x\)/,
    )
  })
})
