<script setup lang="ts">
import { portfolioNote, projects } from '#shared/portfolio'
import { profile } from '#shared/profile'

const { siteUrl } = useJsonLd()

usePageSeo({
  title: 'Portfolio | Software Projects & Demonstrations | CAISSA',
  description: 'Working software from CAISSA: our own statically generated site on edge infrastructure, and four live AI assistant demonstrations built around fictional businesses. Plus the production delivery history behind the practice.',
  path: '/portfolio/',
  crumb: 'Portfolio',
  graph: [{
    '@type': 'ItemList',
    '@id': `${siteUrl}/portfolio/#list`,
    'name': 'CAISSA projects and demonstrations',
    'numberOfItems': projects.length,
    'itemListElement': projects.map((project, i) => ({
      '@type': 'ListItem',
      'position': i + 1,
      'item': {
        '@type': 'SoftwareApplication',
        'name': project.name,
        'applicationCategory': 'BusinessApplication',
        'description': project.solution,
        'url': `${siteUrl}${project.href}`,
      },
    })),
  }],
})
</script>

<template>
  <main id="main">
    <section class="on-dark relative isolate overflow-hidden">
      <SiteParticles />
      <div class="section-wrap pb-14 pt-13 lg:pb-18 lg:pt-20">
        <div data-quiet>
          <p class="eyebrow">Portfolio</p>
          <h1 class="display max-w-[50rem]">Software you can open, not screenshots.</h1>
          <p class="lede mt-6 !max-w-[43.75rem]">{{ portfolioNote }}</p>
        </div>
      </div>
    </section>

    <SitePortfolio :show-note="false" />

    <!--
      Production delivery history. This is employment experience rather than
      CAISSA client work, and is labelled as such: the systems themselves are
      covered by employer confidentiality and are not published here.
    -->
    <section class="section bg-cloud" aria-labelledby="background-heading">
      <div class="section-wrap">
        <p class="eyebrow">Background</p>
        <h2 id="background-heading" class="h2">Where the delivery experience comes from.</h2>
        <p class="mt-4.5 max-w-[43.75rem] text-mute">
          Alongside CAISSA, the founder has spent nine years building and maintaining production
          web applications, including five on one of the most used digital wallets in the
          Philippines. Those systems belong to their employers and cannot be shown here, but the
          engineering standards they demanded are the ones applied to client work.
        </p>

        <ul class="mt-9 grid gap-4 md:grid-cols-3 lg:gap-6">
          <li v-for="company in profile.companies" :key="company.id" class="card !bg-surface">
            <h3 class="h3">{{ company.company }}</h3>
            <p class="mt-1.5 text-sm font-semibold text-dim">{{ company.tenure }} · {{ company.span }}</p>
            <ul class="mt-4 space-y-2.5">
              <li v-for="role in company.roles" :key="role.title" class="text-[0.9375rem]">
                <p class="font-semibold">{{ role.title }}</p>
                <p class="mt-1 text-mute">{{ role.points[0] }}</p>
              </li>
            </ul>
          </li>
        </ul>

        <p class="mt-8 text-[0.9375rem] text-dim">
          Detailed delivery history is in the
          <a :href="profile.resume.file" :download="profile.resume.name" class="link">résumé</a>
          and on
          <a :href="profile.contact.linkedin" target="_blank" rel="noopener noreferrer" class="link">LinkedIn</a>.
        </p>
      </div>
    </section>

    <SiteContact />
  </main>
</template>
