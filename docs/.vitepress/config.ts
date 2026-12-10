import { defineConfig } from 'vitepress'

const configuredBase = process.env.VITEPRESS_BASE ?? '/'
const base = configuredBase.endsWith('/') ? configuredBase : `${configuredBase}/`

export default defineConfig({
  title: 'Expressive for Laravel PHP',
  description: 'Typed Objects for Eloquent',
  base,
  head: [
    ['link', { rel: 'icon', href: `${base}favicon.ico`, sizes: '48x48' }],
    ['link', { rel: 'icon', type: 'image/png', href: `${base}favicon-32x32.png`, sizes: '32x32' }],
    ['link', { rel: 'apple-touch-icon', href: `${base}apple-touch-icon.png` }],
    ['meta', { name: 'theme-color', content: '#1c1917' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Expressive for Laravel PHP' }],
    ['meta', { property: 'og:description', content: 'Typed Objects for Eloquent' }],
    ['meta', { property: 'og:image', content: 'https://laravel-expressive.wendelladriel.com/banner.png' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: 'Expressive for Laravel PHP' }],
    ['meta', { name: 'twitter:description', content: 'Typed Objects for Eloquent' }],
    ['meta', { name: 'twitter:image', content: 'https://laravel-expressive.wendelladriel.com/banner.png' }],
  ],
  markdown: {
    theme: {
      light: 'solarized-light',
      dark: 'kanagawa-dragon',
    },
  },
  themeConfig: {
    logo: '/icon.png',
    nav: [
      { text: 'Guide', link: '/getting-started/installation' },
      { text: 'Relationships', link: '/basics/relationships' },
      { text: 'Generator', link: '/commands/generator' },
    ],
    sidebar: [
      { text: 'Overview', link: '/overview' },
      {
        text: 'Getting Started',
        items: [
          { text: 'Installation', link: '/getting-started/installation' },
          { text: 'Configuration', link: '/getting-started/configuration' },
          { text: 'Changelog', link: '/getting-started/changelog' },
          { text: 'Resources', link: '/getting-started/resources' },
        ],
      },
      {
        text: 'The Basics',
        items: [
          { text: 'Defining Expressive Classes', link: '/basics/defining-expressives' },
          { text: 'Converting Models', link: '/basics/converting-models' },
          { text: 'Relationships', link: '/basics/relationships' },
          { text: 'Serialization', link: '/basics/serialization' },
          { text: 'Persistence', link: '/basics/persistence' },
        ],
      },
      {
        text: 'Commands',
        items: [
          { text: 'Generating Expressive Classes', link: '/commands/generator' },
          { text: 'Syncing Generated Classes', link: '/commands/syncing' },
        ],
      },
    ],
    search: {
      provider: 'local',
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/wendelladriel/laravel-expressive' },
    ],
    editLink: {
      pattern: 'https://github.com/wendelladriel/laravel-expressive/edit/main/docs/:path',
      text: 'Edit this page on GitHub',
    },
  },
})
