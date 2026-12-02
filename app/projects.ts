export const projects = [
  {
    slug: 'math-assistant',
    title: 'Math Assistant',
    type: 'Software product',
    summary: 'A formula execution and discovery platform with reusable mathematical expressions, a visual formula builder and versioned moderation.',
    stack: ['Java 21', 'Spring Boot', 'MongoDB', 'React', 'Vite', 'Expo'],
    problem: 'Mathematical formulas are often scattered across documents and calculators. The goal is to make formulas reusable, discoverable and executable through a consistent interface.',
    solution: 'A Spring Boot API separates formula definition from execution. Fixed and variadic inputs share one execution endpoint. Users can define private formulas using text or a visual expression tree, and administrative endpoints support review and version history.',
    architecture: ['React / Vite web client', 'Spring Boot REST API and authentication', 'Formula engine, discovery and moderation services', 'MongoDB: formulas, versions and social data'],
    decisions: [
      { title: 'Unified execution contract', detail: 'POST /api/formulas/execute supports named variables for fixed formulas and ordered value arrays for variadic formulas. Arrays preserve repeated values.' },
      { title: 'Expression-tree builder', detail: 'Builder mode derives the equation and parameters on the backend and captures snapshots of referenced public formulas, while retaining text mode for compatibility.' },
      { title: 'Moderation and version history', detail: 'Separate administrative approval, rejection and revision endpoints support controlled publication and historical versions.' },
      { title: 'Query design and testing', detail: 'Compound indexes support scoped search and discovery; service tests cover hybrid inputs, search and social interactions.' }
    ],
    delivery: 'The Gradle project targets Java 21 and Spring Boot. The web client uses React, Vite and KaTeX; a separate Expo application is also available. Deployment workflows exist for AWS EC2 and Google Cloud Run. This description documents repository capabilities, not a verified production topology.',
    roadmap: 'Subscription billing, deeper product analytics and a possible relational database migration remain topics for evaluation. No revenue or usage metrics are claimed.',
    links: [{ label: 'Backend source', url: 'https://github.com/cpereiramt/Math-assistant' }, { label: 'Web frontend', url: 'https://github.com/cpereiramt/math-assistant-ui-web' }, { label: 'Expo application', url: 'https://github.com/cpereiramt/math-assistant-ui' }],
    evidence: [{label:'Backend documentation',url:'https://github.com/cpereiramt/Math-assistant/blob/main/README.md'},{label:'Gradle configuration',url:'https://github.com/cpereiramt/Math-assistant/blob/main/build.gradle'},{label:'Web client dependencies',url:'https://github.com/cpereiramt/math-assistant-ui-web/blob/main/package.json'}]
  },
  {
    slug: 'hub-da-web',
    title: 'Hub da Web',
    type: 'Technical publishing platform',
    summary: 'A bilingual technical publishing platform with practical tutorials, developer utilities and an automated static delivery pipeline.',
    stack: ['Next.js', 'Tailwind CSS', 'AWS S3', 'CloudFront', 'GitHub Actions'],
    screenshot: {
      src: '/images/projects/hub-da-web-tools.webp',
      alt: 'Hub da Web’s Developer Tools catalog, showing utilities for JSON, Base64, timestamps and JWTs',
      width: 1025,
      height: 415,
      url: 'https://hubdaweb.com.br/en/tools/',
      linkLabel: 'Explore the developer tools'
    },
    problem: 'Developers need practical, searchable troubleshooting guides and lightweight tools. Maintaining publishing quality and discoverability becomes harder as the content library grows.',
    solution: 'A static Next.js platform organizes technical content and developer utilities, with English routes, sitemap generation and an editorial validation pipeline.',
    architecture: ['Markdown content and developer tools', 'Next.js static build and route validation', 'GitHub Actions editorial and automated tests', 'Amazon S3 and CloudFront delivery'],
    decisions: [
      { title: 'Static publishing', detail: 'Pre-rendered pages avoid a dedicated application server for content delivery and can be served through object storage and a CDN.' },
      { title: 'Developer utilities', detail: 'The tools catalog includes JSON formatting, Base64 encoding, JWT claim decoding, SQL formatting and timestamp conversion; transformation tests support maintenance.' },
      { title: 'Editorial quality gate', detail: 'Pull request validation runs editorial checks, tests, static build and route checks before production delivery.' },
      { title: 'Search and analytics foundations', detail: 'The codebase includes internationalization, sitemap generation, analytics collection scripts and corresponding tests.' }
    ],
    delivery: 'The production workflow builds static output, synchronizes it to Amazon S3 and invalidates CloudFront. Pull request validation runs separately without publishing.',
    roadmap: 'Expand useful tools, monitor organic search performance and refine content quality. No traffic, revenue or conversion metrics are claimed.',
    links: [{ label: 'Visit website', url: 'https://hubdaweb.com.br/' }, { label: 'Source code', url: 'https://github.com/cpereiramt/hubDaWebBlogNextJS' }],
    evidence: [{label:'Production workflow',url:'https://github.com/cpereiramt/hubDaWebBlogNextJS/blob/master/.github/workflows/deploy.yml'},{label:'Pull request validation',url:'https://github.com/cpereiramt/hubDaWebBlogNextJS/blob/master/.github/workflows/validate-pr.yml'},{label:'Developer tools',url:'https://github.com/cpereiramt/hubDaWebBlogNextJS/tree/master/lib/tools'}]
  }
] as const;
