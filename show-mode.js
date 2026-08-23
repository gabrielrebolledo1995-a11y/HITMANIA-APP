(function() {
    'use strict';
    function ready(fn) {
        if(document.readyState === 'loading')document.addEventListener('DOMContentLoaded', fn);
        else fn();
    }
    ready(function() {
        try {
            var stages=[ {
                label:'1 de 8 · Ruleta', button:'🎡 GIRAR RULETA', help:'La ruleta aparecerá en la TV.', run:function() {
                    return window.spin && window.spin();
                }
            }
            , {
                label:'2 de 8 · Canción', button:'🎵 SORTEAR CANCIÓN', help:'La canción quedará visible solo para el conductor.', run:function() {
                    return window.pick && window.pick();
                }
            }
            , {
                label:'3 de 8 · Spotify', button:'▶ ABRIR SPOTIFY', help:'Abrí la canción exacta o su búsqueda.', run:function() {
                    return window.spotify && window.spotify();
                }
            }
            , {
                label:'4 de 8 · TV', button:'📺 ENVIAR A TV', help:'La respuesta continuará oculta.', run:function() {
                    return window.sendRound && window.sendRound();
                }
            }
            , {
                label:'5 de 8 · Tiempo', button:'⏱ INICIAR CRONÓMETRO', help:'Comienza la cuenta regresiva.', run:function() {
                    return window.startTimer && window.startTimer();
                }
            }
            , {
                label:'6 de 8 · Pausa', button:'⏹ DETENER TIEMPO', help:'Asigná los puntos desde el panel normal.', run:function() {
                    return window.pauseTimer && window.pauseTimer();
                }
            }
            , {
                label:'7 de 8 · Respuesta', button:'👁 REVELAR RESPUESTA', help:'La canción y el artista aparecerán en la TV.', run:function() {
                    return window.reveal && window.reveal();
                }
            }
            , {
                label:'8 de 8 · Ronda', button:'➡ SIGUIENTE RONDA', help:'Limpia la pantalla y prepara la ronda siguiente.', run:function() {
                    return window.nextRound && window.nextRound();
                }
            }
            ];
            var stage=0;
            var dock=document.createElement('div');
            dock.id='hm-show-dock';
            dock.innerHTML='<button id="hm-show-toggle">🎬 ABRIR MODO SHOW</button><div id="hm-show-panel"><div class="hm-show-title">MODO SHOW · CONTROLES GUIADOS</div><div id="hm-show-stage"></div><button id="hm-show-main"></button><div id="hm-show-help"></div><div class="hm-show-row"><button id="hm-show-back">← PASO ANTERIOR</button><button id="hm-show-reset">REINICIAR SHOW</button></div></div>';
            document.body.appendChild(dock);
            var toggle=document.getElementById('hm-show-toggle'), panel=document.getElementById('hm-show-panel'), main=document.getElementById('hm-show-main'), stageEl=document.getElementById('hm-show-stage'), help=document.getElementById('hm-show-help');
            function render() {
                var s=stages[stage];
                stageEl.textContent=s.label;
                main.textContent=s.button;
                help.textContent=s.help;
            }
            toggle.addEventListener('click', function() {
                panel.classList.toggle('open');
                toggle.textContent=panel.classList.contains('open')?'🎮 CERRAR MODO SHOW':'🎬 ABRIR MODO SHOW';
            }
            );
            main.addEventListener('click', function() {
                try {
                    var result=stages[stage].run();
                    Promise.resolve(result).catch(function(e) {
                        console.error('HITMANIA Show:', e);
                    }
                    );
                    stage=(stage+1)%stages.length;
                    render();
                } catch(e) {
                    console.error('HITMANIA Show:', e);
                    help.textContent='No se pudo ejecutar este paso. Usá los controles manuales.';
                }
            }
            );
            document.getElementById('hm-show-back').addEventListener('click', function() {
                stage=(stage+stages.length-1)%stages.length;
                render();
            }
            );
            document.getElementById('hm-show-reset').addEventListener('click', function() {
                stage=0;
                render();
            }
            );
            render();
        } catch(e) {
            console.error('HITMANIA Show no pudo iniciarse:', e);
        }
    }
    );
}
)();
