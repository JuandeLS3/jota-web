(() => {
    const lang = document.documentElement.lang;
    const es = lang === 'es';
    const grid = document.querySelector('.games');
    const more = document.querySelector('.more');

    function append(parent, tag, text, className) {
        const node = document.createElement(tag);
        if (text) node.textContent = text;
        if (className) node.className = className;
        parent.append(node);
        return node;
    }

    function card(game) {
        const item = document.createElement('article');
        item.className = game.featured ? 'game featured' : 'game';
        const img = append(item, 'img');
        img.alt = '';
        img.loading = 'lazy';
        img.src = game.cover;
        const info = append(item, 'div');
        const tags = append(info, 'div', '', 'tags');
        for (const tag of game.tags) append(tags, 'span', tag);
        append(info, 'h3', game.title);
        append(info, 'p', game.description[lang]);
        const actions = append(info, 'div', '', 'actions');
        if (game.web) {
            const play = append(actions, 'a', es ? '▶  Jugar en el navegador' : '▶  Play in browser', 'button primary');
            const url = new URL(game.web, location.href);
            if (es) url.searchParams.set('lang', lang);
            play.href = url.href;
            play.dataset.gameLink = game.title;
            play.setAttribute('aria-haspopup', 'dialog');
        }
        for (const link of game.links || []) {
            const a = append(actions, 'a', link.label + ' ↗', game.web ? 'button' : 'button primary');
            a.href = link.url;
            a.target = '_blank';
            a.rel = 'noopener';
        }
        return item;
    }

    async function load() {
        const res = await fetch('/data/games.json');
        if (!res.ok) return;
        const games = await res.json();
        if (!games.length) return;
        grid.replaceChildren(...games.slice(0, 6).map(card));
        document.querySelector('#fallback').hidden = true;
        more.hidden = games.length <= 6;
        more.onclick = () => {
            const extra = games.slice(6).map(card);
            grid.append(...extra);
            more.hidden = true;
            extra[0].querySelector('a')?.focus({ preventScroll:true });
            extra[0].scrollIntoView({ block:'nearest' });
        };
    }
    load().catch(() => { /* The HTML still links directly to the player. */ });
})();
