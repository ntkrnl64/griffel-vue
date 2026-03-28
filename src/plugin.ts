import { ref } from "vue";
import { createDOMRenderer } from "@griffel/core";
import type { GriffelRenderer, CreateDOMRendererOptions } from "@griffel/core";
import type { App } from "vue";
import { GriffelRendererKey, TextDirectionKey } from "./constants";

export interface GriffelPluginOptions {
  renderer?: GriffelRenderer;
  dir?: "ltr" | "rtl";
  rendererOptions?: CreateDOMRendererOptions;
}

export const GriffelPlugin = {
  install(app: App, options: GriffelPluginOptions = {}) {
    const renderer =
      options.renderer ?? createDOMRenderer(undefined, options.rendererOptions);
    const dir = ref(options.dir ?? "ltr");

    app.provide(GriffelRendererKey, renderer);
    app.provide(TextDirectionKey, dir);
  },
};
