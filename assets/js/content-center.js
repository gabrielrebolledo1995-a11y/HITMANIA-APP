document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("contentGrid");
    const categoryView = document.getElementById("categoryView");
    const categoryTitle = document.getElementById("categoryTitle");
    const categoryInfo = document.getElementById("categoryInfo");
    const categorySongsContainer = document.getElementById("categorySongs");
    const categorySearch = document.getElementById("categorySearch");
    const backButton = document.getElementById("backToCategories");

    const defaultSongs = [
        ["ROCK NACIONAL", "De música ligera", "Soda Stereo", 12],
        ["REGGAETÓN", "Gasolina", "Daddy Yankee", 18],
        ["PLENA URUGUAYA", "Mayonesa", "Chocolate", 25],
        ["HITS DE LOS 80", "Livin’ on a Prayer", "Bon Jovi", 60],
        ["HITS DE LOS 90", "I Want It That Way", "Backstreet Boys", 45],
        ["HITS DE LOS 2000", "Color esperanza", "Diego Torres", 25],
        ["CUMBIA ARGENTINA", "Bombón asesino", "Los Palmeras", 30],
        ["CUARTETO", "La mano de Dios", "Rodrigo", 20],
        ["POP INTERNACIONAL", "Shape of You", "Ed Sheeran", 40],
        ["BALADAS", "Corazón partío", "Alejandro Sanz", 35],
        ["PELÍCULAS", "My Heart Will Go On", "Celine Dion", 55],
        ["SERIES Y TV", "I’ll Be There for You", "The Rembrandts", 8],
        ["DISNEY", "Hakuna Matata", "El Rey León", 20],
        ["ELECTRÓNICA", "Titanium", "David Guetta ft. Sia", 45],
        ["MÚSICA LATINA", "La camisa negra", "Juanes", 25],
        ["HITS ACTUALES", "Flowers", "Miley Cyrus", 35]
    ].map((song, index) => ({
        id: `default-${index}`,
        category: song[0],
        title: song[1],
        artist: song[2],
        start: song[3],
        spotify: ""
    }));

    let songs = defaultSongs;

    try {
        const savedSongs = JSON.parse(
            localStorage.getItem("hitmaniaLibrary")
        );

        if (Array.isArray(savedSongs) && savedSongs.length > 0) {
            songs = savedSongs;
        }
    } catch {
        console.warn("El navegador bloqueó localStorage.");
    }

    const params = new URLSearchParams(window.location.search);
    const selectedCategory = params.get("category");

    function escapeHtml(text) {
        return String(text ?? "").replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]);
    }

    function showCategory(category) {
        grid.style.display = "none";
        categoryView.style.display = "block";
        categoryTitle.textContent = category;

        const categorySongs = songs.filter(song =>
            String(song.category || "").trim().toUpperCase() ===
            category.trim().toUpperCase()
        );

        categoryInfo.textContent =
            `${categorySongs.length} ${
                categorySongs.length === 1 ? "canción" : "canciones"
            }`;

        function renderSongs() {
            const query = categorySearch.value.trim().toLowerCase();

            const filteredSongs = categorySongs.filter(song =>
                `${song.title} ${song.artist}`
                    .toLowerCase()
                    .includes(query)
            );

            categorySongsContainer.innerHTML = filteredSongs.map(song => `
    <div class="content-card">
        <h3>🎵 ${escapeHtml(song.title)}</h3>

        <p>
            ${escapeHtml(song.artist)} ·
            comienza en ${Number(song.start) || 0}s
        </p>

        <button
            class="btn"
            onclick="addSongFromContent('${song.id}')"
        >
            ➕ Agregar a la cola
        </button>
    </div>
`).join("") || "<p>No se encontraron canciones.</p>";
        }

        categorySearch.addEventListener("input", renderSongs);
        renderSongs();
    }

    function showCategories() {
        categoryView.style.display = "none";
        grid.style.display = "grid";

        const categoryCounts = {};

        songs.forEach(song => {
            const category = String(
                song.category || "SIN CATEGORÍA"
            ).trim().toUpperCase();

            categoryCounts[category] =
                (categoryCounts[category] || 0) + 1;
        });

        Object.entries(categoryCounts)
            .sort((a, b) => b[1] - a[1])
            .forEach(([category, count]) => {
                const card = document.createElement("div");

                card.className = "content-card";
                card.innerHTML = `
                    <h3>📁 ${escapeHtml(category)}</h3>
                    <p>
                        ${count}
                        ${count === 1 ? "canción" : "canciones"}
                    </p>
                `;

                card.onclick = () => {
                    location.href =
                        "content-center.html?category=" +
                        encodeURIComponent(category);
                };

                grid.appendChild(card);
            });
    }

    backButton.onclick = () => {
        location.href = "content-center.html";
    };

    if (selectedCategory && selectedCategory !== "all") {
        showCategory(selectedCategory);
    } else {
        showCategories();
    }
    window.addSongFromContent = async function (songId) {
    const song = songs.find(item => String(item.id) === String(songId));

    if (!song) {
        alert("No se encontró la canción.");
        return;
    }

    try {
        const response = await fetch(`/show-queue?t=${Date.now()}`, {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        let queue = Array.isArray(data)
            ? data
            : data && typeof data === "object"
                ? [data]
                : [];

        const alreadyExists = queue.some(item =>
            String(item.id || "") === String(song.id || "") ||
            (
                String(item.title || "").trim().toLowerCase() ===
                    String(song.title || "").trim().toLowerCase() &&
                String(item.artist || "").trim().toLowerCase() ===
                    String(song.artist || "").trim().toLowerCase()
            )
        );

        if (alreadyExists) {
            alert(`“${song.title}” ya está en la cola.`);
            return;
        }

        queue.push({
            id: String(song.id),
            title: song.title,
            artist: song.artist,
            category: song.category,
            start: Number(song.start) || 0,
            spotify: song.spotify || ""
        });

        const saveResponse = await fetch("/show-queue", {
            method: "POST",
            headers: {
                "Content-Type": "application/json; charset=utf-8"
            },
            body: JSON.stringify(queue)
        });

        if (!saveResponse.ok) {
            throw new Error(`HTTP ${saveResponse.status}`);
        }

        alert(`✅ “${song.title}” fue agregada a la cola.`);
    } catch (error) {
        console.error("Error agregando canción a la cola:", error);

        alert(
            "No se pudo agregar la canción. Verificá que la ventana negra de HITMANÍA siga abierta."
        );
    }
};
});