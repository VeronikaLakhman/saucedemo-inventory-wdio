const LoginPage = require('../po/pages/login.page');
const InventoryPage = require('../po/pages/inventory.page');
const users = require('../data-provider/users.data');
const inventoryData = require('../data-provider/inventory.data');

const loginPage = new LoginPage();
const inventoryPage = new InventoryPage();

describe('Inventory logic', () => {
    beforeEach(async () => {
        await loginPage.open();

        await loginPage.login(users.standardUser.username, users.standardUser.password);

        await expect(browser).toHaveUrl(/\/inventory\.html$/);
    });

    it('should sort prices from low to high', async () => {
        await inventoryPage.sort.selectOption(inventoryData.sorting.priceLowToHigh);

        const actualPrices = await inventoryPage.getPrices();
        const expectedPrices = [...actualPrices].sort(
            (firstPrice, secondPrice) => firstPrice - secondPrice,
        );

        expect(actualPrices).toEqual(expectedPrices);
    });

    it('should update cart badge after adding and removing items', async () => {
        await inventoryPage.inventoryItem(inventoryData.products.backpack).addToCart();
        await inventoryPage.inventoryItem(inventoryData.products.onesie).addToCart();
        await expect(inventoryPage.header.cartBadge).toHaveText("2");

        await inventoryPage.inventoryItem(inventoryData.products.backpack).remove();
        await expect(inventoryPage.header.cartBadge).toHaveText("1");
    });
});