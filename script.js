   const themeToggle = document.getElementById('themeToggle');
        const currentTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', currentTheme);
        themeToggle.textContent = currentTheme === 'dark' ? '☀️' : '🌙';

        themeToggle.addEventListener('click', () => {
            const nextTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', nextTheme);
            localStorage.setItem('theme', nextTheme);
            themeToggle.textContent = nextTheme === 'dark' ? '☀️' : '🌙';
        });

        const form = document.getElementById('contactForm');
        const feedback = document.getElementById('formFeedback');
        form.addEventListener('submit', event => {
            event.preventDefault();
            const name = form.name.value.trim();
            const email = form.email.value.trim();
            const message = form.message.value.trim();
            if (!name || !email || !message) {
                feedback.textContent = 'Bitte alle Felder ausfüllen.';
                feedback.style.color = '#d32f2f';
                return;
            }
            feedback.textContent = 'Danke! Deine Nachricht wurde gesendet.';
            feedback.style.color = '#2e7d32';
            form.reset();
        });