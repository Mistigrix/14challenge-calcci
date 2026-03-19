// Support clavier physique pour la calculatrice
// Mappe les touches du clavier aux actions correspondantes de la calculatrice.
// Ce composable s'enregistre au montage et se nettoie au démontage
// pour éviter les fuites d'écouteurs d'événements.

export function useKeyboard(calculator: {
  pressNumber: (n: string) => void
  pressOperator: (op: string) => void
  pressEquals: () => void
  pressClear: () => void
  pressDelete: () => void
  pressPercent: () => void
  pressNegate: () => void
}) {
  function handleKeydown(e: KeyboardEvent) {
    const key = e.key

    // Chiffres et point décimal — on empêche le comportement par défaut
    // pour éviter que le navigateur ne scroll ou ne déclenche d'autres actions
    if (/^[0-9.]$/.test(key)) {
      e.preventDefault()
      calculator.pressNumber(key)
      return
    }

    // Opérateurs arithmétiques de base
    if (['+', '-', '*', '/'].includes(key)) {
      e.preventDefault()
      calculator.pressOperator(key)
      return
    }

    // Validation du calcul : Enter et = déclenchent tous deux l'évaluation
    if (key === 'Enter' || key === '=') {
      e.preventDefault()
      calculator.pressEquals()
      return
    }

    // Backspace supprime le dernier caractère saisi
    if (key === 'Backspace') {
      e.preventDefault()
      calculator.pressDelete()
      return
    }

    // Escape et Delete remettent la calculatrice à zéro (comportement AC)
    if (key === 'Escape' || key === 'Delete') {
      e.preventDefault()
      calculator.pressClear()
      return
    }

    // Touche % pour le calcul de pourcentage
    if (key === '%') {
      e.preventDefault()
      calculator.pressPercent()
      return
    }
  }

  // Enregistrement/nettoyage de l'écouteur sur le cycle de vie du composant
  onMounted(() => {
    window.addEventListener('keydown', handleKeydown)
  })

  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeydown)
  })
}
