<template>
  <!-- Écran d'affichage — clic pour copier le résultat -->
  <div class="display" :class="{ 'display--light': !isDark }" @click="$emit('copy')">
    <div class="display__scanline" />
    <div class="display__glow" />
    <p class="display__history">{{ history }}</p>
    <p class="display__value" :class="displaySizeClass">{{ value }}</p>
    <span class="display__hint">clic pour copier</span>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  value: string
  history: string
  isDark: boolean
}>()

defineEmits<{
  copy: []
}>()

// Adapter la taille du texte selon la longueur
const displaySizeClass = computed(() => {
  if (props.value.length > 12) return 'display__value--small'
  if (props.value.length > 8) return 'display__value--medium'
  return ''
})
</script>

<style scoped>
.display {
  background: #111114;
  border-radius: 12px;
  padding: 20px 24px;
  margin-bottom: 16px;
  border: 1px solid #1e1e22;
  position: relative;
  overflow: hidden;
  cursor: pointer;
  transition: background 0.3s, border-color 0.3s;
}

.display--light {
  background: #f0f0f2;
  border-color: #d0d0d5;
}

.display:hover .display__hint {
  opacity: 1;
}

.display__scanline {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(255, 255, 255, 0.01) 2px,
    rgba(255, 255, 255, 0.01) 4px
  );
}

.display__glow {
  position: absolute;
  top: -20px;
  right: -20px;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 159, 28, 0.03) 0%, transparent 70%);
  pointer-events: none;
}

.display__history {
  font-size: 12px;
  color: #555;
  margin: 0 0 8px;
  font-family: 'JetBrains Mono', monospace;
  text-align: right;
  min-height: 16px;
}

.display__value {
  font-size: 44px;
  font-weight: 300;
  color: #ff9f1c;
  margin: 0;
  font-family: 'JetBrains Mono', monospace;
  text-align: right;
  letter-spacing: -1px;
  transition: font-size 0.2s;
  text-shadow: 0 0 20px rgba(255, 159, 28, 0.19);
}

.display__value--medium { font-size: 36px; }
.display__value--small { font-size: 28px; }

.display__hint {
  position: absolute;
  bottom: 6px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 9px;
  color: #444;
  font-family: 'JetBrains Mono', monospace;
  opacity: 0;
  transition: opacity 0.2s;
  pointer-events: none;
}

.display--light .display__history { color: #999; }
.display--light .display__hint { color: #aaa; }
</style>
