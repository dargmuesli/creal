import { vioTest } from '@dargmuesli/nuxt-vio-testing/e2e/fixtures/vioTest'
import {
  testA11y,
  testPageLoad,
} from '@dargmuesli/nuxt-vio-testing/e2e/utils/tests'
import { PAGE_READY } from '@dargmuesli/nuxt-vio-testing/e2e/utils/constants'
import { expect } from '@playwright/test'

// TODO: remove once the fixture reads the configured ids, as the consent panel covers the page otherwise
vioTest.beforeEach(async ({ defaultPage }) => {
  await defaultPage.page.context().addCookies([
    {
      domain: 'app.localhost',
      name: 'ncc_c',
      path: '/',
      value: 'ctgasentry',
    },
  ])
})

for (const path of ['/contact', '/events', '/sets', '/rider']) {
  vioTest.describe(path, () => {
    testA11y(path)
    testPageLoad(path)
  })
}

vioTest.describe('redirects', () => {
  for (const [from, to] of [
    ['/faq', '/'],
    ['/de/testimonials', '/de'],
    ['/suggestions', '/'],
    ['/de/mixes', '/de/sets'],
    [
      '/mixes/Trap%20Nation%20Mix/cReal%20-%20Trap%20Nation%20Mix%20(2020-06)',
      '/sets/Trap%20Nation%20Mix/cReal%20-%20Trap%20Nation%20Mix%20(2020-06)',
    ],
    [
      '/sets/Muesli%20Mix/2017-02-05%20-%20cReal%20-%20Muesli-Mix%20%231',
      '/sets/Muesli%20Mix/2017-02-05%20-%20cReal%20-%20Trap%20Nation%20Mix',
    ],
  ] as const) {
    vioTest(`leads from ${from} to ${to}`, async ({ request }) => {
      const response = await request.get(from, { maxRedirects: 0 })
      expect(response.status()).toBe(301)
      expect(response.headers().location).toBe(to)
    })
  }
})

vioTest.describe('booking', () => {
  vioTest('asks for what is missing', async ({ defaultPage }) => {
    const { page } = defaultPage

    await defaultPage.goto('/contact?occasion=private')
    await PAGE_READY({ page, options: { cookieControl: false } })
    await expect(
      page.getByRole('button', { name: 'Private party' }),
    ).toHaveAttribute('aria-pressed', 'true')

    await page.getByRole('button', { name: 'Send request' }).click()
    await expect(page.getByText('Enter your name.')).toBeVisible()
    await expect(page.getByLabel('Name', { exact: true })).toBeFocused()
  })
})
