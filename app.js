let startQuiz = document.querySelector(".quizStart");
let questionheader = document.createElement("h2");
let QuestionContainer = document.querySelector(".question-container");
let questionLine = document.querySelector(".questionLine");
let optionOne = document.querySelector(".option1");
let optionTwo = document.querySelector(".option2");
let optionThree = document.querySelector(".option3");
let optionFour = document.querySelector(".option4");
let skipButton = document.querySelector(".skip-button");
let nextButton = document.querySelector(".next-button");
let previousButton = document.querySelector(".back-button");
let paragraph = document.querySelector("p");
let submitcontainer = document.querySelector(".submit-btn");
let opt3 = document.querySelector(".opt3");
let opt4 = document.querySelector(".opt4");
let submitButton = document.querySelector(".submit");
let resultsContainer = document.querySelector(".result-container");
let timeLeftSpan = document.querySelector('.time-left');
let currentQuestionSpan = document.querySelector('.current-question');
let totalQuestionsSpan = document.querySelector('.total-questions');
// let radioButtons = document.querySelectorAll('input[type="radio"]');


let quizApi = "https://opentdb.com/api.php?amount=10";

function startQuizFunction() {


    let quizApipromise = fetch(quizApi);
    let quizApiResponse = quizApipromise.then((response) => {
        return response.json();
    }).then((data) => {
        startQuiz.classList.add("hide");
        paragraph.classList.add("hide");
        QuestionContainer.classList.remove("hide");



        let i = 0;
        console.log(data);
        let quizData = data.results;
    // Update total questions in UI
    totalQuestionsSpan.textContent = quizData.length;
        console.log(quizData);
        let question = quizData[i].question;
        questionLine.textContent = `Q${[i + 1]}. ${question}`;
        let copyIncorrect = [...quizData[i].incorrect_answers];
        console.log(copyIncorrect);
        let AllAnswers = [...copyIncorrect, quizData[i].correct_answer];
        console.log(AllAnswers.sort(() => Math.random() - 0.5));

        // Check if the question type is boolean
        if (quizData[i].type === "boolean") {
            optionOne.textContent = AllAnswers[0];
            optionTwo.textContent = AllAnswers[1];
            opt3.classList.add("hide");
            opt4.classList.add("hide");
        } else {
            optionOne.textContent = AllAnswers[0];
            optionTwo.textContent = AllAnswers[1];
            optionThree.textContent = AllAnswers[2];
            optionFour.textContent = AllAnswers[3];
            opt3.classList.remove("hide");
            opt4.classList.remove("hide");
        }
        previousButton.classList.add("hide");

        let userAnswers = []; // Array to store user answers
        let timerId = null;
        const QUESTION_TIME = 30; // seconds
        let remainingTime = QUESTION_TIME;

        function startTimer() {
            clearTimer();
            remainingTime = QUESTION_TIME;
            updateTimeUI();
            timerId = setInterval(() => {
                remainingTime -= 1;
                updateTimeUI();
                if (remainingTime <= 0) {
                    clearTimer();
                    // Auto-skip/advance when time runs out
                    handleTimeout();
                }
            }, 1000);
        }

        function clearTimer() {
            if (timerId) {
                clearInterval(timerId);
                timerId = null;
            }
        }

        function updateTimeUI() {
            if (timeLeftSpan) timeLeftSpan.textContent = String(remainingTime);
            if (currentQuestionSpan) currentQuestionSpan.textContent = String(i + 1);
        }

        function handleTimeout() {
            // If user hasn't selected an answer, leave undefined and just move on
            if (i < quizData.length - 1) {
                i++;
                loadQuestion(i);
            } else {
                // Last question timed out -> submit
                submitQuiz();
            }
        }

        function resetOptions() {
            // Reset all radio buttons
            document.querySelectorAll('input[name="answer"]').forEach((radio) => {
                radio.checked = false;
            });
        }

        function loadSavedAnswer(index) {
            // Load the saved answer for the current question
            if (userAnswers[index] !== undefined) {
                document.querySelectorAll('input[name="answer"]').forEach((radio) => {
                    if (radio.value === userAnswers[index]) {
                        radio.checked = true;
                    }
                });
            }
        }
       
        nextButton.addEventListener("click", () => {
            // Save the selected answer
            const selectedOption = document.querySelector('input[name="answer"]:checked');
            if (selectedOption) {
                userAnswers[i] = selectedOption.value; // Save the selected answer
                i++;
                if (i < quizData.length) {
                        // start/reset timer for the newly loaded question
                        startTimer();
                    questionLine.textContent = `Q${[i + 1]}. ${quizData[i].question}`;
                    copyIncorrect = [...quizData[i].incorrect_answers];
                    AllAnswers = [...copyIncorrect, quizData[i].correct_answer];
                    AllAnswers.sort(() => Math.random() - 0.5);

                    // Check if the question type is boolean
                    if (quizData[i].type === "boolean") {
                        optionOne.textContent = AllAnswers[0];
                        optionTwo.textContent = AllAnswers[1];
                        opt3.classList.add("hide");
                        opt4.classList.add("hide");
                    } else {
                        optionOne.textContent = AllAnswers[0];
                        optionTwo.textContent = AllAnswers[1];
                        optionThree.textContent = AllAnswers[2];
                        optionFour.textContent = AllAnswers[3];
                        opt3.classList.remove("hide");
                        opt4.classList.remove("hide");
                    }

                    resetOptions(); // Reset radio buttons for the next question
                    loadSavedAnswer(i); // Load the saved answer for the next question
                    if (i === quizData.length - 1) {
                        submitcontainer.classList.remove("hide");
                        nextButton.classList.add("hide");

                    }
                    if (i === 1) {
                        previousButton.classList.remove("hide");
                    }
                }
            } else {
                alert("Please select an answer before proceeding.");
            }
        });

        previousButton.addEventListener("click", () => {
            if (i > 0) {
                i--;
                // start/reset timer for the newly loaded question
                startTimer();
                questionLine.textContent = `Q${[i + 1]}. ${quizData[i].question}`;
                copyIncorrect = [...quizData[i].incorrect_answers];
                AllAnswers = [...copyIncorrect, quizData[i].correct_answer];
                AllAnswers.sort(() => Math.random() - 0.5);

                // Check if the question type is boolean
                if (quizData[i].type === "boolean") {
                    optionOne.textContent = AllAnswers[0];
                    optionTwo.textContent = AllAnswers[1];
                    opt3.classList.add("hide");
                    opt4.classList.add("hide");
                } else {
                    optionOne.textContent = AllAnswers[0];
                    optionTwo.textContent = AllAnswers[1];
                    optionThree.textContent = AllAnswers[2];
                    optionFour.textContent = AllAnswers[3];
                    opt3.classList.remove("hide");
                    opt4.classList.remove("hide");
                }

                resetOptions(); // Reset radio buttons for the previous question
                loadSavedAnswer(i); // Load the saved answer for the previous question
                if (i === quizData.length - 2) {
                    nextButton.classList.remove("hide");

                }
                if (i === 0) {
                    previousButton.classList.add("hide");
                }
            }
        });

         skipButton.addEventListener("click", () => {
            i++;
            if (i < quizData.length) {
                // start/reset timer for the newly loaded question
                startTimer();
                questionLine.textContent = `Q${[i + 1]}. ${quizData[i].question}`;
                copyIncorrect = [...quizData[i].incorrect_answers];
                AllAnswers = [...copyIncorrect, quizData[i].correct_answer];
                AllAnswers.sort(() => Math.random() - 0.5);

                // Check if the question type is boolean
                if (quizData[i].type === "boolean") {
                    optionOne.textContent = AllAnswers[0];
                    optionTwo.textContent = AllAnswers[1];
                    opt3.classList.add("hide");
                    opt4.classList.add("hide");
                } else {
                    optionOne.textContent = AllAnswers[0];
                    optionTwo.textContent = AllAnswers[1];
                    optionThree.textContent = AllAnswers[2];
                    optionFour.textContent = AllAnswers[3];
                    opt3.classList.remove("hide");
                    opt4.classList.remove("hide");
                }

                resetOptions(); // Reset radio buttons for the skipped question
                loadSavedAnswer(i); // Load any saved answer for the skipped question

                // Handle navigation buttons
                if (i === quizData.length - 1) {
                    submitcontainer.classList.remove("hide");
                    nextButton.classList.add("hide");
                } else {
                    nextButton.classList.remove("hide");
                    submitcontainer.classList.add("hide");
                }
                if (i === 1) {
                    previousButton.classList.remove("hide");
                }
                if (i === 0) {
                    previousButton.classList.add("hide");
                }
            }
        });
        function loadQuestion(index) {
            questionLine.textContent = `Q${[index + 1]}. ${quizData[index].question}`;
            copyIncorrect = [...quizData[index].incorrect_answers];
            AllAnswers = [...copyIncorrect, quizData[index].correct_answer];
            AllAnswers.sort(() => Math.random() - 0.5);

            // Check if the question type is boolean
            if (quizData[index].type === "boolean") {
                optionOne.textContent = AllAnswers[0];
                optionTwo.textContent = AllAnswers[1];
                opt3.classList.add("hide");
                opt4.classList.add("hide");
            } else {
                optionOne.textContent = AllAnswers[0];
                optionTwo.textContent = AllAnswers[1];
                optionThree.textContent = AllAnswers[2];
                optionFour.textContent = AllAnswers[3];
                opt3.classList.remove("hide");
                opt4.classList.remove("hide");
            }

            resetOptions(); // Reset radio buttons for the question
            loadSavedAnswer(index); // Load any saved answer
            // UI buttons
            if (index === quizData.length - 1) {
                submitcontainer.classList.remove("hide");
                nextButton.classList.add("hide");
            } else {
                submitcontainer.classList.add("hide");
                nextButton.classList.remove("hide");
            }
            if (index === 0) {
                previousButton.classList.add("hide");
            } else {
                previousButton.classList.remove("hide");
            }
            // update question count and start timer
            updateTimeUI();
            startTimer();
        }

        function submitQuiz() {
            const selectedOption = document.querySelector('input[name="answer"]:checked');
            if (selectedOption) {
                userAnswers[i] = selectedOption.value; // Save the selected answer
            }
            loadSavedAnswer(i); // Load the saved answer for the last question
            // clear timer when submitting
            clearTimer();
            resultsContainer.classList.remove("hide");
            QuestionContainer.classList.add("hide");
            submitButton.classList.add("hide");
            console.log(userAnswers);};
        submitButton.addEventListener("click", submitQuiz);

        // Start timer for first question
        startTimer();

    }).catch((error) => {
        console.log(error);
    });
}

// Add click event listeners to option divs
document.querySelectorAll('.opt1, .opt2, .opt3, .opt4').forEach((optionDiv) => {
    optionDiv.addEventListener('click', () => {
        const input = optionDiv.querySelector('input[type="radio"]');
        if (input) {
            input.checked = true; // Check the corresponding radio button
        }
    });
});

startQuiz.addEventListener("click", startQuizFunction);

