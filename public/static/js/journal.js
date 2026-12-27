/* =========================
   JOURNAL VARIABLES
========================= */

const moods = document.querySelectorAll(".mood");

const journalText = document.getElementById("journal-text");

const selectedMoodText = document.getElementById("selected-mood");

const charCount = document.getElementById("char-count");

const saveButton = document.getElementById("save-entry");

const clearButton = document.getElementById("clear-entry");

const successMessage = document.getElementById("success-message");

const entriesContainer = document.getElementById("entries-container");

const prompts = document.querySelectorAll(".prompt");

const todayDate = document.getElementById("today-date");


let selectedMood = "";


/* =========================
   DISPLAY TODAY'S DATE
========================= */

function displayTodayDate() {

    const today = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    todayDate.textContent = today.toLocaleDateString(
        "en-IN",
        options
    );

}

displayTodayDate();


/* =========================
   MOOD SELECTION
========================= */

moods.forEach(function(mood) {

    mood.addEventListener("click", function() {

        moods.forEach(function(item) {

            item.classList.remove("selected");

        });


        this.classList.add("selected");


        selectedMood = this.dataset.mood;


        selectedMoodText.textContent =
            "Selected mood: " + selectedMood;

    });

});


/* =========================
   CHARACTER COUNTER
========================= */

journalText.addEventListener("input", function() {

    const length = journalText.value.length;

    charCount.textContent =
        length + " / 1000";

});


/* =========================
   JOURNAL PROMPTS
========================= */

prompts.forEach(function(prompt) {

    prompt.addEventListener("click", function() {

        const promptText = this.textContent.trim();


        journalText.value =
            promptText + "\n\n";


        journalText.focus();


        updateCharacterCount();

    });

});


/* =========================
   UPDATE CHARACTER COUNT
========================= */

function updateCharacterCount() {

    const length = journalText.value.length;

    charCount.textContent =
        length + " / 1000";

}


/* =========================
   SAVE JOURNAL ENTRY
========================= */

saveButton.addEventListener("click", function() {

    const text = journalText.value.trim();


    if (selectedMood === "") {

        alert("Please select your mood.");

        return;

    }


    if (text === "") {

        alert("Please write something in your journal.");

        return;

    }


    const entry = {

        id: Date.now(),

        date: new Date().toLocaleString(
            "en-IN",
            {
                dateStyle: "medium",
                timeStyle: "short"
            }
        ),

        mood: selectedMood,

        text: text

    };


    let entries =
        JSON.parse(
            localStorage.getItem("journalEntries")
        ) || [];


    entries.unshift(entry);


    localStorage.setItem(
        "journalEntries",
        JSON.stringify(entries)
    );


    showSuccessMessage();


    loadEntries();


    clearForm();

});


/* =========================
   SUCCESS MESSAGE
========================= */

function showSuccessMessage() {

    successMessage.classList.add("show");


    setTimeout(function() {

        successMessage.classList.remove("show");

    }, 3000);

}


/* =========================
   CLEAR FORM
========================= */

clearButton.addEventListener("click", function() {

    clearForm();

});


function clearForm() {

    journalText.value = "";

    selectedMood = "";

    selectedMoodText.textContent =
        "No mood selected";


    moods.forEach(function(mood) {

        mood.classList.remove("selected");

    });


    updateCharacterCount();

}


/* =========================
   LOAD PREVIOUS ENTRIES
========================= */

function loadEntries() {

    let entries =
        JSON.parse(
            localStorage.getItem("journalEntries")
        ) || [];


    if (entries.length === 0) {

        entriesContainer.innerHTML = `

            <div class="empty-state">

                <i class="fa-solid fa-book"></i>

                <p>No journal entries yet.</p>

                <small>
                    Your saved entries will appear here.
                </small>

            </div>

        `;

        return;

    }


    entriesContainer.innerHTML = "";


    entries.forEach(function(entry) {

        const entryElement =
            document.createElement("div");


        entryElement.className = "entry";


        entryElement.innerHTML = `

            <div class="entry-header">

                <span class="entry-date">

                    <i class="fa-regular fa-calendar"></i>

                    ${entry.date}

                </span>


                <span class="entry-mood">

                    ${getMoodEmoji(entry.mood)}

                    ${entry.mood}

                </span>

            </div>


            <div class="entry-text">

                ${escapeHTML(entry.text)}

            </div>


            <button
                class="delete-btn"
                onclick="deleteEntry(${entry.id})">

                <i class="fa-solid fa-trash"></i>

                Delete Entry

            </button>

        `;


        entriesContainer.appendChild(entryElement);

    });

}


/* =========================
   GET MOOD EMOJI
========================= */

function getMoodEmoji(mood) {

    const moodEmojis = {

        "Happy": "😊",

        "Calm": "😌",

        "Neutral": "😐",

        "Sad": "😔",

        "Stressed": "😫"

    };


    return moodEmojis[mood] || "🙂";

}


/* =========================
   DELETE ENTRY
========================= */

function deleteEntry(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this journal entry?"
        );


    if (!confirmDelete) {

        return;

    }


    let entries =
        JSON.parse(
            localStorage.getItem("journalEntries")
        ) || [];


    entries =
        entries.filter(function(entry) {

            return entry.id !== id;

        });


    localStorage.setItem(
        "journalEntries",
        JSON.stringify(entries)
    );


    loadEntries();

}


/* =========================
   SECURITY
   Prevent HTML injection
========================= */

function escapeHTML(text) {

    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}


/* =========================
   LOAD ENTRIES ON PAGE LOAD
========================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        loadEntries();

        updateCharacterCount();

    }
);