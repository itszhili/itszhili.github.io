// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'Zhi Li';
export const SITE_DESCRIPTION = "Zhi Li's personal website.";
export const GENERATE_SLUG_FROM_TITLE = true
export const TRANSITION_API = true

// Projects shown on the site, in display order. Details (description, language,
// topics, stars, link) are fetched from GitHub at build time.
// Optional overrides: title, desc, badge, language, img (file in public/, replaces the GitHub preview image).
export const GITHUB_USER = 'itszhili';
export const PROJECTS: { repo: string; title?: string; desc?: string; badge?: string; language?: string; img?: string }[] = [
  { repo: 'llm-memory-interplay', title: 'LLM Memory Interplay', badge: 'Thesis', language: 'Python' },
  {
    repo: 'Large-language-model-based-analysis-of-code-revision-histories-for-refactoring-detection',
    title: 'LLM-based Refactoring Detection',
  },
  { repo: 'lorenz-attractor', title: 'Lorenz Attractor', img: '/lorenz.webp' },
];
