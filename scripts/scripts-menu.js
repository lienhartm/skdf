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

});
