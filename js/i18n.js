// Internationalization (i18n) System with URL-based Routing
const i18n = {
    currentLang: 'en',
    translations: {},

    // Supported languages (43 languages)
    languages: [
        { code: 'en', name: 'English', dir: 'ltr', flag: '🇺🇸' },
        { code: 'ar', name: 'العربية', dir: 'rtl', flag: '🇸🇦' },
        { code: 'es', name: 'Español', dir: 'ltr', flag: '🇪🇸' },
        { code: 'fr', name: 'Français', dir: 'ltr', flag: '🇫🇷' },
        { code: 'de', name: 'Deutsch', dir: 'ltr', flag: '🇩🇪' },
        { code: 'it', name: 'Italiano', dir: 'ltr', flag: '🇮🇹' },
        { code: 'pt', name: 'Português', dir: 'ltr', flag: '🇧🇷' },
        { code: 'ru', name: 'Русский', dir: 'ltr', flag: '🇷🇺' },
        { code: 'zh', name: '中文', dir: 'ltr', flag: '🇨🇳' },
        { code: 'ja', name: '日本語', dir: 'ltr', flag: '🇯🇵' },
        { code: 'ko', name: '한국어', dir: 'ltr', flag: '🇰🇷' },
        { code: 'hi', name: 'हिन्दी', dir: 'ltr', flag: '🇮🇳' },
        { code: 'bn', name: 'বাংলা', dir: 'ltr', flag: '🇧🇩' },
        { code: 'tr', name: 'Türkçe', dir: 'ltr', flag: '🇹🇷' },
        { code: 'nl', name: 'Nederlands', dir: 'ltr', flag: '🇳🇱' },
        { code: 'pl', name: 'Polski', dir: 'ltr', flag: '🇵🇱' },
        { code: 'sv', name: 'Svenska', dir: 'ltr', flag: '🇸🇪' },
        { code: 'da', name: 'Dansk', dir: 'ltr', flag: '🇩🇰' },
        { code: 'fi', name: 'Suomi', dir: 'ltr', flag: '🇫🇮' },
        { code: 'no', name: 'Norsk', dir: 'ltr', flag: '🇳🇴' },
        { code: 'el', name: 'Ελληνικά', dir: 'ltr', flag: '🇬🇷' },
        { code: 'he', name: 'עברית', dir: 'rtl', flag: '🇮🇱' },
        { code: 'th', name: 'ไทย', dir: 'ltr', flag: '🇹🇭' },
        { code: 'vi', name: 'Tiếng Việt', dir: 'ltr', flag: '🇻🇳' },
        { code: 'id', name: 'Bahasa Indonesia', dir: 'ltr', flag: '🇮🇩' },
        { code: 'ms', name: 'Bahasa Melayu', dir: 'ltr', flag: '🇲🇾' },
        { code: 'fa', name: 'فارسی', dir: 'rtl', flag: '🇮🇷' },
        { code: 'ur', name: 'اردو', dir: 'rtl', flag: '🇵🇰' },
        { code: 'uk', name: 'Українська', dir: 'ltr', flag: '🇺🇦' },
        { code: 'cs', name: 'Čeština', dir: 'ltr', flag: '🇨🇿' },
        { code: 'ro', name: 'Română', dir: 'ltr', flag: '🇷🇴' },
        { code: 'hu', name: 'Magyar', dir: 'ltr', flag: '🇭🇺' },
        { code: 'sk', name: 'Slovenčina', dir: 'ltr', flag: '🇸🇰' },
        { code: 'bg', name: 'Български', dir: 'ltr', flag: '🇧🇬' },
        { code: 'hr', name: 'Hrvatski', dir: 'ltr', flag: '🇭🇷' },
        { code: 'sr', name: 'Српски', dir: 'ltr', flag: '🇷🇸' },
        { code: 'sl', name: 'Slovenščina', dir: 'ltr', flag: '🇸🇮' },
        { code: 'fil', name: 'Filipino', dir: 'ltr', flag: '🇵🇭' },
        { code: 'lt', name: 'Lietuvių', dir: 'ltr', flag: '🇱🇹' },
        { code: 'lv', name: 'Latviešu', dir: 'ltr', flag: '🇱🇻' },
        { code: 'et', name: 'Eesti', dir: 'ltr', flag: '🇪🇪' },
        { code: 'sw', name: 'Kiswahili', dir: 'ltr', flag: '🇰🇪' },
        { code: 'am', name: 'አማርኛ', dir: 'ltr', flag: '🇪🇹' }
    ],

    // Initialize i18n
    async init() {
        // Get language from URL path (e.g., /ar/calculator -> ar)
        this.currentLang = this.getLanguageFromURL();

        // Store preference
        localStorage.setItem('preferredLanguage', this.currentLang);

        await this.loadTranslations(this.currentLang);
        this.updateUI();
        this.populateLanguageDropdown();
    },

    // Get language code from URL
    getLanguageFromURL() {
        const path = window.location.pathname;
        const pathParts = path.split('/').filter(p => p);

        // Check if first part is a language code
        if (pathParts.length > 0) {
            const potentialLang = pathParts[0];
            const isValidLang = this.languages.some(l => l.code === potentialLang);
            if (isValidLang) {
                return potentialLang;
            }
        }

        // Check body data attribute (set during build)
        const bodyLang = document.body.getAttribute('data-lang');
        if (bodyLang && this.languages.some(l => l.code === bodyLang)) {
            return bodyLang;
        }

        // Fallback: check localStorage or browser language
        const savedLang = localStorage.getItem('preferredLanguage');
        if (savedLang && this.languages.some(l => l.code === savedLang)) {
            return savedLang;
        }

        const browserLang = navigator.language.split('-')[0];
        const supportedLang = this.languages.find(l => l.code === browserLang);
        return supportedLang ? browserLang : 'en';
    },

    // Get current page name from URL
    getCurrentPage() {
        const path = window.location.pathname;
        const pathParts = path.split('/').filter(p => p);

        // Remove language code if present
        if (pathParts.length > 0 && this.languages.some(l => l.code === pathParts[0])) {
            pathParts.shift();
        }

        // Get page name
        if (pathParts.length === 0) {
            return 'index';
        }

        let page = pathParts[pathParts.length - 1];
        // Remove .html extension if present
        page = page.replace('.html', '');
        return page || 'index';
    },

    // Load translations for a language
    async loadTranslations(lang) {
        try {
            // Determine the correct path based on URL structure
            // In built version: /{lang}/page.html -> locales are at ../locales/
            let basePath = '../locales/';

            // Check if we're in development (old structure)
            const isDevMode = window.location.pathname.includes('/pages/') ||
                (!window.location.pathname.match(/^\/[a-z]{2,3}\//));

            if (isDevMode) {
                const isInPages = window.location.pathname.includes('/pages/');
                basePath = isInPages ? '../locales/' : 'locales/';
            }

            const response = await fetch(`${basePath}${lang}.json`);
            if (response.ok) {
                this.translations = await response.json();
            } else {
                // Fallback to English
                if (lang !== 'en') {
                    const fallback = await fetch(`${basePath}en.json`);
                    this.translations = await fallback.json();
                }
            }
        } catch (error) {
            console.error('Error loading translations:', error);
            this.translations = this.getDefaultTranslations();
        }
    },

    // Get translation by key
    t(key) {
        const keys = key.split('.');
        let value = this.translations;

        for (const k of keys) {
            if (value && value[k]) {
                value = value[k];
            } else {
                return key;
            }
        }

        return value;
    },

    // Change language - redirect to new URL
    setLanguage(lang) {
        const currentPage = this.getCurrentPage();

        // Build new URL
        let newPath;
        if (currentPage === 'index') {
            newPath = `/${lang}/`;
        } else {
            newPath = `/${lang}/${currentPage}`;
        }

        // Redirect to new URL
        window.location.href = newPath;
    },

    // Update all UI elements with translations
    updateUI() {
        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = this.t(key);

            if (el.tagName === 'INPUT' && el.type === 'placeholder') {
                el.placeholder = translation;
            } else if (el.hasAttribute('placeholder')) {
                el.placeholder = translation;
            } else if (el.tagName === 'META' && el.name === 'description') {
                el.content = translation;
            } else {
                el.textContent = translation;
            }
        });

        // Update current language display
        const currentLangEl = document.getElementById('currentLang');
        if (currentLangEl) {
            currentLangEl.textContent = this.currentLang.toUpperCase();
        }

        // Update page direction
        const langInfo = this.languages.find(l => l.code === this.currentLang);
        if (langInfo) {
            document.documentElement.dir = langInfo.dir;
            document.documentElement.lang = this.currentLang;
        }
    },

    // Populate language dropdown
    populateLanguageDropdown() {
        const dropdown = document.getElementById('langDropdown');
        if (!dropdown) return;

        dropdown.innerHTML = this.languages.map(lang => `
            <a class="lang-option ${lang.code === this.currentLang ? 'active' : ''}"
               href="/${lang.code}/${this.getCurrentPage() === 'index' ? '' : this.getCurrentPage()}">
                <span class="lang-flag">${lang.flag}</span>
                <span class="lang-name">${lang.name}</span>
            </a>
        `).join('');

        // Add click handlers for SPA-like behavior (optional, links work without JS too)
        dropdown.querySelectorAll('.lang-option').forEach(link => {
            link.addEventListener('click', (e) => {
                // Let the link work naturally for SEO
                // But update active state visually
                dropdown.querySelectorAll('.lang-option').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            });
        });
    },

    // Get URL for a specific language and page
    getLocalizedURL(lang, page = null) {
        const targetPage = page || this.getCurrentPage();
        if (targetPage === 'index') {
            return `/${lang}/`;
        }
        return `/${lang}/${targetPage}`;
    },

    // Default translations (English)
    getDefaultTranslations() {
        return {
            app: {
                name: "Pregnancy Calculator",
                description: "Track your pregnancy journey with our comprehensive pregnancy calculator"
            },
            nav: {
                home: "Home",
                calculator: "Calculator",
                weeklyGuide: "Weekly Guide",
                nutrition: "Nutrition",
                tools: "Tools",
                forum: "Forum"
            },
            hero: {
                title: "Track Your Pregnancy Journey",
                subtitle: "Calculate your due date, track weekly progress, and get personalized tips for a healthy pregnancy",
                calculateBtn: "Calculate Due Date",
                weeklyBtn: "Weekly Guide"
            },
            quickCalc: {
                title: "Quick Pregnancy Calculator",
                subtitle: "Enter your last menstrual period date",
                lmpLabel: "Last Menstrual Period",
                calculateBtn: "Calculate"
            },
            results: {
                dueDate: "Due Date",
                currentWeek: "Current Week",
                daysRemaining: "Days Remaining",
                trimester: "Trimester"
            },
            common: {
                week: "Week",
                weeks: "weeks",
                days: "days",
                day: "Day"
            },
            features: {
                title: "Features",
                calculator: {
                    title: "Due Date Calculator",
                    desc: "Calculate your expected due date based on your last menstrual period"
                },
                weeklyGuide: {
                    title: "Weekly Guide",
                    desc: "Track your baby's development week by week with detailed information"
                },
                nutrition: {
                    title: "Nutrition Tips",
                    desc: "Get personalized nutrition advice for each trimester"
                },
                tools: {
                    title: "Pregnancy Tools",
                    desc: "Contraction timer, kick counter, weight tracker and more"
                },
                forum: {
                    title: "Community Forum",
                    desc: "Connect with other moms and share your experiences"
                },
                multilang: {
                    title: "Multi-Language",
                    desc: "Available in 43 languages for mothers worldwide"
                }
            },
            trimester: {
                title: "Pregnancy Stages",
                first: "First Trimester",
                second: "Second Trimester",
                third: "Third Trimester",
                firstDesc: "Your baby's major organs begin to form. You may experience morning sickness and fatigue.",
                secondDesc: "Your baby grows rapidly and you may feel the first movements. Energy levels often improve.",
                thirdDesc: "Your baby prepares for birth. You may experience more discomfort as your due date approaches."
            },
            download: {
                title: "Get the Mobile App",
                subtitle: "Track your pregnancy on the go with our mobile app",
                downloadOn: "Download on the",
                getItOn: "Get it on"
            },
            footer: {
                description: "Your trusted companion throughout your pregnancy journey.",
                quickLinks: "Quick Links",
                community: "Community",
                legal: "Legal",
                blog: "Blog",
                faq: "FAQ",
                privacy: "Privacy Policy",
                terms: "Terms of Service",
                contact: "Contact Us",
                rights: "All rights reserved."
            }
        };
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    i18n.init();
});
