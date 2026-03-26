export class cartPage {
constructor(page){
    this.page =page;
    this.noOfProducts= page.locator("//*[@id='tbodyid']/tr/td[2]");
}
async checkProductinCart(productName){
    const count= await this.noOfProducts.count();
    for(let i=0;i<count;i++){
        const text=await this.noOfProducts.nth(i).textContent();
        if(text.trim()===productName){
            return true;
        }       
    }
    return false;
}
}