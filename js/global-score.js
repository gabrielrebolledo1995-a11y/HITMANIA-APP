(() => {

    const STATE_URL = '/estado';
    const STATE_KEY = 'hitmaniaTVState';
    const GAME_STATE_KEY = 'hitmaniaGameState';
    const CHANNEL_NAME = 'hitmania-tv';

    const originalFetch = window.fetch.bind(window);

    let score = {
        s1: 0,
        s2: 0
    };

    let loaded = false;
    let loadingPromise = null;

    const BC = ('BroadcastChannel' in window)
        ? new BroadcastChannel(CHANNEL_NAME)
        : null;


    async function readServerState() {

        try {
            const response = await originalFetch(
                STATE_URL + '?score=' + Date.now(),
                {
                    method: 'GET',
                    cache: 'no-store'
                }
            );

            if (!response.ok) return null;

            return await response.json();

        } catch {
            return null;
        }
    }


    async function ensureLoaded(force = false) {

        if (loaded && !force) return score;

        if (loadingPromise && !force) {
            return loadingPromise;
        }

        loadingPromise = (async () => {

            const serverState = await readServerState();

            if (serverState) {

                if (typeof serverState.s1 === 'number') {
                    score.s1 = serverState.s1;
                }

                if (typeof serverState.s2 === 'number') {
                    score.s2 = serverState.s2;
                }
            }

            loaded = true;
            loadingPromise = null;

            return score;
        })();

        return loadingPromise;
    }


    function saveLocalCopy(state) {

        const payload = JSON.stringify(state);

        try {
            localStorage.setItem(STATE_KEY, payload);
        } catch {}

        try {
            localStorage.setItem(GAME_STATE_KEY, payload);
        } catch {}
    }


    function broadcast(state) {

        try {
            BC?.postMessage(state);
        } catch {}

        try {
            window.postMessage({
                type: 'HITMANIA_STATE',
                state: state
            }, location.origin);
        } catch {}
    }


    async function postState(state) {

        const payload = JSON.stringify(state);

        saveLocalCopy(state);
        broadcast(state);

        try {
            await originalFetch(
                STATE_URL + '?score=' + Date.now(),
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Cache-Control': 'no-store'
                    },
                    body: payload,
                    cache: 'no-store'
                }
            );
        } catch {}

        return state;
    }


    async function change(team, amount) {

        const current = await readServerState();

        const state = current || {
            view: 'game'
        };

        if (typeof state.s1 !== 'number') {
            state.s1 = score.s1;
        }

        if (typeof state.s2 !== 'number') {
            state.s2 = score.s2;
        }

        const key = team === 1 ? 's1' : 's2';

        state[key] = Math.max(
            0,
            Number(state[key] || 0) + Number(amount || 0)
        );

        score.s1 = Number(state.s1 || 0);
        score.s2 = Number(state.s2 || 0);

        state.updatedAt = Date.now();

        await postState(state);

        return {
            s1: score.s1,
            s2: score.s2
        };
    }


    async function getScore() {

        await ensureLoaded(true);

        return {
            s1: score.s1,
            s2: score.s2
        };
    }


    /*
     * IMPORTANTE:
     * Interceptamos únicamente los POST a /estado.
     *
     * Si Karaoke, Rocola o ¿Quién Soy? publican un estado
     * sin s1/s2, agregamos automáticamente el marcador.
     *
     * No modificamos ninguna otra parte del estado del juego.
     */
    window.fetch = async function(resource, options = {}) {

        const url = typeof resource === 'string'
            ? resource
            : resource?.url || '';

        const method = String(
            options?.method || 'GET'
        ).toUpperCase();

        if (
            url.includes('/estado') &&
            method === 'POST' &&
            options?.body
        ) {

            try {

                const outgoing = JSON.parse(options.body);

                await ensureLoaded();

                if (typeof outgoing.s1 === 'number') {
                    score.s1 = outgoing.s1;
                } else {
                    outgoing.s1 = score.s1;
                }

                if (typeof outgoing.s2 === 'number') {
                    score.s2 = outgoing.s2;
                } else {
                    outgoing.s2 = score.s2;
                }

                const newOptions = {
                    ...options,
                    body: JSON.stringify(outgoing)
                };

                return originalFetch(resource, newOptions);

            } catch {
                return originalFetch(resource, options);
            }
        }

        return originalFetch(resource, options);
    };


    window.HitmaniaGlobalScore = {
        change,
        getScore
    };

})();