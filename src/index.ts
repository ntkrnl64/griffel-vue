// Core composables
export { useStyles } from "./composables/useStyles";
export { useResetStyles } from "./composables/useResetStyles";
export { useStaticStyles } from "./composables/useStaticStyles";
export { useGriffelRenderer } from "./composables/useGriffelRenderer";
export { useTextDirection } from "./composables/useTextDirection";

// Plugin & Provider
export { GriffelPlugin } from "./plugin";
export type { GriffelPluginOptions } from "./plugin";
export { default as GriffelProvider } from "./GriffelProvider.vue";

// Injection keys
export { GriffelRendererKey, TextDirectionKey } from "./constants";

// Re-export from @griffel/core for convenience
export {
  makeStyles,
  makeResetStyles,
  makeStaticStyles,
  mergeClasses,
  shorthands,
  createDOMRenderer,
  RESET,
} from "@griffel/core";

export type {
  GriffelStyle,
  GriffelResetStyle,
  GriffelRenderer,
  CreateDOMRendererOptions,
} from "@griffel/core";
