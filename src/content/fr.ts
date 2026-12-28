import type { Content } from './types'

export const fr: Content = {
  meta: {
    title: 'Romain Sconza, ingénieur logiciel React et TypeScript',
    description:
      'Ingénieur logiciel chez Sopra Steria, à Paris. Applications React et TypeScript, développement agentique, Scrum Master certifié. Expériences avec Airbus et STMicroelectronics.',
  },
  ui: {
    skipToContent: 'Aller au contenu',
    mainNav: 'Navigation principale',
    menu: 'Menu',
    toggleTheme: 'Changer de thème, clair ou sombre',
    stack: 'Technologies',
  },
  nav: { experience: 'Expérience', skills: 'Compétences', about: 'À propos', contact: 'Contact' },
  hero: {
    role: 'Ingénieur logiciel et coach agile',
    intro:
      'Chez Sopra Steria, je développe des applications React et TypeScript, et les agents IA qui aident mon équipe à les construire. Avant cela, j’ai travaillé avec Airbus à Hambourg et chez STMicroelectronics à Rousset.',
    contact: 'Me contacter',
  },
  cv: { label: 'Télécharger mon CV', note: 'PDF' },
  experience: {
    heading: 'Expérience',
    jobs: [
      {
        id: 'sopra-steria',
        startYear: '2025',
        company: 'Sopra Steria',
        context: 'CDI',
        place: 'Paris La Défense',
        period: 'Depuis octobre 2025',
        role: 'Développeur full stack',
        missions: [
          {
            name: 'Sopra Real Estate Software',
            period: 'Depuis avril 2026',
            highlights: [
              {
                title: 'Des agents adoptés par toute l’équipe',
                text: 'Je conçois des agents VS Code sur mesure et leur harness. Partis d’une preuve de concept, ils sont aujourd’hui utilisés par tous les développeurs de l’équipe.',
              },
              {
                title: 'Spec-Driven Development',
                text: 'J’ai mis en place l’outillage SDD de l’équipe et je rédige les spécifications techniques qui guident l’implémentation.',
              },
              {
                title: 'Des tokens bien dépensés',
                text: 'J’optimise les workflows agentiques pour tenir dans les limites des projets clients : 3 000 crédits Copilot AI par mois.',
              },
            ],
            points: [
              'Composants React et TypeScript dans une architecture micro front-end, pour un SaaS de logement social (deux grands clients)',
              'Participation à des task forces dédiées, sur différentes parties du produit',
              'Chapitre front-end de l’équipe Technical Services, environ 15 personnes sur un projet plateforme qui en réunit 60 : sprints de deux semaines, mises en production régulières, TDD et revues de code',
            ],
          },
          {
            name: 'Services financiers',
            period: 'D’octobre 2025 à mars 2026',
            points: [
              'Fonctionnalités front-end et back-end pour des applications SaaS financières, environ 20 personnes et deux projets en parallèle',
              'Animation des cérémonies Scrum : daily, sprint planning, review et rétrospective',
              'Travail étroit avec le Scrum Master de l’équipe sur la montée en compétences agile',
            ],
          },
        ],
        stack: ['React', 'TypeScript', 'Micro front-end', 'GitLab CI/CD', 'Docker', 'Kubernetes', 'ArgoCD'],
      },
      {
        id: 'airbus',
        startYear: '2024',
        company: 'Airbus et Sopra Steria',
        context: 'Division Aeroline, stage international',
        place: 'Hambourg, Allemagne',
        period: 'De mai à août 2024',
        role: 'Scrum Master',
        missions: [
          {
            points: [
              'Appui aux Scrum Masters dans le pilotage d’équipes agiles à l’échelle SAFe, sur un programme de plus de 100 personnes réunissant Airbus et Sopra Steria',
              'Animation des sprint plannings, dailies, reviews et rétrospectives',
              'Participation aux PI Plannings et aux événements SAFe : Coach Syncs, réunions de coordination',
              'Création d’une matrice de compétences pour faciliter le partage de connaissances entre équipes',
            ],
          },
        ],
        stack: ['SAFe', 'Scrum', 'PI Planning'],
      },
      {
        id: 'galitt',
        startYear: '2022',
        company: 'Galitt by Sopra Steria',
        context: 'Alternance de trois ans',
        place: 'Paris La Défense',
        period: 'D’octobre 2022 à septembre 2025',
        role: 'Développeur logiciel',
        missions: [
          {
            points: [
              'Conception et développement d’applications web et SaaS full stack, dans un cadre R&D',
              'Développement guidé par les tests (TDD) et sécurité applicative',
              'Mise en place de pratiques DevOps : pipelines CI/CD GitLab, conteneurs et déploiement continu',
              'Travail en Scrum au sein d’équipes pluridisciplinaires',
            ],
          },
        ],
        stack: ['React', 'TypeScript', 'Node.js', 'GitLab CI/CD', 'Docker', 'Kubernetes', 'ArgoCD'],
      },
      {
        id: 'stmicroelectronics',
        startYear: '2022',
        company: 'STMicroelectronics',
        context: 'Semi-conducteurs',
        place: 'Rousset',
        period: 'D’avril à août 2022',
        role: 'Développeur data analytics',
        missions: [
          {
            points: [
              'Développement d’ETL et d’outils pour le management de l’usine',
              'Pilotage d’activités par la business intelligence et la visualisation de données',
              'Contribution au programme de transformation digitale de l’entreprise',
              'Une usine que je connaissais déjà de l’intérieur : j’y ai été opérateur de production en salle blanche en 2021',
            ],
          },
        ],
        stack: ['ETL', 'TIBCO Spotfire', 'Business intelligence'],
      },
    ],
  },
  skills: {
    heading: 'Fiche technique',
    groups: [
      { name: 'Front-end', items: ['React.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Figma'] },
      { name: 'IA et agents', items: ['Agents VS Code', 'Harness', 'Spec-Driven Development', 'Optimisation des tokens'] },
      { name: 'Back-end', items: ['Node.js', 'API REST', 'Python', 'Django'] },
      { name: 'DevOps et cloud', items: ['Docker', 'Kubernetes', 'ArgoCD', 'CI/CD', 'Git', 'GitLab'] },
      { name: 'Agilité', items: ['Scrum', 'SAFe', 'Jira', 'Miro', 'Neatro'] },
      { name: 'Pratiques', items: ['TDD', 'Revue de code', 'Accessibilité'] },
    ],
    certifications: {
      heading: 'Certifications',
      items: [
        { title: 'SAFe Scrum Master', detail: 'Février 2026' },
        { title: 'Professional Scrum Master I', detail: 'PSM I, Scrum.org' },
      ],
    },
    education: {
      heading: 'Formation',
      items: [{ title: 'Diplôme d’ingénieur en informatique', detail: 'CESI École d’ingénieurs, Nanterre, 2025' }],
    },
    languages: {
      heading: 'Langues',
      items: [
        { title: 'Français', detail: 'Langue maternelle' },
        { title: 'Anglais', detail: 'Courant, certifié C1 (CAE)' },
        { title: 'Allemand', detail: 'Certifié A2 (KMK)' },
      ],
    },
  },
  about: {
    heading: 'À propos',
    paragraphs: [
      'Ma force, c’est d’arriver sur un projet que je ne connais pas, de le comprendre vite et d’y être utile tôt. Je livre des fonctionnalités complexes sur des bases de code très différentes, avec un code propre, maintenable et accessible.',
      'J’aime autant faire avancer le produit que l’équipe. C’est ce qui m’a mené au rôle de Scrum Master, en plus du développement.',
      'Le reste du temps, je suis la Formule 1 et le sport automobile. L’innovation me passionne aussi, et les entreprises que je regarde de plus près sont Porsche, Mercedes, Apple et Anthropic, pour leurs valeurs. Enfin, j’ai un faible pour le design rétro : les bandes qui traversent ce site viennent de là.',
    ],
  },
  contact: { heading: 'Me contacter', location: 'Suresnes, région parisienne' },
}
