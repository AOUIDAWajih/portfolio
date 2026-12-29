// Traductions françaises du contenu de data.ts (clé : id du projet, index de l'expérience).

export const personalFr = {
  role: "Data Scientist et ingénieur IA",
  badge: "DATA SCIENTIST · INGÉNIEUR IA · ML · NLP · RAG",
  heroLine1: "Tes données.",
  heroLine2: "Mon modèle.",
  subtitle:
    "Diplômé d'un master en mathématiques et informatique appliquées (MIASHS). Je conçois des modèles de machine learning, des applications LLM et RAG, et les pipelines de données qui les mettent en production, avec Python, SQL, PyTorch et FastAPI.",
  ctaLabel: "Découvrir mon travail",
  location: "Paris, France",
};

export const navLabelsFr: Record<string, string> = {
  Home: "Accueil",
  About: "À propos",
  Skills: "Compétences",
  Projects: "Projets",
  Experience: "Parcours",
  Contact: "Contact",
};

export interface ProjectFr {
  tag: string;
  subtitle: string;
  description: string;
  pills?: string[];
  metricLabels?: string[];
  categoryBadge?: string;
}

export const projectsFr: Record<number, ProjectFr> = {
  11: {
    tag: "Vision IA · Full-Stack",
    subtitle: "Contrôle visuel de pièces métalliques par IA",
    description:
      "On envoie la photo d'un écrou métallique : l'application entoure et mesure les anomalies, puis décide si la pièce est conforme, non conforme ou à vérifier, avec un rapport PDF. Le modèle a appris sur des pièces sans défaut (PatchCore) et tourne sur CPU, sans PyTorch. Tests publiés avec leurs limites. Photos : MVTec AD, CC BY-NC-SA 4.0.",
    pills: ["Détection d'anomalies", "ONNX", "Qualité"],
    metricLabels: ["Défauts manqués (59 images de test)", "AUROC pixel (même jeu de test)"],
    categoryBadge: "DÉMO EN LIGNE",
  },
  8: {
    tag: "RAG · MLOps · Full-Stack",
    subtitle: "Plateforme IA de production pour le support client",
    description:
      "L'utilisateur importe ses documents et l'IA répond avec ses sources, classe les tickets (catégorie, sentiment, priorité), prépare des réponses validées par un humain et transmet les cas incertains à une personne. La recherche et la classification sont mesurées sur des jeux d'évaluation, avec les limites publiées dans l'application.",
    pills: ["RAG", "MLOps", "Humain dans la boucle"],
    metricLabels: ["Recall@5 (24 questions de test)", "F1 catégorie (40 messages de test)"],
    categoryBadge: "IA EN PRODUCTION",
  },
  10: {
    tag: "RAG · IA ancrée · Full-Stack",
    subtitle: "Des réponses tirées de tes documents, et de rien d'autre",
    description:
      "On dépose des PDF, des fichiers Word ou des notes, puis on pose ses questions. Chaque affirmation cite la page d'où elle vient : un clic sur le marqueur ouvre le passage source, avec la phrase d'appui surlignée. Quand les documents ne contiennent pas la réponse, DocMind le dit au lieu d'inventer. Un mode Privé fait tourner toute la chaîne dans le navigateur, documents compris.",
    pills: ["RAG", "Réponses citées", "Confidentialité"],
    metricLabels: ["Recall@3 (18 questions de test)", "Questions pièges refusées"],
    categoryBadge: "DÉMO EN LIGNE",
  },
  9: {
    tag: "Vision par ordinateur · IA embarquée",
    subtitle: "La vision par ordinateur, dans le navigateur",
    description:
      "Détection d'objets (YOLOv8n), segmentation et classification tournent sur l'appareil du visiteur avec ONNX Runtime Web, en WebGPU avec repli WASM. Aucun serveur : les images ne quittent jamais la page. Les modèles sont exportés de PyTorch vers ONNX, et des tests navigateur vérifient que le site reproduit les résultats de Python.",
    pills: ["Vision par ordinateur", "ONNX", "Confidentialité"],
    metricLabels: ["Modèles exécutés dans le navigateur", "Médiane MobileNetV3-S (WASM, CPU)"],
    categoryBadge: "IA DANS LE NAVIGATEUR",
  },
  1: {
    tag: "Full-Stack · SaaS",
    subtitle: "Carte de fidélité à tampons pour les commerces",
    description:
      "Une carte de fidélité vendue aux commerces de proximité en France : le client cumule des tampons sur une carte numérique, le commerçant les ajoute en scannant un QR code et suit l'activité depuis un tableau de bord. Réalisé de bout en bout, de l'API au site vitrine.",
    pills: ["Full-Stack", "SaaS", "France"],
    metricLabels: ["Backend Python", "Données par commerçant"],
    categoryBadge: "MON PRODUIT",
  },
  2: {
    tag: "Web · 3D · Réalité augmentée",
    subtitle: "Menu de restaurant en 3D et réalité augmentée",
    description:
      "Le client scanne un QR code et voit chaque plat en 3D sur sa table, avec ingrédients, allergènes, quantité et prix. Vendu une seule fois par restaurant, sans abonnement : chaque restaurant reçoit un petit site statique qui fonctionne sans serveur.",
    pills: ["3D", "Réalité augmentée", "Site statique"],
    metricLabels: ["Plats sur la table", "Serveur nécessaire"],
    categoryBadge: "MON PRODUIT",
  },
  3: {
    tag: "Entreprise · Solutions digitales",
    subtitle: "Solutions digitales pour les commerces locaux",
    description:
      "Le site d'accueil de ma marque de solutions digitales : le visiteur choisit un service, Kachet pour la fidélité ou MenuView pour les menus 3D, et est dirigé vers le bon produit. Site statique en français et en anglais.",
    pills: ["Marque", "Bilingue", "Site statique"],
    metricLabels: ["Produits", "Langues"],
    categoryBadge: "MON ENTREPRISE",
  },
  4: {
    tag: "NLP · LLM · Résumé automatique",
    subtitle: "1re place : résumé d'articles scientifiques",
    description:
      "Un système basé sur un LLM qui résume des publications médicales (essais contrôlés randomisés et études observationnelles) à partir de textes longs et complexes. Prétraitement soigné, entraînement supervisé et évaluation avec ROUGE-1, ROUGE-2 et ROUGE-L.",
    pills: ["NLP · LLM", "Résumé automatique", "Compétition Kaggle"],
    metricLabels: ["Classement Kaggle", "Métrique d'évaluation"],
    categoryBadge: "KAGGLE · 1RE PLACE",
  },
  5: {
    tag: "RAG · Systèmes multi-agents",
    subtitle: "Analyste métier multi-agents",
    description:
      "Une application Streamlit qui orchestre cinq agents autonomes (ETL, analyse, RAG, prévision, recommandation) pour répondre à des questions métier à partir de données de ventes importées, y compris les questions « pourquoi » et de stratégie.",
    pills: ["RAG", "Multi-agents", "Prévision"],
    metricLabels: ["Agents coopérants", "Récupération contextuelle"],
    categoryBadge: "IA AGENTIQUE",
  },
  6: {
    tag: "Vision par ordinateur · Deep learning",
    subtitle: "Reconnaissance d'émotions faciales, from scratch",
    description:
      "Un réseau de neurones convolutif conçu et entraîné de zéro, sans modèle pré-entraîné, pour reconnaître 7 émotions sur les visages de FER-2013. Détection du visage par Haar Cascade (OpenCV) et application de démonstration Streamlit.",
    pills: ["Vision par ordinateur", "CNN", "Démo Streamlit"],
    metricLabels: ["Précision de validation", "Classes d'émotions"],
    categoryBadge: "DEEP LEARNING",
  },
  7: {
    tag: "LLM · Fine-tuning",
    subtitle: "Fine-tuning efficace de LLM",
    description:
      "Fine-tuning de Mistral-7B-Instruct avec quantification 4 bits (QLoRA) et PEFT sur un jeu d'instructions de code Python, avec le SFTTrainer de TRL et bitsandbytes. Conçu pour tourner sur un seul GPU (Colab, Kaggle).",
    pills: ["LLM", "PEFT · QLoRA", "Un seul GPU"],
    metricLabels: ["Paramètres du modèle", "Quantification QLoRA"],
    categoryBadge: "IA GÉNÉRATIVE",
  },
};

export interface ExperienceFr {
  title: string;
  company: string;
  period?: string;
  description: string;
}

export const experienceFr: ExperienceFr[] = [
  {
    title: "CTO et cofondateur",
    company: "Safe Predictive Innovation — Lyon",
    description:
      "Conception d'un système de maintenance prédictive pour anticiper les pannes d'équipements industriels : ingestion et nettoyage des données capteurs, feature engineering, modèles de séries temporelles et de classification pour détecter les anomalies, pipeline Python automatisé de bout en bout. Définition du MVP technique et de l'architecture globale (backend + pipeline de données).",
  },
  {
    title: "Data Scientist et chercheur (stage)",
    company: "UFR ASSP — Lyon",
    description:
      "Module d'extraction basé sur la théorie des signatures sur +5k séries temporelles (dimensionnalité réduite de 40 % sans perte d'information) et algorithme de Subspace Clustering améliorant la pureté des clusters de 22 % par rapport à K-means. Pipeline analytique automatisé, soit 12 h de traitement manuel économisées par semaine.",
  },
  {
    title: "Data Scientist et ingénieur IA (stage)",
    company: "INS-Solutions — Paris",
    description:
      "Backend FastAPI/PostgreSQL gérant +500 transactions par minute (latence < 100 ms) et pipelines ETL traitant +1M de lignes par jour. Modèle de prédiction d'occupation (92 % de précision à 24 h) et modèles NLP (embeddings/LLM) générant +10k notifications intelligentes par jour avec 60 % de taux de clic.",
  },
  {
    title: "1re place — Compétition Kaggle",
    company: "Résumé d'articles scientifiques",
    description:
      "Classé premier d'une compétition Kaggle sur le résumé automatique d'articles scientifiques médicaux, avec un LLM évalué par les métriques ROUGE.",
  },
  {
    title: "Master MIASHS",
    company: "Université Lumière Lyon 2",
    description:
      "Mathématiques et informatique appliquées aux sciences humaines et sociales : machine learning, statistiques, analyse de données et modélisation.",
  },
  {
    title: "Licence MIASHS",
    company: "Université de Caen Normandie",
    description:
      "Bases en mathématiques, informatique et analyse de données appliquées aux sciences humaines et sociales.",
  },
];
