// const { test, expect } = require('@playwright/test');

// test('first playwright test', async ({ page }) => {
//   const context = await browser.newContext();   // ✅ await added
//   const page = await context.newPage();         // ✅ correct method

//   await page.goto('https://www.google.com');    // ✅ correct URL
//   console.log(await page.title());
//   await expect(page).toHaveTitle("Google"); // ✅ correct assertion
// });

const { test, expect } = require('@playwright/test');

test('first playwright test', async ({ browser }) => {

  const context = await browser.newContext();

  const page = await context.newPage();

  await page.goto('https://accounts-test.easywebinar.com/login');

  console.log (await page.title());
  await expect(page).toHaveTitle("EasyWebinar Dashboard");
});
test('second playwright test',async({browser})=>{})


