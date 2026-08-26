const mobileMenu =
    document.getElementById("mobileMenu");

const sidebar =
    document.querySelector(".sidebar");


mobileMenu.addEventListener("click", function () {

    sidebar.classList.toggle("open");

});


const themeButton =
    document.getElementById("themeButton");


themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark");


    if (document.body.classList.contains("dark")) {

        themeButton.innerHTML =
            "<span>☀️</span> Light Mode";

    }

    else {

        themeButton.innerHTML =
            "<span>🌙</span> Dark Mode";

    }

});

const jokeButton =
    document.getElementById("jokeButton");

const jokeText =
    document.getElementById("jokeText");

const jokeType =
    document.getElementById("jokeType");


jokeButton.addEventListener(
    "click",
    getRandomJoke
);


async function getRandomJoke() {

    jokeButton.textContent =
        "⏳ Loading...";


    jokeText.textContent =
        "Fetching a fresh joke...";


    jokeType.textContent =
        "Connecting to API";


    try {

        const response =
            await fetch(
                "https://official-joke-api.appspot.com/random_joke"
            );


        if (!response.ok) {

            throw new Error(
                "API request failed"
            );

        }


        const data =
            await response.json();


        jokeText.textContent =
            data.setup + " " + data.punchline;


        jokeType.textContent =
            "Category: " + data.type;


    }

    catch (error) {

        jokeText.textContent =
            "Unable to load joke. Please try again.";


        jokeType.textContent =
            "Check your internet connection.";


        console.log(error);

    }


    jokeButton.textContent =
        "✨ Get New Joke";

}




const quizQuestions = [

    {
        question:
            "Which planet is known as the Red Planet?",

        answers:
            [
                "Earth",
                "Mars",
                "Jupiter",
                "Venus"
            ],

        correct:
            "Mars"
    },


    {
        question:
            "Which language is used to style a webpage?",

        answers:
            [
                "HTML",
                "CSS",
                "Java",
                "Python"
            ],

        correct:
            "CSS"
    },


    {
        question:
            "Which animal is known as the King of the Jungle?",

        answers:
            [
                "Tiger",
                "Lion",
                "Elephant",
                "Bear"
            ],

        correct:
            "Lion"
    },


    {
        question:
            "How many days are there in a leap year?",

        answers:
            [
                "364",
                "365",
                "366",
                "367"
            ],

        correct:
            "366"
    },


    {
        question:
            "Which device is used to take photographs?",

        answers:
            [
                "Printer",
                "Camera",
                "Router",
                "Speaker"
            ],

        correct:
            "Camera"
    }

];


let questionIndex = 0;

let score = 0;

let answered = false;

let completedQuizzes = 87;


const quizQuestion =
    document.getElementById("quizQuestion");

const quizAnswers =
    document.getElementById("quizAnswers");

const quizCounter =
    document.getElementById("quizCounter");

const quizProgress =
    document.getElementById("quizProgress");

const nextQuestion =
    document.getElementById("nextQuestion");

const currentScore =
    document.getElementById("currentScore");

const totalPoints =
    document.getElementById("totalPoints");

const quizCount =
    document.getElementById("quizCount");

const challengeProgress =
    document.getElementById("challengeProgress");

const challengeProgressText =
    document.getElementById("challengeProgressText");


function loadQuizQuestion() {

    answered = false;


    const current =
        quizQuestions[questionIndex];


    quizQuestion.textContent =
        current.question;


    quizCounter.textContent =
        `${questionIndex + 1} / ${quizQuestions.length}`;


    quizProgress.style.width =
        `${((questionIndex + 1) / quizQuestions.length) * 100}%`;


    quizAnswers.innerHTML = "";


    current.answers.forEach(function (answer) {

        const button =
            document.createElement("button");


        button.className =
            "quiz-answer";


        button.textContent =
            answer;


        button.addEventListener(
            "click",
            function () {

                selectQuizAnswer(
                    button,
                    answer
                );

            }
        );


        quizAnswers.appendChild(button);

    });

}


function selectQuizAnswer(
    button,
    answer
) {

    if (answered) {

        return;

    }


    answered = true;


    const correct =
        quizQuestions[questionIndex].correct;


    if (answer === correct) {

        button.classList.add("correct");

        score += 20;

        let currentPoints =
            parseInt(totalPoints.textContent);


        currentPoints += 20;


        totalPoints.textContent =
            currentPoints;


        currentScore.textContent =
            "Score: " + score;

        const completed =
            Math.min(
                questionIndex + 1,
                5
            );


        challengeProgressText.textContent =
            `${completed} / 5`;


        challengeProgress.style.width =
            `${completed * 20}%`;

    }

    else {

        button.classList.add("wrong");


        const buttons =
            document.querySelectorAll(
                ".quiz-answer"
            );


        buttons.forEach(function (btn) {

            if (
                btn.textContent === correct
            ) {

                btn.classList.add("correct");

            }

        });

    }

}


nextQuestion.addEventListener(
    "click",
    function () {

        if (!answered) {

            alert(
                "Please select an answer first!"
            );

            return;

        }


        questionIndex++;



        if (
            questionIndex >=
            quizQuestions.length
        ) {

            completedQuizzes++;


            quizCount.textContent =
                completedQuizzes;


            alert(
                "🎉 Quiz Completed!\n\n" +
                "Your Score: " +
                score +
                " / 100"
            );


            questionIndex = 0;

            score = 0;

            currentScore.textContent =
                "Score: 0";

        }


        loadQuizQuestion();

    }
);


loadQuizQuestion();


const galleryImages = [

    {
        image:
            "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1400&q=80",

        title:
            "Explore Beyond Limits",

        description:
            "Discover amazing places, ideas and experiences."
    },


    {
        image:
            "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=80",

        title:
            "Adventure Awaits",

        description:
            "Every journey starts with one small step."
    },


    {
        image:
            "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1400&q=80",

        title:
            "Find Your Escape",

        description:
            "Take a break and discover something beautiful."
    },


    {
        image:
            "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=80",

        title:
            "Dream Bigger",

        description:
            "There is always something new to explore."
    }

];


let imageIndex = 0;


const galleryImage =
    document.getElementById("galleryImage");

const galleryTitle =
    document.getElementById("galleryTitle");

const galleryDescription =
    document.getElementById("galleryDescription");

const galleryDots =
    document.querySelectorAll(".gallery-dots i");


function showGalleryImage(index) {

    const item =
        galleryImages[index];


    galleryImage.src =
        item.image;


    galleryTitle.textContent =
        item.title;


    galleryDescription.textContent =
        item.description;


    galleryDots.forEach(
        function (dot, i) {

            dot.classList.toggle(
                "active",
                i === index
            );

        }
    );

}


document
    .getElementById("nextImage")
    .addEventListener(
        "click",
        function () {

            imageIndex++;


            if (
                imageIndex >=
                galleryImages.length
            ) {

                imageIndex = 0;

            }


            showGalleryImage(
                imageIndex
            );

        }
    );


document
    .getElementById("previousImage")
    .addEventListener(
        "click",
        function () {

            imageIndex--;


            if (imageIndex < 0) {

                imageIndex =
                    galleryImages.length - 1;

            }


            showGalleryImage(
                imageIndex
            );

        }
    );


setInterval(
    function () {

        imageIndex++;


        if (
            imageIndex >=
            galleryImages.length
        ) {

            imageIndex = 0;

        }


        showGalleryImage(
            imageIndex
        );

    },
    5000
);




const facts = [

    "Octopuses have three hearts.",

    "Bananas are technically berries.",

    "A group of flamingos is called a flamboyance.",

    "The first computer mouse was made of wood.",

    "JavaScript was created in just 10 days.",

    "Honey can remain edible for thousands of years.",

    "A day on Venus is longer than its year.",

    "There are more stars in the universe than grains of sand on Earth.",

    "The Eiffel Tower becomes slightly taller during hot weather.",

    "Some cats are allergic to humans."
];


const factButton =
    document.getElementById("factButton");

const factText =
    document.getElementById("factText");


factButton.addEventListener(
    "click",
    function () {

        const randomIndex =
            Math.floor(
                Math.random() *
                facts.length
            );


        factText.textContent =
            facts[randomIndex];

    }
);


function scrollToSection(id) {

    document
        .getElementById(id)
        .scrollIntoView({
            behavior: "smooth"
        });

}


const searchInput =
    document.getElementById("searchInput");


searchInput.addEventListener(
    "keyup",
    function (event) {

        if (
            event.key === "Enter"
        ) {

            const text =
                searchInput.value.toLowerCase();


            if (
                text.includes("joke")
            ) {

                scrollToSection("joke");

            }

            else if (
                text.includes("quiz")
            ) {

                scrollToSection("quiz");

            }

            else if (
                text.includes("gallery")
            ) {

                scrollToSection("gallery");

            }

            else if (
                text.includes("fact")
            ) {

                scrollToSection("facts");

            }

            else {

                alert(
                    "Try searching: joke, quiz, gallery or fact"
                );

            }

        }

    }
);