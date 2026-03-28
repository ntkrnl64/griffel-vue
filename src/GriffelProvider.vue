<script setup lang="ts">
import { provide, toRef } from "vue";
import type { GriffelRenderer } from "@griffel/core";
import { GriffelRendererKey, TextDirectionKey } from "./constants";

const props = withDefaults(
  defineProps<{
    renderer?: GriffelRenderer;
    dir?: "ltr" | "rtl";
  }>(),
  {
    dir: "ltr",
  },
);

if (props.renderer) {
  provide(GriffelRendererKey, props.renderer);
}

provide(TextDirectionKey, toRef(props, "dir"));
</script>

<template>
  <slot />
</template>
