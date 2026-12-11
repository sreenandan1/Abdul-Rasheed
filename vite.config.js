import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

// Update SITE_URL when connecting a custom domain (e.g. https://ozfero.info/)
const rawSiteUrl = process.env.SITE_URL || 'https://ozfero.info/'
const SITE_URL = rawSiteUrl.endsWith('/') ? rawSiteUrl : `${rawSiteUrl}/`

const SEO_ROUTES = [
  {
    slug: 'about',
    title: 'About Abdul Rasheed | Founder & CEO (WE4V Events LLC, Wave N Pixel Events Management)',
    description: 'Learn about Abdul Rasheed — Dubai-based event and project management leader with over six years of leadership experience, Founder & CEO of WE4V Events LLC and Wave N Pixel Events Management.',
    breadcrumb: 'About',
    priority: '0.9'
  },
  {
    slug: 'ventures',
    title: 'Companies & Ventures | WE4V Events LLC, Wave N Pixel Events Management, Kickform & Ozfero',
    description: 'Explore Abdul Rasheed’s Dubai ventures: WE4V Events LLC, Wave N Pixel Events Management, Kickform Sports Academy, and Ozfero Digital Solutions.',
    breadcrumb: 'Companies & Ventures',
    priority: '0.9'
  },
  {
    slug: 'products',
    title: 'Attendance & Payroll Application | Ozfero Digital Solutions',
    description: 'Explore the Attendance & Payroll Application by Ozfero Digital Solutions, a workforce management solution for employee attendance, staff monitoring, and payroll.',
    breadcrumb: 'Products',
    priority: '0.8'
  },
  {
    slug: 'moments',
    title: 'Moments & Community | Abdul Rasheed in Dubai, UAE',
    description: 'Highlights from Dubai Run on Sheikh Zayed Road, podcast entrepreneurship interviews, international tech expos, and Dubai Fitness Challenge.',
    breadcrumb: 'Moments',
    priority: '0.7'
  },
  {
    slug: 'faq',
    title: 'FAQ | Abdul Rasheed — Dubai Entrepreneur & Executive Leader',
    description: 'Frequently asked questions about Abdul Rasheed, WE 4 V Events, Wave N Pixel, Kickform Sports Academy, and Ozfero Digital Solutions.',
    breadcrumb: 'FAQ',
    priority: '0.7'
  },
  {
    slug: 'contact',
    title: 'Contact & Book a Meeting | Abdul Rasheed (Dubai, UAE)',
    description: 'Connect with Abdul Rasheed for corporate events, event production, sports partnerships, or software projects. Call +971 58 593 3958 or book via WhatsApp.',
    breadcrumb: 'Contact',
    priority: '0.8'
  }
]

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function seoPlugin() {
  let outDir = 'dist'
  return {
    name: 'ashique-seo-prerender-v2',
    configResolved(config) {
      outDir = config.build.outDir || 'dist'
    },
    transformIndexHtml(html) {
      return html.replace(/__SITE_URL__/g, SITE_URL)
    },
    closeBundle() {
      const distPath = path.resolve(outDir)
      const indexFile = path.join(distPath, 'index.html')
      if (!fs.existsSync(indexFile)) return

      const baseHtml = fs.readFileSync(indexFile, 'utf8')
      const today = new Date().toISOString().slice(0, 10)

      for (const route of SEO_ROUTES) {
        const routeUrl = `${SITE_URL}${route.slug}/`
        const safeTitle = escapeHtml(route.title)
        const safeDesc = escapeHtml(route.description)

        const breadcrumbSchema = JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
            { '@type': 'ListItem', position: 2, name: route.breadcrumb, item: routeUrl }
          ]
        })

        const pageHtml = baseHtml
          .replace('<meta name="asset-prefix" content="." />', '<meta name="asset-prefix" content=".." />')
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
          .replace(/<meta name="title" content="[^"]*" \/>/, `<meta name="title" content="${safeTitle}" />`)
          .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${safeDesc}" />`)
          .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${routeUrl}" />`)
          .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${routeUrl}" />`)
          .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${safeTitle}" />`)
          .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${safeDesc}" />`)
          .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${safeTitle}" />`)
          .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${safeDesc}" />`)
          .replace(/(src|href)="\.\/assets\//g, '$1="../assets/')
          .replace(/(src|href)="\.\/favicon/g, '$1="../favicon')
          .replace(/(src|href)="\.\/site\.webmanifest"/g, '$1="../site.webmanifest"')
          .replace('</head>', `  <script type="application/ld+json">${breadcrumbSchema}</script>\n</head>`)

        const routeDir = path.join(distPath, route.slug)
        fs.mkdirSync(routeDir, { recursive: true })
        fs.writeFileSync(path.join(routeDir, 'index.html'), pageHtml, 'utf8')
      }

      const sitemapUrls = [
        { loc: SITE_URL, changefreq: 'weekly', priority: '1.0' },
        ...SEO_ROUTES.map((r) => ({
          loc: `${SITE_URL}${r.slug}/`,
          changefreq: 'monthly',
          priority: r.priority
        }))
      ]

      const sitemapXml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...sitemapUrls.map(
          (u) =>
            `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
        ),
        '</urlset>',
        ''
      ].join('\n')

      fs.writeFileSync(path.join(distPath, 'sitemap.xml'), sitemapXml, 'utf8')

      const robotsTxt = [
        '# https://www.robotstxt.org/robotstxt.html',
        'User-agent: *',
        'Allow: /',
        '',
        `Sitemap: ${SITE_URL}sitemap.xml`,
        ''
      ].join('\n')

      fs.writeFileSync(path.join(distPath, 'robots.txt'), robotsTxt, 'utf8')
    }
  }
}

export default defineConfig({
  plugins: [react(), seoPlugin()],
  base: './'
})
