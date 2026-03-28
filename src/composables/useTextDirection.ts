import { inject, ref } from "vue";
import type { Ref } from "vue";
import { TextDirectionKey } from "../constants";

const defaultDir = ref<"ltr" | "rtl">("ltr");

export function useTextDirection(): Ref<"ltr" | "rtl"> {
  return inject(TextDirectionKey, defaultDir);
}
