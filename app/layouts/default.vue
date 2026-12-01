<template>
  <div>
    <!-- The pets follow the mouse, so they only make sense with a pointer. -->
    <SitePet class="hidden md:block" />
    <div class="relative z-10">
      <SiteNav />
      <slot />
      <SiteFooter />
    </div>
    <SiteChat />
    <!-- Last, so it sits above the nav, the pets and the chat launcher. -->
    <SitePageLoader />
  </div>
</template>
