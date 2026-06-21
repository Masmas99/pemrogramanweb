document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       1. NAV MENU RESPONSIF (MOBILE TOGGLE)
       ========================================================================== */
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Menutup menu nav ketika link diklik (di mobile view)
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    /* ==========================================================================
       2. VALIDASI FORM KONTAK (WAJIB JAVASCRIPT)
       ========================================================================== */
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Mencegah reload halaman
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Aturan Validasi Regex untuk Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (name === "" || email === "" || message === "") {
                showFeedback("Semua kolom formulir wajib diisi!", "error");
            } else if (!emailRegex.test(email)) {
                showFeedback("Format alamat email tidak valid!", "error");
            } else {
                showFeedback(`Terima kasih ${name}, pesan Anda berhasil dikirim!`, "success");
                contactForm.reset();
            }
        });
    }

    function showFeedback(text, status) {
        formFeedback.textContent = text;
        formFeedback.className = `form-feedback ${status}`;
        formFeedback.style.display = 'block';
    }

    /* ==========================================================================
       3. INTERAKSI TAMBAHAN: FAQ ACCORDION
       ========================================================================== */
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const icon = this.querySelector('span');

            if (answer.style.maxHeight && answer.style.maxHeight !== '0px') {
                answer.style.maxHeight = '0px';
                answer.style.paddingTop = '0px';
                answer.style.paddingBottom = '0px';
                icon.textContent = '+';
            } else {
                answer.style.maxHeight = answer.scrollHeight + 32 + 'px';
                answer.style.paddingTop = '16px';
                answer.style.paddingBottom = '16px';
                icon.textContent = '-';
            }
        });
    });

    /* ==========================================================================
       4. INTERAKSI TAMBAHAN: DARK MODE TOGGLE
       ========================================================================== */
    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'light';

    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            let theme = document.documentElement.getAttribute('data-theme');
            if (theme === 'dark') {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
            }
        });
    }

    /* ==========================================================================
       5. INTERAKSI TAMBAHAN: BACK TO TOP BUTTON
       ========================================================================== */
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.style.display = 'flex';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
document.addEventListener("DOMContentLoaded", () => {
    const loader = document.getElementById("loader");
    const loaderBar = document.getElementById("loader-bar");
    const loaderNumber = document.getElementById("loader-number");
    
    let progress = 0;
    
    const interval = setInterval(() => {
        // Angka lompatan persentase acak agar terkesan mekanis memproses data
        progress += Math.floor(Math.random() * 12) + 4; 
        
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            // Berikan sedikit jeda visual saat menyentuh 100%
            setTimeout(() => {
                loader.classList.add("loaded");
            }, 300);
        }
        
        loaderBar.style.width = `${progress}%`;
        loaderNumber.innerText = `${progress.toString().padStart(2, '0')}%`;
        
    }, 70); // Mengatur ritme durasi loading screen
});