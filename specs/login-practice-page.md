# Test Plan: Login Practice Page

**Target:** https://rahulshettyacademy.com/loginpagePractise/
**Seed:** `seed.spec.ts`
**Output:** `tests/login-practice-page.spec.ts`

## Application overview

A practice login form. It has:

- Username and Password fields (`#username`, `#password`)
- A user-type radio group: **Admin** (selected by default) or **User**
- A role dropdown: Student (default), Teacher or Consultant
- An "I Agree to the terms and conditions" checkbox (`#terms`)
- A **Sign In** button (`#signInBtn`)

The valid credentials are printed on the page: `(username is rahulshettyacademy and Password is …)`.

Observed behavior:

| Action | Result |
|---|---|
| Sign in with empty fields | Red alert: `Empty username/password.` The page stays put. |
| Sign in with wrong credentials | Red alert: `Incorrect username/password.` The alert hides itself within ~6 s. The typed values stay in the fields. |
| Select the **User** radio | A modal opens: "You will be limited to only fewer functionalities of the app. Proceed?" with **Cancel** and **Okay**. Cancel goes back to Admin. |
| Sign in with valid credentials | Redirect to `/angularpractice/shop`, page title `ProtoCommerce`. The page shows 4 product cards and `Checkout ( 0 )`. |
| Sign in **without** ticking terms | The login still succeeds. The checkbox is not enforced. |
| Username in a different case | Rejected. The username is case-sensitive. |

## Assumptions

- Every scenario starts from a fresh browser context on the login page.
- Credentials are **read from the on-page hint text at runtime**, not hard-coded, because the password looks like it gets rotated.
- Scenarios are independent and can run in any order or in parallel.

## Scenarios

### 1. Page loads with the correct default state
1. Open the login page.
2. Verify the title contains `LoginPage Practise`.
3. Verify Username and Password are empty and Password has `type="password"`.
4. Verify **Admin** is checked and **User** is not.
5. Verify the dropdown shows **Student** and offers exactly `Student, Teacher, Consultant`.
6. Verify the terms checkbox is unchecked and **Sign In** is visible.

**Success:** every default matches. **Failure:** any default differs.

### 2. Successful login as Admin (happy path)
1. Read the credentials from the hint text.
2. Fill Username and Password.
3. Keep **Admin** selected and tick the terms checkbox.
4. Click **Sign In**.
5. Verify the URL matches `/angularpractice/shop` and the title is `ProtoCommerce`.
6. Verify 4 product cards are shown and the checkout link reads `Checkout ( 0 )`.

### 3. Successful login as User with Teacher role
1. Fill valid credentials.
2. Select **User** and verify the confirmation modal text.
3. Click **Okay** and verify the modal closes and **User** stays checked.
4. Pick **Teacher** in the dropdown and tick the terms checkbox.
5. Click **Sign In** and verify you land on the shop page.

### 4. Cancelling the User-role modal goes back to Admin
1. Select **User** and wait for the modal.
2. Click **Cancel**.
3. Verify the modal is hidden, **Admin** is checked and **User** is not.

### 5. Empty credentials are rejected
1. Leave both fields empty and click **Sign In**.
2. Verify the alert reads `Empty username/password.`
3. Verify the URL is still the login page.

### 6. Wrong username and password are rejected
1. Fill `invalidUser` / `invalidPass` and click **Sign In**.
2. Verify the alert reads `Incorrect username/password.`
3. Verify the URL is still the login page.

### 7. Valid username with a wrong password is rejected, and the alert hides itself
1. Fill the valid username and the password `wrongPassword123`, then click **Sign In**.
2. Verify the alert reads `Incorrect username/password.`
3. Verify both fields still hold the typed values.
4. Verify the alert becomes hidden within 10 s.

### 8. Username is case-sensitive
1. Fill the valid username in a different case (`RahulShettyAcademy`) and the valid password.
2. Click **Sign In**.
3. Verify the alert reads `Incorrect username/password.` and the URL is still the login page.

### 9. Terms checkbox is not enforced (documents current behavior)
1. Fill valid credentials and leave terms **unchecked**.
2. Click **Sign In**.
3. Verify the login succeeds and you land on the shop page.

> ⚠️ This is likely a product defect: most login forms require the box. The test records today's behavior so a change gets noticed.
