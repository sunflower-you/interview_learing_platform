// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: 'intro',
      label: '首页',
    },
    {
      type: 'category',
      label: '第一阶段：编程语言',
      collapsed: false,
      items: [
        'programming/intro',
        'programming/cpp-keywords',
        'programming/cpp-core',
        'programming/python-class',
        'programming/python-libraries',
      ],
    },
    {
      type: 'category',
      label: '第二阶段：编译器理论',
      collapsed: true,
      items: [
        'compiler/intro',
      ],
    },
    {
      type: 'category',
      label: '第三阶段：开源项目',
      collapsed: true,
      items: [
        'projects/intro',
      ],
    },
    {
      type: 'category',
      label: '第四阶段：专项技能',
      collapsed: true,
      items: [
        'advanced/intro',
      ],
    },
  ],
};

module.exports = sidebars;
