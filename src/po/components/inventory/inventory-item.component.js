const BaseComponent = require('../common/base.component');

class InventoryItemComponent extends BaseComponent {

    constructor(productName){
        super(`//div[contains(@class, "inventory_item")]` +
            `[.//div[contains(@class, "inventory_item_name") ` +
            `and normalize-space()="${productName}"]]`);
    }

    get addToCartButton(){
        return this.rootEl.$('.//button[normalize-space()="Add to cart"]');
    }

    get removeButton(){
        return this.rootEl.$('.//button[normalize-space()="Remove"]');
    }

    async addToCart(){
        await this.addToCartButton.click();
    }

    async remove(){
        await this.removeButton.click();
    }
}

module.exports = InventoryItemComponent;