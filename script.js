const form = document.getElementById("adjective-form");
const input = document.getElementById("adjektiivi");
const inputClarification = document.getElementById("input-clarification");
const resultsSection = document.getElementById("results-section");
const answer = document.getElementById("answer");
const copyAllBtn = document.getElementById("copy-all");
const copyAnimalBtn = document.getElementById("copy-animal");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (input.value.trim() === "") {
        inputClarification.textContent = "Anna adjektiivi";
        resultsSection.classList.add("hidden");
    } else {
        inputClarification.innerHTML = `Annoit adjektiivin <span class="italic-word"></span>, joka alkaa kirjaimella ${input.value[0].toUpperCase()}`;
        document.querySelector(".italic-word").textContent = input.value;
        const adjective = input.value.toLowerCase();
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

                copyAllBtn.addEventListener("click", () => {
                    navigator.clipboard.writeText(answer.textContent)
                        .then(() => {
                            copyAllBtn.textContent = "Kopioitu!";
                        setTimeout(() => {
                            copyAllBtn.textContent = "Kopioi kaikki";
                        }, 1500)
                        })
                });

                copyAnimalBtn.addEventListener("click", () => {
                    navigator.clipboard.writeText(chosenAnimal)
                        .then(() => {
                            copyAnimalBtn.textContent = "Kopioitu!";
                        setTimeout(() => {
                            copyAnimalBtn.textContent = "Kopioi eläin";
                        }, 1500)
                        })
                });

            } else {
                resultsSection.classList.remove("hidden");
                answer.textContent = "Ei yhtään matchia";
            }
        });
};