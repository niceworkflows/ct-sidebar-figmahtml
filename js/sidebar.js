// State management
let currentPage = 'dashboard';
let currentAnalysisPage = null;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Close all menus when clicking backdrop
    document.getElementById('menuBackdrop').addEventListener('click', closeAllMenus);

    // Initialize with dashboard active
    navigateTo('dashboard');

    // Check and restore dark mode preference
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode === 'enabled') {
        document.body.classList.add('dark-mode');
        updateDarkModeIcon(true);
    }
});

// Navigation Functions
function handleNavClick(page) {
    const navButtons = document.querySelectorAll('.nav-button');
    navButtons.forEach(btn => btn.classList.remove('active'));

    const clickedButton = document.querySelector(`[data-page="${page}"]`);
    if (clickedButton) {
        clickedButton.classList.add('active');
    }

    if (page === 'analysis') {
        toggleAnalysisSidebar();
    } else {
        closeAnalysisSidebar();
        navigateTo(page);
    }

    closeAllMenus();
}

function navigateTo(page) {
    currentPage = page;
    currentAnalysisPage = null;

    // Hide all pages
    const pages = document.querySelectorAll('.page-content');
    pages.forEach(p => p.classList.remove('active'));

    // Show selected page
    const pageElement = document.getElementById(`page-${page}`);
    if (pageElement) {
        pageElement.classList.add('active');
    }

    // Update active nav button
    const navButtons = document.querySelectorAll('.nav-button');
    navButtons.forEach(btn => btn.classList.remove('active'));

    const activeButton = document.querySelector(`[data-page="${page}"]`);
    if (activeButton) {
        activeButton.classList.add('active');
    }
}

// Analysis Sidebar Functions
function toggleAnalysisSidebar() {
    const sidebar = document.getElementById('analysisSidebar');
    sidebar.classList.toggle('open');
}

function openAnalysisSidebar() {
    const sidebar = document.getElementById('analysisSidebar');
    sidebar.classList.add('open');
}

function closeAnalysisSidebar() {
    const sidebar = document.getElementById('analysisSidebar');
    sidebar.classList.remove('open');
}

function selectAnalysisPage(pageId) {
    currentAnalysisPage = pageId;

    // Update active state in analysis menu
    const items = document.querySelectorAll('.analysis-item');
    items.forEach(item => item.classList.remove('active'));

    event.target.classList.add('active');

    // Show analysis page
    const analysisPage = document.getElementById('page-analysis');
    const pages = document.querySelectorAll('.page-content');
    pages.forEach(p => p.classList.remove('active'));
    analysisPage.classList.add('active');

    // Update page title
    const title = event.target.textContent;
    document.getElementById('analysisPageTitle').textContent = title;

    // Close analysis sidebar
    closeAnalysisSidebar();

    // Update main nav to show analysis as active
    const navButtons = document.querySelectorAll('.nav-button');
    navButtons.forEach(btn => btn.classList.remove('active'));
    const analysisButton = document.querySelector('[data-page="analysis"]');
    if (analysisButton) {
        analysisButton.classList.add('active');
    }
}

// Menu Toggle Functions
function toggleUserMenu() {
    const menu = document.getElementById('userMenu');
    const backdrop = document.getElementById('menuBackdrop');
    const isOpen = menu.classList.contains('show');

    closeAllMenus();

    if (!isOpen) {
        menu.classList.add('show');
        backdrop.classList.add('show');
    }
}

function toggleNotificationsMenu() {
    const menu = document.getElementById('notificationsMenu');
    const backdrop = document.getElementById('menuBackdrop');
    const isOpen = menu.classList.contains('show');

    closeAllMenus();

    if (!isOpen) {
        menu.classList.add('show');
        backdrop.classList.add('show');
    }
}

function toggleToolsMenu() {
    const menu = document.getElementById('toolsMenu');
    const backdrop = document.getElementById('menuBackdrop');
    const isOpen = menu.classList.contains('show');

    closeAllMenus();

    if (!isOpen) {
        menu.classList.add('show');
        backdrop.classList.add('show');
    }
}

function toggleHelpMenu() {
    const menu = document.getElementById('helpMenu');
    const backdrop = document.getElementById('menuBackdrop');
    const isOpen = menu.classList.contains('show');

    closeAllMenus();

    if (!isOpen) {
        menu.classList.add('show');
        backdrop.classList.add('show');
    }
}

function toggleChatbot() {
    // Placeholder function for chatbot integration
    console.log('Chatbot clicked - Integration pending');
    // TODO: Implement chatbot widget integration (e.g., Intercom, Drift, Zendesk, custom widget)
}

function closeAllMenus() {
    const menus = ['userMenu', 'notificationsMenu', 'toolsMenu', 'helpMenu', 'languageSubmenu'];
    menus.forEach(menuId => {
        const menu = document.getElementById(menuId);
        if (menu) {
            menu.classList.remove('show');
        }
    });
    document.getElementById('menuBackdrop').classList.remove('show');
}

// Notifications Functions
function markAllAsRead() {
    const notificationItems = document.querySelectorAll('.notification-item');
    notificationItems.forEach(item => {
        item.classList.add('read');
    });

    // Update notification count
    const countBadges = document.querySelectorAll('.notification-count, .notification-badge');
    countBadges.forEach(badge => {
        badge.textContent = '0';
        badge.style.display = 'none';
    });
}

// Close menus when pressing Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeAllMenus();
        hideBanner();
    }
});

// ==================== NOTIFICATION BANNERS ====================

// Banner state
let currentBanner = null;

// Banner configurations
const bannerConfigs = {
    trial: {
        type: 'info',
        icon: 'info',
        message: 'Your 7-day trial has started! Explore all premium features.',
        actionText: 'Learn More',
        actionCallback: () => console.log('Learn More clicked'),
        dismissible: true
    },
    almostLimit: {
        type: 'warning',
        icon: 'alert-triangle',
        message: 'You\'ve used 900 of 1,000 transactions (90%). Upgrade to add more.',
        actionText: 'Upgrade Plan',
        actionCallback: () => console.log('Upgrade clicked'),
        dismissible: true
    },
    almostExpire: {
        type: 'warning',
        icon: 'calendar-x',
        message: 'Your license expires in 2 days. Renew now to maintain uninterrupted access.',
        actionText: 'Renew License',
        actionCallback: () => console.log('Renew License clicked'),
        dismissible: true
    },
    reachedLimit: {
        type: 'error',
        icon: 'alert-octagon',
        message: 'Transaction limit reached (1,000/1,000). Upgrade your plan to import more transactions.',
        actionText: 'Upgrade Now',
        actionCallback: () => console.log('Upgrade Now clicked'),
        dismissible: true
    },
    fullService: {
        type: 'info',
        icon: 'headphones',
        message: 'Need expert help with your account? Our Full-Service team can resolve issues and optimize your setup.',
        actionText: 'Get Expert Help',
        actionCallback: () => window.location.href = '/full-service',
        dismissible: true
    }
};

// Show banner
function showBanner(bannerType) {
    const config = bannerConfigs[bannerType];
    if (!config) return;

    currentBanner = bannerType;

    const banner = document.getElementById('notificationBanner');
    const content = banner.querySelector('.banner-content');
    const iconElement = banner.querySelector('.banner-icon-svg');
    const messageElement = banner.querySelector('#bannerText');
    const actionBtn = banner.querySelector('#bannerActionBtn');
    const closeBtn = banner.querySelector('#bannerClose');

    // Reset classes
    content.className = 'banner-content ' + config.type;

    // Set icon
    iconElement.setAttribute('data-lucide', config.icon);

    // Set message
    messageElement.textContent = config.message;

    // Set action button
    actionBtn.textContent = config.actionText;
    actionBtn.onclick = config.actionCallback;

    // Handle close button
    if (config.dismissible) {
        closeBtn.style.display = 'block';
        closeBtn.onclick = hideBanner;
    } else {
        closeBtn.style.display = 'none';
    }

    // Show banner
    banner.classList.remove('hidden');

    // Re-initialize Lucide icons
    lucide.createIcons();
}

// Hide banner
function hideBanner() {
    const banner = document.getElementById('notificationBanner');
    banner.classList.add('hidden');
    currentBanner = null;
}

// Auto-show banner based on conditions (example)
function checkAndShowBanners() {
    // Priority order: error > warning > info
    // In real app, check actual conditions

    // Example: Check if trial just started
    // if (userJustStartedTrial) {
    //     showBanner('trial');
    // }

    // For demo, uncomment to auto-show trial banner on load:
    // setTimeout(() => showBanner('trial'), 1000);
}

// Full-Service floating card functions
function showFullServiceCard() {
    const card = document.getElementById('fullServiceCard');
    card.style.display = 'block';
    lucide.createIcons();
}

function closeFullServiceCard() {
    const card = document.getElementById('fullServiceCard');
    card.style.display = 'none';
}

// Language submenu functions
function openLanguageSelector() {
    const languageSubmenu = document.getElementById('languageSubmenu');
    const userMenu = document.getElementById('userMenu');

    // Toggle language submenu
    const isOpen = languageSubmenu.classList.contains('show');

    if (isOpen) {
        languageSubmenu.classList.remove('show');
    } else {
        // Position submenu to the right of user menu
        const userMenuRect = userMenu.getBoundingClientRect();
        languageSubmenu.style.left = (userMenuRect.right + 8) + 'px';
        languageSubmenu.style.top = userMenuRect.top + 'px';

        languageSubmenu.classList.add('show');
    }

    lucide.createIcons();
}

function toggleLanguageMenu() {
    const languageSubmenu = document.getElementById('languageSubmenu');
    languageSubmenu.classList.toggle('show');
    lucide.createIcons();
}

function selectLanguage(code, name) {
    console.log('Language selected:', code, name);

    // Update active state
    const allItems = document.querySelectorAll('.language-submenu-item');
    allItems.forEach(item => item.classList.remove('active'));
    event.target.closest('.language-submenu-item').classList.add('active');

    // Save to localStorage
    localStorage.setItem('selectedLanguage', code);
    localStorage.setItem('selectedLanguageName', name);

    // Refresh icons
    lucide.createIcons();

    // Close both menus after short delay
    setTimeout(() => {
        closeAllMenus();
    }, 200);
}

// ==================== DARK MODE ====================

// Toggle dark mode
function toggleDarkMode() {
    const body = document.body;
    const isDarkMode = body.classList.toggle('dark-mode');

    // Save preference to localStorage
    if (isDarkMode) {
        localStorage.setItem('darkMode', 'enabled');
    } else {
        localStorage.setItem('darkMode', 'disabled');
    }

    // Update icon
    updateDarkModeIcon(isDarkMode);

    // Close menu after toggle
    setTimeout(() => {
        closeAllMenus();
    }, 200);
}

// Update dark mode icon
function updateDarkModeIcon(isDarkMode) {
    const iconElement = document.getElementById('darkModeIcon');
    if (iconElement) {
        if (isDarkMode) {
            iconElement.setAttribute('data-lucide', 'sun');
        } else {
            iconElement.setAttribute('data-lucide', 'moon');
        }
        // Re-initialize Lucide icons
        lucide.createIcons();
    }
}

// ==================== MOBILE & TABLET NAVIGATION ====================

// Mobile bottom navigation handler
function handleMobileNavClick(page) {
    // Update active state in mobile bottom nav
    const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
    mobileNavItems.forEach(item => {
        if (item.getAttribute('data-page') === page) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Navigate to page
    if (page === 'analysis') {
        navigateTo('analysis');
        openAnalysisSidebar();
    } else if (page !== 'more') {
        navigateTo(page);
        // Close analysis sidebar if open
        closeAnalysisSidebar();
    }

    // Re-initialize icons
    lucide.createIcons();
}

// Toggle mobile/tablet sidebar (hamburger menu)
function toggleMobileSidebar() {
    const sidebar = document.getElementById('mainSidebar');
    const backdrop = document.getElementById('sidebarBackdrop');

    sidebar.classList.toggle('open');
    backdrop.classList.toggle('show');
}

// Close mobile sidebar when clicking a nav item
