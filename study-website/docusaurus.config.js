const {themes} = require('prism-react-renderer');
const lightCodeTheme = themes.github;
const darkCodeTheme = themes.dracula;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'GPU编译器工程师学习路线',
  tagline: '系统化学习GPU/NPU/TPU编译器开发',
  favicon: 'img/favicon.ico',

  url: 'https://your-username.github.io',
  baseUrl: '/',

  onBrokenLinks: 'warn',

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
          sidebarPath: './sidebars.js',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // 导航栏配置
      navbar: {
        title: 'GPU编译器学习',
        logo: {
          alt: 'Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: '学习路线',
          },
          {
            to: '/progress',
            label: '学习进度',
            position: 'left',
          },
          {
            href: 'https://github.com/your-username/study-website',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      // 页脚配置
      footer: {
        style: 'dark',
        copyright: `Copyright © ${new Date().getFullYear()} GPU Compiler Study. Built with Docusaurus.`,
      },
      // 代码高亮配置
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
      // 文档配置
      docs: {
        sidebar: {
          hideable: true,
          autoCollapseCategories: true,
        },
      },
      // 进度条
      announce: {
        content: '📚 正在学习：第三阶段 - 开源项目与实践',
        backgroundColor: '#0969da',
        textColor: '#ffffff',
        isCloseable: true,
      },
    }),

  // 自定义 Markdown 插件
  markdown: {
    mermaid: true,
  },
};

module.exports = config;
