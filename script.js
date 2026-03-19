document.addEventListener('DOMContentLoaded', () => {
    // Confetti effect on load
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);

    // Scroll reveal effect
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });

    // Simple smooth scroll for internal links if added
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Confetti button
    const btn = document.getElementById('confetti-btn');
    if (btn) {
        btn.addEventListener('click', () => {
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#ff85a2', '#a29bfe', '#2d3436']
            });
        });
    }
    // Floating Decorations
    const floatingContainer = document.createElement('div');
    floatingContainer.className = 'floating-container';
    document.body.appendChild(floatingContainer);

    const emojis = ['🐰', '🎀', '🍭', '✨', '🌸', '🍬', '🐾', '🦋', '🍪'];
    const stickers = [
        'imagens-amiga/OIF.jpg',
        'imagens-amiga/OIP (1).jpg',
        'imagens-amiga/OIP (2).jpg',
        'imagens-amiga/OIP (3).jpg',
        'imagens-amiga/OIP (4).jpg',
        'imagens-amiga/OIP (5).jpg',
        'imagens-amiga/OIP (6).jpg',
        'imagens-amiga/OIP.jpg'
    ];
    
    function createFloatingEmoji() {
        const isSticker = Math.random() > 0.5;
        const emoji = document.createElement('div');
        emoji.className = 'floating-item';
        
        if (isSticker) {
            const img = document.createElement('img');
            img.src = stickers[Math.floor(Math.random() * stickers.length)];
            img.style.width = Math.random() * (60 - 30) + 30 + 'px';
            img.style.borderRadius = '20% 50%';
            emoji.appendChild(img);
        } else {
            emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];
            emoji.style.fontSize = Math.random() * (2 - 1) + 1 + 'rem';
        }

        emoji.style.left = Math.random() * 100 + 'vw';
        emoji.style.top = '-50px';
        emoji.style.animationDuration = Math.random() * (20 - 10) + 10 + 's';
        emoji.style.opacity = Math.random() * (0.6 - 0.2) + 0.2;
        
        floatingContainer.appendChild(emoji);
        
        // Remove after animation
        setTimeout(() => {
            emoji.remove();
        }, 20000);
    }

    // Spawn 20 initial items
    for(let i=0; i<20; i++) {
        const isSticker = Math.random() > 0.4;
        const initialEmoji = document.createElement('div');
        initialEmoji.className = 'floating-item';

        if (isSticker) {
            const img = document.createElement('img');
            img.src = stickers[Math.floor(Math.random() * stickers.length)];
            img.style.width = Math.random() * (50 - 25) + 25 + 'px';
            img.style.borderRadius = '20% 50%';
            initialEmoji.appendChild(img);
        } else {
            initialEmoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        }

        initialEmoji.style.left = Math.random() * 100 + 'vw';
        initialEmoji.style.top = Math.random() * 100 + 'vh';
        initialEmoji.style.animationDuration = Math.random() * (20 - 10) + 10 + 's';
        initialEmoji.style.opacity = Math.random() * (0.5 - 0.2) + 0.2;
        floatingContainer.appendChild(initialEmoji);
    }

    setInterval(createFloatingEmoji, 2000);
});
