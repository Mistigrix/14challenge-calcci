<template>
  <!-- Barre d'onglets de navigation — utilise v-model pour synchroniser l'onglet actif avec le parent
       Chaque onglet prend la même largeur (flex: 1) pour un rendu équilibré -->
  <div class="tabs" :class="{ 'tabs--light': !isDark }">
    <button
      v-for="t in tabs"
      :key="t.key"
      class="tabs__btn"
      :class="{
        'tabs__btn--active': modelValue === t.key,
        'tabs__btn--light': !isDark,
        'tabs__btn--active-light': modelValue === t.key && !isDark,
      }"
      @click="$emit('update:modelValue', t.key)"
    >
      {{ t.label }}
    </button>
  </div>
</template>

<script setup lang="ts">
// Le pattern v-model est géré via modelValue + emit('update:modelValue')
defineProps<{
  modelValue: string
  tabs: { key: string; label: string }[]
  isDark: boolean
}>()

defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<style scoped>
/* Conteneur des onglets avec fond arrondi façon "pill" */
.tabs {
  display: flex;
  background: var(--dark-display);
  border-radius: 8px;
  padding: 3px;
  margin-bottom: 16px;
  transition: background 0.3s;
}

.tabs--light { background: #e0e0e5; }

.tabs__btn {
  flex: 1;
  padding: 8px 0;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  background: transparent;
  color: var(--dark-text-dim);
  font-size: 11px;
  font-weight: 400;
  font-family: var(--font-mono);
  transition: all 0.2s;
}

/* L'onglet actif a un fond distinct et le texte en orange */
.tabs__btn--active {
  background: var(--dark-key);
  color: var(--color-orange);
  font-weight: 600;
}

.tabs__btn--light { color: var(--light-text-dim); }

.tabs__btn--active-light {
  background: #fff;
  color: #e68a00;
}
</style>
