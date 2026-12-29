(() => {
    const dialog = document.querySelector('[data-game-dialog]');
    if (typeof dialog?.showModal !== 'function') return;

    const screen = dialog.querySelector('[data-game-screen]');
    const title = dialog.querySelector('[data-dialog-title]');
    const standalone = dialog.querySelector('[data-game-standalone]');
    const fullscreen = dialog.querySelector('[data-game-fullscreen]');
    let activeFrame;
    let opener;

    document.querySelector('.games').addEventListener('click', event => {
        const link = event.target.closest('[data-game-link]');
        if (!link) return;
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();

        opener = link;
        const gameName = link.dataset.gameLink;
        const url = new URL(link.href);
        standalone.href = url.href;
        url.searchParams.set('embed', '1');

        activeFrame = document.createElement('iframe');
        activeFrame.src = url.href;
        activeFrame.title = gameName;
        activeFrame.className = 'game-frame';
        activeFrame.allowFullscreen = true;
        title.textContent = gameName;
        fullscreen.hidden = !document.fullscreenEnabled;

        dialog.showModal();
        screen.append(activeFrame);
    });

    dialog.querySelector('[data-game-close]').addEventListener('click', () => dialog.close());
    fullscreen.addEventListener('click', () => {
        activeFrame?.requestFullscreen().catch(console.warn);
    });
    dialog.addEventListener('close', () => {
        if (dialog.open) return;
        activeFrame?.remove();
        activeFrame = undefined;
        opener?.focus();
    });
})();

(() => {
    const nav = document.querySelector('#nav');
    const toggle = document.querySelector('.toggle');
    const links = [...nav.querySelectorAll('a')];
    const sections = links.map(a => document.querySelector(a.hash));
    function menu(open) {
        toggle.setAttribute('aria-expanded', String(open));
        nav.classList.toggle('open', open);
    }
    toggle.onclick = () => {
        const open = !nav.classList.contains('open');
        menu(open);
        if (open) links[0].focus({ preventScroll:true });
    };
    document.addEventListener('click', e => {
        if (!toggle.contains(e.target)) menu(false);
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && nav.classList.contains('open')) {
            menu(false);
            toggle.focus();
        }
    });
    document.addEventListener('focusin', e => {
        if (!nav.contains(e.target) && e.target !== toggle) menu(false);
    });
    function update() {
        const max = document.documentElement.scrollHeight - innerHeight;
        document.querySelector('.top').style.setProperty('--progress', Math.min(100, scrollY * 100 / Math.max(max, 1)) + '%');
        const index = scrollY >= max - 1 ? links.length - 1 :
            sections.findLastIndex(section => section.getBoundingClientRect().top <= innerHeight * .35);
        links.forEach((a, i) => {
            if (i === index) a.setAttribute('aria-current', 'location');
            else a.removeAttribute('aria-current');
        });
    }
    addEventListener('scroll', update, { passive:true });
    new ResizeObserver(update).observe(document.body);
    update();

    const copy = document.querySelector('.email button');
    const email = document.querySelector('.email a');
    copy.onclick = async () => {
        try {
            await navigator.clipboard.writeText(email.textContent);
            copy.nextElementSibling.textContent = copy.dataset.success;
        } catch {
            getSelection().selectAllChildren(email);
            copy.nextElementSibling.textContent = copy.dataset.error;
        }
    };

    const speech = document.querySelector('.speech p');
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // Keep the full message in the layout and available to screen readers.
        const message = speech.textContent;
        const original = document.createElement('span');
        original.textContent = message;
        const typed = document.createElement('span');
        typed.setAttribute('aria-hidden', 'true');
        speech.replaceChildren(original, typed);
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            speech.classList.add('typing');
            let index = 0;
            function type() {
                const char = message[index++];
                typed.append(char);
                if (index < message.length) {
                    setTimeout(type, /[.,?!]/.test(char) ? 140 : 32);
                }
            }
            type();
        });
        observer.observe(speech);
    }

    async function loadBio() {
        const response = await fetch('/data/about.json');
        if (!response.ok) return;
        const descriptions = await response.json();
        const text = descriptions[document.documentElement.lang];
        if (typeof text === 'string' && text.trim()) {
            document.querySelector('#about p').textContent = text;
        }
    }
    loadBio().catch(() => { /* Keep the localized HTML when offline. */ });

    async function stats() {
        const response = await fetch('/data/socials.json');
        if (!response.ok) return;
        const items = await response.json();
        if (!items.length) return;
        const lang = document.documentElement.lang;
        const format = new Intl.NumberFormat('en', {notation:'compact', maximumFractionDigits:1});
        const cards = items.map(item => {
            const link = document.createElement('a');
            link.href = item.url;
            link.target = '_blank';
            link.rel = 'noopener';
            const icon = document.createElement('img');
            icon.src = item.icon;
            icon.alt = '';
            const value = document.createElement('b');
            value.textContent = format.format(item.value).replace('.', lang === 'es' ? ',' : '.');
            const caption = item.label?.[lang] || item.name;
            link.title = item.value.toLocaleString(lang) + ' · ' + caption;
            link.append(icon, value, caption);
            return link;
        });
        document.querySelector('.stats').replaceChildren(...cards);
    }
    stats().catch(() => { /* Keep the static profile links if the file is unavailable. */ });
})();
