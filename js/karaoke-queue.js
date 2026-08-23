/**
 * HITMANÍA - Cola del Juego Karaoke v10.5
 *
 * Cola independiente de la ronda clásica.
 * Se guarda en karaoke-queue.json.
 */

let karaokeQueue = [];
let draggedKaraokeIndex = null;
const KARAOKE_QUEUE_CACHE_KEY='hitmaniaKaraokeQueueV2';
const LEGACY_KARAOKE_QUEUE_KEY='hitmaniaKaraokeQueueCache';
const karaokeQueueChannel=('BroadcastChannel' in window)
    ? new BroadcastChannel('hitmania-karaoke-queue')
    : null;
let karaokeToastTimer = null;
const ESTIMATED_MINUTES_PER_KARAOKE = 4;

async function loadKaraokeQueue() {
    try {
    for (const key of [KARAOKE_QUEUE_CACHE_KEY, LEGACY_KARAOKE_QUEUE_KEY]) {
        const raw = localStorage.getItem(key);
        if (raw === null) continue;

        const cached = JSON.parse(raw);

        if (Array.isArray(cached)) {
            karaokeQueue = cached.filter(item => item && item.title);
            renderKaraokeQueue();
            return;
        }
    }
} catch (e) {
    console.log('localStorage de Karaoke no disponible, usando karaoke-queue.json');
}

    try {
        const response = await fetch(`/karaoke-queue?t=${Date.now()}`, {cache:'no-store'});
        if (!response.ok) throw new Error('No se pudo leer la cola Karaoke');
        const data = await response.json();
        karaokeQueue = Array.isArray(data) ? data.filter(item => item && item.title) : [];
    } catch (error) {
        karaokeQueue = [];
        console.warn('Cola Karaoke:', error);
    }
    try {
    localStorage.setItem(KARAOKE_QUEUE_CACHE_KEY, JSON.stringify(karaokeQueue));
    localStorage.setItem(LEGACY_KARAOKE_QUEUE_KEY, JSON.stringify(karaokeQueue));
} catch (e) {
    console.log('localStorage de Karaoke no disponible, guardando en karaoke-queue.json');
}
    renderKaraokeQueue();
}

async function saveKaraokeQueue() {
    localStorage.setItem(KARAOKE_QUEUE_CACHE_KEY, JSON.stringify(karaokeQueue));
    localStorage.setItem(LEGACY_KARAOKE_QUEUE_KEY, JSON.stringify(karaokeQueue));
    karaokeQueueChannel?.postMessage({type:'KARAOKE_QUEUE_UPDATED', queue:karaokeQueue});
    window.dispatchEvent(new CustomEvent('hitmania-karaoke-queue-updated', {detail:karaokeQueue}));

    try {
        const response = await fetch('/karaoke-queue', {
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify(karaokeQueue)
        });
        if (!response.ok) throw new Error('No se pudo guardar el respaldo JSON');
        return true;
    } catch (error) {
        console.warn('La cola Karaoke funciona con la copia local; no se pudo actualizar karaoke-queue.json.', error);
        return false;
    }
}

async function addKaraokeToQueue(karaokeId) {
    const item = kLibrary.find(karaoke => karaoke.id === karaokeId);
    if (!item) return;

    if (karaokeQueue.some(karaoke => karaoke.id === item.id)) {
        const statsEl = document.getElementById('karaokeQueueStats');
        if (statsEl) statsEl.textContent = `“${item.title}” ya está en la cola Karaoke.`;
        karaokeQueueToastMessage('Ya estaba agregada', item.title, 'warning');
        return;
    }

    karaokeQueue.push({
        id:item.id,
        title:item.title,
        artist:item.artist,
        category:item.category,
        url:item.url || '',
        videoId:item.videoId || '',
        startAt:Number(item.startAt) || 0,
        challengeAt:Number(item.challengeAt) || 0
    });

    await persistKaraokeQueue('Karaoke agregado al final de la cola.');
    karaokeQueueToastMessage('Agregado a Karaoke', item.title, 'success');
}

async function moveKaraokeQueueItem(index, direction) {
    const target = index + direction;
    if (target < 0 || target >= karaokeQueue.length) return;
    [karaokeQueue[index], karaokeQueue[target]] = [karaokeQueue[target], karaokeQueue[index]];
    await persistKaraokeQueue('Orden actualizado.');
}

async function removeKaraokeQueueItem(index) {
    if (index < 0 || index >= karaokeQueue.length) return;
    const [removed] = karaokeQueue.splice(index, 1);
    await persistKaraokeQueue('Karaoke eliminado de la cola.');
    if (removed) karaokeQueueToastMessage('Quitado de Karaoke', removed.title, 'neutral');
}

async function clearKaraokeQueue() {
    if (!karaokeQueue.length) return;
    if (!confirm('¿Vaciar toda la Cola del Juego Karaoke?')) return;
    karaokeQueue = [];
    await persistKaraokeQueue('Cola Karaoke vaciada.');
    karaokeQueueToastMessage('Cola vaciada', 'La ronda Karaoke quedó sin canciones.', 'neutral');
}

async function persistKaraokeQueue(message) {
    const backedUp = await saveKaraokeQueue();
    renderKaraokeQueue(backedUp ? message : `${message} Guardada en el navegador.`);
}

function renderKaraokeQueue(message = '') {
    const rowsEl = document.getElementById('karaokeQueueRows');
    const statsEl = document.getElementById('karaokeQueueStats');
    if (!rowsEl || !statsEl) return;
    updateKaraokeQueueSummary();

    if (!karaokeQueue.length) {
        rowsEl.innerHTML = '<div class="queueEmpty">Todavía no agregaste karaokes.<br>Usá el botón <b>➕ Agregar</b> de la Biblioteca Karaoke.</div>';
        statsEl.textContent = message || 'La cola Karaoke está vacía';
        return;
    }

    rowsEl.innerHTML = karaokeQueue.map((item, index) => `
        <div class="queueRow" draggable="true" data-index="${index}"
             ondragstart="startKaraokeDrag(event, ${index})"
             ondragover="allowKaraokeDrop(event)"
             ondrop="dropKaraokeItem(event, ${index})"
             ondragend="endKaraokeDrag(event)">
            <div class="queueDrag" title="Arrastrar para reordenar">⋮⋮</div>
            <div class="queueNumber">${String(index + 1).padStart(2, '0')}</div>
            <div class="queueInfo">
                <b>${esc(item.title)}</b>
                <div class="meta">${esc(item.artist)} · ${esc(item.category)} · desafío ${fmt(item.challengeAt)}</div>
            </div>
            <div class="queueActions">
                <button class="small queueMove" title="Subir" onclick="moveKaraokeQueueItem(${index}, -1)" ${index === 0 ? 'disabled' : ''}>↑</button>
                <button class="small queueMove" title="Bajar" onclick="moveKaraokeQueueItem(${index}, 1)" ${index === karaokeQueue.length - 1 ? 'disabled' : ''}>↓</button>
                <button class="small queueDelete" title="Quitar" onclick="removeKaraokeQueueItem(${index})">🗑</button>
            </div>
        </div>
    `).join('');

    statsEl.textContent = message || `${karaokeQueue.length} ${karaokeQueue.length === 1 ? 'karaoke preparado' : 'karaokes preparados'} · guardado automático`;
}

function updateKaraokeQueueSummary() {
    const summaryEl = document.getElementById('karaokeQueueSummary');
    if (!summaryEl) return;
    const count = karaokeQueue.length;
    const minutes = count * ESTIMATED_MINUTES_PER_KARAOKE;
    summaryEl.textContent = `${count} ${count === 1 ? 'karaoke' : 'karaokes'} · ${minutes} min aprox.`;
}

function startKaraokeDrag(event, index) {
    draggedKaraokeIndex = index;
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', String(index));
    event.currentTarget.classList.add('dragging');
}

function allowKaraokeDrop(event) {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    event.currentTarget.classList.add('dragOver');
}

async function dropKaraokeItem(event, targetIndex) {
    event.preventDefault();
    event.currentTarget.classList.remove('dragOver');
    const sourceIndex = draggedKaraokeIndex ?? Number(event.dataTransfer.getData('text/plain'));
    if (!Number.isInteger(sourceIndex) || sourceIndex === targetIndex) return;

    const [moved] = karaokeQueue.splice(sourceIndex, 1);
    const correctedTarget = sourceIndex < targetIndex ? targetIndex - 1 : targetIndex;
    karaokeQueue.splice(correctedTarget, 0, moved);
    draggedKaraokeIndex = null;
    await persistKaraokeQueue('Orden actualizado arrastrando.');
}

function endKaraokeDrag(event) {
    draggedKaraokeIndex = null;
    event.currentTarget.classList.remove('dragging');
    document.querySelectorAll('#karaokeQueueRows .queueRow.dragOver').forEach(row => row.classList.remove('dragOver'));
}

function karaokeQueueToastMessage(title, songTitle, tone = 'success') {
    const toastEl = document.getElementById('karaokeQueueToast');
    if (!toastEl) return;
    clearTimeout(karaokeToastTimer);
    toastEl.className = `showQueueToast ${tone} visible`;
    toastEl.innerHTML = `<strong>${esc(title)}</strong><span>${esc(songTitle)}</span>`;
    toastEl.style.display = 'grid';
    karaokeToastTimer = setTimeout(() => {
        toastEl.classList.remove('visible');
        setTimeout(() => { toastEl.style.display = 'none'; }, 220);
    }, 1800);
}

loadKaraokeQueue();
