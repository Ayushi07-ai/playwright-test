const { expect } = require("@playwright/test");

export class removePage {
    constructor(page) { 
        this.page = page;
        this.deleteBtn = page.getByRole("link", {name: "Delete"}).first();
    }
    async removeProductFromCart() {
        await expect(this.deleteBtn).toBeVisible();
        await this.deleteBtn.click();
    }
}