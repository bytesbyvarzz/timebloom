
const STORAGE_KEY = "timebloom_countdowns";

let countdowns = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let activeCountdown = null;
let editingId = null;
let timerInterval = null;
let sharedCountdown = null;

const $ = id => document.getElementById(id);

const titleInput = $("titleInput");
const dateInput = $("dateInput");
const messageInput = $("messageInput");
const themeInput = $("themeInput");
const colorInput = $("colorInput");
const fontInput = $("fontInput");

function saveStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(countdowns));
}

function createCountdown() {
    const title = titleInput.value.trim();
    const date = new Date(dateInput.value).getTime();
    const message = messageInput.value.trim();

    if (!title || !dateInput.value || !Number.isFinite(date)) {
        alert("Please enter a title and target date.");
        return;
    }

    if (date <= Date.now()) {
        alert("Please choose a future date and time.");
        return;
    }

    const item = {
        id: editingId || crypto.randomUUID(),
        title,
        date,
        message,
        theme: themeInput.value,
        color: colorInput.value,
        font: fontInput.value
    };

    if (editingId) {
        countdowns = countdowns.map(c =>
            c.id === editingId ? item : c
        );
        editingId = null;
    } else {
        countdowns.push(item);
    }

    saveStorage();
    displayCountdown(item);
    renderSavedCountdowns();
    clearForm();
}

function clearForm() {
    titleInput.value = "";
    dateInput.value = "";
    messageInput.value = "";
    themeInput.value = "pink";
    colorInput.value = "#fff0f5";
    fontInput.value = "Poppins";
    editingId = null;
    $("createBtn").textContent = "Create Countdown";
}

function displayCountdown(item) {
    activeCountdown = item;

    $("previewTitle").textContent = item.title;
    $("previewMessage").textContent =
        item.message || "Your special moment is waiting ✨";

    applyAppearance(item);
    updateTimer();
    
    clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 1000);

    $("preview").scrollIntoView({ behavior: "smooth" });
}

function updateTimer() {
    if (!activeCountdown) return;

    const remaining = activeCountdown.date - Date.now();

    if (remaining <= 0) {
        $("days").textContent = "00";
        $("hours").textContent = "00";
        $("minutes").textContent = "00";
        $("seconds").textContent = "00";
        $("previewMessage").textContent = "The special moment is here! 🎉";

        clearInterval(timerInterval);
        return;
    }

    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining % 86400000) / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);

    $("days").textContent = String(days).padStart(2, "0");
    $("hours").textContent = String(hours).padStart(2, "0");
    $("minutes").textContent = String(minutes).padStart(2, "0");
    $("seconds").textContent = String(seconds).padStart(2, "0");
}

function applyAppearance(item) {
    const themes = {
        pink: ["#fff0f5", "#bd7299"],
        lavender: ["#f1edff", "#8976bd"],
        blue: ["#eaf5ff", "#6699c5"],
        beige: ["#f7f0e5", "#a68b65"],
        mint: ["#e9f8f1", "#65a58a"]
    };

    const selected = themes[item.theme] || themes.pink;

    document.body.style.background =
        `linear-gradient(135deg, ${selected[0]}, white)`;

    document.body.style.fontFamily =
        `'${item.font}', sans-serif`;

    $("preview").style.backgroundColor = item.color;
    $("previewTitle").style.color = selected[1];
}

function renderSavedCountdowns() {
    const list = $("savedList");
    list.innerHTML = "";

    if (countdowns.length === 0) {
        list.innerHTML =
            '<p class="empty">No countdowns saved yet 🌷</p>';
        return;
    }

    countdowns.forEach(item => {
        const row = document.createElement("div");
        row.className = "saved-item";

        const name = document.createElement("strong");
        name.textContent = item.title;

        const actions = document.createElement("div");

        const view = document.createElement("button");
        view.textContent = "View";
        view.onclick = () => displayCountdown(item);

        const edit = document.createElement("button");
        edit.textContent = "Edit";
        edit.className = "secondary";
        edit.onclick = () => editCountdown(item.id);

        const remove = document.createElement("button");
        remove.textContent = "Delete";
        remove.className = "danger";
        remove.onclick = () => deleteCountdown(item.id);

        actions.append(view, edit, remove);
        row.append(name, actions);
        list.appendChild(row);
    });
}

function editCountdown(id) {
    const item = countdowns.find(c => c.id === id);
    if (!item) return;

    editingId = id;

    titleInput.value = item.title;
    dateInput.value = new Date(item.date)
        .toISOString().slice(0, 16);
    messageInput.value = item.message;
    themeInput.value = item.theme;
    colorInput.value = item.color;
    fontInput.value = item.font;

    $("createBtn").textContent = "Save Changes";

    $("editor").scrollIntoView({ behavior: "smooth" });
}

function deleteCountdown(id) {
    if (!confirm("Delete this countdown?")) return;

    countdowns = countdowns.filter(c => c.id !== id);

    if (activeCountdown?.id === id) {
        activeCountdown = null;
        clearInterval(timerInterval);
        $("previewTitle").textContent = "Choose a countdown";
        $("previewMessage").textContent = "";
        ["days", "hours", "minutes", "seconds"].forEach(id => {
            $(id).textContent = "00";
        });
    }

    saveStorage();
    renderSavedCountdowns();
}

function resetForm() {
    clearForm();
}

async function shareCountdown() {
    if (!activeCountdown) {
        alert("Please select a countdown first.");
        return;
    }

    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set(
        "share",
        encodeURIComponent(JSON.stringify(activeCountdown))
    );

    try {
        await navigator.clipboard.writeText(url.href);
        alert("Countdown link copied! Share it with others 🌷");
    } catch {
        prompt("Copy your countdown link:", url.href);
    }
}

function loadSharedCountdown() {
    const params = new URLSearchParams(window.location.search);
    const data = params.get("share");

    if (!data) return;

    try {
        sharedCountdown = JSON.parse(
            decodeURIComponent(data)
        );

        if (
            !sharedCountdown.title ||
            !Number.isFinite(sharedCountdown.date) ||
            !sharedCountdown.theme
        ) {
            throw new Error("Invalid countdown");
        }

        displayCountdown(sharedCountdown);
        $("saveSharedBtn").hidden = false;
    } catch {
        alert("This countdown link is invalid.");
    }
}

function saveShared() {
    if (!sharedCountdown) return;

    const copy = {
        ...sharedCountdown,
        id: crypto.randomUUID()
    };

    countdowns.push(copy);
    saveStorage();
    renderSavedCountdowns();

    alert("Countdown saved to your collection! 💗");
    $("saveSharedBtn").hidden = true;
}

$("createBtn").addEventListener("click", createCountdown);
$("resetBtn").addEventListener("click", resetForm);
$("shareBtn").addEventListener("click", shareCountdown);
$("saveSharedBtn").addEventListener("click", saveShared);

renderSavedCountdowns();
loadSharedCountdown();
