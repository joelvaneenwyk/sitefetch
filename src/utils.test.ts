import { formatNumber, matchPath, ensureArray } from "./utils"
import { describe, expect } from "@jest/globals"

describe("formatNumber", () => {
  it("should format numbers less than 1000 correctly", () => {
    expect(formatNumber(999)).toBe("999")
  })

  it("should format numbers in thousands correctly", () => {
    expect(formatNumber(1000)).toBe("1000")
    expect(formatNumber(1500)).toBe("1.5K")
    expect(formatNumber(10000)).toBe("10.0K")
  })

  it("should format numbers in millions correctly", () => {
    expect(formatNumber(1000000)).toBe("1000.0K")
    expect(formatNumber(1500000)).toBe("1.5M")
    expect(formatNumber(10000000)).toBe("10.0M")
  })
})

describe("matchPath", () => {
  it("should match paths correctly with a single pattern", () => {
    expect(matchPath("/about", "/about")).toBe(true)
    expect(matchPath("/about", "/contact")).toBe(false)
  })

  it("should match paths correctly with multiple patterns", () => {
    expect(matchPath("/about", ["/about", "/contact"])).toBe(true)
    expect(matchPath("/home", ["/about", "/contact"])).toBe(false)
  })
})

describe("ensureArray", () => {
  it("should return an array if input is not an array", () => {
    expect(ensureArray("test")).toEqual(["test"])
  })

  it("should return the same array if input is already an array", () => {
    expect(ensureArray(["test"])).toEqual(["test"])
  })
})
