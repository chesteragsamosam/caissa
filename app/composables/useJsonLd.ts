import { brand } from '#shared/brand'
import { profile } from '#shared/profile'

export function useJsonLd() {
  const config = useRuntimeConfig()
  const siteUrl = config.public.siteUrl.replace(/\/+$/, '')
  const personId = `${siteUrl}/#person`
  const websiteId = `${siteUrl}/#website`
  const businessId = `${siteUrl}/#service`

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId,
    name: profile.name,
    alternateName: ['Chester Agsamosam', 'CA', 'chesteragsamosam'],
    givenName: 'Chester',
    familyName: 'Agsamosam',
    jobTitle: [profile.title, 'AI Engineer'],
    hasOccupation: {
      '@type': 'Occupation',
      name: profile.title,
      occupationLocation: { '@type': 'Country', name: 'Philippines' },
      skills: 'AI agents, tool calling, Model Context Protocol, retrieval-augmented generation, workflow automation, LLM integration, TypeScript, full-stack web engineering',
    },
    description: profile.headline,
    url: siteUrl,
    image: `${siteUrl}/${profile.photo.src}`,
    email: profile.contact.email,
    telephone: profile.contact.phone,
    nationality: {
      '@type': 'Country',
      name: 'Philippines',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lipa City',
      addressRegion: 'Batangas',
      addressCountry: 'PH',
    },
    worksFor: {
      '@type': 'Organization',
      name: 'Ascendion',
      url: 'https://ascendion.com',
    },
    alumniOf: profile.education.map((edu) => ({
      '@type': 'EducationalOrganization',
      name: edu.school.split(' (')[0],
      description: edu.degree,
    })),
    sameAs: [
      profile.contact.linkedin,
      'https://github.com/chesteragsamosam',
    ],
    knowsAbout: [
      'AI Agents',
      'Agentic Engineering',
      'Agentic AI',
      'Large Language Models',
      'LLM Integration',
      'Tool Calling',
      'Workflow Automation',
      'Retrieval-Augmented Generation',
      'Model Context Protocol',
      'Prompt Engineering',
      'AI Evaluation',
      'Cloudflare Workers',
      'Vue.js',
      'Vue 3',
      'TypeScript',
      'JavaScript',
      'Svelte',
      'Tailwind CSS',
      'Laravel',
      'Web Application Development',
      'Digital Wallet Platforms',
      'Web Components',
      'Nuxt.js',
      'Full-Stack Engineering',
    ],
    knowsLanguage: profile.languages.map((l) => ({
      '@type': 'Language',
      name: l.name,
    })),
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId,
    name: brand.fullName,
    alternateName: brand.name,
    url: siteUrl,
    description: brand.description,
    inLanguage: 'en-US',
    publisher: {
      '@id': businessId,
    },
    author: {
      '@id': personId,
    },
  }

  const profilePageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${siteUrl}/about/#profilepage`,
    url: `${siteUrl}/about/`,
    name: `About ${brand.name} and ${profile.name}`,
    isPartOf: {
      '@id': websiteId,
    },
    about: {
      '@id': personId,
    },
    mainEntity: {
      '@id': personId,
    },
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': businessId,
    'name': brand.fullName,
    'alternateName': brand.name,
    'slogan': brand.tagline,
    'logo': `${siteUrl}/logo.png`,
    'url': siteUrl,
    'description': brand.description,
    'image': `${siteUrl}/og-image.png`,
    'email': profile.contact.email,
    'telephone': profile.contact.phone,
    'founder': { '@id': personId },
    'address': {
      '@type': 'PostalAddress',
      'addressLocality': 'Lipa City',
      'addressRegion': 'Batangas',
      'addressCountry': 'PH',
    },
    'areaServed': 'Worldwide',
    'knowsAbout': ['Custom software', 'Cloud infrastructure', 'AI chatbots', 'AI receptionists', 'AI shopping assistants', 'Lead qualification', 'Retrieval-augmented generation', 'Workflow automation', 'Website development'],
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': 'Services',
      'itemListElement': profile.services.map(service => ({
        '@type': 'Offer',
        'itemOffered': {
          '@type': 'Service',
          'name': service.title,
          'description': service.outcome,
          'provider': { '@id': businessId },
        },
      })),
    },
  }

  function getBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: item.url,
      })),
    }
  }

  return {
    personSchema,
    websiteSchema,
    profilePageSchema,
    serviceSchema,
    getBreadcrumbSchema,
    siteUrl,
  }
}
