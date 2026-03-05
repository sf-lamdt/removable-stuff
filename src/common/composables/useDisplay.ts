import { useDisplay } from 'vuetify'
import { computed } from 'vue'
import type { Ref } from 'vue'

/**
 * Responsive display utilities wrapper
 * Provides reactive breakpoint information based on Vuetify 3's useDisplay
 * Use this composable in any component to get responsive state
 *
 * @example
 * ```vue
 * <script setup>
 * import { useAppDisplay } from '@/common/composables/useDisplay'
 *
 * const { mobile, tablet, desktop, xs, sm, md, lg, xl, xxl } = useAppDisplay()
 * </script>
 *
 * <template>
 *   <div v-if="mobile">Mobile content</div>
 *   <div v-else>Desktop content</div>
 * </template>
 * ```
 */
export function useAppDisplay() {
  const display = useDisplay()

  return {
    // Breakpoint boolean values
    xs: display.xs,
    sm: display.sm,
    md: display.md,
    lg: display.lg,
    xl: display.xl,
    xxl: display.xxl,

    // Numeric values
    width: display.width,
    height: display.height,

    // Mobile/Tablet/Desktop shortcuts
    mobile: display.smAndDown,
    tablet: display.mdAndDown,
    desktop: display.lgAndUp,

    // Breakpoint combinations
    smAndDown: display.smAndDown,
    mdAndDown: display.mdAndDown,
    lgAndDown: display.lgAndDown,
    xlAndDown: display.xlAndDown,
    mdAndUp: display.mdAndUp,
    lgAndUp: display.lgAndUp,
    xlAndUp: display.xlAndUp,

    // Orientation
    landscape: display.lgAndDown,
    portrait: display.mdAndUp
  }
}

// Type exports for component usage
export type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'

/**
 * Get current breakpoint name
 */
export function useBreakpoint(): Ref<Breakpoint> {
  const display = useDisplay()

  return computed(() => {
    if (display.xs.value) return 'xs'
    if (display.sm.value) return 'sm'
    if (display.md.value) return 'md'
    if (display.lg.value) return 'lg'
    if (display.xl.value) return 'xl'
    return 'xxl'
  }) as Ref<Breakpoint>
}
