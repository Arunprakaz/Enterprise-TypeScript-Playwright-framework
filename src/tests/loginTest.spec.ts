import {test} from "@playwright/test";
import LoginPage from "../pages/LoginPage";

test("Test Runner", async ({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.fillUsername("arunbaskar1095479@agentforce.com");
    await loginPage.fillPassword("Arunprakash@1095");
    await loginPage.clickLoginButton();


const homePage = await loginPage.clickLoginButton();    
await homePage.expectedServiceTitleToBeVisible();

});