# 🎮 User Interactions Guide

## All Interactive Elements & How They Should Work

### ✅ Fixed Issues
1. ✅ Tailwind color classes properly configured
2. ✅ OTP inputs now clickable and typeable
3. ✅ Input fields have visible borders
4. ✅ Buttons work correctly
5. ✅ "Forgot Password?" link works
6. ✅ All form validations active

---

## 📝 Login Page (`/login`)

### Interactions:

#### 1. **Email Input**
- ✅ Click to focus
- ✅ Type email address
- ✅ Shows validation error if invalid

#### 2. **Password Input**
- ✅ Click to focus
- ✅ Type password (hidden with dots)
- ✅ Shows error message if incorrect: "Incorrect Password try again"
- ✅ Input border turns red on error

#### 3. **"Forgot Password?" Link**
- ✅ Click to navigate to `/forgot-password`
- ✅ Appears below password field
- ✅ Teal color (#286768)
- ✅ Underlines on hover

#### 4. **"Next" Button**
- ✅ Click to submit form
- ✅ Shows loading spinner when submitting
- ✅ Validates email and password before submit
- ✅ Shows error if fields empty

---

## 🔐 Verify OTP Page (`/verify-otp`)

### Interactions:

#### 1. **OTP Input Boxes (4 boxes)**
- ✅ **Auto-focus**: First box focused on load
- ✅ **Click any box**: Can click to focus specific box
- ✅ **Type number**: Enter 0-9 only
- ✅ **Auto-advance**: Moves to next box after typing
- ✅ **Backspace**: Moves to previous box if current is empty
- ✅ **Arrow keys**: Left/Right arrows navigate between boxes
- ✅ **Paste**: Can paste 4-digit code (e.g., "1234")
- ✅ **Auto-submit**: Submits when 4th digit entered

#### 2. **Visual Feedback**
- ✅ Light cyan background (#EEFCFD)
- ✅ Teal border (#1F5051)
- ✅ Blue ring on focus
- ✅ Hover effect

#### 3. **"Log In" Button**
- ✅ Click to submit OTP
- ✅ Shows loading spinner
- ✅ Redirects to dashboard on success

---

## 🔑 Forgot Password Page (`/forgot-password`)

### Interactions:

#### 1. **Email Input**
- ✅ Click to focus
- ✅ Type email address
- ✅ Has "Send OTP" button on the right side (inside input)
- ✅ Shows validation error if invalid

#### 2. **"Send OTP" Button** (inside email input)
- ✅ Click to send OTP to email
- ✅ Disabled until email is entered
- ✅ Shows loading state
- ✅ Success notification appears
- ✅ OTP boxes below become enabled

#### 3. **OTP Input Boxes** (always visible)
- ✅ **Initially disabled**: Gray/faded appearance
- ✅ **Enabled after Send OTP**: Becomes interactive
- ✅ Same interactions as Verify OTP page:
  - Auto-focus on first box
  - Type numbers
  - Auto-advance
  - Backspace navigation
  - Arrow key navigation
  - Paste support
  - Auto-complete on 4th digit

#### 4. **"Next" Button**
- ✅ **Initially disabled**: Until OTP sent and entered
- ✅ Click to proceed to reset password
- ✅ Auto-navigates when OTP complete

---

## 🔄 Reset Password Page (`/reset-password`)

### Interactions:

#### 1. **"Enter New password" Input**
- ✅ Click to focus
- ✅ Type new password (hidden)
- ✅ Shows error if less than 8 characters
- ✅ Shows error if empty

#### 2. **"Confirm New password" Input**
- ✅ Click to focus
- ✅ Type password again (hidden)
- ✅ Shows error if doesn't match
- ✅ Shows error if empty

#### 3. **"Reset password" Button**
- ✅ Click to submit
- ✅ Shows loading spinner
- ✅ Validates both password fields
- ✅ Success message appears
- ✅ Redirects to login

---

## 🧪 Testing Each Interaction

### Test 1: Login Flow
```
1. Open http://localhost:5173/login
2. Click email input → Type "test@example.com"
3. Click password input → Type "password123"
4. Click "Next" button
5. Should show loading spinner
6. Should navigate (if API connected)
```

### Test 2: Login Error
```
1. On login page
2. Enter email: "test@example.com"
3. Enter password: "wrongpass"
4. Click "Next"
5. Should show: "Incorrect Password try again" in red
6. Password input should have red border
```

### Test 3: Forgot Password Link
```
1. On login page
2. See "Forgot Password?" link below password
3. Click the link
4. Should navigate to /forgot-password
```

### Test 4: OTP Input - Typing
```
1. Go to /verify-otp (or /forgot-password after Send OTP)
2. First box should be auto-focused
3. Type "1" → Cursor moves to box 2
4. Type "2" → Cursor moves to box 3
5. Type "3" → Cursor moves to box 4
6. Type "4" → Form should auto-submit
```

### Test 5: OTP Input - Backspace
```
1. In OTP boxes with values: "12__"
2. Press Backspace in box 3
3. Should move back to box 2
4. Press Backspace again
5. Should clear box 2 and stay there
```

### Test 6: OTP Input - Arrow Keys
```
1. In OTP box 2
2. Press Right Arrow → Moves to box 3
3. Press Right Arrow → Moves to box 4
4. Press Left Arrow → Moves to box 3
5. Press Left Arrow → Moves to box 2
```

### Test 7: OTP Input - Paste
```
1. Copy text "5678"
2. Click on first OTP box
3. Paste (Cmd/Ctrl + V)
4. All 4 boxes should fill: 5, 6, 7, 8
5. Cursor should be on last box
```

### Test 8: Forgot Password Flow
```
1. Go to /forgot-password
2. See email input and OTP boxes (grayed out)
3. Type email: "test@example.com"
4. Click "Send OTP" button (inside email input)
5. OTP boxes should become enabled (colors change)
6. Type 4-digit OTP: "1234"
7. Should auto-navigate to /reset-password
```

### Test 9: Reset Password
```
1. On /reset-password page
2. Click "Enter New password"
3. Type: "newpass123"
4. Click "Confirm New password"
5. Type: "newpass123" (same)
6. Click "Reset password"
7. Should show success message
8. Should redirect to /login
```

### Test 10: Reset Password - Mismatch Error
```
1. On /reset-password page
2. New password: "pass123"
3. Confirm password: "pass456" (different)
4. Click "Reset password"
5. Should show error: "Passwords do not match" in red
```

---

## 🎨 Visual States

### Input States:
- **Default**: Light cyan background, gray border
- **Focus**: Blue ring around input
- **Error**: Red border, red text below
- **Disabled**: Faded, not clickable

### Button States:
- **Default**: Teal background (#35898B)
- **Hover**: Darker teal (#286768)
- **Loading**: Spinner icon + "Loading..." text
- **Disabled**: Faded, not clickable

### OTP Box States:
- **Empty**: Shows "-" placeholder
- **Filled**: Shows digit
- **Focused**: Blue ring, teal border
- **Error**: Red border
- **Disabled**: Faded, not clickable

---

## ⌨️ Keyboard Shortcuts

### Global:
- **Tab**: Move to next input
- **Shift + Tab**: Move to previous input
- **Enter**: Submit form (if valid)

### OTP Specific:
- **0-9**: Enter digit
- **Backspace**: Clear and move back
- **Left Arrow**: Move to previous box
- **Right Arrow**: Move to next box
- **Cmd/Ctrl + V**: Paste OTP code

---

## 🐛 Common Issues & Solutions

### Issue: "OTP boxes not clickable"
✅ **Fixed!** Updated Tailwind config and component styling

### Issue: "Can't type in OTP boxes"
✅ **Fixed!** Text color and border visibility improved

### Issue: "Forgot Password link doesn't work"
✅ **Fixed!** React Router navigation properly set up

### Issue: "Form doesn't validate"
✅ **Working!** All validation in place

### Issue: "Button stays disabled"
✅ **Fixed!** Proper state management

---

## 🚀 Next Steps

After testing these interactions:

1. ✅ All inputs should be clickable and typeable
2. ✅ OTP boxes should work smoothly
3. ✅ Navigation between pages should work
4. ✅ Error messages should appear correctly
5. ✅ Loading states should show

If any interaction doesn't work, check the browser console for errors!

