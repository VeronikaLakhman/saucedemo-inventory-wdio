const BasePage = require('./base.page');
const SortComponent = require('../components/inventory/sort.component');

class InventoryPage extends BasePage {
    constructor() {
        super('/inventory.html');

        this.sort = new SortComponent();
    }

    get priceElements() {
        return $$('//div[@data-test="inventory-item-price"]');
    }

    async getPrices() {
        const priceElements = await this.priceElements;
        const prices = [];

        for (const priceElement of priceElements) {
            const priceText = await priceElement.getText();
            const price = Number(priceText.replace('$', ''));

            prices.push(price);
        }

        return prices;
    }
}

module.exports = InventoryPage;