<template>
  <!-- Clavier du mode scientifique — combine les fonctions scientifiques (grille 5 colonnes)
       et un pavé numérique complet (grille 4 colonnes)
       Les fonctions scientifiques sont en haut pour un accès rapide avant de saisir un nombre -->
  <div>
    <!-- Touches scientifiques : trigonométrie, puissances, logarithmes, constantes -->
    <div class="sci-grid">
      <CalculatorSciKey label="sin" :is-dark="isDark" @press="() => calc.pressScientific('sin')" />
      <CalculatorSciKey label="cos" :is-dark="isDark" @press="() => calc.pressScientific('cos')" />
      <CalculatorSciKey label="tan" :is-dark="isDark" @press="() => calc.pressScientific('tan')" />
      <CalculatorSciKey label="x²" :is-dark="isDark" @press="() => calc.pressScientific('pow2')" />
      <CalculatorSciKey label="x³" :is-dark="isDark" @press="() => calc.pressScientific('pow3')" />
      <CalculatorSciKey label="√x" :is-dark="isDark" @press="() => calc.pressScientific('sqrt')" />
      <CalculatorSciKey label="log" :is-dark="isDark" @press="() => calc.pressScientific('log')" />
      <CalculatorSciKey label="ln" :is-dark="isDark" @press="() => calc.pressScientific('ln')" />
      <CalculatorSciKey label="1/x" :is-dark="isDark" @press="() => calc.pressScientific('inv')" />
      <CalculatorSciKey label="n!" :is-dark="isDark" @press="() => calc.pressScientific('fact')" />
      <CalculatorSciKey label="π" :is-dark="isDark" @press="() => calc.pressScientific('pi')" />
      <CalculatorSciKey label="e" :is-dark="isDark" @press="() => calc.pressScientific('e')" />
      <CalculatorSciKey label="|x|" :is-dark="isDark" @press="() => calc.pressScientific('abs')" />
      <CalculatorSciKey label="eˣ" :is-dark="isDark" @press="() => calc.pressScientific('exp')" />
      <CalculatorSciKey label="AC" :is-dark="isDark" @press="calc.pressClear" />
    </div>

    <!-- Pavé numérique — même disposition que le mode standard mais avec une police réduite
         pour compenser l'espace pris par les touches scientifiques au-dessus -->
    <div class="num-grid">
      <CalculatorKey label="7" :font-size="16" :is-dark="isDark" @press="() => calc.pressNumber('7')" />
      <CalculatorKey label="8" :font-size="16" :is-dark="isDark" @press="() => calc.pressNumber('8')" />
      <CalculatorKey label="9" :font-size="16" :is-dark="isDark" @press="() => calc.pressNumber('9')" />
      <CalculatorKey label="/" color="#ff9f1c" :font-size="16" :is-dark="isDark" @press="() => calc.pressOperator('/')" />
      <CalculatorKey label="4" :font-size="16" :is-dark="isDark" @press="() => calc.pressNumber('4')" />
      <CalculatorKey label="5" :font-size="16" :is-dark="isDark" @press="() => calc.pressNumber('5')" />
      <CalculatorKey label="6" :font-size="16" :is-dark="isDark" @press="() => calc.pressNumber('6')" />
      <CalculatorKey label="*" color="#ff9f1c" :font-size="16" :is-dark="isDark" @press="() => calc.pressOperator('*')" />
      <CalculatorKey label="1" :font-size="16" :is-dark="isDark" @press="() => calc.pressNumber('1')" />
      <CalculatorKey label="2" :font-size="16" :is-dark="isDark" @press="() => calc.pressNumber('2')" />
      <CalculatorKey label="3" :font-size="16" :is-dark="isDark" @press="() => calc.pressNumber('3')" />
      <CalculatorKey label="-" color="#ff9f1c" :font-size="16" :is-dark="isDark" @press="() => calc.pressOperator('-')" />
      <CalculatorKey label="0" :font-size="16" :span="2" :is-dark="isDark" @press="() => calc.pressNumber('0')" />
      <CalculatorKey label="." :font-size="16" :is-dark="isDark" @press="() => calc.pressNumber('.')" />
      <CalculatorKey label="+" color="#ff9f1c" :font-size="16" :is-dark="isDark" @press="() => calc.pressOperator('+')" />
      <CalculatorKey label="DEL" color="#e71d36" bg="#1c1215" :font-size="13" :is-dark="isDark" @press="calc.pressDelete" />
      <CalculatorKey label="%" color="#2ec4b6" :font-size="16" :is-dark="isDark" @press="calc.pressPercent" />
      <CalculatorKey label="+/-" :font-size="13" :is-dark="isDark" @press="calc.pressNegate" />
      <CalculatorKey label="=" color="#fff" bg="#ff9f1c" :font-size="16" :is-dark="isDark" @press="calc.pressEquals" />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ isDark: boolean }>()
const calc = useCalculator()
</script>

<style scoped>
/* Grille scientifique : 5 colonnes pour les 15 fonctions (3 lignes) */
.sci-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
  margin-bottom: 10px;
}

/* Grille numérique standard : 4 colonnes */
.num-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
}
</style>
