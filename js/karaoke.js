const CHANNEL='hitmania-tv', KEY='hitmaniaTVState';
const BC=('BroadcastChannel'in window)?new BroadcastChannel(CHANNEL):null;
let tvWindow=null, player=null, playerReady=false, library=[], current=null, phase='idle', challengeTriggered=false, lastPublished=0, karaokeResult=null, karaokeResultUntil=0;
function onYouTubeIframeAPIReady() {
    player=new YT.Player('ytPlayer', {
        height:'100%', width:'100%', videoId:'', playerVars: {
            playsinline:1, rel:0, modestbranding:1
        }
        , events: {
            onReady:() => {
                playerReady=true;
                status.textContent='Elegí una canción para comenzar.'
            }
            , onStateChange:() => publish(true)
        }
    }
    )
}
async function loadLibrary() {
    try {
        const r=await fetch('./karaoke-library.json?t='+Date.now(), {
            cache:'no-store'
        }
        );
        library=await r.json();
        if(!Array.isArray(library))library=[]
    } catch {
        library=[]
    }
    renderLibrary()
}
function selectSong(id) {
    current=library.find(x => x.id === id) || null;
    if(!current)return;
    phase='ready';
    challengeTriggered=false;
    karaokeResult = null;
    karaokeResultUntil = 0;
    songTitle.textContent=current.title || 'Karaoke';
    songArtist.textContent=[current.artist, current.category].filter(Boolean).join(' · ');
    if(playerReady)player.cueVideoById(current.videoId);
    updateUI();
    renderLibrary();
    status.textContent='Canción lista. Tocá Iniciar Karaoke.';
    publish(true)
}
function startKaraoke() {
    if(!current || !playerReady) {
        status.textContent='Primero elegí una canción.';
        return
    }
    challengeTriggered=false;
    phase='playing';
    player.seekTo(Math.max(0, +current.startAt || 0), true);
    player.playVideo();
    updateUI();
    status.textContent='Reproduciendo. HITMANÍA pausará automáticamente.';
    publish(true)
}
function triggerChallenge() {
    if(phase !== 'playing' || challengeTriggered)return;
    challengeTriggered=true;
    phase='challenge';
    player.pauseVideo();
    updateUI();
    status.textContent='El participante debe continuar cantando. Reanudá cuando termine.';
    publish(true)
}
function continueKaraoke() {
    if(phase !== 'challenge')return;
    phase='review';
    player.playVideo();
    updateUI();
    status.textContent='Escuchen cómo seguía la canción y luego decidí el resultado.';
    publish(true)
}
function markResult(ok) {
    if(phase !== 'review') return;

    phase='result';

    karaokeResult = ok ? 'correct' : 'wrong';
    karaokeResultUntil = Date.now() + 6000;

    try {
        player.pauseVideo();
    } catch {}

    updateUI();

    status.textContent = ok
        ? '✓ Respuesta marcada como correcta.'
        : '✕ Respuesta marcada como incorrecta.';

    publish(true);
}
function publishResult(ok) {
    const s = snapshot();

    s.karaokeResult = ok ? 'correct' : 'wrong';
    s.karaokeResultText = ok ? '¡CORRECTO!' : '¡INCORRECTO!';
    s.updatedAt = Date.now();

    sendKaraokeState(s);
}

function publishScoreboard() {
    const s = snapshot();

    s.view = 'game';
    s.karaokeResult = null;
    s.updatedAt = Date.now();

    sendKaraokeState(s);
}

function sendKaraokeState(s) {
    try {
        localStorage.setItem(KEY, JSON.stringify(s));
    } catch {}

    try {
        BC?.postMessage(s);
    } catch {}

    try {
        if(tvWindow && !tvWindow.closed) {
            tvWindow.postMessage({
                type:'HITMANIA_STATE',
                state:s
            }, location.origin);
        }
    } catch {}

    fetch('/estado?t='+Date.now(), {
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify(s),
        cache:'no-store'
    }).catch(() => {});
}
function showGeneralScoreboard() {

    let gameState = null;

    try {
        gameState = JSON.parse(
            localStorage.getItem('hitmaniaGameState') || 'null'
        );
    } catch {}

    if(!gameState) return;

    gameState.view = 'game';
    gameState.updatedAt = Date.now();
    gameState.message = '';

    karaokeResult = null;

    sendKaraokeState(gameState);
}

function nextSong() {

    phase='idle';
    challengeTriggered=false;
    karaokeResult=null;
    karaokeResultUntil=0;

    publish(true);

    current=null;

    try {
        player.stopVideo();
    } catch {}

    songTitle.textContent='Elegí una canción de la biblioteca';
    songArtist.textContent='';

    updateUI();
    renderLibrary();
}
function pauseVideo() {
    try {
        player.pauseVideo()
    } catch {
    }
    status.textContent='Video pausado manualmente.';
    publish(true)
}
function restartVideo() {
    if(!current)return;
    challengeTriggered=false;
    phase='ready';
    player.seekTo(Math.max(0, +current.startAt || 0), true);
    player.pauseVideo();
    updateUI();
    status.textContent='Canción reiniciada.';
    publish(true)
}
function seekBy(d) {
    if(!playerReady)return;
    player.seekTo(Math.max(0, getTime()+d), true);
    publish(true)
}
function getTime() {
    try {
        return playerReady?player.getCurrentTime() || 0:0
    } catch {
        return 0
    }
}
function getDuration() {
    try {
        return playerReady?player.getDuration() || 0:0
    } catch {
        return 0
    }
}
function isPlaying() {
    try {
        return playerReady && player.getPlayerState() === YT.PlayerState.PLAYING
    } catch {
        return false
    }
}
function fmt(s) {
    s=Math.max(0, s || 0);
    return String(Math.floor(s/60)).padStart(2, '0')+':'+String(Math.floor(s%60)).padStart(2, '0')
}
function updateUI() {
    phaseLabel.textContent= {
        idle:'ESPERANDO CANCIÓN', ready:'LISTA PARA EMPEZAR', playing:'KARAOKE EN CURSO', challenge:'🎤 TURNO DEL PARTICIPANTE', review:'ESCUCHANDO RESPUESTA', result:'RONDA TERMINADA'
    }
    [phase] || phase;
    challengePreview.classList.toggle('active', phase === 'challenge');
    startBtn.classList.toggle('hidden', !['idle', 'ready'].includes(phase));
    continueBtn.classList.toggle('hidden', phase !== 'challenge');
    correctBtn.classList.toggle('hidden', phase !== 'review');
    wrongBtn.classList.toggle('hidden', phase !== 'review');
    nextBtn.classList.toggle('hidden', phase !== 'result')
}
function snapshot() {
    const t=getTime(), d=getDuration();
    return {
        view:'youtube-karaoke', updatedAt:Date.now(), karaokeResult: karaokeResult, karaokeResultUntil: karaokeResultUntil, karaokeTitle:current?.title || 'Karaoke', karaokeArtist:current?.artist || '', youtubeVideoId:current?.videoId || '', youtubeTime:t, youtubePlaying:isPlaying(), karaokeHidden:phase === 'challenge', karaokeProgress:d?100*t/d:0, message:phase === 'challenge'?'🎤 ¡SEGUÍ VOS!':'Karaoke en curso'
    }
}
async function publish(force=false) {
    if(!current)return;
    const now=Date.now();
    if(!force && now-lastPublished<350)return;
    lastPublished=now;
    const s=snapshot();
    try {
        localStorage.setItem(KEY, JSON.stringify(s))
    } catch {
    }
    try {
        BC?.postMessage(s)
    } catch {
    }
    try {
        if(tvWindow && !tvWindow.closed)tvWindow.postMessage( {
            type:'HITMANIA_STATE', state:s
        }
        , location.origin)
    } catch {
    }
    try {
        await fetch('/estado?t='+now, {
            method:'POST', headers: {
                'Content-Type':'application/json'
            }
            , body:JSON.stringify(s), cache:'no-store'
        }
        )
    } catch {
    }
}
function sendNow() {
    publish(true);
    status.textContent='Estado enviado a la TV.'
}
function openTV() {
    tvWindow=window.open('/tv-v3.html?ts='+Date.now(), 'hitmania_tv');
    setTimeout(() => publish(true), 700);
    setTimeout(() => publish(true), 1500)
}
function renderLibrary() {
    const q=(searchSongs.value || '').toLowerCase().trim(), list=library.filter(x => (`${x.title} ${x.artist} ${x.category}`).toLowerCase().includes(q));
    libraryEl().innerHTML=list.length?list.map(x => `<div class="songitem ${current?.id===x.id?'active':''}" onclick="selectSong('${x.id}')"><b>${esc(x.title)}</b><span>${esc([x.artist,x.category,'desafío '+fmt(x.challengeAt||0)].filter(Boolean).join(' · '))}</span></div>`).join(''):'<div class="empty">No hay canciones. Cargalas desde HITMANÍA Studio.</div>'
}
function libraryEl() {
    return document.getElementById('library')
}
function esc(v) {
    return String(v ?? '').replace(/[&<>"']/g, c => ( {
        '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
    }
    [c]))
}

// ===== Cola automática aleatoria de Karaoke =====

function shuffleKaraokes(items) {
    const shuffled = [...items];

    for(let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

function createRandomKaraokeQueue() {

    if(!Array.isArray(library) || !library.length) {
        karaokePlayQueue = [];
        karaokePlayIndex = -1;
        renderKaraokePlayQueue();
        return;
    }

    // Mezcla TODA la biblioteca.
    karaokePlayQueue = shuffleKaraokes(
        library.filter(song =>
            song &&
            song.title &&
            song.videoId
        )
    );

    // Todavía no comenzó ninguna canción.
    karaokePlayIndex = -1;

    try {
        localStorage.setItem(
            'hitmaniaKaraokeQueueV2',
            JSON.stringify(karaokePlayQueue)
        );

        localStorage.setItem(
            'hitmaniaKaraokeQueueCache',
            JSON.stringify(karaokePlayQueue)
        );

        localStorage.setItem(
            'hitmaniaKaraokeQueueIndex',
            '-1'
        );
    } catch {}

    renderKaraokePlayQueue();

    status.textContent =
        `🎲 Cola automática preparada: ${karaokePlayQueue.length} karaokes mezclados.`;
}

async function initKaraoke() {

    await loadLibrary();

    createRandomKaraokeQueue();
}

// ===== Cola reproducible del Juego Karaoke =====
let karaokePlayQueue=[];
let karaokePlayIndex=-1;
try {
    karaokePlayIndex=Number(localStorage.getItem('hitmaniaKaraokeQueueIndex') ?? -1);
} catch(e) {
    console.log('localStorage de Karaoke no disponible');
}
const KARAOKE_QUEUE_CACHE_KEY='hitmaniaKaraokeQueueV2';
const LEGACY_KARAOKE_QUEUE_KEY='hitmaniaKaraokeQueueCache';
const karaokeQueueSyncChannel=('BroadcastChannel' in window)
    ? new BroadcastChannel('hitmania-karaoke-queue')
    : null;

function applyKaraokePlayQueue(queue){
    karaokePlayQueue=Array.isArray(queue)?queue:[];
    try {
    localStorage.setItem(KARAOKE_QUEUE_CACHE_KEY, JSON.stringify(karaokePlayQueue));
    localStorage.setItem(LEGACY_KARAOKE_QUEUE_KEY, JSON.stringify(karaokePlayQueue));
} catch(e) {
    console.log('localStorage de Karaoke no disponible');
}
    if(karaokePlayIndex>=karaokePlayQueue.length)karaokePlayIndex=-1;
    renderKaraokePlayQueue();
}

async function loadKaraokePlayQueue(){
    try {
    for(const key of [KARAOKE_QUEUE_CACHE_KEY, LEGACY_KARAOKE_QUEUE_KEY]){
        const raw = localStorage.getItem(key);
        if(raw === null) continue;

        const cached = JSON.parse(raw);

        if(Array.isArray(cached)){
            applyKaraokePlayQueue(cached.filter(item => item && item.title));
            return;
        }
    }
} catch(e) {
    console.log('localStorage de Karaoke no disponible, cargando karaoke-queue.json');
}

    try{
        const r=await fetch('/karaoke-queue?t='+Date.now(),{cache:'no-store'});
        if(!r.ok)throw new Error('No se pudo leer karaoke-queue.json');
        const data=await r.json();
        applyKaraokePlayQueue(Array.isArray(data)?data.filter(item=>item&&item.title):[]);
    }catch(error){
        applyKaraokePlayQueue([]);
        console.warn('Cola Karaoke:',error);
    }
}

function renderKaraokePlayQueue(){
    const listEl=document.getElementById('karaokePlayList');
    const progressEl=document.getElementById('karaokePlayProgress');
    const barEl=document.getElementById('karaokePlayBar');
    const nowEl=document.getElementById('karaokePlayNow');
    if(!listEl||!progressEl||!barEl||!nowEl)return;
    const total=karaokePlayQueue.length;
    const active=karaokePlayIndex>=0?karaokePlayIndex+1:0;
    progressEl.textContent=`${active} / ${total}`;
    barEl.style.width=total&&active?`${active/total*100}%`:'0%';
    nowEl.textContent=karaokePlayIndex>=0&&karaokePlayQueue[karaokePlayIndex]
      ?`${karaokePlayQueue[karaokePlayIndex].title} · ${karaokePlayQueue[karaokePlayIndex].artist}`
      :'Todavía no iniciaste la cola';
    listEl.innerHTML=karaokePlayQueue.map((item,index)=>`<div class="karaokePlayMini ${index<karaokePlayIndex?'done':''} ${index===karaokePlayIndex?'current':''}"><b>${String(index+1).padStart(2,'0')}</b><span>${esc(item.title)} · ${esc(item.artist)}</span></div>`).join('')||'<div class="karaokePlayMini"><span>Prepará la cola desde Studio.</span></div>';
}

function loadKaraokeQueueItem(index, autoStart=true) {

    if(!karaokePlayQueue.length) {
        status.textContent='La cola Karaoke está vacía.';
        return;
    }

    index = Math.max(
        0,
        Math.min(karaokePlayQueue.length - 1, index)
    );

    karaokePlayIndex = index;

    try {
    localStorage.setItem(
        'hitmaniaKaraokeQueueIndex',
        String(index)
    );
} catch {}

    current = {
        ...karaokePlayQueue[index]
    };

    challengeTriggered = false;
    karaokeResult = null;
    karaokeResultUntil = 0;

    songTitle.textContent =
        current.title || 'Karaoke';

    songArtist.textContent = [
        current.artist,
        current.category
    ]
    .filter(Boolean)
    .join(' · ');


    if(!playerReady) {

        phase = 'ready';

        status.textContent =
            'YouTube todavía se está preparando...';

        updateUI();
        renderLibrary();
        renderKaraokePlayQueue();

        return;
    }


    const startSeconds =
        Math.max(0, +current.startAt || 0);


    if(autoStart) {

        // Carga Y REPRODUCE directamente.
        phase = 'playing';

        player.loadVideoById({
            videoId: current.videoId,
            startSeconds: startSeconds
        });

        status.textContent =
            `▶ Karaoke ${index + 1} de ${karaokePlayQueue.length}: ${current.title}`;

    }

    else {

        // Solo deja la canción preparada.
        phase = 'ready';

        player.cueVideoById({
            videoId: current.videoId,
            startSeconds: startSeconds
        });

        status.textContent =
            `Karaoke ${index + 1} de ${karaokePlayQueue.length} preparado.`;
    }


    updateUI();

    renderLibrary();

    renderKaraokePlayQueue();

    publish(true);
}

async function startKaraokeQueue(){

    if(!karaokePlayQueue.length){
        createRandomKaraokeQueue();
    }

    if(!karaokePlayQueue.length){
        status.textContent='No hay karaokes disponibles.';
        return;
    }

    loadKaraokeQueueItem(0,true);
}
async function nextKaraokeQueue(){
    if(!karaokePlayQueue.length)await loadKaraokePlayQueue();
    if(!karaokePlayQueue.length){status.textContent='La cola Karaoke está vacía.';return;}
    const next=karaokePlayIndex<0?0:karaokePlayIndex+1;
    if(next>=karaokePlayQueue.length){status.textContent='🎉 Terminaste la Cola del Juego Karaoke.';return}
    loadKaraokeQueueItem(next,true);
}
async function previousKaraokeQueue(){
    if(!karaokePlayQueue.length)await loadKaraokePlayQueue();
    if(!karaokePlayQueue.length){status.textContent='La cola Karaoke está vacía.';return;}
    loadKaraokeQueueItem(karaokePlayIndex<=0?0:karaokePlayIndex-1,true);
}
function nextKaraokeRound(){
    if(karaokePlayQueue.length&&karaokePlayIndex>=0)nextKaraokeQueue();
    else nextSong();
}

searchSongs.oninput=renderLibrary;
setInterval(() => {
    const t=getTime(), d=getDuration();
    clock.textContent=fmt(t);
    bar.style.width=(d?100*t/d:0)+'%';
    if(current && phase === 'playing' && !challengeTriggered && t >= Math.max(0, +current.challengeAt || 0))triggerChallenge();
    if(current)publish(false)
}
, 200);
karaokeQueueSyncChannel?.addEventListener('message',event=>{
    if(event.data?.type==='KARAOKE_QUEUE_UPDATED')applyKaraokePlayQueue(event.data.queue);
});
window.addEventListener('storage',event=>{
    if(event.key===KARAOKE_QUEUE_CACHE_KEY){
        try{applyKaraokePlayQueue(JSON.parse(event.newValue||'[]'))}catch{}
    }
});

updateUI();
initKaraoke();
updateUI();

initKaraoke();

window.startKaraokeQueue = startKaraokeQueue;
window.nextKaraokeQueue = nextKaraokeQueue;
window.previousKaraokeQueue = previousKaraokeQueue;