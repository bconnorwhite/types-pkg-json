export { isJSONObject } from "types-json";
export type { JSONObject, JSONValue, JSONArray } from "types-json";
export type { NonStandardEntryPoints, PackageJSON } from "./package-json.js";
export type { Primitive, LiteralUnion } from "./utils.js";
export type {
  Person,
  BugsLocation,
  DirectoryLocations,
  Scripts,
  Dependencies,
  Repository,
  LicenseID
} from "./fields/index.js";
export type {
  TypeScriptConfiguration,
  WorkspaceConfig,
  WorkspacePattern,
  YarnConfiguration,
  JSPMConfiguration
} from "./configuration/index.js";

export type PackageJSONFileName = "package.json";

export const fileName: PackageJSONFileName = "package.json";
