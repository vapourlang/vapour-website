/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */

// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docs: [
    'introduction',
    {
      type: 'category',
      label: 'The basics',
      collapsed: false,
      items: [
        'first-program',
        'variables',
        'types',
        'control-flow',
        'functions'
      ]
    },
    {
      type: 'category',
      label: 'Going further',
      collapsed: false,
      items: [
        'custom-types',
        'methods',
        'packages',
        'diagnostics'
      ]
    },
    {
      type: 'category',
      label: 'Examples',
      items: [
        'example-basic',
        'example-callbacks',
        'example-s3',
        'example-shiny'
      ]
    }
  ],

  // But you can create a sidebar manually
  /*
  tutorialSidebar: [
    'intro',
    'hello',
    {
      type: 'category',
      label: 'Tutorial',
      items: ['tutorial-basics/create-a-document'],
    },
  ],
   */
};

export default sidebars;
