
        // Create ripple effect on touch/click
        function createRipple(event, element) {
            const circle = document.createElement('span');
            const diameter = Math.max(element.clientWidth, element.clientHeight);
            const radius = diameter / 2;
            
            const rect = element.getBoundingClientRect();
            circle.style.width = circle.style.height = `${diameter}px`;
            circle.style.left = `${event.clientX - rect.left - radius}px`;
            circle.style.top = `${event.clientY - rect.top - radius}px`;
            circle.classList.add('ripple');
            
            const ripple = element.getElementsByClassName('ripple')[0];
            if (ripple) {
                ripple.remove();
            }
            
            element.appendChild(circle);
        }

        // Individual candle toggle function
        function toggleCandle(candleWrapper, action) {
            const candle = candleWrapper.querySelector('.candle');
            const flame = candle.querySelector('.flame');
            const glow = candle.querySelector('.candle-glow');
            const sparks = candle.querySelector('.sparks');
            const controls = candleWrapper.querySelector('.candle-controls');
            const buttons = controls.querySelectorAll('.candle-btn');
            
            if (action === 'light') {
                lightSingleCandle(candle, flame, glow, sparks);
                buttons[0].classList.add('lit');
                buttons[1].classList.remove('lit');
            } else if (action === 'extinguish') {
                extinguishSingleCandle(candle, flame, glow);
                buttons[1].classList.add('lit');
                buttons[0].classList.remove('lit');
            }
        }

        // Light individual candle
        function lightCandle(candleElement, event) {
            const flame = candleElement.querySelector('.flame');
            const glow = candleElement.querySelector('.candle-glow');
            const sparks = candleElement.querySelector('.sparks');
            
            lightSingleCandle(candleElement, flame, glow, sparks);
            
            // Update button states
            const wrapper = candleElement.parentElement;
            const buttons = wrapper.querySelectorAll('.candle-btn');
            buttons[0].classList.add('lit');
            buttons[1].classList.remove('lit');
        }

        function lightSingleCandle(candleElement, flame, glow, sparks) {
            // Add lit class to flame and glow
            flame.classList.add('lit');
            glow.classList.add('active');
            
            // Create sparks effect
            createSparks(sparks);
            
            // Create floating hearts
            createFloatingHeart();
            
            // Add a gentle shake to the candle
            candleElement.style.animation = 'gentleShake 0.6s ease-in-out';
            setTimeout(() => {
                candleElement.style.animation = '';
            }, 600);
            
            // Play lighting sound effect (visual feedback)
            candleElement.style.transform = 'scale(1.15)';
            setTimeout(() => {
                candleElement.style.transform = '';
            }, 300);

            // Create screen flash effect
            createScreenFlash();
        }

        function extinguishSingleCandle(candleElement, flame, glow) {
            // Add wind effect before extinguishing
            flame.classList.add('extinguishing');
            
            setTimeout(() => {
                flame.classList.remove('lit', 'extinguishing');
                glow.classList.remove('active');
                
                // Gentle puff animation
                candleElement.style.animation = 'gentleShake 0.3s ease-in-out';
                setTimeout(() => {
                    candleElement.style.animation = '';
                }, 300);
            }, 500);
        }

        // Light all candles with sequence
        function lightAllCandles() {
            const candleWrappers = document.querySelectorAll('.candle-wrapper');
            let litCount = 0;
            
            candleWrappers.forEach((wrapper, index) => {
                setTimeout(() => {
                    const candle = wrapper.querySelector('.candle');
                    const flame = candle.querySelector('.flame');
                    const glow = candle.querySelector('.candle-glow');
                    const sparks = candle.querySelector('.sparks');
                    const buttons = wrapper.querySelectorAll('.candle-btn');
                    
                    lightSingleCandle(candle, flame, glow, sparks);
                    buttons[0].classList.add('lit');
                    buttons[1].classList.remove('lit');
                    
                    litCount++;
                    
                    // Show success message when all are lit
                    if (litCount === candleWrappers.length) {
                        showSuccessMessage("All candles are lit! ✨ Thank you for honoring our teachers! 🙏");
                    }
                    
                }, index * 600); // Stagger the lighting
            });
            
            // Create multiple floating hearts
            setTimeout(() => {
                for (let i = 0; i < 15; i++) {
                    setTimeout(createFloatingHeart, i * 150);
                }
            }, 3000);
            
            // Add screen glow effect
            document.body.style.boxShadow = 'inset 0 0 150px rgba(255, 235, 59, 0.2)';
            setTimeout(() => {
                document.body.style.boxShadow = '';
            }, 5000);
        }

        // Extinguish all candles
        function extinguishAllCandles() {
            const candleWrappers = document.querySelectorAll('.candle-wrapper');
            
            candleWrappers.forEach((wrapper, index) => {
                setTimeout(() => {
                    const candle = wrapper.querySelector('.candle');
                    const flame = candle.querySelector('.flame');
                    const glow = candle.querySelector('.candle-glow');
                    const buttons = wrapper.querySelectorAll('.candle-btn');
                    
                    extinguishSingleCandle(candle, flame, glow);
                    buttons[1].classList.add('lit');
                    buttons[0].classList.remove('lit');
                    
                }, index * 300);
            });

            // Show gentle message
            setTimeout(() => {
                showSuccessMessage("Sweet dreams! 🌙 The light of knowledge burns eternal ⭐");
            }, 2000);
        }

        // Show success message
        function showSuccessMessage(message) {
            const successMsg = document.createElement('div');
            successMsg.className = 'success-message';
            successMsg.textContent = message;
            document.body.appendChild(successMsg);
            
            setTimeout(() => {
                successMsg.remove();
            }, 3000);
        }

        // Create screen flash effect
        function createScreenFlash() {
            const flash = document.createElement('div');
            flash.className = 'screen-flash';
            document.body.appendChild(flash);
            
            setTimeout(() => {
                flash.remove();
            }, 500);
        }

        // Create sparks effect
        function createSparks(container) {
            for (let i = 0; i < 12; i++) {
                const spark = document.createElement('div');
                spark.className = 'spark';
                
                const angle = (Math.PI * 2 * i) / 12;
                const distance = 30 + Math.random() * 25;
                const x = Math.cos(angle) * distance;
                const y = Math.sin(angle) * distance;
                
                spark.style.left = x + 'px';
                spark.style.top = y + 'px';
                spark.style.animationDelay = Math.random() * 0.8 + 's';
                
                container.appendChild(spark);
                
                setTimeout(() => {
                    spark.remove();
                }, 2000);
            }
        }

        function createFloatingHeart() {
            const hearts = ['❤️', '💖', '💕', '🧡', '💛'];
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.top = window.innerHeight + 'px';
            heart.style.fontSize = (Math.random() * 1.5 + 1.5) + 'rem';
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 4000);
        }

        // Enhanced particle system
        function createParticle() {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            const size = Math.random() * 8 + 3;
            const colors = ['#ff6b6b', '#ffd93d', '#6bcf7f', '#4ecdc4', '#45b7d1', '#ff9a9e', '#feca57'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.backgroundColor = color;
            particle.style.left = Math.random() * window.innerWidth + 'px';
            particle.style.animationDuration = (Math.random() * 4 + 3) + 's';
            particle.style.animationDelay = Math.random() * 2 + 's';
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 8000);
        }

        // Create magic orbs
        function createMagicOrb() {
            const orb = document.createElement('div');
            orb.className = 'magic-orb';
            orb.style.left = Math.random() * window.innerWidth + 'px';
            orb.style.animationDuration = (Math.random() * 4 + 6) + 's';
            orb.style.animationDelay = Math.random() * 3 + 's';
            
            document.body.appendChild(orb);
            
            setTimeout(() => {
                orb.remove();
            }, 10000);
        }

        // Create particles and orbs continuously
        setInterval(createParticle, 1200);
        setInterval(createMagicOrb, 2000);

        // Enhanced touch feedback for mobile
        document.addEventListener('touchstart', function(e) {
            const element = e.target.closest('.card, .light-button, .extinguish-button, .candle, .candle-btn');
            if (element) {
                element.style.transform = element.classList.contains('card') ? 'scale(0.98)' : 'scale(0.95)';
                
                // Add haptic-like visual feedback
                element.style.filter = 'brightness(1.1)';
            }
        });

        document.addEventListener('touchend', function(e) {
            const element = e.target.closest('.card, .light-button, .extinguish-button, .candle, .candle-btn');
            if (element) {
                element.style.transform = '';
                element.style.filter = '';
            }
        });

        // Auto-generate some initial particles and orbs
        setTimeout(() => {
            for (let i = 0; i < 5; i++) {
                setTimeout(createParticle, i * 400);
                setTimeout(createMagicOrb, i * 600);
            }
        }, 1000);

        // Welcome animation
        window.addEventListener('load', () => {
            setTimeout(() => {
                createFloatingHeart();
                for (let i = 0; i < 3; i++) {
                    setTimeout(createParticle, i * 500);
                }
            }, 2000);
        });

        // Keyboard shortcuts for accessibility
        document.addEventListener('keydown', function(e) {
            if (e.code === 'Space') {
                e.preventDefault();
                lightAllCandles();
            } else if (e.code === 'Escape') {
                extinguishAllCandles();
            }
        });

        // Screen size optimization
        function optimizeForScreen() {
            const vh = window.innerHeight * 0.01;
            document.documentElement.style.setProperty('--vh', `${vh}px`);
        }

        window.addEventListener('resize', optimizeForScreen);
        optimizeForScreen();
  