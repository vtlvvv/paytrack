# Collectly SaaS Dashboard - Layout Overview

## Visual Structure

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  HEADER (Fixed Top - Full Width)                                           │
│  ┌──────┐  ┌────────────────────────────────┐  ┌──────────────────────┐   │
│  │ Logo │  │ Dashboard | Invoices |         │  │ Profile | Settings   │   │
│  │      │  │ Reminders | Analytics          │  │   Icon  |   Gear     │   │
│  └──────┘  └────────────────────────────────┘  └──────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘
┌──────────┬──────────────────────────────────────────────────────────────────┐
│          │  MAIN CONTENT AREA (Scrollable)                                  │
│ SIDEBAR  │  ┌────────────────────────────────┐  Currency: [INR▼]           │
│ (Below   │  │                                │                              │
│ Header)  │  │  SUMMARY CARDS                 │                              │
│          │  │  ┌──────┐ ┌──────┐ ┌──────┐  │                              │
│ Quick    │  │  │ Out- │ │ Over-│ │Collec│  │                              │
│ Actions: │  │  │stand.│ │ due  │ │ ted  │  │                              │
│          │  │  └──────┘ └──────┘ └──────┘  │                              │
│ [+ Add   │  └────────────────────────────────┘                              │
│ Invoice] │                                                                   │
│          │  RECENT INVOICES TABLE                                            │
│ [Sync]   │  ┌──────────────────────────────────────────────────────────┐   │
│          │  │ Client | Invoice# | Amount | Due Date | Status           │   │
│ [Clients]│  │ ──────────────────────────────────────────────────────── │   │
│          │  │ Acme   | INV-001  | ₹5,000 | Dec 15   | Pending          │   │
│ [Templa- │  └──────────────────────────────────────────────────────────┘   │
│  tes]    │                                                                   │
│          │  UPCOMING REMINDERS WIDGET                                        │
│ Active:  │  ┌──────────────────────────────────────────────────────────┐   │
│ ▶ Dash-  │  │ • Acme Corp - Payment Due - Dec 8 [email]               │   │
│   board  │  │ • Tech Solutions - Overdue - Dec 9 [email][sms]         │   │
│          │  └──────────────────────────────────────────────────────────┘   │
│          │                                                                   │
│          │  ANALYTICS PREVIEW                                                │
│          │  ┌──────────────────────────────────────────────────────────┐   │
│          │  │ Collection Trends | Overdue Aging                        │   │
│          │  │ [Chart]           | [Pie Chart]                          │   │
│          │  └──────────────────────────────────────────────────────────┘   │
│          │                                                                   │
└──────────┴──────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────────────────┐
│  FOOTER (Fixed Bottom - Full Width)                                        │
│  ┌──────────────────┐ ┌──────────────────────┐ ┌────────────────────────┐ │
│  │ © 2025 Collectly │ │ Privacy | Terms      │ │ 📞 +91-XXX | ✉️ email  │ │
│  │                  │ │                      │ │ 🔗 LinkedIn | Instagram│ │
│  └──────────────────┘ └──────────────────────┘ └────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘
```

## Component Hierarchy

```
App
├── Header (Fixed)
│   ├── Logo
│   ├── NavigationTabs
│   │   ├── Dashboard
│   │   ├── Invoices
│   │   ├── Reminders
│   │   └── Analytics
│   ├── ProfileIcon
│   │   └── ProfileDropdown
│   │       ├── BusinessInfo
│   │       ├── EditProfileButton
│   │       └── LogoutButton
│   └── SettingsGear
│
├── MainLayout
│   ├── Sidebar
│   │   ├── QuickActions
│   │   │   ├── AddInvoiceButton
│   │   │   ├── SyncButton
│   │   │   ├── ClientsButton
│   │   │   └── TemplatesButton
│   │   └── ActiveSectionIndicator
│   │
│   └── MainContentArea (Scrollable)
│       ├── CurrencySelector
│       ├── DashboardCards
│       │   ├── OutstandingCard
│       │   ├── OverdueCard
│       │   └── CollectedCard
│       ├── InvoiceTable
│       │   └── InvoiceRow[]
│       ├── ReminderWidget
│       │   └── ReminderItem[]
│       └── AnalyticsPreview
│           ├── CollectionTrendsChart
│           └── OverdueAgingChart
│
└── Footer (Fixed)
    ├── LeftSection
    │   └── Copyright
    ├── CenterSection
    │   ├── PrivacyPolicyLink
    │   └── TermsOfServiceLink
    └── RightSection
        ├── ContactInfo
        │   ├── PhoneIcon + PhoneLink
        │   └── EmailIcon + EmailLink
        └── SocialMediaIcons
            ├── LinkedInIcon + Link
            └── InstagramIcon + Link
```

## Layout Specifications

### Desktop Layout (≥1024px)

- **Header**: Full width, height: 64px, fixed top
- **Sidebar**: Width: 240px, fixed left, below header, above footer
- **Main Content**: Remaining width, scrollable, padding: 24px
- **Footer**: Full width, height: 48px, fixed bottom

### Tablet Layout (768px - 1023px)

- **Header**: Full width, height: 64px, fixed top
- **Sidebar**: Width: 200px, collapsible
- **Main Content**: Remaining width, scrollable, padding: 16px
- **Footer**: Full width, height: 48px, fixed bottom

### Mobile Layout (<768px)

- **Header**: Full width, height: 56px, fixed top
- **Sidebar**: Hidden, accessible via hamburger menu (overlay)
- **Main Content**: Full width, scrollable, padding: 12px
- **Footer**: Full width, height: 48px, fixed bottom

## Color Palette

### Primary Colors
- **Blue Primary**: `#3B82F6` (Tailwind blue-600)
- **Blue Hover**: `#2563EB` (Tailwind blue-700)
- **Blue Light**: `#DBEAFE` (Tailwind blue-100)

### Neutral Colors
- **White**: `#FFFFFF`
- **Gray 50**: `#F9FAFB` (Background)
- **Gray 100**: `#F3F4F6` (Card background)
- **Gray 200**: `#E5E7EB` (Borders)
- **Gray 500**: `#6B7280` (Secondary text)
- **Gray 900**: `#111827` (Primary text)

### Status Colors
- **Green** (Paid/Collected): `#10B981` (Tailwind green-600)
- **Yellow** (Pending): `#F59E0B` (Tailwind yellow-500)
- **Red** (Overdue): `#EF4444` (Tailwind red-600)

## Spacing System

- **xs**: 4px (0.25rem)
- **sm**: 8px (0.5rem)
- **md**: 16px (1rem)
- **lg**: 24px (1.5rem)
- **xl**: 32px (2rem)
- **2xl**: 48px (3rem)

## Typography

- **Font Family**: Inter, system-ui, sans-serif
- **Heading 1**: 30px, font-weight: 700
- **Heading 2**: 24px, font-weight: 600
- **Heading 3**: 20px, font-weight: 600
- **Body**: 16px, font-weight: 400
- **Small**: 14px, font-weight: 400
- **Tiny**: 12px, font-weight: 400

## Reusable Components

### 1. Header Component
**Props:**
- `activeTab`: string
- `userProfile`: { name, email, phone, gst, logo }
- `onNavigate`: (tab: string) => void
- `onLogout`: () => void

### 2. Sidebar Component
**Props:**
- `activeSection`: string
- `isCollapsed`: boolean
- `onToggle`: () => void
- `onQuickAction`: (action: string) => void

### 3. DashboardCards Component
**Props:**
- `outstanding`: number
- `overdue`: number
- `collected`: number
- `currency`: string
- `onCardClick`: (type: string) => void

### 4. InvoiceTable Component
**Props:**
- `invoices`: Invoice[]
- `currency`: string
- `onInvoiceClick`: (id: string) => void

### 5. ReminderWidget Component
**Props:**
- `reminders`: Reminder[]
- `onReminderClick`: (id: string) => void

### 6. Footer Component
**Props:**
- `contactPhone`: string
- `contactEmail`: string
- `linkedinUrl`: string
- `instagramUrl`: string
- `onPrivacyClick`: () => void
- `onTermsClick`: () => void

## Responsive Breakpoints

```typescript
const breakpoints = {
  mobile: '0px',      // 0 - 767px
  tablet: '768px',    // 768px - 1023px
  desktop: '1024px',  // 1024px+
  wide: '1440px'      // 1440px+
}
```

## Z-Index Layers

```typescript
const zIndex = {
  base: 0,
  dropdown: 10,
  sidebar: 20,
  header: 30,
  modal: 40,
  overlay: 50,
  tooltip: 60
}
```

## Interaction States

### Buttons
- **Default**: bg-blue-600, text-white
- **Hover**: bg-blue-700, shadow-md
- **Active**: bg-blue-800, shadow-sm
- **Disabled**: bg-gray-300, cursor-not-allowed

### Links
- **Default**: text-blue-600
- **Hover**: text-blue-700, underline
- **Visited**: text-purple-600

### Cards
- **Default**: bg-white, border-gray-200, shadow-sm
- **Hover**: shadow-md, border-blue-300
- **Active**: border-blue-500

## Accessibility Features

- ✅ Keyboard navigation (Tab, Enter, Escape)
- ✅ ARIA labels on all interactive elements
- ✅ Focus indicators (2px blue outline)
- ✅ Screen reader announcements
- ✅ Color contrast ratio ≥ 4.5:1 (WCAG AA)
- ✅ Skip to main content link
- ✅ Semantic HTML elements

## Performance Considerations

- Lazy load analytics charts
- Virtualize long invoice tables
- Debounce currency selector changes
- Optimize images (WebP format, lazy loading)
- Code splitting by route
- Memoize expensive calculations

---

**Last Updated**: December 2024
**Status**: Requirements Phase - Ready for Design
