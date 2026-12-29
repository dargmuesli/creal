<template>
  <div class="site-width pt-10 pb-16 md:pt-16 md:pb-30">
    <div
      class="[&_h1]:title-1 [&_h2]:title-4 [&_h3]:font-display mx-auto max-w-190 wrap-break-word hyphens-auto [&_.prose]:max-w-none [&_h1]:mb-10 [&_h1]:font-normal max-md:[&_h1]:text-6xl [&_h2]:mt-9 [&_h2]:mb-2.5 [&_h2]:font-normal [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-[1.875rem] [&_h3]:leading-none [&_h3]:font-normal [&_h4]:font-sans [&_h4]:font-semibold [&_ol]:list-none [&_ol]:pl-0 [&_ol>li]:pl-0"
    >
      <VioPagePrivacyPolicy
        :is-enabled="{
          summary: {
            generalNotes: true,
            dataCollection: {
              liability: true,
              method: true,
              use: true,
              rights: true,
            },
            dataCollectionTools: true,
          },
          hostingCdn: {
            external: {
              processingContract: true,
            },
          },
          mandatoryInfo: {
            privacy: true,
            responsible: true,
            storageDuration: true,
            dataSharingUsa: true,
            consentRevocation: true,
            consentRevocationSpecial: true,
            complaint: true,
            portability: true,
            sslTls: true,
            dataChange: true,
            processingRestriction: true,
            opposition: true,
          },
          dataAcquisition: {
            cookies: true,
            log: true,
            contactForm: true,
            contactExternal: true,
            // comments: {
            //   ip: true,
            //   subscribe: true,
            //   storageDuration: true,
            //   legalBasis: true,
            // },
          },
          // newsletter: {
          //   data: true,
          // },
          pluginsTools: {
            cloudflare: true,
            cloudflareTurnstile: true,
            googleAnalytics: true,
            sentry: true,
          },
        }"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
// seo
const { t } = useI18n()
const title = t('title')
useCrealHeadDefault({ title })
</script>

<i18n lang="yaml">
de:
  title: Datenschutzerklärung
en:
  title: Privacy Policy
</i18n>
