// Gestion du thème clair/sombre
// Persiste le choix dans le localStorage

export function useTheme() {
  const isDark = ref(true)

  onMounted(() => {
    const saved = localStorage.getItem('calcci-theme')
    if (saved !== null) {
      isDark.value = saved === 'dark'
    }
  })

  function toggleTheme() {
    isDark.value = !isDark.value
    localStorage.setItem('calcci-theme', isDark.value ? 'dark' : 'light')
  }

  return { isDark, toggleTheme }
}
