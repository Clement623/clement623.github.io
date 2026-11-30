// Une entrée par projet. Ajouter une entrée crée sa carte et sa page, sans toucher aux composants.
// - featured: true  → projet phare : une carte dans la grille et une page dédiée
// - featured: false → une ligne dans la section « Autres projets »
// Les textes entre crochets sont à compléter avec tes propres mots.
// \u00A0 = espace insécable : le « : » ne se retrouve jamais seul en début de ligne.

export const projects = [
    {
        slug: "suivi-carburant",
        title: "Suivi Carburant",
        featured: true,
        type: "Application web installable (PWA)",
        year: "2026",
        summary: "Une appli installable pour suivre ses pleins, sa consommation et ses dépenses, sans compte ni serveur.",
        image: "/images/projets/suivi-carburant/principale.webp",
        imageAlt: "Écrans d'accueil et de statistiques de l'appli Suivi Carburant",
        tags: ["JavaScript", "PWA", "Node.js"],
        links: {
            demo: "https://clement623.github.io/gestion-carburant/",
            code: "https://github.com/Clement623/gestion-carburant"
        },
        bref: {
            contexte: "[Formation, projet perso, client…]",
            role: "[Projet solo ou en équipe, et ta part]",
            duree: "[x semaines]",
            outils: "JavaScript, IndexedDB, service worker, Node.js"
        },
        details: {
            contexte: "L'objectif\u00A0: suivre les pleins, la consommation et les dépenses de carburant d'un véhicule, sans compte, sans serveur et sans pistage, avec des données qui restent sur l'appareil. [À compléter\u00A0: dans quel cadre est né le projet, et pour qui.]",
            role: "[À compléter\u00A0: ce que tu as fait toi-même (conception, code, tests…). Si tu travaillais en équipe, précise ta part.]",
            demarche: [
                "Une appli en JavaScript, sans framework ni bibliothèque extérieure, organisée en couches séparées\u00A0: l'interface, la logique de l'appli, l'enregistrement des données et les règles de calcul. Les données sont stockées dans IndexedDB, la base de données du navigateur, et un service worker rend l'appli utilisable hors ligne.",
                "La consommation est calculée de plein à plein, en tenant compte des pleins partiels. 40 tests automatisés, unitaires et d'intégration, vérifient le code.",
                "[À compléter\u00A0: un choix technique et pourquoi tu l'as fait, puis la principale difficulté rencontrée et comment tu l'as résolue.]"
            ],
            resultat: "L'appli est en ligne et s'installe sur Android, iPhone ou ordinateur. Elle gère plusieurs véhicules, les rappels d'entretien, des statistiques sur 6 mois ou un an, et la sauvegarde des données dans un fichier, chiffré par mot de passe si on le souhaite.",
            appris: [
                "[Une compétence technique gagnée]",
                "[Une difficulté surmontée, et comment]",
                "[Ce que tu ferais autrement la prochaine fois]"
            ]
        },
        gallery: [
            {
                image: "/images/projets/suivi-carburant/nouveau-plein.webp",
                alt: "Écran « Nouveau plein » de Suivi Carburant",
                legende: "La saisie d'un plein\u00A0: le montant se calcule tout seul à partir du prix au litre."
            },
            {
                image: "/images/projets/suivi-carburant/historique.webp",
                alt: "Écran « Historique » de Suivi Carburant",
                legende: "L'historique des pleins, mois par mois, avec la consommation de chaque plein."
            },
            {
                image: "/images/projets/suivi-carburant/vehicule.webp",
                alt: "Écran « Véhicule » de Suivi Carburant",
                legende: "La fiche du véhicule, son autonomie estimée et les rappels d'entretien."
            }
        ]
    },
    {
        slug: "carnet-de-depenses",
        title: "Carnet de dépenses",
        featured: true,
        type: "Application web installable (PWA)",
        year: "2026",
        summary: "Une appli de budget pour le téléphone\u00A0: dépenses, revenus, épargne et frais fixes, même hors ligne.",
        image: "/images/projets/carnet-de-depenses/principale.webp",
        imageAlt: "Écran du solde du mois et liste des opérations de l'appli Carnet de dépenses",
        tags: ["JavaScript", "PWA", "Dexie.js"],
        links: {
            demo: "https://clement623.github.io/carnet-budget/",
            code: "https://github.com/Clement623/carnet-budget"
        },
        bref: {
            contexte: "[Formation, projet perso, client…]",
            role: "[Projet solo ou en équipe, et ta part]",
            duree: "[x semaines]",
            outils: "HTML, CSS, JavaScript, Dexie.js (IndexedDB)"
        },
        details: {
            contexte: "L'objectif\u00A0: tenir son budget depuis son téléphone, sans serveur ni compte. Les données restent dans le navigateur de l'appareil, et rien n'est envoyé sur Internet. [À compléter\u00A0: dans quel cadre est né le projet, et pour qui.]",
            role: "[À compléter\u00A0: ce que tu as fait toi-même (conception, code, tests…). Si tu travaillais en équipe, précise ta part.]",
            demarche: [
                "Une appli en HTML, CSS et JavaScript, sans framework. Les opérations sont enregistrées dans IndexedDB grâce à la bibliothèque Dexie.js, et un service worker permet de l'utiliser sans connexion une fois installée.",
                "[À compléter\u00A0: un choix technique et pourquoi tu l'as fait, puis la principale difficulté rencontrée et comment tu l'as résolue.]"
            ],
            resultat: "L'appli est en ligne et s'installe sur l'écran d'accueil du téléphone. Elle suit les dépenses, les revenus et l'épargne, reporte le solde de mois en mois, ajoute les frais fixes automatiquement et permet de sauvegarder ses données sous forme de texte.",
            appris: [
                "[Une compétence technique gagnée]",
                "[Une difficulté surmontée, et comment]",
                "[Ce que tu ferais autrement la prochaine fois]"
            ]
        },
        gallery: [
            {
                image: "/images/projets/carnet-de-depenses/solde.webp",
                alt: "Écran du solde du mois de Carnet de dépenses",
                legende: "Le solde du mois, et la part des frais fixes dans les revenus."
            },
            {
                image: "/images/projets/carnet-de-depenses/ajout.webp",
                alt: "Formulaire d'ajout d'une opération de Carnet de dépenses",
                legende: "L'ajout d'une opération\u00A0: dépense, revenu ou épargne."
            },
            {
                image: "/images/projets/carnet-de-depenses/operations.webp",
                alt: "Liste des opérations du mois de Carnet de dépenses",
                legende: "Les opérations du mois, avec un filtre par type."
            }
        ]
    },
    {
        slug: "voyage-interstellaire",
        title: "Voyage Interstellaire",
        featured: true,
        type: "Jeu vidéo en Python",
        year: "2026",
        summary: "Un jeu d'arcade en Python\u00A0: un vaisseau file dans un tunnel spatial sans fin, entre planètes, astéroïdes et ennemis.",
        image: "/images/projets/interstellaire/principale.webp",
        imageAlt: "Le vaisseau dans le tunnel spatial, près d'un portail et de planètes",
        tags: ["Python", "Pygame"],
        links: {},
        bref: {
            contexte: "L3 MIAGE, projet en binôme",
            role: "[Ta part du travail dans le binôme]",
            duree: "[x semaines]",
            outils: "Python, Pygame"
        },
        details: {
            contexte: "Un projet de L3 MIAGE réalisé en binôme\u00A0: un jeu d'arcade complet, codé en Python avec la bibliothèque Pygame. [À compléter\u00A0: la consigne de départ et ses contraintes.]",
            role: "[À compléter\u00A0: qui a fait quoi dans le binôme, et ta part à toi.]",
            demarche: [
                "Le tunnel est généré au fur et à mesure\u00A0: chaque tronçon part de la fin du précédent, avec une hauteur tirée au hasard et des parois courbes. Plus on avance, plus il se resserre et plus le décor défile vite.",
                "Le vaisseau se pilote avec de l'inertie (accélération, freinage, vitesse maximale) et tire dans plusieurs directions. Une onde de choc le poursuit\u00A0: s'il ralentit trop, elle le rattrape.",
                "Des portails déclenchent un événement au hasard\u00A0: le tunnel bascule à la verticale, les commandes s'inversent après un compte à rebours, ou le joueur entre dans «\u00A0l'enfer\u00A0», un passage beaucoup plus étroit.",
                "[À compléter\u00A0: la principale difficulté rencontrée et comment vous l'avez résolue.]"
            ],
            resultat: "Un jeu jouable de bout en bout\u00A0: un menu avec six vaisseaux au choix, des planètes, des astéroïdes et des ennemis qui tirent sur le joueur, un score qui grimpe avec la distance, une pause, des musiques et des bruitages, puis un écran de fin animé pour rejouer.",
            appris: [
                "[Une compétence technique gagnée]",
                "[Une difficulté surmontée, et comment]",
                "[Ce que tu ferais autrement la prochaine fois]"
            ]
        },
        // format: "paysage" : captures d'écran d'ordinateur, plus larges que hautes
        gallery: [
            {
                image: "/images/projets/interstellaire/menu.webp",
                format: "paysage",
                alt: "Écran d'accueil du jeu Voyage Interstellaire",
                legende: "Le menu\u00A0: les flèches font défiler six vaisseaux au choix."
            },
            {
                image: "/images/projets/interstellaire/tunnel-vertical.webp",
                format: "paysage",
                alt: "Le tunnel du jeu, à la verticale",
                legende: "Après certains portails, le tunnel bascule à la verticale."
            },
            {
                image: "/images/projets/interstellaire/inversion.webp",
                format: "paysage",
                alt: "Message « Inversion dans 2 » en haut de l'écran de jeu",
                legende: "Un compte à rebours prévient le joueur avant l'inversion des commandes."
            }
        ]
    },
    {
        slug: "solveur-argumentation",
        title: "Solveur de cadres d'argumentation",
        featured: false,
        year: "2026",
        summary: "Un solveur en Python pour les cadres d'argumentation abstraite, accéléré par le raisonnement à partir de cas.",
        tags: ["Python", "NetworkX"],
        links: {
            code: "https://github.com/Clement623/Stage-05-07-26"
        }
    }
]
