exports.logoutPage = class logoutPage {
    constructor(page) {
        this.page = page;
        this.logoutBtn = '#logout2';
    }
    async logout() {
        await this.page.locator(this.logoutBtn).click();
    }
    async asyncverifyLogout() {
        return await this.page.locator(this.logoutBtn).isVisible();
    }
}