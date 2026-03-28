import { inject } from "vue";
import { createDOMRenderer } from "@griffel/core";
import type { GriffelRenderer } from "@griffel/core";
import { GriffelRendererKey } from "../constants";

let defaultRenderer: GriffelRenderer | undefined;

export function useGriffelRenderer(): GriffelRenderer {
  const renderer = inject(GriffelRendererKey, undefined);
  if (renderer) return renderer;

  // Fallback: create a default renderer lazily
  if (!defaultRenderer) {
    defaultRenderer = createDOMRenderer();
  }
  return defaultRenderer;
}
