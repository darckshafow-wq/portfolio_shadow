/* ============================================================
   DARK SHADOW - BILINGUAL PORTFOLIO DATA (js/data.js)
   ============================================================ */

const i18nStrings = {
  fr: {
    metaTitle: "Dark Shadow | Portfolio",
    landing: {
      badge: "Disponible pour projets",
      greeting: "Salut 👋, je suis",
      title: "Développeur <span>Full-Stack</span>",
      desc: "Étudiant en informatique & créateur d'applications. Passionné par les architectures propres, j'aime concevoir des solutions web, mobiles et logicielles rapides, fiables et élégantes.",
      ctaWork: "Voir mes projets",
      ctaContact: "Me contacter",
      meta1: "Web, Mobile & Desktop",
      meta2: "Environnements Linux & Docker",
      meta3: "Côte d'Ivoire"
    },
    nav: {
      status: "Étudiant",
      home: "Accueil",
      about: "À propos",
      skills: "Compétences",
      projects: "Projets",
      contact: "Contact",
      cta: "Voir les projets",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu"
    },
    bio: {
      eyebrow: "Portfolio 2026",
      title: "À propos de moi",
      subtitle: "Qui se cache derrière le code",
      badgeText: "Parcours Applications",
      heading: "Qui suis-je ?",
      highlight1Title: "Architecture Moderne",
      highlight1Desc: "Conception d'applications performantes, modulaires et maintenables.",
      highlight2Title: "Full-Stack & Mobile",
      highlight2Desc: "Maîtrise du web réactif et du développement multiplateforme."
    },
    stats: {
      eyebrow: "En un coup d'œil",
      title: "Chiffres clés",
      subtitle: "Aperçu concret de mes projets et de ma stack technique."
    },
    techbar: {
      left: "Technologies pratiquées",
      right: "Architecture web, mobile & systèmes"
    },
    skills: {
      eyebrow: "Expertise",
      title: "Compétences",
      subtitle: "Technologies & savoir-faire"
    },
    projects: {
      eyebrow: "Réalisations",
      title: "Projets",
      subtitle: "Travaux sélectionnés & développements actifs",
      detailsBtn: "Détails du projet",
      roleLabel: "Rôle",
      typeLabel: "Type",
      techLabel: "Technologies Clés",
      aboutTitle: "À propos du projet",
      featuresTitle: "Fonctionnalités Clés",
      liveBtn: "Démo En Ligne",
      codeBtn: "Code Source",
      privateNote: "Dépôt privé · Démo disponible sur demande",
      closeModal: "Fermer la fenêtre"
    },
    contact: {
      eyebrow: "Collaboration",
      title: "Contact",
      subtitle: "Discutons de votre prochain projet",
      heading: "Prenez contact",
      intro: "Un projet à développer ou une question ? N'hésitez pas à m'envoyer un message ou à me contacter directement par email.",
      copy: "Copier",
      copied: "Copié ✓",
      labelName: "Nom",
      placeholderName: "Votre nom",
      labelEmail: "Email",
      placeholderEmail: "vous@exemple.com",
      labelMessage: "Message",
      placeholderMessage: "Parlez-moi de votre projet...",
      submit: "Envoyer le message",
      sent: "Message prêt ✓ (envoyez-le aussi par email si besoin)"
    },
    footer: {
      rights: "Tous droits réservés",
      visits: "Visites"
    }
  },
  en: {
    metaTitle: "Dark Shadow | Portfolio",
    landing: {
      badge: "Available for projects",
      greeting: "Hi 👋, I'm",
      title: "Full-Stack <span>Developer</span>",
      desc: "Computer science student & application builder. Passionate about clean architecture, I design fast, reliable, and refined web, mobile, and desktop software.",
      ctaWork: "View my work",
      ctaContact: "Contact me",
      meta1: "Web, Mobile & Desktop",
      meta2: "Linux & Docker Environments",
      meta3: "Ivory Coast"
    },
    nav: {
      status: "Student",
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
      cta: "View Work",
      openMenu: "Open menu",
      closeMenu: "Close menu"
    },
    bio: {
      eyebrow: "Portfolio 2026",
      title: "About Me",
      subtitle: "Who’s behind the code",
      badgeText: "Application Track",
      heading: "Who am I?",
      highlight1Title: "Modern Architecture",
      highlight1Desc: "Designing high-performance, modular, and maintainable applications.",
      highlight2Title: "Full-Stack & Mobile",
      highlight2Desc: "Building responsive web apps and cross-platform experiences."
    },
    stats: {
      eyebrow: "At a glance",
      title: "Key Numbers",
      subtitle: "A concrete snapshot of my projects and technical stack."
    },
    techbar: {
      left: "Core technologies",
      right: "Web, mobile & systems engineering"
    },
    skills: {
      eyebrow: "Expertise",
      title: "Skills",
      subtitle: "Technologies & engineering strengths"
    },
    projects: {
      eyebrow: "Selected Work",
      title: "Projects",
      subtitle: "Featured applications & active developments",
      detailsBtn: "Project details",
      roleLabel: "Role",
      typeLabel: "Type",
      techLabel: "Key Technologies",
      aboutTitle: "About the project",
      featuresTitle: "Key Features",
      liveBtn: "Live Demo",
      codeBtn: "Source Code",
      privateNote: "Private repository · Demo available upon request",
      closeModal: "Close modal"
    },
    contact: {
      eyebrow: "Collaboration",
      title: "Contact",
      subtitle: "Let’s talk about your next project",
      heading: "Get in touch",
      intro: "Have a project to build or a question? Feel free to send a message or reach out directly via email.",
      copy: "Copy",
      copied: "Copied ✓",
      labelName: "Name",
      placeholderName: "Your name",
      labelEmail: "Email",
      placeholderEmail: "you@example.com",
      labelMessage: "Message",
      placeholderMessage: "Tell me about your project...",
      submit: "Send Message",
      sent: "Message ready ✓ (you can also email directly)"
    },
    footer: {
      rights: "All rights reserved",
      visits: "Visits"
    }
  }
};

const portfolioDataByLang = {
  fr: {
    bio: {
      short: "Étudiant en Informatique et Développement d'Applications, passionné par la création de solutions logicielles modernes et performantes.",
      long: "Spécialisé dans la conception d'applications web, mobiles et desktop, j'allie rigueur d'architecture logicielle et interfaces claires et réactives.",
      tags: ["Développement d'Applications", "Full-Stack", "Mobile First", "Clean Code", "Environnements Linux"]
    },
    stats: [
      { label: "PROJETS RÉALISÉS", number: "6", desc: "4 déployés & 2 en développement actif" },
      { label: "STACK MAÎTRISÉE", number: "6+", desc: "Technologies utilisées au quotidien" },
      { label: "ENVIRONNEMENT", number: "Linux", desc: "Workflows optimisés & conteneurisés" }
    ],
    skills: [
      { name: "Flutter & Multiplateforme", percent: 88, icon: "fas fa-mobile-screen-button" },
      { name: "Python & FastAPI", percent: 85, icon: "fab fa-python" },
      { name: "PHP (Natif & Moderne)", percent: 82, icon: "fab fa-php" },
      { name: "PostgreSQL & MySQL", percent: 80, icon: "fas fa-database" },
      { name: "JavaScript & Frontend", percent: 78, icon: "fab fa-js" },
      { name: "Administration Linux", percent: 85, icon: "fab fa-linux" }
    ],
    projects: [
      {
        id: "market-piece",
        title: "Market_piece",
        type: "E-Commerce / SaaS",
        status: "En développement...",
        isDeployed: false,
        badge: "E-Commerce & BDD",
        subtitle: "Plateforme e-commerce avec catalogue interactif et base de données conteneurisée.",
        role: "Développeur Principal & Architecte BDD",
        icon: "fas fa-store",
        accent: "rgba(56, 189, 248, 0.28)",
        tags: ["PHP", "PostgreSQL", "Docker", "JavaScript"],
        about: "<strong>Market_piece</strong> est une plateforme de marché conçue pour fluidifier la navigation dans un catalogue volumineux. Le projet intègre des requêtes de recherche optimisées et un environnement conteneurisé pour garantir fiabilité et déploiement rapide.",
        features: [
          "Catalogue interactif avec filtres multi-critères en temps réel.",
          "Conteneurisation de la base de données PostgreSQL via Docker.",
          "Architecture logicielle modulaire garantissant l'intégrité des données.",
          "Interface adaptative pensée pour mobile et desktop."
        ],
        live: "#",
        code: "#"
      },
      {
        id: "garage-2000",
        title: "Garage 2000",
        type: "Application Multiplateforme / SaaS",
        status: "En développement...",
        isDeployed: false,
        badge: "Desktop & Mobile",
        subtitle: "Suite applicative centralisée pour le suivi d'atelier et le diagnostic automobile.",
        role: "Architecte Logiciel & Lead Dev",
        icon: "fas fa-car",
        accent: "rgba(99, 102, 241, 0.30)",
        tags: ["Flutter", "FastAPI", "PostgreSQL"],
        about: "<strong>Garage 2000</strong> centralise les flux d'un atelier mécanique : enregistrement des véhicules, diagnostics techniques, génération de devis et suivi du planning d'intervention.",
        features: [
          "Interface Flutter unifiée pour postes Desktop et appareils mobiles.",
          "API REST FastAPI sécurisée connectée à PostgreSQL.",
          "Module de diagnostic rapide et édition de fiches d'intervention.",
          "Synchronisation multi-utilisateurs en temps réel."
        ],
        live: "#",
        code: "#"
      },
      {
        id: "freeflow",
        title: "FreeFlow",
        type: "SaaS",
        status: "Déployé",
        isDeployed: true,
        badge: "SaaS / Gestion",
        subtitle: "Plateforme de suivi des jalons de prestations indépendantes et sécurisation financière.",
        role: "Développeur Full-Stack",
        icon: "fas fa-briefcase",
        accent: "rgba(52, 211, 153, 0.26)",
        tags: ["PHP", "MySQL", "JavaScript"],
        about: "<strong>FreeFlow</strong> simplifie la relation entre freelances et clients en découpant chaque mission en jalons contrôlés. Les paiements sont validés étape par étape selon l'avancement des livrables.",
        features: [
          "Découpage dynamique des contrats en jalons de livraison.",
          "Tableau de bord interactif en JavaScript réactif.",
          "Suivi rigoureux des statuts de transaction en PHP / MySQL.",
          "Notifications et validations d'étapes en temps réel."
        ],
        live: "#",
        code: "#"
      },
      {
        id: "secured-event-tickets",
        title: "Secured Event Tickets",
        type: "Application Web / Sécurité",
        status: "Déployé",
        isDeployed: true,
        badge: "Cybersécurité / Web",
        subtitle: "Billetterie sécurisée avec validation instantanée et résistance aux pics d'affluence.",
        role: "Développeur Backend & Sécurité",
        icon: "fas fa-shield-halved",
        accent: "rgba(251, 191, 36, 0.24)",
        tags: ["Python", "PHP", "Sécurité"],
        about: "<strong>Secured Event Tickets</strong> répond aux problématiques de fraude et de charge lors d'événements. La plateforme garantit l'unicité de chaque billet électronique via un contrôle cryptographique instantané.",
        features: [
          "Génération et vérification de billets cryptographiquement uniques.",
          "Traitement fluide des requêtes lors des pics d'affluence.",
          "Protection contre le double scan et la réutilisation de QR codes.",
          "Validation en temps réel depuis un terminal mobile d'accès."
        ],
        live: "#",
        code: "#"
      },
      {
        id: "afrojapon",
        title: "AfroJapon",
        type: "Site Vitrine / Média",
        status: "Déployé",
        isDeployed: true,
        badge: "Portail Média / UI",
        subtitle: "Portail média interculturel avec cartes d'activités dynamiques et flux d'actualités.",
        role: "Développeur Frontend",
        icon: "fas fa-globe",
        accent: "rgba(244, 114, 182, 0.24)",
        tags: ["Web UI", "JavaScript", "CSS3"],
        about: "<strong>AfroJapon</strong> met en lumière les échanges culturels à travers un portail éditorial fluide présentant actualités, événements et contenus multimédias.",
        features: [
          "Agencement moderne en grille de cartes dynamiques.",
          "Chargement optimisé des flux médias et contenus.",
          "Micro-interactions fluides en CSS3 et JavaScript natif.",
          "Approche mobile-first soignée et rapide."
        ],
        live: "#",
        code: "#"
      },
      {
        id: "system-gestion-scolaire",
        title: "Système de Gestion Scolaire",
        type: "Application Web",
        status: "Déployé",
        isDeployed: true,
        badge: "Dashboard / Admin",
        subtitle: "Plateforme administrative avec routeur d'accès personnalisé et indicateurs statistiques.",
        role: "Développeur Full-Stack",
        icon: "fas fa-graduation-cap",
        accent: "rgba(56, 189, 248, 0.26)",
        tags: ["PHP", "SQL", "Dashboard"],
        about: "Plateforme complète dédiée aux établissements scolaires pour piloter inscriptions, suivi des notes, absences et tableaux de bord de performance.",
        features: [
          "Routeur d'accès sur-mesure pour le contrôle fin des rôles et droits.",
          "Tableaux de bord analytiques avec compteurs d'activité.",
          "Couche d'abstraction SQL sécurisée contre les injections.",
          "Génération centralisée des récapitulatifs et bulletins."
        ],
        live: "#",
        code: "#"
      }
    ],
    contact: {
      email: "contact@darkshadow.dev",
      location: "Côte d'Ivoire",
      socials: [
        { name: "GitHub", icon: "fab fa-github", url: "https://github.com" },
        { name: "Discord", icon: "fab fa-discord", url: "https://discord.com" },
        { name: "LinkedIn", icon: "fab fa-linkedin-in", url: "https://linkedin.com" }
      ]
    }
  },
  en: {
    bio: {
      short: "Computer Science & Application Development student passionate about building modern, high-performance software.",
      long: "Focused on web, mobile, and desktop engineering, I combine clean software architecture with crisp, responsive user interfaces.",
      tags: ["Application Development", "Full-Stack", "Mobile First", "Clean Code", "Linux Environments"]
    },
    stats: [
      { label: "BUILT PROJECTS", number: "6", desc: "4 deployed & 2 in active development" },
      { label: "CORE STACK", number: "6+", desc: "Technologies used daily" },
      { label: "ENVIRONMENT", number: "Linux", desc: "Optimized & containerized workflows" }
    ],
    skills: [
      { name: "Flutter & Cross-Platform", percent: 88, icon: "fas fa-mobile-screen-button" },
      { name: "Python & FastAPI", percent: 85, icon: "fab fa-python" },
      { name: "PHP (Native & Modern)", percent: 82, icon: "fab fa-php" },
      { name: "PostgreSQL & MySQL", percent: 80, icon: "fas fa-database" },
      { name: "JavaScript & Frontend", percent: 78, icon: "fab fa-js" },
      { name: "Linux Administration", percent: 85, icon: "fab fa-linux" }
    ],
    projects: [
      {
        id: "market-piece",
        title: "Market_piece",
        type: "E-Commerce / SaaS",
        status: "In development...",
        isDeployed: false,
        badge: "E-Commerce & DB",
        subtitle: "E-commerce platform featuring an interactive catalog and containerized database.",
        role: "Lead Developer & DB Architect",
        icon: "fas fa-store",
        accent: "rgba(56, 189, 248, 0.28)",
        tags: ["PHP", "PostgreSQL", "Docker", "JavaScript"],
        about: "<strong>Market_piece</strong> is a marketplace platform built to keep navigation fast across large product catalogs, combining optimized search queries with a containerized deployment stack.",
        features: [
          "Interactive catalog with real-time multi-criteria filtering.",
          "Containerized PostgreSQL database managed with Docker.",
          "Modular backend architecture ensuring data integrity.",
          "Fully responsive interface across mobile and desktop."
        ],
        live: "#",
        code: "#"
      },
      {
        id: "garage-2000",
        title: "Garage 2000",
        type: "Cross-Platform App / SaaS",
        status: "In development...",
        isDeployed: false,
        badge: "Desktop & Mobile",
        subtitle: "Centralized multi-device suite for workshop tracking and automotive diagnostics.",
        role: "Software Architect & Lead Dev",
        icon: "fas fa-car",
        accent: "rgba(99, 102, 241, 0.30)",
        tags: ["Flutter", "FastAPI", "PostgreSQL"],
        about: "<strong>Garage 2000</strong> streamlines automotive workshop operations: vehicle intake, technical diagnostics, estimates, and repair scheduling in a unified app.",
        features: [
          "Unified Flutter interface for both desktop stations and mobile devices.",
          "Secured FastAPI REST backend backed by PostgreSQL.",
          "Fast diagnostic workflow and service report generation.",
          "Real-time multi-user state synchronization."
        ],
        live: "#",
        code: "#"
      },
      {
        id: "freeflow",
        title: "FreeFlow",
        type: "SaaS",
        status: "Deployed",
        isDeployed: true,
        badge: "SaaS / Management",
        subtitle: "Freelance milestone tracking platform with step-by-step payment security.",
        role: "Full-Stack Developer",
        icon: "fas fa-briefcase",
        accent: "rgba(52, 211, 153, 0.26)",
        tags: ["PHP", "MySQL", "JavaScript"],
        about: "<strong>FreeFlow</strong> clarifies collaboration between freelancers and clients by breaking projects into verifiable milestones, releasing payments progressively as deliverables are approved.",
        features: [
          "Dynamic breakdown of contracts into delivery milestones.",
          "Interactive dashboard built with responsive JavaScript.",
          "Reliable transaction state tracking in PHP / MySQL.",
          "Real-time milestone notifications and approvals."
        ],
        live: "#",
        code: "#"
      },
      {
        id: "secured-event-tickets",
        title: "Secured Event Tickets",
        type: "Web App / Security",
        status: "Deployed",
        isDeployed: true,
        badge: "Cybersecurity / Web",
        subtitle: "Secure ticketing platform with instant validation and high-traffic resilience.",
        role: "Backend & Security Developer",
        icon: "fas fa-shield-halved",
        accent: "rgba(251, 191, 36, 0.24)",
        tags: ["Python", "PHP", "Security"],
        about: "<strong>Secured Event Tickets</strong> prevents ticket fraud and entry bottlenecks at live events by cryptographically verifying every digital pass in milliseconds.",
        features: [
          "Cryptographically unique ticket generation and verification.",
          "Smooth request handling under peak attendance spikes.",
          "Anti-replay protection preventing duplicate QR code scans.",
          "Real-time validation through mobile check-in terminals."
        ],
        live: "#",
        code: "#"
      },
      {
        id: "afrojapon",
        title: "AfroJapon",
        type: "Media Portal / Showcase",
        status: "Deployed",
        isDeployed: true,
        badge: "Media Portal / UI",
        subtitle: "Cross-cultural media portal with dynamic activity cards and news feeds.",
        role: "Frontend Developer",
        icon: "fas fa-globe",
        accent: "rgba(244, 114, 182, 0.24)",
        tags: ["Web UI", "JavaScript", "CSS3"],
        about: "<strong>AfroJapon</strong> highlights cultural exchange through a smooth editorial portal showcasing news, events, and curated multimedia cards.",
        features: [
          "Modern responsive grid layout with dynamic cards.",
          "Optimized media feed loading and rendering.",
          "Smooth CSS3 and vanilla JavaScript micro-interactions.",
          "Fast, mobile-first reading experience."
        ],
        live: "#",
        code: "#"
      },
      {
        id: "system-gestion-scolaire",
        title: "School Management System",
        type: "Web Application",
        status: "Deployed",
        isDeployed: true,
        badge: "Dashboard / Admin",
        subtitle: "Administration platform featuring a custom access router and analytics widgets.",
        role: "Full-Stack Developer",
        icon: "fas fa-graduation-cap",
        accent: "rgba(56, 189, 248, 0.26)",
        tags: ["PHP", "SQL", "Dashboard"],
        about: "Complete administration suite built for schools to manage student enrollment, grading, attendance tracking, and institutional performance metrics.",
        features: [
          "Custom access router enforcing fine-grained roles and permissions.",
          "Statistical dashboards with live metric counters.",
          "Parameterized SQL abstraction layer preventing injections.",
          "Centralized grade summaries and report card generation."
        ],
        live: "#",
        code: "#"
      }
    ],
    contact: {
      email: "contact@darkshadow.dev",
      location: "Ivory Coast",
      socials: [
        { name: "GitHub", icon: "fab fa-github", url: "https://github.com" },
        { name: "Discord", icon: "fab fa-discord", url: "https://discord.com" },
        { name: "LinkedIn", icon: "fab fa-linkedin-in", url: "https://linkedin.com" }
      ]
    }
  }
};
