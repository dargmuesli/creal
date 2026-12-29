<template>
  <div
    v-if="status === 'sent'"
    ref="sentBox"
    class="border-paper border-2 p-6"
    tabindex="-1"
  >
    <h2 class="title-3">{{ t('sentTitle') }}</h2>
    <p class="lead mt-3 mb-6 wrap-break-word">
      {{ t('sentText', { email: email.trim() }) }}
    </p>
    <CrButton v-if="featured" @click="listen">
      <CrIcon class="size-4.5" name="play" />
      {{ t('listen') }}
    </CrButton>
  </div>
  <form v-else novalidate @input="onInput" @submit.prevent="submit">
    <div class="grid gap-x-6 md:grid-cols-2">
      <div class="mb-6">
        <label class="mb-2 block font-semibold" for="booking-date">
          {{ t('date') }}
          <span class="text-mute font-normal">{{ t('optional') }}</span>
        </label>
        <input
          id="booking-date"
          v-model="date"
          :class="[INPUT, BORDER, 'h-14 disabled:opacity-45']"
          :disabled="isDateOpen"
          :min="today"
          type="date"
        />
        <label class="flex min-h-11 cursor-pointer items-center gap-3">
          <input
            v-model="isDateOpen"
            class="bg-ink border-field text-creal size-6 focus:ring-0"
            type="checkbox"
            @change="date = ''"
          />
          {{ t('dateOpen') }}
        </label>
      </div>
      <div class="mb-6">
        <label class="mb-2 block font-semibold" for="booking-place">
          {{ t('place') }}
          <span class="text-mute font-normal">{{ t('optional') }}</span>
        </label>
        <input
          id="booking-place"
          v-model="place"
          :class="[INPUT, BORDER, 'h-14']"
          type="text"
        />
      </div>
    </div>
    <div class="mb-6">
      <span id="booking-occasion" class="mb-2 block font-semibold">
        {{ t('occasion') }}
        <span class="text-mute font-normal">{{ t('optional') }}</span>
      </span>
      <div
        aria-labelledby="booking-occasion"
        class="flex flex-wrap gap-2.5"
        role="group"
      >
        <button
          v-for="item in OCCASIONS"
          :key="item"
          :aria-pressed="occasion === item"
          class="h-11 border-2 px-4.5 text-base font-semibold"
          :class="
            occasion === item
              ? 'border-paper bg-paper text-ink'
              : 'border-line hover:border-paper'
          "
          type="button"
          @click="pickOccasion(item)"
        >
          {{ occasionLabels[item] }}
        </button>
      </div>
    </div>
    <div class="grid gap-x-6 md:grid-cols-2">
      <div class="mb-6">
        <label class="mb-2 block font-semibold" for="booking-name">
          {{ t('name') }}
        </label>
        <input
          id="booking-name"
          v-model="name"
          :aria-describedby="errors.name ? 'booking-name-error' : undefined"
          :aria-invalid="!!errors.name"
          autocomplete="name"
          :class="[INPUT, errors.name ? BORDER_ERROR : BORDER, 'h-14']"
          required
          type="text"
        />
        <span
          v-if="errors.name"
          id="booking-name-error"
          class="text-error mt-2 block text-base"
        >
          {{ errors.name }}
        </span>
      </div>
      <div class="mb-6">
        <label class="mb-2 block font-semibold" for="booking-email">
          {{ t('email') }}
        </label>
        <input
          id="booking-email"
          v-model="email"
          :aria-describedby="errors.email ? 'booking-email-error' : undefined"
          :aria-invalid="!!errors.email"
          autocomplete="email"
          :class="[INPUT, errors.email ? BORDER_ERROR : BORDER, 'h-14']"
          required
          type="email"
        />
        <span
          v-if="errors.email"
          id="booking-email-error"
          class="text-error mt-2 block text-base"
        >
          {{ errors.email }}
        </span>
      </div>
    </div>
    <div class="mb-6">
      <label class="mb-2 block font-semibold" for="booking-message">
        {{ t('message') }}
      </label>
      <textarea
        id="booking-message"
        v-model="message"
        :aria-describedby="errors.message ? 'booking-message-error' : undefined"
        :aria-invalid="!!errors.message"
        class="block h-45 resize-y py-3.5"
        :class="[INPUT, errors.message ? BORDER_ERROR : BORDER]"
        required
      />
      <span
        v-if="errors.message"
        id="booking-message-error"
        class="text-error mt-2 block text-base"
      >
        {{ errors.message }}
      </span>
    </div>
    <div
      v-if="isStarted"
      id="booking-captcha"
      :aria-describedby="errors.captcha ? 'booking-captcha-error' : undefined"
      :aria-label="t('captcha')"
      class="mb-6"
      :class="{ hidden: isTesting && !errors.captcha }"
      role="group"
      tabindex="-1"
    >
      <NuxtTurnstile
        ref="turnstile"
        :class="{ 'h-16.25': !isTesting, hidden: isTesting }"
        :options="{
          'error-callback': () => {
            errors.captcha = t('errorCaptchaLoad')
          },
          'expired-callback': () => {
            captcha = undefined
          },
          theme: 'dark',
        }"
        @update:model-value="onCaptcha"
      />
      <span
        v-if="errors.captcha"
        id="booking-captcha-error"
        class="text-error mt-2 block text-base"
        role="alert"
      >
        {{ errors.captcha }}
      </span>
    </div>
    <div
      v-if="status === 'failed'"
      class="border-error mb-6 border-2 p-6"
      role="alert"
    >
      <b class="block">{{ t('failedTitle') }}</b>
      {{ t('failedText') }}
    </div>
    <CrButton
      :disabled="status === 'sending'"
      size="large"
      type="submit"
      variant="creal"
    >
      <CrSpinner v-if="status === 'sending'" />
      {{ buttonLabel }}
    </CrButton>
  </form>
  <CrBookingLeaveGuard :is-active="isDirty && status !== 'sent'" />
</template>

<script setup lang="ts">
const INPUT = 'bg-raised w-full rounded-none border-2 px-4 focus:ring-0'
const BORDER = 'border-field focus:border-field'
const BORDER_ERROR = 'border-error focus:border-error'

const route = useRoute()
const { locale, t } = useI18n()
const runtimeConfig = useRuntimeConfig()
const siteConfig = useSiteConfig()
const backendFetch = useServiceFetch({ name: 'backend' })
const { gtag } = useGtag()
const { play } = usePlayer()
const { mixes } = await useCatalog()

const isTesting = runtimeConfig.public.vio.isTesting

// fields
const getQueryOccasion = () =>
  OCCASIONS.find((item) => item === route.query.occasion)
const date = ref('')
const isDateOpen = ref(false)
const place = ref('')
const occasion = ref(getQueryOccasion())
const name = ref('')
const email = ref('')
const message = ref('')
const captcha = ref<string>()

watch(
  () => route.query.occasion,
  () => (occasion.value = getQueryOccasion() ?? occasion.value),
)

const occasionLabels = computed<Record<Occasion, string>>(() => ({
  club: t('occasionClub'),
  company: t('occasionCompany'),
  other: t('occasionOther'),
  private: t('occasionPrivate'),
  underground: t('occasionUnderground'),
}))

// Set on the client only, as the server's day may not be the visitor's.
const today = ref<string>()
onMounted(() => (today.value = new Date().toLocaleDateString('en-CA')))

// state
const status = ref<'failed' | 'idle' | 'sending' | 'sent'>('idle')
const errors = reactive({ captcha: '', email: '', message: '', name: '' })
// The captcha is loaded only for visitors who use the form.
const isStarted = ref(false)
const isDirty = computed(
  () =>
    !!(
      date.value ||
      isDateOpen.value ||
      place.value ||
      name.value ||
      email.value ||
      message.value
    ),
)
const buttonLabel = computed(() => {
  if (status.value === 'sending') return t('sending')

  return status.value === 'failed' ? t('retry') : t('send')
})

const onInput = (event: Event) => {
  const field = (event.target as HTMLElement).id.replace('booking-', '')

  isStarted.value = true
  if (status.value === 'failed') status.value = 'idle'
  if (field === 'name' || field === 'email' || field === 'message')
    errors[field] = ''
}
const pickOccasion = (item: Occasion) => {
  isStarted.value = true
  occasion.value = occasion.value === item ? undefined : item
}

// captcha
const turnstile = useTemplateRef<{ reset: () => void }>('turnstile')
const onCaptcha = (token: string) => {
  captcha.value = token
  errors.captcha = ''
}

// sending
const getMessage = () => {
  const day = date.value
    ? new Intl.DateTimeFormat(getDateLocale(locale.value), {
        dateStyle: 'long',
        timeZone: 'UTC',
      }).format(new Date(date.value))
    : isDateOpen.value && t('dateOpen')
  const lines = [
    day && t('lineDate', { value: day }),
    place.value.trim() && t('linePlace', { value: place.value.trim() }),
    occasion.value &&
      t('lineOccasion', { value: occasionLabels.value[occasion.value] }),
  ].filter(Boolean)

  return [...lines, ...(lines.length ? [''] : []), message.value.trim()].join(
    '\n',
  )
}
const validate = () => {
  const address = email.value.trim()

  errors.name = name.value.trim() ? '' : t('errorName')
  errors.email = /^\S+@\S+\.\S+$/.test(address)
    ? ''
    : address
      ? t('errorEmailIncomplete')
      : t('errorEmail')
  errors.message = message.value.trim() ? '' : t('errorMessage')
  errors.captcha = captcha.value ? '' : t('errorCaptcha')

  return (['name', 'email', 'message', 'captcha'] as const).find(
    (field) => errors[field],
  )
}

const sentBox = useTemplateRef('sentBox')
const submit = async () => {
  if (status.value === 'sending') return

  isStarted.value = true

  const invalid = validate()

  if (invalid) {
    await nextTick()
    document.getElementById(`booking-${invalid}`)?.focus()
    return
  }

  status.value = 'sending'

  try {
    await backendFetch('/api/contact', {
      body: {
        captcha: captcha.value,
        emailAddress: email.value.trim(),
        message: getMessage(),
        name: name.value.trim(),
        siteName: siteConfig.name,
      },
      method: 'POST',
    })
  } catch (error) {
    console.error(error)
    status.value = 'failed'
    // A token is only good for one attempt.
    captcha.value = undefined
    turnstile.value?.reset()
    return
  }

  status.value = 'sent'
  gtag('event', 'booking_sent')
  await nextTick()
  window.scrollTo({ top: 0 })
  sentBox.value?.focus({ preventScroll: true })
}

// after sending
const featured = computed(() =>
  mixes.value.find(({ fileName }) => fileName === FEATURED_MIX),
)
const listen = () => {
  const mix = featured.value!

  play(mix, {
    mode: 'audio',
    queue: mixes.value.filter(
      ({ collection }) => collection === mix.collection,
    ),
  })
}
</script>

<i18n lang="yaml">
de:
  captcha: Captcha
  date: Datum
  dateOpen: Steht noch nicht fest
  email: E-Mail-Adresse
  errorCaptcha: Bitte schließe das Captcha ab.
  errorCaptchaLoad: Das Captcha hat nicht geladen. Bitte lade die Seite neu.
  errorEmail: Gib deine E-Mail-Adresse ein.
  errorEmailIncomplete: Diese E-Mail-Adresse ist nicht vollständig.
  errorMessage: Schreib eine kurze Nachricht.
  errorName: Gib deinen Namen ein.
  failedText: Nichts von dem, was du geschrieben hast, ist verloren. Bitte versuch es noch einmal.
  failedTitle: Deine Anfrage wurde nicht gesendet.
  lineDate: 'Datum: {value}'
  lineOccasion: 'Anlass: {value}'
  linePlace: 'Ort: {value}'
  listen: Hör solange rein
  message: Nachricht
  name: Name
  occasion: Anlass
  occasionClub: Club oder Bar
  occasionCompany: Firma oder Messe
  occasionOther: Etwas anderes
  occasionPrivate: Private Feier
  occasionUnderground: Underground oder Festival
  optional: (optional)
  place: Ort
  send: Anfrage senden
  sending: Wird gesendet
  sentText: Deine Anfrage ist gesendet. Ich melde mich in Kürze unter {email}.
  sentTitle: Danke
en:
  captcha: Captcha
  date: Date
  dateOpen: Not fixed yet
  email: Email address
  errorCaptcha: Please complete the captcha.
  errorCaptchaLoad: The captcha didn’t load. Please reload the page.
  errorEmail: Enter your email address.
  errorEmailIncomplete: This email address is not complete.
  errorMessage: Write a short message.
  errorName: Enter your name.
  failedText: Nothing you wrote is lost. Please try again.
  failedTitle: Your request wasn’t sent.
  lineDate: 'Date: {value}'
  lineOccasion: 'Occasion: {value}'
  linePlace: 'Place: {value}'
  listen: Listen in the meantime
  message: Message
  name: Name
  occasion: Occasion
  occasionClub: Club or bar
  occasionCompany: Company or trade fair
  occasionOther: Something else
  occasionPrivate: Private party
  occasionUnderground: Underground or festival
  optional: (optional)
  place: Place
  send: Send request
  sending: Sending
  sentText: Your request has been sent. I’ll get back to you shortly at {email}.
  sentTitle: Thank you
</i18n>
