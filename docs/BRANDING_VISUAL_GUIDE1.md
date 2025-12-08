# PayTrack Branding - Visual Guide

## Before & After Comparison

### Header Logo

#### Before
```
┌─────────────────────────────────────────────┐
│  [Collectly] Dashboard Invoices Reminders   │
│              Analytics  [₹] [@] ⚙          │
└─────────────────────────────────────────────┘
```

#### After ✅
```
┌─────────────────────────────────────────────┐
│  [PayTrack] Dashboard Invoices Reminders    │
│             Analytics  [₹] [@] ⚙           │
└─────────────────────────────────────────────┘
```

### Footer

#### Before
```
┌─────────────────────────────────────────────┐
│ © 2025 Collectly | Privacy | Terms          │
│ ☎ +91-xxx | ✉ support@collectly.com         │
│ 🔗 linkedin.com/company/collectly           │
└─────────────────────────────────────────────┘
```

#### After ✅
```
┌─────────────────────────────────────────────┐
│ © 2025 PayTrack | Privacy | Terms           │
│ ☎ +91-xxx | ✉ support@paytrack.com          │
│ 🔗 linkedin.com/company/paytrack            │
└─────────────────────────────────────────────┘
```

## Complete Dashboard View

```
┌─────────────────────────────────────────────────────────────┐
│                    HEADER (Fixed Top)                        │
│  [PayTrack] Dashboard Invoices Reminders Analytics          │
│                                    [₹ INR ▼] [@] ⚙         │
├──────────┬──────────────────────────────────────────────────┤
│          │                                                   │
│ SIDEBAR  │              MAIN CONTENT                        │
│          │                                                   │
│ ➕ Add   │  Dashboard                    [₹ INR ▼]         │
│ Invoice  │                                                   │
│          │  ┌──────────┐ ┌──────────┐ ┌──────────┐        │
│ 🔄 Sync  │  │Outstanding│ │ Overdue  │ │Collected │        │
│          │  │  ₹0.00   │ │  ₹0.00   │ │  ₹0.00   │        │
│ 👥 Clients│  └──────────┘ └──────────┘ └──────────┘        │
│          │                                                   │
│ 📄 Templates ┌─────────────────┐ ┌──────────────┐         │
│          │  │ Recent Invoices │ │  Upcoming    │         │
│          │  │                 │ │  Reminders   │         │
│          │  └─────────────────┘ └──────────────┘         │
│          │                                                   │
├──────────┴──────────────────────────────────────────────────┤
│                    FOOTER (Fixed Bottom)                     │
│  © 2025 PayTrack | Privacy Policy | Terms of Service       │
│  ☎ +91-1234567890 | ✉ support@paytrack.com                 │
│  🔗 LinkedIn | Instagram                                    │
└─────────────────────────────────────────────────────────────┘
```

## Branding Elements

### Logo
- **Text**: PayTrack
- **Style**: Gradient (pink-500 to green-500)
- **Font**: Bold, 2xl
- **Location**: Header left side

### Copyright
- **Text**: © 2025 PayTrack
- **Style**: Gray-600, small
- **Location**: Footer left side

### Contact Information
- **Email**: support@paytrack.com
- **Phone**: +91-1234567890
- **LinkedIn**: linkedin.com/company/paytrack
- **Instagram**: instagram.com/paytrack

## Color Scheme (Unchanged)

### Primary Colors
- **Pink**: #EC4899 (from-pink-500)
- **Green**: #10B981 (to-green-500)
- **Blue**: #3B82F6 (primary actions)

### Status Colors
- **Outstanding**: Blue (#3B82F6)
- **Overdue**: Red (#EF4444)
- **Collected**: Green (#10B981)

### Neutral Colors
- **Background**: Gray-50 (#F9FAFB)
- **Text**: Gray-900 (#111827)
- **Borders**: Gray-200 (#E5E7EB)

## Typography (Unchanged)

- **Font Family**: Inter
- **Logo Size**: 2xl (1.5rem / 24px)
- **Headings**: Bold, various sizes
- **Body**: Normal, base (1rem / 16px)

## Spacing (Unchanged)

- **Header Height**: 64px (h-16)
- **Footer Height**: 64px (h-16)
- **Sidebar Width**: 256px (w-64)
- **Content Padding**: 32px (p-8)

## Responsive Behavior (Unchanged)

### Desktop (1024px+)
- Full logo visible: "PayTrack"
- All navigation tabs visible
- Sidebar expanded

### Tablet (768px-1023px)
- Full logo visible: "PayTrack"
- Navigation tabs visible
- Sidebar adjusts

### Mobile (< 768px)
- Logo visible: "PayTrack"
- Hamburger menu for navigation
- Sidebar collapses to overlay

## Brand Voice

### Product Name
- **Primary**: PayTrack
- **Usage**: Always capitalize P and T
- **Never**: paytrack, Paytrack, Pay Track

### Tagline (Suggested)
- "Track your payments and invoices"
- "Payment tracking made simple"
- "Your invoice management solution"

## File Locations

### Components
```
components/
├── layout/
│   ├── Header.tsx          ← Logo: "PayTrack"
│   ├── Footer.tsx          ← Copyright: "© 2025 PayTrack"
│   └── DashboardLayout.tsx ← Contact info
```

### Pages
```
app/
└── dashboard/
    └── page.tsx            ← Uses all branded components
```

## Quick Reference

| Element | Value |
|---------|-------|
| **Product Name** | PayTrack |
| **Copyright** | © 2025 PayTrack |
| **Email** | support@paytrack.com |
| **LinkedIn** | /company/paytrack |
| **Instagram** | /paytrack |
| **Phone** | +91-1234567890 |

## Verification Steps

1. ✅ Open dashboard at `/dashboard`
2. ✅ Check header shows "PayTrack"
3. ✅ Scroll to bottom, verify footer shows "© 2025 PayTrack"
4. ✅ Check email link shows support@paytrack.com
5. ✅ Verify social links point to paytrack accounts
6. ✅ Test all navigation - should work perfectly
7. ✅ Check mobile view - branding consistent

---

**Branding**: PayTrack ✅  
**Status**: Live  
**Consistency**: 100%  
**Ready**: Production
