<template>
  <!-- Onglet Jeu Speed Math -->
  <div class="game">
    <!-- Écran de démarrage -->
    <div v-if="!game.isPlaying.value && game.totalAnswered.value === 0" class="game__start">
      <div class="game__icon">🧮</div>
      <h3 class="game__title">Speed Math</h3>
      <p class="game__desc">Résous le plus de calculs possible avant la fin du temps !</p>

      <div class="game__diff">
        <button
          v-for="d in difficulties"
          :key="d.key"
          class="game__diff-btn"
          :class="{
            'game__diff-btn--active': game.difficulty.value === d.key,
            'game__diff-btn--light': !isDark,
          }"
          @click="game.setDifficulty(d.key)"
        >
          <span class="game__diff-emoji">{{ d.emoji }}</span>
          <span class="game__diff-label" :class="{ 'game__diff-label--light': !isDark }">{{ d.label }}</span>
          <span class="game__diff-time">{{ d.time }}s</span>
        </button>
      </div>

      <button class="game__play-btn" @click="game.startGame()">Jouer</button>
    </div>

    <!-- En jeu -->
    <div v-if="game.isPlaying.value" class="game__playing">
      <!-- Barre de stats -->
      <div class="game__stats" :class="{ 'game__stats--light': !isDark }">
        <div class="game__stat">
          <span class="game__stat-label">Score</span>
          <span class="game__stat-value game__stat-value--orange">{{ game.score.value }}</span>
        </div>
        <div class="game__stat">
          <span class="game__stat-label">Temps</span>
          <span class="game__stat-value" :class="{ 'game__stat-value--red': game.timeLeft.value <= 10 }">
            {{ game.timeLeft.value }}s
          </span>
        </div>
        <div class="game__stat">
          <span class="game__stat-label">Vies</span>
          <span class="game__stat-value">{{ '❤️'.repeat(game.lives.value) }}{{ '🖤'.repeat(3 - game.lives.value) }}</span>
        </div>
      </div>

      <!-- Streak -->
      <div v-if="game.streak.value >= 3" class="game__streak">
        🔥 Série de {{ game.streak.value }} !
      </div>

      <!-- Problème -->
      <div
        class="game__problem"
        :class="{
          'game__problem--correct': game.feedback.value === 'correct',
          'game__problem--wrong': game.feedback.value === 'wrong',
          'game__problem--light': !isDark,
        }"
      >
        <p class="game__question">{{ game.currentProblem.value?.question }}</p>
        <p class="game__answer-display" :class="{ 'game__answer-display--light': !isDark }">
          {{ game.userAnswer.value || '?' }}
        </p>
      </div>

      <!-- Clavier du jeu -->
      <div class="grid">
        <CalculatorKey label="7" :is-dark="isDark" @press="() => game.inputDigit('7')" />
        <CalculatorKey label="8" :is-dark="isDark" @press="() => game.inputDigit('8')" />
        <CalculatorKey label="9" :is-dark="isDark" @press="() => game.inputDigit('9')" />
        <CalculatorKey label="DEL" color="#e71d36" bg="#1c1215" :font-size="14" :is-dark="isDark" @press="() => game.inputDigit('DEL')" />
        <CalculatorKey label="4" :is-dark="isDark" @press="() => game.inputDigit('4')" />
        <CalculatorKey label="5" :is-dark="isDark" @press="() => game.inputDigit('5')" />
        <CalculatorKey label="6" :is-dark="isDark" @press="() => game.inputDigit('6')" />
        <CalculatorKey label="-" color="#ff9f1c" :is-dark="isDark" @press="() => game.inputDigit('-')" />
        <CalculatorKey label="1" :is-dark="isDark" @press="() => game.inputDigit('1')" />
        <CalculatorKey label="2" :is-dark="isDark" @press="() => game.inputDigit('2')" />
        <CalculatorKey label="3" :is-dark="isDark" @press="() => game.inputDigit('3')" />
        <CalculatorKey label="." :is-dark="isDark" @press="() => game.inputDigit('.')" />
        <CalculatorKey label="0" :span="2" :is-dark="isDark" @press="() => game.inputDigit('0')" />
        <CalculatorKey label="=" color="#fff" bg="#ff9f1c" :span="2" :is-dark="isDark" @press="() => game.submitAnswer()" />
      </div>
    </div>

    <!-- Écran de fin -->
    <div v-if="!game.isPlaying.value && game.totalAnswered.value > 0" class="game__over">
      <div class="game__icon">{{ game.score.value >= game.bestScore.value ? '🏆' : '🎯' }}</div>
      <h3 class="game__title">Partie terminée !</h3>

      <div class="game__results" :class="{ 'game__results--light': !isDark }">
        <div class="game__result-row">
          <span>Score</span>
          <span class="game__result-val game__result-val--orange">{{ game.score.value }}</span>
        </div>
        <div class="game__result-row" :class="{ 'game__result-row--light': !isDark }">
          <span>Meilleur score</span>
          <span class="game__result-val game__result-val--green">{{ game.bestScore.value }}</span>
        </div>
        <div class="game__result-row" :class="{ 'game__result-row--light': !isDark }">
          <span>Bonnes réponses</span>
          <span class="game__result-val">{{ game.correctAnswered.value }} / {{ game.totalAnswered.value }}</span>
        </div>
        <div class="game__result-row" :class="{ 'game__result-row--light': !isDark }">
          <span>Meilleure série</span>
          <span class="game__result-val">🔥 {{ game.bestStreak.value }}</span>
        </div>
      </div>

      <button class="game__play-btn" @click="game.startGame()">Rejouer</button>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ isDark: boolean }>()

const game = useGame()

const difficulties = [
  { key: 'facile' as const, label: 'Facile', emoji: '😊', time: 60 },
  { key: 'moyen' as const, label: 'Moyen', emoji: '🤔', time: 45 },
  { key: 'difficile' as const, label: 'Difficile', emoji: '🔥', time: 30 },
]
</script>

<style scoped>
.game { padding: 8px 0; }

.game__start,
.game__over {
  text-align: center;
  padding: 16px 0;
}

.game__icon { font-size: 48px; margin-bottom: 12px; }

.game__title {
  font-size: 20px;
  font-weight: 700;
  color: var(--color-orange);
  margin: 0 0 8px;
  font-family: var(--font-mono);
}

.game__desc {
  font-size: 12px;
  color: #888;
  margin: 0 0 20px;
  font-family: var(--font-sans);
  line-height: 1.6;
}

.game__diff {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
}

.game__diff-btn {
  flex: 1;
  padding: 10px 6px;
  border-radius: 8px;
  border: 1px solid var(--dark-key-hover);
  background: #1a1a1e;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  transition: all 0.2s;
}

.game__diff-btn--active {
  border-color: var(--color-orange);
  background: rgba(255, 159, 28, 0.1);
}

.game__diff-btn--light {
  background: #e8e8ec;
  border-color: var(--light-border);
}

.game__diff-emoji { font-size: 20px; }

.game__diff-label {
  font-size: 11px;
  font-weight: 600;
  color: #ccc;
  font-family: var(--font-mono);
}

.game__diff-label--light { color: #555; }

.game__diff-time {
  font-size: 9px;
  color: var(--dark-text-dim);
  font-family: var(--font-mono);
}

.game__play-btn {
  padding: 12px 40px;
  border-radius: 10px;
  border: none;
  background: var(--color-orange);
  color: #000;
  font-size: 14px;
  font-weight: 700;
  font-family: var(--font-mono);
  cursor: pointer;
  transition: transform 0.15s, box-shadow 0.15s;
  box-shadow: 0 4px 20px rgba(255, 159, 28, 0.3);
}

.game__play-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 30px rgba(255, 159, 28, 0.4);
}

.game__stats {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  padding: 10px 12px;
  background: var(--dark-display);
  border-radius: 10px;
  border: 1px solid var(--dark-border);
}

.game__stats--light {
  background: var(--light-display);
  border-color: var(--light-border);
}

.game__stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.game__stat-label {
  font-size: 9px;
  color: var(--dark-text-dim);
  font-family: var(--font-mono);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.game__stat-value {
  font-size: 16px;
  font-weight: 700;
  color: #ddd;
  font-family: var(--font-mono);
}

.game__stat-value--orange { color: var(--color-orange); }
.game__stat-value--red { color: var(--color-red); animation: pulse 0.5s infinite; }

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.game__streak {
  text-align: center;
  font-size: 13px;
  font-weight: 600;
  color: var(--color-orange);
  font-family: var(--font-mono);
  margin-bottom: 10px;
  animation: streak-pop 0.3s ease-out;
}

@keyframes streak-pop {
  from { transform: scale(1.3); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.game__problem {
  background: var(--dark-display);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 12px;
  border: 2px solid var(--dark-border);
  text-align: center;
  transition: border-color 0.2s, background 0.2s;
}

.game__problem--light {
  background: var(--light-display);
  border-color: var(--light-border);
}

.game__problem--correct {
  border-color: var(--color-green);
  background: rgba(46, 196, 182, 0.05);
}

.game__problem--wrong {
  border-color: var(--color-red);
  background: rgba(231, 29, 54, 0.05);
  animation: shake 0.3s ease-out;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-6px); }
  75% { transform: translateX(6px); }
}

.game__question {
  font-size: 28px;
  font-weight: 300;
  color: var(--color-orange);
  margin: 0 0 8px;
  font-family: var(--font-mono);
  text-shadow: 0 0 20px rgba(255, 159, 28, 0.19);
}

.game__answer-display {
  font-size: 36px;
  font-weight: 600;
  color: #ddd;
  margin: 0;
  font-family: var(--font-mono);
  min-height: 44px;
}

.game__answer-display--light { color: #333; }

.game__results {
  background: var(--dark-display);
  border-radius: 10px;
  border: 1px solid var(--dark-border);
  padding: 16px;
  margin: 16px 0 20px;
  text-align: left;
}

.game__results--light {
  background: var(--light-display);
  border-color: var(--light-border);
}

.game__result-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 0;
  font-size: 12px;
  color: #888;
  font-family: var(--font-mono);
}

.game__result-row + .game__result-row {
  border-top: 1px solid var(--dark-border);
}

.game__result-row--light + .game__result-row--light {
  border-top-color: var(--light-border);
}

.game__result-val {
  font-weight: 700;
  color: #ddd;
}

.game__result-val--orange { color: var(--color-orange); }
.game__result-val--green { color: var(--color-green); }

.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
</style>
