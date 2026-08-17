import './style.css'
import { categories, formatKyat, shop, type MenuItem } from './menu.ts'

const cupIcon = `
  <svg class="cup" viewBox="0 0 64 64" aria-hidden="true">
    <path class="steam" d="M24 8c0 3 2 4 2 7s-2 4-2 7" />
    <path class="steam" d="M32 6c0 3 2 5 2 8s-2 5-2 8" />
    <path class="steam" d="M40 8c0 3 2 4 2 7s-2 4-2 7" />
    <path d="M16 24h28a2 2 0 0 1 2 2.2l-3.2 22A6 6 0 0 1 36.9 54H23.1a6 6 0 0 1-5.9-5.8L14 26.2A2 2 0 0 1 16 24Z" />
    <path d="M46 28h4a8 8 0 0 1 0 16h-5.2" />
    <path d="M18 58h28" />
  </svg>
`

const renderPrices = (item: MenuItem): string => {
  const [first, ...rest] = item.prices
  if (!first) return ''
  if (rest.length === 0) {
    return `<span class="price">${formatKyat(first.amount)}</span>`
  }

  return `
    <span class="price-pair">
      ${item.prices
        .map(
          (price) => `
            <span class="price-opt">
              <span class="price-label">${price.label}</span>
              <span class="price">${formatKyat(price.amount)}</span>
            </span>
          `,
        )
        .join('')}
    </span>
  `
}

const renderItem = (item: MenuItem): string => `
  <li class="item">
    <div class="item-row">
      <div class="item-copy">
        <p class="item-my">${item.nameMy}</p>
        <p class="item-en">${item.nameEn}${item.note ? ` · ${item.note}` : ''}</p>
      </div>
      <span class="dots" aria-hidden="true"></span>
      ${renderPrices(item)}
    </div>
  </li>
`

const app = document.querySelector<HTMLDivElement>('#app')
if (!app) throw new Error('App root not found')

app.innerHTML = `
  <div class="shell">
    <article class="menu-card">
      <header class="hero">
        ${cupIcon}
        <p class="eyebrow">${shop.kind}</p>
        <h1>${shop.name}</h1>
        <p class="tagline">${shop.tagline}</p>
        <p class="hours">${shop.hours}</p>
      </header>

      <nav class="cats" aria-label="မီနူး အမျိုးအစား">
        ${categories
          .map(
            (category, index) => `
              <a class="cat${index === 0 ? ' is-active' : ''}" href="#${category.id}">
                ${category.titleMy}
              </a>
            `,
          )
          .join('')}
      </nav>

      <main>
        ${categories
          .map(
            (category) => `
              <section class="section" id="${category.id}">
                <header class="section-head">
                  <h2>${category.titleMy}</h2>
                  <span>${category.titleEn}</span>
                </header>
                <ul class="list">
                  ${category.items.map(renderItem).join('')}
                </ul>
              </section>
            `,
          )
          .join('')}
      </main>

      <footer class="foot">
        <p>ကျေးဇူးတင်ပါတယ်။ ထပ်တွေ့ကြမယ်။</p>
        <p class="fine">${shop.note}</p>
      </footer>
    </article>
  </div>
`

const navLinks = [...app.querySelectorAll<HTMLAnchorElement>('.cat')]
const sections = [...app.querySelectorAll<HTMLElement>('.section')]

const setActive = (id: string) => {
  for (const link of navLinks) {
    link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`)
  }
}

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

    if (visible?.target.id) setActive(visible.target.id)
  },
  { rootMargin: '-30% 0px -55% 0px', threshold: [0.2, 0.4, 0.6] },
)

for (const section of sections) observer.observe(section)

for (const link of navLinks) {
  link.addEventListener('click', (event) => {
    const id = link.getAttribute('href')?.slice(1)
    const target = id ? document.getElementById(id) : null
    if (!target) return
    event.preventDefault()
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setActive(id!)
  })
}
