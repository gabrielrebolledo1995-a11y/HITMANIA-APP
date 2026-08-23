(() => {
    const overlay=document.createElement('div');
    overlay.id='karaokeOverlay';
overlay.innerHTML = `
    <div id="kVideo" class="karaokeVideo"></div>

    <div id="kCover" class="karaokeCover">
        <div class="karaokeMic">🎤</div>
        <div class="karaokeTurn">¡SEGUÍ VOS!</div>
    </div>

    <div id="kResult" class="karaokeResult">
        <div id="kResultIcon" class="karaokeResultIcon"></div>
        <div id="kResultText" class="karaokeResultText"></div>
        <div class="karaokeResultBrand">HITMANÍA</div>
    </div>

    <div class="karaokeBadge">HITMANÍA KARAOKE</div>
    <div id="kSong" class="karaokeSong"></div>

    <div class="karaokeProgress">
        <div id="kProgress"></div>
    </div>
`;
    document.body.appendChild(overlay);
    let player=null, ready=false, currentId='', lastSync=0, pending=null;
    function loadApi() {
        if(window.YT && YT.Player) {
            createPlayer();
            return
        }
        const s=document.createElement('script');
        s.src='https://www.youtube.com/iframe_api';
        document.head.appendChild(s);
        const prior=window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady=() => {
            try {
                prior?.()
            } catch {
            }
            createPlayer()
        }
    }
    function createPlayer() {
        if(player)return;
        player=new YT.Player('kVideo', {
            height:'100%', width:'100%', playerVars: {
                autoplay:0, controls:0, disablekb:1, fs:0, iv_load_policy:3, modestbranding:1, playsinline:1, rel:0
            }
            , events: {
                onReady:() => {
                    ready=true;
                    player.mute();
                    if(pending)applyVideo(pending, true)
                }
            }
        }
        )
    }
    function applyVideo(s, force=false) {
        if(!ready) {
            pending=s;
            return
        }
        const id=s.youtubeVideoId || '';
        if(!id)return;
        if(id !== currentId) {
            currentId=id;
            player.loadVideoById( {
                videoId:id, startSeconds:Math.max(0, s.youtubeTime || 0)
            }
            );
            player.mute();
            lastSync=Date.now()
        } else if(force || Math.abs((player.getCurrentTime?.() || 0)-(s.youtubeTime || 0))>1.5) {
            player.seekTo(Math.max(0, s.youtubeTime || 0), true);
            lastSync=Date.now()
        }
        if(s.youtubePlaying) {
            try {
                player.playVideo()
            } catch {
            }
        } else {
            try {
                player.pauseVideo()
            } catch {
            }
        }
        player.mute()
    }
    let resultHideTimer = null;
let activeResultKey = null;
let finishedResultKey = null;

function karaokeApply(s) {

    // Si no estamos en Karaoke, ocultamos toda la capa.
    if(s?.view !== 'youtube-karaoke') {

        overlay.classList.remove('active');

        if(resultHideTimer) {
            clearTimeout(resultHideTimer);
            resultHideTimer = null;
        }

        activeResultKey = null;
        finishedResultKey = null;

        return;
    }


    const result = s.karaokeResult || null;

    // Identificador único de este resultado.
    const resultKey =
        result && s.karaokeResultUntil
            ? result + '|' + s.karaokeResultUntil
            : null;


    // Si este resultado ya cumplió sus 6 segundos,
    // mantenemos Karaoke oculto.
    if(resultKey && finishedResultKey === resultKey) {

        overlay.classList.remove('active');

        return;
    }


    // Mostramos Karaoke normalmente.
    overlay.classList.add('active');


    // Canción / artista.
    kSong.textContent = [
        s.karaokeTitle,
        s.karaokeArtist
    ]
    .filter(Boolean)
    .join(' · ');


    // Pantalla "SEGUÍ VOS".
    kCover.classList.toggle(
        'active',
        !!s.karaokeHidden
    );


    // Barra de progreso.
    kProgress.style.width =
        Math.max(
            0,
            Math.min(
                100,
                s.karaokeProgress || 0
            )
        ) + '%';


    // =====================================
    // CORRECTO / INCORRECTO
    // =====================================

    if(result === 'correct') {

        kResult.className =
            'karaokeResult active correct';

        kResultIcon.textContent = '✓';

        kResultText.textContent =
            '¡CORRECTO!';

    }

    else if(result === 'wrong') {

        kResult.className =
            'karaokeResult active wrong';

        kResultIcon.textContent = '✕';

        kResultText.textContent =
            '¡INCORRECTO!';

    }

    else {

        kResult.className =
            'karaokeResult';


        // Ya no existe un resultado.
        // Dejamos todo preparado para
        // CORRECTO/INCORRECTO de la próxima canción.

        if(resultHideTimer) {

            clearTimeout(resultHideTimer);

            resultHideTimer = null;
        }

        activeResultKey = null;

        finishedResultKey = null;
    }


    // =====================================
    // TEMPORIZADOR DE 6 SEGUNDOS
    // =====================================

    if(
        resultKey &&
        activeResultKey !== resultKey
    ) {

        activeResultKey = resultKey;


        if(resultHideTimer) {

            clearTimeout(resultHideTimer);
        }


        resultHideTimer = setTimeout(() => {

            // Marcamos este resultado como terminado.
            finishedResultKey = resultKey;

            activeResultKey = null;

            resultHideTimer = null;


            // Ocultamos TODO Karaoke.
            // Al desaparecer el overlay queda visible
            // la pantalla general que está debajo.
            overlay.classList.remove('active');

        }, 6000);
    }


    // Sincronización normal del video.
    applyVideo(
        s,
        Date.now() - lastSync > 3000
    );
}
    window.addEventListener('message', e => {
        if(e.origin === location.origin && e.data?.type === 'HITMANIA_STATE')karaokeApply(e.data.state)
    }
    );
    if(window.BroadcastChannel) {
        const c=new BroadcastChannel('hitmania-tv');
        c.addEventListener('message', e => karaokeApply(e.data))
    }
    setInterval(() => {
        try {
            karaokeApply(JSON.parse(localStorage.getItem('hitmaniaTVState') || 'null'))
        } catch {
        }
    }
    , 350);
    loadApi();
}
)();
