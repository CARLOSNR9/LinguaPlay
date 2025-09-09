const alphabetBox = document.getElementById('alphabet-box');
const numberTableContainer = document.getElementById('number-table-container');

// Elementos para el deletreo de letras
const spellingPromptLetters = document.getElementById('spelling-prompt-letters');
const spellingInputLetters = document.getElementById('spelling-input-letters');
const spellingCheckButtonLetters = document.getElementById('spelling-check-button-letters');
const spellingFeedbackLetters = document.getElementById('spelling-feedback-letters');

// Elementos para el deletreo de números
const spellingPromptNumbers = document.getElementById('spelling-prompt-numbers');
const spellingInputNumbers = document.getElementById('spelling-input-numbers');
const spellingCheckButtonNumbers = document.getElementById('spelling-check-button-numbers');
const spellingFeedbackNumbers = document.getElementById('spelling-feedback-numbers');

// Elementos para el quiz de números
const numbersQuizBox = document.getElementById('numbers-quiz-box');
const numbersQuestionText = document.getElementById('numbers-question-text');
const numbersOptionsContainer = document.getElementById('numbers-options-container');
const numbersFeedback = document.getElementById('numbers-feedback');
const numbersNextBtn = document.getElementById('numbers-next-btn');

// Elementos para el quiz del abecedario
const alphabetQuizBox = document.getElementById('alphabet-quiz-box');
const alphabetQuestionText = document.getElementById('alphabet-question-text');
const alphabetOptionsContainer = document.getElementById('alphabet-options-container');
const alphabetFeedback = document.getElementById('alphabet-feedback');
const alphabetNextBtn = document.getElementById('alphabet-next-btn');

// Elementos para la pronunciación del alfabeto
const alphabetLetterToRead = document.getElementById('alphabet-letter-to-read');
const alphabetRecordButton = document.getElementById('alphabet-record-button');
const alphabetNextButton = document.getElementById('alphabet-next-button');
const alphabetPronunciationFeedback = document.getElementById('alphabet-pronunciation-feedback');

// Elementos para el ejercicio de completar oraciones
const numbersWritingPrompt = document.getElementById('numbers-writing-prompt');
const numbersWritingInput = document.getElementById('numbers-writing-input');
const numbersCheckButton = document.getElementById('numbers-check-button');
const numbersNextWritingButton = document.getElementById('numbers-next-writing-button');
const numbersWritingFeedback = document.getElementById('numbers-writing-feedback');

// Elementos para el juego de identificación de imágenes
const imagePrompt = document.getElementById('image-prompt');
const imageOptionsContainer = document.getElementById('image-options-container');
const imageFeedback = document.getElementById('image-feedback');

// Nuevos elementos para el juego de formar palabras
const startFormationGameButton = document.getElementById('start-formation-game');
const wordFormationPrompt = document.getElementById('word-formation-prompt');
const wordFormationLetters = document.getElementById('word-formation-letters');
const formCheckButton = document.getElementById('form-check-button');
const formNextButton = document.getElementById('form-next-button');
const formationFeedback = document.getElementById('formation-feedback');

// Nuevos elementos para el dictado de números
const dictationListenButton = document.getElementById('dictation-listen-button');
const dictationPrompt = document.getElementById('dictation-prompt');
const dictationInput = document.getElementById('dictation-input');
const dictationCheckButton = document.getElementById('dictation-check-button');
const dictationNextButton = document.getElementById('dictation-next-button');
const dictationFeedback = document.getElementById('dictation-feedback');

const alphabet = [
    { letter: 'A', phonetic: 'ei' }, { letter: 'B', phonetic: 'bi' }, { letter: 'C', phonetic: 'si' },
    { letter: 'D', phonetic: 'di' }, { letter: 'E', phonetic: 'i' }, { letter: 'F', phonetic: 'ef' },
    { letter: 'G', phonetic: 'yi' }, { letter: 'H', phonetic: 'eich' }, { letter: 'I', phonetic: 'ai' },
    { letter: 'J', phonetic: 'yei' }, { letter: 'K', phonetic: 'kei' }, { letter: 'L', phonetic: 'el' },
    { letter: 'M', phonetic: 'em' }, { letter: 'N', phonetic: 'en' }, { letter: 'O', phonetic: 'ou' },
    { letter: 'P', phonetic: 'pi' }, { letter: 'Q', phonetic: 'kiu' }, { letter: 'R', phonetic: 'ar' },
    { letter: 'S', phonetic: 'es' }, { letter: 'T', phonetic: 'ti' }, { letter: 'U', phonetic: 'iu' },
    { letter: 'V', phonetic: 'vi' }, { letter: 'W', phonetic: 'dobliu' }, { letter: 'X', phonetic: 'eks' },
    { letter: 'Y', phonetic: 'wai' }, { letter: 'Z', phonetic: 'zi' }
];

const spellingNumbers = [
    'FOUR', 'TEN', 'FIFTEEN', 'TWENTY', 'THIRTY', 'EIGHTY', 'NINETY-NINE', 'TWELVE', 'SEVENTEEN', 'FIFTY-SIX'
];

const alphabetQuizQuestions = [
    { question: '¿Cómo se pronuncia la letra "E"?', options: ['ei', 'i', 'yi', 'bi'], answer: 'i' },
    { question: '¿Qué letra se pronuncia "yei"?', options: ['G', 'J', 'Y', 'B'], answer: 'J' },
    { question: '¿Cuál es la pronunciación de la "A"?', options: ['ai', 'a', 'ei', 'eich'], answer: 'ei' },
    { question: '¿Cómo se pronuncia la letra "I"?', options: ['i', 'ai', 'e', 'iu'], answer: 'ai' },
    { question: '¿Cuál es la pronunciación de la "Y"?', options: ['wei', 'wai', 'yei', 'i'], answer: 'wai' },
    { question: '¿Qué letra se pronuncia "ar"?', options: ['A', 'R', 'H', 'S'], answer: 'R' },
    { question: '¿Cuál es la pronunciación de la "W"?', options: ['dobliu', 'vi', 'doble u', 'doble v'], answer: 'dobliu' },
    { question: '¿Qué letra se pronuncia "eks"?', options: ['Z', 'S', 'X', 'C'], answer: 'X' },
    { question: '¿Cómo se pronuncia la letra "U"?', options: ['u', 'iu', 'ou', 'ei'], answer: 'iu' },
    { question: '¿Qué letra se pronuncia "ou"?', options: ['A', 'O', 'I', 'U'], answer: 'O' },
    { question: '¿Cuál es la pronunciación de la "H"?', options: ['eich', 'e', 'h', 'aich'], answer: 'eich' },
    { question: '¿Qué letra se pronuncia "bi"?', options: ['V', 'B', 'P', 'D'], answer: 'B' },
    { question: '¿Cómo se pronuncia la letra "Q"?', options: ['kiu', 'k', 'qu', 'coo'], answer: 'kiu' },
    { question: '¿Cuál es la pronunciación de la "T"?', options: ['ti', 'te', 'i', 'tiu'], answer: 'ti' },
    { question: '¿Qué letra se pronuncia "em"?', options: ['M', 'N', 'L', 'S'], answer: 'M' }
];

const numbersQuizQuestions = [
    { question: '¿Cómo se dice "Trece"?', options: ['Thirteen', 'Three', 'Thirty', 'Twelve'], answer: 'Thirteen' },
    { question: '¿Cómo se dice "Cincuenta"?', options: ['Forty', 'Fifteen', 'Fifty', 'Five'], answer: 'Fifty' },
    { question: '¿Cuál es la traducción de "twenty-one"?', options: ['Dos uno', 'Diez y uno', 'Veintiuno', 'Treinta y uno'], answer: 'Veintiuno' },
    { question: '¿Cómo se dice "Ochenta"?', options: ['Eight', 'Eighty', 'Eighteen', 'Forty'], answer: 'Eighty' },
    { question: '¿Cómo se dice "treinta y cinco"?', options: ['Thirty-five', 'Three five', 'Thirteen-five', 'Five-thirty'], answer: 'Thirty-five' },
    { question: '¿Cómo se escribe "99"?', options: ['Ninety-nine', 'Nineteen', 'Nine-nine', 'Ninety'], answer: 'Ninety-nine' },
    { question: '¿Cómo se dice "Seis"?', options: ['Seven', 'Six', 'Eight', 'Five'], answer: 'Six' },
    { question: '¿Cuál es la traducción de "forty-two"?', options: ['Cuarenta y dos', 'Veinticuatro', 'Cincuenta y tres', 'Cuarenta y uno'], answer: 'Cuarenta y dos' },
    { question: '¿Cómo se dice "Cien"?', options: ['Ten', 'One hundred', 'One thousand', 'One hundred-one'], answer: 'One hundred' },
    { question: '¿Qué número es "seventy-seven"?', options: ['70', '71', '77', '17'], answer: '77' },
    { question: '¿Cómo se escribe "40"?', options: ['Forty', 'Fourty', 'Fourteen', 'Fortin'], answer: 'Forty' },
    { question: '¿Qué número es "eighty-five"?', options: ['80', '85', '58', '83'], answer: '85' },
    { question: '¿Cuál es la traducción de "ninety"?', options: ['Noventa', 'Nueve', 'Ochenta', 'Diecinueve'], answer: 'Noventa' },
    { question: '¿Cómo se dice "Once"?', options: ['One', 'Eleven', 'Twelve', 'Ten'], answer: 'Eleven' },
    { question: '¿Cuál es el número "64"?', options: ['Sixty-four', 'Seventy-four', 'Fifty-four', 'Six-four'], answer: 'Sixty-four' }
];

const numbersWritingPrompts = [
    { prompt: 'What is ______ plus seven?', answer: 'three' },
    { prompt: '______ minus five is five.', answer: 'ten' },
    { prompt: 'Three times three ______ nine.', answer: 'equals' },
    { prompt: 'What is twenty ______ two?', answer: 'plus' },
    { prompt: 'Fifty ______ five equals fifty-five.', answer: 'plus' },
    { prompt: 'Eighty-two ______ eighty.', answer: 'minus' },
    { prompt: 'Seven ______ nine is sixty-three.', answer: 'times' },
    { prompt: 'One hundred ______ ten is ten.', answer: 'divided by' },
    { prompt: 'Nine ______ nine equals eighteen.', answer: 'plus' },
    { prompt: 'The sum of six and four ______ ten.', answer: 'equals' }
];

const imageIdentificationQuestions = [
    { image: 'https://cdn-icons-png.flaticon.com/512/3671/3671957.png', answer: 'S', options: ['S', 'M', 'P', 'R'] },
    { image: 'https://cdn-icons-png.flaticon.com/512/428/428236.png', answer: 'A', options: ['P', 'B', 'A', 'K'] },
    { image: 'https://cdn-icons-png.flaticon.com/512/100/100416.png', answer: 'B', options: ['T', 'L', 'B', 'K'] },
    { image: 'https://cdn-icons-png.flaticon.com/512/206/206809.png', answer: 'C', options: ['C', 'G', 'D', 'O'] },
    { image: 'https://cdn-icons-png.flaticon.com/512/107/107567.png', answer: 'D', options: ['D', 'C', 'P', 'F'] }
];

const wordFormationWords = [
    'CAT', 'DOG', 'SUN', 'MOON', 'TABLE', 'CHAIR', 'BOOK', 'APPLE', 'HOUSE', 'CAR'
];

// Datos para el nuevo dictado de números
const numberDictationPrompts = [
    { text: 'My phone number is 555-1234.', number: '5551234' },
    { text: 'The hotel room number is 201.', number: '201' },
    { text: 'The bus number is 45.', number: '45' },
    { text: 'Her birthday is on the 2nd of July.', number: '2' },
    { text: 'The total is 100 dollars.', number: '100' }
];


let spellingLettersIndex = 0;
let lettersCorrectAnswers = 0;
let spellingNumbersIndex = 0;
let numbersCorrectAnswers = 0;
let alphabetQuizIndex = 0;
let alphabetQuizScore = 0;
let numbersQuizIndex = 0;
let numbersQuizScore = 0;
let numbersWritingIndex = 0;
let currentAlphabetLetterToRead = '';
let currentImageIdentificationQuestion = {};
let imageIdentificationQuestionsCopy = [...imageIdentificationQuestions];
let wordFormationIndex = 0;
let draggedItem = null;
let currentWord = '';
let currentDictationPrompt = {};
let numberDictationIndex = 0;

function speak(text) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function createAlphabet() {
    alphabetBox.innerHTML = '';
    alphabet.forEach(item => {
        const letterCard = document.createElement('div');
        letterCard.classList.add('alphabet-card');
        letterCard.innerHTML = `<p class="letter-text">${item.letter}</p><span class="phonetic-text">${item.phonetic}</span>`;
        letterCard.addEventListener('click', () => speak(item.letter));
        alphabetBox.appendChild(letterCard);
    });
}

function createNumberTable() {
    if (!numberTableContainer) return;
    numberTableContainer.innerHTML = '<table><thead><tr><th>Número</th><th>Español</th><th>Inglés</th></tr></thead><tbody></tbody></table>';
    const tableBody = numberTableContainer.querySelector('tbody');

    for (let i = 1; i <= 100; i++) {
        const row = document.createElement('tr');
        const number = document.createElement('td');
        number.textContent = i;
        row.appendChild(number);

        const spanish = document.createElement('td');
        const english = document.createElement('td');

        spanish.textContent = getSpanishNumber(i);
        english.textContent = getEnglishNumber(i);
        
        english.addEventListener('click', () => speak(english.textContent));
        english.classList.add('clickable-cell');

        row.appendChild(spanish);
        row.appendChild(english);
        tableBody.appendChild(row);
    }
}

function getEnglishNumber(num) {
    const units = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
    const teens = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
    const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

    if (num === 100) return 'one hundred';
    if (num < 10) return units[num];
    if (num < 20) return teens[num - 10];
    if (num % 10 === 0) return tens[num / 10];
    
    return tens[Math.floor(num / 10)] + '-' + units[num % 10];
}

function getSpanishNumber(num) {
    const spanishUnits = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
    const spanishTeens = ['diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve'];
    const spanishTens = ['', '', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];

    if (num === 100) return 'cien';
    if (num < 10) return spanishUnits[num];
    if (num < 20) return spanishTeens[num - 10];
    if (num % 10 === 0) return spanishTens[num / 10];
    
    const ten = Math.floor(num / 10);
    const unit = num % 10;
    if (ten === 2 && unit !== 0) return 'veinti' + spanishUnits[unit];
    
    return spanishTens[ten] + ' y ' + spanishUnits[unit];
}

function startSpellingLettersPractice() {
    shuffle(alphabet);
    spellingLettersIndex = 0;
    lettersCorrectAnswers = 0;
    showSpellingLetter();
}

function showSpellingLetter() {
    if (spellingLettersIndex >= 10) {
        spellingFeedbackLetters.textContent = `¡Has completado la práctica! Acertaste ${lettersCorrectAnswers} de 10. 🎉`;
        spellingFeedbackLetters.style.color = '#007bff';
        spellingInputLetters.style.display = 'none';
        spellingCheckButtonLetters.style.display = 'none';
        spellingPromptLetters.style.display = 'none';
        return;
    }
    const currentLetter = alphabet[spellingLettersIndex].letter;
    spellingInputLetters.value = '';
    spellingInputLetters.disabled = false;
    spellingCheckButtonLetters.style.display = 'block';
    spellingFeedbackLetters.textContent = '';
    spellingPromptLetters.innerHTML = `Escucha la letra y escríbela: <button id="listen-letter-btn">🔊</button>`;
    
    document.getElementById('listen-letter-btn').addEventListener('click', () => {
        speak(currentLetter);
    });
}

spellingCheckButtonLetters.addEventListener('click', () => {
    const userAnswer = spellingInputLetters.value.trim().toUpperCase();
    const currentLetter = alphabet[spellingLettersIndex].letter;
    if (userAnswer === currentLetter) {
        spellingFeedbackLetters.textContent = `¡Correcto! 🎉`;
        spellingFeedbackLetters.style.color = '#28a745';
        lettersCorrectAnswers++;
        spellingLettersIndex++;
        setTimeout(showSpellingLetter, 1500);
    } else {
        spellingFeedbackLetters.textContent = 'Incorrecto. ¡Inténtalo de nuevo! 😥';
        spellingFeedbackLetters.style.color = '#dc3545';
    }
});

function startSpellingNumbersPractice() {
    shuffle(spellingNumbers);
    spellingNumbersIndex = 0;
    numbersCorrectAnswers = 0;
    showSpellingNumber();
}

function showSpellingNumber() {
    if (spellingNumbersIndex >= 10) {
        spellingFeedbackNumbers.textContent = `¡Has completado la práctica! Acertaste ${numbersCorrectAnswers} de 10. 🎉`;
        spellingFeedbackNumbers.style.color = '#007bff';
        spellingInputNumbers.style.display = 'none';
        spellingCheckButtonNumbers.style.display = 'none';
        spellingPromptNumbers.style.display = 'none';
        return;
    }
    const currentNumber = spellingNumbers[spellingNumbersIndex];
    spellingInputNumbers.value = '';
    spellingInputNumbers.disabled = false;
    spellingCheckButtonNumbers.style.display = 'block';
    spellingFeedbackNumbers.textContent = '';
    spellingPromptNumbers.innerHTML = `Escucha el número y escríbelo: <button id="listen-number-btn">🔊</button>`;
    
    document.getElementById('listen-number-btn').addEventListener('click', () => {
        speak(currentNumber);
    });
}

spellingCheckButtonNumbers.addEventListener('click', () => {
    const userAnswer = spellingInputNumbers.value.trim().toUpperCase();
    const currentNumber = spellingNumbers[spellingNumbersIndex];
    if (userAnswer === currentNumber) {
        spellingFeedbackNumbers.textContent = '¡Correcto! 🎉';
        spellingFeedbackNumbers.style.color = '#28a745';
        numbersCorrectAnswers++;
        spellingNumbersIndex++;
        setTimeout(showSpellingNumber, 1500);
    } else {
        spellingFeedbackNumbers.textContent = 'Incorrecto. ¡Inténtalo de nuevo! 😥';
        spellingFeedbackNumbers.style.color = '#dc3545';
    }
});

function startAlphabetQuiz() {
    shuffle(alphabetQuizQuestions);
    alphabetQuizIndex = 0;
    alphabetQuizScore = 0;
    showAlphabetQuizQuestion();
}

function showAlphabetQuizQuestion() {
    if (!alphabetQuizBox) return;
    const currentQuestion = alphabetQuizQuestions[alphabetQuizIndex];
    alphabetQuestionText.textContent = currentQuestion.question;
    alphabetOptionsContainer.innerHTML = '';
    alphabetFeedback.textContent = '';
    alphabetNextBtn.style.display = 'none';
    shuffle(currentQuestion.options);
    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('quiz-option');
        button.textContent = option;
        button.addEventListener('click', () => checkAlphabetQuizAnswer(option, currentQuestion.answer));
        alphabetOptionsContainer.appendChild(button);
    });
}

function checkAlphabetQuizAnswer(selectedOption, correctAnswer) {
    document.querySelectorAll('#alphabet-options-container .quiz-option').forEach(btn => btn.disabled = true);
    if (selectedOption === correctAnswer) {
        alphabetFeedback.textContent = '¡Correcto! 🎉';
        alphabetFeedback.style.color = '#28a745';
        alphabetQuizScore++;
    } else {
        alphabetFeedback.textContent = `Incorrecto. La respuesta era: "${correctAnswer}" 😥`;
        alphabetFeedback.style.color = '#dc3545';
    }
    alphabetNextBtn.style.display = 'block';
}

alphabetNextBtn.addEventListener('click', () => {
    alphabetQuizIndex++;
    if (alphabetQuizIndex < alphabetQuizQuestions.length) {
        showAlphabetQuizQuestion();
    } else {
        alphabetQuestionText.textContent = `¡Quiz completado! Tu puntuación es ${alphabetQuizScore}/${alphabetQuizQuestions.length}`;
        alphabetOptionsContainer.innerHTML = '';
        alphabetFeedback.textContent = 'Puedes reiniciar el quiz para practicar de nuevo.';
        alphabetNextBtn.style.display = 'none';
        const restartBtn = document.createElement('button');
        restartBtn.textContent = 'Reiniciar Quiz';
        restartBtn.classList.add('quiz-option');
        restartBtn.style.marginTop = '20px';
        restartBtn.addEventListener('click', startAlphabetQuiz);
        alphabetOptionsContainer.appendChild(restartBtn);
        alphabetQuizScore = 0;
    }
});


function startNumbersQuiz() {
    shuffle(numbersQuizQuestions);
    numbersQuizIndex = 0;
    numbersQuizScore = 0;
    showNumbersQuizQuestion();
}

function showNumbersQuizQuestion() {
    if (!numbersQuizBox) return;
    const currentQuestion = numbersQuizQuestions[numbersQuizIndex];
    numbersQuestionText.textContent = currentQuestion.question;
    numbersOptionsContainer.innerHTML = '';
    numbersFeedback.textContent = '';
    numbersNextBtn.style.display = 'none';
    shuffle(currentQuestion.options);
    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('quiz-option');
        button.textContent = option;
        button.addEventListener('click', () => checkNumbersQuizAnswer(option, currentQuestion.answer));
        numbersOptionsContainer.appendChild(button);
    });
}

function checkNumbersQuizAnswer(selectedOption, correctAnswer) {
    document.querySelectorAll('#numbers-options-container .quiz-option').forEach(btn => btn.disabled = true);
    if (selectedOption === correctAnswer) {
        numbersFeedback.textContent = '¡Correcto! 🎉';
        numbersFeedback.style.color = '#28a745';
        numbersQuizScore++;
    } else {
        numbersFeedback.textContent = `Incorrecto. La respuesta era: "${correctAnswer}" 😥`;
        numbersFeedback.style.color = '#dc3545';
    }
    numbersNextBtn.style.display = 'block';
}

numbersNextBtn.addEventListener('click', () => {
    numbersQuizIndex++;
    if (numbersQuizIndex < numbersQuizQuestions.length) {
        showNumbersQuizQuestion();
    } else {
        numbersQuestionText.textContent = `¡Quiz completado! Tu puntuación es ${numbersQuizScore}/${numbersQuizQuestions.length}`;
        numbersOptionsContainer.innerHTML = '';
        numbersFeedback.textContent = 'Puedes reiniciar el quiz para practicar de nuevo.';
        numbersNextBtn.style.display = 'none';
        const restartBtn = document.createElement('button');
        restartBtn.textContent = 'Reiniciar Quiz';
        restartBtn.classList.add('quiz-option');
        restartBtn.style.marginTop = '20px';
        restartBtn.addEventListener('click', startNumbersQuiz);
        numbersOptionsContainer.appendChild(restartBtn);
        numbersQuizScore = 0;
    }
});

function startNumbersWritingPractice() {
    shuffle(numbersWritingPrompts);
    numbersWritingIndex = 0;
    showNumbersWritingPrompt();
}

function showNumbersWritingPrompt() {
    if (numbersWritingIndex >= numbersWritingPrompts.length) {
        numbersWritingFeedback.textContent = '¡Has completado todas las oraciones!';
        numbersWritingFeedback.style.color = '#007bff';
        numbersWritingInput.style.display = 'none';
        numbersCheckButton.style.display = 'none';
        numbersNextWritingButton.style.display = 'none';
        numbersWritingPrompt.textContent = '';
        return;
    }
    const currentPrompt = numbersWritingPrompts[numbersWritingIndex];
    numbersWritingPrompt.textContent = currentPrompt.prompt;
    numbersWritingInput.value = '';
    numbersWritingInput.disabled = false;
    numbersCheckButton.style.display = 'inline-block';
    numbersNextWritingButton.style.display = 'none';
}

numbersCheckButton.addEventListener('click', () => {
    const userAnswer = numbersWritingInput.value.trim().toLowerCase();
    const correctAnswer = numbersWritingPrompts[numbersWritingIndex].answer.toLowerCase();
    if (userAnswer === correctAnswer) {
        numbersWritingFeedback.textContent = '¡Correcto! 🎉';
        numbersWritingFeedback.style.color = '#28a745';
        numbersWritingInput.disabled = true;
        numbersCheckButton.style.display = 'none';
        numbersNextWritingButton.style.display = 'block';
    } else {
        numbersWritingFeedback.textContent = `Incorrecto. La respuesta es: "${correctAnswer}" 😥`;
        numbersWritingFeedback.style.color = '#dc3545';
    }
});

numbersNextWritingButton.addEventListener('click', () => {
    numbersWritingIndex++;
    showNumbersWritingPrompt();
});

const alphabetLettersToRead = alphabet.map(a => a.letter);
let currentAlphabetPronunciationIndex = 0;
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    alphabetRecordButton.addEventListener('click', () => {
        alphabetPronunciationFeedback.textContent = 'Escuchando... di la letra ahora.';
        alphabetRecordButton.disabled = true;
        alphabetRecordButton.textContent = 'Grabando...';
        recognition.start();
    });
    recognition.addEventListener('result', (event) => {
        const transcript = event.results[0][0].transcript;
        checkAlphabetPronunciation(transcript);
    });
    recognition.addEventListener('end', () => {
        alphabetRecordButton.disabled = false;
        alphabetRecordButton.textContent = 'Grabar';
    });
    recognition.addEventListener('error', (event) => {
        alphabetPronunciationFeedback.textContent = `Error: ${event.error}. Asegúrate de que el navegador tenga permiso para usar el micrófono.`;
        alphabetRecordButton.disabled = false;
        alphabetRecordButton.textContent = 'Grabar';
    });
} else {
    alphabetPronunciationFeedback.textContent = 'Tu navegador no soporta el reconocimiento de voz. Te recomendamos usar Chrome o Firefox.';
}

function checkAlphabetPronunciation(spokenText) {
    const cleanedSpokenText = spokenText.toLowerCase().trim();
    const currentLetter = alphabetLettersToRead[currentAlphabetPronunciationIndex].toLowerCase();
    const score = cleanedSpokenText === currentLetter ? 100 : 0;
    if (score === 100) {
        alphabetPronunciationFeedback.textContent = '¡Excelente! Lo pronunciaste a la perfección. 🎉';
        alphabetPronunciationFeedback.style.color = '#28a745';
        alphabetNextButton.style.display = 'inline-block';
    } else {
        alphabetPronunciationFeedback.textContent = `Lo intentaste bien, pero la letra era: "${alphabetLettersToRead[currentAlphabetPronunciationIndex]}". Tu precisión fue del 0%. ¡Inténtalo de nuevo! 😥`;
        alphabetPronunciationFeedback.style.color = '#dc3545';
        alphabetNextButton.style.display = 'none';
    }
}

function setAlphabetPronunciationLetter(index) {
    if (index >= alphabetLettersToRead.length) {
        alphabetLetterToRead.innerHTML = '¡Has completado todas las letras! 🎉';
        alphabetPronunciationFeedback.textContent = 'Puedes reiniciar la página para practicar de nuevo.';
        alphabetRecordButton.style.display = 'none';
        alphabetNextButton.style.display = 'none';
        return;
    }
    const letter = alphabetLettersToRead[index];
    alphabetLetterToRead.innerHTML = `<span class="sentence-index">${index + 1} de ${alphabetLettersToRead.length}.</span> ${letter}`;
    alphabetPronunciationFeedback.textContent = '';
    alphabetNextButton.style.display = 'none';
}

alphabetNextButton.addEventListener('click', () => {
    currentAlphabetPronunciationIndex++;
    setAlphabetPronunciationLetter(currentAlphabetPronunciationIndex);
});

function startImageIdentification() {
    shuffle(imageIdentificationQuestionsCopy);
    showImageQuestion();
}

function showImageQuestion() {
    const currentQuestion = imageIdentificationQuestionsCopy.pop();
    if (!currentQuestion) {
        imageFeedback.textContent = '¡Has completado todas las preguntas! 🎉';
        imagePrompt.style.display = 'none';
        imageOptionsContainer.innerHTML = '';
        return;
    }
    imagePrompt.src = currentQuestion.image;
    imagePrompt.alt = currentQuestion.answer;
    imageOptionsContainer.innerHTML = '';
    imageFeedback.textContent = '';
    
    let options = [...currentQuestion.options];
    shuffle(options);

    options.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('quiz-option');
        button.textContent = option;
        button.addEventListener('click', () => checkImageAnswer(option, currentQuestion.answer));
        imageOptionsContainer.appendChild(button);
    });
}

function checkImageAnswer(selectedOption, correctAnswer) {
    document.querySelectorAll('#image-options-container .quiz-option').forEach(btn => btn.disabled = true);
    if (selectedOption === correctAnswer) {
        imageFeedback.textContent = '¡Correcto! 🎉';
        imageFeedback.style.color = '#28a745';
    } else {
        imageFeedback.textContent = `Incorrecto. La respuesta era: "${correctAnswer}" 😥`;
        imageFeedback.style.color = '#dc3545';
    }
    setTimeout(showImageQuestion, 1500);
}

let currentWordFormationWord = '';
let currentWordFormationIndex = 0;

function initializeWordFormation() {
    startFormationGameButton.style.display = 'block';
    wordFormationPrompt.style.display = 'none';
    wordFormationLetters.innerHTML = '';
    formCheckButton.style.display = 'none';
    formNextButton.style.display = 'none';
    formationFeedback.textContent = 'Haz clic en "Iniciar Juego" para empezar.';
    currentWordFormationIndex = 0;
    shuffle(wordFormationWords);
}

function startWordFormationGame() {
    startFormationGameButton.style.display = 'none';
    wordFormationPrompt.style.display = 'block';
    formNextButton.style.display = 'none';
    showWordFormation();
}

function showWordFormation() {
    if (currentWordFormationIndex >= wordFormationWords.length) {
        formationFeedback.textContent = '¡Has completado todas las palabras! 🎉';
        formationFeedback.style.color = '#007bff';
        wordFormationPrompt.style.display = 'none';
        wordFormationLetters.innerHTML = '';
        formCheckButton.style.display = 'none';
        formNextButton.style.display = 'none';
        const restartBtn = document.createElement('button');
        restartBtn.textContent = 'Reiniciar Juego';
        restartBtn.classList.add('quiz-option');
        restartBtn.style.marginTop = '20px';
        restartBtn.addEventListener('click', initializeWordFormation);
        wordFormationLetters.appendChild(restartBtn);
        return;
    }
    
    currentWordFormationWord = wordFormationWords[currentWordFormationIndex];
    formationFeedback.textContent = '';
    formCheckButton.style.display = 'block';
    
    speak(currentWordFormationWord);

    const letters = currentWordFormationWord.split('');
    shuffle(letters);
    
    wordFormationLetters.innerHTML = '';
    letters.forEach(letter => {
        const letterElement = document.createElement('div');
        letterElement.textContent = letter;
        letterElement.classList.add('draggable-letter');
        letterElement.setAttribute('draggable', true);
        wordFormationLetters.appendChild(letterElement);
    });
}

function handleDragStart(e) {
    draggedItem = e.target;
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', e.target.textContent);
}

function handleDragOver(e) {
    e.preventDefault();
    if (e.target.classList.contains('draggable-letter')) {
        e.dataTransfer.dropEffect = 'move';
    }
}

function handleDrop(e) {
    e.preventDefault();
    if (e.target.classList.contains('draggable-letter') && draggedItem !== e.target) {
        const targetParent = e.target.parentNode;
        const draggedParent = draggedItem.parentNode;

        if (targetParent === draggedParent) {
            const temp = document.createElement('div');
            targetParent.insertBefore(temp, e.target);
            draggedParent.replaceChild(e.target, draggedItem);
            targetParent.replaceChild(draggedItem, temp);
        }
    }
}

function checkWordFormation() {
    const arrangedLetters = Array.from(wordFormationLetters.children).map(el => el.textContent).join('');
    if (arrangedLetters === currentWordFormationWord) {
        formationFeedback.textContent = '¡Correcto! 🎉';
        formationFeedback.style.color = '#28a745';
        formCheckButton.style.display = 'none';
        formNextButton.style.display = 'block';
    } else {
        formationFeedback.textContent = 'Incorrecto. ¡Inténtalo de nuevo! 😥';
        formationFeedback.style.color = '#dc3545';
    }
}

formNextButton.addEventListener('click', () => {
    currentWordFormationIndex++;
    showWordFormation();
});

wordFormationLetters.addEventListener('dragstart', handleDragStart);
wordFormationLetters.addEventListener('dragover', handleDragOver);
wordFormationLetters.addEventListener('drop', handleDrop);
formCheckButton.addEventListener('click', checkWordFormation);
startFormationGameButton.addEventListener('click', startWordFormationGame);

// Lógica del dictado de números
function startNumberDictation() {
    shuffle(numberDictationPrompts);
    showDictationPrompt();
}

function showDictationPrompt() {
    currentDictationPrompt = numberDictationPrompts.pop();
    if (!currentDictationPrompt) {
        dictationFeedback.textContent = '¡Has completado el dictado de números! 🎉';
        dictationPrompt.style.display = 'none';
        dictationInput.style.display = 'none';
        dictationCheckButton.style.display = 'none';
        dictationListenButton.style.display = 'none';
        dictationNextButton.style.display = 'none';
        return;
    }
    
    dictationPrompt.style.display = 'block';
    dictationInput.value = '';
    dictationInput.disabled = false;
    dictationCheckButton.style.display = 'block';
    dictationNextButton.style.display = 'none';
    dictationFeedback.textContent = '';
}

dictationListenButton.addEventListener('click', () => {
    speak(currentDictationPrompt.text);
});

dictationCheckButton.addEventListener('click', () => {
    const userAnswer = dictationInput.value.trim();
    if (userAnswer === currentDictationPrompt.number) {
        dictationFeedback.textContent = '¡Correcto! 🎉';
        dictationFeedback.style.color = '#28a745';
        dictationInput.disabled = true;
        dictationCheckButton.style.display = 'none';
        dictationNextButton.style.display = 'block';
    } else {
        dictationFeedback.textContent = `Incorrecto. La respuesta era: "${currentDictationPrompt.number}" 😥`;
        dictationFeedback.style.color = '#dc3545';
    }
});

dictationNextButton.addEventListener('click', showDictationPrompt);


document.addEventListener('DOMContentLoaded', () => {
    createAlphabet();
    createNumberTable();
    startSpellingLettersPractice();
    startSpellingNumbersPractice();
    startAlphabetQuiz();
    startNumbersQuiz();
    startNumbersWritingPractice();
    setAlphabetPronunciationLetter(currentAlphabetPronunciationIndex);
    startImageIdentification();
    initializeWordFormation();
    startNumberDictation();
});