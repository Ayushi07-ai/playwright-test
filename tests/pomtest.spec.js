import { test, expect } from '@playwright/test';
test.setTimeout(60000);
import { LoginPage } from '../pages/loginpage';
/*import {homePage} from '../pages/homePage';
import { cartPage} from '../pages/cartPage';
import { logoutPage } from '../pages/logoutPage';
import { removePage } from '../pages/removePage';*/
test('test', async ({ page }) =>{
//Login
const login=new LoginPage (page);
await login.gotoLoginPage();
await login.login('pavanol','test@123')
await page.waitForTimeout(3000)
//home
/*const home = new homePage(page)
await home.addProductTocart("Nexus 6")
await page.waitForTimeout(3000)
await home.gotocart();
//Cart
const cart= new cartPage(page)
await page.waitForTimeout(3000)
 const status= await cart.checkProductinCart('Nexus 6')
 expect(status).toBeTruthy();

  //remove from cart
  const remove= new removePage(page)
  await remove.removeProductFromCart();
 //logoutPage
 const logout= new logoutPage(page)
 await logout.logout();
await expect(page.locator('#logout2')).toBeHidden();*/

});