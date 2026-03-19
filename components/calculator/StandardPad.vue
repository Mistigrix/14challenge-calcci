<template>
  <!-- Clavier du mode standard — grille 4x5
       Disposition classique : fonctions en haut, chiffres au centre, opérateurs à droite
       Les couleurs différencient les types de touches :
       - Rouge : AC et DEL (actions destructives)
       - Vert : pourcentage (fonction secondaire)
       - Orange : opérateurs et touche égal
       - Gris : chiffres -->
  <div class="grid">
    <CalculatorKey label="AC" color="#e71d36" bg="#1c1215" :is-dark="isDark" @press="calc.pressClear" />
    <CalculatorKey label="DEL" color="#e71d36" bg="#1c1215" :font-size="14" :is-dark="isDark" @press="calc.pressDelete" />
    <CalculatorKey label="%" color="#2ec4b6" :is-dark="isDark" @press="calc.pressPercent" />
    <CalculatorKey label="/" color="#ff9f1c" :is-dark="isDark" @press="() => calc.pressOperator('/')" />

    <CalculatorKey label="7" :is-dark="isDark" @press="() => calc.pressNumber('7')" />
    <CalculatorKey label="8" :is-dark="isDark" @press="() => calc.pressNumber('8')" />
    <CalculatorKey label="9" :is-dark="isDark" @press="() => calc.pressNumber('9')" />
    <CalculatorKey label="*" color="#ff9f1c" :is-dark="isDark" @press="() => calc.pressOperator('*')" />

    <CalculatorKey label="4" :is-dark="isDark" @press="() => calc.pressNumber('4')" />
    <CalculatorKey label="5" :is-dark="isDark" @press="() => calc.pressNumber('5')" />
    <CalculatorKey label="6" :is-dark="isDark" @press="() => calc.pressNumber('6')" />
    <CalculatorKey label="-" color="#ff9f1c" :is-dark="isDark" @press="() => calc.pressOperator('-')" />

    <CalculatorKey label="1" :is-dark="isDark" @press="() => calc.pressNumber('1')" />
    <CalculatorKey label="2" :is-dark="isDark" @press="() => calc.pressNumber('2')" />
    <CalculatorKey label="3" :is-dark="isDark" @press="() => calc.pressNumber('3')" />
    <CalculatorKey label="+" color="#ff9f1c" :is-dark="isDark" @press="() => calc.pressOperator('+')" />

    <CalculatorKey label="+/-" :font-size="14" :is-dark="isDark" @press="calc.pressNegate" />
    <CalculatorKey label="0" :is-dark="isDark" @press="() => calc.pressNumber('0')" />
    <CalculatorKey label="." :is-dark="isDark" @press="() => calc.pressNumber('.')" />
    <CalculatorKey label="=" color="#fff" bg="#ff9f1c" :is-dark="isDark" @press="calc.pressEquals" />
  </div>
</template>

<script setup lang="ts">
defineProps<{ isDark: boolean }>()

// Le composable useCalculator retourne le même état singleton partagé avec Display et History
const calc = useCalculator()
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
</style>
