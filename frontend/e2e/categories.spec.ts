import { test, expect } from '@playwright/test'

const SCREENSHOTS = './e2e/screenshots'

test.describe('Categories', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/categories')
  })

  test('empty state', async ({ page }) => {
    await expect(page.getByText('No categories yet')).toBeVisible()
    await page.screenshot({ path: `${SCREENSHOTS}/categories-empty.png`, fullPage: true })
  })

  test('create category', async ({ page }) => {
    await page.getByPlaceholder('Category name').fill('Food')
    await page.screenshot({ path: `${SCREENSHOTS}/categories-form-filled.png`, fullPage: true })

    await page.getByRole('button', { name: 'Add' }).click()
    await expect(page.getByText('Food')).toBeVisible()
    await expect(page.getByText('Active')).toBeVisible()

    // Add more categories
    await page.getByPlaceholder('Category name').fill('Transport')
    await page.getByRole('button', { name: 'Add' }).click()

    await page.getByPlaceholder('Category name').fill('Entertainment')
    await page.getByRole('button', { name: 'Add' }).click()

    await page.screenshot({ path: `${SCREENSHOTS}/categories-list.png`, fullPage: true })
  })

  test('edit category', async ({ page }) => {
    // Create a category first
    await page.getByPlaceholder('Category name').fill('Groceries')
    await page.getByRole('button', { name: 'Add' }).click()
    await expect(page.getByText('Groceries')).toBeVisible()

    // Edit it
    await page.getByRole('button', { name: 'Edit' }).first().click()
    await expect(page.getByText('Edit Category')).toBeVisible()
    await page.getByPlaceholder('Category name').fill('Groceries & Food')
    await page.screenshot({ path: `${SCREENSHOTS}/categories-editing.png`, fullPage: true })

    await page.getByRole('button', { name: 'Update' }).click()
    await expect(page.getByText('Groceries & Food')).toBeVisible()
    await page.screenshot({ path: `${SCREENSHOTS}/categories-edited.png`, fullPage: true })
  })

  test('delete category', async ({ page }) => {
    // Create a category
    await page.getByPlaceholder('Category name').fill('ToDelete')
    await page.getByRole('button', { name: 'Add' }).click()
    await expect(page.getByText('ToDelete')).toBeVisible()

    // Delete it
    page.on('dialog', dialog => dialog.accept())
    await page.getByRole('button', { name: 'Delete' }).first().click()
    await expect(page.getByText('ToDelete')).not.toBeVisible()
    await page.screenshot({ path: `${SCREENSHOTS}/categories-deleted.png`, fullPage: true })
  })
})
