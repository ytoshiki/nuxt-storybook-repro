import type { StorybookConfig } from "@nuxtjs/storybook";

const config: StorybookConfig = {
  stories: ["../app/**/*.stories.@(js|jsx|ts|tsx|mdx)"],
  addons: ["@storybook/addon-vitest"],
  framework: {
    name: "@storybook-vue/nuxt",
    options: {},
  },
};
export default config;
