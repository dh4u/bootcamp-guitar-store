import { test, expect } from '@playwright/test'

test('browses the catalog and opens product details', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Catalog', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Telecaster', exact: true })).toBeVisible()
  await page.getByRole('button', { name: /View details/ }).first().click()
  await expect(page.getByRole('heading', { name: 'Fender Jimmy Page Telecaster Electric Guitar' })).toBeVisible()
  await expect(page.locator('#image')).toHaveAttribute('src', /./)
})

test('adds a guitar to the cart', async ({ page }) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('/Catalog')
  await page.getByRole('button', { name: /Add to Cart/ }).first().click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.getByRole('button', { name: 'Go to Cart' }).click()
  await expect(page.getByText('Fender Jimmy Page Telecaster Electric Guitar').first()).toBeVisible()
  await expect(page.locator('.quantity-input').first()).toHaveValue('1')
  await page.getByRole('button', { name: 'Checkout', exact: true }).click()
  await page.getByRole('button', { name: 'On to Shipping' }).click()
  await page.getByRole('radio', { name: 'Pickup' }).check()
  await page.getByRole('button', { name: 'On to Billing' }).click()
  await expect(page.getByRole('heading', { name: 'Billing Information' })).toBeVisible()
  expect(errors).toEqual([])
})
