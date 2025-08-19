const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    baseUrl: 'https://new.staging.we-mind.app/session?lang=us'
  },
  chromeWebSecurity: false
});
