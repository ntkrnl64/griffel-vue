import { computed } from "vue";
import type { ComputedRef } from "vue";
import { useGriffelRenderer } from "./useGriffelRenderer";
import { useTextDirection } from "./useTextDirection";

/**
 * Vue composable that resolves styles created by `makeStyles()` from `@griffel/core`.
 *
 * Usage:
 * ```ts
 * // styles.ts (module scope)
 * import { makeStyles } from '@griffel/core'
 * export const useButtonStyles = makeStyles({ root: { color: 'red' } })
 *
 * // Button.vue <script setup>
 * import { useStyles } from 'griffel-vue'
 * import { useButtonStyles } from './styles'
 * const classes = useStyles(useButtonStyles)
 * // classes.value.root === 'fe3e8s0' (atomic class name)
 * ```
 */
export function useStyles<Slots extends string>(
  computeClasses: (options: {
    dir: "ltr" | "rtl";
    renderer: any;
  }) => Record<Slots, string>,
): ComputedRef<Record<Slots, string>> {
  const renderer = useGriffelRenderer();
  const dir = useTextDirection();

  return computed(() => computeClasses({ dir: dir.value, renderer }));
}
