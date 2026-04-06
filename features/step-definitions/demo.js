import { Given, When, Then } from "@wdio/cucumber-framework";
import { browser, expect, $ } from "@wdio/globals";

Given(/^the user launches the CURA web app$/, async () => {
  await browser.url("https://katalon-demo-cura.herokuapp.com/");
  await browser.maximizeWindow();
  await expect(browser).toHaveTitle("CURA Healthcare Service");
});

When(/^the user click on make Appointment button$/, async () => {
  await $("//a[text()='Make Appointment']").click();
});

Then(/^the login page should be displayed$/, async () => {
  let logIntext = $("//h2");
  await expect(logIntext).toHaveText("Login");
  await expect(browser).toHaveUrl(/.*#login/);
});
