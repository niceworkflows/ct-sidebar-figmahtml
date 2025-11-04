/**
 * CoinTracking Full-Service Help Widget - Standalone JavaScript Module
 * Version: 2.0.0
 *
 * Complete redesign focused on Full-Service offering with expandable sections
 */

(function() {
    'use strict';

    // Module namespace
    const CTHelpWidget = {
        // Configuration
        config: {
            triggerSelector: '.ct-help-trigger',
            panelSelector: '.ct-help-panel',
            backdropSelector: '.ct-help-backdrop',
            closeButtonSelector: '.ct-help-close-btn',
            containerId: 'ct-help-widget-container',
            localStorageKey: 'ct-help-widget-closed',
            packageKey: 'ct-help-selected-package',
            closeRememberDuration: 24 * 60 * 60 * 1000, // 24 hours
            videoUrl: 'https://www.youtube.com/embed/NeWHMOr2zpw',
            calendlyUrl: 'https://calendly.com/julian-cointracking/cointracking-full-service-initial-call'
        },

        // State
        state: {
            isOpen: false,
            isInitialized: false,
            selectedPackage: null,
            activeAccordion: 'packages', // Default open section
            currentPackageSlide: 0,
            maxPackageSlide: 1, // 2 slides total (0 and 1)
            currentTestimonialSlide: 0,
            maxTestimonialSlide: 2, // 3 testimonials (0, 1, 2)
            testimonialInterval: null
        },

        // Initialize the widget
        init: function() {
            console.log('CTHelpWidget: Starting initialization...');

            if (this.state.isInitialized) {
                console.log('CTHelpWidget: Already initialized');
                return;
            }

            // Check if user previously closed the widget
            // TEMPORARILY DISABLED FOR DEBUGGING
            /*
            const shouldHide = this.shouldHideTrigger();
            console.log('CTHelpWidget: Should hide trigger?', shouldHide);

            if (shouldHide) {
                console.log('CTHelpWidget: Widget hidden due to recent close');
                return;
            }
            */

            // No package selected by default - user must choose
            this.state.selectedPackage = null;

            // Create and inject the widget HTML
            console.log('CTHelpWidget: Injecting HTML...');
            this.injectHTML();

            // Setup event listeners
            console.log('CTHelpWidget: Setting up event listeners...');
            this.setupEventListeners();

            // Initialize Lucide icons if available
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }

            this.state.isInitialized = true;
            console.log('CTHelpWidget: Initialization complete!');
            
            // Show widget after 15 seconds with pulse animation
            setTimeout(() => {
                this.showTriggerWithPulse();
            }, 15000);
        },

        // Check if trigger should be hidden
        shouldHideTrigger: function() {
            const closedTime = localStorage.getItem(this.config.localStorageKey);
            if (closedTime) {
                const timeDiff = Date.now() - parseInt(closedTime);
                return timeDiff < this.config.closeRememberDuration;
            }
            return false;
        },

        // Show trigger with pulse animation
        showTriggerWithPulse: function() {
            const trigger = document.querySelector(this.config.triggerSelector);
            if (trigger) {
                trigger.classList.add('ct-help-show');
                console.log('CTHelpWidget: Trigger shown with pulse animation');
                
                // Stop pulsing after 10 seconds
                setTimeout(() => {
                    trigger.style.animation = 'none';
                }, 10000);
            }
        },

        // Inject the widget HTML into the page
        injectHTML: function() {
            const container = document.getElementById(this.config.containerId);
            if (!container) {
                console.warn('CTHelpWidget: Container not found. Please add <div id="ct-help-widget-container"></div> to your page.');
                return;
            }

            // All 6 agent photos
            const agents = ['jsc', 'hd', 'ama', 'fo', 'ms', 'mr'];
            const agentPhotosHTML = agents.map(agent =>
                `<img src="assets/${agent}.jpg" alt="Expert" class="ct-help-agent-avatar">`
            ).join('');

            const agentPhotosSmallHTML = agents.slice(0, 3).map(agent =>
                `<img src="assets/${agent}.jpg" alt="Expert" class="ct-help-agent-avatar">`
            ).join('');

            container.innerHTML = `
                <!-- Help Widget Trigger Button -->
                <div class="ct-help-trigger">
                    <span class="ct-help-trigger-text">Brauchst du Hilfe?</span>
                    <div class="ct-help-trigger-agents">
                        ${agentPhotosSmallHTML}
                    </div>
                </div>

                <!-- Backdrop Overlay -->
                <div class="ct-help-backdrop"></div>

                <!-- Help Sidebar Panel -->
                <div class="ct-help-panel">
                    <div class="ct-help-panel-scroll">
                        <!-- Header Section with Agents -->
                        <div class="ct-help-header">
                            <button class="ct-help-close-btn" aria-label="Close help panel">
                                <svg class="ct-help-close-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </button>

                            <h2 class="ct-help-title">Hast du Probleme mit Ihren Daten? Kein Stress, wir kümmern uns darum.</h2>

                            <!-- Agent Photos Grid -->
                            <div class="ct-help-agents-grid">
                                ${agentPhotosHTML}
                            </div>

                            <!-- Video Embed -->
                            <div class="ct-help-video-header">
                                <iframe
                                    src="${this.config.videoUrl}"
                                    title="CoinTracking Full-Service"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowfullscreen>
                                </iframe>
                            </div>

                            <!-- CTA Button moved from packages section -->
                            <button class="ct-help-cta-button" onclick="CTHelpWidget.bookConsultation()">
                                KOSTENLOSES GESPRÄCH BUCHEN
                            </button>
                            <p class="ct-help-cta-meta">15 Minuten • Google Meet • 100% unverbindlich</p>
                        </div>

                        <!-- Content Section with Accordions -->
                        <div class="ct-help-content">

                            <!-- Accordion Section 1: Packages -->
                            <div class="ct-help-accordion">
                                <button class="ct-help-accordion-header" onclick="CTHelpWidget.toggleAccordion('packages')">
                                    <span>Wähle dein Paket</span>
                                    <svg class="ct-help-chevron" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="6 9 12 15 18 9"></polyline>
                                    </svg>
                                </button>
                                <div class="ct-help-accordion-content" id="packages-content">
                                    <!-- Carousel Navigation -->
                                    <div class="ct-help-carousel-nav">
                                        <button class="ct-help-carousel-btn" onclick="CTHelpWidget.slidePackages('prev')">
                                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
                                            </svg>
                                        </button>
                                        <span class="ct-help-carousel-counter">Package <span id="ct-help-package-counter">1</span> of 2</span>
                                        <button class="ct-help-carousel-btn" onclick="CTHelpWidget.slidePackages('next')">
                                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                                            </svg>
                                        </button>
                                    </div>

                                    <!-- Package Carousel Container -->
                                    <div class="ct-help-packages-carousel">
                                        <div class="ct-help-packages-wrapper" id="ct-help-packages-wrapper">
                                            <!-- Slide 1: Basic, Advanced, Expert Check -->
                                            <div class="ct-help-packages-slide ct-help-active-slide">
                                                <!-- Basic Package -->
                                                <label class="ct-help-package-card">
                                                    <input type="radio" name="package" value="basic" onchange="CTHelpWidget.selectPackage('basic')">
                                                    <div class="ct-help-package-inner">
                                                        <div class="ct-help-package-header">
                                                            <h4 class="ct-help-package-name">Basic</h4>
                                                            <div class="ct-help-package-price">€999</div>
                                                            <p class="ct-help-package-desc">Für einfache Portfolios</p>
                                                        </div>
                                                        <ul class="ct-help-package-features">
                                                            <li>< 5000 Transaktionen</li>
                                                            <li>< 4 Börsen</li>
                                                            <li>Kein DeFi/NFTs/Bots</li>
                                                            <li>Report Validierung</li>
                                                            <li>4 Std. Arbeitsbudget</li>
                                                            <li>Nach den 4 Std. jede weitere Stunde 200€</li>
                                                        </ul>
                                                    </div>
                                                </label>

                                                <!-- Advanced Package -->
                                                <label class="ct-help-package-card ct-help-bestseller">
                                                    <input type="radio" name="package" value="advanced" onchange="CTHelpWidget.selectPackage('advanced')">
                                                    <div class="ct-help-package-inner">
                                                        <span class="ct-help-badge">Bestseller</span>
                                                        <div class="ct-help-package-header">
                                                            <h4 class="ct-help-package-name">Advanced</h4>
                                                            <div class="ct-help-package-price">€2,499</div>
                                                            <p class="ct-help-package-desc">Für komplexe Portfolios</p>
                                                        </div>
                                                        <ul class="ct-help-package-features">
                                                            <li>Unbegrenzte Transaktionen</li>
                                                            <li>Alle Börsen</li>
                                                            <li>DeFi/NFTs/Bots</li>
                                                            <li>Detaillierte Bereinigung</li>
                                                            <li>8 Std. Arbeitsbudget</li>
                                                            <li>Nach den 8 Std. jede weitere Stunde 250€</li>
                                                        </ul>
                                                    </div>
                                                </label>

                                                <!-- Expert Check Package -->
                                                <label class="ct-help-package-card">
                                                    <input type="radio" name="package" value="expert-check" onchange="CTHelpWidget.selectPackage('expert-check')">
                                                    <div class="ct-help-package-inner">
                                                        <div class="ct-help-package-header">
                                                            <h4 class="ct-help-package-name">Expert Check</h4>
                                                            <div class="ct-help-package-price">€60</div>
                                                            <p class="ct-help-package-desc">Wenn du sicher gehen willst</p>
                                                        </div>
                                                        <ul class="ct-help-package-features">
                                                            <li>Schnelle Überprüfung</li>
                                                            <li>Fehler Analyse</li>
                                                            <li>Expertenberatung</li>
                                                            <li>Personalisierte Tipps</li>
                                                        </ul>
                                                    </div>
                                                </label>
                                            </div>

                                            <!-- Slide 2: Express, Steuerberater -->
                                            <div class="ct-help-packages-slide">
                                                <!-- Express Package -->
                                                <label class="ct-help-package-card">
                                                    <input type="radio" name="package" value="express" onchange="CTHelpWidget.selectPackage('express')">
                                                    <div class="ct-help-package-inner">
                                                        <h4 class="ct-help-package-name">Express</h4>
                                                        <div class="ct-help-package-price">Auf Anfrage</div>
                                                        <p class="ct-help-package-desc">Wenn es schnell gehen muss</p>
                                                        <ul class="ct-help-package-features">
                                                            <li>< 1 Woche fertig</li>
                                                            <li>399 € pro Stunde</li>
                                                            <li>< 12 Std Kommunikation</li>
                                                            <li>Prioritätsbearbeitung</li>
                                                        </ul>
                                                    </div>
                                                </label>

                                                <!-- Steuerberater Package -->
                                                <label class="ct-help-package-card">
                                                    <input type="radio" name="package" value="steuerberater" onchange="CTHelpWidget.selectPackage('steuerberater')">
                                                    <div class="ct-help-package-inner">
                                                        <h4 class="ct-help-package-name">Steuerberater</h4>
                                                        <div class="ct-help-package-price">Auf Anfrage</div>
                                                        <p class="ct-help-package-desc">Komplette Steuererklärung</p>
                                                        <ul class="ct-help-package-features">
                                                            <li>Zertifizierte Berater</li>
                                                            <li>Komplette Prüfung</li>
                                                            <li>Einreichung beim FA</li>
                                                            <li>Rechtssicherheit</li>
                                                        </ul>
                                                    </div>
                                                </label>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Package Selection Warning (hidden by default) -->
                                    <div class="ct-help-package-warning" id="package-warning" style="display: none;">
                                        <p>Bitte wähle erst ein Paket aus.</p>
                                    </div>
                                </div>
                            </div>

                            <!-- Accordion Section 2: Wie es funktioniert -->
                            <div class="ct-help-accordion">
                                <button class="ct-help-accordion-header" onclick="CTHelpWidget.toggleAccordion('how-it-works')">
                                    <span>Wie es funktioniert</span>
                                    <svg class="ct-help-chevron" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="6 9 12 15 18 9"></polyline>
                                    </svg>
                                </button>
                                <div class="ct-help-accordion-content" id="how-it-works-content">
                                    <div class="ct-help-steps">
                                        <!-- Step 1 -->
                                        <div class="ct-help-step">
                                            <div class="ct-help-step-number">01</div>
                                            <div class="ct-help-step-content">
                                                <h4>Kostenloses Erstgespräch</h4>
                                                <p>Unverbindliches 15-minütiges Google Meet Gespräch, in dem wir deine Problematik besprechen. Innerhalb von 30 Minuten erhältst du ein maßgeschneidertes Angebot per E-Mail.</p>
                                            </div>
                                        </div>

                                        <!-- Step 2 -->
                                        <div class="ct-help-step">
                                            <div class="ct-help-step-number">02</div>
                                            <div class="ct-help-step-content">
                                                <h4>Zahlung & Datenübermittlung</h4>
                                                <p>Nach Angebotsannahme erhältst du den Zahlungslink. Wir akzeptieren Überweisung, Kreditkarte, PayPal und Crypto. Ratenzahlung ist über PayPal/Klarna möglich. Nach Zahlung sendest du uns deine Daten (API/CSV).</p>
                                            </div>
                                        </div>

                                        <!-- Step 3 -->
                                        <div class="ct-help-step">
                                            <div class="ct-help-step-number">03</div>
                                            <div class="ct-help-step-content">
                                                <h4>Bearbeitung & Fertigstellung</h4>
                                                <p>Nach Zahlungseingang und Datenerhalt starten unsere Experten. Bei Rückfragen zu Transaktionen arbeiten wir im Ping-Pong-Verfahren, bis alles korrekt ist. Du erhältst einen komplett aufgearbeiteten Account mit allen Steuerreporten in ca. 2 Wochen*.</p>
                                                <small>*Abhängig von Datenkomplexität, Account-Größe und Rückmeldungsgeschwindigkeit</small>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Accordion Section 3: Warum der Full-Service? -->
                            <div class="ct-help-accordion">
                                <button class="ct-help-accordion-header" onclick="CTHelpWidget.toggleAccordion('why-us')">
                                    <span>Warum der Full-Service</span>
                                    <svg class="ct-help-chevron" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="6 9 12 15 18 9"></polyline>
                                    </svg>
                                </button>
                                <div class="ct-help-accordion-content" id="why-us-content">
                                    <!-- Statistics -->
                                    <div class="ct-help-stats">
                                        <div class="ct-help-stat">
                                            <div class="ct-help-stat-number" data-count="30" data-suffix="M+" data-prefix="">0</div>
                                            <div class="ct-help-stat-label">€ Tax Savings</div>
                                        </div>
                                        <div class="ct-help-stat">
                                            <div class="ct-help-stat-number" data-count="1500" data-suffix="+">0</div>
                                            <div class="ct-help-stat-label">Happy Customers</div>
                                        </div>
                                        <div class="ct-help-stat">
                                            <div class="ct-help-stat-number" data-count="30" data-suffix="+">0</div>
                                            <div class="ct-help-stat-label">Countries</div>
                                        </div>
                                        <div class="ct-help-stat">
                                            <div class="ct-help-stat-number" data-count="4.9" data-suffix="/5" data-decimal="true">0</div>
                                            <div class="ct-help-stat-label">★★★★★</div>
                                        </div>
                                    </div>

                                    <!-- Features -->
                                    <div class="ct-help-features">
                                        <h4>What's Included:</h4>
                                        <div class="ct-help-features-grid">
                                            <div class="ct-help-features-column">
                                                <div class="ct-help-feature-item">✅ GDPR-compliant processing</div>
                                                <div class="ct-help-feature-item">✅ Complete data cleanup & validation</div>
                                                <div class="ct-help-feature-item">✅ All exchanges & wallets integrated</div>
                                            </div>
                                            <div class="ct-help-features-column">
                                                <div class="ct-help-feature-item">✅ DeFi, NFT & bot trades compliant</div>
                                                <div class="ct-help-feature-item">✅ Personal expert support</div>
                                                <div class="ct-help-feature-item">✅ Ready tax reports</div>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Influencer Recommendations Carousel -->
                                    <div class="ct-help-testimonials">
                                        <h4>Empfohlen von führenden Krypto-Creatoren:</h4>
                                        
                                        <div class="ct-help-testimonials-carousel">
                                            <!-- Carousel Indicators -->
                                            <div class="ct-help-testimonials-indicators">
                                                <span class="ct-help-indicator ct-help-indicator-active" data-slide="0"></span>
                                                <span class="ct-help-indicator" data-slide="1"></span>
                                                <span class="ct-help-indicator" data-slide="2"></span>
                                            </div>
                                            
                                            <div class="ct-help-testimonials-wrapper" id="ct-help-testimonials-wrapper">
                                                <!-- Testimonial 1 -->
                                                <div class="ct-help-influencer ct-help-testimonial-active">
                                                    <div class="ct-help-influencer-header">
                                                        <img src="assets/roman.jpeg" alt="Roman Reher" class="ct-help-influencer-avatar">
                                                        <div class="ct-help-influencer-info">
                                                            <strong>Roman Reher</strong>
                                                            <span>@blocktrainer</span>
                                                        </div>
                                                    </div>
                                                    <p class="ct-help-influencer-quote">
                                                        "Steuern und Datenchaos? Mit dem Full Service von CoinTracking kein Problem mehr – alles läuft reibungslos im Hintergrund und man hat Zeit für die wichtigen Dinge im Leben."
                                                    </p>
                                                </div>

                                                <!-- Testimonial 2 -->
                                                <div class="ct-help-influencer">
                                                    <div class="ct-help-influencer-header">
                                                        <img src="assets/mirco.jpeg" alt="Mirco Recksiek" class="ct-help-influencer-avatar">
                                                        <div class="ct-help-influencer-info">
                                                            <strong>Mirco Recksiek</strong>
                                                            <span>@Bitcoin2Go</span>
                                                        </div>
                                                    </div>
                                                    <p class="ct-help-influencer-quote">
                                                        "Besonders hervorzuheben ist der Support und das Full-Service Angebot, bei dem wirklich jedes Problem gelöst wird."
                                                    </p>
                                                </div>

                                                <!-- Testimonial 3 -->
                                                <div class="ct-help-influencer">
                                                    <div class="ct-help-influencer-header">
                                                        <img src="assets/bastian.jpg" alt="Bastian Keller" class="ct-help-influencer-avatar">
                                                        <div class="ct-help-influencer-info">
                                                            <strong>Bitbull</strong>
                                                            <span>@bastian</span>
                                                        </div>
                                                    </div>
                                                    <p class="ct-help-influencer-quote">
                                                        "Für Trader und komplexe Fälle meine klare Empfehlung."
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>

                        <!-- Footer -->
                        <div class="ct-help-footer">
                            <p class="ct-help-footer-text">Official CoinTracking Full-Service</p>
                            <p class="ct-help-footer-powered">
                                GDPR-compliant • Free initial call • <strong>14 customers chose us today</strong>
                            </p>
                        </div>
                    </div>
                </div>

                <!-- Calendly Modal (hidden by default) -->
                <div class="ct-help-calendly-modal" id="calendly-modal" style="display: none;">
                    <div class="ct-help-calendly-modal-content">
                        <button class="ct-help-calendly-close" onclick="CTHelpWidget.closeCalendly()">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                        <div class="calendly-inline-widget" id="calendly-widget" data-url="https://calendly.com/julian-cointracking/cointracking-full-service-initial-call?text_color=0b253e&primary_color=388bf3" style="width:100%;height:100%;"></div>
                    </div>
                </div>
            `;

            // No package is pre-selected - user must choose manually

            // Initialize carousel buttons state
            setTimeout(() => {
                this.updateCarouselButtons();
            }, 100);
        },

        // Setup all event listeners
        setupEventListeners: function() {
            const self = this;

            // Trigger button click
            const trigger = document.querySelector(this.config.triggerSelector);
            if (trigger) {
                trigger.addEventListener('click', function() {
                    self.open();
                });
            }

            // Backdrop click
            const backdrop = document.querySelector(this.config.backdropSelector);
            if (backdrop) {
                backdrop.addEventListener('click', function() {
                    self.close();
                });
            }

            // Close button click
            const closeBtn = document.querySelector(this.config.closeButtonSelector);
            if (closeBtn) {
                closeBtn.addEventListener('click', function() {
                    self.close(true);
                });
            }

            // ESC key to close
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && self.state.isOpen) {
                    self.close();
                }
            });
        },

        // Toggle accordion sections
        toggleAccordion: function(section) {
            const allHeaders = document.querySelectorAll('.ct-help-accordion-header');
            const allContents = document.querySelectorAll('.ct-help-accordion-content');

            // Find the specific section
            const header = document.querySelector(`#${section}-content`).previousElementSibling;
            const content = document.getElementById(`${section}-content`);

            // Check if this section is currently active
            const isActive = header.classList.contains('ct-help-active');

            // Close all sections
            allHeaders.forEach(h => h.classList.remove('ct-help-active'));
            allContents.forEach(c => c.classList.remove('ct-help-show'));

            // If it wasn't active, open it
            if (!isActive) {
                header.classList.add('ct-help-active');
                content.classList.add('ct-help-show');
                this.state.activeAccordion = section;

                // Animate stats and start testimonial carousel if this is the "why-us" section
                if (section === 'why-us') {
                    setTimeout(() => {
                        this.animateStats();
                        this.startTestimonialCarousel();
                    }, 200);
                } else {
                    // Stop testimonial carousel when other sections are opened
                    this.stopTestimonialCarousel();
                }

                // Smooth scroll to section header
                setTimeout(() => {
                    const panelScroll = document.querySelector('.ct-help-panel-scroll');
                    if (panelScroll) {
                        const headerRect = header.getBoundingClientRect();
                        const panelRect = panelScroll.getBoundingClientRect();
                        const scrollTop = panelScroll.scrollTop;
                        const targetPosition = scrollTop + headerRect.top - panelRect.top - 20; // 20px offset from top
                        
                        panelScroll.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                }, 300); // Warten bis Animation abgeschlossen ist
            }

            this.trackEvent('accordion_toggled', { section: section });
        },

        // Animate statistics counting up
        animateStats: function() {
            const statNumbers = document.querySelectorAll('.ct-help-stat-number');

            statNumbers.forEach(element => {
                // Check if already animated
                if (element.dataset.animated === 'true') return;

                const finalCount = parseFloat(element.dataset.count);
                const suffix = element.dataset.suffix || '';
                const prefix = element.dataset.prefix || '';
                const isDecimal = element.dataset.decimal === 'true';
                const duration = 2000; // 2 seconds
                const steps = 60;
                const stepTime = duration / steps;

                let currentCount = 0;
                const increment = finalCount / steps;

                const counter = setInterval(() => {
                    currentCount += increment;

                    if (currentCount >= finalCount) {
                        currentCount = finalCount;
                        clearInterval(counter);
                        element.dataset.animated = 'true';
                    }

                    // Format the number
                    let displayValue = isDecimal ? currentCount.toFixed(1) : Math.floor(currentCount);

                    // Add thousand separator for large numbers
                    if (!isDecimal && currentCount >= 1000) {
                        displayValue = displayValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                    }

                    element.textContent = prefix + displayValue + suffix;
                }, stepTime);
            });
        },

        // Select a package
        selectPackage: function(packageName) {
            this.state.selectedPackage = packageName;
            // Don't save to localStorage - selection should not persist

            // Visual feedback
            const cards = document.querySelectorAll('.ct-help-package-card');
            cards.forEach(card => {
                const input = card.querySelector('input');
                if (input.value === packageName) {
                    card.classList.add('ct-help-selected');
                } else {
                    card.classList.remove('ct-help-selected');
                }
            });

            // Hide warning if it was shown
            const warning = document.getElementById('package-warning');
            if (warning) warning.style.display = 'none';

            // Automatically open Calendly when package is selected
            setTimeout(() => {
                this.openCalendlyWidget();
            }, 300);

            this.trackEvent('package_selected', { package: packageName });
        },

        // Open Calendly widget with selected package in full-page modal
        openCalendlyWidget: function() {
            if (!this.state.selectedPackage) return;

            const modal = document.getElementById('calendly-modal');
            const calendlyWidget = document.getElementById('calendly-widget');

            if (!modal || !calendlyWidget) return;

            // Show modal
            modal.style.display = 'flex';
            document.body.classList.add('ct-help-no-scroll');

            // Update Calendly URL with selected package
            const baseUrl = 'https://calendly.com/julian-cointracking/cointracking-full-service-initial-call';
            const packageParam = `&a1=${encodeURIComponent(this.state.selectedPackage)}`;
            const fullUrl = `${baseUrl}?text_color=0b253e&primary_color=388bf3${packageParam}`;

            calendlyWidget.setAttribute('data-url', fullUrl);

            // Load Calendly script if not already loaded
            if (typeof Calendly === 'undefined' || !window.Calendly) {
                const script = document.createElement('script');
                script.src = 'https://assets.calendly.com/assets/external/widget.js';
                script.async = true;
                script.onload = () => {
                    // Widget will auto-initialize once script loads
                    console.log('Calendly script loaded');
                };
                document.head.appendChild(script);
            } else {
                // Re-initialize widget with new URL
                calendlyWidget.innerHTML = '';
                Calendly.initInlineWidget({
                    url: fullUrl,
                    parentElement: calendlyWidget
                });
            }

            this.trackEvent('calendly_opened', {
                package: this.state.selectedPackage
            });
        },

        // Close Calendly modal
        closeCalendly: function() {
            const modal = document.getElementById('calendly-modal');
            if (modal) {
                modal.style.display = 'none';
                document.body.classList.remove('ct-help-no-scroll');
            }
        },

        // Book consultation - opens packages or calendly based on selection
        bookConsultation: function() {
            const warning = document.getElementById('package-warning');

            if (!this.state.selectedPackage) {
                // Open packages section first
                const packagesHeader = document.querySelector('.ct-help-accordion-header');
                const packagesContent = document.querySelector('#packages-content');

                if (!packagesContent.classList.contains('ct-help-show')) {
                    // Expand the packages section
                    packagesHeader.classList.add('ct-help-active');
                    packagesContent.classList.add('ct-help-show');

                    // Collapse other sections
                    const allHeaders = document.querySelectorAll('.ct-help-accordion-header');
                    const allContents = document.querySelectorAll('.ct-help-accordion-content');

                    allHeaders.forEach((header, index) => {
                        if (header !== packagesHeader) {
                            header.classList.remove('ct-help-active');
                            allContents[index]?.classList.remove('ct-help-show');
                        }
                    });
                }

                // Show warning message
                if (warning) warning.style.display = 'block';

                // Scroll to packages
                setTimeout(() => {
                    packagesHeader.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);

                return;
            }

            // If package is already selected, open Calendly
            this.openCalendlyWidget();
        },


        // Open the help panel
        open: function() {
            if (this.state.isOpen) return;

            const panel = document.querySelector(this.config.panelSelector);
            const backdrop = document.querySelector(this.config.backdropSelector);
            const trigger = document.querySelector(this.config.triggerSelector);

            if (panel && backdrop) {
                panel.classList.add('ct-help-active');
                backdrop.classList.add('ct-help-active');

                if (trigger) {
                    trigger.classList.add('ct-help-hidden');
                }

                document.body.style.overflow = 'hidden';
                this.state.isOpen = true;

                this.trackEvent('help_panel_opened');
            }
        },

        // Close the help panel
        close: function(remember = false) {
            if (!this.state.isOpen) return;

            const panel = document.querySelector(this.config.panelSelector);
            const backdrop = document.querySelector(this.config.backdropSelector);
            const trigger = document.querySelector(this.config.triggerSelector);

            if (panel && backdrop) {
                panel.classList.remove('ct-help-active');
                backdrop.classList.remove('ct-help-active');

                if (trigger) {
                    trigger.classList.remove('ct-help-hidden');
                }

                document.body.style.overflow = '';
                this.state.isOpen = false;

                // Stop testimonial carousel when closing
                this.stopTestimonialCarousel();

                // Reset package selection when closing
                this.state.selectedPackage = null;
                const cards = document.querySelectorAll('.ct-help-package-card');
                cards.forEach(card => {
                    card.classList.remove('ct-help-selected');
                    const input = card.querySelector('input');
                    if (input) input.checked = false;
                });

                // Hide warning and close calendly modal
                const warning = document.getElementById('package-warning');
                const calendlyModal = document.getElementById('calendly-modal');
                if (warning) warning.style.display = 'none';
                if (calendlyModal) calendlyModal.style.display = 'none';

                if (remember) {
                    localStorage.setItem(this.config.localStorageKey, Date.now().toString());
                }

                this.trackEvent('help_panel_closed');
            }
        },

        // Slide packages carousel
        slidePackages: function(direction) {
            const wrapper = document.getElementById('ct-help-packages-wrapper');
            const slides = wrapper.querySelectorAll('.ct-help-packages-slide');
            const counter = document.getElementById('ct-help-package-counter');

            // Update slide index
            if (direction === 'next' && this.state.currentPackageSlide < this.state.maxPackageSlide) {
                this.state.currentPackageSlide++;
            } else if (direction === 'prev' && this.state.currentPackageSlide > 0) {
                this.state.currentPackageSlide--;
            }

            // Hide all slides first
            slides.forEach(slide => {
                slide.classList.remove('ct-help-active-slide');
            });

            // Show current slide
            slides[this.state.currentPackageSlide].classList.add('ct-help-active-slide');

            // Update counter
            counter.textContent = this.state.currentPackageSlide + 1;

            // Update button states
            this.updateCarouselButtons();

            this.trackEvent('package_carousel_slide', {
                direction: direction,
                currentSlide: this.state.currentPackageSlide
            });
        },

        // Update carousel button states
        updateCarouselButtons: function() {
            const prevBtn = document.querySelector('.ct-help-carousel-btn[onclick*="prev"]');
            const nextBtn = document.querySelector('.ct-help-carousel-btn[onclick*="next"]');

            if (prevBtn) {
                prevBtn.disabled = this.state.currentPackageSlide === 0;
                prevBtn.style.opacity = this.state.currentPackageSlide === 0 ? '0.3' : '1';
                prevBtn.style.cursor = this.state.currentPackageSlide === 0 ? 'not-allowed' : 'pointer';
            }

            if (nextBtn) {
                nextBtn.disabled = this.state.currentPackageSlide === this.state.maxPackageSlide;
                nextBtn.style.opacity = this.state.currentPackageSlide === this.state.maxPackageSlide ? '0.3' : '1';
                nextBtn.style.cursor = this.state.currentPackageSlide === this.state.maxPackageSlide ? 'not-allowed' : 'pointer';
            }
        },

        // Start testimonial carousel auto-rotation
        startTestimonialCarousel: function() {
            // Clear any existing interval
            if (this.state.testimonialInterval) {
                clearInterval(this.state.testimonialInterval);
            }

            // Start auto-rotation every 5 seconds
            this.state.testimonialInterval = setInterval(() => {
                this.nextTestimonial();
            }, 5000);
        },

        // Stop testimonial carousel
        stopTestimonialCarousel: function() {
            if (this.state.testimonialInterval) {
                clearInterval(this.state.testimonialInterval);
                this.state.testimonialInterval = null;
            }
        },

        // Show next testimonial
        nextTestimonial: function() {
            this.state.currentTestimonialSlide = (this.state.currentTestimonialSlide + 1) % (this.state.maxTestimonialSlide + 1);
            this.updateTestimonialDisplay();
        },

        // Update testimonial display
        updateTestimonialDisplay: function() {
            const testimonials = document.querySelectorAll('.ct-help-influencer');
            const indicators = document.querySelectorAll('.ct-help-indicator');

            // Hide all testimonials
            testimonials.forEach(testimonial => {
                testimonial.classList.remove('ct-help-testimonial-active');
            });

            // Show current testimonial
            if (testimonials[this.state.currentTestimonialSlide]) {
                testimonials[this.state.currentTestimonialSlide].classList.add('ct-help-testimonial-active');
            }

            // Update indicators
            indicators.forEach((indicator, index) => {
                if (index === this.state.currentTestimonialSlide) {
                    indicator.classList.add('ct-help-indicator-active');
                } else {
                    indicator.classList.remove('ct-help-indicator-active');
                }
            });
        },

        // Track events for analytics
        trackEvent: function(eventName, data = {}) {
            if (typeof gtag !== 'undefined') {
                gtag('event', eventName, {
                    event_category: 'Full-Service Widget',
                    ...data
                });
            }
            console.log('CTHelpWidget Event:', eventName, data);
        },

        // Public API methods
        toggle: function() {
            if (this.state.isOpen) {
                this.close();
            } else {
                this.open();
            }
        },

        destroy: function() {
            const container = document.getElementById(this.config.containerId);
            if (container) {
                container.innerHTML = '';
            }
            this.state.isInitialized = false;
        }
    };

    // Auto-initialize on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            CTHelpWidget.init();
        });
    } else {
        CTHelpWidget.init();
    }

    // Expose to global scope
    window.CTHelpWidget = CTHelpWidget;

})();