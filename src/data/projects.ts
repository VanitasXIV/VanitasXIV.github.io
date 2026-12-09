export type ProjectCategory = 'University' | 'Personal' | 'Hackathon'

export type Project = {
  id: string
  title: string
  description: string
  /** Path inside /public. Without one, the card shows a placeholder. */
  image?: string
  category: ProjectCategory
  tags: string[]
  links: {
    code?: string
    demo?: string
  }
}

export const PROJECTS: Project[] = [
  {
    id: 'portfolio',
    title: 'This Portfolio',
    description:
      'Single-page site built with React and TypeScript, featuring a procedural 3D city rendered with Three.js, CSS Modules and a responsive, accessible layout.',
    image: '/images/projects/portfolio.jpg',
    category: 'Personal',
    tags: ['React', 'TypeScript', 'Three.js', 'Vite'],
    links: {
      code: 'https://github.com/VanitasXIV/VanitasXIV.github.io',
      demo: 'https://vanitasxiv.github.io/',
    },
  },
  {
    id: 'lol-telemetry',
    title: 'LoL Match Telemetry',
    description:
      'Full-stack app that analyzes League of Legends matches: PostgreSQL for matches and players, InfluxDB for per-minute time series, a Spring Boot API and a React dashboard. Final project for the Databases course.',
    image: '/images/projects/lol-telemetry.png',
    category: 'University',
    tags: ['React', 'Kotlin', 'Spring Boot', 'PostgreSQL', 'InfluxDB', 'Docker'],
    links: { code: 'https://github.com/VanitasXIV/tp-integrador-bbdd-lol' },
  },
  {
    id: 'kopi',
    title: 'Kopi - AI Chatbot',
    description:
      'AI assistant that answers company questions from a knowledge base using Azure OpenAI, with a React chat interface and a Chrome extension that embeds it on any page. Winner of the Kopius Hackathon 2025.',
    category: 'Hackathon',
    tags: ['React', 'TypeScript', 'Node.js', 'Azure OpenAI', 'Chrome Extension'],
    links: { code: 'https://github.com/VanitasXIV/Kopi' },
  },
  {
    id: 'steam-text-editor',
    title: 'Steam Text Editor',
    description:
      'Web editor for writing Steam reviews and guides in BBCode, with a formatting toolbar, real-time preview, one-click copy and a dark/light theme.',
    image: '/images/projects/steam-text-editor.png',
    category: 'Personal',
    tags: ['JavaScript', 'HTML', 'CSS'],
    links: {
      code: 'https://github.com/VanitasXIV/SteamTextEditor',
      demo: 'https://steamtextedit.netlify.app/',
    },
  },
  {
    id: 'video-game-sales-nn',
    title: 'Video Game Sales Predictor',
    description:
      'Neural network that predicts whether a video game will sell over a million copies, with exploratory analysis, outlier detection, normalization and one-hot encoding. Built for the Mathematics III course.',
    image: '/images/projects/video-game-sales-nn.png',
    category: 'University',
    tags: ['Python', 'scikit-learn', 'pandas'],
    links: { code: 'https://github.com/VanitasXIV/VideoGameSalesNeuralNetwork' },
  },
  {
    id: 'snake-game',
    title: 'Snake Game',
    description:
      'The classic Snake, written in x86 Assembly for DOSBox with three difficulty levels. Final project for the Data Processing Systems course.',
    image: '/images/projects/snake-game.png',
    category: 'University',
    tags: ['Assembly x86', 'TASM', 'DOSBox'],
    links: { code: 'https://github.com/VanitasXIV/SnakeGame' },
  },
]
