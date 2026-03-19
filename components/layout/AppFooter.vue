<template>
  <!-- Pied de page minimaliste — rappelle le contexte du challenge et la date -->
  <div class="footer" :class="{ 'footer--light': !isDark }">
    CHALLENGE 14-14-14 // JOUR 6 // MARS 2026
  </div>
</template>

<script setup lang="ts">
defineProps<{ isDark: boolean }>()
</script>

<style scoped>
/* Texte très discret en bas de la calculatrice — espacement en lettres pour un style technique */
.footer {
  text-align: center;
  margin-top: 16px;
  font-size: 9px;
  color: #333;
  font-family: var(--font-mono);
  letter-spacing: 1px;
}

.footer--light { color: #bbb; }
</style>
