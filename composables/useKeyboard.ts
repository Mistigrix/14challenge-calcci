// Support clavier pour la calculatrice
// Mappe les touches physiques aux actions de la calculatrice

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
    // Empêcher le comportement par défaut pour les touches utilisées
    const key = e.key

    // Chiffres et point
    if (/^[0-9.]$/.test(key)) {
      e.preventDefault()
      calculator.pressNumber(key)
      return
    }

    // Opérateurs
    if (['+', '-', '*', '/'].includes(key)) {
      e.preventDefault()
      calculator.pressOperator(key)
      return
    }

    // Égal (Enter ou =)
    if (key === 'Enter' || key === '=') {
      e.preventDefault()
      calculator.pressEquals()
      return
    }

    // Supprimer (Backspace)
    if (key === 'Backspace') {
      e.preventDefault()
      calculator.pressDelete()
      return
    }

    // Effacer tout (Escape ou Delete)
    if (key === 'Escape' || key === 'Delete') {
      e.preventDefault()
      calculator.pressClear()
      return
    }

    // Pourcentage
    if (key === '%') {
      e.preventDefault()
      calculator.pressPercent()
      return
    }
  }

  onMounted(() => {
    window.addEventListener('keydown', handleKeydown)
  })

  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeydown)
  })
}
