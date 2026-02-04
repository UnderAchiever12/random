// first we will get all 7 buttons using query selector 
// 7 buttons with class drum we will get using query selector and add event listnere to it 
// now we will use for loop because we want to add event listener to each of them 
// button , 'click' which is an inbuilt event type in js 

var numberofdrums = document.querySelectorAll('.drum').length;

for (let i = 0; i < numberofdrums; i++) {
    document.querySelectorAll('.drum')[i].addEventListener('click', function () {
        var buttonn = this.innerHTML;
        makeSound(buttonn);
        createAnimation(buttonn);
    })
}

// in the code below we are telling the web page to look for key press 
// event.key tells us which key was pressed 
// makeSound(key) will play a particular sound on a key press 
document.addEventListener('keypress', function (event) {
    makeSound(event.key)
    createAnimation(event.key)
})

function makeSound(key) {
    switch (key) {
        case 'w':
            var tom1 = new Audio('sounds/tom-1.mp3');
            tom1.play();
            break;
        case 'a':
            var tom2 = new Audio('sounds/tom-2.mp3');
            tom2.play();
            break;
        case 's':
            var tom3 = new Audio('sounds/tom-3.mp3');
            tom3.play();
            break;
        case 'd':
            var tom4 = new Audio('sounds/tom-4.mp3');
            tom4.play();
            break;
        case 'j':
            var snare = new Audio('sounds/snare.mp3');
            snare.play();
            break;
        case 'k':
            var crash = new Audio('sounds/crash.mp3');
            crash.play();
            break;
        case 'l':
            var kick = new Audio('sounds/kick-bass.mp3');
            kick.play();
            break;
    }
}

function createAnimation(currentKey) {
    var activeButton = document.querySelector('.' + currentKey);
    activeButton.classList.add('pressed');
    setTimeout(function () {
        activeButton.classList.remove('pressed');
    }, 200);
}