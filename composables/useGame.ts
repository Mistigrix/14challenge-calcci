// Jeu Speed Math — résoudre des calculs le plus vite possible
// Génère des problèmes aléatoires avec difficulté croissante

type Difficulty = 'facile' | 'moyen' | 'difficile'

interface Problem {
  question: string
  answer: number
}

export function useGame() {
  const score = ref(0)
  const bestScore = ref(0)
  const lives = ref(3)
  const timeLeft = ref(0)
  const isPlaying = ref(false)
  const difficulty = ref<Difficulty>('facile')
  const currentProblem = ref<Problem | null>(null)
  const userAnswer = ref('')
  const feedback = ref<'correct' | 'wrong' | null>(null)
  const streak = ref(0)
  const bestStreak = ref(0)
  const totalAnswered = ref(0)
  const correctAnswered = ref(0)

  let timerInterval: ReturnType<typeof setInterval> | null = null

  // Charger le meilleur score depuis le localStorage
  onMounted(() => {
    const saved = localStorage.getItem('calcci-best-score')
    if (saved) bestScore.value = parseInt(saved)
  })

  // Générer un nombre aléatoire dans un intervalle
  function randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min
  }

  // Générer un problème selon la difficulté
  function generateProblem(): Problem {
    let a: number, b: number, op: string, answer: number

    switch (difficulty.value) {
      case 'facile':
        // Addition et soustraction, petits nombres
        a = randomInt(1, 20)
        b = randomInt(1, 20)
        op = Math.random() > 0.5 ? '+' : '-'
        if (op === '-' && b > a) [a, b] = [b, a] // Éviter les négatifs
        answer = op === '+' ? a + b : a - b
        break

      case 'moyen':
        // Toutes opérations, nombres moyens
        op = ['+', '-', '*', '/'][randomInt(0, 3)]
        if (op === '*') {
          a = randomInt(2, 12)
          b = randomInt(2, 12)
          answer = a * b
        } else if (op === '/') {
          b = randomInt(2, 12)
          answer = randomInt(2, 12)
          a = b * answer // Assurer une division exacte
        } else {
          a = randomInt(10, 100)
          b = randomInt(10, 100)
          if (op === '-' && b > a) [a, b] = [b, a]
          answer = op === '+' ? a + b : a - b
        }
        break

      case 'difficile':
        // Opérations complexes, grands nombres, carrés
        const type = randomInt(0, 4)
        if (type === 0) {
          // Multiplication difficile
          a = randomInt(12, 50)
          b = randomInt(2, 20)
          op = '*'
          answer = a * b
        } else if (type === 1) {
          // Division
          b = randomInt(3, 25)
          answer = randomInt(3, 25)
          a = b * answer
          op = '/'
        } else if (type === 2) {
          // Addition de grands nombres
          a = randomInt(100, 999)
          b = randomInt(100, 999)
          op = '+'
          answer = a + b
        } else if (type === 3) {
          // Soustraction
          a = randomInt(100, 999)
          b = randomInt(100, 999)
          if (b > a) [a, b] = [b, a]
          op = '-'
          answer = a - b
        } else {
          // Carré
          a = randomInt(2, 15)
          op = '²'
          b = 0
          answer = a * a
        }
        break

      default:
        a = 1; b = 1; op = '+'; answer = 2
    }

    const question = op === '²' ? `${a}²` : `${a} ${op} ${b}`
    return { question, answer }
  }

  // Démarrer le jeu
  function startGame() {
    score.value = 0
    lives.value = 3
    streak.value = 0
    totalAnswered.value = 0
    correctAnswered.value = 0
    feedback.value = null
    isPlaying.value = true

    // Timer selon la difficulté
    const durations: Record<Difficulty, number> = { facile: 60, moyen: 45, difficile: 30 }
    timeLeft.value = durations[difficulty.value]

    nextProblem()
    startTimer()
  }

  // Timer du jeu
  function startTimer() {
    if (timerInterval) clearInterval(timerInterval)
    timerInterval = setInterval(() => {
      timeLeft.value--
      if (timeLeft.value <= 0) {
        endGame()
      }
    }, 1000)
  }

  // Passer au problème suivant
  function nextProblem() {
    currentProblem.value = generateProblem()
    userAnswer.value = ''
    feedback.value = null
  }

  // Saisir un chiffre
  function inputDigit(digit: string) {
    if (!isPlaying.value) return
    if (digit === 'DEL') {
      userAnswer.value = userAnswer.value.slice(0, -1)
      return
    }
    if (digit === '-' && userAnswer.value === '') {
      userAnswer.value = '-'
      return
    }
    if (digit === '.' && userAnswer.value.includes('.')) return
    userAnswer.value += digit
  }

  // Valider la réponse
  function submitAnswer() {
    if (!isPlaying.value || !currentProblem.value || userAnswer.value === '') return

    totalAnswered.value++
    const userNum = parseFloat(userAnswer.value)

    if (userNum === currentProblem.value.answer) {
      // Bonne réponse
      feedback.value = 'correct'
      streak.value++
      if (streak.value > bestStreak.value) bestStreak.value = streak.value
      correctAnswered.value++

      // Points bonus selon la difficulté et le streak
      const basePoints: Record<Difficulty, number> = { facile: 10, moyen: 25, difficile: 50 }
      const streakBonus = Math.floor(streak.value / 3) * 5
      score.value += basePoints[difficulty.value] + streakBonus

      // Petit bonus de temps pour les bonnes réponses
      timeLeft.value = Math.min(timeLeft.value + 2, 90)
    } else {
      // Mauvaise réponse
      feedback.value = 'wrong'
      streak.value = 0
      lives.value--
      if (lives.value <= 0) {
        endGame()
        return
      }
    }

    // Passer au suivant après un court délai
    setTimeout(() => {
      if (isPlaying.value) nextProblem()
    }, 400)
  }

  // Fin du jeu
  function endGame() {
    isPlaying.value = false
    if (timerInterval) {
      clearInterval(timerInterval)
      timerInterval = null
    }
    if (score.value > bestScore.value) {
      bestScore.value = score.value
      localStorage.setItem('calcci-best-score', String(score.value))
    }
  }

  // Changer la difficulté
  function setDifficulty(d: Difficulty) {
    if (!isPlaying.value) difficulty.value = d
  }

  return {
    score,
    bestScore,
    lives,
    timeLeft,
    isPlaying,
    difficulty,
    currentProblem,
    userAnswer,
    feedback,
    streak,
    bestStreak,
    totalAnswered,
    correctAnswered,
    startGame,
    inputDigit,
    submitAnswer,
    setDifficulty,
  }
}
