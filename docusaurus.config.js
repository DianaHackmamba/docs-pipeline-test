// Site settings for Docusaurus.
// In session 2, replace YOUR-USERNAME in `url` with your GitHub username.

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'My docs',
  tagline: 'Built with docs-as-code',
  favicon: 'img/favicon.svg',

  url: 'https://YOUR-USERNAME.github.io',
  baseUrl: '/docs-pipeline/',

  // A broken link warns during the build instead of stopping the deploy.
  // The link check catches broken links on every pull request.
  onBrokenLinks: 'warn',

  markdown: {
    // Read .md files as plain Markdown, and .mdx files as MDX.
    format: 'detect',
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          // The docs are the whole site, so the intro page is the homepage.
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'My docs',
        logo: {
          alt: 'Site logo',
          src: 'img/favicon.svg',
        },
      },
      footer: {
        style: 'light',
        copyright: 'Built with Docusaurus and published with GitHub Pages.',
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['bash', 'yaml', 'json'],
      },
    }),
};

export default config;
