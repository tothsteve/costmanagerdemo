import { test, expect } from '@playwright/test'

const SCREENSHOTS = './e2e/screenshots'
const unique = () => `Cat_${Date.now()}`

test.describe('Categories', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/categories')
  })

  test('empty state', async ({ page }) => {
    // Screenshot of the page (may or may not be empty depending on DB state)
    await page.screenshot({ path: `${SCREENSHOTS}/categories-empty.png`, fullPage: true })
  })

  test('create category', async ({ page }) => {
    const name1 = unique()
    await page.getByPlaceholder('Category name').fill(name1)
    await page.screenshot({ path: `${SCREENSHOTS}/categories-form-filled.png`, fullPage: true })

    await page.getByRole('button', { name: 'Add' }).click()
    await expect(page.getByText(name1)).toBeVisible()

    // Add more categories
    const name2 = unique()
    await page.getByPlaceholder('Category name').fill(name2)
    await page.getByRole('button', { name: 'Add' }).click()
    await expect(page.getByText(name2)).toBeVisible()

    await page.screenshot({ path: `${SCREENSHOTS}/categories-list.png`, fullPage: true })
  })

  test('edit category', async ({ page }) => {
    const name = unique()
    await page.getByPlaceholder('Category name').fill(name)
    await page.getByRole('button', { name: 'Add' }).click()
    await expect(page.getByText(name)).toBeVisible()

    // Edit it
    await page.getByRole('row', { name: new RegExp(name) }).getByRole('button', { name: 'Edit' }).click()
    await expect(page.getByText('Edit Category')).toBeVisible()
    const editedName = name + '_edited'
    await page.getByPlaceholder('Category name').fill(editedName)
    await page.screenshot({ path: `${SCREENSHOTS}/categories-editing.png`, fullPage: true })

    await page.getByRole('button', { name: 'Update' }).click()
    await expect(page.getByText(editedName)).toBeVisible()
    await page.screenshot({ path: `${SCREENSHOTS}/categories-edited.png`, fullPage: true })
  })

  test('delete category', async ({ page }) => {
    const name = unique()
    await page.getByPlaceholder('Category name').fill(name)
    await page.getByRole('button', { name: 'Add' }).click()
    await expect(page.getByText(name)).toBeVisible()

    // Delete it
    page.on('dialog', dialog => dialog.accept())
    await page.getByRole('row', { name: new RegExp(name) }).getByRole('button', { name: 'Delete' }).click()
    await expect(page.getByText(name)).not.toBeVisible()
    await page.screenshot({ path: `${SCREENSHOTS}/categories-deleted.png`, fullPage: true })
  })
})
