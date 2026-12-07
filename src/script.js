const app = document.querySelector('#app')

const escapeHtml = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')

const projectLinks = (links = {}) => {
  const items = [
    ['live', 'Live'],
    ['github', 'Source'],
    ['download', 'Download'],
  ]

  return `<div class="project-links">${items
    .filter(([key]) => links[key])
    .map(
      ([key, label]) =>
        `<a class="text-link" href="${escapeHtml(links[key])}" target="_blank" rel="noreferrer">${label}</a>`,
    )
    .join('')}</div>`
}

const projectCard = (project) => `
  <article class="project-card">
    <div class="project-copy">
      <h3><a href="#/projects/${project.slug}">${escapeHtml(project.title)}</a></h3>
      <p>${escapeHtml(project.summary)}</p>
      <ul class="tag-list" aria-label="Technologies">
        ${project.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join('')}
      </ul>
      ${projectLinks(project.links)}
    </div>
  </article>
`

const homePage = () => `
  <main id="content" class="landing">
    <a class="landing-link" href="#/projects">Projects</a>
  </main>
`

const pageNavigation = (backHref, backLabel) => `
  <nav class="page-nav" aria-label="Page navigation">
    <a href="${backHref}">${backLabel}</a>
    <a class="github-link" href="https://github.com/khde" target="_blank" rel="noreferrer" aria-label="Open khde's GitHub profile">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2.23c-3.22.7-3.9-1.37-3.9-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.57-.3-5.28-1.29-5.28-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.98 10.98 0 0 1 5.75 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.71 5.39-5.29 5.68.42.36.79 1.07.79 2.16v3.23c0 .31.21.67.79.56A11.5 11.5 0 0 0 12 .7Z"/>
      </svg>
      <span>/khde</span>
    </a>
  </nav>
`

const projectsPage = () => `
  <main id="content" class="container projects-page">
    ${pageNavigation('#/', 'Home')}

    <section class="hero hero--simple">
      <h1>Projects</h1>
    </section>

    <section class="project-grid" aria-label="Projects">
      ${projects.map((project) => projectCard(project)).join('')}
    </section>
  </main>
`

const detailPage = (project) => `
  <main id="content" class="container page-main">
    ${pageNavigation('#/projects', 'Projects')}

    <article class="project-detail">
      <header class="detail-header">
        <div>
          <h1>${escapeHtml(project.title)}</h1>
          <p class="detail-summary">${escapeHtml(project.summary)}</p>
        </div>
        ${projectLinks(project.links)}
      </header>

      <div class="detail-content">
        <div class="detail-story">
          ${project.description.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}
        </div>
        <aside>
          <p class="eyebrow">Technologies</p>
          <ul class="tag-list tag-list--vertical">
            ${project.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join('')}
          </ul>
        </aside>
      </div>
    </article>
  </main>
`

const notFoundPage = () => `
  <main id="content" class="container page-main not-found">
    <p class="eyebrow">404</p>
    <h1>Page not found.</h1>
    <p>The requested page does not exist.</p>
    <a class="button" href="#/">Projects</a>
  </main>
`

const projects = [
  {
    slug: 'jenga',
    number: '01',
    title: 'Jenga',
    summary: 'Open-source project management and issue tracking with an integrated AI assistant.',
    description: [
      'Jenga is a project management and issue tracking tool with an integrated AI agent for support and task automation.',
      'The repository contains the Java backend and TypeScript frontend.',
    ],
    tags: ['Java', 'TypeScript'],
    color: 'blue',
    links: {
      github: 'https://github.com/Jenga-PMS/Jenga',
    },
  },
  {
    slug: 'routine-impulse',
    number: '02',
    title: 'Routine Impulse',
    summary: 'A habit and task tracking app for building routines through simple daily actions.',
    description: [
      'Routine Impulse is a habit and task tracking application designed around small daily actions and repeatable routines.',
      'It uses a Quarkus backend and React frontend, with Docker configuration for running the complete application.',
    ],
    tags: ['Java', 'Quarkus', 'React', 'Docker'],
    color: 'violet',
    links: {
      github: 'https://github.com/khde/routine-impulse',
    },
  },
  {
    slug: 'sensory-guard',
    number: '03',
    title: 'Sensory Guard',
    summary: 'An offline desktop app that detects and censors sensitive screen content in real time.',
    description: [
      'Sensory Guard uses an on-device machine learning model to detect sensitive content from a live screen capture and cover matching regions.',
      'The C++ desktop application uses Qt, OpenCV, and ONNX Runtime, with CPU inference and DirectML support on Windows.',
    ],
    tags: ['C++', 'Qt', 'OpenCV', 'ONNX Runtime'],
    color: 'green',
    links: {
      github: 'https://github.com/khde/sensory-guard',
      download: 'https://github.com/khde/sensory-guard/releases/latest',
    },
  },
]

function render() {
  const route = window.location.hash.replace(/^#/, '') || '/'

  if (route === '/' || route === '') {
    app.innerHTML = homePage()
    document.title = 'khde'
  } else if (route === '/projects') {
    app.innerHTML = projectsPage()
    document.title = 'Projects'
  } else if (route.startsWith('/projects/')) {
    const slug = route.split('/')[2]
    const project = projects.find((item) => item.slug === slug)
    app.innerHTML = project ? detailPage(project) : notFoundPage()
    document.title = project ? project.title : 'Page not found'
  } else {
    app.innerHTML = notFoundPage()
    document.title = 'Page not found'
  }

  window.scrollTo({ top: 0, behavior: 'auto' })
}

window.addEventListener('hashchange', render)
render()

document.querySelector('.skip-link').addEventListener('click', (event) => {
  event.preventDefault()
  const content = document.querySelector('#content')
  content.setAttribute('tabindex', '-1')
  content.focus()
})