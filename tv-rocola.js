(() => {

    const overlay = document.createElement('div');
    overlay.id = 'rocolaTVOverlay';

    overlay.innerHTML = `
    <div class="rocolaTVHeader">
        <div class="rocolaTVBrand">HITMANÍA</div>
        <div class="rocolaTVGame">🎰 LA ROCOLA</div>
    </div>

    <div class="jukeboxStage">

        <div class="jukeboxShell">

            <div class="jukeboxArch">
                <div class="jukeboxArchInner">

                    <div class="jukeboxTopGlow"></div>

                    <div class="rocolaTVLabel">
                        PALABRA
                    </div>

                    <div class="rocolaTVWindow">
    <div class="rocolaTVRoller">

        <div id="rocolaTVWordPrev" class="rocolaTVWord ghost">
            AMOR
        </div>

        <div id="rocolaTVWord" class="rocolaTVWord main">
            ¿LISTOS?
        </div>

        <div id="rocolaTVWordNext" class="rocolaTVWord ghost">
            VIDA
        </div>

    </div>
</div>

                    <div id="rocolaTVInstruction">
                        Esperando al conductor...
                    </div>

                    <div class="jukeboxSpeakerArea">

                        <div class="jukeboxSpeaker left">
                            <div class="speakerRing"></div>
                            <div class="speakerCore"></div>
                        </div>

                        <div class="jukeboxCenterPanel">
                            <div class="jukeboxEqualizer">
                                <span></span>
                                <span></span>
                                <span></span>
                                <span></span>
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                        </div>

                        <div class="jukeboxSpeaker right">
                            <div class="speakerRing"></div>
                            <div class="speakerCore"></div>
                        </div>

                    </div>

                </div>
            </div>

            <div class="jukeboxBase">
                <div class="jukeboxBaseLight"></div>
            </div>

        </div>

        <div class="rocolaTVTimerBox">
            <div class="rocolaTVTimerLabel">TIEMPO</div>
            <div id="rocolaTVTimer">15</div>
        </div>

    </div>
`;

    document.body.appendChild(overlay);

    const word = document.getElementById('rocolaTVWord');
    const wordPrev = document.getElementById('rocolaTVWordPrev');
    const wordNext = document.getElementById('rocolaTVWordNext');
    const timer = document.getElementById('rocolaTVTimer');
    const instruction = document.getElementById('rocolaTVInstruction');

    let spinInterval = null;


    function applyRocolaState(s) {

        if(!s || s.view !== 'rocola') {
            overlay.classList.remove('active');
            return;
        }

        overlay.classList.add('active');


        if(s.spinning) {

            instruction.textContent = '🎰 GIRANDO...';

            timer.textContent = '15';
            timer.classList.remove('danger');

            if(!spinInterval) {

                const words = [
                    'AMOR','CORAZÓN','VIDA','NOCHE',
                    'BAILAR','BESO','OJOS','CIELO',
                    'LUNA','SOL','FUEGO','MAR',
                    'TIEMPO','DESTINO','SUEÑO',
                    'PASIÓN','ALMA','MUNDO'
                ];

                spinInterval = setInterval(() => {

                    const randomPrev =
    words[Math.floor(Math.random() * words.length)];

const randomMain =
    words[Math.floor(Math.random() * words.length)];

const randomNext =
    words[Math.floor(Math.random() * words.length)];

wordPrev.textContent = randomPrev;
word.textContent = randomMain;
wordNext.textContent = randomNext;

wordPrev.classList.remove('roll');
word.classList.remove('roll');
wordNext.classList.remove('roll');

void word.offsetWidth;

wordPrev.classList.add('roll');
word.classList.add('roll');
wordNext.classList.add('roll');

                    word.classList.add('spinning');

                }, 80);
            }

            return;
        }


        if(spinInterval) {
            clearInterval(spinInterval);
            spinInterval = null;
        }

        word.classList.remove('spinning');


        if(s.word) {

            if(word.textContent !== s.word) {

                wordPrev.textContent = '';
word.textContent = s.word;
wordNext.textContent = '';

                word.classList.remove('winner');

                void word.offsetWidth;

                word.classList.add('winner');
            }

        } else {

            word.textContent = '¿LISTOS?';
        }


        const time =
            Number.isFinite(Number(s.timeLeft))
                ? Number(s.timeLeft)
                : 15;

        timer.textContent = time;


        if(time <= 5) {
            timer.classList.add('danger');
        } else {
            timer.classList.remove('danger');
        }


        if(s.result === 'correct') {

            instruction.textContent =
                '✓ ¡CORRECTO!';

            instruction.className =
                'rocolaTVInstruction correct';

        }

        else if(s.result === 'wrong') {

            instruction.textContent =
                '✕ INCORRECTO';

            instruction.className =
                'rocolaTVInstruction wrong';

        }

        else if(time <= 0 && s.word) {

            instruction.textContent =
                '🎤 ¡A CANTAR!';

            instruction.className =
                'rocolaTVInstruction singing';

        }

        else if(s.word) {

            instruction.textContent =
                '🎵 PENSÁ UNA CANCIÓN QUE CONTENGA ESTA PALABRA';

            instruction.className =
                'rocolaTVInstruction';

        }

        else {

            instruction.textContent =
                'Esperando al conductor...';

            instruction.className =
                'rocolaTVInstruction';
        }
    }


    window.addEventListener('message', e => {

        if(
            e.origin === location.origin &&
            e.data?.type === 'HITMANIA_STATE'
        ) {
            applyRocolaState(e.data.state);
        }

    });


    if(window.BroadcastChannel) {

        const channel =
            new BroadcastChannel('hitmania-tv');

        channel.addEventListener(
            'message',
            e => applyRocolaState(e.data)
        );
    }


    setInterval(() => {

        try {

            const s = JSON.parse(
                localStorage.getItem('hitmaniaTVState')
                || 'null'
            );

            applyRocolaState(s);

        } catch {}

    }, 350);

})();