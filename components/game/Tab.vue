<template>
  <!-- Onglet du jeu "Speed Math" — 3 écrans conditionnels :
       1. Écran de démarrage (choix de difficulté + bouton jouer)
       2. Écran de jeu (problème + clavier + stats en temps réel)
       3. Écran de fin (résultats + partage + export PDF) -->
  <div class="game">

    <!-- === ÉCRAN DE DÉMARRAGE === -->
    <!-- Affiché quand aucune partie n'est en cours ET qu'aucune réponse n'a été donnée
         (totalAnswered === 0 distingue "jamais joué" de "partie terminée") -->
    <div v-if="!game.isPlaying.value && game.totalAnswered.value === 0" class="game__start">
      <div class="game__icon">🧮</div>
      <h3 class="game__title">Speed Math</h3>
      <p class="game__desc">Résous le plus de calculs possible avant la fin du temps !</p>

      <!-- Sélecteur de difficulté — chaque niveau a un temps et des points différents -->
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

    <!-- === ÉCRAN DE JEU === -->
    <div v-if="game.isPlaying.value" class="game__playing">
      <!-- Barre de statistiques en temps réel : score, temps restant, vies -->
      <div class="game__stats" :class="{ 'game__stats--light': !isDark }">
        <div class="game__stat">
          <span class="game__stat-label">Score</span>
          <span class="game__stat-value game__stat-value--orange">{{ game.score.value }}</span>
        </div>
        <div class="game__stat">
          <span class="game__stat-label">Temps</span>
          <!-- Le texte clignote en rouge quand il reste moins de 10 secondes -->
          <span class="game__stat-value" :class="{ 'game__stat-value--red': game.timeLeft.value <= 10 }">
            {{ game.timeLeft.value }}s
          </span>
        </div>
        <div class="game__stat">
          <span class="game__stat-label">Vies</span>
          <span class="game__stat-value">{{ '❤️'.repeat(game.lives.value) }}{{ '🖤'.repeat(3 - game.lives.value) }}</span>
        </div>
      </div>

      <!-- Indicateur de série — n'apparaît qu'à partir de 3 bonnes réponses consécutives -->
      <div v-if="game.streak.value >= 3" class="game__streak">
        🔥 Série de {{ game.streak.value }} !
      </div>

      <!-- Zone du problème avec feedback visuel (bordure verte/rouge selon la réponse) -->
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

      <!-- Clavier numérique dédié au jeu — simplifié par rapport à la calculatrice -->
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

    <!-- === ÉCRAN DE FIN DE PARTIE === -->
    <div v-if="!game.isPlaying.value && game.totalAnswered.value > 0" class="game__over">
      <div class="game__icon">{{ game.score.value >= game.bestScore.value ? '🏆' : '🎯' }}</div>
      <h3 class="game__title">Partie terminée !</h3>

      <!-- Carte de score détaillée — sert aussi de base pour l'export PDF -->
      <div ref="scoreCard" class="game__results" :class="{ 'game__results--light': !isDark }">
        <div class="game__result-header">
          <span class="game__result-brand">CalcCI Speed Math</span>
          <span class="game__result-date">{{ currentDate }}</span>
        </div>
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
          <span>Précision</span>
          <span class="game__result-val">{{ accuracy }}%</span>
        </div>
        <div class="game__result-row" :class="{ 'game__result-row--light': !isDark }">
          <span>Meilleure série</span>
          <span class="game__result-val">{{ game.bestStreak.value }}</span>
        </div>
        <div class="game__result-row" :class="{ 'game__result-row--light': !isDark }">
          <span>Difficulté</span>
          <span class="game__result-val">{{ game.difficulty.value }}</span>
        </div>
      </div>

      <!-- Actions post-partie : rejouer, partager ou exporter -->
      <div class="game__actions">
        <button class="game__play-btn" @click="game.startGame()">Rejouer</button>
        <div class="game__share-row">
          <button class="game__share-btn" @click="shareScore">
            Partager
          </button>
          <button class="game__share-btn game__share-btn--pdf" @click="exportPdf">
            PDF
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ isDark: boolean }>()

const game = useGame()
const scoreCard = ref<HTMLElement | null>(null)

// Configuration des niveaux de difficulté avec leur durée respective
const difficulties = [
  { key: 'facile' as const, label: 'Facile', emoji: '😊', time: 60 },
  { key: 'moyen' as const, label: 'Moyen', emoji: '🤔', time: 45 },
  { key: 'difficile' as const, label: 'Difficile', emoji: '🔥', time: 30 },
]

// Date formatée en français pour l'affichage dans la carte de score
const currentDate = computed(() => {
  return new Date().toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'long', year: 'numeric',
  })
})

// Calcul du pourcentage de précision (arrondi à l'entier)
const accuracy = computed(() => {
  if (game.totalAnswered.value === 0) return 0
  return Math.round((game.correctAnswered.value / game.totalAnswered.value) * 100)
})

// --- Partage du score ---

// Génère le texte formaté pour le partage (compatible réseaux sociaux et messageries)
function scoreText(): string {
  return [
    `🧮 CalcCI Speed Math`,
    `🏆 Score: ${game.score.value}`,
    `✅ ${game.correctAnswered.value}/${game.totalAnswered.value} (${accuracy.value}%)`,
    `🔥 Série max: ${game.bestStreak.value}`,
    `📊 Difficulté: ${game.difficulty.value}`,
    ``,
    `Tu peux faire mieux ? Joue maintenant 👇`,
    `https://meteoci.chalenge14.com`,
  ].join('\n')
}

// Tente d'abord le Web Share API natif (mobile), puis copie dans le presse-papier en fallback
async function shareScore() {
  const text = scoreText()

  if (navigator.share) {
    try {
      await navigator.share({ title: 'CalcCI Speed Math', text })
      return
    } catch {
      // L'utilisateur a annulé ou erreur — on passe au fallback
    }
  }

  try {
    await navigator.clipboard.writeText(text)
    alert('Score copié dans le presse-papier !')
  } catch {
    alert('Impossible de partager le score')
  }
}

// --- Export PDF ---
// Génère un PDF A4 avec le design rétro-futuriste de l'app (fond sombre, accents néon, drapeau CI)
// Utilise jsPDF en import dynamique pour ne charger la lib que si nécessaire
async function exportPdf() {
  const { jsPDF } = await import('jspdf')
  const pdf = new jsPDF('p', 'mm', 'a4')
  const W = 210
  const H = 297

  // --- Fond sombre du PDF ---
  pdf.setFillColor(13, 13, 15)
  pdf.rect(0, 0, W, H, 'F')

  // --- Filigrane "CalcCI" en diagonale pour un effet visuel premium ---
  pdf.setTextColor(30, 30, 35)
  pdf.setFontSize(48)
  for (let y = -20; y < H + 40; y += 45) {
    for (let x = -40; x < W + 40; x += 100) {
      pdf.text('CalcCI', x, y, { angle: -30 })
    }
  }

  // --- Orbes néon subtils (effet de lumière diffuse) ---
  pdf.setFillColor(255, 159, 28)
  pdf.setGState(new pdf.GState({ opacity: 0.04 }))
  pdf.circle(30, 40, 60, 'F')
  pdf.setFillColor(46, 196, 182)
  pdf.circle(180, 260, 60, 'F')
  pdf.setGState(new pdf.GState({ opacity: 1 }))

  // --- Drapeau CI centré en haut ---
  const flagY = 22
  const flagW = 30
  const flagH = 4
  const flagX = (W - flagW) / 2
  pdf.setFillColor(255, 159, 28)
  pdf.rect(flagX, flagY, flagW / 3, flagH, 'F')
  pdf.setFillColor(255, 255, 255)
  pdf.rect(flagX + flagW / 3, flagY, flagW / 3, flagH, 'F')
  pdf.setFillColor(46, 196, 182)
  pdf.rect(flagX + (flagW * 2) / 3, flagY, flagW / 3, flagH, 'F')

  // --- Titre et sous-titre ---
  pdf.setFontSize(32)
  pdf.setTextColor(255, 159, 28)
  pdf.text('CalcCI', W / 2, 40, { align: 'center' })
  pdf.setFontSize(14)
  pdf.setTextColor(100, 100, 100)
  pdf.text('Speed Math — Résultat de partie', W / 2, 48, { align: 'center' })

  // Date du jour
  pdf.setFontSize(10)
  pdf.setTextColor(80, 80, 80)
  pdf.text(currentDate.value, W / 2, 56, { align: 'center' })

  // Séparateur horizontal
  pdf.setDrawColor(255, 159, 28)
  pdf.setLineWidth(0.5)
  pdf.line(40, 62, W - 40, 62)

  // --- Score principal en grand format ---
  pdf.setFontSize(64)
  pdf.setTextColor(255, 159, 28)
  pdf.text(String(game.score.value), W / 2, 90, { align: 'center' })
  pdf.setFontSize(12)
  pdf.setTextColor(150, 150, 150)
  pdf.text('POINTS', W / 2, 98, { align: 'center' })

  // --- Carte de statistiques détaillées ---
  const cardX = 30
  const cardY = 110
  const cardW = W - 60
  const cardH = 90
  const cardR = 4

  // Fond et bordure de la carte
  pdf.setFillColor(22, 22, 25)
  pdf.roundedRect(cardX, cardY, cardW, cardH, cardR, cardR, 'F')
  pdf.setDrawColor(40, 40, 48)
  pdf.setLineWidth(0.3)
  pdf.roundedRect(cardX, cardY, cardW, cardH, cardR, cardR, 'S')

  // Lignes de stats avec couleurs différenciées
  const stats = [
    { label: 'Bonnes réponses', value: `${game.correctAnswered.value} / ${game.totalAnswered.value}`, color: [221, 221, 221] },
    { label: 'Précision', value: `${accuracy.value}%`, color: [46, 196, 182] },
    { label: 'Meilleure série', value: String(game.bestStreak.value), color: [255, 159, 28] },
    { label: 'Meilleur score', value: String(game.bestScore.value), color: [46, 196, 182] },
    { label: 'Difficulté', value: game.difficulty.value, color: [221, 221, 221] },
  ]

  const lineH = 15
  const startY = cardY + 14

  stats.forEach((stat, i) => {
    const y = startY + i * lineH

    if (i > 0) {
      pdf.setDrawColor(35, 35, 40)
      pdf.setLineWidth(0.2)
      pdf.line(cardX + 10, y - 5, cardX + cardW - 10, y - 5)
    }

    pdf.setFontSize(11)
    pdf.setTextColor(120, 120, 120)
    pdf.text(stat.label, cardX + 14, y)

    pdf.setFontSize(13)
    pdf.setTextColor(stat.color[0], stat.color[1], stat.color[2])
    pdf.text(stat.value, cardX + cardW - 14, y, { align: 'right' })
  })

  // Séparateur bas
  pdf.setDrawColor(40, 40, 48)
  pdf.setLineWidth(0.3)
  pdf.line(40, 215, W - 40, 215)

  // --- Message motivant adapté au score ---
  const messages = [
    { min: 0, text: 'Continue de t\'entraîner !' },
    { min: 50, text: 'Bien joué, tu progresses !' },
    { min: 100, text: 'Excellent score !' },
    { min: 200, text: 'Tu es une machine de calcul !' },
    { min: 500, text: 'Incroyable ! Génie des maths !' },
  ]
  const msg = [...messages].reverse().find(m => game.score.value >= m.min)
  pdf.setFontSize(14)
  pdf.setTextColor(46, 196, 182)
  pdf.text(msg?.text || '', W / 2, 225, { align: 'center' })

  // Lien vers l'application
  pdf.setFontSize(9)
  pdf.setTextColor(80, 80, 80)
  pdf.text('Joue toi aussi sur CalcCI — 225os.com', W / 2, 235, { align: 'center' })

  // --- Pied de page avec mini drapeau ---
  const fFlagY = 275
  const fFlagW = 16
  const fFlagX = (W - fFlagW) / 2
  pdf.setFillColor(255, 159, 28)
  pdf.rect(fFlagX, fFlagY, fFlagW / 3, 2, 'F')
  pdf.setFillColor(255, 255, 255)
  pdf.rect(fFlagX + fFlagW / 3, fFlagY, fFlagW / 3, 2, 'F')
  pdf.setFillColor(46, 196, 182)
  pdf.rect(fFlagX + (fFlagW * 2) / 3, fFlagY, fFlagW / 3, 2, 'F')

  pdf.setFontSize(8)
  pdf.setTextColor(60, 60, 60)
  pdf.text('CHALLENGE 14-14-14 // JOUR 6 // MARS 2026', W / 2, 283, { align: 'center' })
  pdf.text('CalcCI v1.0 — Made with love in Côte d\'Ivoire', W / 2, 288, { align: 'center' })

  pdf.save(`calcci-score-${game.score.value}.pdf`)
}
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

/* --- Sélecteur de difficulté --- */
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

/* Bordure orange pour la difficulté sélectionnée */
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

/* Bouton "Jouer" avec ombre néon orange */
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

/* --- Barre de stats en jeu --- */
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
/* Clignotement rouge pour le temps critique (< 10s) */
.game__stat-value--red { color: var(--color-red); animation: pulse 0.5s infinite; }

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

/* Indicateur de série avec animation d'apparition */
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

/* --- Zone du problème --- */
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

/* Feedback visuel : bordure verte pour bonne réponse */
.game__problem--correct {
  border-color: var(--color-green);
  background: rgba(46, 196, 182, 0.05);
}

/* Feedback visuel : bordure rouge + tremblement pour mauvaise réponse */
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

/* --- Carte de résultats de fin de partie --- */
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

.game__result-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 8px;
  margin-bottom: 6px;
  border-bottom: 1px solid var(--dark-border);
}

.game__result-brand {
  font-size: 11px;
  font-weight: 700;
  color: var(--color-orange);
  font-family: var(--font-mono);
}

.game__result-date {
  font-size: 9px;
  color: var(--dark-text-dim);
  font-family: var(--font-mono);
}

/* --- Boutons d'action post-partie --- */
.game__actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.game__share-row {
  display: flex;
  gap: 10px;
}

.game__share-btn {
  padding: 10px 24px;
  border-radius: 8px;
  border: 1px solid var(--color-green);
  background: transparent;
  color: var(--color-green);
  font-size: 13px;
  font-weight: 600;
  font-family: var(--font-mono);
  cursor: pointer;
  transition: transform 0.15s, background 0.15s;
}

.game__share-btn:hover {
  background: rgba(46, 196, 182, 0.1);
  transform: scale(1.05);
}

/* Variante orange pour le bouton PDF */
.game__share-btn--pdf {
  border-color: var(--color-orange);
  color: var(--color-orange);
}

.game__share-btn--pdf:hover {
  background: rgba(255, 159, 28, 0.1);
}

.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
</style>
