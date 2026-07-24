const BaseComponent = require('../common/base.component');

class SortComponent extends BaseComponent {
    constructor() {
        super('//div[@id="header_container"]//select[contains(@class, "product_sort_container")]');
    }

    async selectOption(optionText) {
        await this.rootEl.selectByVisibleText(optionText);
    }
}

module.exports = SortComponent;