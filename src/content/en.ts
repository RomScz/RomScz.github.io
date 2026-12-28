import type { Content } from './types'

export const en: Content = {
  meta: {
    title: 'Romain Sconza, React and TypeScript software engineer',
    description:
      'Software engineer at Sopra Steria in Paris. React and TypeScript applications, agentic development, certified Scrum Master. Experience with Airbus and STMicroelectronics.',
  },
  ui: {
    skipToContent: 'Skip to content',
    mainNav: 'Main navigation',
    menu: 'Menu',
    toggleTheme: 'Switch between light and dark theme',
    stack: 'Technologies',
  },
  nav: { experience: 'Experience', skills: 'Skills', about: 'About', contact: 'Contact' },
  hero: {
    role: 'Software engineer and agile coach',
    intro:
      'At Sopra Steria, I build React and TypeScript applications, and the AI agents that help my team ship them. Before that, I worked with Airbus in Hamburg and at STMicroelectronics in Rousset.',
    contact: 'Get in touch',
  },
  cv: { label: 'Download my CV', note: 'PDF' },
  experience: {
    heading: 'Experience',
    jobs: [
      {
        id: 'sopra-steria',
        startYear: '2025',
        company: 'Sopra Steria',
        context: 'Permanent position',
        place: 'Paris La Défense',
        period: 'Since October 2025',
        role: 'Full stack developer',
        missions: [
          {
            name: 'Sopra Real Estate Software',
            period: 'Since April 2026',
            highlights: [
              {
                title: 'Agents the whole team uses',
                text: 'I build custom VS Code agents and their harness. They started as a proof of concept, and every developer on the team now uses them.',
              },
              {
                title: 'Spec-Driven Development',
                text: 'I set up the team’s SDD tooling and write the technical specs that drive implementation.',
              },
              {
                title: 'Tokens well spent',
                text: 'I optimise agentic workflows to fit within client-project limits: 3,000 Copilot AI credits per month.',
              },
            ],
            points: [
              'React and TypeScript components in a micro front-end architecture, for a social housing SaaS with two major clients',
              'Dedicated task forces, developing features across different parts of the product',
              'Front-end chapter of the Technical Services team, about 15 people on a platform project of 60: two-week sprints, regular production releases, TDD and code reviews',
            ],
          },
          {
            name: 'Financial Services',
            period: 'October 2025 to March 2026',
            points: [
              'Front-end and back-end features for financial SaaS applications, with about 20 people and two projects in parallel',
              'Facilitated Scrum ceremonies: daily, sprint planning, review and retrospective',
              'Worked closely with the team’s Scrum Master on agile upskilling',
            ],
          },
        ],
        stack: ['React', 'TypeScript', 'Micro front-end', 'GitLab CI/CD', 'Docker', 'Kubernetes', 'ArgoCD'],
      },
      {
        id: 'airbus',
        startYear: '2024',
        company: 'Airbus and Sopra Steria',
        context: 'Aeroline division, international internship',
        place: 'Hamburg, Germany',
        period: 'May to August 2024',
        role: 'Scrum Master',
        missions: [
          {
            points: [
              'Supported Scrum Masters in steering agile teams at SAFe scale, on a programme of more than 100 people from Airbus and Sopra Steria',
              'Facilitated sprint plannings, dailies, reviews and retrospectives',
              'Took part in PI Plannings and SAFe events: Coach Syncs and coordination meetings',
              'Designed a skills matrix to support knowledge sharing across teams',
            ],
          },
        ],
        stack: ['SAFe', 'Scrum', 'PI Planning'],
      },
      {
        id: 'galitt',
        startYear: '2022',
        company: 'Galitt by Sopra Steria',
        context: 'Three-year work-study programme',
        place: 'Paris La Défense',
        period: 'October 2022 to September 2025',
        role: 'Software developer',
        missions: [
          {
            points: [
              'Designed and developed full-stack web and SaaS applications in an R&D setting',
              'Test-driven development and application security',
              'Implemented DevOps practices: GitLab CI/CD pipelines, containers and continuous deployment',
              'Worked in Scrum within cross-functional teams',
            ],
          },
        ],
        stack: ['React', 'TypeScript', 'Node.js', 'GitLab CI/CD', 'Docker', 'Kubernetes', 'ArgoCD'],
      },
      {
        id: 'stmicroelectronics',
        startYear: '2022',
        company: 'STMicroelectronics',
        context: 'Semiconductors',
        place: 'Rousset, France',
        period: 'April to August 2022',
        role: 'Data analytics developer',
        missions: [
          {
            points: [
              'Developed ETL jobs and tools for plant management',
              'Steered activities with business intelligence and data visualisation',
              'Contributed to the company’s digital transformation programme',
              'A plant I already knew from the inside: I worked there as a clean-room production operator in 2021',
            ],
          },
        ],
        stack: ['ETL', 'TIBCO Spotfire', 'Business intelligence'],
      },
    ],
  },
  skills: {
    heading: 'Tech specs',
    groups: [
      { name: 'Front-end', items: ['React.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Figma'] },
      { name: 'AI and agents', items: ['VS Code agents', 'Harness', 'Spec-Driven Development', 'Token optimisation'] },
      { name: 'Back-end', items: ['Node.js', 'REST APIs', 'Python', 'Django'] },
      { name: 'DevOps and cloud', items: ['Docker', 'Kubernetes', 'ArgoCD', 'CI/CD', 'Git', 'GitLab'] },
      { name: 'Agile', items: ['Scrum', 'SAFe', 'Jira', 'Miro', 'Neatro'] },
      { name: 'Practices', items: ['TDD', 'Code review', 'Accessibility'] },
    ],
    certifications: {
      heading: 'Certifications',
      items: [
        { title: 'SAFe Scrum Master', detail: 'February 2026' },
        { title: 'Professional Scrum Master I', detail: 'PSM I, Scrum.org' },
      ],
    },
    education: {
      heading: 'Education',
      items: [{ title: 'Master’s degree in engineering, computer science', detail: 'CESI École d’ingénieurs, Nanterre, 2025' }],
    },
    languages: {
      heading: 'Languages',
      items: [
        { title: 'French', detail: 'Native' },
        { title: 'English', detail: 'Advanced, C1 certified (CAE)' },
        { title: 'German', detail: 'A2 certified (KMK)' },
      ],
    },
  },
  about: {
    heading: 'About',
    paragraphs: [
      'My core strength is joining a project I have never seen, understanding it fast and adding value early. I ship complex features across very different codebases, with clean, maintainable and accessible code.',
      'I enjoy moving the team forward as much as the product. That is what led me to the Scrum Master role, alongside development.',
      'The rest of the time I follow Formula 1 and motorsport. I am also passionate about innovation, and the companies I watch most closely are Porsche, Mercedes, Apple and Anthropic, for their values. Finally, I have a soft spot for retro design, which is where the stripes running through this site come from.',
    ],
  },
  contact: { heading: 'Get in touch', location: 'Suresnes, Paris area, France' },
}
