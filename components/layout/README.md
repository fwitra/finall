# Layout Components

This directory contains reusable layout components for the dashboard and other sections.

## Components

### DashboardHeader.vue
Top navigation bar for the dashboard layout.
- Displays current page title and welcome message
- User avatar and dropdown menu
- Notification badge with count
- Search field (optional)
- Responsive hamburger menu toggle

**Props:**
- `activePage` - Current page title
- `userName` - Display name for user
- `userAvatar` - Avatar image URL
- `notificationCount` - Number of unread notifications
- `showSearch` - Toggle search field visibility

**Events:**
- `toggle-drawer` - Toggle sidebar collapse/expand
- `switch-page` - Navigate to a page (emits page name)
- `logout` - Trigger logout action
- `search` - Search query submitted

### DashboardSidebar.vue
Left navigation drawer for dashboard.
- Branded gradient background
- Collapsible mini-mode
- Navigation links with active states
- Logout action at bottom
- Responsive (auto-closes on mobile)

**Props (v-model compatible):**
- `drawer` - Drawer open state
- `mini` - Mini/collapsed state
- `sideLinks` - Array of navigation items

**Navigation Item Shape:**
```js
{
  name: 'Dashboard',
  route: '/dashboard/home',
  icon: 'mdi-home-variant'
}
```

## Usage

```vue
<DashboardHeader
  :active-page="activePage"
  :user-name="userName"
  :notification-count="5"
  @toggle-drawer="toggleDrawer"
  @logout="logout"
/>

<DashboardSidebar
  v-model:drawer="drawer"
  v-model:mini="mini"
  :side-links="sideLinks"
  @logout="logout"
/>
```

## Design Guidelines
- Use primary theme colors from Vuetify config
- Maintain 260px sidebar width on desktop
- Keep header at 64px height
- Use subtle shadows and borders for depth
- Ensure all interactive elements have hover states
