import { useGriffelRenderer } from "./useGriffelRenderer";

/**
 * Vue composable that applies static styles created by `makeStaticStyles()` from `@griffel/core`.
 * Static styles are global CSS injected once (like CSS resets or font-face declarations).
 */
export function useStaticStyles(
  applyStyles: (options: { renderer: any }) => void,
): void {
  const renderer = useGriffelRenderer();
  applyStyles({ renderer });
}
