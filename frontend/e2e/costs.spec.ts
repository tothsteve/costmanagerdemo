import { test, expect } from '@playwright/test'

const SCREENSHOTS = './e2e/screenshots'
const unique = () => `Cost_${Date.now()}`

test.describe('Costs', () => {
  test.beforeEach(async ({ page }) => {
    // Ensure at least one category exists
    await page.goto('/categories')
    const hasCategory = await page.getByText('Active').first().isVisible().catch(() => false)
    if (!hasCategory) {
      await page.getByPlaceholder('Category name').fill('Food')
      await page.getByRole('button', { name: 'Add' }).click()
      await expect(page.getByText('Food').first()).toBeVisible()
    }
    await page.goto('/costs')
  })

  test('empty state', async ({ page }) => {
    // Screenshot of the page (may or may not be empty)
    await page.screenshot({ path: `${SCREENSHOTS}/costs-empty.png`, fullPage: true })
  })

  test('create cost', async ({ page }) => {
    const desc1 = unique()
    await page.getByPlaceholder('Amount').fill('1500')
    await page.locator('select').first().selectOption('HUF')
    await page.locator('select').nth(1).selectOption({ index: 1 })
    await page.getByPlaceholder('Description').fill(desc1)
    await page.screenshot({ path: `${SCREENSHOTS}/costs-form-filled.png`, fullPage: true })

    await page.getByRole('button', { name: 'Add' }).click()
    await expect(page.getByText(desc1)).toBeVisible()

    // Add another cost
    const desc2 = unique()
    await page.getByPlaceholder('Amount').fill('25')
    await page.locator('select').first().selectOption('EUR')
    await page.locator('select').nth(1).selectOption({ index: 1 })
    await page.getByPlaceholder('Description').fill(desc2)
    await page.getByRole('button', { name: 'Add' }).click()
    await expect(page.getByText(desc2)).toBeVisible()

    await page.screenshot({ path: `${SCREENSHOTS}/costs-list.png`, fullPage: true })
  })

  test('edit cost', async ({ page }) => {
    const desc = unique()
    await page.getByPlaceholder('Amount').fill('500')
    await page.locator('select').nth(1).selectOption({ index: 1 })
    await page.getByPlaceholder('Description').fill(desc)
    await page.getByRole('button', { name: 'Add' }).click()
    await expect(page.getByText(desc)).toBeVisible()

    // Edit it
    await page.getByRole('row', { name: new RegExp(desc) }).getByRole('button', { name: 'Edit' }).click()
    await expect(page.getByText('Edit Cost')).toBeVisible()
    const editedDesc = desc + '_edited'
    await page.getByPlaceholder('Amount').fill('750')
    await page.getByPlaceholder('Description').fill(editedDesc)
    await page.screenshot({ path: `${SCREENSHOTS}/costs-editing.png`, fullPage: true })

    await page.getByRole('button', { name: 'Update' }).click()
    await expect(page.getByText(editedDesc)).toBeVisible()
    await page.screenshot({ path: `${SCREENSHOTS}/costs-edited.png`, fullPage: true })
  })

  test('delete cost', async ({ page }) => {
    const desc = unique()
    await page.getByPlaceholder('Amount').fill('100')
    await page.locator('select').nth(1).selectOption({ index: 1 })
    await page.getByPlaceholder('Description').fill(desc)
    await page.getByRole('button', { name: 'Add' }).click()
    await expect(page.getByText(desc)).toBeVisible()

    // Delete it
    page.on('dialog', dialog => dialog.accept())
    await page.getByRole('row', { name: new RegExp(desc) }).getByRole('button', { name: 'Delete' }).click()
    await expect(page.getByText(desc)).not.toBeVisible()
    await page.screenshot({ path: `${SCREENSHOTS}/costs-deleted.png`, fullPage: true })
  })
})
