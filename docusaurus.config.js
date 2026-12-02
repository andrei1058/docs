// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const {themes} = require('prism-react-renderer');
const lightCodeTheme = themes.github;
const darkCodeTheme = themes.dracula;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'andrei1058 wiki',
  tagline: 'Dinosaurs are cool',
  url: 'https://wiki.andrei1058.com',
  baseUrl: '/',
  onBrokenLinks: 'warn',
  markdown: {
    format: 'mdx',
    mdx1Compat: {
      comments: true,
      admonitions: true,
      headingIds: true,
    },
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  favicon: 'uploads/logo.png',
  organizationName: 'andrei1058.com', // Usually your GitHub org/username.
  projectName: 'docs', // Usually your repo name.

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          // Please change this to your repo.
          editUrl: 'https://github.com/andrei1058/docs/edit/main/',
          showLastUpdateAuthor: true,
          showLastUpdateTime: true
        },
        blog: {
          showReadingTime: true,
          // Please change this to your repo.
          editUrl:
            'https://github.com/andrei1058/docs/edit/main/',
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: 'andrei1058 Docs',
        logo: {
          alt: 'andrei1058',
          src: 'uploads/logo.png',
        },
        items: [
          {
            href: 'https://wiki.andrei1058.com/',
            label: 'Home',
            position: 'left',
          },
          {
            to: '/docs/SkyGiants1058/',
            position: 'left',
            label: 'SkyGiants1058',
          },
          {
            type: 'doc',
            docId: 'BedWars1058/home',
            position: 'left',
            label: 'BedWars1058',
          },
          {
            type: 'doc',
            docId: 'BedWarsProxy/getting-started',
            position: 'left',
            label: 'BedWarsProxy',
          },
          {
            type: 'doc',
            docId: 'SteveSus/home',
            position: 'left',
            label: 'SteveSus',
          },
          {
            href: 'https://github.com/andrei1058',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: 'SkyGiants1058',
                to: '/docs/SkyGiants1058/',
              },
              {
                label: 'BedWars1058',
                to: '/docs/BedWars1058',
              },
              {
                label: 'BedWarsProxy',
                to: '/docs/BedWarsProxy',
              },
              {
                label: 'SteveSus',
                to: '/docs/SteveSus',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'GitHub Issues',
                href: 'https://github.com/andrei1058/docs/issues',
              },
              {
                label: 'Email',
                href: 'mailto:andrew.dascalu@gmail.com',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/andrei1058',
              },
              {
                label: 'Maven',
                href: 'https://wiki.andrei1058.com/docs/BedWars1058/developers/maven',
              },
              {
                label: 'Javadocs',
                href: 'https://javadocs.andrei1058.com/BedWars1058/',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Andrei1058.com | Built with Docusaurus.`,
      },
      "colorMode": {
        "defaultMode": "dark",
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
        additionalLanguages: ['java', 'yaml']

      },
    }),
};

module.exports = config;
