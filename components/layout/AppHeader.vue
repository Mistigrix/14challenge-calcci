<template>
  <!-- En-tête de l'application — contient le logo, le toggle de thème et le numéro de version
       Le drapeau tricolore (orange/blanc/vert) rappelle les couleurs de la Côte d'Ivoire -->
  <div class="header">
    <div class="header__brand">
      <!-- Mini drapeau CI comme identité visuelle -->
      <div class="header__flag">
        <span class="header__flag-bar header__flag-bar--orange" />
        <span class="header__flag-bar header__flag-bar--white" />
        <span class="header__flag-bar header__flag-bar--green" />
      </div>
      <span class="header__title">Calc<span class="header__title--dim">CI</span></span>
    </div>
    <div class="header__right">
      <!-- Bouton de changement de thème avec icône contextuelle -->
      <button
        class="header__theme-btn"
        :class="{ 'header__theme-btn--light': !isDark }"
        :title="isDark ? 'Mode clair' : 'Mode sombre'"
        @click="$emit('toggle-theme')"
      >
        {{ isDark ? '☀️' : '🌙' }}
      </button>
      <span class="header__version" :class="{ 'header__version--light': !isDark }">v1.0</span>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ isDark: boolean }>()
defineEmits<{ 'toggle-theme': [] }>()
</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.header__brand {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* Drapeau CI miniature composé de 3 barres colorées */
.header__flag {
  display: flex;
  width: 20px;
  height: 3px;
  border-radius: 2px;
  overflow: hidden;
}

.header__flag-bar { flex: 1; }
.header__flag-bar--orange { background: var(--color-orange); }
.header__flag-bar--white { background: #fff; }
.header__flag-bar--green { background: var(--color-green); }

.header__title {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-orange);
  font-family: var(--font-mono);
  letter-spacing: -0.5px;
}

/* "CI" en gris pour un effet de contraste avec "Calc" en orange */
.header__title--dim { color: #666; }

.header__right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.header__theme-btn {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid var(--dark-key-hover);
  background: #1a1a1e;
  cursor: pointer;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s, transform 0.2s;
}

.header__theme-btn:hover { transform: scale(1.1); }

.header__theme-btn--light {
  background: #e0e0e5;
  border-color: #c0c0c5;
}

/* Badge de version discret */
.header__version {
  font-size: 9px;
  padding: 2px 8px;
  border-radius: 4px;
  background: #1a1a1e;
  border: 1px solid #222;
  color: var(--dark-text-dim);
  font-family: var(--font-mono);
}

.header__version--light {
  background: #e0e0e5;
  border-color: #c0c0c5;
  color: var(--light-text-dim);
}
</style>
