// Slime Attack sends these Playables lifecycle signals even outside the host.
// Browser audio needs no separate host toggle, and readiness has no external listener.
window.ytgame = {
    IN_PLAYABLES_ENV: false,
    game: {
        firstFrameReady() {},
        gameReady() {},
    },
    system: {
        isAudioEnabled: () => true,
        onAudioEnabledChange: () => () => {},
    },
    ads: {
        // The website has no rewarded ads, so Unity receives an unearned reward result.
        async requestRewardedAd() { return false; },
    },
};
