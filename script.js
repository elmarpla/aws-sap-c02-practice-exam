class ExamApp {
    constructor() {
        this.questions = [];
        this.currentIndex = 0;
        this.userAnswers = {};
        this.stats = {
            answered: 0,
            correct: 0,
            incorrect: 0
        };
        this.filterMode = 'all';
        this.filteredIndices = [];
        this.currentMode = 'exam'; // 'exam' or 'study'
        this.filteredQuestions = []; // For study mode search

        this.init();
    }

    async init() {
        await this.loadQuestions();
        this.setupEventListeners();
        this.setupKeyboardShortcuts();
        this.filteredIndices = Array.from({ length: this.questions.length }, (_, i) => i);
        this.filteredQuestions = [...this.questions];
        this.displayQuestion(0);
        this.updateStats();
        this.renderStudyMode();
    }

    async loadQuestions() {
        try {
            const response = await fetch('data/questions.json');
            this.questions = await response.json();
            console.log(`Loaded ${this.questions.length} questions`);
        } catch (error) {
            console.error('Error loading questions:', error);
            document.getElementById('questionText').textContent = 'Error al cargar las preguntas';
        }
    }

    setupEventListeners() {
        // Mode switching
        document.getElementById('btnExamMode').addEventListener('click', () => this.switchMode('exam'));
        document.getElementById('btnStudyMode').addEventListener('click', () => this.switchMode('study'));

        // Exam mode buttons
        document.getElementById('btnNext').addEventListener('click', () => this.nextQuestion());
        document.getElementById('btnPrevious').addEventListener('click', () => this.previousQuestion());
        document.getElementById('btnReveal').addEventListener('click', () => this.revealAnswer());
        document.getElementById('btnJump').addEventListener('click', () => this.jumpToQuestion());
        document.getElementById('jumpInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.jumpToQuestion();
        });

        // Filter buttons
        document.getElementById('btnShowAll').addEventListener('click', () => this.setFilter('all'));
        document.getElementById('btnShowAnswered').addEventListener('click', () => this.setFilter('answered'));
        document.getElementById('btnShowPending').addEventListener('click', () => this.setFilter('pending'));

        // Study mode search
        document.getElementById('searchInput').addEventListener('input', (e) => this.searchQuestions(e.target.value));

        // Modal
        document.getElementById('closeModal').addEventListener('click', () => this.closeModal());
        document.getElementById('btnCloseModal').addEventListener('click', () => this.closeModal());
        document.getElementById('answerModal').addEventListener('click', (e) => {
            if (e.target.id === 'answerModal') this.closeModal();
        });
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    this.nextQuestion();
                } else if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    this.previousQuestion();
                }
            }
            // Single letter shortcuts for options
            if (['a', 'b', 'c', 'd'].includes(e.key.toLowerCase())) {
                const option = e.key.toUpperCase();
                const optionElements = document.querySelectorAll('.option');
                optionElements.forEach(el => {
                    if (el.dataset.option === option) {
                        this.selectOption(option);
                    }
                });
            }
        });
    }

    displayQuestion(filteredIndex) {
        const realIndex = this.filteredIndices[filteredIndex];
        this.currentIndex = filteredIndex;
        const question = this.questions[realIndex];

        if (!question) return;

        // Update header
        document.getElementById('questionNumber').textContent = `Pregunta ${question.number}`;
        document.getElementById('questionText').textContent = question.question;

        // Clear options
        const optionsWrapper = document.getElementById('optionsWrapper');
        optionsWrapper.innerHTML = '';

        // Display options
        Object.entries(question.options).forEach(([letter, text]) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option';
            optionDiv.dataset.option = letter;

            const userAnswer = this.userAnswers[realIndex];
            if (userAnswer === letter) {
                optionDiv.classList.add('selected');
            }

            optionDiv.innerHTML = `
                <div class="option-letter">${letter}</div>
                <div class="option-text">${text}</div>
            `;

            optionDiv.addEventListener('click', () => this.selectOption(letter, realIndex));
            optionsWrapper.appendChild(optionDiv);
        });

        // Update progress
        const progress = ((filteredIndex + 1) / this.filteredIndices.length) * 100;
        document.getElementById('progressFill').style.width = `${progress}%`;
        document.getElementById('progressText').textContent = 
            `Pregunta ${filteredIndex + 1} de ${this.filteredIndices.length}`;

        // Update buttons
        document.getElementById('btnPrevious').disabled = filteredIndex === 0;
        document.getElementById('btnNext').disabled = filteredIndex === this.filteredIndices.length - 1;

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    selectOption(letter, realIndex = null) {
        if (realIndex === null) {
            realIndex = this.filteredIndices[this.currentIndex];
        }

        this.userAnswers[realIndex] = letter;
        this.updateStats();
        this.displayQuestion(this.currentIndex);
    }

    nextQuestion() {
        if (this.currentIndex < this.filteredIndices.length - 1) {
            this.displayQuestion(this.currentIndex + 1);
        }
    }

    previousQuestion() {
        if (this.currentIndex > 0) {
            this.displayQuestion(this.currentIndex - 1);
        }
    }

    jumpToQuestion() {
        const input = document.getElementById('jumpInput');
        const questionNumber = parseInt(input.value);
        
        if (isNaN(questionNumber) || questionNumber < 1 || questionNumber > this.questions.length) {
            alert('Número de pregunta inválido');
            return;
        }

        // Find the filtered index for this question
        const realIndex = this.questions.findIndex(q => q.number === questionNumber);
        const filteredIndex = this.filteredIndices.indexOf(realIndex);

        if (filteredIndex !== -1) {
            this.displayQuestion(filteredIndex);
            input.value = '';
        } else {
            alert('Pregunta no encontrada en el filtro actual');
        }
    }

    revealAnswer() {
        const realIndex = this.filteredIndices[this.currentIndex];
        const question = this.questions[realIndex];

        // Show correct answer
        const answerLetter = question.correct_answer;
        document.getElementById('answerLetter').textContent = answerLetter;
        document.getElementById('answerText').textContent = question.options[answerLetter];

        // Show user answer if exists
        const userAnswer = this.userAnswers[realIndex];
        const userAnswerDiv = document.getElementById('userAnswer');
        if (userAnswer) {
            userAnswerDiv.classList.remove('hidden');
            document.getElementById('userAnswerLetter').textContent = userAnswer;
            
            // Show if correct or incorrect
            if (userAnswer === answerLetter) {
                document.getElementById('userAnswerLetter').style.color = '#4caf50';
                document.getElementById('userAnswerLetter').textContent += ' ✓ Correcto';
            } else {
                document.getElementById('userAnswerLetter').style.color = '#f44336';
                document.getElementById('userAnswerLetter').textContent += ' ✗ Incorrecto';
            }
        } else {
            userAnswerDiv.classList.add('hidden');
        }

        this.openModal();
    }

    openModal() {
        document.getElementById('answerModal').classList.remove('hidden');
    }

    closeModal() {
        document.getElementById('answerModal').classList.add('hidden');
    }

    updateStats() {
        let answered = 0;
        let correct = 0;

        Object.entries(this.userAnswers).forEach(([index, answer]) => {
            const question = this.questions[index];
            answered++;
            if (answer === question.correct_answer) {
                correct++;
            }
        });

        this.stats.answered = answered;
        this.stats.correct = correct;
        this.stats.incorrect = answered - correct;

        document.getElementById('statAnswered').textContent = answered;
        document.getElementById('statCorrect').textContent = correct;
        document.getElementById('statIncorrect').textContent = this.stats.incorrect;
    }

    setFilter(mode) {
        this.filterMode = mode;

        // Update button states
        document.getElementById('btnShowAll').classList.remove('active');
        document.getElementById('btnShowAnswered').classList.remove('active');
        document.getElementById('btnShowPending').classList.remove('active');

        if (mode === 'all') {
            document.getElementById('btnShowAll').classList.add('active');
            this.filteredIndices = Array.from({ length: this.questions.length }, (_, i) => i);
        } else if (mode === 'answered') {
            document.getElementById('btnShowAnswered').classList.add('active');
            this.filteredIndices = Object.keys(this.userAnswers).map(i => parseInt(i));
        } else if (mode === 'pending') {
            document.getElementById('btnShowPending').classList.add('active');
            this.filteredIndices = Array.from({ length: this.questions.length }, (_, i) => i)
                .filter(i => !this.userAnswers.hasOwnProperty(i));
        }

        if (this.filteredIndices.length > 0) {
            this.displayQuestion(0);
        }
    }

    switchMode(mode) {
        this.currentMode = mode;
        
        // Update button states
        document.getElementById('btnExamMode').classList.remove('active');
        document.getElementById('btnStudyMode').classList.remove('active');
        document.getElementById(`btn${mode.charAt(0).toUpperCase() + mode.slice(1)}Mode`).classList.add('active');

        // Show/hide mode content
        document.getElementById('examMode').classList.toggle('hidden', mode !== 'exam');
        document.getElementById('studyMode').classList.toggle('hidden', mode !== 'study');
        document.getElementById('progressInfo').classList.toggle('hidden', mode !== 'exam');

        if (mode === 'study') {
            this.renderStudyMode();
        }
    }

    searchQuestions(searchTerm) {
        const term = searchTerm.toLowerCase().trim();
        
        if (term === '') {
            this.filteredQuestions = [...this.questions];
        } else {
            this.filteredQuestions = this.questions.filter(question => {
                const questionText = question.question.toLowerCase();
                const correctAnswer = question.options[question.correct_answer].toLowerCase();
                return questionText.includes(term) || correctAnswer.includes(term);
            });
        }

        document.getElementById('searchResults').textContent = 
            `${this.filteredQuestions.length} pregunta${this.filteredQuestions.length !== 1 ? 's' : ''} encontrada${this.filteredQuestions.length !== 1 ? 's' : ''}`;
        
        this.renderStudyMode();
    }

    renderStudyMode() {
        const questionsList = document.getElementById('questionsList');
        questionsList.innerHTML = '';

        this.filteredQuestions.forEach(question => {
            const questionDiv = document.createElement('div');
            questionDiv.className = 'study-question';
            
            const correctAnswer = question.options[question.correct_answer];
            
            questionDiv.innerHTML = `
                <div class="study-question-header">
                    <div class="study-question-number">Pregunta ${question.number}</div>
                </div>
                <div class="study-question-text">${question.question}</div>
                <div class="study-answer">
                    <div class="study-answer-label">
                        ✅ Respuesta Correcta (${question.correct_answer}):
                    </div>
                    <div class="study-answer-text">${correctAnswer}</div>
                </div>
            `;
            
            questionsList.appendChild(questionDiv);
        });
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new ExamApp();
});
