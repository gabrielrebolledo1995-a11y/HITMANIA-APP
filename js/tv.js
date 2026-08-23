const DEFAULT_CONFIG= {
    showTimer:true, animations:true
}
;
let tvConfig= {
    ...DEFAULT_CONFIG
}
;
async function loadTVConfig() {
    try {
        let r=await fetch('/configuracion?t='+Date.now(), {
            cache:'no-store'
        }
        );
        if(r.ok)tvConfig= {
            ...DEFAULT_CONFIG, ...await r.json()
        }
    } catch {
    }
    let tb=document.querySelector('.timer')?.parentElement;
    if(tb)tb.style.display=tvConfig.showTimer === false?'none':'';
    document.body.classList.toggle('no-animations', tvConfig.animations === false)
}
loadTVConfig();
const KEY="hitmaniaTVState";
const channel=("BroadcastChannel" in window)?new BroadcastChannel("hitmania-tv"):null;
let last=0;
let lastRouletteId=0;
function applyState(s) {
    try {
        if(!s)return;

if(s.view === 'youtube-karaoke') {
    last=s.updatedAt || Date.now();
    team1Name.textContent=s.team1 || "Equipo 1";
    team2Name.textContent=s.team2 || "Equipo 2";
    score1.textContent=s.s1 ?? 0;
    score2.textContent=s.s2 ?? 0;
    return;
}
        last=s.updatedAt || Date.now();
        team1Name.textContent=s.team1 || "Equipo 1";
        team2Name.textContent=s.team2 || "Equipo 2";
        score1.textContent=s.s1 ?? 0;
        score2.textContent=s.s2 ?? 0;
        roundTitle.textContent="RONDA "+(s.round || 1);
        categoryName.textContent=s.category || "MÚSICA GENERAL";
        timer.textContent=s.time ?? 30;
        timer.className="timer"+((s.time ?? 30) <= 5?" danger":(s.time ?? 30) <= 10?" warning":"");
        bottomMessage.textContent=s.message || "";
        if(s.rouletteId && s.rouletteId !== lastRouletteId) {
            lastRouletteId=s.rouletteId;
            runRoulette(s.rouletteCategories || [], s.rouletteWinner || s.category || "MÚSICA GENERAL", s.rouletteTargetRotation || 2160);
        }
        if (s.revealed && s.song) {
    hiddenAnswer.style.display = "none";

    answerTitle.textContent = s.song?.title || "";
    answerArtist.textContent = s.song?.artist || "";

    answerTitle.style.display = "flex";
    answerArtist.style.display = "flex";

    answerTitle.classList.remove("answer-reveal");
    answerArtist.classList.remove("artist-reveal");

    void answerTitle.offsetWidth;

    answerTitle.classList.add("answer-reveal");
    answerArtist.classList.add("artist-reveal");

} else {
    hiddenAnswer.style.display = "block";

    answerTitle.style.display = "none";
    answerArtist.style.display = "none";

    answerTitle.classList.remove("answer-reveal");
    answerArtist.classList.remove("artist-reveal");
}
    } catch(e) {
    }
}
function drawRoulette(canvas, categories) {
    const ctx=canvas.getContext("2d"), size=canvas.width, center=size/2, radius=center-8, slice=Math.PI*2/categories.length;
    const colors = [
    ["#471c86", "#ad4cff"],
    ["#063d8f", "#19bfff"],
    ["#651480", "#e04dff"],
    ["#005a70", "#20e0ff"],
    ["#30206e", "#8156ff"],
    ["#07488d", "#2d8dff"],
    ["#7a1c63", "#e14d9e"],
    ["#24175d", "#6246d9"]
];

ctx.clearRect(0, 0, size, size);

categories.forEach((category, index) => {
    const start = -Math.PI / 2 + index * slice;
    const end = start + slice;
    const angle = start + slice / 2;

    const gradient = ctx.createRadialGradient(
        center,
        center,
        radius * 0.18,
        center,
        center,
        radius
    );

    const pair = colors[index % colors.length];

    gradient.addColorStop(0, pair[0]);
    gradient.addColorStop(0.68, pair[1]);
    gradient.addColorStop(1, pair[0]);

    ctx.beginPath();
    ctx.moveTo(center, center);
    ctx.arc(center, center, radius, start, end);
    ctx.closePath();

    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.strokeStyle = "rgba(235, 225, 255, .82)";
    ctx.lineWidth = 2;
    ctx.stroke();
        ctx.save();
        ctx.translate(center, center);
        ctx.rotate(angle);
        ctx.translate(radius*.70, 0);
        ctx.rotate(Math.PI/2);
        ctx.fillStyle="#fff";
        ctx.textAlign="center";
        ctx.textBaseline="middle";
        const fs=categories.length >= 14?13:15;
        ctx.font=`900 ${fs}px Arial`;
        ctx.shadowColor="rgba(0,0,0,.95)";
        ctx.shadowBlur=6;
        const words=category.split(" "), lines=[];
        let line="";
        const maxWidth=radius*.28;
        words.forEach(word => {
            const test=line?line+" "+word:word;
            if(ctx.measureText(test).width>maxWidth && line) {
                lines.push(line);
                line=word
            } else line=test
        }
        );
        if(line)lines.push(line);
        const shown=lines.slice(0, 3), lh=fs*1.08;
        shown.forEach((text, i) => ctx.fillText(text, 0, (i-(shown.length-1)/2)*lh));
        ctx.restore();
    }
    );
    ctx.beginPath();
    ctx.arc(center, center, radius*.17, 0, Math.PI*2);
    ctx.fillStyle="#0b0b20";
    ctx.fill();
    ctx.strokeStyle="rgba(255,255,255,.8)";
    ctx.lineWidth=5;
    ctx.stroke();
}
function runRoulette(categories, winner, targetRotation) {
    const overlay = document.getElementById("newRouletteOverlay");
    const frame = document.getElementById("newRouletteFrame");

    if (!overlay || !frame) return;

    overlay.style.display = "block";

    setTimeout(() => {
        if (frame.contentWindow?.HitmaniaNewRoulette) {
            frame.contentWindow.HitmaniaNewRoulette.run(winner);
        }
    }, 300);

    setTimeout(() => {
        overlay.style.display = "none";
    }, 9500);
}
function paint() {
    try {
        const s=JSON.parse(localStorage.getItem(KEY) || "null");
        if(s && (s.updatedAt || 0) > last) applyState(s);
    } catch(e) {
    }
}
window.addEventListener("storage", paint);
window.addEventListener("message", event => {
    if(event.origin !== location.origin)return;
    if(event.data?.type === "HITMANIA_STATE")applyState(event.data.state);
}
);
if(channel)channel.onmessage=event => applyState(event.data);
setInterval(paint, 300);
async function pollServerState() {
    try {
        const response=await fetch("/estado?t="+Date.now(), {
            cache:"no-store"
        }
        );
        if(response.ok) {
            const state=await response.json();
            if(state && Object.keys(state).length)applyState(state);
        }
    } catch(e) {
    }
}
setInterval(pollServerState, 250);
pollServerState();
paint();
try {
    window.opener?.postMessage( {
        type:"HITMANIA_TV_READY"
    }
    , location.origin)
} catch(e) {
}
