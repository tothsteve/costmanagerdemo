import { test, expect } from '@playwright/test'

const SCREENSHOTS = './e2e/screenshots'

test.describe('Costs', () => {
  test.beforeEach(async ({ page }) => {
    // Ensure at least one category exists
    await page.goto('/categories')
    const hasCategory = await page.getByText('Active').first().isVisible().catch(() => false)
    if (!hasCategory) {
      await page.getByPlaceholder('Category name').fill('Food')
      await page.getByRole('button', { name: 'Add' }).click()
      await expect(page.getByText('Food')).toBeVisible()
    }
    await page.goto('/costs')
  })

  test('empty state', async ({ page }) => {
    await expect(page.getByText('No costs yet')).toBeVisible()
    await page.screenshot({ path: `${SCREENSHOTS}/costs-empty.png`, fullPage: true })
  })

  test('create cost', async ({ page }) => {
    await page.getByPlaceholder('Amount').fill('1500')
    await page.locator('select').first().selectOption('HUF')
    await page.locator('select').nth(1).selectOption({ label: 'Food' })
    await page.getByPlaceholder('Description').fill('Lunch at restaurant')
    await page.screenshot({ path: `${SCREENSHOTS}/costs-form-filled.png`, fullPage: true })

    await page.getByRole('button', { name: 'Add' }).click()
    await expect(page.getByText('Food')).toBeVisible()
    await expect(page.getByText('Lunch at restaurant')).toBeVisible()

    // Add more costs
    await page.getByPlaceholder('Amount').fill('25')
    await page.locator('select').first().selectOption('EUR')
    await page.locator('select').nth(1).selectOption({ label: 'Food' })
    await page.getByPlaceholder('Description').fill('Coffee and cake')
    await page.getByRole('button', { name: 'Add' }).click()

    await page.screenshot({ path: `${SCREENSHOTS}/costs-list.png`, fullPage: true })
  })

  test('edit cost', async ({ page }) => {
    // Create a cost
    await page.getByPlaceholder('Amount').fill('500')
    await page.locator('select').nth(1).selectOption({ label: 'Food' })
    await page.getByPlaceholder('Description').fill('To be edited')
    await page.getByRole('button', { name: 'Add' }).click()
    await expect(page.getByText('To be edited')).toBeVisible()

    // Edit it
    await page.getByRole('button', { name: 'Edit' }).first().click()
    await expect(page.getByText('Edit Cost')).toBeVisible()
    await page.getByPlaceholder('Amount').fill('750')
    await page.getByPlaceholder('Description').fill('Edited cost')
    await page.screenshot({ path: `${SCREENSHOTS}/costs-editing.png`, fullPage: true })

    await page.getByRole('button', { name: 'Update' }).click()
    await expect(page.getByText('Edited cost')).toBeVisible()
    await page.screenshot({ path: `${SCREENSHOTS}/costs-edited.png`, fullPage: true })
  })

  test('delete cost', async ({ page }) => {
    // Create a cost
    await page.getByPlaceholder('Amount').fill('100')
    await page.locator('select').nth(1).selectOption({ label: 'Food' })
    await page.getByPlaceholder('Description').fill('To be deleted')
    await page.getByRole('button', { name: 'Add' }).click()
    await expect(page.getByText('To be deleted')).toBeVisible()

    // Delete it
    page.on('dialog', dialog => dialog.accept())
    await page.getByRole('button', { name: 'Delete' }).first().click()
    await expect(page.getByText('To be deleted')).not.toBeVisible()
    await page.screenshot({ path: `${SCREENSHOTS}/costs-deleted.png`, fullPage: true })
  })
})
