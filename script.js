const mots = ["ordinateur", "voiture", "pendu", "chocolat", "pizza", "souris"];
let motSceret, lettresTrouvées, erreurs;

const maxErreurs = 6;
const motElt = document.getElementById("mot");
const errElt = document.getElementById("erreurs");
const msgElt = document.getElementById("message");
const clavier = document.getElementById("clavier");

function nouvellePartie() {
    motSceret = mots[Math.floor(Math.random() * mots.length)];
    lettresTrouvées = [];
    erreurs = 0;
    errElt.textContent = erreurs;
    msgElt.textContent = "";
    afficherMot();
    dessinerClavier();
}

function afficherMot() {
    motElt.textContent = motSceret
        .split("")
        .map(l => lettresTrouvées.includes(l) ? l : "-")
        .join(" ");
}

function dessinerClavier() {
    clavier.innerHTML = "";
    "abcdefghijklmnopqrstuvwxyz".split("").forEach(l => {
        const b = document.createElement("button");
        b.textContent = l;
        b.onclick = () => jouerLettre(l, b);
        clavier.appendChild(b);
    });
}

function désactiverClavier() {
    clavier.querySelectorAll("button").forEach(b => b.disabled = true);
}

function jouerLettre(l, bouton) {
    bouton.disabled = true;
    if (motSceret.includes(l)) {
        lettresTrouvées.push(l);
        afficherMot();
        if (motSceret.split("").every(x => lettresTrouvées.includes(x))) {
            msgElt.textContent = "Gagné!";
            désactiverClavier();
        }
    } else {
        erreurs++;
        errElt.textContent = erreurs;
        if (erreurs >= maxErreurs) {
            msgElt.textContent = "Perdu ! Le mot était : " + motSceret;
            désactiverClavier();
        }
    }
}

nouvellePartie();
