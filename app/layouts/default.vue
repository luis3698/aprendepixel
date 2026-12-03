<template>
  <div class="flex min-h-dvh flex-col">
    <a href="#contenido" class="skip-link">Saltar al contenido</a>
    <DemoBanner />
    <ClientOnly><OfflineBanner /></ClientOnly>
    <AppHeader />
    <ClientOnly><AnnouncementBanner /></ClientOnly>
    <main id="contenido" class="mx-auto w-full max-w-6xl flex-1 px-4 py-8" tabindex="-1">
      <slot />
    </main>
    <AppFooter />
    <RewardToasts />
    <RewardCelebration />
    <ClientOnly><ChatTutor /></ClientOnly>
    <ClientOnly><SurveyPrompt /></ClientOnly>
  </div>
</template>
