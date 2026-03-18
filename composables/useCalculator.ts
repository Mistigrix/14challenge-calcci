// Logique principale de la calculatrice
// State partagé (singleton) — tous les composants accèdent à la même instance

// State déclaré EN DEHORS de la fonction = partagé entre tous les appels
const display = ref('0')
const previousValue = ref<number | null>(null)
const operator = ref<string | null>(null)
const resetNext = ref(false)
const history = ref('')
const calcHistory = ref<string[]>([])
const toastMessage = ref('')
const toastVisible = ref(false)

export function useCalculator() {
  // Calcul factoriel
  function factorial(n: number): number {
    if (n <= 1) return 1
    let result = 1
    for (let i = 2; i <= n; i++) result *= i
    return result
  }

  // Arrondir pour éviter les erreurs de virgule flottante
  function roundResult(value: number): number {
    return Math.round(value * 1e10) / 1e10
  }

  // Effectuer un calcul entre deux nombres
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

  // Appui sur un chiffre ou le point
  function pressNumber(n: string) {
    if (display.value === 'Error') { display.value = n; return }
    if (resetNext.value) { display.value = n; resetNext.value = false; return }
    if (display.value === '0' && n !== '.') { display.value = n; return }
    if (n === '.' && display.value.includes('.')) return
    display.value += n
  }

  // Appui sur un opérateur (+, -, *, /)
  function pressOperator(nextOp: string) {
    const current = parseFloat(display.value)
    if (previousValue.value !== null && operator.value && !resetNext.value) {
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

  // Appui sur égal
  function pressEquals() {
    if (previousValue.value === null || operator.value === null) return
    const current = parseFloat(display.value)
    const result = compute(previousValue.value, current, operator.value)
    const entry = `${previousValue.value} ${operator.value} ${current} = ${result}`
    history.value = `${previousValue.value} ${operator.value} ${current} =`

    // Ajouter à l'historique (max 20 entrées)
    calcHistory.value.unshift(entry)
    if (calcHistory.value.length > 20) calcHistory.value.pop()

    display.value = String(result)
    previousValue.value = null
    operator.value = null
    resetNext.value = true
  }

  // Effacer tout
  function pressClear() {
    display.value = '0'
    previousValue.value = null
    operator.value = null
    resetNext.value = false
    history.value = ''
  }

  // Supprimer le dernier caractère
  function pressDelete() {
    display.value = display.value.length > 1 ? display.value.slice(0, -1) : '0'
  }

  // Pourcentage
  function pressPercent() {
    display.value = String(parseFloat(display.value) / 100)
    resetNext.value = true
  }

  // Inverser le signe
  function pressNegate() {
    display.value = String(parseFloat(display.value) * -1)
  }

  // Fonctions scientifiques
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
      case 'fact': result = v < 0 || v > 170 ? 'Error' : factorial(Math.round(v)); break
      case 'pi': result = Math.PI; break
      case 'e': result = Math.E; break
      case 'abs': result = Math.abs(v); break
      case 'exp': result = roundResult(Math.exp(v)); break
      default: result = v
    }

    display.value = String(result)
    resetNext.value = true
  }

  // Formater l'affichage (grands nombres en notation scientifique)
  function formattedDisplay(): string {
    if (display.value === 'Error') return 'Error'
    const num = parseFloat(display.value)
    if (isNaN(num)) return display.value
    if (display.value.endsWith('.')) return display.value
    if (Math.abs(num) >= 1e12) return num.toExponential(4)
    return display.value
  }

  // Copier le résultat dans le presse-papier
  async function copyResult() {
    try {
      await navigator.clipboard.writeText(display.value)
      showToast('Copié !')
    } catch {
      showToast('Erreur de copie')
    }
  }

  // Afficher un toast temporaire
  function showToast(message: string) {
    toastMessage.value = message
    toastVisible.value = true
    setTimeout(() => { toastVisible.value = false }, 1500)
  }

  // Charger un résultat depuis l'historique
  function loadFromHistory(entry: string) {
    const parts = entry.split(' = ')
    if (parts.length === 2) {
      display.value = parts[1]
      resetNext.value = true
    }
  }

  // Vider l'historique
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
