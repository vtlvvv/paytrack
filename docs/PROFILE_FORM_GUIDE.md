# Profile Form - Field Guide

## Form Layout

### Complete Profile Form Structure

```
┌──────────────────────────────────────────────────────────┐
│                  Profile Information                      │
├──────────────────────────────────────────────────────────┤
│                                                           │
│  ┌────────┐                                              │
│  │        │   1. Your Name *                             │
│  │ Avatar │   ┌─────────────────────────────────────┐   │
│  │        │   │ John Doe                            │   │
│  │        │   └─────────────────────────────────────┘   │
│  └────────┘   Minimum 2 characters required             │
│                                                           │
│               2. Business Name                            │
│               ┌─────────────────────────────────────┐   │
│               │ Acme Corporation                    │   │
│               └─────────────────────────────────────┘   │
│                                                           │
│               3. Email Address                            │
│               user@example.com                            │
│               Email cannot be changed                     │
│                                                           │
│               4. Phone Number                             │
│               ┌─────────────────────────────────────┐   │
│               │ 1234567890                          │   │
│               └─────────────────────────────────────┘   │
│                                                           │
│               5. GST Number (Optional)                    │
│               ┌─────────────────────────────────────┐   │
│               │ 22AAAAA0000A1Z5                     │   │
│               └─────────────────────────────────────┘   │
│                                                           │
│  ─────────────────────────────────────────────────────  │
│                                                           │
│  [Save Changes]  [Cancel]                                │
│                                                           │
└──────────────────────────────────────────────────────────┘
```

## Field Specifications

### 1. Your Name ⭐ NEW
- **Position**: First field (top of form)
- **Label**: "Your Name *"
- **Type**: Text input
- **Required**: Yes (red asterisk)
- **Validation**: 
  - Required field
  - Minimum 2 characters
  - Trimmed before save
- **Placeholder**: "Enter your name"
- **Help Text**: "Minimum 2 characters required"
- **Example**: "John Doe", "Jane Smith"

### 2. Business Name
- **Position**: Second field
- **Label**: "Business Name"
- **Type**: Text input
- **Required**: No (but recommended)
- **Validation**: None
- **Placeholder**: "Enter business name"
- **Example**: "Acme Corporation", "Tech Solutions Ltd"

### 3. Email Address
- **Position**: Third field
- **Label**: "Email Address"
- **Type**: Display only (read-only)
- **Required**: N/A
- **Editable**: No
- **Note**: "Email cannot be changed"
- **Example**: "user@example.com"

### 4. Phone Number
- **Position**: Fourth field
- **Label**: "Phone Number"
- **Type**: Tel input
- **Required**: No
- **Validation**: 
  - Numeric only
  - Max 10 digits
  - Auto-formatted
- **Placeholder**: "1234567890"
- **Example**: "9876543210"

### 5. GST Number ⭐ NEW
- **Position**: Fifth field (bottom)
- **Label**: "GST Number (Optional)"
- **Type**: Text input
- **Required**: No
- **Validation**: None (optional field)
- **Placeholder**: "Enter GST number"
- **Example**: "22AAAAA0000A1Z5"

## Field States

### View Mode
```
Your Name
John Doe
```

### Edit Mode
```
Your Name *
┌─────────────────────────────────────┐
│ John Doe                            │
└─────────────────────────────────────┘
Minimum 2 characters required
```

### Error State
```
Your Name *
┌─────────────────────────────────────┐
│                                     │ ← Empty
└─────────────────────────────────────┘
⚠️ Name is required and must be at least 2 characters long
```

### Success State
```
✅ Profile updated successfully!
```

## Validation Messages

### Client-Side
```javascript
// Empty name
"Name is required and must be at least 2 characters long."

// Name too short (1 character)
"Name is required and must be at least 2 characters long."

// Session expired
"Session expired. Please login again."

// Update failed
"Failed to update profile. Please try again."

// Update success
"Profile updated successfully!"
```

### Server-Side
```json
// Missing name
{
  "error": "Name is required and must be at least 2 characters long",
  "status": 400
}

// Unauthorized
{
  "error": "Unauthorized",
  "status": 401
}

// Database error
{
  "error": "Failed to update profile",
  "details": "...",
  "status": 500
}
```

## Input Styling

### Default State
```css
className="w-full px-4 py-2 border border-gray-300 rounded-lg 
           focus:outline-none focus:ring-2 focus:ring-blue-500"
```

### Label
```css
className="block text-sm font-medium text-gray-500 mb-1"
```

### Required Indicator
```css
<span className="text-red-500">*</span>
```

### Help Text
```css
className="text-xs text-gray-500 mt-1"
```

### Error Text
```css
className="text-xs text-red-500 mt-1"
```

## Button States

### Edit Mode - Save Button
```
Default:  [Save Changes]
Hover:    [Save Changes] (darker blue)
Loading:  [⟳ Saving...]
Disabled: [Save Changes] (grayed out)
```

### Edit Mode - Cancel Button
```
Default:  [Cancel]
Hover:    [Cancel] (darker gray)
Disabled: [Cancel] (grayed out)
```

### View Mode - Edit Button
```
Default:  [Edit Profile]
Hover:    [Edit Profile] (darker blue)
```

## Responsive Behavior

### Desktop (1024px+)
```
┌────────────────────────────────────────┐
│ [Avatar]  Name Field                   │
│           Business Name Field          │
│           Email Field                  │
│           Phone Field                  │
│           GST Field                    │
│                                        │
│ [Save] [Cancel]                        │
└────────────────────────────────────────┘
```

### Mobile (< 768px)
```
┌──────────────────────┐
│     [Avatar]         │
│                      │
│ Name Field           │
│                      │
│ Business Name Field  │
│                      │
│ Email Field          │
│                      │
│ Phone Field          │
│                      │
│ GST Field            │
│                      │
│ [Save Changes]       │
│ [Cancel]             │
└──────────────────────┘
```

## Data Flow Diagram

```
User Opens Profile Page
         ↓
   Fetch User Data
         ↓
   Display Form
         ↓
   User Clicks "Edit"
         ↓
   Enable Input Fields
         ↓
   User Edits Name
         ↓
   User Clicks "Save"
         ↓
   Validate Name
         ↓
   ┌─────────────┐
   │ Valid?      │
   └─────────────┘
    ↓           ↓
   Yes          No
    ↓           ↓
   API Call    Show Error
    ↓
   Update DB
    ↓
   Return Data
    ↓
   Update UI
    ↓
   Show Success
```

## Example Values

### Valid Names
- ✅ "John Doe"
- ✅ "Jane Smith"
- ✅ "A B" (2 characters minimum)
- ✅ "محمد أحمد" (Unicode supported)
- ✅ "José García"

### Invalid Names
- ❌ "" (empty)
- ❌ " " (whitespace only)
- ❌ "A" (1 character)
- ❌ null
- ❌ undefined

### Valid GST Numbers
- ✅ "22AAAAA0000A1Z5"
- ✅ "27AAPFU0939F1ZV"
- ✅ "" (empty - optional)

### Valid Phone Numbers
- ✅ "9876543210"
- ✅ "1234567890"
- ✅ "" (empty - optional)

## Accessibility

### ARIA Labels
```html
<input
  type="text"
  aria-label="Your Name"
  aria-required="true"
  aria-invalid="false"
  aria-describedby="name-help-text"
/>
```

### Keyboard Navigation
- Tab: Move to next field
- Shift+Tab: Move to previous field
- Enter: Submit form (when in input)
- Escape: Cancel editing

### Screen Reader Announcements
- "Your Name, required, edit text"
- "Minimum 2 characters required"
- "Profile updated successfully"
- "Error: Name is required"

---

**Form Complete**: ✅  
**Fields**: 5 total (2 new)  
**Validation**: Client + Server  
**Responsive**: Mobile + Desktop  
**Accessible**: WCAG 2.1 AA
