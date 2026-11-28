// BrainBuzz - Quiz Questions Array

const quizQuestions = [
    {
        question: "Who is our Web Development faculty?",
        answer: "hemanth sir"
    },
    {
        question: "Which language is used to structure web pages?",
        answer: "html"
    },
    {
        question: "What does CSS stand for?",
        answer: "cascading style sheets"
    },
    {
        question: "What does SPF stand for in sunscreen?",
        answer: "sun protection factor"
    },
    {
        question: "Which brand is famous for its Swoosh logo?",
        answer: "nike"
    },
    {
        question: "Which language makes web pages interactive?",
        answer: "javascript"
    }
];

// Function to run the quiz

function runQuiz() {

    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {

        let userAnswer = prompt(
            "Question " + (i + 1) + " of " +
            quizQuestions.length + "\n\n" +
            quizQuestions[i].question
        );

        if (userAnswer === null) {
            alert("Quiz cancelled!");
            return;
        }

        userAnswer = userAnswer.toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {

            score++;

            alert("Correct Answer! 🎉 Great Job!");

        } else {

            alert(
                "Oops! Incorrect Answer.\n" +
                "Correct Answer: " +
                quizQuestions[i].answer
            );
        }
    }

    let percentage = (score / quizQuestions.length) * 100;

    let message = "";

    if (percentage >= 80) {
        message = "Excellent! You are a Quiz Champion!";
    } else if (percentage >= 50) {
        message = "Good Job! Keep Learning!";
    } else {
        message = "Nice Try! Practice makes you better!";
    }

    alert(
        "QUIZ COMPLETED!\n\n" +
        "Your Score: " + score + "/" +
        quizQuestions.length + "\n" +
        "Percentage: " + percentage + "%\n\n" +
        message
    );

    document.getElementById("result").innerHTML =
        "🏆 Quiz Completed!<br>" +
        "Your Score: " + score + "/" +
        quizQuestions.length + "<br>" +
        percentage + "% - " + message;
}