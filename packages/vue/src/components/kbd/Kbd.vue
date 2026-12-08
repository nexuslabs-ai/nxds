<script setup lang="ts">
import type { HTMLAttributes } from 'vue';

import { cn } from '../../lib/utils';

export interface KbdProps {
  class?: HTMLAttributes['class'];
}

const props = defineProps<KbdProps>();
</script>

<template>
  <kbd
    data-slot="kbd"
    :class="
      cn(
        'nx:pointer-events-none nx:inline-flex nx:min-h-5 nx:w-fit nx:min-w-5 nx:items-center nx:justify-center nx:gap-1 nx:rounded-half-sm nx:bg-muted nx:px-1 nx:typography-label-small nx:text-muted-foreground nx:select-none nx:[&_svg]:size-icon-glyph-xs nx:icon-stroke',
        props.class
      )
    "
  >
    <slot />
  </kbd>
</template>
