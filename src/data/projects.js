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
            contexte: "Projet afin de se former sur le développement web",
            role: "Projet solo",
            duree: "2 semaines",
            outils: "JavaScript, IndexedDB, service worker, Node.js"
        },
        details: {
            contexte: "L'objectif\u00A0: suivre les pleins, la consommation et les dépenses de carburant d'un véhicule, sans compte, sans serveur et sans pistage, avec des données qui restent sur l'appareil.",
            role: "L'ensemble du projet a été réalisé seul",
            demarche: [
                "Une appli en JavaScript, sans framework ni bibliothèque extérieure, organisée en couches séparées\u00A0: l'interface, la logique de l'appli, l'enregistrement des données et les règles de calcul. Les données sont stockées dans IndexedDB, la base de données du navigateur, et un service worker rend l'appli utilisable hors ligne.",
                "La consommation est calculée de plein à plein, en tenant compte des pleins partiels. 40 tests automatisés, unitaires et d'intégration, vérifient le code.",
            
            ],
            resultat: "L'appli est en ligne et s'installe sur Android, iPhone ou ordinateur. Elle gère plusieurs véhicules, les rappels d'entretien, des statistiques sur 6 mois ou un an, et la sauvegarde des données dans un fichier, chiffré par mot de passe si on le souhaite.",
            appris: [
                "L'utilisation d'IndexedDB",
                "La mise en place d'un service worker pour le hors ligne",
                "L'écriture de tests automatisés"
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
            contexte: "Projet afin de se former sur le développement web",
            role: "Projet solo",
            duree: "1 semaine",
            outils: "HTML, CSS, JavaScript, Dexie.js (IndexedDB)"
        },
        details: {
            contexte: "L'objectif\u00A0: tenir son budget depuis son téléphone, sans serveur ni compte. Les données restent dans le navigateur de l'appareil, et rien n'est envoyé sur Internet.",
            role: "L'ensemble du projet a été réalisé seul",
            demarche: [
                "Une appli en HTML, CSS et JavaScript, sans framework. Les opérations sont enregistrées dans IndexedDB grâce à la bibliothèque Dexie.js, et un service worker permet de l'utiliser sans connexion une fois installée.",
                "Dexie.js simplifie beaucoup l'utilisation d'IndexedDB, c'est pour ça que je l'ai choisi."
            ],
            resultat: "L'appli est en ligne et s'installe sur l'écran d'accueil du téléphone. Elle suit les dépenses, les revenus et l'épargne, reporte le solde de mois en mois, ajoute les frais fixes automatiquement et permet de sauvegarder ses données sous forme de texte.",
            appris: [
                "L'utilisation de Dexie.js",
                "La création d'une appli installable (PWA)",
                "La sauvegarde et la restauration des données"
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
            contexte: "Projet de cours en L3 MIAGE",
            role: "Projet en binôme",
            duree: "2 semaines",
            outils: "Python, Pygame"
        },
        details: {
            contexte: "Un projet de L3 MIAGE réalisé en binôme\u00A0: un jeu d'arcade complet, codé en Python avec la bibliothèque Pygame.",
            role: "L'ensemble du projet a été réalisé en binôme",
            demarche: [
                "Le tunnel est généré au fur et à mesure\u00A0: chaque tronçon part de la fin du précédent, avec une hauteur tirée au hasard et des parois courbes. Plus on avance, plus il se resserre et plus le décor défile vite.",
                "Le vaisseau se pilote avec de l'inertie (accélération, freinage, vitesse maximale) et tire dans plusieurs directions. Une onde de choc le poursuit\u00A0: s'il ralentit trop, elle le rattrape.",
                "Des portails déclenchent un événement au hasard\u00A0: le tunnel bascule à la verticale, les commandes s'inversent après un compte à rebours, ou le joueur entre dans «\u00A0l'enfer\u00A0», un passage beaucoup plus étroit.",
                "Tout a été prévu pour fonctionner dans les deux sens, à l'horizontale et à la verticale\u00A0: le tunnel, la caméra et les collisions."
            ],
            resultat: "Un jeu jouable de bout en bout\u00A0: un menu avec six vaisseaux au choix, des planètes, des astéroïdes et des ennemis qui tirent sur le joueur, un score qui grimpe avec la distance, une pause, des musiques et des bruitages, puis un écran de fin animé pour rejouer.",
            appris: [
                "L'utilisation de Pygame",
                "La génération aléatoire d'un niveau",
                "Le travail en binôme"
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
        slug: "blackjack",
        title: "Blackjack",
        featured: true,
        type: "Jeu de cartes en Python",
        // Pas d'année ni de durée : tant qu'elles manquent, le badge et la ligne « Durée » ne s'affichent pas
        summary: "Un Blackjack en Python, dans la console\u00A0: plusieurs joueurs, des robots et la sauvegarde de la partie.",
        image: "/images/projets/blackjack/principale.webp",
        imageAlt: "La table de Blackjack dans la console\u00A0: le joueur a un as et un roi, et le jeu affiche «\u00A0Bravo vous avez fait un Blackjack\u00A0»",
        tags: ["Python", "Colorama"],
        links: {},
        bref: {
            contexte: "Projet de cours",
            role: "Conception et code du jeu",
            outils: "Python, Colorama"
        },
        details: {
            contexte: "Un projet de cours\u00A0: un Blackjack complet en Python, qui se joue dans la console et qui respecte toutes les règles du jeu, cas particuliers compris.",
            role: "La conception et le code du jeu\u00A0: l'affichage de la table, les règles, les robots et la sauvegarde.",
            demarche: [
                "Les cartes sont tirées dans un sabot de 6 jeux mélangés. La table est dessinée avec des caractères\u00A0: chaque carte a son cadre, et les cœurs et les carreaux s'affichent en rouge grâce à Colorama.",
                "À son tour, le joueur choisit son action\u00A0: tirer une carte, rester, doubler sa mise, abandonner, s'assurer si le croupier montre un as, ou séparer son jeu (split) quand il a deux cartes identiques. Avec un as, il choisit s'il compte pour 1 ou 11.",
                "Des robots peuvent compléter la table, avec quatre façons de jouer\u00A0: au hasard, en ne gardant que les Blackjacks, comme le croupier, ou de façon «\u00A0optimisée\u00A0» avec la stratégie de base du Blackjack.",
                "La partie peut être sauvegardée dans un fichier à plusieurs moments, puis reprise plus tard."
            ],
            resultat: "Un jeu complet, de la mise en place de la table jusqu'au paiement des gains. On choisit le nombre de places, on mise, on joue contre le croupier, puis on peut rester pour une nouvelle manche.",
            appris: [
                "La gestion de l'affichage dans la console",
                "Le respect de règles avec beaucoup de cas particuliers",
                "La sauvegarde et la reprise d'une partie"
            ]
        },
        // Pas de format: "paysage" : les captures de la console sont plus hautes que larges
        gallery: [
            {
                image: "/images/projets/blackjack/mise-en-place.webp",
                alt: "La console au début d'une partie\u00A0: table de 3 places, prénom et somme de départ du joueur, puis ajout de deux robots",
                legende: "La mise en place\u00A0: le nombre de places, les joueurs, les robots et les mises."
            },
            {
                image: "/images/projets/blackjack/robot-double.webp",
                alt: "La table dans la console\u00A0: RobotOpti double sa mise, qui passe à 20\u00A0€, et tire un 6 de pique",
                legende: "Le robot optimisé double sa mise avec 9 contre le 4 du croupier."
            },
            {
                image: "/images/projets/blackjack/tirer-une-carte.webp",
                alt: "La table dans la console\u00A0: avec 15, le joueur tire un 9 de cœur, dépasse 21 et son score passe à PERDU",
                legende: "Avec 15, le joueur tire une carte de plus et dépasse 21."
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
