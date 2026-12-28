(() => {
    const feed = document.querySelector('[data-youtube-feed]');
    const list = feed.querySelector('.video-grid');
    const status = feed.querySelector('[data-feed-status]');
    const atom = 'http://www.w3.org/2005/Atom';
    const youtube = 'http://www.youtube.com/xml/schemas/2015';
    const dateFormat = new Intl.DateTimeFormat(document.documentElement.lang, {
        dateStyle: 'medium',
        timeZone: 'UTC',
    });

    async function get(url) {
        const response = await fetch(url, { signal: AbortSignal.timeout(8500) });
        if (!response.ok) throw new Error(`Could not load videos (${response.status})`);
        return response;
    }

    function parseFeed(xml) {
        const parsed = new DOMParser().parseFromString(xml, 'application/xml');
        return [...parsed.getElementsByTagNameNS(atom, 'entry')].map(entry => ({
            id: entry.getElementsByTagNameNS(youtube, 'videoId')[0]?.textContent,
            title: entry.getElementsByTagNameNS(atom, 'title')[0]?.textContent,
            published: entry.getElementsByTagNameNS(atom, 'published')[0]?.textContent,
        }));
    }

    function latest(videos) {
        const recent = videos.filter(video => typeof video?.id === 'string' && /^[\w-]{11}$/.test(video.id)
            && typeof video.title === 'string' && video.title.trim() && Number.isFinite(Date.parse(video.published)));
        recent.sort((a, b) => Date.parse(b.published) - Date.parse(a.published));
        return recent.filter((video, index) => recent.findIndex(item => item.id === video.id) === index).slice(0, 3);
    }

    function videoCard(video) {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.className = 'video-card';
        link.href = `https://www.youtube.com/watch?v=${video.id}`;
        link.target = '_blank';
        link.rel = 'noopener';

        const cover = document.createElement('span');
        cover.className = 'video-cover';
        const image = document.createElement('img');
        image.src = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
        image.alt = '';
        image.loading = 'lazy';
        image.width = 480;
        image.height = 360;
        image.addEventListener('error', () => image.remove(), { once: true });
        cover.append(image);

        const info = document.createElement('div');
        info.className = 'video-info';
        const details = document.createElement('div');
        const title = document.createElement('h3');
        title.textContent = video.title;
        const time = document.createElement('time');
        time.dateTime = video.published;
        time.textContent = dateFormat.format(new Date(video.published));
        details.append(title, time);
        const arrow = document.createElement('span');
        arrow.className = 'card-arrow';
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = '↗';
        info.append(details, arrow);
        link.append(cover, info);
        item.append(link);
        return item;
    }

    async function load() {
        status.hidden = false;
        try {
            let videos;
            try {
                const response = await get('/.netlify/functions/youtube-videos');
                videos = latest(parseFeed(await response.text()));
                if (!videos.length) throw new Error('Empty YouTube feed');
            } catch {
                const response = await get(feed.dataset.backup);
                videos = latest(await response.json());
                if (!videos.length) throw new Error('Empty video backup');
            }
            list.replaceChildren(...videos.map(videoCard));
            list.hidden = false;
            status.hidden = true;
        } catch {
            status.textContent = status.dataset.error;
        }
    }

    load();
})();
