// --- CONFIGURACIÓN GLOBAL DE CONTACTO (Cambia el número aquí una sola vez) ---
const SITE_CONFIG = {
    phoneDisplay: "(317) XXX-XXXX",
    phoneRaw: "1317XXXXXXX", // Sin espacios ni guiones, con código de país (1 para USA)
    email: "eyascleaningindy@gmail.com",
    whatsappMessage: "Hi Eya's Cleaning! I'd like a free quote."
};

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. MENÚ MÓVIL ---
    const mobileMenuBtn = document.getElementById('mobile-menu-toggle');
    const closeMenuBtn = document.getElementById('mobile-menu-close');
    const mobileMenu = document.getElementById('mobile-menu');
    const body = document.body;

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('translate-x-full');
            body.style.overflow = 'hidden';
        });
    }

    if (closeMenuBtn && mobileMenu) {
        closeMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('translate-x-full');
            body.style.overflow = '';
        });
    }

    // --- 2. HERO SLIDER AUTOMÁTICO ---
    let currentHeroSlide = 0;
    const heroSlides = document.querySelectorAll('.hero-slide');

    if (heroSlides.length > 0) {
        setInterval(() => {
            heroSlides[currentHeroSlide].classList.remove('active');
            currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
            heroSlides[currentHeroSlide].classList.add('active');
        }, 5000);
    }

    // --- AUTO-COMPLETAR TELÉFONO, WHATSAPP Y CORREO EN TODO EL SITIO ---
    document.querySelectorAll('[data-phone-text]').forEach(el => {
        el.textContent = SITE_CONFIG.phoneDisplay;
    });
    document.querySelectorAll('[data-phone-link]').forEach(el => {
        el.href = `tel:+${SITE_CONFIG.phoneRaw}`;
    });
    document.querySelectorAll('[data-whatsapp-link]').forEach(el => {
        const msg = encodeURIComponent(SITE_CONFIG.whatsappMessage);
        el.href = `https://wa.me/${SITE_CONFIG.phoneRaw}?text=${msg}`;
    });
    document.querySelectorAll('[data-email-link]').forEach(el => {
        el.href = `mailto:${SITE_CONFIG.email}`;
        if (!el.textContent.trim()) el.textContent = SITE_CONFIG.email;
    });

    // --- 3. REVIEWS SLIDER ---
    const reviews = [
        {
            text: "The most professional cleaning service in Indianapolis. They never miss a spot!",
            author: "Sarah J.",
            location: "Carmel, IN",
            initial: "S"
        },
        {
            text: "Reliable and punctual. My office in downtown Indy looks brand new every Monday morning.",
            author: "Michael R.",
            location: "Downtown Indianapolis",
            initial: "M"
        },
        {
            text: "I've tried many cleaners, but Eya's attention to detail is on another level. Highly recommended!",
            author: "Elena G.",
            location: "Fishers, IN",
            initial: "E"
        }
    ];

    let currentReview = 0;
    const reviewText = document.getElementById('review-text');
    const reviewAuthor = document.getElementById('review-author');
    const reviewLocation = document.getElementById('review-location');
    const reviewInitial = document.getElementById('review-initial');
    const reviewContainer = document.getElementById('review-container');

    function updateReview(index) {
        if (!reviewContainer) return;
        reviewContainer.style.opacity = '0';
        reviewContainer.style.transform = 'translateY(10px)';

        setTimeout(() => {
            reviewText.textContent = `"${reviews[index].text}"`;
            reviewAuthor.textContent = `— ${reviews[index].author}`;
            reviewLocation.textContent = reviews[index].location;
            reviewInitial.textContent = reviews[index].initial;
            reviewContainer.style.opacity = '1';
            reviewContainer.style.transform = 'translateY(0)';
        }, 300);
    }

    document.getElementById('next-review')?.addEventListener('click', () => {
        currentReview = (currentReview + 1) % reviews.length;
        updateReview(currentReview);
    });

    document.getElementById('prev-review')?.addEventListener('click', () => {
        currentReview = (currentReview - 1 + reviews.length) % reviews.length;
        updateReview(currentReview);
    });

    // --- 4. REVEAL ON SCROLL (EFECTO PREMIUM) ---
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
});