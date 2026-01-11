export const mockResources = [
    {
        id: 1,
        title: "Protocole d'Anesthésie Générale",
        type: "document",
        category: "Anesthésie-Réanimation",
        author: "Dr. Kossi",
        date: "2025-10-15",
        downloads: 120,
        views: 450,
        description: "Guide complet sur les protocoles standards d'anesthésie générale au CHU Sylvanus Olympio.",
        tags: ["Anesthésie", "Protocole", "Urgence"]
    },
    {
        id: 2,
        title: "Techniques de Suture Chirurgicale",
        type: "video",
        category: "Instrumentation",
        author: "Prof. Mensah",
        date: "2025-11-02",
        downloads: 0,
        views: 890,
        description: "Démonstration vidéo des différentes techniques de suture pour les instrumentistes.",
        tags: ["Chirurgie", "Suture", "Pratique"]
    },
    {
        id: 3,
        title: "Prise en charge de la Schizophrénie",
        type: "thesis",
        category: "Santé Mentale",
        author: "Étudiant Koffi A.",
        date: "2024-06-20",
        downloads: 45,
        views: 210,
        description: "Mémoire de fin d'études sur l'approche communautaire de la schizophrénie au Togo.",
        tags: ["Psychiatrie", "Mémoire", "Communautaire"]
    },
    {
        id: 4,
        title: "Anatomie de l'Œil et Annexes",
        type: "book",
        category: "Ophtalmologie",
        author: "Éditions EAM",
        date: "2023-01-10",
        downloads: 300,
        views: 1200,
        description: "Manuel de référence pour les étudiants en ophtalmologie.",
        tags: ["Anatomie", "Vision", "Cours"]
    },
    {
        id: 5,
        title: "Gestion des Déchets Hospitaliers",
        type: "document",
        category: "Santé Publique",
        author: "Ministère de la Santé",
        date: "2025-02-14",
        downloads: 85,
        views: 340,
        description: "Directives nationales sur le tri et l'élimination des déchets biomédicaux.",
        tags: ["Hygiène", "Réglementation"]
    },
    {
        id: 6,
        title: "Réanimation Cardio-Pulmonaire (RCP)",
        type: "video",
        category: "Anesthésie-Réanimation",
        author: "Dr. Lawson",
        date: "2025-09-05",
        downloads: 0,
        views: 1500,
        description: "Formation pratique sur les gestes de premiers secours et la RCP avancée.",
        tags: ["Urgence", "Cardiologie", "Vidéo"]
    }
];

export const departments = [
    "Anesthésie-Réanimation",
    "Instrumentation",
    "Santé Mentale",
    "Ophtalmologie",
    "Santé Publique"
];

export const resourceTypes = [
    { value: "all", label: "Tout" },
    { value: "book", label: "Livres" },
    { value: "document", label: "Documents" },
    { value: "thesis", label: "Mémoires" },
    { value: "video", label: "Vidéos" }
];
