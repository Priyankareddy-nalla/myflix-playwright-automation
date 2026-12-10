# myFlix E2E Test Automation
End-to-end test automation for the myFlix application using Playwright and JavaScript.

## About the Project
This project focuses on automating key user flows of the myFlix movie application to verify functionality and improve software quality.

## Technologies Used
- Playwright
- JavaScript
- Node.js
- Git and GitHub

## Automated Test Scenarios
- Registration functionality 
- Login functionality
- Movie search
- Movie details
- User profile
- Profile update

## Test Automation Approach
- Page Object Model (POM)
- Locators and assertions
- Automated test execution
- Functional validation of user flows

## Project Purpose
This project is part of my continuous learning and practical development in software testing and test automation.

## Duplicate Registration Testing
Tested how the MyFlix application handles duplicate user registration using Playwright.

## Test Results
| Test Case | Expected Result | Actual Result | Status |
|---|---|---|---|
| Valid Signup | User should register successfully | Signup successful | Passed |
| Empty Username | Registration should be prevented | Required field validation | Passed |
| Duplicate Username | Duplicate username should be rejected | Signup failed | Passed |
| Duplicate Email | Duplicate email should be rejected (if required) | Signup successful | Potential Issue |

## Test Evidence
## 1.Duplicate Username

Verified through Playwright automation that the application rejects an existing username and displays the error message Signup failed.

## 2.Duplicate Email

The application accepts registration with an email address that already exists.

![Duplicate Email](screenshots/duplicate-email.png)

### 3. Future Date of Birth Validation

The application accepts future dates of birth and successfully stores them in the database, indicating a potential validation issue.

Result: Potential Defect

![Database Evidence:](screenshots/DoB.png)
