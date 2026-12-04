
-- ==========================================
-- TaskFlow - Initialisation de la base de données
-- ==========================================

-- 1. Création de la table tasks

CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'TODO',
    priority VARCHAR(20) NOT NULL DEFAULT 'MEDIUM',
    due_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT valid_status
        CHECK (status IN ('TODO', 'IN_PROGRESS', 'DONE')),

    CONSTRAINT valid_priority
        CHECK (priority IN ('LOW', 'MEDIUM', 'HIGH'))
);

-- 2. Insertion des tâches initiales

INSERT INTO tasks (title, description, status, priority, due_date)
VALUES
(
    'Préparer l''environnement de développement',
    'Installer et configurer VS Code, Git, Node.js, PostgreSQL et Postman.',
    'TODO', 'HIGH', NULL
),
(
    'Créer le dépôt GitHub',
    'Créer le repository TaskFlow et organiser les branches de travail.',
    'TODO', 'HIGH', NULL
),
(
    'Créer la base de données',
    'Créer et configurer la base PostgreSQL devops_PJ.',
    'TODO', 'HIGH', NULL
),
(
    'Créer la table tasks',
    'Créer la table PostgreSQL avec les champs id, title, description, status, priority, due_date et created_at.',
    'TODO', 'HIGH', NULL
),
(
    'Initialiser le projet Backend',
    'Créer le projet Node.js et installer Express, pg, cors, dotenv et nodemon.',
    'TODO', 'HIGH', NULL
),
(
    'Configurer la connexion PostgreSQL',
    'Configurer le fichier db.js et établir la connexion entre Node.js et PostgreSQL.',
    'TODO', 'HIGH', NULL
),
(
    'Développer l''API de récupération des tâches',
    'Créer la route GET /api/tasks pour afficher toutes les tâches.',
    'TODO', 'HIGH', NULL
),
(
    'Développer l''API de consultation d''une tâche',
    'Créer la route GET /api/tasks/:id pour afficher une tâche selon son identifiant.',
    'TODO', 'MEDIUM', NULL
),
(
    'Développer l''API d''ajout des tâches',
    'Créer la route POST /api/tasks pour ajouter une nouvelle tâche.',
    'TODO', 'HIGH', NULL
),
(
    'Développer l''API de modification des tâches',
    'Créer la route PUT /api/tasks/:id pour modifier une tâche existante.',
    'TODO', 'HIGH', NULL
),
(
    'Développer l''API de suppression des tâches',
    'Créer la route DELETE /api/tasks/:id pour supprimer une tâche.',
    'TODO', 'MEDIUM', NULL
),
(
    'Tester les routes Backend avec Postman',
    'Vérifier les opérations GET, POST, PUT et DELETE avec Postman.',
    'TODO', 'HIGH', NULL
),
(
    'Initialiser le projet Frontend',
    'Créer l''application React avec Vite et installer les dépendances nécessaires.',
    'TODO', 'HIGH', NULL
),
(
    'Créer le tableau de bord',
    'Développer l''interface principale avec les statistiques et la liste des tâches.',
    'TODO', 'HIGH', NULL
),
(
    'Créer le formulaire d''ajout',
    'Créer un formulaire permettant d''ajouter une tâche avec ses informations.',
    'TODO', 'HIGH', NULL
),
(
    'Créer la fonctionnalité de modification',
    'Permettre à l''utilisateur de modifier le titre, la description, le statut et la priorité d''une tâche.',
    'TODO', 'MEDIUM', NULL
),
(
    'Créer la fonctionnalité de suppression',
    'Permettre à l''utilisateur de supprimer une tâche depuis l''interface.',
    'TODO', 'MEDIUM', NULL
),
(
    'Ajouter les filtres de tâches',
    'Filtrer les tâches selon leur statut et leur priorité.',
    'TODO', 'MEDIUM', NULL
),
(
    'Connecter React avec l''API Backend',
    'Configurer les appels HTTP entre le Frontend React et le Backend Express.',
    'TODO', 'HIGH', NULL
),
(
    'Vérifier l''intégration complète',
    'Tester le fonctionnement du Frontend, du Backend et de PostgreSQL ensemble.',
    'TODO', 'HIGH', NULL
),
(
    'Créer le Dockerfile Backend',
    'Conteneuriser l''application Node.js avec un Dockerfile.',
    'TODO', 'HIGH', NULL
),
(
    'Créer le Dockerfile Frontend',
    'Conteneuriser l''application React avec un Dockerfile.',
    'TODO', 'HIGH', NULL
),
(
    'Configurer Docker Compose',
    'Définir les services Frontend, Backend et PostgreSQL dans docker-compose.yml.',
    'TODO', 'HIGH', NULL
),
(
    'Tester les conteneurs Docker',
    'Construire les images et vérifier le démarrage des trois services.',
    'TODO', 'HIGH', NULL
),
(
    'Publier les images sur Docker Hub',
    'Construire, taguer et publier les images Docker du Frontend et du Backend.',
    'TODO', 'MEDIUM', NULL
),
(
    'Préparer les fichiers Kubernetes',
    'Créer les fichiers Deployment, Service, ConfigMap et Secret nécessaires.',
    'TODO', 'HIGH', NULL
),
(
    'Déployer TaskFlow sur Kubernetes',
    'Déployer les composants Frontend, Backend et PostgreSQL dans le cluster Kubernetes.',
    'TODO', 'HIGH', NULL
),
(
    'Vérifier le déploiement Kubernetes',
    'Contrôler les pods, les services et la communication entre les composants.',
    'TODO', 'HIGH', NULL
),
(
    'Configurer GitHub Actions',
    'Créer un workflow CI/CD pour automatiser les étapes de vérification et de construction.',
    'TODO', 'HIGH', NULL
),
(
    'Automatiser les tests',
    'Intégrer l''exécution des tests Backend et Frontend dans le pipeline CI/CD.',
    'TODO', 'HIGH', NULL
),
(
    'Documenter le projet',
    'Rédiger la documentation technique, les instructions d''installation et les étapes de déploiement.',
    'TODO', 'MEDIUM', NULL
),
(
    'Préparer la présentation finale',
    'Préparer les diapositives et une démonstration complète du projet TaskFlow.',
    'TODO', 'MEDIUM', NULL
);
