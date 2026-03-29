document.addEventListener('DOMContentLoaded', () => {
    const btnOpen = document.getElementById('btn-open');
    const introCard = document.getElementById('intro-card');
    const sections = {
        s1: document.getElementById('surprise-container'),
        s2: document.getElementById('how-we-met-container'),
        s3: document.getElementById('memories-gallery-container'),
        s4: document.getElementById('reasons-love-container'),
        s5: document.getElementById('birthday-wish-container'),
        s6: document.getElementById('final-surprise-container')
    };

    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const envelope = document.querySelector('.envelope');
    const typingTarget = document.getElementById('typing-text');
    const introTypingTarget = document.getElementById('intro-typing-text');
    const instructionText = document.getElementById('instruction-text');
    const bgMusic = document.getElementById('bg-music');
    const themeToggle = document.getElementById('theme-toggle');
    const musicToggle = document.getElementById('music-toggle');
    const heartSeal = document.getElementById('heart-seal-btn');
    const mouseAura = document.getElementById('mouse-aura');
    const songAudios = document.querySelectorAll('.music-player audio');

    const btnToHowWeMet = document.getElementById('btn-to-how-we-met');
    const btnToGallery = document.getElementById('btn-to-gallery');
    const btnToReasons = document.getElementById('btn-to-reasons');
    const btnToWish = document.getElementById('btn-to-wish');
    const btnToFinal = document.getElementById('btn-to-final');
    const liquidPinch = document.createElement('div');
    liquidPinch.className = 'liquid-pinch';
    document.body.appendChild(liquidPinch);

    document.addEventListener('mousemove', (e) => {
        if (mouseAura) {
            mouseAura.style.left = e.clientX + 'px';
            mouseAura.style.top = e.clientY + 'px';
        }
        if (Math.random() > 0.15) {
            const heart = document.createElement('div');
            heart.className = 'cursor-heart';
            heart.innerHTML = '💗';
            heart.style.left = e.clientX + 'px';
            heart.style.top = e.clientY + 'px';
            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 1000);
        }
        const target = e.target;
        const isInBackground = target === document.body || target.classList.contains('container') || target.classList.contains('app') || target.classList.contains('stars-bg');

        if (isInBackground) {
            liquidPinch.style.opacity = '1';
            liquidPinch.style.left = e.clientX + 'px';
            liquidPinch.style.top = e.clientY + 'px';
            if (Math.random() > 0.8) createRipple(e.clientX, e.clientY);
        } else {
            liquidPinch.style.opacity = '0';
        }
    });
    document.addEventListener('click', (e) => {
        const target = e.target;
        const isInBackground = target === document.body || target.classList.contains('container') || target.classList.contains('app') || target.classList.contains('stars-bg');

        if (isInBackground) {
            createRipple(e.clientX, e.clientY);
            createHeartBurst(e.clientX, e.clientY);
        } else if (e.target.tagName !== 'BUTTON' && !e.target.closest('.carousel-btn')) {
            createHeartBurst(e.clientX, e.clientY);
        }
    });

    function createRipple(x, y) {
        const ripple = document.createElement('div');
        ripple.className = 'liquid-ripple';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        document.body.appendChild(ripple);
        setTimeout(() => ripple.remove(), 1200);
    }

    function createHeartBurst(x, y) {
        const heartEmojis = ['💖', '💗', '💓', '💝', '❤️'];
        for (let i = 0; i < 12; i++) {
            const h = document.createElement('div');
            h.className = 'heart-burst';
            h.innerHTML = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            h.style.left = x + 'px';
            h.style.top = y + 'px';
            const angle = Math.random() * Math.PI * 2;
            const dist = Math.random() * 100 + 50;
            h.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
            h.style.setProperty('--ty', Math.sin(angle) * dist + 'px');
            document.body.appendChild(h);
            setTimeout(() => h.remove(), 800);
        }
    }
    function startFloatingHearts() {
        setInterval(() => {
            const heart = document.createElement('div');
            heart.className = 'floating-particle';
            heart.innerHTML = ['❤️', '💖', '💗', '🌸'][Math.floor(Math.random() * 4)];
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.bottom = '-20px';
            heart.style.fontSize = Math.random() * 20 + 10 + 'px';
            heart.style.setProperty('--duration', Math.random() * 5 + 10 + 's');
            heart.style.opacity = Math.random() * 0.4 + 0.1;
            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 15000);
        }, 800);
    }
    startFloatingHearts();
    if (introCard) {
        introCard.style.display = 'block';
        setTimeout(() => introCard.classList.remove('hidden'), 100);
    }
    if (introTypingTarget) {
        const introText = introTypingTarget.getAttribute('data-text') || '';
        typeWriter(introTypingTarget, introText, 0, 26);
    }

    function transition(from, to) {
        from.style.opacity = '0';
        from.style.transform = 'scale(1.1) translateY(-20px)';
        setTimeout(() => {
            from.classList.add('hidden');
            to.classList.remove('hidden');
            // Trigger animation
            to.style.opacity = '1';
            to.style.transform = 'scale(1) translateY(0)';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 800);
    }

    function showSectionCinematic(to, callback) {
        if (!to) return;
        to.style.display = 'block';
        setTimeout(() => {
            to.classList.remove('hidden');
            if (callback) callback();
        }, 50);
    }
    if (btnOpen) btnOpen.addEventListener('click', (e) => {
        createHeartBurst(e.clientX, e.clientY);
        const nightHint = document.getElementById('night-mode-hint');
        if (nightHint) nightHint.style.opacity = '0';
        setTimeout(() => { if (nightHint) nightHint.style.display = 'none'; }, 500);
        transition(introCard, sections.s1);
    });

    function initSequentialReasons() {
        const cards = sections.s4.querySelectorAll('.memory-card');
        cards.forEach((card) => {
            card.classList.remove('card-hidden');

            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                // Tilt logic
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 8;
                const rotateY = (centerX - x) / 8;
                
                card.querySelector('.memory-card-inner').style.transform = 
                    (card.classList.contains('flipped') ? 'rotateY(180deg) ' : '') + 
                    `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
                
                // Shine logic
                const px = (x / rect.width) * 100;
                const py = (y / rect.height) * 100;
                card.style.setProperty('--mx', `${px}%`);
                card.style.setProperty('--my', `${py}%`);
            });

            card.addEventListener('mouseleave', () => {
                card.querySelector('.memory-card-inner').style.transform = 
                    card.classList.contains('flipped') ? 'rotateY(180deg)' : '';
            });

            card.addEventListener('click', (e) => {
                if (!card.classList.contains('flipped')) {
                    card.classList.add('flipped');
                    createHeartBurst(e.clientX, e.clientY);
                }
            });
        });
    }
    let isEnvelopeOpen = false;
    if (envelopeWrapper) {
        envelopeWrapper.addEventListener('click', (e) => {
            if (!isEnvelopeOpen && e.target.id !== 'heart-seal-btn') {
                isEnvelopeOpen = true;
                createHeartBurst(e.clientX, e.clientY);
                envelope.classList.add('open');
                if (instructionText) instructionText.style.opacity = '0';

                setTimeout(() => {
                    createConfetti();
                    const text = typingTarget.getAttribute('data-text');
                    typeWriter(typingTarget, text, 0, 40);

                    setTimeout(() => {
                        if (btnToHowWeMet) {
                            btnToHowWeMet.style.display = 'block';
                            btnToHowWeMet.style.animation = 'pulse 2s infinite';
                        }
                    }, 4000);
                }, 800);
            }
        });
    }

    function typeWriter(element, text, i, speed = 40) {
        if (i < text.length) {
            if (text.charAt(i) === '\n' || text.charCodeAt(i) === 10) {
                element.innerHTML += '<br>';
            } else {
                element.innerHTML += text.charAt(i);
            }
            setTimeout(() => typeWriter(element, text, i + 1, speed), speed);
        }
    }

    function initCalendarCards() {
        const grid = sections.s2.querySelector('.calendar-grid');
        const cards = sections.s2.querySelectorAll('.calendar-card');
        const btnOpenAll = document.getElementById('btn-open-all-cards');
        let allOpened = false;

        function spreadDeck() {
            if (!grid.classList.contains('stacked')) return;
            const firstRects = Array.from(cards).map(card => card.getBoundingClientRect());
            grid.classList.remove('stacked');
            const lastRects = Array.from(cards).map(card => card.getBoundingClientRect());
            
            cards.forEach((card, i) => {
                const dx = firstRects[i].left - lastRects[i].left;
                const dy = firstRects[i].top - lastRects[i].top;
                const r = [-4, 2, -2, 3, -1, 4, -3, 1][i] || 0;
                card.style.transition = 'none';
                card.style.transform = `translate(${dx}px, ${dy}px) rotate(${r}deg)`;
            });

            grid.offsetHeight; // force reflow

            cards.forEach((card) => {
                const randomDelay = Math.random() * 1000;
                const duration = 1200 + Math.random() * 800; // 1.2s to 2s
                setTimeout(() => {
                    card.style.transition = `transform ${duration}ms cubic-bezier(0.34, 1.56, 0.64, 1)`;
                    card.style.transform = `translate(0px, 0px) rotate(0deg)`;
                    setTimeout(() => { card.style.transition = ''; card.style.transform = ''; }, duration);
                }, randomDelay);
            });
        }

        function stackDeck() {
            if (grid.classList.contains('stacked')) return;
            const firstRects = Array.from(cards).map(card => card.getBoundingClientRect());
            grid.classList.add('stacked');
            const lastRects = Array.from(cards).map(card => card.getBoundingClientRect());
            
            cards.forEach((card, i) => {
                const dx = firstRects[i].left - lastRects[i].left;
                const dy = firstRects[i].top - lastRects[i].top;
                card.style.transition = 'none';
                card.style.transform = `translate(${dx}px, ${dy}px) rotate(0deg)`;
            });

            grid.offsetHeight; // force reflow

            cards.forEach((card, i) => {
                const randomDelay = Math.random() * 800;
                const r = [-4, 2, -2, 3, -1, 4, -3, 1][i] || 0;
                setTimeout(() => {
                    card.style.transition = `transform 1.2s cubic-bezier(0.25, 1, 0.5, 1)`;
                    card.style.transform = `translate(0px, 0px) rotate(${r}deg)`;
                    setTimeout(() => { card.style.transition = ''; card.style.transform = ''; }, 1200);
                }, randomDelay);
            });
        }

        cards.forEach((card) => {
            card.addEventListener('click', (e) => {
                if (grid && grid.classList.contains('stacked')) {
                    createHeartBurst(e.clientX, e.clientY);
                    spreadDeck();
                    return; 
                }

                if (allOpened) {
                    allOpened = false;
                    if (btnOpenAll) btnOpenAll.innerText = 'Open All Cards 🌟';
                }

                if (card.classList.contains('flipped')) {
                    card.classList.remove('flipped');
                } else {
                    cards.forEach(c => c.classList.remove('flipped'));
                    card.classList.add('flipped');
                    createHeartBurst(e.clientX, e.clientY);
                    
                    const typewriterEl = card.querySelector('.calendar-typewriter');
                    if (typewriterEl && !typewriterEl.classList.contains('typed')) {
                        typewriterEl.classList.add('typed');
                        const text = typewriterEl.getAttribute('data-text');
                        setTimeout(() => typeWriter(typewriterEl, text, 0, 35), 300);
                    }
                }
            });
        });

        if (btnOpenAll) {
            btnOpenAll.addEventListener('click', (e) => {
                createHeartBurst(e.clientX, e.clientY);
                
                let wasStacked = false;
                if (grid && grid.classList.contains('stacked')) {
                    spreadDeck();
                    wasStacked = true;
                }

                allOpened = !allOpened;
                
                if (allOpened) {
                    btnOpenAll.innerText = 'Close All Cards 🌙';
                    const baseDelay = wasStacked ? 3000 : 0;
                    
                    cards.forEach((card, i) => {
                        if (!card.classList.contains('flipped')) {
                            setTimeout(() => {
                                card.classList.add('flipped');
                                const typeEl = card.querySelector('.calendar-typewriter');
                                if (typeEl && !typeEl.classList.contains('typed')) {
                                    typeEl.classList.add('typed');
                                    const text = typeEl.getAttribute('data-text');
                                    setTimeout(() => typeWriter(typeEl, text, 0, 35), 300);
                                }
                            }, baseDelay + i * 250);
                        }
                    });
                } else {
                    btnOpenAll.innerText = 'Open All Cards 🌟';
                    cards.forEach(card => card.classList.remove('flipped'));
                    setTimeout(() => { if (grid) stackDeck(); }, 1200);
                }
            });
        }
    }

    if (btnToHowWeMet) btnToHowWeMet.addEventListener('click', (e) => {
        createHeartBurst(e.clientX, e.clientY);
        startFireworks();
        transition(sections.s1, sections.s2, () => {
            initCalendarCards();
        });
    });

    if (btnToGallery) btnToGallery.addEventListener('click', (e) => {
        createHeartBurst(e.clientX, e.clientY);
        transition(sections.s2, sections.s3);
    });

    if (btnToReasons) btnToReasons.addEventListener('click', (e) => {
        createHeartBurst(e.clientX, e.clientY);
        transition(sections.s3, sections.s4, () => {
            initSequentialReasons();
        });
    });

    if (btnToWish) btnToWish.addEventListener('click', (e) => {
        createHeartBurst(e.clientX, e.clientY);
        transition(sections.s4, sections.s5);
    });

    if (btnToFinal) btnToFinal.addEventListener('click', (e) => {
        createHeartBurst(e.clientX, e.clientY);
        transition(sections.s5, sections.s6, () => {
            startFireworks();
        });
    });

    // Memory Board Interactive Scatter (Optional: can add JS positioning here if needed)
    const memoryBoard = document.getElementById('memory-board');
    if (memoryBoard) {
        const items = memoryBoard.querySelectorAll('.polaroid');
        items.forEach(item => {
            // Slight random variation to rotation and position for 'scatter' effect
            const r = (Math.random() * 10 - 5).toFixed(2);
            const x = (Math.random() * 20 - 10).toFixed(2);
            const y = (Math.random() * 20 - 10).toFixed(2);
            item.style.setProperty('--rotation', `${r}deg`);
            item.style.setProperty('--x', `${x}px`);
            item.style.setProperty('--y', `${y}px`);
        });
    }

    function updateLoveCounter() {
        const startDate = new Date('2026-03-03T00:00:00');
        const counterEl = document.getElementById('love-counter');
        if (!counterEl) return;
        setInterval(() => {
            const now = new Date();
            const diff = now - startDate;
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((diff / (1000 * 60)) % 60);
            const seconds = Math.floor((diff / 1000) % 60);
            counterEl.innerHTML = `${days} days ${hours}h ${minutes}m ${seconds}s`;
        }, 1000);
    }
    updateLoveCounter();

    const btnTestLove = document.getElementById('btn-test-love');
    const loveMeterFill = document.getElementById('love-meter-fill');
    const loveMeterStatus = document.getElementById('love-meter-status');

    if (btnTestLove) {
        btnTestLove.addEventListener('click', () => {
            loveMeterFill.style.width = '100%';
            loveMeterStatus.innerText = "Analyzing aura...";
            const interval = setInterval(() => {
                if (parseInt(loveMeterFill.style.width) >= 100) clearInterval(interval);
            }, 100);
            setTimeout(() => { loveMeterStatus.innerText = "Scanning heartbeat..."; }, 600);
            setTimeout(() => { loveMeterStatus.innerText = "Calculating obsession levels..."; }, 1200);
            setTimeout(() => {
                loveMeterStatus.innerText = "100% - Obsessed & Infinite Love! ❤️";
                createConfetti();
                createHeartBurst(window.innerWidth / 2, window.innerHeight / 2);
            }, 2000);
        });
    }

    function createBubble() {
        const bar = document.querySelector('.love-meter-bar');
        if (!bar) return;
        const b = document.createElement('div');
        b.className = 'bubble';
        b.style.left = Math.random() * 100 + '%';
        b.style.bottom = '0';
        bar.appendChild(b);
        setTimeout(() => b.remove(), 1000);
    }

    let fireworksActive = false;
    function startFireworks() {
        if (fireworksActive) return;
        fireworksActive = true;
        const canvas = document.getElementById('fireworks-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        const colors = ['#f04299', '#ffb3e6', '#ffd700', '#28ca42', '#87ceeb'];

        function createParticle(x, y, isHeart = false) {
            const count = isHeart ? 50 : 30;
            for (let i = 0; i < count; i++) {
                const angle = isHeart ? getHeartAngle(i, count) : Math.random() * Math.PI * 2;
                const speed = isHeart ? Math.random() * 3 + 2 : Math.random() * 5 + 2;
                particles.push({
                    x, y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    alpha: 1,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    size: Math.random() * 3 + 1
                });
            }
        }

        function getHeartAngle(i, total) {
            const t = (i / total) * Math.PI * 2;
            const x = 16 * Math.pow(Math.sin(t), 3);
            const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
            return Math.atan2(y, x);
        }

        function animate() {
            if (!fireworksActive) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.05; // gravity
                p.alpha -= 0.01;
                
                if (p.alpha <= 0) {
                    particles.splice(i, 1);
                } else {
                    ctx.globalAlpha = p.alpha;
                    ctx.fillStyle = p.color;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
            requestAnimationFrame(animate);
        }

        const interval = setInterval(() => {
            createParticle(Math.random() * canvas.width, Math.random() * canvas.height * 0.7, Math.random() > 0.5);
        }, 600);
        
        animate();

        setTimeout(() => {
            clearInterval(interval);
            setTimeout(() => { fireworksActive = false; ctx.clearRect(0, 0, canvas.width, canvas.height); }, 3000);
        }, 10000);
    }

    function createConfetti() {
        const emojis = ['❤️', '✨', '🌸', '💖', '💌'];
        for (let i = 0; i < 30; i++) {
            const c = document.createElement('div');
            c.className = 'confetti';
            c.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
            c.style.left = Math.random() * 100 + 'vw';
            c.style.top = '-10px';
            c.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
            document.body.appendChild(c);
            setTimeout(() => c.remove(), 5000);
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('starry-night');
            const isNight = document.body.classList.contains('starry-night');
            themeToggle.innerHTML = isNight ? '☀ Day Mode' : '🌙 Night Mode';
            createHeartBurst(window.innerWidth / 2, window.innerHeight / 2);
            
            const nightHint = document.getElementById('night-mode-hint');
            if (nightHint) nightHint.style.opacity = '0';
            setTimeout(() => { if (nightHint) nightHint.style.display = 'none'; }, 500);
        });
    }

    window.userWantsBgMusic = true;
    window.playlistTrackActive = false;

    function setMusicToggleState(active) {
        if (!musicToggle) return;
        musicToggle.classList.toggle('playing', active);
        const icon = musicToggle.querySelector('span');
        if (icon) icon.innerText = active ? '🎵' : '🔇';
    }

    function tryStartBgMusic() {
        if (!bgMusic || !window.userWantsBgMusic || window.playlistTrackActive) {
            setMusicToggleState(false);
            return;
        }
        bgMusic.volume = 0.45;
        bgMusic.muted = false;
        bgMusic.play().then(() => {
            setMusicToggleState(true);
        }).catch(() => {
            setMusicToggleState(false);
        });
    }

    window.pauseBgMusicForPlaylist = function pauseBgMusicForPlaylist() {
        if (!bgMusic) return;
        window.playlistTrackActive = true;
        bgMusic.muted = true;
        setMusicToggleState(false);
    };

    window.resumeBgMusicAfterPlaylist = function resumeBgMusicAfterPlaylist() {
        window.playlistTrackActive = false;
        tryStartBgMusic();
    };

    tryStartBgMusic();
    const interactionEvents = ['click', 'keydown', 'touchstart'];
    interactionEvents.forEach((evt) => {
        document.addEventListener(evt, () => tryStartBgMusic(), { once: true });
    });

    if (musicToggle && bgMusic) {
        musicToggle.addEventListener('click', () => {
            if (window.userWantsBgMusic) {
                window.userWantsBgMusic = false;
                bgMusic.pause();
                bgMusic.muted = false;
                setMusicToggleState(false);
            } else {
                window.userWantsBgMusic = true;
                tryStartBgMusic();
            }
        });
    }
    songAudios.forEach((audio) => {
        audio.addEventListener('play', () => {
            if (window.pauseBgMusicForPlaylist) window.pauseBgMusicForPlaylist();
        });
        audio.addEventListener('pause', () => {
            if (audio === currentAudio && audio.currentTime > 0 && audio.currentTime < audio.duration) {
                currentAudio = null;
                if (window.resumeBgMusicAfterPlaylist) window.resumeBgMusicAfterPlaylist();
            }
        });
        audio.addEventListener('ended', () => {
            if (audio === currentAudio) currentAudio = null;
            if (window.resumeBgMusicAfterPlaylist) window.resumeBgMusicAfterPlaylist();
        });
    });

    let sealClicks = 0;
    if (heartSeal) {
        heartSeal.addEventListener('click', (e) => {
            e.stopPropagation();
            sealClicks++;
            if (sealClicks === 5) {
                document.getElementById('secret-mission-container').style.display = 'flex';
                createHeartBurst(window.innerWidth / 2, window.innerHeight / 2);
                sealClicks = 0;
            } else { createHeartBurst(e.clientX, e.clientY); }
        });
    }
    const lightbox = document.getElementById('lightbox');
    const lightboxContainer = document.getElementById('lightbox-media-container');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.querySelector('.lightbox-close');
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const video = item.querySelector('video');
            const text = item.querySelector('.polaroid-caption')?.innerText || "";

            lightboxContainer.innerHTML = "";

            if (img) {
                const clone = img.cloneNode(true);
                lightboxContainer.appendChild(clone);
            } else if (video) {
                const clone = video.cloneNode(true);
                clone.controls = true;
                clone.autoplay = true;
                lightboxContainer.appendChild(clone);
            }

            lightboxCaption.innerText = text;
            lightbox.classList.add('active');
            lightbox.style.display = 'flex';
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        setTimeout(() => {
            lightbox.style.display = 'none';
            lightboxContainer.innerHTML = "";
        }, 400);
    };

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightbox) lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Magnetic Buttons
    const magneticBtns = document.querySelectorAll('.cute-button, .player-btn');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.05)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
});

let currentAudio = null;
let currentPlaylistIndex = 0;
const playlist = [
    { id: 'song1', title: 'Dil Cheeze Tujhe Dedi', desc: 'Just for you', art: 'assets/music1.jpg' },
    { id: 'song2', title: 'If the world was ending', desc: "I'd want to be next to you", art: 'assets/music2.jpg' },
    { id: 'song3', title: 'Perfect', desc: 'To the girl of my dreams', art: 'assets/music3.jpg' }
];

function playSong(id, title, desc, art) {
    const audio = document.getElementById(id);
    const card = document.querySelector('.now-playing-card');
    const bg = document.getElementById('playing-bg');
    const artImg = document.getElementById('current-album-art');
    const titleEl = document.getElementById('current-song-title');
    const descEl = document.getElementById('current-song-desc');
    const masterBtn = document.getElementById('master-play-btn');

    if (currentAudio && currentAudio !== audio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        document.querySelectorAll('.song-status').forEach(s => s.textContent = '▶');
        document.querySelectorAll('.song-row').forEach(r => r.classList.remove('active'));
    }

    if (audio.paused) {
        if (window.pauseBgMusicForPlaylist) window.pauseBgMusicForPlaylist();
        audio.play().catch(() => { });
        masterBtn.textContent = '⏸';
        document.getElementById('status-' + id).textContent = '⏸';
        document.getElementById('status-' + id).parentElement.classList.add('active');
        card.classList.add('playing');
        
        // Update UI
        if (title) titleEl.textContent = title;
        if (desc) descEl.textContent = desc;
        if (art) {
            artImg.src = art;
            bg.style.backgroundImage = `url(${art})`;
        }
        
        currentAudio = audio;
        currentPlaylistIndex = playlist.findIndex(p => p.id === id);
        
        // Progress Listener
        audio.ontimeupdate = () => {
            const pct = (audio.currentTime / audio.duration) * 100;
            document.getElementById('music-progress').style.width = pct + '%';
        };
    } else {
        audio.pause();
        masterBtn.textContent = '▶';
        document.getElementById('status-' + id).textContent = '▶';
        card.classList.remove('playing');
        if (currentAudio === audio) currentAudio = null;
        if (window.resumeBgMusicAfterPlaylist) window.resumeBgMusicAfterPlaylist();
    }
}

function togglePlayMaster() {
    if (!currentAudio) {
        const first = playlist[0];
        playSong(first.id, first.title, first.desc, first.art);
    } else {
        const id = playlist[currentPlaylistIndex].id;
        const p = playlist[currentPlaylistIndex];
        playSong(id, p.title, p.desc, p.art);
    }
}

function nextSong() {
    currentPlaylistIndex = (currentPlaylistIndex + 1) % playlist.length;
    const p = playlist[currentPlaylistIndex];
    playSong(p.id, p.title, p.desc, p.art);
}

function prevSong() {
    currentPlaylistIndex = (currentPlaylistIndex - 1 + playlist.length) % playlist.length;
    const p = playlist[currentPlaylistIndex];
    playSong(p.id, p.title, p.desc, p.art);
}
