export function useTheme() {
  const dark = ref(true)
  onMounted(() => {
    dark.value = document.documentElement.classList.contains('dark')
  })

  function toggleTheme() {
    dark.value = !dark.value
    document.documentElement.classList.toggle('dark', dark.value)
    try {
      localStorage.setItem('theme', dark.value ? 'dark' : 'light')
    } catch {
      // Private browsing can disable persistent preferences.
    }
  }

  return { dark, toggleTheme }
}
