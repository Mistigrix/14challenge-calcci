<template>
  <!-- Notification toast — apparaît brièvement en bas de l'écran
       Utilisé pour confirmer la copie dans le presse-papier et autres retours visuels -->
  <Transition name="toast">
    <div v-if="visible" class="toast">
      {{ message }}
    </div>
  </Transition>
</template>

<script setup lang="ts">
// Composant purement contrôlé par le parent via les props (pas d'état interne)
defineProps<{
  message: string
  visible: boolean
}>()
</script>

<style scoped>
/* Position fixe centrée en bas — z-index élevé pour rester au-dessus de tout */
.toast {
  position: fixed;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  background: #ff9f1c;
  color: #000;
  padding: 8px 20px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  font-family: 'JetBrains Mono', monospace;
  z-index: 100;
  box-shadow: 0 4px 20px rgba(255, 159, 28, 0.3);
}

/* Animations d'entrée/sortie — glissement vertical avec fade */
.toast-enter-active { animation: toast-in 0.25s ease-out; }
.toast-leave-active { animation: toast-out 0.2s ease-in; }

@keyframes toast-in {
  from { opacity: 0; transform: translateX(-50%) translateY(10px); }
  to { opacity: 1; transform: translateX(-50%) translateY(0); }
}

@keyframes toast-out {
  from { opacity: 1; transform: translateX(-50%) translateY(0); }
  to { opacity: 0; transform: translateX(-50%) translateY(10px); }
}
</style>
