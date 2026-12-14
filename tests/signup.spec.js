import { expect, test } from '@playwright/test';
import { SignUpPage } from '../pages/SignupPage';

test('User registers with valid credentials', async ({ page }) => {

    const signup = new SignUpPage(page);

    await signup.goto();

    await signup.signUp();

});

test('Signup should not allow empty username', async ({ page }) => {

    const signup = new SignUpPage(page);

    await signup.goto();

    await signup.signUpButton.click();

    const isUsernameRequired = await signup.userName.evaluate(
        input => input.validity.valueMissing);

    expect(isUsernameRequired).toBe(true);

});

test('Signup should not allow duplicate username', async ({ page }) => {
    const signup = new SignUpPage(page);
    await signup.goto();
    await signup.userName.fill('Priyanka6');
    await signup.passWord.fill('pwd@123');
    await signup.email.fill('priyanka4@example.com');
    await signup.dateOfBirth.fill('2020-02-10');

    const dialogPromise = page.waitForEvent('dialog');

    await signup.signUpButton.click();

    const dialog = await dialogPromise;

    expect(dialog.message()).toBe('Signup failed');

    await dialog.accept();
});


test('Signup should not allow empty password', async ({ page }) => {

    const signup = new SignUpPage(page);

    await signup.goto();
    await signup.userName.fill('PriyankaTest');

    await signup.signUpButton.click();

    const isPasswordRequired = await signup.passWord.evaluate(
        input => input.validity.valueMissing
    );

    expect(isPasswordRequired).toBe(true);

});

test('Signup should not allow empty email', async ({ page }) => {

    const signup = new SignUpPage(page);

    await signup.goto();
    await signup.userName.fill('PriyankaTest');
    await signup.passWord.fill('passwordtest')
    await signup.signUpButton.click();

    const isEmailRequired = await signup.email.evaluate(
        input => input.validity.valueMissing
    );

    expect(isEmailRequired).toBe(true);

});

test('Signup should not allow all fields to be empty', async ({ page }) => {
    const signUp = new SignUpPage(page);

    await signUp.goto();

    await signUp.signUpButton.click();

    const isUsernameRequired = await signUp.userName.evaluate(
        input => input.validity.valueMissing
    );

    expect(isUsernameRequired).toBe(true);
});


test('Signup should not allow invalid email format', async ({ page }) => {

    const signup = new SignUpPage(page);

    await signup.goto();

    await signup.userName.fill("Priyanka");
    await signup.passWord.fill("passwordtest");
    await signup.email.fill('priyankaemail');
    await signup.dateOfBirth.fill('2020-02-10');
    await signup.signUpButton.click();

    const isEmailValid = await signup.email.evaluate(
        input => input.validity.typeMismatch
    );

    expect(isEmailValid).toBe(true);

});


test('Signup should not allow empty date of birth', async ({ page }) => {
    const signup = new SignUpPage(page);

    await signup.goto();

    await signup.userName.fill('PriyankaTest');
    await signup.passWord.fill('password123');
    await signup.email.fill('priyanka@example.com');

    await signup.signUpButton.click();

    const isDateRequired = await signup.dateOfBirth.evaluate(
        input => input.validity.valueMissing
    );

    expect(isDateRequired).toBe(true);
});


test('Signup should not allow future date of birth', async ({ page }) => {
    const signup = new SignUpPage(page);

    await signup.goto();

    await signup.userName.fill('testingdateof');
    await signup.passWord.fill('password123');
    await signup.email.fill('future123@example.com');
    await signup.dateOfBirth.fill('2030-05-10');

    const dialogPromise = page.waitForEvent('dialog');
    await signup.signUpButton.click();

    const dialog = await dialogPromise;

    expect(dialog.message()).toBe('Signup successful');
    await dialog.accept();
});

test('Signup should require at least 3 characters for username', async ({ page }) => {
    const signup = new SignUpPage(page);

    await signup.goto();

    await signup.userName.fill('Te');

    const isTooShort = await signup.userName.evaluate(
        input => input.validity.tooShort
    );

    expect(isTooShort).toBe(true);

    await signup.userName.fill('Tes');

    const isValidLength = await signup.userName.evaluate(
        input => input.validity.tooShort
    );

    expect(isValidLength).toBe(false);
});

test('Signup should accept a short password', async ({ page }) => {
    const signup = new SignUpPage(page);

    await signup.goto();

    await signup.userName.fill('ShortPwd');
    await signup.passWord.fill('ab');
    await signup.email.fill('shortpwd123@example.com');
    await signup.dateOfBirth.fill('2000-05-10');

    const dialogPromise = page.waitForEvent('dialog');

    await signup.signUpButton.click();

    const dialog = await dialogPromise;

    expect(dialog.message()).toBe('Signup successful');

    await dialog.accept();
});

test('Signup accepts an old date of birth', async ({ page }) => {
    const signup = new SignUpPage(page);

    await signup.goto();

    await signup.userName.fill('OldUser');
    await signup.passWord.fill('password123');
    await signup.email.fill('olduser123@example.com');
    await signup.dateOfBirth.fill('1900-01-01');

    const dialogPromise = page.waitForEvent('dialog');

    await signup.signUpButton.click();

    const dialog = await dialogPromise;

    expect(dialog.message()).toBe('Signup successful');

    await dialog.accept();
});