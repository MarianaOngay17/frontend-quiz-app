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
    keyMovility();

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

        option.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault(); 
                showThemeQuiz(e.target.id)
                showQuestions(e.target.id);
            }
        });
    });

    const questionOptions = document.querySelectorAll('.questions__option');

    questionOptions.forEach((option, index) => {
        option.addEventListener('click', function(){
            selectOption(option)
        });

        option.addEventListener('keydown',(e) =>{
            let nextIndex;

            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                selectOption(option)
            }
        });
    });

    const submitQuestion = document.querySelector('.questions__submit');

    submitQuestion.addEventListener('click', function(){
        validateAnswer();
    });

    submitQuestion.addEventListener('keydown',(e) =>{
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            validateAnswer();
        }
    });

    const playAgain = document.querySelector('.score__button');

    playAgain.addEventListener('click', function(){
        restartQuiz();
    });

    playAgain.addEventListener('keydown',(e) =>{
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            restartQuiz();
        }
    });
    
});

function keyMovility(){
    document.addEventListener('keydown', (e) => {
        const keys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
        if (!keys.includes(e.key)) return;

        // elementos que pueden recibir foco
        const focusableSelector = 'button, [href], input, select, textarea, [tabindex="0"]';
        const focusables = Array.from(document.querySelectorAll(focusableSelector))
            .filter(el => !el.disabled && el.offsetParent !== null); 

        const currentIndex = focusables.indexOf(document.activeElement);

        if (currentIndex > -1) {
            e.preventDefault(); // Evitamos el scroll de la página
            let nextIndex;

            if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                // Mover hacia adelante (con retorno al inicio)
                nextIndex = (currentIndex + 1) % focusables.length;
            } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                // Mover hacia atrás (con retorno al final)
                nextIndex = (currentIndex - 1 + focusables.length) % focusables.length;
            }

            // 3. Mover el foco al siguiente elemento
            focusables[nextIndex].focus();
        }
    });
}

function selectOption(element) {

    document.querySelector('.questions__option--active')?.classList.remove('questions__option--active');
    
    element.classList.add('questions__option--active');

    const submitError = document.querySelector('.questions__submit-error');
    const submit = document.querySelector('.questions__submit');
    if (submitError) submitError.classList.add('hidden');
    if (submit) submit.classList.remove('questions__submit--error');
}

async function validateAnswer(){
    const optionActive = document.querySelector('.questions__option--active .questions__option-text');
    const submitError = document.querySelector('.questions__submit-error');
    const submit = document.querySelector('.questions__submit');

    if(optionActive == null){
        //mostrar mensaje de error
        submitError.classList.remove('hidden')
        submit.classList.add('questions__submit--error');
        submitError.focus();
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

    setTheme(prefiereDarkMode.matches);

    prefiereDarkMode.addEventListener('change', (e) => setTheme(e.matches));

    colorSwitch.addEventListener('change', (e) => {
        setTheme(e.target.checked);
    });

    colorSwitch.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            colorSwitch.checked = !colorSwitch.checked;
            setTheme(colorSwitch.checked);
        }
    });

}

function setTheme(isDark) {
    const colorSwitch = document.querySelector('#checkbox-theme-switch');
    if (isDark) {
        document.body.classList.add('dark-mode');
        colorSwitch.checked = true;
    } else {
        document.body.classList.remove('dark-mode');
        colorSwitch.checked = false;
    }
    updateDarkModeImages(isDark);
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

