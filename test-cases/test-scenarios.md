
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

### TC_REG_002: Registration with Empty Username

Steps:
1. Open registration page
2. Leave the username field empty
3. Enter valid values in the other fields
4. Click Signup

Expected Result:
Registration should be prevented by required field validation.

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