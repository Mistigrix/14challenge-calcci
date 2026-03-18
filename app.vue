<template>
  <div class="app" :class="{ 'app--light': !isDark }">
    <!-- Effets de fond -->
    <div class="app__grain" />
    <div class="app__orb app__orb--orange" />
    <div class="app__orb app__orb--green" />

    <!-- Corps de la calculatrice -->
    <div class="calc" :class="{ 'calc--light': !isDark }">
      <LayoutAppHeader :is-dark="isDark" @toggle-theme="toggleTheme" />

      <LayoutTabBar v-model="tab" :tabs="tabs" :is-dark="isDark" />

      <!-- Contenu avec transition -->
      <Transition name="fade" mode="out-in">
        <div :key="tab">
          <!-- Écran + historique (uniquement modes calcul) -->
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

          <!-- Onglets -->
          <CalculatorStandardPad v-if="tab === 'standard'" :is-dark="isDark" />
          <CalculatorScientificPad v-if="tab === 'scientific'" :is-dark="isDark" />
          <GameTab v-if="tab === 'game'" :is-dark="isDark" />
          <AboutTab v-if="tab === 'about'" :is-dark="isDark" />
        </div>
      </Transition>

      <LayoutAppFooter :is-dark="isDark" />
    </div>

    <!-- Toast -->
    <CalculatorToast :message="calc.toastMessage.value" :visible="calc.toastVisible.value" />
  </div>
</template>

<script setup lang="ts">
const calc = useCalculator()
const { isDark, toggleTheme } = useTheme()

// Support clavier
useKeyboard({
  pressNumber: calc.pressNumber,
  pressOperator: calc.pressOperator,
  pressEquals: calc.pressEquals,
  pressClear: calc.pressClear,
  pressDelete: calc.pressDelete,
  pressPercent: calc.pressPercent,
  pressNegate: calc.pressNegate,
})

const tab = ref('standard')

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
/* Transitions d'onglets */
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

/* Layout principal */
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

.app__grain {
  position: fixed;
  inset: 0;
  pointer-events: none;
  opacity: 0.03;
  z-index: 0;
  background: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='4' height='4'><rect width='1' height='1' fill='white'/></svg>");
}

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

/* Calculatrice */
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

/* Responsive */
@media (max-width: 420px) {
  .app {
    padding: 16px 8px;
    align-items: flex-start;
  }

  .calc {
    width: 100%;
    border-radius: 16px;
    padding: 16px;
  }
}
</style>
