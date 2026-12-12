const promptInput = document.getElementById("prompt");
const charCount = document.getElementById("charCount");
const generateBtn = document.getElementById("generateBtn");

const loading = document.getElementById("loading");
const result = document.getElementById("result");
const errorMessage = document.getElementById("errorMessage");

const audioPlayer = document.getElementById("audioPlayer");
const downloadBtn = document.getElementById("downloadBtn");

// Character counter
promptInput.addEventListener("input", () => {
    charCount.textContent = `${promptInput.value.length} / 500`;
});

// Generate music
generateBtn.addEventListener("click", async () => {

    const prompt = promptInput.value.trim();

    result.classList.add("hidden");
    errorMessage.classList.add("hidden");

    if (!prompt) {
        errorMessage.textContent = "Please describe the music you want to generate.";
        errorMessage.classList.remove("hidden");
        return;
    }

    generateBtn.disabled = true;
    generateBtn.textContent = "Generating...";
    loading.classList.remove("hidden");

    try {

        const response = await fetch("/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ prompt: prompt })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Music generation failed.");
        }

        audioPlayer.src = data.audio_url;
        downloadBtn.href = data.audio_url;
        downloadBtn.download = "MelodyAI_Music.wav";

        result.classList.remove("hidden");
        saveToHistory(prompt, data.audio_url);

    } catch (error) {

        errorMessage.textContent = error.message;
        errorMessage.classList.remove("hidden");

    } finally {

        loading.classList.add("hidden");
        generateBtn.disabled = false;
        generateBtn.innerHTML = "<span>✦</span> Generate Music";
    }
});
// Example prompt suggestions
document.querySelectorAll(".suggestion").forEach((button) => {

    button.addEventListener("click", () => {

        promptInput.value = button.dataset.prompt;

        charCount.textContent = `${promptInput.value.length} / 500`;

        promptInput.focus();

    });

});
// Music generation history
function saveToHistory(prompt, audioUrl) {

    let history = JSON.parse(
        localStorage.getItem("melodyHistory") || "[]"
    );

    history.unshift({
        prompt: prompt,
        audioUrl: audioUrl,
        date: new Date().toLocaleString()
    });

    history = history.slice(0, 10);

    localStorage.setItem(
        "melodyHistory",
        JSON.stringify(history)
    );

    displayHistory();
}


// Display saved music
function displayHistory() {

    const historyList = document.getElementById("historyList");

    const history = JSON.parse(
        localStorage.getItem("melodyHistory") || "[]"
    );

    historyList.innerHTML = "";

    if (history.length === 0) {
        historyList.innerHTML =
            '<p class="empty-history">Your music creations will appear here.</p>';
        return;
    }

    history.forEach((item) => {

        const card = document.createElement("div");
        card.className = "history-item";

        const title = document.createElement("p");
        title.textContent = item.prompt;

        const date = document.createElement("small");
        date.textContent = item.date;

        const audio = document.createElement("audio");
        audio.controls = true;
        audio.src = item.audioUrl;

        card.append(title, date, audio);
        historyList.appendChild(card);

    });
}


// Load history when website opens
displayHistory();
// Clear music history
document.getElementById("clearHistoryBtn").addEventListener("click", () => {

    const confirmClear = confirm("Are you sure you want to clear your music history?");

    if (confirmClear) {
        localStorage.removeItem("melodyHistory");
        displayHistory();
    }

});