<template>
  <!-- Panneau d'historique des calculs -->
  <div class="history" :class="{ 'history--light': !isDark }">
    <div class="history__header">
      <p class="history__title">Historique</p>
      <button v-if="entries.length > 0" class="history__clear" @click="$emit('clear')">
        Effacer
      </button>
    </div>
    <div v-if="entries.length === 0" class="history__empty">
      Aucun calcul
    </div>
    <div
      v-for="(entry, i) in entries"
      :key="i"
      class="history__entry"
      @click="$emit('select', entry)"
    >
      {{ entry }}
    </div>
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
</script>

<style scoped>
.history {
  max-height: 200px;
  overflow-y: auto;
  margin-bottom: 12px;
  border-radius: 10px;
  border: 1px solid #1e1e22;
  background: #111114;
  padding: 12px;
}

.history--light {
  background: #f0f0f2;
  border-color: #d0d0d5;
}

.history__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.history__title {
  font-size: 10px;
  color: #555;
  margin: 0;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: 1.5px;
}

.history__clear {
  font-size: 10px;
  color: #e71d36;
  background: none;
  border: none;
  cursor: pointer;
  font-family: 'JetBrains Mono', monospace;
  padding: 2px 6px;
  border-radius: 4px;
  transition: background 0.2s;
}

.history__clear:hover {
  background: rgba(231, 29, 54, 0.1);
}

.history__empty {
  font-size: 11px;
  color: #444;
  font-family: 'JetBrains Mono', monospace;
  text-align: center;
  padding: 8px 0;
}

.history--light .history__empty { color: #aaa; }

.history__entry {
  font-size: 12px;
  color: #888;
  font-family: 'JetBrains Mono', monospace;
  padding: 6px 8px;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
  margin-bottom: 2px;
}

.history__entry:hover {
  background: #1e1e22;
  color: #ff9f1c;
}

.history--light .history__entry { color: #666; }
.history--light .history__entry:hover {
  background: #e0e0e5;
  color: #e68a00;
}
</style>
