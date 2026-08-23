/**
 * HITMANÍA - Cola del Juego Clásico v10.6.6
 *
 * Fuente única de verdad: show-queue.json, administrado por server.ps1.
 * No usa localStorage para evitar colas viejas o desincronizadas.
 */

let showQueue = [];
let draggedShowIndex = null;
let toastTimer = null;
const ESTIMATED_MINUTES_PER_SONG = 4;

function normalizeClassicQueue(value) {
    if (!Array.isArray(value)) return [];
    return value
        .filter(item => item && String(item.title || '').trim())
        .map((item, index) => ({
            id: String(item.id || `classic-${index}-${Date.now()}`),
            title: String(item.title || '').trim(),
            artist: String(item.artist || '').trim(),
            category: String(item.category || '').trim(),
            start: Number(item.start) || 0,
            spotify: String(item.spotify || '').trim()
        }));
}

function slug(value) {
    return String(value || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'item';
}

async function loadShowQueue(message = '') {
    try {
        const response = await fetch(`/show-queue?t=${Date.now()}`, { cache: 'no-store' });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        showQueue = normalizeClassicQueue(await response.json());
        renderShowQueue(message);
        return true;
    } catch (error) {
        showQueue = [];
        renderShowQueue('No se pudo leer la cola. Abrí HITMANÍA con Iniciar HITMANIA.bat.');
        console.error('Error leyendo show-queue.json:', error);
        return false;
    }
}

async function saveShowQueue(message) {
    // La interfaz se actualiza inmediatamente.
    renderShowQueue('Guardando...');

    try {
        const response = await fetch('/show-queue', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json; charset=utf-8' },
            body: JSON.stringify(showQueue)
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const result = await response.json().catch(() => ({ ok: true }));
        if (result.ok === false) throw new Error(result.error || 'save_failed');

        renderShowQueue(message);

        // Aviso instantáneo opcional. El Conductor igualmente vuelve a leer el JSON.
        if ('BroadcastChannel' in window) {
            const channel = new BroadcastChannel('hitmania-classic-queue');
            channel.postMessage({ type: 'CLASSIC_QUEUE_UPDATED', queue: showQueue });
            channel.close();
        }
        return true;
    } catch (error) {
        renderShowQueue('No se pudo guardar. Verificá que la ventana negra de HITMANÍA siga abierta.');
        console.error('Error guardando show-queue.json:', error);
        return false;
    }
}

function sameClassicSong(a, b) {
    if (a.id && b.id && String(a.id) === String(b.id)) return true;
    return slug(a.title) === slug(b.title) && slug(a.artist) === slug(b.artist);
}

async function addSongToShow(songIndex) {
    const song = songs[songIndex];
    if (!song) return;

    // Antes de agregar, releemos el archivo para trabajar con la lista real.
    await loadShowQueue();

    const item = {
        id: String(song.id || `classic-${slug(song.title)}-${slug(song.artist)}`),
        title: song.title,
        artist: song.artist,
        category: song.category,
        start: Number(song.start) || 0,
        spotify: song.spotify || ''
    };

    if (showQueue.some(existing => sameClassicSong(existing, item))) {
        renderShowQueue(`“${song.title}” ya está en la cola.`);
        showQueueToastMessage('Ya estaba agregada', song.title, 'warning');
        return;
    }

    showQueue.push(item);
    const saved = await saveShowQueue('Canción agregada al final de la cola.');
    if (saved) showQueueToastMessage('Agregada al juego clásico', song.title, 'success');
}

async function moveShowItem(index, direction) {
    const target = index + direction;
    if (target < 0 || target >= showQueue.length) return;
    [showQueue[index], showQueue[target]] = [showQueue[target], showQueue[index]];
    await saveShowQueue('Orden actualizado.');
}

async function removeShowItem(index) {
    if (index < 0 || index >= showQueue.length) return;
    const [removed] = showQueue.splice(index, 1);
    const saved = await saveShowQueue('Canción eliminada de la cola.');
    if (saved && removed) showQueueToastMessage('Quitada del juego clásico', removed.title, 'neutral');
}

async function clearShowQueue() {
    if (!showQueue.length) return;
    if (!confirm('¿Vaciar toda la Cola del Juego Clásico?')) return;
    showQueue = [];
    const saved = await saveShowQueue('Cola vaciada.');
    if (saved) showQueueToastMessage('Cola vaciada', 'La ronda clásica quedó sin canciones.', 'neutral');
}

function renderShowQueue(message = '') {
    const rowsEl = document.getElementById('showQueueRows');
    const statsEl = document.getElementById('showQueueStats');
    const summaryEl = document.getElementById('showQueueSummary');
    if (!rowsEl || !statsEl || !summaryEl) return;

    const count = showQueue.length;
    summaryEl.textContent = `${count} ${count === 1 ? 'canción' : 'canciones'} · ${count * ESTIMATED_MINUTES_PER_SONG} min aprox.`;

    if (!count) {
        rowsEl.innerHTML = '<div class="queueEmpty">Todavía no agregaste canciones.<br>Usá el botón <b>➕ Agregar</b> de la biblioteca.</div>';
        statsEl.textContent = message || 'La cola está vacía';
        return;
    }

    rowsEl.innerHTML = showQueue.map((item, index) => `
        <div class="queueRow" draggable="true" data-index="${index}"
             ondragstart="startShowDrag(event, ${index})"
             ondragover="allowShowDrop(event)"
             ondrop="dropShowItem(event, ${index})"
             ondragend="endShowDrag(event)">
            <div class="queueDrag" title="Arrastrar para reordenar">⋮⋮</div>
            <div class="queueNumber">${String(index + 1).padStart(2, '0')}</div>
            <div class="queueInfo">
                <b>${esc(item.title)}</b>
                <div class="meta">${esc(item.artist)} · ${esc(item.category)}</div>
            </div>
            <div class="queueActions">
                <button class="small queueMove" title="Subir" onclick="moveShowItem(${index}, -1)" ${index === 0 ? 'disabled' : ''}>↑</button>
                <button class="small queueMove" title="Bajar" onclick="moveShowItem(${index}, 1)" ${index === count - 1 ? 'disabled' : ''}>↓</button>
                <button class="small queueDelete" title="Quitar" onclick="removeShowItem(${index})">🗑</button>
            </div>
        </div>
    `).join('');

    statsEl.textContent = message || `${count} ${count === 1 ? 'canción preparada' : 'canciones preparadas'} · guardado en show-queue.json`;
}

function startShowDrag(event, index) {
    draggedShowIndex = index;
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', String(index));
    event.currentTarget.classList.add('dragging');
}

function allowShowDrop(event) {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    event.currentTarget.classList.add('dragOver');
}

async function dropShowItem(event, targetIndex) {
    event.preventDefault();
    event.currentTarget.classList.remove('dragOver');
    const sourceIndex = draggedShowIndex ?? Number(event.dataTransfer.getData('text/plain'));
    if (!Number.isInteger(sourceIndex) || sourceIndex === targetIndex) return;
    const [moved] = showQueue.splice(sourceIndex, 1);
    const correctedTarget = sourceIndex < targetIndex ? targetIndex - 1 : targetIndex;
    showQueue.splice(correctedTarget, 0, moved);
    draggedShowIndex = null;
    await saveShowQueue('Orden actualizado arrastrando.');
}

function endShowDrag(event) {
    draggedShowIndex = null;
    event.currentTarget.classList.remove('dragging');
    document.querySelectorAll('.queueRow.dragOver').forEach(row => row.classList.remove('dragOver'));
}

function showQueueToastMessage(title, songTitle, tone = 'success') {
    const toastEl = document.getElementById('showQueueToast');
    if (!toastEl) return;
    clearTimeout(toastTimer);
    toastEl.className = `showQueueToast ${tone} visible`;
    toastEl.innerHTML = `<strong>${esc(title)}</strong><span>${esc(songTitle)}</span>`;
    toastEl.style.display = 'grid';
    toastTimer = setTimeout(() => {
        toastEl.classList.remove('visible');
        setTimeout(() => { toastEl.style.display = 'none'; }, 220);
    }, 1800);
}

loadShowQueue();
