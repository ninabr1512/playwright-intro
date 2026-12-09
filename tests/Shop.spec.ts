import { expect, test } from '@playwright/test';

test.describe('Shop tests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://shop.tl-academy.ee/checkout');
    });

    test('TL-16-4 place order button test with delivery check + validation', async ({ page }) => {
        const emailInput = page.getByPlaceholder('Email address');
        const fullNameInput = page.getByTestId('name-input');
        const nameError = page.getByTestId('name-error');
        const deliveryMethodParcelRadio = page.getByTestId('delivery-parcel-locker-radio');
        const deliveryMethodHomeRadio = page.getByTestId('delivery-home-radio');
        const deliveryParcelOption = page.getByTestId('delivery-parcel-locker-option'); // подпись-блок
        const deliveryHomeOption = page.getByTestId('delivery-home-option'); // подпись-блок
        const deliveryCost = page.getByTestId('summary-delivery');
        const totalSum = page.locator('#total');
        const placeOrderBtn = page.locator('button.place');

        // 1 Форма пустая, кнопка неактивна
        await expect(placeOrderBtn).toBeDisabled();

        // 2 Доставка на дом: 79.00 + 5.99 = 84.99
        await deliveryHomeOption.click();
        await expect(deliveryMethodHomeRadio).toBeAttached();
        await expect(deliveryMethodHomeRadio).toBeVisible();
        await expect(deliveryMethodHomeRadio).toBeChecked();
        await expect(deliveryCost).toContainText('5.99');
        await expect(totalSum).toContainText('84.99');

        // 3 Постамат: 79.00 + 3.99 = 82.99
        await deliveryParcelOption.click();
        await expect(deliveryMethodParcelRadio).toBeChecked();
        await expect(deliveryCost).toContainText('3.99');
        await expect(totalSum).toContainText('82.99');

        // 4 negative: имя из одного слова, ошибка, кнопка неактивна
        await emailInput.fill('test@test.test');
        await fullNameInput.fill('Anna');
        await fullNameInput.blur();
        await expect(nameError).toBeVisible();
        await expect(placeOrderBtn).toBeDisabled();

        // 5 positive: имя из двух слов, ошибки нет, кнопка активна
        await fullNameInput.fill('Anna Doe');
        await expect(nameError).toBeHidden();
        await expect(placeOrderBtn).toBeEnabled();
    });
});