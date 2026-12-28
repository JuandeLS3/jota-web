(() => {
    const dialog = document.querySelector('[data-game-dialog]');
    if (typeof dialog?.showModal !== 'function') return;

    const screen = dialog.querySelector('[data-game-screen]');
    const title = dialog.querySelector('[data-dialog-title]');
    const standalone = dialog.querySelector('[data-game-standalone]');
    const fullscreen = dialog.querySelector('[data-game-fullscreen]');
    let activeFrame;
    let opener;

    document.querySelectorAll('[data-game-link]').forEach(link => {
        link.setAttribute('aria-haspopup', 'dialog');
        link.addEventListener('click', event => {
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
