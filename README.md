## Task description
"Inventory Logic" Flow
Focus: Data validation, sorting algorithms, and state management.
Launch URL: [https://www.saucedemo.com/](https://www.saucedemo.com/)

UC-1 Sorting Validation:
o Login with standard_user.
o Select "Price (low to high)" from the sort dropdown.
o Validation: Scrape the prices of all items on the page and programmatically verify that the array is sorted correctly in ascending order.

UC-2 Cart State Logic:
o Add two different items to the cart.
o Verify the cart badge shows "2".
o Remove one item via the "Remove" button on the Inventory page.
o Verify the cart badge updates to "1".

Technical Requirements:
Tool: WebDriverIO.
Browsers: Firefox, Edge (Run in Parallel).
Pattern: Page Object Model (POM).
Locators: XPath (Focus on text-based selection).
Parametrization: Use Data Provider for the items being added/removed.
Documentation: Add a README.md explaining the sorting validation logic.

## Environment Setup
1. Install Node.js and ensure Firefox and Microsoft Edge are installed.

2. Install project dependencies:
```bash
npm install
```

3. Create a ".env" file in the project root using ".env.example" as a template.

```env
STANDARD_USER=standard_user
STANDARD_PASSWORD=secret_sauce
```
4. Run tests:
```bash
npm test
```

5. Generate and open the Allure report:
```bash
npm run allure:generate
npm run allure:open
```


## Sorting Validation Logic
The sorting validation is performed by:
1. Extracting all item prices from the "Inventory" page.
2. Converting them into a numeric array.
3. Creating a copy of the array and sorting it programmatically.
4. Comparing the actual and expected arrays to verify the order.