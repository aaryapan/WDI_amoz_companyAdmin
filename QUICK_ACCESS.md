# 🚀 Quick Access - All Pages

## Direct URLs (Development)

Open these URLs directly in your browser:

### 🔐 Authentication Pages

#### 1. **Login Page** ✅
```
http://localhost:5173/login
```
- Email and password inputs
- "Forgot Password?" link
- **NEW**: "(Test OTP page)" link for quick testing

---

#### 2. **Verify OTP Page (After Login)** ✅
```
http://localhost:5173/verify-otp
```
- 4 OTP input boxes
- Shows email that OTP was sent to
- "Log In" button

**How to access:**
- **Method 1**: From login page, click "(Test OTP page)" link (development only)
- **Method 2**: Navigate directly to URL above
- **Method 3**: Login with credentials (if API returns no token)

---

#### 3. **Forgot Password Page** ✅
```
http://localhost:5173/forgot-password
```
- Email input with "Send OTP" button
- OTP boxes (always visible, disabled until OTP sent)
- "Next" button

**How to access:**
- **Method 1**: From login page, click "Forgot Password?" link
- **Method 2**: Navigate directly to URL above

---

#### 4. **Reset Password Page** ✅
```
http://localhost:5173/reset-password
```
- New password input
- Confirm password input
- "Reset password" button

**How to access:**
- **Method 1**: Complete forgot password flow (enter email + OTP)
- **Method 2**: Navigate directly to URL above

---

#### 5. **Dashboard Page** 🔒 (Protected)
```
http://localhost:5173/dashboard
```
- Shows user info after login
- Requires authentication

**How to access:**
- Must be logged in (have valid token)
- Otherwise redirects to `/login`

---

## 📋 All Pages Summary

| Page | URL | Status | Direct Access |
|------|-----|--------|---------------|
| Login | `/login` | ✅ Ready | Yes |
| Verify OTP (Login) | `/verify-otp` | ✅ Ready | Yes (with test link) |
| Forgot Password | `/forgot-password` | ✅ Ready | Yes |
| Reset Password | `/reset-password` | ✅ Ready | Yes |
| Dashboard | `/dashboard` | ✅ Ready | No (requires auth) |

---

## 🧪 Testing Each Screen

### Test the OTP Verification Page (After Login)

**Option 1 - Using Test Link (Recommended):**
```bash
1. Open http://localhost:5173/login
2. Look for gray text "(Test OTP page)" below Forgot Password link
3. Click it
4. You're now on the OTP verification page!
5. Try entering 4-digit OTP
```

**Option 2 - Direct URL:**
```bash
1. Open http://localhost:5173/verify-otp directly
2. Enter 4-digit OTP in the boxes
3. Test typing, backspace, arrow keys, paste
```

**Option 3 - Through Login Flow (requires API):**
```bash
1. Open http://localhost:5173/login
2. Enter email and password
3. Click "Next"
4. If API returns response without token, auto-redirects to OTP page
```

---

## 🎯 Complete User Flows

### Flow 1: Login → OTP → Dashboard
```
1. Go to: http://localhost:5173/login
2. Enter email: test@example.com
3. Enter password: password123
4. Click "Next"
5. → Redirects to: /verify-otp (if API requires OTP)
6. Enter OTP: 1234
7. → Redirects to: /dashboard
```

### Flow 2: Forgot Password → Reset
```
1. Go to: http://localhost:5173/login
2. Click "Forgot Password?"
3. → Redirects to: /forgot-password
4. Enter email: test@example.com
5. Click "Send OTP" (inside input)
6. OTP boxes become enabled
7. Enter OTP: 1234
8. → Redirects to: /reset-password
9. Enter new password
10. Confirm password
11. Click "Reset password"
12. → Redirects to: /login
```

---

## 🔍 Finding the Pages

### In Browser DevTools (React Router):

All routes are defined in `src/App.tsx`:

```typescript
<Route path="/login" element={<Login />} />
<Route path="/verify-otp" element={<VerifyOTP />} />  // ← OTP PAGE HERE
<Route path="/forgot-password" element={<ForgotPassword />} />
<Route path="/reset-password" element={<ResetPassword />} />
<Route path="/dashboard" element={<Dashboard />} />
```

### File Locations:

```
Pages:
src/pages/Login.tsx              → /login
src/pages/VerifyOTP.tsx          → /verify-otp (OTP AFTER LOGIN)
src/pages/ForgotPassword.tsx    → /forgot-password
src/pages/ResetPassword.tsx     → /reset-password
src/pages/Dashboard.tsx          → /dashboard

Components:
src/features/auth/components/LoginForm.tsx
src/features/auth/components/OTPVerificationForm.tsx  ← OTP COMPONENT
src/features/auth/components/ForgotPasswordForm.tsx
src/features/auth/components/ResetPasswordForm.tsx
```

---

## ⚡ Quick Navigation in Development

The **"(Test OTP page)"** link on the login page allows instant access to:
- ✅ Verify OTP page
- ✅ Without needing API
- ✅ With pre-filled email
- ✅ Only visible in development mode

This makes testing much faster!

---

## 📝 What Each Page Shows

### VerifyOTP Page (`/verify-otp`)
```
┌─────────────────────────────┐
│     [AMOZ LOGO]            │
│                             │
│      Enter OTP              │
│ Enter OTP that we've sent   │
│ on your mail test@email.com │
│                             │
│   Enter OTP                 │
│   [8] [-] [-] [-]          │
│                             │
│   [   Log In   ]           │
└─────────────────────────────┘
```

### Key Features:
- ✅ Shows email address
- ✅ 4 OTP input boxes
- ✅ Auto-focus on first box
- ✅ Type to advance
- ✅ Backspace to go back
- ✅ Paste support
- ✅ "Log In" button

---

## 🎨 Matches Figma Design

The Verify OTP page matches this Figma screen:
- **URL**: https://www.figma.com/design/TvJ02pJlK19rViOK2viFbL/Untitled?node-id=1-13542&m=dev
- **Node ID**: 1-13542
- **Design**: White card, AMOZ logo, title, description, 4 OTP boxes, button

All styling, spacing, colors match pixel-perfect! ✨

---

## 🚨 Important Notes

1. **Development Test Link**: The "(Test OTP page)" link only shows in development mode
2. **Production**: In production, only reach OTP page through proper login flow
3. **Direct URL Access**: You can always navigate directly to `/verify-otp` for testing
4. **Authentication**: Dashboard requires valid token, others are public

---

## ✅ All 5 Auth Screens Confirmed

1. ✅ Login - `/login`
2. ✅ **OTP Verification (After Login)** - `/verify-otp` ← This one!
3. ✅ Forgot Password - `/forgot-password`  
4. ✅ Reset Password - `/reset-password`
5. ✅ Dashboard - `/dashboard`

**All pages are implemented and accessible!** 🎉

