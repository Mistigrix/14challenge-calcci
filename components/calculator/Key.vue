<template>
  <!-- Bouton de la calculatrice avec effet ripple + support tactile -->
  <button
    class="key"
    :class="{ 'key--wide': span === 2, 'key--light': !isDark }"
    :style="{ color, background: bg, fontSize: fontSize + 'px' }"
    @mousedown="onPress"
    @mouseup="onRelease"
    @mouseleave="onRelease"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onRelease"
    @click="$emit('press')"
  >
    <span class="key__label">{{ label }}</span>
    <span v-if="rippleActive" class="key__ripple" :style="rippleStyle" />
  </button>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  label: string
  color?: string
  bg?: string
  fontSize?: number
  span?: number
  isDark?: boolean
}>(), {
  color: '#DDD',
  bg: '#1e1e22',
  fontSize: 18,
  span: 1,
  isDark: true,
})

defineEmits<{
  press: []
}>()

const rippleActive = ref(false)
const rippleStyle = ref({})

function triggerRipple(x: number, y: number) {
  rippleStyle.value = { left: x + 'px', top: y + 'px' }
  rippleActive.value = true
  setTimeout(() => { rippleActive.value = false }, 400)
}

function onPress(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement
  el.style.transform = 'scale(0.94)'
  const rect = el.getBoundingClientRect()
  triggerRipple(e.clientX - rect.left, e.clientY - rect.top)
}

function onTouchStart(e: TouchEvent) {
  const el = e.currentTarget as HTMLElement
  el.style.transform = 'scale(0.94)'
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
.key {
  padding: 0;
  height: 56px;
  border-radius: 8px;
  border: 1px solid #2a2a30;
  cursor: pointer;
  font-weight: 600;
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
  transition: all 0.1s;
  display: flex;
  align-items: center;
  justify-content: center;
  letter-spacing: 0.5px;
  position: relative;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
}

.key--wide { grid-column: span 2; }
.key--light { border-color: #d0d0d5; }

.key__label {
  position: relative;
  z-index: 1;
}

.key__ripple {
  position: absolute;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.15);
  transform: translate(-50%, -50%) scale(0);
  animation: ripple 0.4s ease-out forwards;
  pointer-events: none;
}

@keyframes ripple {
  to {
    transform: translate(-50%, -50%) scale(3);
    opacity: 0;
  }
}
</style>
