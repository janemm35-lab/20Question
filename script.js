class TwentyQuestionsGame {
    constructor() {
        this.questions = [];
        this.questionCount = 20;
        this.secret = this.generateSecretThought();
        this.gameOver = false;
        this.setupEventListeners();
    }

    generateSecretThought() {
        const thoughts = [
            'A cat', 'The Eiffel Tower', 'A bicycle', 'The moon', 'A book',
            'A smartphone', 'A mountain', 'An elephant', 'The ocean', 'A piano',
            'A rainbow', 'A spaceship', 'A volcano', 'A lighthouse', 'A dream'
        ];
        return thoughts[Math.floor(Math.random() * thoughts.length)];
    }

    setupEventListeners() {
        document.getElementById('submitBtn').addEventListener('click', () => this.submitQuestion());
        document.getElementById('userQuestion').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.submitQuestion();
        });
        document.getElementById('newGameBtn').addEventListener('click', () => this.newGame());
        document.getElementById('giveUpBtn').addEventListener('click', () => this.giveUp());
        document.getElementById('playAgainBtn').addEventListener('click', () => this.newGame());
    }

    submitQuestion() {
        if (this.gameOver) return;

        const input = document.getElementById('userQuestion');
        const question = input.value.trim();

        if (!question) {
            alert('Please ask a question!');
            return;
        }

        this.questions.push(question);
        this.questionCount--;
        this.displayQuestion(question);

        const answer = this.generateAnswer(question);
        setTimeout(() => this.displayAnswer(answer), 500);

        input.value = '';
        document.getElementById('questionCount').textContent = this.questionCount;

        if (this.questionCount <= 0) {
            this.endGame(`Game Over! I was thinking of: ${this.secret}`);
        }
    }

    generateAnswer(question) {
        const lowerQuestion = question.toLowerCase();
        
        // Simple heuristic-based answering
        if (lowerQuestion.includes('it') || lowerQuestion.includes('is')) {
            if (lowerQuestion.includes('animal') || lowerQuestion.includes('living')) {
                return this.secret.includes('cat') || this.secret.includes('elephant') ? 'Yes' : 'No';
            }
            if (lowerQuestion.includes('place') || lowerQuestion.includes('location')) {
                return ['Tower', 'mountain', 'ocean', 'lighthouse', 'volcano'].some(w => this.secret.includes(w)) ? 'Yes' : 'No';
            }
        }
        
        if (lowerQuestion.includes('color')) {
            return this.secret === 'A rainbow' ? 'Yes' : 'Maybe';
        }

        // Random answer for general questions
        return ['Yes', 'No', 'Maybe'][Math.floor(Math.random() * 3)];
    }

    displayQuestion(question) {
        const responseDiv = document.getElementById('responses');
        const item = document.createElement('div');
        item.className = 'response-item user';
        item.innerHTML = `<strong>You:</strong> ${this.escapeHtml(question)}`;
        responseDiv.appendChild(item);
        responseDiv.scrollTop = responseDiv.scrollHeight;
    }

    displayAnswer(answer) {
        const responseDiv = document.getElementById('responses');
        const item = document.createElement('div');
        item.className = 'response-item ai';
        item.innerHTML = `<strong>Game:</strong> ${answer}`;
        responseDiv.appendChild(item);
        responseDiv.scrollTop = responseDiv.scrollHeight;

        if (this.checkGuess()) {
            this.endGame('Congratulations! You guessed it correctly!');
        }
    }

    checkGuess() {
        const lastQuestion = this.questions[this.questions.length - 1].toLowerCase();
        return lastQuestion.includes(this.secret.toLowerCase()) || 
               this.secret.toLowerCase().includes(lastQuestion);
    }

    endGame(message) {
        this.gameOver = true;
        document.getElementById('gameContainer').classList.add('hidden');
        document.getElementById('endScreen').classList.remove('hidden');
        document.getElementById('endMessage').textContent = message;
    }

    giveUp() {
        this.endGame(`Game Over! I was thinking of: ${this.secret}`);
    }

    newGame() {
        this.questions = [];
        this.questionCount = 20;
        this.secret = this.generateSecretThought();
        this.gameOver = false;
        document.getElementById('responses').innerHTML = '';
        document.getElementById('userQuestion').value = '';
        document.getElementById('questionCount').textContent = '20';
        document.getElementById('gameContainer').classList.remove('hidden');
        document.getElementById('endScreen').classList.add('hidden');
    }

    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    new TwentyQuestionsGame();
});
