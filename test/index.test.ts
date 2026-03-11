import { test, expect } from "vitest";
import { fileName, isJSONObject } from "../src/index.js";

test("import sanity check", () => {
  expect(fileName).toBe("package.json");
});

test("isJSONObject", () => {
  expect(isJSONObject({ name: "package name", description: "description", version: "1.0.0" })).toBe(true);
});
