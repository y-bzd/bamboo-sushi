// --- 0. Scroll Reset & Restoration ---
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Animation des Cartes (Intersection Observer) ---
    const cards = document.querySelectorAll('.card');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const fadeInObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('is-visible');
                }, index * 150);

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    cards.forEach(card => {
        fadeInObserver.observe(card);
    });

    // --- 2. Menu Burger Mobile ---
    const burgerMenu = document.getElementById('burger-menu');
    const navLinks = document.getElementById('nav-links');
    const navItems = document.querySelectorAll('.nav-link');

    // Ouvrir/Fermer le menu au clic sur le burger
    if (burgerMenu && navLinks) {
        burgerMenu.addEventListener('click', () => {
            burgerMenu.classList.toggle('open');
            navLinks.classList.toggle('active');
        });
    }

    // Fermer le menu automatiquement quand on clique sur un lien
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                burgerMenu.classList.remove('open');
            }
        });
    });

    // Fermer le menu si on clique en dehors du menu et du bouton burger
    document.addEventListener('click', (e) => {
        if (navLinks && burgerMenu) {
            if (navLinks.classList.contains('active') && !navLinks.contains(e.target) && !burgerMenu.contains(e.target)) {
                navLinks.classList.remove('active');
                burgerMenu.classList.remove('open');
            }
        }
    });
    // --- 3. Translation System ---
    const translations = {
        'fr': {
            'menu': 'MENU',
            'accueil': 'ACCUEIL',
            'best-sellers': 'NOS BEST-SELLERS',
            'commande': 'COMMANDER / RÉSERVER',
            'avis': 'AVIS',
            'contact': 'CONTACT',
            'hero-title': 'BAMBOO SUSHI',
            'best-sellers-title': 'Nos Best Sellers',
            'pad-thai-desc': 'Nouilles de riz sautées, cacahuètes, citron vert.',
            'loc-lac-desc': 'Dés de bœuf tendre marinés au wok, riz rouge à la tomate, œuf au plat, sauce citron-poivre.',
            'bo-bun-desc': 'Poulet mariné à la citronnelle, nems croustillants, vermicelles, menthe fraîche et cacahuètes.',
            'view-menu': 'VOIR TOUT LE MENU',
            'delivery-title': 'COMMANDER OU RÉSERVER',
            'order-now': 'COMMANDER MAINTENANT',
            'reserve-table': 'RÉSERVER UNE TABLE',
            'partners-text': 'ou via nos partenaires',
            'reviews-title': 'Ils nous recommandent',
            'find-us': 'NOUS TROUVER',
            'hours-title': 'HORAIRES :',
            'footer-credit': 'Site réalisé par',
            'menu-title': 'NOTRE CARTE',
            'formules-title': 'NOS FORMULES',
            'classique-title': 'FORMULES CLASSIQUES',
            'classique-note': 'Accompagnement : riz blanc ou Soupe Miso ou Salade de choux',
            'order-online': 'COMMANDER EN LIGNE',
            'back-home': "RETOUR À L'ACCUEIL"
        },
        'en': {
            'menu': 'MENU',
            'accueil': 'HOME',
            'best-sellers': 'OUR BEST SELLERS',
            'commande': 'ORDER / BOOK',
            'avis': 'REVIEWS',
            'contact': 'CONTACT',
            'hero-title': 'BAMBOO SUSHI',
            'best-sellers-title': 'Our Best Sellers',
            'pad-thai-desc': 'Sautéed rice noodles, peanuts, lime.',
            'loc-lac-desc': 'Tender wok-marinated beef cubes, tomato red rice, fried egg, lemon-pepper sauce.',
            'bo-bun-desc': 'Lemongrass-marinated chicken, crispy spring rolls, vermicelli, fresh mint, and peanuts.',
            'view-menu': 'VIEW FULL MENU',
            'delivery-title': 'ORDER OR BOOK A TABLE',
            'order-now': 'ORDER NOW',
            'reserve-table': 'BOOK A TABLE',
            'partners-text': 'or via our partners',
            'reviews-title': 'They recommend us',
            'find-us': 'FIND US',
            'hours-title': 'OPENING HOURS:',
            'footer-credit': 'Site created by',
            'menu-title': 'OUR MENU',
            'formules-title': 'OUR COMBOS',
            'classique-title': 'CLASSIC COMBOS',
            'classique-note': 'Side: white rice or Miso Soup or Cabbage Salad',
            'order-online': 'ORDER ONLINE',
            'back-home': 'BACK TO HOME'
        }
    };


    const langBtn = document.querySelector('.lang-btn');
    const langMenu = document.querySelector('.lang-menu');
    const langOptions = document.querySelectorAll('.lang-menu a');

    function updateLanguage(lang) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.innerText = translations[lang][key];
            }
        });

        // Update active language text in button
        if (langBtn) {
            langBtn.innerHTML = `
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z" />
                </svg>
                ${lang.toUpperCase()}
            `;
        }

        localStorage.setItem('preferredLanguage', lang);
    }

    langOptions.forEach(opt => {
        opt.addEventListener('click', (e) => {
            e.preventDefault();
            const lang = opt.innerText.toLowerCase();
            updateLanguage(lang);
            if (langMenu) {
                langMenu.classList.remove('active'); // Close if open
            }
        });
    });

    // Load preferred language
    const savedLang = localStorage.getItem('preferredLanguage') || 'fr';
    updateLanguage(savedLang);
});
