export const projects = [
  {
    slug: 'math-assistant',
    title: 'Math Assistant',
    type: 'Software product',
    summary: 'A web application for organizing and executing mathematical formulas through a reusable formula engine.',
    stack: ['Java', 'Spring Boot', 'React', 'MongoDB', 'AWS'],
    detail: 'The project explores a full-stack architecture with a REST API, formula execution, authentication and a React interface. Subscription features and future data-storage decisions are part of the product roadmap, not presented as completed capabilities.',
    links: [{ label: 'Backend source', url: 'https://github.com/cpereiramt/Math-assistant' }, { label: 'Frontend source', url: 'https://github.com/cpereiramt/math-assistant-ui' }]
  },
  {
    slug: 'hub-da-web',
    title: 'Hub da Web',
    type: 'Technical publishing platform',
    summary: 'A technical resource for practical software development tutorials, troubleshooting and developer tools.',
    stack: ['Next.js', 'AWS S3', 'CloudFront', 'GitHub Actions'],
    detail: 'A static publishing platform focused on practical engineering content, internationalization and an automated delivery workflow. Its technical roadmap includes content quality, search visibility, developer tools and analytics.',
    links: [{ label: 'Visit website', url: 'https://hubdaweb.com.br/' }, { label: 'Source code', url: 'https://github.com/cpereiramt/hubDaWebBlogNextJS' }]
  }
] as const;
