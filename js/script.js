
document.addEventListener("DOMContentLoaded", () => {


    // ========================================
    // 1. INITIALISATION DES ICÔNES LUCIDE
    // ========================================

    if (window.lucide) {
        window.lucide.createIcons();
    }


    // ========================================
    // 2. MENU DE NAVIGATION SUR MOBILE
    // ========================================

    const menuButton = document.getElementById("mobileMenuButton");
    const sidebar = document.querySelector(".sidebar");

    if (menuButton && sidebar) {

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.addEventListener("click", () => {

            const menuOuvert = sidebar.classList.toggle("open");

            menuButton.setAttribute(
                "aria-expanded",
                String(menuOuvert)
            );

            menuButton.setAttribute(
                "aria-label",
                menuOuvert ? "Fermer le menu" : "Ouvrir le menu"
            );

        });


        // Fermer le menu lorsqu'on clique en dehors

        document.addEventListener("click", (event) => {

            if (
                sidebar.classList.contains("open") &&
                !sidebar.contains(event.target) &&
                !menuButton.contains(event.target)
            ) {

                sidebar.classList.remove("open");

                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Ouvrir le menu");

            }

        });


        // Fermer le menu après avoir sélectionné une page

        const liensMenu = sidebar.querySelectorAll("a");

        liensMenu.forEach((lien) => {

            lien.addEventListener("click", () => {

                sidebar.classList.remove("open");

                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Ouvrir le menu");

            });

        });

    }


    // ========================================
    // 3. GESTION DES ONGLETS DE COMPÉTENCES
    // ========================================

    const tabButtons = document.querySelectorAll(".tab-button");
    const tabPanels = document.querySelectorAll(".tab-panel");


    // Fonction pour activer un onglet

    function activateTab(button) {

        if (!button) return;

        // Récupérer l'identifiant du panneau
        const target = button.dataset.target;

        // Désactiver tous les boutons
        tabButtons.forEach((tab) => {

            const active = tab === button;

            tab.classList.toggle("active", active);

            tab.setAttribute(
                "aria-selected",
                String(active)
            );

            tab.setAttribute(
                "tabindex",
                active ? "0" : "-1"
            );

        });


        // Masquer tous les panneaux
        tabPanels.forEach((panel) => {

            panel.hidden = panel.id !== target;

        });

    }


    // Ajouter les événements aux boutons

    tabButtons.forEach((button) => {

        // Activation au clic
        button.addEventListener("click", () => {

            activateTab(button);

        });


        // Navigation au clavier avec les flèches
        button.addEventListener("keydown", (event) => {

            if (
                event.key === "ArrowRight" ||
                event.key === "ArrowLeft"
            ) {

                event.preventDefault();

                const currentIndex = Array.from(tabButtons).indexOf(button);

                const direction = event.key === "ArrowRight" ? 1 : -1;

                const nextIndex =
                    (currentIndex + direction + tabButtons.length)
                    % tabButtons.length;

                const nextButton = tabButtons[nextIndex];

                nextButton.focus();

                activateTab(nextButton);

            }

        });

    });


    // Activer le premier onglet par défaut

    if (tabButtons.length > 0) {

        const initialTab = document.querySelector(
            ".tab-button.active"
        );

        activateTab(initialTab || tabButtons[0]);

    }


    // ========================================
    // 4. BOUTON RETOUR EN HAUT DE PAGE
    // ========================================

    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {

        // Afficher ou masquer le bouton selon le défilement

        window.addEventListener("scroll", () => {

            if (window.scrollY > 300) {

                backToTop.classList.add("visible");

            } else {

                backToTop.classList.remove("visible");

            }

        });


        // Remonter en haut de la page

        backToTop.addEventListener("click", (event) => {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // ========================================
    // 5. ANIMATION DES CARTES AU SURVOL
    // ========================================

    const cards = document.querySelectorAll(
        ".content-card, .stat-card, .objectif-card, .tp-card"
    );

    cards.forEach((card) => {

        card.addEventListener("mouseenter", () => {

            card.classList.add("hovered");

        });

        card.addEventListener("mouseleave", () => {

            card.classList.remove("hovered");

        });

    });


    // ========================================
    // 6. ANNÉE AUTOMATIQUE DANS LE FOOTER
    // ========================================

    const yearElements = document.querySelectorAll(".current-year");

    yearElements.forEach((element) => {

        element.textContent = new Date().getFullYear();

    });


});
