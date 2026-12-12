// Quiz Mastery Logic
let activeCourse = 'ge228';
let allBatches = [];
let currentBatchIndex = 0;
let queue = [];
let totalQuestionsCount = 0;
let totalWrongAnswers = 0;
let totalCorrectAnswers = 0;

let batchCorrectCount = 0;
let lastAnswerCorrect = false;
let currentQuestionAttempted = false; // Tracks if current question was already missed

// Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const batchSummaryScreen = document.getElementById('batch-summary-screen');
const resultScreen = document.getElementById('result-screen');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const wrongCounterEl = document.getElementById('wrong-counter');
const correctCounterEl = document.getElementById('correct-counter');
const optionsContainer = document.getElementById('options-container');
const questionSource = document.getElementById('question-source');
const questionText = document.getElementById('question-text');
const answerFeedback = document.getElementById('answer-feedback');
const answerExplanation = document.getElementById('answer-explanation');
const answerNotePages = document.getElementById('answer-note-pages');
const nextBtn = document.getElementById('next-btn');
const welcomeSubtitle = document.getElementById('welcome-subtitle');
const welcomeQCount = document.getElementById('welcome-q-count');

// Batch Elements
const batchTitle = document.getElementById('batch-title');
const batchPercent = document.getElementById('batch-percent');
const nextBatchBtn = document.getElementById('next-batch-btn');

// Initial Load
document.querySelectorAll('.btn-category, .btn-primary[data-mode]').forEach(btn => {
    btn.addEventListener('click', () => startQuiz(btn.dataset));
});
document.querySelectorAll('#engr400-grid [data-mode]').forEach(btn => {
    const count = getQuizQuestions('engr400', btn.dataset).length;
    btn.querySelector('.question-count').textContent = `(${count} Soru)`;
    btn.disabled = count === 0;
});
document.getElementById('restart-btn').addEventListener('click', () => location.reload());
document.getElementById('next-batch-btn').addEventListener('click', startNextBatch);
nextBtn.addEventListener('click', nextQuestion);

// Course switching logic
document.querySelectorAll('.course-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.course-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        activeCourse = tab.getAttribute('data-course');

        // Toggle selection grids
        document.querySelectorAll('.course-grid').forEach(grid => grid.classList.remove('active'));
        document.getElementById(`${activeCourse}-grid`).classList.add('active');

        // Update welcome UI text
        if (activeCourse === 'ge228') {
            welcomeSubtitle.innerText = "GE 228'den 100 almayan kalmasın.";
            welcomeQCount.innerHTML = `<i class="icon-q"></i> 227 Soru`;
        } else if (activeCourse === 'esen340') {
            welcomeSubtitle.innerText = "ESEN 340'tan 100 almayan kalmasın.";
            welcomeQCount.innerHTML = `<i class="icon-q"></i> 50 Soru`;
        } else {
            const questionCount = engr400QuestionsData.length;
            welcomeSubtitle.innerText = "ENGR 400'den 100 almayan kalmasın.";
            welcomeQCount.innerHTML = `<i class="icon-q"></i> ${questionCount} Soru`;
        }
    });
});

function getQuizQuestions(course, { chapter, exam, sourceType, examSession }) {
    const courseQuestions = course === 'engr400' ? engr400QuestionsData : questionsData.filter(q =>
        (q.course || 'ge228').toLowerCase() === course
    );
    const defaultExam = course === 'engr400' ? 'midterm' : 'final';

    return courseQuestions.filter(q =>
        (!exam || (q.exam || defaultExam).toLowerCase() === exam) &&
        (!chapter || q.chapter === chapter) &&
        (!sourceType || q.origin === sourceType) &&
        (!examSession || q.examSession === examSession)
    );
}

function startQuiz(settings) {
    const filtered = getQuizQuestions(activeCourse, settings);
    if (filtered.length === 0) return;

    const batchSize = settings.mode === 'mixed' ? Math.min(40, filtered.length) : filtered.length;
    if (settings.mode !== 'session') {
        shuffleArray(filtered);
    }

    // Divide into batches
    allBatches = [];
    for (let i = 0; i < filtered.length; i += batchSize) {
        allBatches.push(filtered.slice(i, i + batchSize));
    }

    totalQuestionsCount = filtered.length;
    totalWrongAnswers = 0;
    totalCorrectAnswers = 0;
    currentBatchIndex = 0;

    startBatch(0);
}

function startBatch(index) {
    currentBatchIndex = index;
    queue = [...allBatches[index]];
    // Reset batch stats
    batchCorrectCount = 0;

    updateUI();
    showScreen('quiz-screen');
    loadQuestion();
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

function loadQuestion() {
    if (queue.length === 0) {
        showBatchSummary();
        return;
    }

    nextBtn.style.display = 'none';
    answerFeedback.hidden = true;
    const currentQ = queue[0];

    // Track if this is a repeat question
    if (!currentQ.hasOwnProperty('missedInBatch')) {
        currentQ.missedInBatch = false;
    }

    const { examSession, questionNumber } = currentQ;
    questionSource.hidden = !questionNumber;
    if (questionNumber) {
        const source = examSession || 'AI Final Tahmini';
        questionSource.textContent = `${source} · Soru ${questionNumber}`;
    }
    questionText.innerText = currentQ.question;
    optionsContainer.innerHTML = '';

    currentQ.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = questionNumber ? `${String.fromCharCode(65 + index)}) ${option}` : option;
        btn.addEventListener('click', () => handleAnswer(index, btn));
        optionsContainer.appendChild(btn);
    });

    updateProgress();
}

function handleAnswer(selectedIndex, clickedBtn) {
    const currentQ = queue[0];
    const optionButtons = optionsContainer.querySelectorAll('.option-btn');

    optionButtons.forEach(btn => btn.classList.add('disabled', 'no-hover'));

    if (selectedIndex === currentQ.answer) {
        clickedBtn.classList.add('correct');
        lastAnswerCorrect = true;
        // If it was never missed in this batch, count as a "first-time" success for the score
        if (!currentQ.missedInBatch) {
            batchCorrectCount++;
        }
    } else {
        clickedBtn.classList.add('wrong');
        totalWrongAnswers++;
        currentQ.missedInBatch = true; // Mark as missed
        updateUI();

        optionButtons[currentQ.answer].classList.add('correct');
        lastAnswerCorrect = false;
    }

    if (currentQ.notePages) {
        answerExplanation.textContent = currentQ.provisionalAnswer ? `Muhtemel cevap. ${currentQ.hint}` : currentQ.hint;
        answerNotePages.textContent = `Ders notu s. ${currentQ.notePages}`;
        answerFeedback.hidden = false;
    }
    nextBtn.style.display = 'block';
}

function nextQuestion() {
    if (lastAnswerCorrect) {
        queue.shift();
        totalCorrectAnswers++;
        updateUI();
    } else {
        const missedQ = queue.shift();
        queue.push(missedQ);
    }

    if (queue.length > 0) {
        loadQuestion();
    } else {
        showBatchSummary();
    }
}

function showBatchSummary() {
    const batchSize = allBatches[currentBatchIndex].length;
    const percent = Math.round((batchCorrectCount / batchSize) * 100);

    batchTitle.innerText = `Bölüm ${currentBatchIndex + 1} Tamamlandı`;
    batchPercent.innerText = `${percent}%`;

    // If it's the last batch, change button text
    if (currentBatchIndex === allBatches.length - 1) {
        nextBatchBtn.innerText = "Final Sonuçlarını Gör";
    } else {
        nextBatchBtn.innerText = "Sıradaki Bölüme Geç";
    }

    showScreen('batch-summary-screen');
}

function startNextBatch() {
    if (currentBatchIndex < allBatches.length - 1) {
        startBatch(currentBatchIndex + 1);
    } else {
        finishQuiz();
    }
}

function updateProgress() {
    const batchSize = allBatches[currentBatchIndex].length;
    const completedInBatch = batchSize - queue.length;

    const progressPercent = (completedInBatch / batchSize) * 100;

    progressBar.style.width = `${progressPercent}%`;
    progressText.innerText = `${completedInBatch} / ${batchSize}`;
}

function updateUI() {
    correctCounterEl.innerText = `Doğru: ${totalCorrectAnswers}`;
    wrongCounterEl.innerText = `Yanlış: ${totalWrongAnswers}`;
}

function finishQuiz() {
    document.getElementById('final-total').innerText = totalQuestionsCount;
    document.getElementById('final-wrong').innerText = totalWrongAnswers;
    showScreen('result-screen');
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}
