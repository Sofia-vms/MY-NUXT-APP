<template>
  <component 
    :is="tag" 
    :class="['app-text', variant, size]"
  >
    <slot />
  </component>
</template>

<script setup>
defineProps({
  // 'p', 'span', 'div', etc.
  tag: {
    type: String,
    default: 'p'
  },
  // 'default', 'muted' (gris), 'success' (vert), 'error' (rouge)
  variant: {
    type: String,
    default: 'default'
  },
  // 'sm' (petit), 'md' (moyen), 'lg' (grand)
  size: {
    type: String,
    default: 'md'
  }
})
</script>

<style scoped>
.app-text {
  font-family: 'Raleway', sans-serif;
  line-height: 1.6;
  margin: 0;
}

.sm { font-size: 0.85rem; }
.md { font-size: 1rem; }
.lg { font-size: 1.2rem; }

.default { color: #1a1a1a; }
.muted { color: #666; }
.success { color: #1a7f37; }
.error { color: #d93025; }

.bold { font-weight: 600; }
</style>