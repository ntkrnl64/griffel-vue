import type { GriffelRenderer } from "@griffel/core";
import type { InjectionKey, Ref } from "vue";

export const GriffelRendererKey: InjectionKey<GriffelRenderer> =
  Symbol("GriffelRenderer");
export const TextDirectionKey: InjectionKey<Ref<"ltr" | "rtl">> =
  Symbol("TextDirection");
