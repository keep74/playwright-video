const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',

  use: {
    browserName: 'chromium',
    headless: true,

    viewport: {
      width: 390,
      height: 844
    },

    video: 'on'
  }
});
