const drinks = [
    { name: "Bloody Mary", img: "images/bloody-mary.jpg" },
    { name: "Red Sangria", img: "images/red-sangria.jpg" },
    { name: "Crimson Espresso", img: "images/crimson-espresso.jpg" },
    { name: "Midnight Martini", img: "images/midnight-martini.jpg" },
    { name: "Cherry Cola", img: "images/cherry-cola.jpg" },
    { name: "Tomato Juice", img: "images/tomato-juice.jpg" }
];

let secretDrink;
let guesses;

function startGame() {
    secretDrink = drinks[Math.floor(Math.random() * drinks.length)];
    guesses = 5;
    document.getElementById('guessesLeft').textContent = `Guesses left: ${guesses}`;
    document.getElementById('message').textContent = "";
    document.getElementById('drinkImage').style.display = "none";
    document.getElementById('guess').disabled = false;
    document.getElementById('guessBtn').disabled = false;
    document.getElementById('guess').value = "";
}

function checkGuess() {
    const guessInput = document.getElementById('guess');
    const guess = guessInput.value.trim().toLowerCase();
    const message = document.getElementById('message');
    const drinkImage = document.getElementById('drinkImage');

    if (!guess) {
        message.textContent = "Enter a drink name!";
        return;
    }

    if (guess === secretDrink.name.toLowerCase()) {
        message.innerHTML = `🎉 You guessed it! Winter smirks and says, 'Not bad, mortal.'`;
        drinkImage.src = secretDrink.img;
        drinkImage.style.display = "block";
        disableGame();
    } else {
        guesses--;
        guessInput.classList.add('shake');
        setTimeout(() => guessInput.classList.remove('shake'), 300);

        if (guesses > 0) {
            message.innerHTML = "❌ Winter shakes his head. 'Try again.'";
            document.getElementById('guessesLeft').textContent = `Guesses left: ${guesses}`;
        } else {
            message.innerHTML = `💀 You failed! The drink was "<strong>${secretDrink.name}</strong>".`;
            drinkImage.src = secretDrink.img;
            drinkImage.style.display = "block";
            disableGame();
        }
    }

    guessInput.value = "";
}

function disableGame() {
    document.getElementById('guess').disabled = true;
    document.getElementById('guessBtn').disabled = true;
}

document.getElementById('guessBtn').addEventListener('click', checkGuess);
document.getElementById('resetBtn').addEventListener('click', startGame);
document.getElementById('guess').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') checkGuess();
});

startGame();
