# CoinTracking - AI (HTML/Bootstrap Version)

This is a plain HTML/CSS/JavaScript implementation of the CoinTracking AI sidebar, converted from the original React/Figma version.

## Features

### Main Sidebar (106px width)
- **Logo**: Clickable logo at the top that returns to Dashboard
- **Navigation Items** (5 items with icons and labels):
  - Dashboard
  - Imports
  - Transactions
  - Analysis (opens expandable Analysis sidebar)
  - Tax Reports
- **Bottom Icons** (3 utility buttons):
  - Tools (grid icon - opens Tools menu)
  - Notifications (bell icon with badge showing "3" - opens Notifications menu)
  - User Profile (user icon - opens User menu)

### Analysis Sidebar (270px width)
- Slides in/out from the left when clicking the Analysis navigation item
- **4 Collapsible Sections**:
  - **TRADES**: 6 menu items including Trade Statistics, Trade List, etc.
  - **BALANCE**: 6 menu items including Current Balance, Daily Balance, etc.
  - **GAINS (Expert)**: 5 menu items for advanced analysis
  - **CHECKS**: 5 menu items for validation and reporting
- Active state highlighting for selected items
- Close button to collapse the sidebar

### Popup Menus
All menus appear next to the main sidebar with a backdrop overlay:

- **User Menu**:
  - Profile information (John Doe / john.doe@example.com)
  - 7 menu items (Account Settings, Affiliate Program, etc.)
  - Upgrade account section with pricing

- **Notifications Menu**:
  - Header with unread count badge
  - 6 sample notifications (API and Wallet imports)
  - "Mark All as Read" functionality
  - Footer with "View All Notifications" link

- **Tools Menu**:
  - 8 tool items with icons (Coin Trends, Coin Charts, Spam Center, etc.)

- **Help Menu**:
  - Floating question mark button in bottom-right corner
  - 4 help items (Ask our experts, Support, Latest Updates with badge, Blog)

### Page Content
Simple placeholder pages for:
- Dashboard
- Imports
- Transactions
- Tax Reports
- Analysis pages (dynamic based on selection)

## Technology Stack

- **HTML5**: Semantic markup
- **Bootstrap 5.3.0**: Layout system and collapse functionality
- **Custom CSS**: Exact color matching and styling from Figma design
- **Vanilla JavaScript**: All interactivity using Bootstrap's JavaScript API
- **Lucide Icons**: Modern, clean icon library (https://lucide.dev) loaded via CDN

## Running the Application

### Option 1: Direct File Opening
Simply open `index.html` in your web browser:
```bash
# From the project directory
open index.html
# or on Linux
xdg-open index.html
# or on Windows
start index.html
```

### Option 2: Local Web Server (Recommended)
For better performance and to avoid CORS issues, use a local web server:

**Using Python 3:**
```bash
python3 -m http.server 8000
```

**Using Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

**Using Node.js (http-server):**
```bash
npx http-server -p 8000
```

**Using PHP:**
```bash
php -S localhost:8000
```

Then open your browser and navigate to: `http://localhost:8000`

## File Structure

```
ct_sidebar_figmahtml/
├── index.html          # Main HTML file with all markup
├── css/
│   └── bootstrap/
│       ├── style.min.css    # Bootstrap core styles
│       ├── main.css         # Global application styles
│       ├── dark.css         # Dark mode support
│       └── component.css    # Sidebar component-specific styles
├── js/
│   └── sidebar.js      # JavaScript for interactivity
├── assets/
│   └── logo.png        # CoinTracking logo
└── README.md           # This file
```

## Color Scheme

The application uses the following color palette from the original Figma design:

- **Primary Blue**: `#388BF3` (buttons, active states)
- **Dark Text**: `#0B253E` (main text color)
- **Gray Text**: `#6b7a8e` (secondary text)
- **Light Gray**: `#ecf0f5` (backgrounds)
- **Hover Gray**: `#d9e1ea` (hover states)
- **Active Background**: `#e4eeff` (active button backgrounds)
- **Red Badge**: `#e25858` (notification badge)

## Keyboard Shortcuts

- **ESC**: Close all open menus and overlays

## Browser Compatibility

This application is compatible with all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

## Notes

- No build process required - just open the HTML file
- No dependencies to install - uses CDN for Bootstrap and Lucide Icons
- All icons are rendered via Lucide Icons library for consistency and modern appearance
- Responsive design (optimized for desktop, 1024px+ width recommended)
- Uses Bootstrap's native collapse functionality for accordion menus
- Uses existing Bootstrap theme files from the main application

## Differences from React Version

- Uses plain JavaScript instead of React hooks and state management
- Uses Bootstrap collapse instead of Radix UI components
- Uses custom CSS instead of Tailwind CSS
- Simplified animations (CSS transitions instead of Framer Motion)
- No survey button (as requested)
- No mobile warning (as requested)

## Future Enhancements

Potential improvements:
- Add actual routing for different pages
- Implement local storage for user preferences
- Add dark mode toggle functionality
- Connect to real API endpoints
- Add form validation for user inputs
