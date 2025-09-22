document.addEventListener('DOMContentLoaded', function() {
    console.log('Web page loaded successfully!');

    // Language detection and content translation
    function detectLanguageAndTranslate() {
        const userLanguage = navigator.language || navigator.userLanguage;
        const languageCode = userLanguage.toLowerCase();

        // Check if language is Slovak or Czech
        const isSlovakOrCzech = languageCode.includes('sk') || languageCode.includes('cs');

        // Translate all elements with data-sk and data-en attributes
        const translatableElements = document.querySelectorAll('[data-sk][data-en]');

        translatableElements.forEach(element => {
            if (isSlovakOrCzech) {
                // Use Slovak text
                element.textContent = element.getAttribute('data-sk');
            } else {
                // Use English text for all other languages
                element.textContent = element.getAttribute('data-en');
            }
        });

        // Update HTML lang attribute
        document.documentElement.lang = isSlovakOrCzech ? 'sk' : 'en';
    }

    // Smooth scrolling for anchor links
    function initSmoothScrolling() {
        const links = document.querySelectorAll('a[href^="#"]');

        links.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');

                // Skip if href is just "#"
                if (href === '#') return;

                e.preventDefault();

                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 80; // Account for sticky menu

                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // Video debugging
    function initVideoDebugging() {
        const video = document.querySelector('.home-video');
        if (video) {
            console.log('Video element found:', video);

            video.addEventListener('loadstart', () => console.log('Video: loadstart'));
            video.addEventListener('loadeddata', () => console.log('Video: loadeddata'));
            video.addEventListener('canplay', () => console.log('Video: canplay'));
            video.addEventListener('playing', () => console.log('Video: playing'));
            video.addEventListener('error', (e) => console.error('Video error:', e));

            // Force play attempt
            video.play().then(() => {
                console.log('Video play succeeded');
            }).catch((e) => {
                console.error('Video play failed:', e);
            });
        } else {
            console.error('Video element not found');
        }
    }

    // Initialize functions
    detectLanguageAndTranslate();
    initSmoothScrolling();
    initVideoDebugging();

    const header = document.querySelector('h1');
    if (header) {
        header.addEventListener('click', function() {
            header.style.color = header.style.color === 'blue' ? '' : 'blue';
        });
    }
});