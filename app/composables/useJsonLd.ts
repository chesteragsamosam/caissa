import { brand } from '#shared/brand'
import { profile } from '#shared/profile'
import { services } from '#shared/services'

type Node = Record<string, unknown>

/**
 * Schema.org nodes, joined by `@id`. CAISSA is the main entity: the website,
 * every page and every service point back to it, and Chester is its founder.
 */
export function useJsonLd() {
  const config = useRuntimeConfig()
  const siteUrl = config.public.siteUrl.replace(/\/+$/, '')
  const organizationId = `${siteUrl}/#organization`
  const personId = `${siteUrl}/#person`
  const websiteId = `${siteUrl}/#website`

  const address = {
    '@type': 'PostalAddress',
    'addressLocality': 'Lipa City',
    'addressRegion': 'Batangas',
    'addressCountry': 'PH',
  }

  const organizationSchema: Node = {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': organizationId,
    'name': brand.fullName,
    'alternateName': [brand.name, `${brand.name} IT Services`],
    'slogan': brand.tagline,
    'description': brand.summary,
    'disambiguatingDescription': `IT services practice in Lipa City, Philippines. The name stands for ${brand.meaning}.`,
    'url': `${siteUrl}/`,
    'logo': {
      '@type': 'ImageObject',
      '@id': `${siteUrl}/#logo`,
      'url': `${siteUrl}/logo.png`,
      'width': 512,
      'height': 512,
      'caption': brand.fullName,
    },
    'image': `${siteUrl}/og-image.png`,
    'email': profile.contact.email,
    'telephone': profile.contact.phone,
    address,
    'areaServed': [{ '@type': 'Country', 'name': 'Philippines' }, 'Worldwide'],
    'founder': { '@id': personId },
    'contactPoint': {
      '@type': 'ContactPoint',
      'contactType': 'sales',
      'email': profile.contact.email,
      'telephone': profile.contact.phone,
      'url': `${siteUrl}/#quote`,
      'availableLanguage': ['English', 'Filipino'],
    },
    // Ordered so the primary offer leads: the catalog reads software first.
    'knowsAbout': services.flatMap(s => s.items),
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': `${brand.name} services`,
      'itemListElement': services.map(service => ({
        '@type': 'Offer',
        'itemOffered': {
          '@type': 'Service',
          '@id': `${siteUrl}/services/${service.slug}/#service`,
          'name': service.title,
          'url': `${siteUrl}/services/${service.slug}/`,
          'description': `${service.outcome} Includes: ${service.items.join(', ')}.`,
          'provider': { '@id': organizationId },
          'areaServed': [{ '@type': 'Country', 'name': 'Philippines' }, 'Worldwide'],
        },
      })),
    },
  }

  const personSchema: Node = {
    '@type': 'Person',
    '@id': personId,
    'name': profile.name,
    'givenName': 'Chester',
    'familyName': 'Agsamosam',
    'jobTitle': [`Founder of ${brand.name}`, profile.title],
    'description': profile.headline,
    'url': `${siteUrl}/about/`,
    'image': `${siteUrl}/${profile.photo.src}`,
    'email': profile.contact.email,
    'telephone': profile.contact.phone,
    'nationality': { '@type': 'Country', 'name': 'Philippines' },
    address,
    'worksFor': [
      { '@id': organizationId },
      { '@type': 'Organization', 'name': 'Ascendion', 'url': 'https://ascendion.com' },
    ],
    'alumniOf': profile.education.map(edu => ({
      '@type': 'EducationalOrganization',
      'name': edu.school.split(' (')[0],
      'description': edu.degree,
    })),
    'sameAs': [
      profile.contact.linkedin,
      profile.contact.portfolio,
      'https://github.com/chesteragsamosam',
    ],
    'knowsAbout': profile.skills.flatMap(s => [...s.items]),
    'knowsLanguage': profile.languages.map(l => ({ '@type': 'Language', 'name': l.name })),
  }

  const websiteSchema: Node = {
    '@type': 'WebSite',
    '@id': websiteId,
    'name': brand.name,
    'alternateName': brand.fullName,
    'url': `${siteUrl}/`,
    'description': brand.summary,
    'inLanguage': 'en',
    'publisher': { '@id': organizationId },
  }

  function getBreadcrumbSchema(items: Array<{ name: string, url: string }>): Node {
    return {
      '@type': 'BreadcrumbList',
      'itemListElement': items.map((item, index) => ({
        '@type': 'ListItem',
        'position': index + 1,
        'name': item.name,
        'item': item.url,
      })),
    }
  }

  return {
    siteUrl,
    organizationId,
    personId,
    websiteId,
    organizationSchema,
    personSchema,
    websiteSchema,
    getBreadcrumbSchema,
  }
}
