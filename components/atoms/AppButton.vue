<template>
  <button 
    :class="['app-button', variant, { 'is-full': full }]"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>

<script setup>
defineProps({
  variant: { 
    type: String, 
    default: 'black' 
  },
  full: { 
    type: Boolean, 
    default: false 
  }
})

defineEmits(['click'])
</script>

<style scoped>

.app-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 15px 30px;
  font-family: 'Raleway', sans-serif;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.3s ease;
  border-radius: 4px; /* Tes bords arrondis de base */
  border: none;
}


.app-button.black {
  background-color: #262626;
  color: #ffffff;
}

.app-button.black:hover {
  background-color: #000000;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}


.app-button.light-gray {
  background-color: #f0f0f0;
  color: #666666;
}

.app-button.light-gray:hover {
  background-color: #e0e0e0;
}

.app-button.is-full {
  width: 100%;
}

.app-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}
</style>