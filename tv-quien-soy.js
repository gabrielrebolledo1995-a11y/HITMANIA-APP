(() => {

    const overlay = document.createElement('div');
    overlay.id = 'whoTVOverlay';

    overlay.innerHTML = `
        <div class="whoTVHeader">
            <div class="whoTVBrand">HITMANÍA</div>
            <div class="whoTVGame">🎭 ¿QUIÉN SOY?</div>
        </div>

        <div class="whoTVStage">

            <div class="whoTVPointsBox">
                <div class="whoTVPointsLabel">VALE</div>
                <div id="whoTVPoints">5</div>
                <div class="whoTVPointsText">PUNTOS</div>
            </div>

            <div class="whoTVClueCard">

                <div class="whoTVClueTop">
                    <div id="whoTVClueNumber">PISTA 1</div>
                    <div id="whoTVClueProgress">1 / 5</div>
                </div>

                <div id="whoTVClueText">
                    Esperando una nueva ronda...
                </div>

            </div>

        </div>
        <div id="whoTVWaiting" class="whoTVWaiting">
    <div class="whoTVWaitingIcon">🎭</div>
    <div class="whoTVWaitingTitle">¿QUIÉN SOY?</div>
    <div class="whoTVWaitingText">PREPARANDO PRÓXIMO ARTISTA...</div>
</div>

        <div id="whoTVResult" class="whoTVResult">

    <div id="whoTVResultTitle"></div>

    <img
        id="whoTVArtistImage"
        class="whoTVArtistImage"
        src=""
        alt=""
    >

    <div id="whoTVArtist"></div>

    <div id="whoTVResultPoints"></div>

</div>
    `;

    document.body.appendChild(overlay);

    const points = document.getElementById('whoTVPoints');
    const clueNumber = document.getElementById('whoTVClueNumber');
    const clueProgress = document.getElementById('whoTVClueProgress');
    const clueText = document.getElementById('whoTVClueText');
    const waiting = document.getElementById('whoTVWaiting');
    const result = document.getElementById('whoTVResult');
    const resultTitle = document.getElementById('whoTVResultTitle');
    const artistImage = document.getElementById('whoTVArtistImage');
    const artist = document.getElementById('whoTVArtist');
    const resultPoints = document.getElementById('whoTVResultPoints');

let whoResultTimer = null;
let lastResultKey = null;
function applyWhoState(s) {

    if(!s || s.view !== 'quien-soy') {

        overlay.classList.remove('active');

        return;
    }

    overlay.classList.add('active');


    points.textContent =
        Number.isFinite(Number(s.points))
            ? Number(s.points)
            : 5;


    clueNumber.textContent =
        `PISTA ${Number(s.clueIndex || 0) + 1}`;


    clueProgress.textContent =
        `${Number(s.clueIndex || 0) + 1} / 5`;


    clueText.textContent =
        s.clue || 'Esperando una nueva ronda...';



    /*
       IDENTIFICAMOS ESTE RESULTADO.
       Mientras siga llegando el mismo estado desde la TV,
       no volvemos a mostrarlo después de los 5 segundos.
    */

    const resultKey =
    s.result
        ? `${s.result}|${s.artist}|${s.clueIndex}`
        : null;



    if(s.result === 'correct') {

    if(lastResultKey !== resultKey) {

        // Marcamos ESTE resultado inmediatamente
        // para que el polling no reinicie el temporizador.
        lastResultKey = resultKey;

        result.className =
            'whoTVResult active correct';

        resultTitle.textContent =
            '✓ ¡CORRECTO!';

        artist.textContent =
            s.artist || '';
            artistImage.src = s.image || '';

        resultPoints.textContent =
            `+${s.points || 1} PUNTO${Number(s.points) === 1 ? '' : 'S'}`;

        if(whoResultTimer) {
            clearTimeout(whoResultTimer);
        }

        whoResultTimer = setTimeout(() => {

    result.className =
        'whoTVResult';

    waiting.className =
        'whoTVWaiting active';

    whoResultTimer = null;

}, 5000);
    }
}

else if(s.result === 'wrong') {

    if(lastResultKey !== resultKey) {

        // Marcamos ESTE resultado inmediatamente.
        lastResultKey = resultKey;

        result.className =
            'whoTVResult active wrong';

        resultTitle.textContent =
            '✕ INCORRECTO';

        artist.textContent =
            s.artist || '';
            artistImage.src = s.image || '';

        resultPoints.textContent =
            'ERA ESTE ARTISTA';

        if(whoResultTimer) {
            clearTimeout(whoResultTimer);
        }

        whoResultTimer = setTimeout(() => {

    result.className =
        'whoTVResult';

    waiting.className =
        'whoTVWaiting active';

    whoResultTimer = null;

}, 5000);
    }
}

    else {

    /*
       Nueva ronda:
       habilitamos nuevamente una futura revelación.
    */

    result.className =
        'whoTVResult';

    waiting.className =
        'whoTVWaiting';

    lastResultKey =
        null;

    if(whoResultTimer) {

        clearTimeout(whoResultTimer);

        whoResultTimer =
            null;
    }
}
}


    window.addEventListener('message', e => {

        if(
            e.origin === location.origin &&
            e.data?.type === 'HITMANIA_STATE'
        ) {
            applyWhoState(e.data.state);
        }

    });


    if(window.BroadcastChannel) {

        const channel =
            new BroadcastChannel('hitmania-tv');

        channel.addEventListener(
            'message',
            e => applyWhoState(e.data)
        );
    }


    setInterval(() => {

        try {

            const s = JSON.parse(
                localStorage.getItem('hitmaniaTVState')
                || 'null'
            );

            applyWhoState(s);

        } catch {}

    }, 350);

})();
