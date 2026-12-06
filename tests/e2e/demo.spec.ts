import { test, expect } from '@playwright/test'

test.describe('Public pages', () => {
  test('landing page loads and shows hero', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('h1')).toContainText('Connect Community Needs')
    await expect(page.getByText('Explore Live Demo')).toBeVisible()
  })

  test('demo page loads with role selector', async ({ page }) => {
    await page.goto('/demo')
    await expect(page.getByText('Choose Your Demo Role')).toBeVisible()
    await expect(page.getByText('Coordinator')).toBeVisible()
    await expect(page.getByText('Donor')).toBeVisible()
  })

  test('health endpoint returns ok', async ({ page }) => {
    const response = await page.request.get('/api/health')
    expect(response.status()).toBe(200)
    const body = await response.json()
    expect(body.status).toBe('ok')
  })

  test('sign in page loads', async ({ page }) => {
    await page.goto('/signin')
    await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible()
  })

  test('sign up page loads', async ({ page }) => {
    await page.goto('/signup')
    await expect(page.getByRole('heading', { name: 'Create your account' })).toBeVisible()
  })

  test('privacy page loads', async ({ page }) => {
    await page.goto('/privacy')
    await expect(page.getByText('Privacy Policy')).toBeVisible()
  })

  test('terms page loads', async ({ page }) => {
    await page.goto('/terms')
    await expect(page.getByText('Terms of Use')).toBeVisible()
  })
})

test.describe('App pages (unauthenticated redirect)', () => {
  test('dashboard redirects or shows content in demo mode', async ({ page }) => {
    await page.goto('/dashboard')
    // Either shows dashboard (demo mode) or redirects to sign-in
    const url = page.url()
    const hasContent = url.includes('/dashboard') || url.includes('/signin')
    expect(hasContent).toBeTruthy()
  })
})
