import './allStyles.js'
import '../stylesheets/styleguide.css'

const toggle = document.querySelector('[data-layout-toggle]')
const example = document.querySelector('[data-layout-example]')

toggle.addEventListener('click', () => {
  const show = toggle.getAttribute('aria-pressed') !== 'true'
  toggle.setAttribute('aria-pressed', String(show))
  example.dataset.boundaries = show ? 'on' : 'off'
  toggle.textContent = show ? 'Скрыть границы сетки' : 'Показать границы сетки'
})
