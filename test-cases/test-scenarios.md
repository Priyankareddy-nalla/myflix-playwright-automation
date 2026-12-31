
# Test Scenarios - myFlix Application

## Authentication

## Login

### TC_LOGIN_001: Valid Login

Steps:
1. Open login page
2. Enter valid username
3. Enter valid password
4. Click Login

Expected Result:
User should be logged in successfully.

### TC_LOGIN_002: Invalid Login

Steps:
1. Enter invalid credentials
2. Click Login

Expected Result:
Error message should be displayed.

Status: Passed

### TC_LOGIN_003 – Login with Empty Username

Objective: Verify that the user cannot log in with an empty username.

Test Steps:

1. Open the MyFlix login page.

2. Leave the username field empty.

3. Enter a valid password.

4. Click the Login button.

Test Data: Empty username, valid password.

Expected Result: The browser should display required-field validation for the username and prevent form submission.

Actual Result: Browser required-field validation was triggered. Login was prevented.

Status: Passed

### TC_LOGIN_004 – Login with Empty Password

Objective: Verify that the user cannot log in with an empty password.

Test Steps:

1. Open the MyFlix login page.

2. Enter a valid username.

3. Leave the password field empty.

4. Click the Login button.

Test Data: Valid username, empty password.

Expected Result: The browser should display required-field validation for the password and prevent form submission.

Actual Result: Browser required-field validation was triggered. Login was prevented.

Status: Passed

### TC_LOGIN_005 – Login with Both Fields Empty

Objective: Verify that the user cannot log in when both fields are empty.

Test Steps:

1. Open the MyFlix login page.

2. Leave the username field empty.

3. Leave the password field empty.

4. Click the Login button.

Test Data: Empty username and empty password.

Expected Result: The browser should display required-field validation and prevent form submission.

Actual Result: Browser required-field validation was triggered for the username field. Login was prevented.

Status: Passed


TC_LOGIN_006 – Login with Incorrect Password

Objective: Verify that the application prevents login when an incorrect password is entered.

Test Steps:

1. Open the MyFlix login page.
2. Enter a valid registered username.
3. Enter an incorrect password.
4. Click the Login button.

Test Data: Valid registered username and incorrect password.

Expected Result: The application should reject the login attempt and display an appropriate error message.

Actual Result: The application displayed a popup message: "No such user".

Status: Passed

## Registration

### TC_REG_001: Valid Registration

Steps:
1. Open registration page
2. Enter a valid username
3. Enter a valid password
4. Enter a valid email address
5. Enter date of birth
6. Click Signup

Expected Result:
User should register successfully and receive a success message.

Actual Result:
User registered successfully and received a success message.

Status: Passed

### TC_REG_002: Registration with Empty Username

Steps:
1. Open registration page
2. Leave the username field empty
3. Enter valid values in the other fields
4. Click Signup

Expected Result:
Registration should be prevented by required field validation.

Actual Result: Browser displays required-field validation.

Status: Passed

### TC_REG_003: Registration with Duplicate Username

Steps:
1. Open registration page
2. Enter an existing username
3. Enter a valid password
4. Enter a new email address
5. Enter date of birth
6. Click Signup

Expected Result:
Registration should be rejected with an error message.

Actual Result:
Application displayed error message.

Status: Passed

### TC_REG_004: Registration with Duplicate Email

Steps:
1. Open registration page
2. Enter a new username
3. Enter a valid password
4. Enter an email address that is already registered
5. Enter date of birth
6. Click Signup

Expected Result:
Duplicate email registration should be rejected if email uniqueness is required.

Actual Result:
Application accepts registration with an existing email address.


### TC_REG_005: Registration with Empty Password

Steps: 
1. Enter a username, leave password empty, enter a valid email and date of birth, then click Signup.
2. Expected Result: Registration should be prevented, and password validation should appear.

Actual Result: Browser displays required-field validation.

Status: Passed

### TC_REG_006: Registration with Empty Email

Steps: 
1. Enter a username and password, leave email empty, enter date of birth, then click Signup.

Expected Result: Registration should be preventedand email validation should appear.

Actual Result: Browser displays required-field validation.

Status: Passed

### TC_REG_007: Registration with All Fields Empty

Steps: 
1. Open registration page and click Signup without entering any details.

Expected Result: Registration should be prevented, and username validation should appear.

Actual Result: Browser displays username required validation.

Status: Passed

### TC_REG_008: Registration with Invalid Email Format

Steps:
1. Open the registration page.
2. Enter a valid username.
3. Enter a valid password.
4. Enter an invalid email address (e.g., priyanka123).
5. Enter a valid date of birth.
6. Click the Signup button.

Expected Result: Registration should be prevented and an email format validation message should be displayed.

Actual Result: Browser displays a validation message asking for a valid email address (including @).

Status: Passed

### TC_REG_009: Registration with Empty Date of Birth

Steps:
1. Open the registration page.
2. Enter a valid username.
3. Enter a valid password.
4. Enter a valid email address.
5. Leave the date of birth field empty.
6. Click the Signup button.

Expected Result: Registration should be prevented, and date of birth required-field validation should appear.

Actual Result: Browser displays required-field validation for date of birth.

Status: Passed

### TC_REG_010: Registration with Future Date of Birth

Steps:
1. Open the registration page.
2. Enter a valid username.
3. Enter a valid password.
4. Enter a valid email address.
5. Enter a future date of birth (e.g., 2030-05-10).
6. Click the Signup button.

Expected Result:
Registration should be rejected, and an appropriate validation message should be displayed because the date of birth is in the future.

Actual Result:
Application displays "Signup successful" and accepts the registration. Database verification confirms that future dates of birth are saved.

Status: Potential Defect

Evidence: Database screenshot showing future dates of birth


### TC_REG_011 – Username Minimum Length Validation

**Objective:** Verify that the username must contain at least 3 characters.

**Test Data:**
- 2 characters: Te
- 3 characters: Tes

**Expected Result:** Usernames shorter than 3 characters should be rejected. A username with 3 characters should meet the minimum length requirement.

**Actual Result:** The 2-character username was rejected and the 3-character username met the minimum length requirement.

**Status:** Passed

### TC_REG_012 – Registration with a Short Password

**Objective:** Verify how the application handles a very short password.

**Test Data:** Password with 2 characters (ab).

**Expected Result:** No minimum password length is specified in the current application requirements.

**Actual Result:** Registration was successful with a 2-character password.

**Status:** Passed

### TC_REG_013 – Registration with an Old Date of Birth

**Objective:** Verify whether the application accepts an old date of birth.

**Test Data:** 1900-01-01

**Expected Result:** The application should handle valid historical dates of birth according to its requirements.

**Actual Result:** Registration was successful with the date of birth 1900-01-01.

**Status:** Passed