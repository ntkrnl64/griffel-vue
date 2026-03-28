import { computed } from "vue";
import type { ComputedRef } from "vue";
import { useGriffelRenderer } from "./useGriffelRenderer";
import { useTextDirection } from "./useTextDirection";

/**
 * Vue composable that resolves styles created by `makeResetStyles()` from `@griffel/core`.
 *
 * Usage:
 * ```ts
 * // styles.ts (module scope)
 * import { makeResetStyles } from '@griffel/core'
 * export const useButtonBaseClass = makeResetStyles({ color: 'red', margin: 0 })
 *
 * // Button.vue <script setup>
 * import { useResetStyles } from 'griffel-vue'
 * import { useButtonBaseClass } from './styles'
 * const baseClass = useResetStyles(useButtonBaseClass)
 * // baseClass.value === 'r1a2b3c' (single class name)
 * ```
 */
export function useResetStyles(
  computeClassName: (options: { dir: "ltr" | "rtl"; renderer: any }) => string,
): ComputedRef<string> {
  const renderer = useGriffelRenderer();
  const dir = useTextDirection();

  return computed(() => computeClassName({ dir: dir.value, renderer }));
}
