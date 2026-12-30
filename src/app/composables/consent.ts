/** Whether the cookie settings are shown, which the footer can ask for. */
export const useConsentSettings = () =>
  useState('is-consent-settings-open', () => false)
