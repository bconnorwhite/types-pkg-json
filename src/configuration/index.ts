import type { ESLintConfig } from "types-eslintrc";
import type { PackageJSON } from "../index.js";

export type { YarnConfiguration, WorkspaceConfig, WorkspacePattern } from "./yarn.js";

export type TypeScriptConfiguration = {
  /**
   * Location of the bundled TypeScript declaration file.
   */
  types?: string;
  /**
   * Location of the bundled TypeScript declaration file. Alias of `types`.
   */
  typings?: string;
}

export type ESLintConfiguration = {
  /**
   * Configuration settings for eslint.
   */
  eslintConfig?: ESLintConfig;
}


export type JSPMConfiguration = {
  /**
   * JSPM configuration.
   */
  jspm?: PackageJSON;
}
