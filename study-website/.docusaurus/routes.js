import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/__docusaurus/debug',
    component: ComponentCreator('/__docusaurus/debug', '5ff'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/config',
    component: ComponentCreator('/__docusaurus/debug/config', '5ba'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/content',
    component: ComponentCreator('/__docusaurus/debug/content', 'a2b'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/globalData',
    component: ComponentCreator('/__docusaurus/debug/globalData', 'c3c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/metadata',
    component: ComponentCreator('/__docusaurus/debug/metadata', '156'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/registry',
    component: ComponentCreator('/__docusaurus/debug/registry', '88c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/routes',
    component: ComponentCreator('/__docusaurus/debug/routes', '000'),
    exact: true
  },
  {
    path: '/progress',
    component: ComponentCreator('/progress', 'ce7'),
    exact: true
  },
  {
    path: '/docs',
    component: ComponentCreator('/docs', '88d'),
    routes: [
      {
        path: '/docs',
        component: ComponentCreator('/docs', '482'),
        routes: [
          {
            path: '/docs',
            component: ComponentCreator('/docs', '293'),
            routes: [
              {
                path: '/docs/advanced/intro',
                component: ComponentCreator('/docs/advanced/intro', '574'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/compiler/intro',
                component: ComponentCreator('/docs/compiler/intro', '615'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/intro',
                component: ComponentCreator('/docs/intro', '61d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/programming/cpp-core',
                component: ComponentCreator('/docs/programming/cpp-core', 'c51'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/programming/cpp-keywords',
                component: ComponentCreator('/docs/programming/cpp-keywords', 'd25'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/programming/intro',
                component: ComponentCreator('/docs/programming/intro', 'cc6'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/programming/python-class',
                component: ComponentCreator('/docs/programming/python-class', 'e29'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/programming/python-libraries',
                component: ComponentCreator('/docs/programming/python-libraries', '832'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/progress',
                component: ComponentCreator('/docs/progress', '423'),
                exact: true
              },
              {
                path: '/docs/projects/intro',
                component: ComponentCreator('/docs/projects/intro', 'e49'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/',
    component: ComponentCreator('/', '2e1'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
