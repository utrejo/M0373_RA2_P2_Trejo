const formulari = document.getElementById("contacte");
const resultat = document.getElementById("resultat");
formulari.querySelector("button").disabled = false;

// La validació HTML s'executa abans de l'esdeveniment submit.
formulari.addEventListener("submit", function (event) {
    event.preventDefault();
    resultat.textContent = "Les dades són vàlides. El formulari és de demostració i no s'ha enviat res.";
});

formulari.addEventListener("input", function () {
    resultat.textContent = "";
});
