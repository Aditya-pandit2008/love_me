document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // Custom Cursor & Global Interactions
    // ----------------------------------------------------
    const cursor = document.getElementById('custom-cursor');
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    document.addEventListener('click', (e) => {
        createHeartParticles(e.clientX, e.clientY);
    });

    function createHeartParticles(x, y, count = 5) {
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            particle.innerHTML = '❤️';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';

            const tx = (Math.random() - 0.5) * 200 + 'px';
            const ty = (Math.random() - 0.5) * 200 + 'px';
            particle.style.setProperty('--tx', tx);
            particle.style.setProperty('--ty', ty);

            document.body.appendChild(particle);
            setTimeout(() => {
                particle.remove();
            }, 1000);
        }
    }

    // ----------------------------------------------------
    // Audio Control
    // ----------------------------------------------------
    const bgMusic = document.getElementById('bg-music');
    const muteBtn = document.getElementById('mute-btn');
    let isPlaying = false;

    muteBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            muteBtn.innerHTML = '🎵 Play Music';
        } else {
            bgMusic.play();
            muteBtn.innerHTML = '🔇 Mute Music';
        }
        isPlaying = !isPlaying;
    });

    // ----------------------------------------------------
    // Background Elements & Random Messages
    // ----------------------------------------------------
    const catImages = ['image.png', 'image1.png', 'image2.png', 'image3.png', 'image4.png'];
    const randomMessages = [
        "If my heart had a favorite place, it would always be beside you 🌹",
        "One smile from you—and the whole world feels softer.",
        "I keep finding little reasons to think about you 💭",
        "You turned ordinary moments into my favorite memories.",
        "No matter the day, you are always my best feeling. ❤️"
    ];
    const floatingContainer = document.getElementById('floating-messages-container');

    setInterval(() => {
        if (Math.random() > 0.5) {
            const msg = document.createElement('div');
            msg.classList.add('floating-msg');
            msg.innerHTML = randomMessages[Math.floor(Math.random() * randomMessages.length)];
            msg.style.left = Math.random() * 80 + 'vw';
            floatingContainer.appendChild(msg);
            setTimeout(() => msg.remove(), 4000);
        }
    }, 5000);

    // ----------------------------------------------------
    // Flow Control
    // ----------------------------------------------------
    const sections = {
        hero: document.getElementById('hero'),
        story: document.getElementById('story'),
        madness: document.getElementById('madness'),
        gallery: document.getElementById('gallery'),
        bubbles: document.getElementById('bubbles'),
        calculator: document.getElementById('calculator'),
        scratch: document.getElementById('scratch'),
        loading: document.getElementById('loading-screen'),
        countdown: document.getElementById('countdown'),
        confession: document.getElementById('confession'),
        proposal: document.getElementById('proposal'),
        celebration: document.getElementById('celebration')
    };

    function showSection(id) {
        Object.values(sections).forEach(sec => sec.classList.add('hidden'));
        sections[id].classList.remove('hidden');

        const progressMap = {
            hero: 8, story: 18, madness: 30, gallery: 42, bubbles: 54,
            calculator: 66, scratch: 76, loading: 84, countdown: 90,
            confession: 96, proposal: 100, celebration: 100
        };
        const progress = document.getElementById('love-progress-fill');
        if (progress) progress.style.width = (progressMap[id] || 8) + '%';

        sections[id].scrollIntoView({ behavior: 'smooth' });
    }

    // ----------------------------------------------------
    // 1. Hero Section
    // ----------------------------------------------------
    const heroBtn = document.getElementById('hero-btn');
    heroBtn.addEventListener('click', (e) => {
        createHeartParticles(e.clientX, e.clientY, 50);
        if (!isPlaying) {
            bgMusic.play().catch(e => console.log(e));
            muteBtn.innerHTML = '🔇 Mute Music';
            isPlaying = true;
        }
        setTimeout(() => {
            showSection('story');
            startStory();
        }, 800);
    });

    // ----------------------------------------------------
    // 2. Story Section
    // ----------------------------------------------------
    const storyMessages = [
        "There is a secret I wanted to tell you very carefully...",
        "Before you, life felt beautiful—but never this magical.",
        "Now even a simple notification makes my heart hurry.",
        "I catch myself smiling whenever I remember you.",
        "Sometimes I wonder how someone can feel this precious.",
        "And then I realize... it's not a wonder. It's you.",
        "This may be silly, but my happiest thoughts always begin with your name.",
        "So here is the truth: you are the person I love with my whole heart."
    ];
    let storyIndex = 0;
    const storyText = document.getElementById('story-text');
    const storyCat = document.getElementById('story-cat');
    const nextStoryBtn = document.getElementById('next-story-btn');

    function startStory() {
        storyIndex = 0;
        showStoryMessage();
    }

    function typeWriter(text, element, speed = 50, callback) {
        element.innerHTML = '';
        let i = 0;
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else if (callback) {
                callback();
            }
        }
        type();
    }

    function showStoryMessage() {
        nextStoryBtn.classList.add('hidden');
        storyCat.classList.add('hidden');
        typeWriter(storyMessages[storyIndex], storyText, 50, () => {
            storyCat.src = catImages[storyIndex % catImages.length];
            storyCat.classList.remove('hidden');
            nextStoryBtn.classList.remove('hidden');
        });
    }

    nextStoryBtn.addEventListener('click', () => {
        storyIndex++;
        if (storyIndex < storyMessages.length) {
            showStoryMessage();
        } else {
            showSection('madness');
            startMadness();
        }
    });

    // ----------------------------------------------------
    // 3. Madness Meter
    // ----------------------------------------------------
    function startMadness() {
        const fill = document.getElementById('meter-fill');
        const text = document.getElementById('meter-text');
        let current = 0;
        const target = 1000;
        const interval = setInterval(() => {
            current += 5;
            if (current > target) current = target;
            fill.style.width = Math.min(current, 100) + '%';

            if (current < 100) text.innerHTML = current + '% - Normal Human';
            else if (current < 300) text.innerHTML = current + '% - Interested';
            else if (current < 600) text.innerHTML = current + '% - Thinking About You';
            else if (current < 900) text.innerHTML = current + '% - Hopeless';
            else if (current < 1000) text.innerHTML = current + '% - Certified Crazy';
            else text.innerHTML = current + '% - Madly In Love ❤️';

            if (current === target) {
                clearInterval(interval);
                setTimeout(() => {
                    showSection('gallery');
                    // Add dynamic Next button to gallery
                    const gNext = document.createElement('button');
                    gNext.innerHTML = 'Continue Journey ➔';
                    gNext.className = 'glass-btn pulse';
                    gNext.style.marginTop = '40px';
                    gNext.onclick = () => { showSection('bubbles'); initBubbles(); };
                    sections.gallery.appendChild(gNext);
                }, 2000);
            }
        }, 30);
    }

    // ----------------------------------------------------
    // 5. Love Calculator
    // ----------------------------------------------------
    const calcBtn = document.getElementById('calc-btn');
    const calcResult = document.getElementById('calc-result');
    const calcPercentage = document.getElementById('calc-percentage');
    const calcMessage = document.getElementById('calc-message');

    calcBtn.addEventListener('click', () => {
        const myName = document.getElementById('my-name').value;
        const herName = document.getElementById('her-name').value;
        if (!herName) {
            alert('Please enter your name!');
            return;
        }

        calcBtn.classList.add('hidden');
        calcResult.classList.remove('hidden');

        let p = 0;
        const targetP = 9999;
        const interval = setInterval(() => {
            p += Math.floor(Math.random() * 100) + 50;
            if (p > targetP) p = targetP;
            calcPercentage.innerHTML = p + '%';
            if (p === targetP) {
                clearInterval(interval);
                calcMessage.innerHTML = "Science has officially surrendered.";
                setTimeout(() => {
                    showSection('scratch');
                    initScratchCard();
                }, 2500);
            }
        }, 20);
    });

    // ----------------------------------------------------
    // Fake Loading Screen
    // ----------------------------------------------------
    function startLoading() {
        const loadText = document.getElementById('loading-text');
        const msgs = [
            "Counting every reason...",
            "Asking Cupid for permission 💌",
            "Finding the perfect words...",
            "Confirming that you are truly precious...",
            "Secret unlocked ❤️"
        ];
        let idx = 0;
        const interval = setInterval(() => {
            idx++;
            if (idx < msgs.length) {
                loadText.innerHTML = msgs[idx];
            } else {
                clearInterval(interval);
                setTimeout(() => {
                    showSection('countdown');
                    startCountdown();
                }, 1500);
            }
        }, 1200);
    }

    // ----------------------------------------------------
    // 7. Countdown
    // ----------------------------------------------------
    let timerValue = 0;
    function startCountdown() {
        const timerEl = document.getElementById('timer');
        setInterval(() => {
            timerValue++;
            timerEl.innerHTML = timerValue;
        }, 1000);

        setTimeout(() => {
            showSection('confession');
            startConfession();
        }, 4000); // Wait 4s then go to confession
    }

    // ----------------------------------------------------
    // 8. Confession Section
    // ----------------------------------------------------
    function startConfession() {
        const t1 = document.getElementById('confession-text1');
        const t2 = document.getElementById('confession-text2');
        const t3 = document.getElementById('confession-text3');
        const clapCat = document.getElementById('clapping-cat');

        setTimeout(() => {
            t2.classList.remove('hidden');
        }, 2000);

        setTimeout(() => {
            t1.classList.add('hidden');
            t2.classList.add('hidden');
            t3.classList.remove('hidden');
            clapCat.classList.remove('hidden');
            createHeartParticles(window.innerWidth / 2, window.innerHeight / 2, 100);
            document.body.classList.add('dreamy-pink');
        }, 4000);

        setTimeout(() => {
            showSection('proposal');
        }, 8000);
    }

    // ----------------------------------------------------
    // 9. Final Proposal
    // ----------------------------------------------------
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const forceYesContainer = document.getElementById('force-yes-container');
    const yesInput = document.getElementById('yes-input');
    const submitYesBtn = document.getElementById('submit-yes-btn');
    let noAttempts = 0;

    function celebrate() {
        showSection('celebration');
        createHeartParticles(window.innerWidth / 2, window.innerHeight / 2, 200);
        document.body.classList.add('dreamy-pink');
        // Confetti effect
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                createHeartParticles(Math.random() * window.innerWidth, Math.random() * window.innerHeight, 5);
            }, i * 100);
        }
    }

    yesBtn.addEventListener('click', celebrate);

    noBtn.addEventListener('mouseover', moveNoButton);
    noBtn.addEventListener('touchstart', (e) => { e.preventDefault(); moveNoButton(); });
    noBtn.addEventListener('click', (e) => {
        // If she somehow clicks it
        const msg = document.createElement('div');
        msg.classList.add('floating-msg');
        msg.innerHTML = "Nice Try 😂";
        msg.style.left = e.clientX + 'px';
        msg.style.top = e.clientY + 'px';
        document.body.appendChild(msg);
        setTimeout(() => msg.remove(), 2000);
        moveNoButton();
    });

    function moveNoButton() {
        noAttempts++;

        if (window.innerWidth <= 768) {
            const buttons = noBtn.closest('.proposal-buttons');
            const rect = buttons.getBoundingClientRect();
            const maxX = Math.max(8, rect.width - noBtn.offsetWidth - 8);
            const x = Math.random() * maxX;
            const y = 8 + Math.random() * 80;

            noBtn.style.position = 'absolute';
            noBtn.style.left = x + 'px';
            noBtn.style.top = y + 'px';
            noBtn.style.right = 'auto';
            noBtn.style.transform = `rotate(${Math.random() * 12 - 6}deg) scale(.92)`;
        } else {
            const x = Math.random() * (window.innerWidth - 120);
            const y = Math.random() * (window.innerHeight - 120);
            const rotation = Math.random() * 360;
            const scale = Math.random() * 0.5 + 0.5;

            noBtn.style.position = 'fixed';
            noBtn.style.left = x + 'px';
            noBtn.style.top = y + 'px';
            noBtn.style.right = 'auto';
            noBtn.style.transform = `rotate(${rotation}deg) scale(${scale})`;
        }

        if (noAttempts >= 10) {
            noBtn.classList.add('hidden');
            forceYesContainer.classList.remove('hidden');
        }
    }

    submitYesBtn.addEventListener('click', () => {
        if (yesInput.value.trim().toUpperCase() === 'YES') {
            celebrate();
        } else {
            yesInput.classList.add('shake');
            yesInput.value = '';
            yesInput.placeholder = 'Incorrect answer 😼';
            setTimeout(() => yesInput.classList.remove('shake'), 500);
        }
    });

    // ----------------------------------------------------
    // Cat Rain Feature
    // ----------------------------------------------------
    const catRainBtn = document.getElementById('cat-rain-btn');
    catRainBtn.addEventListener('click', () => {
        for (let i = 0; i < 30; i++) {
            setTimeout(createFallingCat, i * 200);
        }
    });

    function createFallingCat() {
        const entity = document.createElement('img');
        entity.src = catImages[Math.floor(Math.random() * catImages.length)];
        entity.classList.add('falling-entity');
        entity.style.width = (Math.random() * 50 + 30) + 'px';
        entity.style.left = Math.random() * window.innerWidth + 'px';
        const duration = Math.random() * 3 + 2;
        entity.style.animationDuration = duration + 's';
        document.body.appendChild(entity);

        setTimeout(() => entity.remove(), duration * 1000);
    }

    // ----------------------------------------------------
    // Easter Eggs
    // ----------------------------------------------------
    let konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    document.addEventListener('keydown', (e) => {
        // Single Keys
        if (e.key.toLowerCase() === 'h') {
            createHeartParticles(window.innerWidth / 2, window.innerHeight / 2, 50);
        } else if (e.key.toLowerCase() === 'c') {
            for (let i = 0; i < 10; i++) setTimeout(createFallingCat, i * 100);
        } else if (e.key.toLowerCase() === 'l') {
            const msg = document.createElement('div');
            msg.classList.add('floating-msg');
            msg.innerHTML = "You are the CSS to my HTML ❤️";
            msg.style.left = '50vw';
            msg.style.top = '50vh';
            document.body.appendChild(msg);
            setTimeout(() => msg.remove(), 4000);
        }

        // Konami Code
        if (e.key === konamiCode[konamiIndex] || (konamiCode[konamiIndex].length === 1 && e.key.toLowerCase() === konamiCode[konamiIndex])) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                konamiIndex = 0;
                alert("Giant Cat Appears: She should definitely say YES.");
                createFallingCat(); // substitute for giant cat
            }
        } else {
            konamiIndex = 0;
        }
    });

    // Start background heart animations occasionally
    setInterval(() => {
        const heart = document.createElement('div');
        heart.innerHTML = '💖';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * window.innerWidth + 'px';
        heart.style.bottom = '-50px';
        heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
        heart.style.opacity = Math.random() * 0.5 + 0.2;
        heart.style.transition = 'transform 5s linear, opacity 5s linear';
        document.getElementById('bg-animations').appendChild(heart);

        setTimeout(() => {
            heart.style.transform = `translateY(-120vh) rotate(${Math.random() * 360}deg)`;
            heart.style.opacity = 0;
        }, 100);

        setTimeout(() => heart.remove(), 5100);
    }, 800);

    // ----------------------------------------------------
    // Premium 3D Tilt Effect for Glass Panels
    // ----------------------------------------------------
    const panels = document.querySelectorAll('.glass-panel');
    panels.forEach(panel => {
        panel.addEventListener('mousemove', (e) => {
            const rect = panel.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10; // Max rotation 10deg
            const rotateY = ((x - centerX) / centerX) * 10;

            panel.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        panel.addEventListener('mouseleave', () => {
            panel.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });

    // ----------------------------------------------------
    // Bubble Pop Logic
    // ----------------------------------------------------
    const bubbleContainer = document.getElementById('bubble-container');
    const reasonsList = document.getElementById('reasons-list');
    const nextBubbleBtn = document.getElementById('next-bubble-btn');
    const bubbleCountText = document.getElementById('bubble-count');
    const reasons = [
        "The way your presence makes me feel at home",
        "Your smile, which is impossible to forget",
        "The kindness that makes you so beautiful",
        "How safe and alive you make ordinary moments feel",
        "Simply because loving you feels completely natural"
    ];
    let bubblesLeft = 5;

    function initBubbles() {
        if (!bubbleContainer) return;
        bubbleContainer.innerHTML = '';
        reasonsList.innerHTML = '';
        bubblesLeft = 5;
        bubbleCountText.innerHTML = `Bubbles left: ${bubblesLeft}`;
        nextBubbleBtn.classList.add('hidden');

        for (let i = 0; i < 5; i++) {
            const b = document.createElement('div');
            b.classList.add('bubble');
            b.innerHTML = '🫧';
            b.style.left = (Math.random() * 80) + '%';
            b.style.top = (Math.random() * 60) + '%';
            b.style.animationDelay = (Math.random() * 2) + 's';

            b.addEventListener('click', () => {
                b.remove();
                createHeartParticles(b.getBoundingClientRect().left + 30, b.getBoundingClientRect().top + 30, 10);
                bubblesLeft--;
                bubbleCountText.innerHTML = `Bubbles left: ${bubblesLeft}`;

                const p = document.createElement('p');
                p.innerHTML = `❤️ ${reasons[i]}`;
                reasonsList.appendChild(p);

                if (bubblesLeft === 0) {
                    bubbleCountText.innerHTML = "You found all my reasons!";
                    nextBubbleBtn.classList.remove('hidden');
                }
            });
            bubbleContainer.appendChild(b);
        }
    }

    if (nextBubbleBtn) {
        nextBubbleBtn.addEventListener('click', () => {
            showSection('calculator');
        });
    }

    // ----------------------------------------------------
    // Scratch Card Logic
    // ----------------------------------------------------
    const canvas = document.getElementById('scratch-canvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    const nextScratchBtn = document.getElementById('next-scratch-btn');
    let isDrawing = false;

    function initScratchCard() {
        if (!canvas || !ctx) return;
        canvas.style.opacity = 1;
        canvas.style.pointerEvents = 'auto';
        nextScratchBtn.classList.add('hidden');
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = '#cccccc';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.font = '24px "Fredoka One"';
        ctx.fillStyle = '#888888';
        ctx.fillText('Scratch Here!', 70, 80);
    }

    function getMousePos(evt) {
        const rect = canvas.getBoundingClientRect();
        // Handle touch and mouse events
        let clientX = evt.clientX;
        let clientY = evt.clientY;
        if (evt.touches && evt.touches.length > 0) {
            clientX = evt.touches[0].clientX;
            clientY = evt.touches[0].clientY;
        }
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    }

    function scratch(evt) {
        if (!isDrawing) return;
        const pos = getMousePos(evt);
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 20, 0, Math.PI * 2);
        ctx.fill();
        checkScratchComplete();
    }

    if (canvas) {
        canvas.addEventListener('mousedown', (e) => { isDrawing = true; scratch(e); });
        canvas.addEventListener('mousemove', scratch);
        canvas.addEventListener('mouseup', () => isDrawing = false);
        canvas.addEventListener('mouseleave', () => isDrawing = false);

        canvas.addEventListener('touchstart', (e) => { isDrawing = true; scratch(e); });
        canvas.addEventListener('touchmove', (e) => { e.preventDefault(); scratch(e); });
        canvas.addEventListener('touchend', () => isDrawing = false);
    }

    function checkScratchComplete() {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const pixels = imageData.data;
        let transparentPixels = 0;
        for (let i = 3; i < pixels.length; i += 4) {
            if (pixels[i] === 0) transparentPixels++;
        }
        const totalPixels = pixels.length / 4;
        if (transparentPixels / totalPixels > 0.5) {
            canvas.style.opacity = 0;
            canvas.style.pointerEvents = 'none';
            setTimeout(() => {
                nextScratchBtn.classList.remove('hidden');
            }, 500);
        }
    }

    if (nextScratchBtn) {
        nextScratchBtn.addEventListener('click', () => {
            showSection('loading');
            startLoading();
        });
    }

    // ----------------------------------------------------
    // Continuous Mouse Trail
    // ----------------------------------------------------
    document.addEventListener('mousemove', (e) => {
        if (Math.random() > 0.85) {
            const trail = document.createElement('div');
            trail.classList.add('particle');
            trail.innerHTML = '✨';
            trail.style.left = e.clientX + 'px';
            trail.style.top = e.clientY + 'px';
            trail.style.setProperty('--tx', (Math.random() - 0.5) * 50 + 'px');
            trail.style.setProperty('--ty', (Math.random() - 0.5) * 50 + 'px');
            document.body.appendChild(trail);
            setTimeout(() => trail.remove(), 1000);
        }
    });

});
