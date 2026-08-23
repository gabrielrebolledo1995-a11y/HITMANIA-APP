const WORDS = [

    // FÁCILES
    'AMOR',
    'CORAZÓN',
    'VIDA',
    'NOCHE',
    'BAILAR',
    'BESO',
    'OJOS',
    'CIELO',
    'LUNA',
    'SOL',
    'MUJER',
    'HOMBRE',
    'QUIERO',
    'LLORAR',
    'FELIZ',
    'BEBÉ',
    'LOCO',
    'FUEGO',
    'MAR',
    'CASA',

    // MEDIAS
    'TIEMPO',
    'SUEÑO',
    'MENTIRA',
    'DESTINO',
    'MIEDO',
    'RECUERDO',
    'CUERPO',
    'LIBERTAD',
    'CALLE',
    'DOLOR',
    'ADIÓS',
    'VOLVER',
    'CAMINO',
    'PASIÓN',
    'FIESTA',
    'AMIGO',
    'SOLEDAD',
    'MUNDO',
    'BOCA',
    'ALMA',

    // MÁS DIFÍCILES
    'SECRETO',
    'SILENCIO',
    'PROMESA',
    'SOMBRA',
    'DISTANCIA',
    'SUERTE',
    'MEMORIA',
    'ETERNO',
    'PERDÓN',
    'VERDAD'
];


const slotWord = document.getElementById('slotWord');
const instruction = document.getElementById('instruction');
const timerEl = document.getElementById('timer');

const spinBtn = document.getElementById('spinBtn');
const correctBtn = document.getElementById('correctBtn');
const wrongBtn = document.getElementById('wrongBtn');

const historyEl = document.getElementById('history');


let usedWords = [];

let currentWord = null;

let spinning = false;

let timerInterval = null;

let timeLeft = 15;
let result = null;


/* ========================================
   PALABRA ALEATORIA SIN REPETIR
======================================== */

function getRandomWord() {

    const available = WORDS.filter(
        word => !usedWords.includes(word)
    );

    if(!available.length) {

        usedWords = [];

        return getRandomWord();
    }

    const index =
        Math.floor(Math.random() * available.length);

    return available[index];
}


/* ========================================
   GIRAR ROCOLA
======================================== */

function spin() {
    result = null;

    if(spinning) return;

    stopTimer();

    spinning = true;
    currentWord = null;
    publishRocola();

    spinBtn.disabled = true;
    correctBtn.disabled = true;
    wrongBtn.disabled = true;

    instruction.textContent =
        '🎰 Girando...';

    timerEl.textContent = '15';

    timerEl.classList.remove('danger');

    slotWord.classList.add('spinning');


    let changes = 0;

    const totalChanges = 22;


    const spinInterval = setInterval(() => {

        const random =
            WORDS[
                Math.floor(
                    Math.random() * WORDS.length
                )
            ];

        slotWord.textContent = random;
        publishRocola();

        changes++;


        if(changes >= totalChanges) {

            clearInterval(spinInterval);

            finishSpin();
        }

    }, 70);
}


/* ========================================
   TERMINAR GIRO
======================================== */

function finishSpin() {

    currentWord = getRandomWord();

    usedWords.push(currentWord);
    publishRocola();

    slotWord.textContent = currentWord;

    slotWord.classList.remove('spinning');

    slotWord.classList.add('selected');


    setTimeout(() => {

        slotWord.classList.remove('selected');

    }, 700);


    instruction.textContent =
        '🎤 ¡Cantá una canción que contenga esta palabra!';


    spinning = false;

    correctBtn.disabled = false;
    wrongBtn.disabled = false;

    renderHistory();

    startTimer();
}


/* ========================================
   CRONÓMETRO
======================================== */

function startTimer() {

    stopTimer();

    timeLeft = 15;

    timerEl.textContent = timeLeft;
    publishRocola();

    timerInterval = setInterval(() => {

        timeLeft--;

        timerEl.textContent = timeLeft;

        // Actualiza también el cronómetro de la TV
        publishRocola();

        if(timeLeft <= 5) {

            timerEl.classList.add('danger');
        }

        if(timeLeft <= 0) {

            stopTimer();

            timerEl.textContent = '0';

            instruction.textContent =
                '⏰ ¡TIEMPO!';

            correctBtn.disabled = false;
            wrongBtn.disabled = false;
        }

    }, 1000);
}


function stopTimer() {

    if(timerInterval) {

        clearInterval(timerInterval);

        timerInterval = null;
    }
}


/* ========================================
   RESULTADOS
======================================== */

function markCorrect() {

    if(!currentWord) return;

    stopTimer();

    result = 'correct';

    instruction.textContent =
        '✓ ¡CORRECTO!';

    correctBtn.disabled = true;
    wrongBtn.disabled = true;

    spinBtn.disabled = false;

    publishRocola();
}


function markWrong() {

    if(!currentWord) return;

    stopTimer();

    result = 'wrong';

    instruction.textContent =
        '✕ INCORRECTO';

    correctBtn.disabled = true;
    wrongBtn.disabled = true;

    spinBtn.disabled = false;

    publishRocola();
}


/* ========================================
   HISTORIAL
======================================== */

function renderHistory() {

    if(!usedWords.length) {

        historyEl.textContent =
            'Ninguna todavía';

        return;
    }

    historyEl.innerHTML =
        usedWords
            .map(word =>
                `<span>${word}</span>`
            )
            .join('');
}


/* ========================================
   BOTONES
======================================== */

spinBtn.addEventListener(
    'click',
    spin
);

correctBtn.addEventListener(
    'click',
    markCorrect
);

wrongBtn.addEventListener(
    'click',
    markWrong
);
const tvBtn =
    document.getElementById('tvBtn');

tvBtn.addEventListener(
    'click',
    openRocolaTV
);
const ROCOLA_STATE_KEY = 'hitmaniaTVState';

const ROCOLA_BC =
    window.BroadcastChannel
        ? new BroadcastChannel('hitmania-tv')
        : null;

let rocolaTVWindow = null;


function rocolaSnapshot() {

    return {
        view: 'rocola',

        updatedAt: Date.now(),

        spinning: spinning,

        word: currentWord,

        timeLeft: timeLeft,

        result: result
    };
}


function sendRocolaState(s) {

    try {
        localStorage.setItem(
            ROCOLA_STATE_KEY,
            JSON.stringify(s)
        );
    } catch {}

    try {
        ROCOLA_BC?.postMessage(s);
    } catch {}

    try {
        if(
            rocolaTVWindow &&
            !rocolaTVWindow.closed
        ) {
            rocolaTVWindow.postMessage({
                type: 'HITMANIA_STATE',
                state: s
            }, location.origin);
        }
    } catch {}

    fetch('/estado?t=' + Date.now(), {
        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify(s),

        cache: 'no-store'

    }).catch(() => {});
}


function publishRocola() {

    sendRocolaState(
        rocolaSnapshot()
    );
}


function openRocolaTV() {

    rocolaTVWindow = window.open(
        '/tv-v3.html?ts=' + Date.now(),
        'hitmania_tv'
    );

    setTimeout(() => {
        publishRocola();
    }, 700);
}
