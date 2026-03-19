<template>
  <!-- Bouton scientifique — variante plus compacte du Key standard
       Utilise la couleur verte (accent secondaire CI) pour se distinguer des touches numériques -->
  <button
    class="sci-key"
    :class="{ 'sci-key--light': !isDark }"
    @mousedown="onPress"
    @mouseup="onRelease"
    @mouseleave="onRelease"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onRelease"
    @click="$emit('press')"
  >
    <span class="sci-key__label">{{ label }}</span>
    <span v-if="rippleActive" class="sci-key__ripple" :style="rippleStyle" />
  </button>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  label: string
  isDark?: boolean
}>(), {
  isDark: true,
})

defineEmits<{
  press: []
}>()

// Même logique de ripple que Key.vue mais avec une taille et couleur adaptées
const rippleActive = ref(false)
const rippleStyle = ref({})

function triggerRipple(x: number, y: number) {
  rippleStyle.value = { left: x + 'px', top: y + 'px' }
  rippleActive.value = true
  setTimeout(() => { rippleActive.value = false }, 400)
}

// Effet d'enfoncement légèrement plus prononcé (0.93 vs 0.94) car les touches sont plus petites
function onPress(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement
  el.style.transform = 'scale(0.93)'
  const rect = el.getBoundingClientRect()
  triggerRipple(e.clientX - rect.left, e.clientY - rect.top)
}

function onTouchStart(e: TouchEvent) {
  const el = e.currentTarget as HTMLElement
  el.style.transform = 'scale(0.93)'
  const touch = e.touches[0]
  const rect = el.getBoundingClientRect()
  triggerRipple(touch.clientX - rect.left, touch.clientY - rect.top)
}

function onRelease(e: Event) {
  const el = e.currentTarget as HTMLElement
  el.style.transform = 'scale(1)'
}
</script>

<style scoped>
/* Style compact pour les fonctions scientifiques — police plus petite, padding réduit */
.sci-key {
  padding: 8px 4px;
  border-radius: 6px;
  border: 1px solid #2a2a30;
  background: #1a1a1e;
  cursor: pointer;
  font-size: 12px;
  font-weight: 500;
  color: #2ec4b6; /* Vert CI — distingue visuellement les touches scientifiques */
  font-family: 'JetBrains Mono', monospace;
  transition: all 0.1s;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
}

.sci-key--light {
  background: #e8e8ec;
  border-color: #d0d0d5;
  color: #0e8a7e;
}

.sci-key__label {
  position: relative;
  z-index: 1;
}

/* Ripple en vert pour rester cohérent avec la couleur des touches scientifiques */
.sci-key__ripple {
  position: absolute;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: rgba(46, 196, 182, 0.2);
  transform: translate(-50%, -50%) scale(0);
  animation: sci-ripple 0.4s ease-out forwards;
  pointer-events: none;
}

@keyframes sci-ripple {
  to {
    transform: translate(-50%, -50%) scale(3);
    opacity: 0;
  }
}
</style>
