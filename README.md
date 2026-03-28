# griffel-vue

Vue 3 adapter for [@griffel/core](https://griffel.js.org/) CSS-in-JS engine.

This package provides Vue composables and a plugin that bridge `@griffel/core`'s framework-agnostic `makeStyles` / `makeResetStyles` API to Vue's reactivity system via `provide` / `inject`.

## Installation

```bash
bun add griffel-vue @griffel/core
```

## Quick Start

```ts
// main.ts
import { createApp } from 'vue'
import { GriffelPlugin } from 'griffel-vue'
import App from './App.vue'

const app = createApp(App)
app.use(GriffelPlugin)
app.mount('#app')
```

```ts
// Button.styles.ts
import { makeStyles, makeResetStyles } from '@griffel/core'
import { tokens } from '@fluentui/react-theme'

export const useButtonBaseClass = makeResetStyles({
  padding: '5px 12px',
  borderRadius: tokens.borderRadiusMedium,
})

export const useButtonStyles = makeStyles({
  primary: { backgroundColor: tokens.colorBrandBackground, color: tokens.colorNeutralForegroundOnBrand },
  small: { fontSize: tokens.fontSizeBase200 },
})
```

```vue
<!-- Button.vue -->
<script setup lang="ts">
import { computed } from 'vue'
import { useStyles, useResetStyles, mergeClasses } from 'griffel-vue'
import { useButtonStyles, useButtonBaseClass } from './Button.styles'

const styles = useStyles(useButtonStyles)
const baseClass = useResetStyles(useButtonBaseClass)

const rootClass = computed(() => mergeClasses(baseClass.value, styles.value.primary))
</script>

<template>
  <button :class="rootClass"><slot /></button>
</template>
```

## API

### Plugin

- **`GriffelPlugin`** -- Vue plugin that provides a default Griffel DOM renderer and text direction (`ltr`/`rtl`) to all descendant components.

### Composables

| Composable | Description |
|---|---|
| `useStyles(computeClasses)` | Resolves a `makeStyles()` result into reactive class name records |
| `useResetStyles(computeClassName)` | Resolves a `makeResetStyles()` result into a reactive class string |
| `useStaticStyles(applyStyles)` | Applies global static styles from `makeStaticStyles()` |
| `useGriffelRenderer()` | Returns the injected Griffel renderer (or a default) |
| `useTextDirection()` | Returns the injected text direction ref (`'ltr'` or `'rtl'`) |

### Components

- **`GriffelProvider`** -- Overrides renderer and/or text direction for a subtree (for nested RTL, custom renderers, etc.)

### Re-exports from `@griffel/core`

`makeStyles`, `makeResetStyles`, `makeStaticStyles`, `mergeClasses`, `shorthands`, `createDOMRenderer`, `RESET`

## How It Works

`@griffel/core`'s `makeStyles()` returns a framework-agnostic function `computeClasses(options)`. The React package (`@griffel/react`) calls this inside a React hook. This package does the same with Vue's `inject()` and `computed()`:

1. `GriffelPlugin` provides a `GriffelRenderer` and text direction via Vue's `provide()`
2. `useStyles()` calls `inject()` to get the renderer and direction, then returns `computed(() => computeClasses({ dir, renderer }))`

## SSR

```ts
import { renderToStyleElements } from 'griffel-vue/ssr'
```

## Third-Party Notices

See [THIRD_PARTY_LICENSES](./THIRD_PARTY_LICENSES).

## License

GPL-3.0 -- see [LICENSE](./LICENSE).
