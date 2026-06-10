const questions = [
    {
        question: "What is the capital of Switzerland?",
        answers: ["Geneva", "Zurich", "Bern", "Basel"],
        correct: "Bern"
    },

    {
        question: "In which european country the majority of the populaion are muslims?",
        answers: ["France", "Serbia", "Albania", "Bulgaria"],
        correct: "Albania"
    },

    {
        question: "Who was the first American president?",
        answers: ["Theodor Rosevelt", "Benjamin Franklin", "Abraham Linkoln", "George Washington"],
        correct: "George Washington"
    },

    {
        question: "What is the capital of Canada?",
        answers: ["Toronto", "Ottawa", "Vancouver", "Montreal"],
        correct: "Ottawa"
    },

    {
        question: "What is the most populated country?",
        answers: ["China", "USA", "India", "Indonesia"],
        correct: "India"
    },

    {
        question: "What is the smallest country in the world?",
        answers: ["Monaco", "Andorra", "Luxembourg", "Vatican City"],
        correct: "Vatican City"
    },
    
    {
        question: "Which of these countries have the most time zones?",
        answers: ["USA", "China", "United Kingdom", "France"],
        correct: "France"
    },

    {
        question: "Which country have won the most olympic medals?",
        answers: ["China", "Germany", "United Kingdom", "USA"],
        correct: "USA"
    }
];



const questionElement = 
      document.getElementById("question");

const answerButtons =
      document.querySelectorAll(".answer-btn");

      console.log(answerButtons.length);

const scoreElement =
      document.getElementById("score");

const resultMessage = document.getElementById("result-message");    

const progress = document.getElementById("progress");
  
let currentQuestion = 0;

let score = 0;

console.log({
    questionElement,
    resultMessage,
    progress
});

function showQuestion() {

    resultMessage.textContent = "";
    const question = 
        questions[currentQuestion];
        

    questionElement.textContent = 
        question.question;
        progress.textContent = `Question ${currentQuestion + 1}/${questions.length}`;
        
    answerButtons.forEach((button, index) => {
        button.textContent = 
            question.answers[index]; 
    });


}

showQuestion();



answerButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedAnswer = button.textContent;

        const correctAnswer =
            questions[currentQuestion].correct;

        if (selectedAnswer === correctAnswer) {

            score++;

            resultMessage.textContent = "✅ Correct!";
            resultMessage.className = "correct";

        } else {

            resultMessage.textContent =
                `❌ Wrong! Correct answer: ${correctAnswer}`;

            resultMessage.className = "wrong";
        }

        scoreElement.textContent =
            `Score: ${score}`;

        setTimeout(() => {

            currentQuestion++;

            if (currentQuestion < questions.length) {
                showQuestion();
            } else {
                questionElement.textContent =
                    `Quiz finished! Score: ${score}/${questions.length}`;
            }

        }, 1500);

    });

});
console.log("Buttons found:", answerButtons.length);
       