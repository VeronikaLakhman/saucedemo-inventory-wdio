const BasePage = require('./base.page');
const HeaderComponent = require('../components/common/header.component');
const SortComponent = require('../components/inventory/sort.component');
const InventoryItemComponent = require('../components/inventory/inventory-item.component');

class InventoryPage extends BasePage {
    constructor() {
        super('/inventory.html');

        this.header = new HeaderComponent();
        this.sort = new SortComponent();
    }

    inventoryItem(productName){
        return new InventoryItemComponent(productName);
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