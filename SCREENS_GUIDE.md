# 📱 Screens Implementation Guide

## All Figma Screens → React Pages Mapping

### ✅ 1. Login Page (Default)
**Figma:** https://www.figma.com/design/TvJ02pJlK19rViOK2viFbL/Untitled?node-id=1-13498&m=dev

**Route:** `/login`

**File:** `src/pages/Login.tsx`

**Component:** `LoginForm`

**Features:**
- ✅ Email input
- ✅ Password input
- ✅ "Forgot Password?" link
- ✅ "Next" button

---

### ✅ 2. Login Page (With Error)
**Figma:** https://www.figma.com/design/TvJ02pJlK19rViOK2viFbL/Untitled?node-id=1-13520&m=dev

**Route:** `/login` (same page, error state)

**File:** `src/pages/Login.tsx`

**Component:** `LoginForm`

**Features:**
- ✅ Email input (filled with sadiq@gmail.com)
- ✅ Password input (filled with *********)
- ✅ Red error message: "Incorrect Password try again"
- ✅ Red border on password input
- ✅ "Next" button

**How to trigger:** Enter wrong password and submit

---

### ✅ 3. Enter OTP (After Login)
**Figma:** https://www.figma.com/design/TvJ02pJlK19rViOK2viFbL/Untitled?node-id=1-13542&m=dev

**Route:** `/verify-otp`

**File:** `src/pages/VerifyOTP.tsx`

**Component:** `OTPVerificationForm`

**Features:**
- ✅ Title: "Enter OTP"
- ✅ Description: "Enter OTP that we've sent on your mail abcd@gmail.com"
- ✅ Label: "Enter OTP"
- ✅ 4 OTP input boxes
- ✅ First box has value "8"
- ✅ Other boxes show "-"
- ✅ "Log In" button

**Navigation:** Automatically redirected here after successful login if OTP is required

---

### ✅ 4. Forgot Password (Email + OTP)
**Figma:** https://www.figma.com/design/TvJ02pJlK19rViOK2viFbL/Untitled?node-id=1-13583&m=dev

**Route:** `/forgot-password`

**File:** `src/pages/ForgotPassword.tsx`

**Component:** `ForgotPasswordForm`

**Features:**
- ✅ Title: "Reset Your Password"
- ✅ Email input with label "Enter your email id"
- ✅ Email input shows "sadiq@gmail.com"
- ✅ "Send OTP" button inside email input (right side)
- ✅ OTP input section below email (ALWAYS VISIBLE)
- ✅ Label: "Enter OTP"
- ✅ 4 OTP input boxes
- ✅ First box has value "8"
- ✅ Other boxes show "-"
- ✅ "Next" button

**User Flow:**
1. Enter email
2. Click "Send OTP" button (inside email input)
3. OTP boxes become enabled
4. Enter 4-digit OTP
5. Click "Next" or OTP auto-completes → Navigate to Reset Password

---

### ✅ 5. Reset Password
**Figma:** https://www.figma.com/design/TvJ02pJlK19rViOK2viFbL/Untitled?node-id=1-13619&m=dev

**Route:** `/reset-password`

**File:** `src/pages/ResetPassword.tsx`

**Component:** `ResetPasswordForm`

**Features:**
- ✅ Title: "Reset Your Password"
- ✅ Input 1: "Enter New password" with placeholder "Enter password"
- ✅ Input 2: "Confirm New password" with placeholder "Enter password"
- ✅ "Reset password" button

**Navigation:** Reached from Forgot Password page after entering valid OTP

---

## 🎯 Complete User Flows

### Flow 1: Normal Login (No OTP)
```
/login → Enter email/password → Submit → /dashboard
```

### Flow 2: Login with OTP
```
/login → Enter email/password → Submit → /verify-otp → Enter OTP → /dashboard
```

### Flow 3: Login with Error
```
/login → Enter email/password → Submit (wrong password) → Show error message on same page
```

### Flow 4: Forgot Password → Reset
```
/login → Click "Forgot Password?" 
  → /forgot-password 
    → Enter email 
    → Click "Send OTP" 
    → Enter OTP in boxes below 
    → Click "Next" or auto-complete
  → /reset-password 
    → Enter new password 
    → Confirm password 
    → Submit 
  → /login (with success message)
```

---

## 📍 How to Access Each Screen

### In Browser (Development):

1. **Login Page**
   ```
   http://localhost:5173/login
   ```

2. **Verify OTP Page**
   ```
   http://localhost:5173/verify-otp
   ```
   (Normally accessed via login, but can access directly)

3. **Forgot Password Page**
   ```
   http://localhost:5173/forgot-password
   ```

4. **Reset Password Page**
   ```
   http://localhost:5173/reset-password
   ```
   (Normally accessed from forgot password, but can access directly)

5. **Dashboard Page** (Protected)
   ```
   http://localhost:5173/dashboard
   ```
   (Requires login)

---

## ✅ Verification Checklist

All screens implemented and accessible:

- [x] Login (Default) - `/login`
- [x] Login (Error State) - `/login` with error
- [x] Enter OTP (Login) - `/verify-otp`
- [x] Forgot Password (Email + OTP visible) - `/forgot-password`
- [x] Reset Password - `/reset-password`
- [x] Dashboard - `/dashboard`

All routes configured in `src/App.tsx`:
- [x] ROUTES.LOGIN
- [x] ROUTES.VERIFY_OTP
- [x] ROUTES.FORGOT_PASSWORD
- [x] ROUTES.RESET_PASSWORD
- [x] ROUTES.DASHBOARD

All components created:
- [x] LoginForm
- [x] OTPVerificationForm
- [x] ForgotPasswordForm (with email + OTP always visible)
- [x] ResetPasswordForm

All UI components:
- [x] Button
- [x] Input
- [x] OTPInput (4-digit with auto-focus, auto-advance, paste support)

---

## 🚀 Testing Each Screen

### Test Login Page
```bash
npm run dev
# Navigate to http://localhost:5173/login
# Try entering email and password
# Test "Forgot Password?" link
```

### Test Login Error
```bash
# On login page, enter any email and wrong password
# Submit form
# Should see red error: "Incorrect Password try again"
```

### Test OTP Verification
```bash
# After login (if OTP required), should redirect automatically
# Or manually go to: http://localhost:5173/verify-otp
# Enter 4-digit OTP (try pasting: 1234)
```

### Test Forgot Password
```bash
# Navigate to http://localhost:5173/forgot-password
# Should see:
#   - Email input with "Send OTP" button
#   - OTP boxes below (visible but disabled initially)
# Enter email → Click "Send OTP" → OTP boxes become enabled
```

### Test Reset Password
```bash
# Complete forgot password flow OR
# Manually navigate to: http://localhost:5173/reset-password
# Enter new password and confirmation
# Submit
```

---

## 📝 Notes

### ForgotPasswordForm Update
The Forgot Password screen now shows **BOTH** email input and OTP boxes visible at the same time (matching Figma), with OTP boxes disabled until "Send OTP" is clicked.

**Previous behavior (fixed):** OTP boxes only appeared after clicking Send OTP  
**Current behavior (correct):** OTP boxes always visible, just disabled until Send OTP clicked

### All Components Use Design Tokens
All colors, fonts, spacing match Figma design exactly:
- Primary color: #35898B
- Error color: #EC5252
- Font: Figtree
- Spacing: Matches Figma pixel-perfect

