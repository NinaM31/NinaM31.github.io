// Run before the first paint so a returning reader does not see the wrong theme.
try {
  const dark = localStorage.getItem('portfolioTheme') === 'dark'
  document.documentElement.classList.toggle('dark', dark)
} catch {
  // Storage may be blocked when the page is opened from a local file.
}

document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('theme')
  const root = document.documentElement

  button.setAttribute('aria-pressed', String(root.classList.contains('dark')))
  button.addEventListener('click', () => {
    const dark = root.classList.toggle('dark')
    button.setAttribute('aria-pressed', String(dark))
    try {
      localStorage.setItem('portfolioTheme', dark ? 'dark' : 'light')
    } catch {
      // The switch still works until the reader leaves the page.
    }
  })
})
