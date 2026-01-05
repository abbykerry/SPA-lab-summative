// 1. SELECT ELEMENTS FROM THE HTML

// Select the form
const form = document.getElementById("search-form");

// Select the input where the user types the word
const input = document.getElementById("search-input");

// Select elements where results will be shown
const wordDisplay = document.getElementById("word");
const definitionDisplay = document.getElementById("definition");

// Create new placeholders for pronunciation and synonyms
let pronunciationDisplay = document.getElementById("pronunciation");
let synonymsDisplay = document.getElementById("synonyms");
let audioDisplay = document.getElementById("audio");

// If these placeholders don't exist in HTML, create them dynamically
if (!pronunciationDisplay) { //if pronunciation display does not exist
  pronunciationDisplay = document.createElement("p");
  pronunciationDisplay.id = "pronunciation";
  document.getElementById("results").appendChild(pronunciationDisplay);
}

if (!synonymsDisplay) {
  synonymsDisplay = document.createElement("p");
  synonymsDisplay.id = "synonyms";
  document.getElementById("results").appendChild(synonymsDisplay);
}

if (!audioDisplay) {
  audioDisplay = document.createElement("audio");
  audioDisplay.id = "audio";
  audioDisplay.controls = true; // show play/pause controls
  document.getElementById("results").appendChild(audioDisplay);
}

// 2. LISTEN FOR FORM SUBMISSION

form.addEventListener("submit", async function (event) {
  // Stop the browser from refreshing the page
  event.preventDefault();

  // Clear previous results before showing new ones
  wordDisplay.textContent = "";
  definitionDisplay.textContent = "";
  pronunciationDisplay.textContent = "";
  synonymsDisplay.textContent = "";
  audioDisplay.src = "";

  // Get the word the user typed
  const searchedWord = input.value.trim();

  // If the input is empty, show a message and stop
  if (searchedWord === "") {
    //wordDisplay.textContent = "";
    definitionDisplay.textContent = "Please enter a word.";
    return;
  }

  try {
    
    // 3. FETCH DATA FROM THE API

    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${searchedWord}`
    );

    // If the word does not exist, the API responds with an error
    if (!response.ok) {
      throw new Error("Word not found"); //this throw new Error part stops the code immediately if the repsonse does not exist, and skips to the catch block to handle the error
    }

    // Convert the response to JavaScript data
    const data = await response.json();
    // 4. EXTRACT DATA WE NEED

    const word = data[0].word;
    const definition = data[0].meanings[0].definitions[0].definition;
    const pronunciation = data[0].phonetic || "No pronunciation available";
    const synonyms = data[0].meanings[0].definitions[0].synonyms || [];
    // Some API responses include audio
    const audioUrl =
      data[0].phonetics && data[0].phonetics[0].audio
        ? data[0].phonetics[0].audio
        : "";

    // 5. UPDATE THE PAGE (NO REFRESH)

    wordDisplay.textContent = word;
    pronunciationDisplay.textContent = `Pronunciation: ${pronunciation}`;
    definitionDisplay.textContent = `Meaning: ${definition}`;
    synonymsDisplay.textContent =
      synonyms.length > 0 ? `Synonyms: ${synonyms.join(", ")}` : "Synonyms: None found";

      if (audioUrl) {
      audioDisplay.src = audioUrl;
      audioDisplay.style.display = "block";
    } else {
      audioDisplay.style.display = "none";
    }

  } catch (error) {
    // 6. HANDLE ERRORS

    wordDisplay.textContent = "Error";
    definitionDisplay.textContent =
      "Sorry, that word does not exist. Try another one.";
    pronunciationDisplay.textContent = "";
    synonymsDisplay.textContent = "";
    audioDisplay.src = "";
    console.log("Error:", error);
  }
});
