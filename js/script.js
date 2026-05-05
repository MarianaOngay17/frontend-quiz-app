var dataJson;
var htmlData;
var cssData;
var javascriptData;
var accessData;

var quizQuestions;
var actualQuestion;
var score = 0;

const esperar = (ms) => new Promise(resolve => setTimeout(resolve, ms));

document.addEventListener('DOMContentLoaded', async function(){

    darkMode();

    dataJson = await getData();

    htmlData = dataJson.quizzes.find(item => item.title === "HTML");
    cssData = dataJson.quizzes.find(item => item.title === "CSS");
    javascriptData = dataJson.quizzes.find(item => item.title === "JavaScript");
    accessData = dataJson.quizzes.find(item => item.title === "Accessibility");

    const menuOption = document.querySelectorAll('.menu__option');

    menuOption.forEach(option => {
        option.addEventListener('click', function(){
            showThemeQuiz(this.id)
            showQuestions(this.id);
        });
    });

    const questionOptions = document.querySelectorAll('.questions__option');

    questionOptions.forEach(option => {
        option.addEventListener('click', function(){
            document.querySelector('.questions__option--active')?.classList.remove('questions__option--active');
            this.classList.add('questions__option--active');

            const submitError = document.querySelector('.questions__submit-error');
            const submit = document.querySelector('.questions__submit');
            submitError.classList.add('hidden')
            submit.classList.remove('questions__submit--error')

        });
    });

    const submitQuestion = document.querySelector('.questions__submit');

    submitQuestion.addEventListener('click', function(){
        validateAnswer();
    });

    const playAgain = document.querySelector('.score__button');

    playAgain.addEventListener('click', function(){
        restartQuiz();
    });

});

async function validateAnswer(){
    const optionActive = document.querySelector('.questions__option--active .questions__option-text');
    const submitError = document.querySelector('.questions__submit-error');
    const submit = document.querySelector('.questions__submit');

    if(optionActive == null){
        //mostrar mensaje de error
        submitError.classList.remove('hidden')
        submit.classList.add('questions__submit--error');
        return;
    }

    submitError.classList.add('hidden')
    submit.classList.remove('questions__submit--error')

    var correctAnswer = quizQuestions[actualQuestion -1].answer;

    if(optionActive.textContent == correctAnswer){
        //RESPUESTA CORRECTA
        var correct =  document.querySelector('.questions__option--active');
        var correctIcon =  document.querySelector('.questions__option--active .questions__icon-result');

        correct.classList.remove('questions__option--active')
        correct.classList.add('questions__option--correct')

        correctIcon.src = './assets/images/icon-correct.svg'

        score++;

        await esperar(3000);
        
        correct.classList.remove('questions__option--correct')
        correctIcon.src = ''

    
    }else{
        //RESPUESTA INCORRECTA
        var incorrect =  document.querySelector('.questions__option--active');
        var incorrectIcon =  document.querySelector('.questions__option--active .questions__icon-result');

        incorrect.classList.remove('questions__option--active')
        incorrect.classList.add('questions__option--incorrect')

        incorrectIcon.src = './assets/images/icon-incorrect.svg'

        const allOptionTexts = document.querySelectorAll('.questions__option-text');
        const correctSpan = Array.from(allOptionTexts).find(span => 
            span.textContent.trim() === correctAnswer
        );

        if (correctSpan) {
            const correctOptionContainer = correctSpan.closest('.questions__option');
            correctOptionContainer.classList.add('questions__option--correct'); 

            const correctIcon = document.querySelector('.questions__option--correct .questions__icon-result');
            correctIcon.src =  './assets/images/icon-correct.svg'

            await esperar(3000);

            incorrect.classList.remove('questions__option--incorrect')
            incorrectIcon.src = ''

            correctOptionContainer.classList.remove('questions__option--correct'); 
            correctIcon.src =  ''

        }

    }

    if(actualQuestion == 10){
        //MOSTRAR SCORE
        showScore();
    }else{
        nextQuestion();
    }

}

function showScore(){
    const questions = document.querySelector('.quiz__questions');
    const scoreDiv = document.querySelector('.quiz__score');
    
    questions.classList.add('hidden');
    scoreDiv.classList.remove('hidden');

    const scoreText = document.querySelector('#quiz-total-points');
    scoreText.textContent = score;
    console.log(score)
}

function nextQuestion(){
    actualQuestion++;

    const progress = document.querySelector('.questions__progress-bar');
    progress.value += 10;

    const questionNumber = document.querySelector('#question-number');
    const questionTitle = document.querySelector('.questions__title');
    const questionOptions = document.querySelectorAll('.questions__option-text');

    questionNumber.textContent = actualQuestion;
    questionTitle.textContent = quizQuestions[actualQuestion - 1].question;
    for(var i = 0; i < questionOptions.length; i++){
        questionOptions[i].textContent = quizQuestions[actualQuestion - 1].options[i]
    }



}

function showQuestions(title){
    const menu = document.querySelector('.quiz__menu');
    const questions = document.querySelector('.quiz__questions');

    menu.classList.add('hidden');
    questions.classList.remove('hidden');

    const questionNumber = document.querySelector('#question-number');
    const questionTitle = document.querySelector('.questions__title');
    const questionOptions = document.querySelectorAll('.questions__option-text');
    const progress = document.querySelector('.questions__progress-bar');

    progress.value = 10;
    actualQuestion = 1;
    questionNumber.textContent = actualQuestion;

    switch(title){
        case 'menu-html':
            quizQuestions = htmlData.questions;
            questionTitle.textContent = quizQuestions[actualQuestion - 1].question;
            

            for(var i = 0; i < questionOptions.length; i++){
                questionOptions[i].textContent = quizQuestions[actualQuestion - 1].options[i]
            }

            

        break;
        case 'menu-css':
            quizQuestions = cssData.questions;
            questionTitle.textContent = quizQuestions[actualQuestion - 1].question;

            for(var i = 0; i < questionOptions.length; i++){
                questionOptions[i].textContent = quizQuestions[actualQuestion - 1].options[i]
            }

        break;
        case 'menu-js':
            quizQuestions = javascriptData.questions;
            questionTitle.textContent = quizQuestions[actualQuestion - 1].question;

            for(var i = 0; i < questionOptions.length; i++){
                questionOptions[i].textContent = quizQuestions[actualQuestion - 1].options[i]
            }
            
        break;
        case 'menu-access':
            quizQuestions = accessData.questions;
            questionTitle.textContent = quizQuestions[actualQuestion - 1].question;

            for(var i = 0; i < questionOptions.length; i++){
                questionOptions[i].textContent = quizQuestions[actualQuestion - 1].options[i]
            }

        break;
    }


}

function showThemeQuiz(title){

    const quizTheme = document.querySelectorAll('.quiz__question-theme');
    const quizThemeIcon = document.querySelectorAll('.quiz__question-theme--icon');
    const quizThemeText = document.querySelectorAll('.quiz__question-theme--text');

    quizTheme.forEach(option => {
        option.classList.remove('hidden--visibility')
    });


    switch(title){
        case 'menu-html':
            quizThemeText.forEach(option => {
                option.textContent = htmlData.title;
            });

            quizThemeIcon.forEach(option => {
                option.src = htmlData.icon;
            });

            break;
        case 'menu-css':
            quizThemeText.forEach(option => {
                option.textContent = cssData.title;
            });
            quizThemeIcon.forEach(option => {
                option.src = cssData.icon;
            });

            break;
        case 'menu-js':
            quizThemeText.forEach(option => {
                option.textContent = javascriptData.title;
            });
            quizThemeIcon.forEach(option => {
                option.src = javascriptData.icon;
            });

            break;
        case 'menu-access':
            quizThemeText.forEach(option => {
                option.textContent = accessData.title;
            });
            quizThemeIcon.forEach(option => {
                option.src = accessData.icon;
            });
            break;
    }
}

function restartQuiz(){

    const menu = document.querySelector('.quiz__menu');
    const scoreDiv = document.querySelector('.quiz__score');

    menu.classList.remove('hidden')
    scoreDiv.classList.add('hidden')

    const quizTheme = document.querySelectorAll('.quiz__question-theme');
    const quizThemeIcon = document.querySelectorAll('.quiz__question-theme--icon');
    const quizThemeText = document.querySelectorAll('.quiz__question-theme--text');
    const progress = document.querySelector('.questions__progress-bar');

    
    quizTheme.forEach(option => {
        option.classList.add('hidden--visibility')
    });

    quizThemeText.forEach(option => {
        option.textContent = "";
    });

    quizThemeIcon.forEach(option => {
        option.src = "";
    });

    score = 0;
    actualQuestion = 0;
    quizQuestions = null;
    progress.value = 0;

}


async function getData(){
    const response = await fetch('../data/data.json');

    if (!response.ok) {
        console.log('Oops! Something went wrong.');
        return;
    }

    return await response.json();
}

function darkMode(){
    //preferencias del sistema
    const prefiereDarkMode = window.matchMedia('(prefers-color-scheme: dark)');
    const colorSwitch = document.querySelector('#checkbox-theme-switch');

    if(prefiereDarkMode.matches){
        document.body.classList.add('dark-mode');
        colorSwitch.checked = true;
        updateDarkModeImages(true)
    }else{
        document.body.classList.remove('dark-mode');
        colorSwitch.checked = false;
        updateDarkModeImages(false)
    }

    prefiereDarkMode.addEventListener('change', function(){
        if(prefiereDarkMode.matches){
            document.body.classList.add('dark-mode');
            colorSwitch.checked = true;
            updateDarkModeImages(true)
        }else{
            document.body.classList.remove('dark-mode');
            colorSwitch.checked = false;
            updateDarkModeImages(false)
        }
    })

    colorSwitch.addEventListener('change', function(e){
        if (e.target.checked) {
            document.body.classList.add('dark-mode');
            updateDarkModeImages(true)
        } else {
            document.body.classList.remove('dark-mode');
            updateDarkModeImages(false)
        }
    });

}

function updateDarkModeImages(darkmode){
    const sunIcon = document.querySelector('.quiz__theme--icon-sun');
    const moonIcon = document.querySelector('.quiz__theme--icon-moon');

    if(darkmode){
        sunIcon.src = 'assets/images/icon-sun-light.svg';  
        moonIcon.src = 'assets/images/icon-moon-light.svg';
    }else{
        sunIcon.src = 'assets/images/icon-sun-dark.svg';  
        moonIcon.src = 'assets/images/icon-moon-dark.svg';
    }

}

