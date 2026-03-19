// Gestion du thème clair/sombre
// Le choix est persisté dans le localStorage pour être conservé entre les sessions.
// Par défaut, le thème sombre est activé (cohérent avec le design rétro-futuriste).

export function useTheme() {
  const isDark = ref(true)

  // Au montage, on restaure la préférence sauvegardée si elle existe
  onMounted(() => {
    const saved = localStorage.getItem('calcci-theme')
    if (saved !== null) {
      isDark.value = saved === 'dark'
    }
  })

  // Bascule entre les thèmes et persiste immédiatement le choix
  function toggleTheme() {
    isDark.value = !isDark.value
    localStorage.setItem('calcci-theme', isDark.value ? 'dark' : 'light')
  }

  return { isDark, toggleTheme }
}
