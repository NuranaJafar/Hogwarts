document.addEventListener('DOMContentLoaded', function() {
    
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            const spans = menuToggle.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translateY(8px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
            } else {
                spans[0].style.transform = '';
                spans[1].style.opacity = '';
                spans[2].style.transform = '';
            }
        });
    }

    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    function animateStats() {
        if (animated) return;
        
        const statsSection = document.querySelector('.stats-container');
        if (!statsSection) return;

        const rect = statsSection.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;

        if (isVisible) {
            animated = true;
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;

                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        stat.textContent = target;
                        clearInterval(timer);
                    } else {
                        stat.textContent = Math.floor(current);
                    }
                }, 16);
            });
        }
    }

    window.addEventListener('scroll', animateStats);
    animateStats();

    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            filterSpells(category);
        });
    });

    function filterSpells(category) {
        const spellCards = document.querySelectorAll('.spell-card-detailed');
        spellCards.forEach(card => {
            if (category === 'all' || card.getAttribute('data-category') === category) {
                card.style.display = 'flex';
                card.style.animation = 'fadeInUp 0.5s ease-out';
            } else {
                card.style.display = 'none';
            }
        });
    }

    const galleryTabs = document.querySelectorAll('.gallery-tab');
    galleryTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            galleryTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            filterGallery(filter);
        });
    });

    function filterGallery(filter) {
        const galleryItems = document.querySelectorAll('.gallery-item');
        galleryItems.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.style.display = 'block';
                item.style.animation = 'fadeInUp 0.5s ease-out';
            } else {
                item.style.display = 'none';
            }
        });
    }

    const houseFilter = document.getElementById('houseFilter');
    const roleFilter = document.getElementById('roleFilter');
    const sortBy = document.getElementById('sortBy');

    function filterCharacters() {
        const characterCards = document.querySelectorAll('.character-card-full');
        const houseValue = houseFilter ? houseFilter.value : 'all';
        const roleValue = roleFilter ? roleFilter.value : 'all';

        characterCards.forEach(card => {
            const cardHouse = card.getAttribute('data-house');
            const cardRole = card.getAttribute('data-role');

            const houseMatch = houseValue === 'all' || cardHouse === houseValue;
            const roleMatch = roleValue === 'all' || cardRole === roleValue;

            if (houseMatch && roleMatch) {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.5s ease-out';
            } else {
                card.style.display = 'none';
            }
        });
    }

    if (houseFilter) {
        houseFilter.addEventListener('change', filterCharacters);
    }

    if (roleFilter) {
        roleFilter.addEventListener('change', filterCharacters);
    }

    const spellSearch = document.getElementById('spellSearch');
    if (spellSearch) {
        spellSearch.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const spellCards = document.querySelectorAll('.spell-card-detailed');

            spellCards.forEach(card => {
                const spellName = card.querySelector('.spell-name-large').textContent.toLowerCase();
                const spellDescription = card.querySelector('.spell-description').textContent.toLowerCase();

                if (spellName.includes(searchTerm) || spellDescription.includes(searchTerm)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    function createStars() {
        const starsContainer = document.querySelector('.stars');
        if (!starsContainer) return;

        for (let i = 0; i < 100; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.cssText = `
                position: absolute;
                width: 2px;
                height: 2px;
                background: white;
                border-radius: 50%;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                opacity: ${Math.random()};
                animation: twinkle ${Math.random() * 3 + 2}s infinite;
            `;
            starsContainer.appendChild(star);
        }
    }

    createStars();

    const wandGlow = document.querySelector('.wand-glow');
    if (wandGlow) {
        let mouseX = 0, mouseY = 0;
        let glowX = 0, glowY = 0;

        document.addEventListener('mousemove', function(e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateGlow() {
            glowX += (mouseX - glowX) * 0.05;
            glowY += (mouseY - glowY) * 0.05;

            if (wandGlow.parentElement) {
                const rect = wandGlow.parentElement.getBoundingClientRect();
                const relativeX = glowX - rect.left - rect.width / 2;
                const relativeY = glowY - rect.top - rect.height / 2;

                wandGlow.style.transform = `translate(${relativeX * 0.1}px, ${relativeY * 0.1}px)`;
            }

            requestAnimationFrame(animateGlow);
        }

        animateGlow();
    }

    const spellCards = document.querySelectorAll('.spell-card');
    spellCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.spell-icon');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(360deg)';
                icon.style.transition = 'all 0.6s ease';
            }
        });

        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.spell-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });

    const houseCards = document.querySelectorAll('.house-card');
    houseCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const emblem = this.querySelector('.house-emblem');
            if (emblem) {
                emblem.style.transform = 'rotate(360deg) scale(1.1)';
                emblem.style.transition = 'all 0.8s ease';
            }
        });

        card.addEventListener('mouseleave', function() {
            const emblem = this.querySelector('.house-emblem');
            if (emblem) {
                emblem.style.transform = 'rotate(0deg) scale(1)';
            }
        });
    });

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in-up, .story-block, .character-card, .spell-card, .house-card, .gallery-item');
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    const parallaxElements = document.querySelectorAll('.hero-image, .story-image, .location-image-large');
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        parallaxElements.forEach(el => {
            const speed = 0.5;
            const yPos = -(scrolled * speed);
            if (el.getBoundingClientRect().top < window.innerHeight) {
                el.style.transform = `translateY(${yPos}px)`;
            }
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    const buttons = document.querySelectorAll('.btn, .view-profile-btn, .learn-spell-btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });

        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    console.log('🧙‍♂️ Welcome to the Wizarding World! ✨');
    console.log('May your wand choose you wisely! 🪄');

});
