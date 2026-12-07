document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("nav");
    const currentPageLabel = document.getElementById("currentPageLabel");

    if (!menuToggle || !navigation || !currentPageLabel) return;

    const liens = navigation.querySelectorAll("a");

    // Déterminer la page actuellement sélectionnée
    const pageActuelle = window.location.pathname;

    liens.forEach(lien => {

        const url = new URL(lien.href, window.location.href);

        if (url.pathname === pageActuelle) {
            currentPageLabel.textContent = lien.textContent.trim();
            lien.setAttribute("aria-current", "page");
        }

    });

    // Ouverture et fermeture du menu
    menuToggle.addEventListener("click", function () {

        const ouvert = navigation.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", ouvert);
        menuToggle.setAttribute(
            "aria-label",
            ouvert ? "Fermer le menu" : "Ouvrir le menu"
        );

    });

    const diaporama = document.getElementById("diaporamaRefuge");

    if (!diaporama) return;

    const photos = diaporama.querySelectorAll("img#photo");

    const precedent = document.getElementById("photoPrecedente");
    const suivant = document.getElementById("photoSuivante");
    const compteur = document.getElementById("photoCompteur");

    let indexActuel = 0;

    function afficherPhoto(index) {

        photos.forEach(function (photo, i) {
            photo.classList.toggle("active", i === index);
        });

        compteur.textContent = (index + 1) + " / " + photos.length;

    }

    precedent.addEventListener("click", function () {

        indexActuel--;

        if (indexActuel < 0) {
            indexActuel = photos.length - 1;
        }

        afficherPhoto(indexActuel);

    });

    suivant.addEventListener("click", function () {

        indexActuel++;

        if (indexActuel >= photos.length) {
            indexActuel = 0;
        }

        afficherPhoto(indexActuel);

    });

    // Afficher la première photo
    afficherPhoto(indexActuel);

});
