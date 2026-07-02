
const quiz_array = [

    {
        question: "1. Which planet in our solar system is known for having a day that is longer than its year?",
       options : [
            "A) Mars",
            "B) Jupiter",
            "C) Venus",
            "D) Neptune"

        ],

        correct_answer:  "C) Venus "
    },

    {
        question: "2. What is the only known mammal capable of true, sustained flight?",

        options: [
            "A) Flying Squirrel",
            "B) Bat",
            "C) Sugar Glider",
            "D) Flying Lemur"
        ],

        correct_answer: "B) Bat"
    },

    {
        question: "3. Which ancient civilization built the Machu Picchu citadel in the 15th century?",
        options:[
            "A) The Aztecs",
            "B) The Mayans",
            "C) The Incas",
             "D) The Egyptians"
        ],

        correct_answer: "C) The Incas"
    }

]

let current_question = 0;

let score = 0;

const question_listing = document.getElementById("question");
const score_attempt = document.getElementById("score_attempt");
const option_buttons = document.querySelectorAll(".option-btn");
const next_button = document.getElementById("next_btn");
const feedback = document.getElementById("feedback");


function show_question() {

    feedback.textContent = "";
    question_listing.textContent = quiz_array[current_question].question;
    

    option_buttons.forEach((button, index) => {
        
        button.textContent = quiz_array[current_question].options[index];

        button.disabled = false;

    })


    
}

show_question();


// show the correct answer


option_buttons.forEach((button) => {
    button.addEventListener("click", () => {
        
        let selectedanswer = button.textContent;

        if (selectedanswer === quiz_array[current_question].correct_answer) {
            feedback.textContent = "correct";
            feedback.id = "correct";
            score++;
        } else {
            feedback.textContent = `wrong; correct answer is ${quiz_array[current_question].correct_answer}`;
            feedback.id = "feedback";
            

        }

        score_attempt.textContent = `score:${score}/${quiz_array.length}`;

         option_buttons.forEach((button) => {
        button.disabled = true;
    })
    })

    // option_buttons.forEach((button) => {
    //     button.disabled = true;
    // })
})

// add eventlistener to nextbutton

next_button.addEventListener("click", () => {
    current_question++;

    if (current_question < quiz_array.length) {
        show_question();
    } else {
        question_listing.textContent = "quizz completed";
        feedback.textContent = `final score : ${score}/${quiz_array.length}`
        option_buttons.forEach((button) => {
            button.style.display = "none";
            next_button.disabled = "true";
     })
    }
})