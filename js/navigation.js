function setupMenu(button, nav) {
  function setOpen(open) {
    nav.classList.toggle('open', open)
    button.setAttribute('aria-expanded', String(open))
  }

  button.addEventListener('click', () => setOpen(!nav.classList.contains('open')))
  document.addEventListener('click', (event) => {
    if (!button.contains(event.target)) setOpen(false)
  })
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setOpen(false)
      button.focus()
    }
  })
  document.addEventListener('focusin', (event) => {
    if (!event.target.closest('header')) setOpen(false)
  })
}

const menu = document.getElementById('menu')
if (menu) setupMenu(menu, document.getElementById('nav'))
document.getElementById('print')?.addEventListener('click', () => window.print())

document.documentElement.classList.add('interactive')

// Preserve links from the previous site.
if (location.hash === '#tasks') document.getElementById('competitions')?.scrollIntoView()
if (location.hash === '#papers') document.getElementById('research')?.scrollIntoView()
