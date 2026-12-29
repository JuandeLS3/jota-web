(() => {
    const player = document.querySelector('[data-webgl-player]');
    const canvas = player.querySelector('canvas');
    const screen = canvas.parentElement;
    const status = player.querySelector('[data-game-status]');
    const message = player.querySelector('[data-message]');
    const progress = player.querySelector('progress');
    const retry = player.querySelector('[data-retry]');
    const fullscreen = player.querySelector('[data-fullscreen]');
    const back = player.querySelector('[data-back-link]');
    const home = document.querySelector('[data-player-home]');
    const params = new URLSearchParams(location.search);
    const isSpanish = params.get('lang') === 'es';
    const game = player.dataset.game;
    const text = isSpanish ? {
        loading: `Cargando ${game}…`,
        progress: 'Progreso de carga',
        waiting: 'Iniciando el juego…',
        error: 'No se pudo cargar el juego. Prueba de nuevo.',
        unsupported: 'Este navegador necesita WebGL 2 para ejecutar el juego.',
        retry: 'Reintentar',
        fullscreen: 'Pantalla completa',
        back: '← Volver a los juegos',
    } : {
        loading: `Loading ${game}…`,
        progress: 'Loading progress',
        waiting: 'Starting the game…',
        error: 'The game could not load. Please try again.',
        unsupported: 'This game requires a browser with WebGL 2 support.',
        retry: 'Try again',
        fullscreen: 'Fullscreen',
        back: '← Back to games',
    };

    document.documentElement.lang = isSpanish ? 'es' : 'en';
    document.body.classList.toggle('player-embedded', params.get('embed') === '1');
    message.textContent = text.loading;
    progress.setAttribute('aria-label', text.progress);
    retry.textContent = text.retry;
    fullscreen.textContent = text.fullscreen;
    back.textContent = text.back;
    if (isSpanish) {
        home.href = '/es/';
        back.href = '/es/#work';
    }

    retry.addEventListener('click', () => location.reload());
    fullscreen.addEventListener('click', () => {
        screen.requestFullscreen().then(() => canvas.focus()).catch(console.warn);
    });

    let failed = false;
    function showError(detail) {
        failed = true;
        console.error(detail);
        message.textContent = /WebGL 2/i.test(String(detail)) ? text.unsupported : text.error;
        progress.hidden = true;
        retry.hidden = false;
    }

    const build = new URL(player.dataset.build, location.href).href;
    const buildSuffix = player.dataset.buildSuffix || '';
    const loader = document.createElement('script');
    loader.src = `${build}.loader.js`;
    loader.onerror = () => showError(`Could not load ${loader.src}`);
    loader.onload = async () => {
        try {
            window.unityGameInstance = await window.createUnityInstance(canvas, {
                dataUrl: `${build}.data${buildSuffix}`,
                frameworkUrl: `${build}.framework.js${buildSuffix}`,
                codeUrl: `${build}.wasm${buildSuffix}`,
                streamingAssetsUrl: new URL('../StreamingAssets/', build).href,
                fullscreenElementID: screen.id,
                companyName: player.dataset.company || 'Juan Meron',
                productName: player.dataset.product,
                productVersion: player.dataset.version,
                devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
                showBanner(detail, type) {
                    if (type === 'error') showError(detail);
                    else console.warn(detail);
                },
            }, value => {
                progress.value = value;
                if (!failed && value >= 1) message.textContent = text.waiting;
            });
            if (!failed) {
                status.hidden = true;
                fullscreen.hidden = !document.fullscreenEnabled;
            }
        } catch (error) {
            showError(error);
        }
    };
    document.head.append(loader);
})();
