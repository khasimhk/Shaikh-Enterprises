/*
 * Shaikh Enterprises — site behaviour.
 *
 * Everything here is progressive: the pages are complete HTML without it.
 * Reveal animations only hide content once this file has added `js` to <html>.
 */
;(() => {
  'use strict'

  /* ---- Business facts used by scripts ---------------------------------- */
  // The same number is written into the HTML (tel: and wa.me links); if it
  // changes, see README.md for the one-line replace that updates every file.
  const SITE = {
    name: 'Shaikh Enterprises',
    whatsapp: '919242231494',
  }

  const waUrl = (text) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`

  const root = document.documentElement
  root.classList.add('js')

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  /* ---- Header: transparent over the home hero, solid once scrolled ------ */
  const header = document.querySelector('.site-header')
  if (header) {
    const onScroll = () => header.classList.toggle('is-solid', window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
  }

  /* ---- Mobile navigation ------------------------------------------------ */
  const toggle = document.querySelector('.nav-toggle')
  const mobileNav = document.getElementById('mobile-nav')
  if (toggle && mobileNav) {
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open))
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
      mobileNav.classList.toggle('is-open', open)
      document.body.classList.toggle('nav-open', open)
      if (header) header.classList.toggle('is-solid', open || window.scrollY > 24)
      if (open) {
        const first = mobileNav.querySelector('a')
        if (first) first.focus()
      }
    }
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'))
    mobileNav.addEventListener('click', (e) => {
      if (e.target.closest('a')) setOpen(false)
    })
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false)
        toggle.focus()
      }
    })
    window.matchMedia('(min-width: 901px)').addEventListener('change', (e) => {
      if (e.matches) setOpen(false)
    })
  }

  /* ---- Reveal on scroll ------------------------------------------------- */
  const revealables = document.querySelectorAll('.reveal, .mask')
  if ('IntersectionObserver' in window && !reducedMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    revealables.forEach((el) => io.observe(el))
  } else {
    revealables.forEach((el) => el.classList.add('is-in'))
  }

  /* ---- Board demos: animate only while on screen ------------------------ */
  const demos = document.querySelectorAll('.demo')
  if ('IntersectionObserver' in window) {
    const demoIo = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) entry.target.classList.toggle('is-live', entry.isIntersecting)
      },
      { rootMargin: '80px 0px' },
    )
    demos.forEach((el) => demoIo.observe(el))
  } else {
    demos.forEach((el) => el.classList.add('is-live'))
  }

  /* ---- Per-service WhatsApp links ---------------------------------------- */
  // <a data-wa="Flex boards"> → prefilled enquiry for that service.
  document.querySelectorAll('a[data-wa]').forEach((a) => {
    const service = a.getAttribute('data-wa')
    const text = service
      ? `Hi ${SITE.name}, I'd like a quote for ${service.toLowerCase()}.`
      : `Hi ${SITE.name}, I'd like a quote for`
    a.href = waUrl(text)
  })

  /* ---- Quick quote: three taps write the WhatsApp message ---------------- */
  const quick = document.querySelector('[data-quick]')
  if (quick) {
    const preview = quick.querySelector('[data-quick-preview]')
    const send = quick.querySelector('[data-quick-send]')

    const selected = (group) =>
      [...quick.querySelectorAll(`[data-group="${group}"] .chip[aria-pressed="true"]`)].map(
        (c) => c.textContent.trim(),
      )

    const joinList = (items) => {
      const lower = items.map((s) => s.toLowerCase())
      if (lower.length <= 1) return lower[0] || 'a board'
      return `${lower.slice(0, -1).join(', ')} and ${lower[lower.length - 1]}`
    }

    const compose = () => {
      const what = joinList(selected('what'))
      const size = selected('size')[0]
      const when = selected('when')[0]
      let msg = `Hi ${SITE.name}, I'd like a quote for ${what}`
      if (size && size !== 'Not sure yet') msg += `, ${size.toLowerCase()} size`
      if (when) msg += `, ${when.toLowerCase()}`
      msg += '.'
      if (preview) preview.textContent = msg
      if (send) send.href = waUrl(msg)
    }

    quick.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip')
      if (!chip) return
      const group = chip.closest('[data-group]')
      if (!group) return
      if (chip.hasAttribute('data-multi')) {
        const pressed = chip.getAttribute('aria-pressed') === 'true'
        // Keep at least one thing selected.
        if (pressed && selected(group.dataset.group).length === 1) return
        chip.setAttribute('aria-pressed', String(!pressed))
      } else {
        group.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', 'false'))
        chip.setAttribute('aria-pressed', 'true')
      }
      compose()
    })
    compose()
  }

  /* ---- Visiting card tilts toward the pointer ----------------------------- */
  const card = document.querySelector('.visiting-card')
  if (card && !reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let raf = 0
    let tx = 0
    let ty = 0
    let x = 0
    let y = 0
    const tick = () => {
      x += (tx - x) * 0.1
      y += (ty - y) * 0.1
      card.style.transform = `rotateX(${(-y * 14).toFixed(2)}deg) rotateY(${(x * 18).toFixed(2)}deg) rotateZ(-4deg)`
      card.style.setProperty('--sheen-x', `${(50 + x * 60).toFixed(1)}%`)
      card.style.setProperty('--sheen-y', `${(50 + y * 60).toFixed(1)}%`)
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(tick) : 0
    }
    window.addEventListener(
      'pointermove',
      (e) => {
        tx = e.clientX / window.innerWidth - 0.5
        ty = e.clientY / window.innerHeight - 0.5
        if (!raf) raf = requestAnimationFrame(tick)
      },
      { passive: true },
    )
  }

  /* ---- Contact form → WhatsApp -------------------------------------------- */
  // No server: the form composes a WhatsApp message and opens it. Nothing is
  // stored or sent anywhere by this site.
  const form = document.querySelector('[data-enquiry]')
  if (form) {
    const showError = (field, message) => {
      const input = form.elements[field]
      const error = form.querySelector(`[data-error-for="${field}"]`)
      if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false')
      if (error) {
        error.textContent = message || ''
        error.hidden = !message
      }
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const data = new FormData(form)
      const name = String(data.get('name') || '').trim()
      const phone = String(data.get('phone') || '').trim()
      const service = String(data.get('service') || '').trim()
      const size = String(data.get('size') || '').trim()
      const message = String(data.get('message') || '').trim()

      let firstBad = null
      showError('name', '')
      showError('message', '')
      if (!name) {
        showError('name', 'Please tell us your name.')
        firstBad = firstBad || 'name'
      }
      if (!message && !service) {
        showError('message', 'Pick a board type or tell us what you need.')
        firstBad = firstBad || 'message'
      }
      if (firstBad) {
        form.elements[firstBad].focus()
        return
      }

      const lines = [`Hi ${SITE.name}, I'm ${name}.`]
      if (service) lines.push(`I need: ${service}`)
      if (size) lines.push(`Size: ${size}`)
      if (message) lines.push(message)
      if (phone) lines.push(`My number: ${phone}`)
      window.open(waUrl(lines.join('\n')), '_blank', 'noopener')
    })
  }

  /* ---- Map: loads Google Maps only when asked ----------------------------- */
  // Keeps the page light and sets no third-party cookies until the visitor
  // chooses to see the map.
  document.querySelectorAll('[data-map-load]').forEach((button) => {
    button.addEventListener('click', () => {
      const frame = button.closest('.map-frame')
      if (!frame) return
      const iframe = document.createElement('iframe')
      iframe.src = frame.getAttribute('data-map-src')
      iframe.title = 'Map showing Shaikh Enterprises, Shaikh Complex, Vijayapura'
      iframe.loading = 'lazy'
      iframe.referrerPolicy = 'no-referrer-when-downgrade'
      iframe.allowFullscreen = true
      frame.replaceChildren(iframe)
    })
  })

  /* ---- Footer year -------------------------------------------------------- */
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear())
  })
})()
