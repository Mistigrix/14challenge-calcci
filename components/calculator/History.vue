<template>
  <!-- Historique compact et dépliable -->
  <div class="history" :class="{ 'history--light': !isDark }">
    <!-- Bouton toggle -->
    <button class="history__toggle" :class="{ 'history__toggle--light': !isDark }" @click="isOpen = !isOpen">
      <span class="history__toggle-left">
        <span class="history__toggle-icon" :class="{ 'history__toggle-icon--open': isOpen }">&#9654;</span>
        <span class="history__toggle-label">Historique</span>
        <span class="history__badge">{{ entries.length }}</span>
      </span>
      <button
        v-if="entries.length > 0 && isOpen"
        class="history__clear"
        :class="{ 'history__clear--light': !isDark }"
        @click.stop="$emit('clear')"
      >
        Effacer
      </button>
    </button>

    <!-- Liste dépliable -->
    <Transition name="slide">
      <div v-if="isOpen" class="history__list">
        <div
          v-for="(entry, i) in entries"
          :key="i"
          class="history__entry"
          :class="{ 'history__entry--light': !isDark }"
          @click="$emit('select', entry)"
        >
          <span class="history__expression">{{ getExpression(entry) }}</span>
          <span class="history__result" :class="{ 'history__result--light': !isDark }">{{ getResult(entry) }}</span>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  entries: string[]
  isDark: boolean
}>()

defineEmits<{
  select: [entry: string]
  clear: []
}>()

const isOpen = ref(false)

// Séparer l'expression et le résultat ("5 + 3 = 8" → "5 + 3" et "8")
function getExpression(entry: string): string {
  const parts = entry.split(' = ')
  return parts[0] || entry
}

function getResult(entry: string): string {
  const parts = entry.split(' = ')
  return parts.length > 1 ? `= ${parts[1]}` : ''
}
</script>

<style scoped>
.history {
  margin-bottom: 12px;
}

/* Bouton toggle */
.history__toggle {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid var(--dark-border);
  background: var(--dark-display);
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;
}

.history__toggle--light {
  background: var(--light-display);
  border-color: var(--light-border);
}

.history__toggle:hover {
  border-color: var(--dark-key-hover);
}

.history__toggle-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.history__toggle-icon {
  font-size: 8px;
  color: var(--dark-text-dim);
  transition: transform 0.2s;
  display: inline-block;
}

.history__toggle-icon--open {
  transform: rotate(90deg);
}

.history__toggle-label {
  font-size: 11px;
  color: var(--dark-text-dim);
  font-family: var(--font-mono);
  font-weight: 500;
}

.history__badge {
  font-size: 9px;
  font-weight: 700;
  color: var(--color-orange);
  background: rgba(255, 159, 28, 0.12);
  padding: 1px 6px;
  border-radius: 10px;
  font-family: var(--font-mono);
}

/* Bouton effacer */
.history__clear {
  font-size: 9px;
  color: var(--color-red);
  background: rgba(231, 29, 54, 0.08);
  border: none;
  cursor: pointer;
  font-family: var(--font-mono);
  padding: 3px 8px;
  border-radius: 4px;
  font-weight: 600;
  transition: background 0.2s;
}

.history__clear:hover {
  background: rgba(231, 29, 54, 0.18);
}

.history__clear--light {
  background: rgba(231, 29, 54, 0.06);
}

/* Liste */
.history__list {
  margin-top: 6px;
  max-height: 160px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-right: 2px;
}

/* Scrollbar custom */
.history__list::-webkit-scrollbar {
  width: 3px;
}

.history__list::-webkit-scrollbar-track {
  background: transparent;
}

.history__list::-webkit-scrollbar-thumb {
  background: var(--dark-key-hover);
  border-radius: 3px;
}

/* Entrée d'historique */
.history__entry {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  border-radius: 6px;
  background: var(--dark-display);
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.15s;
  -webkit-tap-highlight-color: transparent;
}

.history__entry:hover {
  border-color: var(--color-orange);
  background: rgba(255, 159, 28, 0.04);
}

.history__entry:active {
  transform: scale(0.98);
}

.history__entry--light {
  background: var(--light-display);
}

.history__entry--light:hover {
  background: rgba(255, 159, 28, 0.06);
}

.history__expression {
  font-size: 11px;
  color: #777;
  font-family: var(--font-mono);
  font-weight: 400;
}

.history__result {
  font-size: 13px;
  color: var(--color-orange);
  font-family: var(--font-mono);
  font-weight: 600;
}

.history__result--light {
  color: #d48600;
}

/* Animation d'ouverture/fermeture */
.slide-enter-active {
  animation: slide-down 0.2s ease-out;
}

.slide-leave-active {
  animation: slide-up 0.15s ease-in;
}

@keyframes slide-down {
  from { opacity: 0; max-height: 0; transform: translateY(-4px); }
  to { opacity: 1; max-height: 160px; transform: translateY(0); }
}

@keyframes slide-up {
  from { opacity: 1; max-height: 160px; transform: translateY(0); }
  to { opacity: 0; max-height: 0; transform: translateY(-4px); }
}
</style>
