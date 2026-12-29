const demo = document.getElementById('demo')
const pairs = [...demo.querySelectorAll('.pair')]

function trace(pair, key) {
  pair.querySelectorAll('mark').forEach((m) =>
    m.classList.toggle('on', m.dataset.k.split(' ').includes(key)))
  pair.querySelectorAll('.out button').forEach((b) =>
    b.setAttribute('aria-pressed', String(b.dataset.k === key)))
}

demo.addEventListener('click', (e) => {
  const button = e.target.closest('button')
  if (!button) return
  if (button.dataset.show) {
    demo.querySelectorAll('[data-show]').forEach((b) =>
      b.setAttribute('aria-pressed', String(b === button)))
    pairs.forEach((p) => { p.hidden = p.dataset.sample !== button.dataset.show })
  } else {
    trace(button.closest('.pair'), button.dataset.k)
  }
})

// Hovering previews the same thing a click or tap does.
demo.addEventListener('pointerover', (e) => {
  const button = e.target.closest('.out button')
  if (button && e.pointerType === 'mouse') trace(button.closest('.pair'), button.dataset.k)
})

demo.classList.add('ready')
pairs.forEach((p) => trace(p, '1'))
