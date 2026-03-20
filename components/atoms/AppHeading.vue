<template>
  <component 
    :is="tag" 
    :class="['app-heading', size]"
  >
    <slot />
  </component>
</template>

<script setup>
defineProps({
  tag: { type: String, default: 'h1' },
  size: { type: String, default: 'lg' } 
  })
</script>

<style scoped>
.app-heading {
  font-family: 'Raleway', sans-serif;
  text-transform: uppercase;
  text-align: center;
  color: #1a1a1a;
  margin: 0;
  letter-spacing: 6px; 
  font-weight: 300; 
}

.lg {
  font-size: 2.2rem;
  padding-bottom: 0.5rem;
  line-height: 1.4;
}

.md {
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: 2px;
}

@media (max-width: 768px) {
  .lg { font-size: 1.8rem; letter-spacing: 4px; }
}
</style>