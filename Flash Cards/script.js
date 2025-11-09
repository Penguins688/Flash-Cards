const modal = document.getElementById("question-modal");
const overlay = document.getElementById("overlay");
const questionText = document.getElementById("question-text");
const displayAnswerButton = document.getElementById("DisplayAnswer");
const correctButton = document.getElementById("CorrectButton");
const incorrectButton = document.getElementById("IncorrectButton");
const speakButton = document.getElementById("SpeakButton");

function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function speak(text) {
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Try to pick a Chinese voice
    const voices = speechSynthesis.getVoices();
    const chineseVoice = voices.find(voice => voice.lang.startsWith('zh')); // 'zh-CN' or 'zh-TW'
    
    if (chineseVoice) {
        utterance.voice = chineseVoice;
    } else {
        console.warn("No Chinese voice found, using default voice");
    }

    utterance.rate = 1;  // Speed: 0.1 - 10
    utterance.pitch = 1; // Pitch: 0 - 2
    
    speechSynthesis.speak(utterance);
}

let currentIndex = null;

window.onload = function() {
    // Attach listeners once
    displayAnswerButton.addEventListener("click", () => displayAnswer(currentIndex));
    speakButton.addEventListener("click", () => speak(questions[currentIndex].hanzi));
    correctButton.addEventListener("click", () => {
        questions.splice(currentIndex, 1);
        displayQuestion();
    });
    incorrectButton.addEventListener("click", () => displayQuestion());

    displayQuestion();
};

function displayQuestion() {
    if (questions.length === 0) {
        modal.style.display = "block";
        overlay.style.display = "block";
        questionText.textContent = "Quiz Complete";

        displayAnswerButton.style.display = "none";
        correctButton.style.display = "none";
        incorrectButton.style.display = "none";
        speakButton.style.display = "none";
        return;
    }

    currentIndex = getRandomInt(0, questions.length - 1);
    const q = questions[currentIndex];

    questionText.textContent = q.question;
    modal.style.display = "block";
    overlay.style.display = "block";

    displayAnswerButton.style.display = "block";
    correctButton.style.display = "none";
    incorrectButton.style.display = "none";
    speakButton.style.display = "none";
}

function displayAnswer(index) {
    const q = questions[index];
    questionText.textContent = `Hanzi: ${q.hanzi} Pinyin: ${q.pinyin}`;

    displayAnswerButton.style.display = "none";
    speakButton.style.display = "block";
    correctButton.style.display = "block";
    incorrectButton.style.display = "block";

    correctButton.style.backgroundColor = "green";
    incorrectButton.style.backgroundColor = "red";
}