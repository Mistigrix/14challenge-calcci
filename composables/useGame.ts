// Jeu "Speed Math" — mini-jeu de calcul mental chronométré
// Génère des problèmes aléatoires avec 3 niveaux de difficulté
// Le score augmente selon la difficulté et les séries de bonnes réponses (streak)

type Difficulty = 'facile' | 'moyen' | 'difficile'

interface Problem {
  question: string
  answer: number
}

export function useGame() {
  // --- État du jeu ---
  const score = ref(0)
  const bestScore = ref(0)
  const lives = ref(3) // Le joueur a 3 vies ; à 0, la partie s'arrête
  const timeLeft = ref(0)
  const isPlaying = ref(false)
  const difficulty = ref<Difficulty>('facile')
  const currentProblem = ref<Problem | null>(null)
  const userAnswer = ref('')
  const feedback = ref<'correct' | 'wrong' | null>(null) // Feedback visuel temporaire après chaque réponse
  const streak = ref(0) // Série de bonnes réponses consécutives
  const bestStreak = ref(0)
  const totalAnswered = ref(0)
  const correctAnswered = ref(0)

  let timerInterval: ReturnType<typeof setInterval> | null = null

  // Récupérer le meilleur score persisté dans le localStorage au montage
  onMounted(() => {
    const saved = localStorage.getItem('calcci-best-score')
    if (saved) bestScore.value = parseInt(saved)
  })

  // --- Génération de problèmes ---

  function randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min
  }

  // Crée un problème adapté à la difficulté choisie
  // Chaque niveau a des plages de nombres et des opérations différentes
  function generateProblem(): Problem {
    let a: number, b: number, op: string, answer: number

    switch (difficulty.value) {
      case 'facile':
        // Addition et soustraction uniquement, nombres entre 1 et 20
        a = randomInt(1, 20)
        b = randomInt(1, 20)
        op = Math.random() > 0.5 ? '+' : '-'
        if (op === '-' && b > a) [a, b] = [b, a] // On s'assure que le résultat reste positif
        answer = op === '+' ? a + b : a - b
        break

      case 'moyen':
        // Les 4 opérations avec des nombres moyens
        op = ['+', '-', '*', '/'][randomInt(0, 3)]
        if (op === '*') {
          a = randomInt(2, 12)
          b = randomInt(2, 12)
          answer = a * b
        } else if (op === '/') {
          // On génère la division à l'envers pour garantir un résultat entier
          b = randomInt(2, 12)
          answer = randomInt(2, 12)
          a = b * answer
        } else {
          a = randomInt(10, 100)
          b = randomInt(10, 100)
          if (op === '-' && b > a) [a, b] = [b, a]
          answer = op === '+' ? a + b : a - b
        }
        break

      case 'difficile':
        // Opérations variées avec grands nombres et carrés
        const type = randomInt(0, 4)
        if (type === 0) {
          a = randomInt(12, 50)
          b = randomInt(2, 20)
          op = '*'
          answer = a * b
        } else if (type === 1) {
          // Division inversée pour résultat entier
          b = randomInt(3, 25)
          answer = randomInt(3, 25)
          a = b * answer
          op = '/'
        } else if (type === 2) {
          a = randomInt(100, 999)
          b = randomInt(100, 999)
          op = '+'
          answer = a + b
        } else if (type === 3) {
          a = randomInt(100, 999)
          b = randomInt(100, 999)
          if (b > a) [a, b] = [b, a]
          op = '-'
          answer = a - b
        } else {
          // Calcul de carré (ex: 7²)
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

  // --- Contrôle du jeu ---

  // Initialise une nouvelle partie : remet les compteurs à zéro et lance le timer
  function startGame() {
    score.value = 0
    lives.value = 3
    streak.value = 0
    totalAnswered.value = 0
    correctAnswered.value = 0
    feedback.value = null
    isPlaying.value = true

    // La durée varie selon la difficulté pour équilibrer la progression
    const durations: Record<Difficulty, number> = { facile: 60, moyen: 45, difficile: 30 }
    timeLeft.value = durations[difficulty.value]

    nextProblem()
    startTimer()
  }

  // Décompte d'une seconde ; fin de partie quand le temps est écoulé
  function startTimer() {
    if (timerInterval) clearInterval(timerInterval)
    timerInterval = setInterval(() => {
      timeLeft.value--
      if (timeLeft.value <= 0) {
        endGame()
      }
    }, 1000)
  }

  function nextProblem() {
    currentProblem.value = generateProblem()
    userAnswer.value = ''
    feedback.value = null
  }

  // --- Saisie de la réponse ---

  // Gère la saisie caractère par caractère (clavier numérique du jeu)
  // Supporte la suppression (DEL), le signe négatif en début, et empêche les doubles points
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

  // Vérifie la réponse du joueur et gère les conséquences (score, vies, streak)
  function submitAnswer() {
    if (!isPlaying.value || !currentProblem.value || userAnswer.value === '') return

    totalAnswered.value++
    const userNum = parseFloat(userAnswer.value)

    if (userNum === currentProblem.value.answer) {
      // Bonne réponse : points de base + bonus de streak tous les 3 bonnes réponses
      feedback.value = 'correct'
      streak.value++
      if (streak.value > bestStreak.value) bestStreak.value = streak.value
      correctAnswered.value++

      const basePoints: Record<Difficulty, number> = { facile: 10, moyen: 25, difficile: 50 }
      const streakBonus = Math.floor(streak.value / 3) * 5
      score.value += basePoints[difficulty.value] + streakBonus

      // Petit bonus de temps (+2s) pour récompenser, plafonné à 90s
      timeLeft.value = Math.min(timeLeft.value + 2, 90)
    } else {
      // Mauvaise réponse : perte d'une vie et remise à zéro du streak
      feedback.value = 'wrong'
      streak.value = 0
      lives.value--
      if (lives.value <= 0) {
        endGame()
        return
      }
    }

    // Délai court avant le prochain problème pour laisser le feedback visuel s'afficher
    setTimeout(() => {
      if (isPlaying.value) nextProblem()
    }, 400)
  }

  // Arrête le timer et persiste le meilleur score si battu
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

  // On ne peut changer la difficulté que si aucune partie n'est en cours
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
