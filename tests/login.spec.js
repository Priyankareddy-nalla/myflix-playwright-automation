import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';


test('User can login and see homepage navigation', async ({ page }) => {
    const loginPage = new LoginPage(page);

    //open login page
    await loginPage.goto();

    //Login
    await loginPage.login('priyanka', 'Pwd');


    const homePage = new HomePage(page);

    await homePage.verifyNavigation();

    await homePage.searchMovie("Avatar");

    await homePage.verifyMovieVisible("Avatar");

    await homePage.selectGenre("Drama");
    // await homePage.clearSearch();

    // await homePage.verifySearchCleared();

});


test('Login should not allow empty username', async ({ page }) => {

    const login = new LoginPage(page);

    await login.goto();

    await login.passwordInput.fill('password123');
    await login.loginButton.click();


    const isUsernameRequired = await login.usernameInput.evaluate(
        input => input.validity.valueMissing
    );


    expect(isUsernameRequired).toBe(true);
});


test('Login should not allow empty password', async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();

    await login.usernameInput.fill('validUsername');
    await login.loginButton.click();

    const isPasswordRequired = await login.passwordInput.evaluate(
        input => input.validity.valueMissing
    );

    expect(isPasswordRequired).toBe(true);
});

test('Login should not allow both fields to be empty', async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();

    await login.loginButton.click();

    const isUsernameRequired = await login.usernameInput.evaluate(
        input => input.validity.valueMissing
    );

    expect(isUsernameRequired).toBe(true);
});

test('Login should reject an incorrect password', async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();

    await login.usernameInput.fill('Priyanka');
    await login.passwordInput.fill('wrongPass123');

    const dialogPromise = page.waitForEvent('dialog');

    await login.loginButton.click();

    const dialog = await dialogPromise;

    expect(dialog.message()).toBe('No such user');

    await dialog.accept();
});

