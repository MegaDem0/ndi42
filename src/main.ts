import './style.css'

interface Subject {
  title: string
  desc: string
  badge: string
}

const subjects: Subject[] = [
  {
    title: 'Le Musée des réussites',
    desc: 'Raconter 2006–2046 à travers un musée numérique : salles, collections, visites guidées.',
    badge: 'Nouveau',
  },
  {
    title: "L'explorateur en conditions extrêmes",
    desc: 'Assistance, cockpit et alertes pour un raid de 121 jours dans le désert du Namib.',
    badge: 'Réédition 2018',
  },
  {
    title: "Suivre l'activité des surfeurs",
    desc: 'Collecter et visualiser des données utiles à Surfrider pour défendre la qualité des eaux.',
    badge: 'Réédition 2020',
  },
]

const defis = [
  'All in sur l’expérience utilisateur',
  'curl-moi ça',
  'IA qu’à demander (MCP)',
  'Data Detective',
  'Développez façon TPS',
  'Getlink — Mission sous la Manche',
]

const subjectCards = subjects
  .map(
    (s, i) => `
    <article class="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-slate-600">
      <div class="mb-3 flex items-center justify-between gap-3">
        <span class="flex h-8 w-8 items-center justify-center rounded-full bg-sky-500/15 text-sm font-bold text-sky-400">${i + 1}</span>
        <span class="rounded-full border border-slate-700 px-2.5 py-0.5 text-xs font-medium text-slate-400">${s.badge}</span>
      </div>
      <h3 class="text-lg font-semibold text-slate-100">${s.title}</h3>
      <p class="mt-2 text-sm leading-relaxed text-slate-400">${s.desc}</p>
    </article>`,
  )
  .join('')

const defiItems = defis
  .map(
    (d) => `
    <label class="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-800 px-3 py-2.5 text-sm transition hover:bg-slate-800/50">
      <input type="checkbox" data-defi class="h-4 w-4 accent-sky-500" />
      <span class="text-slate-300">${d}</span>
    </label>`,
  )
  .join('')

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="min-h-screen">
    <header class="border-b border-slate-800/80">
      <div class="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <div class="flex items-center gap-3">
          <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500 font-black text-slate-950">42</span>
          <div>
            <p class="text-sm font-semibold text-slate-100">Équipe 42</p>
            <p class="text-xs text-slate-500">Nuit de l’Info 2026</p>
          </div>
        </div>
        <span class="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-400">20<sup>e</sup> édition</span>
      </div>
    </header>

    <main class="mx-auto max-w-5xl px-6 py-14">
      <section class="max-w-2xl">
        <p class="text-sm font-medium uppercase tracking-widest text-sky-400">3 et 4 décembre 2026</p>
        <h1 class="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Une nuit pour construire,<br />
          <span class="text-sky-400">de 16h39 à 08h01.</span>
        </h1>
        <p class="mt-4 text-lg leading-relaxed text-slate-400">
          Base de travail de l’équipe 42 : Vite + TypeScript + Tailwind.
          Choisissez un sujet national, puis 5 défis maximum.
        </p>
      </section>

      <section class="mt-12">
        <h2 class="text-sm font-semibold uppercase tracking-wider text-slate-500">Sujets nationaux</h2>
        <div class="mt-4 grid gap-4 sm:grid-cols-3">${subjectCards}</div>
      </section>

      <section class="mt-12">
        <div class="flex items-end justify-between gap-4">
          <div>
            <h2 class="text-sm font-semibold uppercase tracking-wider text-slate-500">Sélection des défis</h2>
            <p class="mt-1 text-xs text-slate-500">Règle officielle : 5 défis maximum par équipe.</p>
          </div>
          <span class="rounded-lg border border-slate-700 px-3 py-1 text-sm font-semibold text-sky-400" data-count>0/5</span>
        </div>
        <div class="mt-4 grid gap-2 sm:grid-cols-2">${defiItems}</div>
      </section>
    </main>

    <footer class="border-t border-slate-800/80">
      <div class="mx-auto max-w-5xl px-6 py-6 text-xs text-slate-500">
        Équipe 42 — La Nuit de l’Info 2026. Bonne nuit et bon code.
      </div>
    </footer>
  </div>
`

const MAX_DEFIS = 5
const boxes = Array.from(document.querySelectorAll<HTMLInputElement>('input[data-defi]'))
const countEl = document.querySelector<HTMLElement>('[data-count]')!

function updateDefis(): void {
  const checked = boxes.filter((box) => box.checked)
  countEl.textContent = `${checked.length}/${MAX_DEFIS}`

  for (const box of boxes) {
    const disabled = checked.length >= MAX_DEFIS && !box.checked
    box.disabled = disabled
    box.closest('label')?.classList.toggle('opacity-40', disabled)
  }
}

for (const box of boxes) box.addEventListener('change', updateDefis)
updateDefis()
