<template>
  <!-- Point d'entrée de l'application — orchestre tous les composants
       Le thème (clair/sombre) est propagé à tous les enfants via la prop isDark -->
  <div class="app" :class="{ 'app--light': !isDark }">
    <!-- Effets décoratifs de fond : grain et orbes néon pour l'ambiance rétro-futuriste -->
    <div class="app__grain" />
    <div class="app__orb app__orb--orange" />
    <div class="app__orb app__orb--green" />

    <!-- Conteneur principal de la calculatrice -->
    <div class="calc" :class="{ 'calc--light': !isDark }">
      <LayoutAppHeader :is-dark="isDark" @toggle-theme="toggleTheme" />

      <LayoutTabBar v-model="tab" :tabs="tabs" :is-dark="isDark" />

      <!-- Transition fade entre les onglets pour une navigation fluide -->
      <Transition name="fade" mode="out-in">
        <div :key="tab">
          <!-- L'écran et l'historique ne s'affichent que dans les modes calculatrice
               (pas dans le jeu ni dans "à propos") -->
          <CalculatorDisplay
            v-if="tab === 'standard' || tab === 'scientific'"
            :value="calc.formattedDisplay()"
            :history="calc.history.value"
            :is-dark="isDark"
            @copy="calc.copyResult"
          />
          <CalculatorHistory
            v-if="(tab === 'standard' || tab === 'scientific') && calc.calcHistory.value.length > 0"
            :entries="calc.calcHistory.value"
            :is-dark="isDark"
            @select="calc.loadFromHistory"
            @clear="calc.clearHistory"
          />

          <!-- Rendu conditionnel de l'onglet actif -->
          <CalculatorStandardPad v-if="tab === 'standard'" :is-dark="isDark" />
          <CalculatorScientificPad v-if="tab === 'scientific'" :is-dark="isDark" />
          <GameTab v-if="tab === 'game'" :is-dark="isDark" />
          <AboutTab v-if="tab === 'about'" :is-dark="isDark" />
        </div>
      </Transition>

      <LayoutAppFooter :is-dark="isDark" />
    </div>

    <!-- Toast global — positionné en fixed, en dehors du flux de la calculatrice -->
    <CalculatorToast :message="calc.toastMessage.value" :visible="calc.toastVisible.value" />
  </div>
</template>

<script setup lang="ts">
// Composable singleton de la calculatrice — partagé avec StandardPad, ScientificPad, etc.
const calc = useCalculator()
const { isDark, toggleTheme } = useTheme()

// Activation du support clavier physique en passant les actions de la calculatrice
useKeyboard({
  pressNumber: calc.pressNumber,
  pressOperator: calc.pressOperator,
  pressEquals: calc.pressEquals,
  pressClear: calc.pressClear,
  pressDelete: calc.pressDelete,
  pressPercent: calc.pressPercent,
  pressNegate: calc.pressNegate,
})

// Onglet actif — "standard" par défaut
const tab = ref('standard')

// Définition des onglets de navigation
const tabs = [
  { key: 'standard', label: 'Standard' },
  { key: 'scientific', label: 'Scientifique' },
  { key: 'game', label: 'Jeu' },
  { key: 'about', label: 'A propos' },
]
</script>

<style>
@import '~/assets/css/global.css';
</style>

<style scoped>
/* --- Transitions entre onglets --- */
.fade-enter-active { animation: fade-in 0.2s ease-out; }
.fade-leave-active { animation: fade-out 0.15s ease-in; }

@keyframes fade-in {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fade-out {
  from { opacity: 1; transform: translateY(0); }
  to { opacity: 0; transform: translateY(-6px); }
}

/* --- Layout principal — centrage vertical et horizontal --- */
.app {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 16px;
  position: relative;
  overflow: hidden;
  background: var(--dark-bg);
  transition: background 0.3s;
}

.app--light { background: var(--light-bg); }

/* Effet de grain (bruit) pour simuler une texture d'écran vintage */
.app__grain {
  position: fixed;
  inset: 0;
  pointer-events: none;
  opacity: 0.03;
  z-index: 0;
  background: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='4' height='4'><rect width='1' height='1' fill='white'/></svg>");
}

/* Orbes de lumière diffuse — purement décoratifs, renforcent l'ambiance néon */
.app__orb {
  position: fixed;
  width: 400px;
  height: 400px;
  border-radius: 50%;
  pointer-events: none;
}

.app__orb--orange {
  top: -100px;
  left: -100px;
  background: radial-gradient(circle, rgba(255, 159, 28, 0.024) 0%, transparent 70%);
}

.app__orb--green {
  bottom: -100px;
  right: -100px;
  background: radial-gradient(circle, rgba(46, 196, 182, 0.024) 0%, transparent 70%);
}

/* --- Conteneur de la calculatrice --- */
/* Largeur fixe de 380px avec ombre portée et lueur néon subtile */
.calc {
  width: 380px;
  max-width: 100%;
  background: var(--dark-panel);
  border-radius: 20px;
  padding: 20px;
  border: 1px solid var(--dark-border);
  position: relative;
  z-index: 1;
  box-shadow: 0 0 60px rgba(255, 159, 28, 0.024), 0 20px 60px rgba(0, 0, 0, 0.5);
  transition: background 0.3s, border-color 0.3s, box-shadow 0.3s;
}

.calc--light {
  background: var(--light-panel);
  border-color: var(--light-border);
  box-shadow: 0 0 60px rgba(255, 159, 28, 0.06), 0 20px 60px rgba(0, 0, 0, 0.1);
}

/* --- Responsive mobile --- */
@media (max-width: 420px) {
  .app {
    padding: 16px 8px;
    align-items: flex-start; /* Aligne en haut sur mobile pour maximiser l'espace */
  }

  .calc {
    width: 100%;
    border-radius: 16px;
    padding: 16px;
  }
}
</style>
