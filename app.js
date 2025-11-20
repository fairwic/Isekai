document.addEventListener('DOMContentLoaded', () => {
    const loginScreen = document.getElementById('login-screen');
    const dashboardScreen = document.getElementById('dashboard-screen');
    const linkStartBtn = document.getElementById('link-start-btn');
    const loadingText = document.querySelector('.loading-text');
    const navItems = document.querySelectorAll('.nav-item');

    // Link Start Sequence
    linkStartBtn.addEventListener('click', () => {
        // 1. Show loading text
        loadingText.classList.remove('hidden');
        linkStartBtn.style.opacity = '0.5';
        linkStartBtn.style.pointerEvents = 'none';

        // 2. Simulate loading delay
        setTimeout(() => {
            // 3. Transition to dashboard
            loginScreen.style.opacity = '0';

            setTimeout(() => {
                loginScreen.classList.add('hidden');
                loginScreen.classList.remove('active');

                dashboardScreen.classList.remove('hidden');
                // Trigger reflow
                void dashboardScreen.offsetWidth;
                dashboardScreen.style.opacity = '1';
                dashboardScreen.classList.add('active');
            }, 500);

        }, 2000);
    });

    // Navigation Logic
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active class to clicked
            item.classList.add('active');

            const target = item.getAttribute('data-target');
            const viewId = `view-${target}`;

            // Hide all views
            document.querySelectorAll('.view-section').forEach(view => {
                view.classList.remove('active');
                view.classList.add('hidden');

                // Special handling for resonance to reset flex display if needed, 
                // but CSS class toggling should handle it if we use !important or specific selectors.
                // Actually, our CSS uses .view-section.active { display: block; } 
                // and #view-resonance { display: flex; }
                // We might need to be careful. 
                // Let's rely on CSS specificity. #view-resonance overrides .view-section.
                // But .view-section.hidden { display: none; } should win if it's defined later or more specific?
                // In my CSS, #view-resonance.hidden { display: none; } is defined.
            });

            // Show target view
            const targetView = document.getElementById(viewId);
            if (targetView) {
                targetView.classList.remove('hidden');
                targetView.classList.add('active');
            }
        });
    });

    // Chat Logic
    const chatView = document.getElementById('view-chat');
    const chatMessages = document.getElementById('chat-messages');
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');
    const diceBtn = document.getElementById('dice-btn');
    const closeChatBtn = document.querySelector('.close-chat-btn');
    const driftBottleBtn = document.querySelector('.drift-bottle-btn');

    // Open Chat (Simulate finding a match)
    if (driftBottleBtn) {
        driftBottleBtn.addEventListener('click', () => {
            // Simulate searching...
            const originalText = driftBottleBtn.querySelector('span').innerText;
            driftBottleBtn.querySelector('span').innerText = "SEARCHING...";

            setTimeout(() => {
                driftBottleBtn.querySelector('span').innerText = originalText;
                // Switch to chat view
                document.querySelectorAll('.view-section').forEach(v => {
                    v.classList.remove('active');
                    v.classList.add('hidden');
                });
                chatView.classList.remove('hidden');
                chatView.classList.add('active');
            }, 1500);
        });
    }

    // Close Chat
    if (closeChatBtn) {
        closeChatBtn.addEventListener('click', () => {
            chatView.classList.remove('active');
            chatView.classList.add('hidden');
            // Return to Resonance view
            const resonanceView = document.getElementById('view-resonance');
            resonanceView.classList.remove('hidden');
            resonanceView.classList.add('active');
        });
    }

    // Chat Functionality
    // const chatInput = document.getElementById('chat-input'); // Already defined above
    // const sendBtn = document.getElementById('send-btn'); // Already defined above
    // const chatMessages = document.getElementById('chat-messages'); // Already defined above

    function addMessage(text, sender, type = 'left') {
        const msgDiv = document.createElement('div');
        let innerHTML = '';
        if (sender) {
            innerHTML += `<span class="msg-sender">${sender}</span>`;
        }
        innerHTML += `<div class="msg-content">${htmlContent}</div>`;

        msgDiv.innerHTML = innerHTML;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Glitch Effect Randomizer for Title
    const glitchTitle = document.querySelector('.glitch');
    setInterval(() => {
        if (Math.random() > 0.95) {
            glitchTitle.style.textShadow = `
                ${Math.random() * 10 - 5}px ${Math.random() * 10 - 5}px var(--neon-purple),
                ${Math.random() * 10 - 5}px ${Math.random() * 10 - 5}px var(--neon-cyan)
            `;
            setTimeout(() => {
                glitchTitle.style.textShadow = '2px 2px var(--neon-purple), -2px -2px var(--neon-cyan)';
            }, 100);
        }
    }, 50);

    // Profile Navigation
    const userStatus = document.querySelector('.user-status');
    const profileView = document.getElementById('view-profile');

    if (userStatus) {
        userStatus.style.cursor = 'pointer';
        userStatus.addEventListener('click', () => {
            // Hide all views
            document.querySelectorAll('.view-section').forEach(v => {
                v.classList.remove('active');
                v.classList.add('hidden');
            });
            // Deactivate nav items
            navItems.forEach(nav => nav.classList.remove('active'));

            // Show Profile
            profileView.classList.remove('hidden');
            profileView.classList.add('active');
        });
    }

    // LBS Navigation
    const lbsBtn = document.querySelector('.lbs-btn');
    const lbsView = document.getElementById('view-lbs');

    if (lbsBtn) {
        lbsBtn.addEventListener('click', () => {
            // Hide all views
            document.querySelectorAll('.view-section').forEach(v => {
                v.classList.remove('active');
                v.classList.add('hidden');
            });
            // Deactivate nav items
            navItems.forEach(nav => nav.classList.remove('active'));

            // Show LBS
            lbsView.classList.remove('hidden');
            lbsView.classList.add('active');
        });
    }
});
