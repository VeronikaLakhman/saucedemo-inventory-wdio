const BaseComponent = require('./base.component');

class HeaderComponent extends BaseComponent {
    constructor() {
        super('//div[@id="header_container"]');
    }

    get cartBadge() {
        return this.rootEl.$(
            './/span[contains(@class, "shopping_cart_badge")]',
        );
    }
}

module.exports = HeaderComponent;