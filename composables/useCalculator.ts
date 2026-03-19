// Logique principale de la calculatrice
// Composable singleton : l'état est déclaré en dehors de la fonction
// pour que tous les composants partagent la même instance réactive.
// Cela évite de passer des props/events entre Display, StandardPad, ScientificPad, etc.

// --- État global partagé ---
// Chaque ref est accessible par tout composant qui appelle useCalculator()
const display = ref('0')
const previousValue = ref<number | null>(null)
const operator = ref<string | null>(null)
const resetNext = ref(false) // Indique si le prochain chiffre doit remplacer l'affichage (après un opérateur ou =)
const history = ref('') // Expression en cours (ex: "5 +")
const calcHistory = ref<string[]>([]) // Historique des calculs terminés
const toastMessage = ref('')
const toastVisible = ref(false)

export function useCalculator() {

  // --- Utilitaires mathématiques ---

  // Calcul factoriel itératif (plus performant que la récursion pour les grands n)
  function factorial(n: number): number {
    if (n <= 1) return 1
    let result = 1
    for (let i = 2; i <= n; i++) result *= i
    return result
  }

  // Arrondi à 10 décimales pour compenser les erreurs de virgule flottante IEEE 754
  // Ex: 0.1 + 0.2 donnerait 0.30000000000000004 sans cet arrondi
  function roundResult(value: number): number {
    return Math.round(value * 1e10) / 1e10
  }

  // --- Moteur de calcul ---

  // Effectue l'opération entre deux nombres ; retourne 'Error' si division par zéro
  function compute(a: number, b: number, op: string): number | string {
    let result: number
    switch (op) {
      case '+': result = a + b; break
      case '-': result = a - b; break
      case '*': result = a * b; break
      case '/': return b === 0 ? 'Error' : roundResult(a / b)
      default: return b
    }
    return roundResult(result)
  }

  // --- Actions utilisateur (chiffres, opérateurs, fonctions) ---

  // Gère la saisie d'un chiffre ou du point décimal
  // Plusieurs cas spéciaux : état d'erreur, remplacement après opérateur, zéro initial, double point
  function pressNumber(n: string) {
    if (display.value === 'Error') { display.value = n; return }
    if (resetNext.value) { display.value = n; resetNext.value = false; return }
    if (display.value === '0' && n !== '.') { display.value = n; return }
    if (n === '.' && display.value.includes('.')) return
    display.value += n
  }

  // Gère le choix d'un opérateur (+, -, *, /)
  // Si un calcul est déjà en cours (chaînage), on le résout d'abord avant d'appliquer le nouvel opérateur
  function pressOperator(nextOp: string) {
    const current = parseFloat(display.value)
    if (previousValue.value !== null && operator.value && !resetNext.value) {
      // Chaînage : résoudre le calcul précédent avant d'enchaîner
      const result = compute(previousValue.value, current, operator.value)
      display.value = String(result)
      previousValue.value = typeof result === 'number' ? result : null
      history.value = `${result} ${nextOp}`
    } else {
      previousValue.value = current
      history.value = `${current} ${nextOp}`
    }
    operator.value = nextOp
    resetNext.value = true
  }

  // Résout le calcul en cours et ajoute le résultat à l'historique
  function pressEquals() {
    if (previousValue.value === null || operator.value === null) return
    const current = parseFloat(display.value)
    const result = compute(previousValue.value, current, operator.value)
    const entry = `${previousValue.value} ${operator.value} ${current} = ${result}`
    history.value = `${previousValue.value} ${operator.value} ${current} =`

    // L'historique est limité à 20 entrées pour éviter une consommation mémoire excessive
    calcHistory.value.unshift(entry)
    if (calcHistory.value.length > 20) calcHistory.value.pop()

    display.value = String(result)
    previousValue.value = null
    operator.value = null
    resetNext.value = true
  }

  // Réinitialise complètement la calculatrice (touche AC)
  function pressClear() {
    display.value = '0'
    previousValue.value = null
    operator.value = null
    resetNext.value = false
    history.value = ''
  }

  // Supprime le dernier caractère saisi ; revient à '0' si un seul caractère reste
  function pressDelete() {
    display.value = display.value.length > 1 ? display.value.slice(0, -1) : '0'
  }

  // Convertit la valeur affichée en pourcentage (division par 100)
  function pressPercent() {
    display.value = String(parseFloat(display.value) / 100)
    resetNext.value = true
  }

  // Inverse le signe de la valeur affichée (+/-)
  function pressNegate() {
    display.value = String(parseFloat(display.value) * -1)
  }

  // --- Fonctions scientifiques ---
  // Les fonctions trigonométriques travaillent en degrés (conversion vers radians via * PI / 180)
  // Les cas d'erreur (log de négatif, racine de négatif, etc.) retournent 'Error'
  function pressScientific(fn: string) {
    const v = parseFloat(display.value)
    let result: number | string

    switch (fn) {
      case 'sin': result = roundResult(Math.sin(v * Math.PI / 180)); break
      case 'cos': result = roundResult(Math.cos(v * Math.PI / 180)); break
      case 'tan': result = roundResult(Math.tan(v * Math.PI / 180)); break
      case 'sqrt': result = v < 0 ? 'Error' : roundResult(Math.sqrt(v)); break
      case 'pow2': result = roundResult(v * v); break
      case 'pow3': result = roundResult(v * v * v); break
      case 'log': result = v <= 0 ? 'Error' : roundResult(Math.log10(v)); break
      case 'ln': result = v <= 0 ? 'Error' : roundResult(Math.log(v)); break
      case 'inv': result = v === 0 ? 'Error' : roundResult(1 / v); break
      case 'fact': result = v < 0 || v > 170 ? 'Error' : factorial(Math.round(v)); break // 170! est la limite avant Infinity en JS
      case 'pi': result = Math.PI; break
      case 'e': result = Math.E; break
      case 'abs': result = Math.abs(v); break
      case 'exp': result = roundResult(Math.exp(v)); break
      default: result = v
    }

    display.value = String(result)
    resetNext.value = true
  }

  // --- Formatage de l'affichage ---
  // Les très grands nombres passent en notation scientifique pour tenir dans l'écran
  function formattedDisplay(): string {
    if (display.value === 'Error') return 'Error'
    const num = parseFloat(display.value)
    if (isNaN(num)) return display.value
    if (display.value.endsWith('.')) return display.value // Préserver le point pendant la saisie
    if (Math.abs(num) >= 1e12) return num.toExponential(4)
    return display.value
  }

  // --- Presse-papier et notifications ---

  // Copie le résultat actuel dans le presse-papier via l'API Clipboard
  async function copyResult() {
    try {
      await navigator.clipboard.writeText(display.value)
      showToast('Copié !')
    } catch {
      showToast('Erreur de copie')
    }
  }

  // Affiche un toast temporaire (1.5s) pour les retours visuels non-bloquants
  function showToast(message: string) {
    toastMessage.value = message
    toastVisible.value = true
    setTimeout(() => { toastVisible.value = false }, 1500)
  }

  // --- Interaction avec l'historique ---

  // Permet de recharger un résultat depuis l'historique dans l'affichage
  // Le format attendu est "expression = résultat", on extrait la partie après le "="
  function loadFromHistory(entry: string) {
    const parts = entry.split(' = ')
    if (parts.length === 2) {
      display.value = parts[1]
      resetNext.value = true
    }
  }

  // Vide tout l'historique des calculs
  function clearHistory() {
    calcHistory.value = []
  }

  return {
    display,
    history,
    calcHistory,
    toastMessage,
    toastVisible,
    formattedDisplay,
    pressNumber,
    pressOperator,
    pressEquals,
    pressClear,
    pressDelete,
    pressPercent,
    pressNegate,
    pressScientific,
    copyResult,
    loadFromHistory,
    clearHistory,
  }
}
