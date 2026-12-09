const app = document.querySelector('#app')

const escapeHtml = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')

const moonIcon = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.2 15.3A8.5 8.5 0 0 1 8.7 3.8 8.5 8.5 0 1 0 20.2 15.3Z"/>
  </svg>`

const sunIcon = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="3.5"/>
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>
  </svg>`

const getStoredTheme = () => {
  try {
    return localStorage.getItem('theme')
  } catch {
    return null
  }
}

const applyTheme = (theme) => {
  const nextTheme = theme === 'light' ? 'light' : 'dark'
  document.documentElement.dataset.theme = nextTheme
  document.querySelector('[data-theme-toggle]')?.setAttribute('aria-label', `Switch to ${nextTheme === 'dark' ? 'light' : 'dark'} mode`)
  const themeIcon = document.querySelector('[data-theme-icon]')
  if (themeIcon) themeIcon.innerHTML = nextTheme === 'dark' ? sunIcon : moonIcon

  try {
    localStorage.setItem('theme', nextTheme)
  } catch {
    // Theme persistence is optional when storage is unavailable.
  }
}

const siteHeader = (active = 'projects') => `
  <header class="site-header">
    <a class="brand" href="#/" aria-label="khde home">khde<span aria-hidden="true">.</span></a>
    <nav class="main-nav" aria-label="Main navigation">
      <a href="#/projects" ${active === 'projects' ? 'aria-current="page"' : ''}>Projects</a>
      <a href="#/about" ${active === 'about' ? 'aria-current="page"' : ''}>About</a>
      <button class="theme-toggle" type="button" data-theme-toggle aria-label="Switch theme">
        <span data-theme-icon>${document.documentElement.dataset.theme === 'light' ? moonIcon : sunIcon}</span>
      </button>
    </nav>
  </header>`

const projectLinks = (links = {}) => {
  const items = [
    ['github', 'Source code'],
    ['live', 'Visit'],
    ['download', 'Download'],
  ]

  return `<div class="project-links">${items
    .filter(([key]) => links[key])
    .map(
      ([key, label]) =>
        `<a class="text-link" href="${escapeHtml(links[key])}" target="_blank" rel="noreferrer">${label}<span aria-hidden="true"> ↗</span></a>`,
    )
    .join('')}</div>`
}

const projectCard = (project) => `
  <article class="project-card">
     <div class="project-copy">
       <h2><a href="#/projects/${escapeHtml(project.slug)}">${escapeHtml(project.title)}</a></h2>
      <p>${escapeHtml(project.summary)}</p>
      <ul class="tag-list" aria-label="Technologies">
        ${project.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join('')}
      </ul>
      <div class="project-actions">
        <a class="project-detail-link" href="#/projects/${escapeHtml(project.slug)}">Project details <span aria-hidden="true">→</span></a>
        ${projectLinks(project.links)}
      </div>
    </div>
  </article>`

const homePage = () => `
  ${siteHeader('home')}
  <main id="content" class="landing-page">
    <section class="landing-content">
       <h1>khde<span aria-hidden="true">.</span></h1>
      <nav class="landing-nav" aria-label="Site sections">
        <a href="#/projects">
          <span>Projects</span>
          <span aria-hidden="true">→</span>
        </a>
        <a href="#/about">
          <span>About</span>
          <span aria-hidden="true">→</span>
        </a>
      </nav>
    </section>
  </main>`

const projectsPage = () => `
  ${siteHeader('projects')}
  <main id="content" class="container projects-page">
    <section class="hero">
      <h1>Projects</h1>
    </section>

    <section class="project-grid" aria-label="Selected projects">
      ${projects.map((project) => projectCard(project)).join('')}
    </section>
  </main>`

const detailPage = (project) => `
  ${siteHeader('projects')}
  <main id="content" class="container page-main">
    <a class="back-link" href="#/projects">← All projects</a>

    <article class="project-detail">
      <header class="detail-header">
        <div>
           <h1>${escapeHtml(project.title)}</h1>
           <p class="detail-summary">${escapeHtml(project.summary)}</p>
           <div class="detail-actions">${projectLinks(project.links)}</div>
         </div>
       </header>

      <div class="detail-content">
        <div class="detail-story">
          <p>${escapeHtml(project.description)}</p>
          <h2>Highlights</h2>
          <ul class="highlight-list">
            ${project.highlights.map((highlight) => `<li>${escapeHtml(highlight)}</li>`).join('')}
          </ul>
        </div>
        <aside>
          <p class="eyebrow">Technologies</p>
          <ul class="tag-list tag-list--vertical">
            ${project.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join('')}
          </ul>
        </aside>
      </div>
      </article>
  </main>`

const aboutPage = () => `
  ${siteHeader('about')}
  <main id="content" class="container about-page">
    <section class="about-copy">
      <h1>About</h1>
      <p>A personal space for things I make and share.</p>
      <p>
        <a class="about-link" href="https://github.com/khde" target="_blank" rel="noreferrer">
          <svg class="github-logo" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.2c-3.22.7-3.9-1.37-3.9-1.37-.53-1.34-1.29-1.69-1.29-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.18 1.77 1.18 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.28-5.27-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.93 10.93 0 0 1 5.75 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.42-2.71 5.39-5.29 5.68.42.36.79 1.07.79 2.16v3.22c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z"/>
          </svg>
          <span>GitHub</span>
        </a>
      </p>
    </section>
  </main>`

const notFoundPage = () => `
  ${siteHeader('projects')}
  <main id="content" class="container page-main not-found">
    <p class="eyebrow">404</p>
    <h1>Page not found.</h1>
    <p>The requested page does not exist.</p>
    <a class="button" href="#/">Back to start</a>
  </main>`

const projects = [
  {
    slug: 'sensory-guard',
    title: 'Sensory Guard',
     summary: 'An offline desktop application for real-time screen-content detection and configurable on-screen masking.',
    description: 'Sensory Guard captures the screen, runs an on-device ONNX model, and covers detected regions without sending frames to a server. The interface provides category selection, sensitivity controls, processing-rate controls, and solid, blur, or pixelation masking.',
    highlights: [
      'Real-time screen capture and detection',
      'Offline ONNX inference with CPU and Windows DirectML support',
      'Solid, blur, and pixelation masking modes',
      'Qt interface with adjustable detection controls',
    ],
    tags: ['C++', 'Qt', 'OpenCV', 'ONNX Runtime'],
    links: {
      github: 'https://github.com/khde/sensory-guard',
      download: 'https://github.com/khde/sensory-guard/releases/latest',
    },
  },
  {
    slug: 'routine-impulse',
    title: 'Routine Impulse',
     summary: 'A habit and task tracker organized around small daily actions and repeatable routines.',
    description: 'Routine Impulse combines a React frontend with a Quarkus backend for managing habits, tasks, and routine progress. The repository includes Docker-based setup and a development workflow for running the frontend and backend independently.',
    highlights: [
      'Habit and task tracking built around daily routines',
      'React frontend and Quarkus backend',
      'Environment-based JWT and database configuration',
      'Containerized setup with Docker Compose',
    ],
    tags: ['Java', 'Quarkus', 'React', 'Docker'],
    links: {
      live: 'https://routine-impulse.khdevl.de',
      github: 'https://github.com/khde/routine-impulse',
    },
  },
  {
    slug: 'mbracer',
    title: 'MBRacer',
    summary: 'A playable x86 boot-sector racing game contained in just 477 bytes, written entirely in assembly.',
    description: 'MBRacer is an improved iteration of MBRace: a minimalist racing game that runs directly from a boot sector without an operating system. Written for NASM, it uses BIOS interrupts for input and drawing while fitting the entire game into 477 bytes.',
    highlights: [
      'Playable game that boots without an operating system',
      'Entire implementation constrained to 477 bytes',
      'Direct BIOS interrupt programming and VGA output',
      'Reproducible NASM build and QEMU workflow',
    ],
    tags: ['x86 Assembly', 'NASM', 'BIOS', 'QEMU'],
    links: {
      github: 'https://github.com/khde/MBRacer',
    },
  },
  {
    slug: 'jenga',
    title: 'Jenga',
     summary: 'Open-source project management and issue tracking with an integrated AI assistant.',
    description: 'Jenga is a free project-management and issue-tracking platform. It combines a Java backend, TypeScript frontend, and an AI assistant intended to support users and automate selected project tasks.',
    highlights: [
      'Project management and issue tracking',
      'Integrated AI assistant for support and task automation',
      'Java backend and TypeScript frontend',
      'Open-source, multi-contributor architecture',
    ],
    tags: ['Java', 'TypeScript', 'Docker'],
    links: {
      github: 'https://github.com/Jenga-PMS/Jenga',
    },
  },
]

function render() {
  const route = window.location.hash.replace(/^#/, '') || '/'

  if (route === '/' || route === '') {
    app.innerHTML = homePage()
  } else if (route === '/projects') {
    app.innerHTML = projectsPage()
  } else if (route === '/about') {
    app.innerHTML = aboutPage()
  } else if (route.startsWith('/projects/')) {
    const slug = route.split('/')[2]
    const project = projects.find((item) => item.slug === slug)
    app.innerHTML = project ? detailPage(project) : notFoundPage()
  } else {
    app.innerHTML = notFoundPage()
  }

  applyTheme(document.documentElement.dataset.theme || getStoredTheme() || 'dark')
  window.scrollTo({ top: 0, behavior: 'auto' })
}

app.addEventListener('click', (event) => {
  if (event.target.closest('[data-theme-toggle]')) {
    applyTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light')
  }
})

window.addEventListener('hashchange', render)
applyTheme(getStoredTheme() || 'dark')
render()

document.querySelector('.skip-link').addEventListener('click', (event) => {
  event.preventDefault()
  const content = document.querySelector('#content')
  content.setAttribute('tabindex', '-1')
  content.focus()
})