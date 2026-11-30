import { brand } from '#shared/brand'
import { profile } from '#shared/profile'

type Node = Record<string, unknown>

interface PageSeo {
  title: string
  description: string
  /** Path with a trailing slash, as GitHub Pages serves it: `/about/`. */
  path: string
  /** Title for link previews, when it should differ from the page title. */
  shareTitle?: string
  /** 1200x630 preview image in `public/`. */
  image?: string
  /** What the page is mainly about: the company unless it says otherwise. */
  about?: 'organization' | 'person'
  pageType?: 'WebPage' | 'AboutPage'
  /** Breadcrumb label, for every page but Home. */
  crumb?: string
  /** Extra schema.org nodes for this page. */
  graph?: Node[]
}

/** Title, description, canonical, link preview and JSON-LD for one page. */
export function usePageSeo(page: PageSeo) {
  const ld = useJsonLd()
  const url = `${ld.siteUrl}${page.path}`
  const image = `${ld.siteUrl}/${page.image ?? 'og-image.png'}`
  const shareTitle = page.shareTitle ?? page.title

  useSeoMeta({
    title: page.title,
    description: page.description,
    author: profile.name,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogTitle: shareTitle,
    ogDescription: page.description,
    ogType: 'website',
    ogUrl: url,
    ogImage: image,
    ogImageSecureUrl: image,
    ogImageType: 'image/png',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: shareTitle,
    ogSiteName: brand.fullName,
    ogLocale: 'en_US',
    twitterCard: 'summary_large_image',
    twitterTitle: shareTitle,
    twitterDescription: page.description,
    twitterImage: image,
    twitterImageAlt: shareTitle,
  })

  const webPage: Node = {
    '@type': page.pageType ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    'name': page.title,
    'description': page.description,
    'inLanguage': 'en',
    'isPartOf': { '@id': ld.websiteId },
    'about': { '@id': page.about === 'person' ? ld.personId : ld.organizationId },
    'primaryImageOfPage': { '@type': 'ImageObject', 'url': image, 'width': 1200, 'height': 630 },
  }

  const graph: Node[] = [ld.organizationSchema, ld.personSchema, ld.websiteSchema, webPage, ...(page.graph ?? [])]

  if (page.crumb) {
    graph.push(ld.getBreadcrumbSchema([
      { name: brand.name, url: `${ld.siteUrl}/` },
      { name: page.crumb, url },
    ]))
  }

  useHead({
    link: [{ rel: 'canonical', href: url }],
    script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }],
  })
}
