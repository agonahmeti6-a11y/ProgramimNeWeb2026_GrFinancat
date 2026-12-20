// A. Kërkimi sipas titullit të kartelës.
const search = document.getElementById("search");

if (search) {
    const cards = document.querySelectorAll(".concept");
    const noResults = document.getElementById("no-results");
    const clearSearch = document.getElementById("clear-search");

    function searchConcepts() {
        const term = search.value.trim().toLowerCase();
        let count = 0;

        for (const card of cards) {
            const title = card.querySelector("h3").textContent.toLowerCase();
            if (title.includes(term)) {
                card.hidden = false;
                count++;
            } else {
                card.hidden = true;
            }
        }
        if (count === 0) {
            noResults.textContent = "Nuk u gjet asnjë koncept financiare. Provo një fjale tjetër.";
        } else {
            noResults.textContent = "";
        }
    }

    search.addEventListener("input", searchConcepts);
    clearSearch.addEventListener("click", function () {
        search.value = "";
        searchConcepts();
        search.focus();
    });
}

// B. Formulari i planifikimit: kontroll shtesë dhe përmbledhje.
const planForm = document.getElementById("plan-form");

if (planForm) {
    const nameInput = document.getElementById("fullname");
    const formResult = document.getElementById("form-result");

    function clearPlanError() {
        nameInput.removeAttribute("aria-invalid");
        nameInput.removeAttribute("aria-describedby");
        formResult.classList.remove("error");
    }

    function showPlan(event) {
        event.preventDefault();
        const fullname = nameInput.value.trim();
        const email = document.getElementById("email").value;
        const goal = document.getElementById("goal").value;
        const amount = Number(document.getElementById("amount").value);

        if (fullname.length < 3) {
            formResult.textContent = "Shkruaj emrin dhe mbiemrin me të paktën 3 karaktere.";
            formResult.classList.add("error");
            nameInput.setAttribute("aria-invalid", "true");
            nameInput.setAttribute("aria-describedby", formResult.id);
        } else {
            clearPlanError();
            formResult.textContent = "Plani demonstrues: " + fullname +
                " (" + email + ") — " + goal + ", objektivi: " +
                amount.toFixed(2) + " €. Asnjë e dhënë nuk u dërgua në server.";
        }
    }

    planForm.addEventListener("submit", showPlan);
    planForm.addEventListener("input", function () {
        clearPlanError();
        formResult.textContent = "";
    });
    // Butoni aktivizohet pasi formulari ka kontrollin demonstrues.
    planForm.querySelector("button").disabled = false;
}

// C. Kuizi: kontrollo përgjigjet, numëro pikët dhe rifillo.
const quizForm = document.getElementById("quiz-form");

if (quizForm) {
    const quizResult = document.getElementById("quiz-result");
    const restartQuiz = document.getElementById("restart-quiz");
    const correctAnswers = ["a", "b", "c", "a", "b"];

    function checkQuiz(event) {
        event.preventDefault();
        let score = 0;
        for (let i = 0; i < correctAnswers.length; i++) {
            const answer = quizForm.querySelector('input[name="q' + (i + 1) + '"]:checked');
            if (!answer) {
                quizResult.textContent = "Përgjigju të gjitha pyetjeve para se të shikosh rezultatin.";
                quizResult.classList.add("error");
                return;
            }
            if (answer.value === correctAnswers[i]) {
                score++;
            }
        }
        quizResult.classList.remove("error");
        quizResult.textContent = "Rezultati: " + score + " nga " + correctAnswers.length + " pikë.";
    }

    quizForm.addEventListener("submit", checkQuiz);
    quizForm.addEventListener("change", function () {
        quizResult.textContent = "";
    });
    restartQuiz.addEventListener("click", function () {
        quizForm.reset();
        quizResult.textContent = "";
        quizResult.classList.remove("error");
    });
}
