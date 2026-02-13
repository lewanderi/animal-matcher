const form = document.getElementById("adjective-form");
const input = document.getElementById("adjektiivi");
const inputClarification = document.getElementById("input-clarification");
const resultsSection = document.getElementById("results-section");
const answer = document.getElementById("answer");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (input.value.trim() === "") {
        inputClarification.textContent = "Anna adjektiivi"
    } else {
        inputClarification.textContent = `Annoit adjektiivin ${input.value}, joka alkaa kirjaimella ${input.value[0].toUpperCase()}`;
        const adjective = input.value;
        const startingLetter = input.value[0].toLowerCase();
        form.reset();
        matchAnimal(startingLetter, adjective);
    }

});

function matchAnimal(letter, adjective) {
    fetch("mammals.json")
        .then(response => response.json())
        .then(mammals => {
            const correctMammals = [];
            mammals.forEach((animal) => {
                if (animal[0].toLowerCase() === letter) {
                    correctMammals.push(animal);
                }
            });
            if (correctMammals.length > 0) {
                resultsSection.classList.remove("hidden");
                const randomIndex = Math.floor(Math.random() * correctMammals.length);
                const chosenAnimal = correctMammals[randomIndex].toLowerCase();
                answer.textContent = `${adjective} ${chosenAnimal}`;

                navigator.clipboard.writeText(chosenAnimal)
                    .then(() => {
                        console.log("copied");
                    })
                    .catch(err => {
                        console.log(err);
                    })
            } else {
                answer.textContent = "Ei yhtään matchia";
            }
        });
};