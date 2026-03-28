import type { GriffelRenderer } from "@griffel/core";

/**
 * Collects CSS rules from a Griffel renderer and returns them as style element strings.
 * Used during SSR to embed styles in the server-rendered HTML.
 *
 * @param renderer - The Griffel renderer that collected styles during SSR
 * @returns An array of `<style>` tag strings to embed in the HTML head
 */
export function renderToStyleElements(renderer: GriffelRenderer): string[] {
  const styleElements: string[] = [];

  // Access the internal style buckets from the renderer
  // The renderer stores inserted rules in buckets (d=default, l=link, v=visited, etc.)
  const styleEls = (renderer as any).styleElements as
    | Map<string, HTMLStyleElement>
    | undefined;

  if (!styleEls) {
    return styleElements;
  }

  for (const [bucketName, styleEl] of styleEls) {
    const cssText = styleEl.sheet
      ? Array.from(styleEl.sheet.cssRules)
          .map((rule) => rule.cssText)
          .join("")
      : (styleEl.textContent ?? "");

    if (cssText) {
      styleElements.push(
        `<style data-griffel-bucket="${bucketName}">${cssText}</style>`,
      );
    }
  }

  return styleElements;
}
