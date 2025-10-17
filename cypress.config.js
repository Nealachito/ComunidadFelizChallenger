const { defineConfig } = require("cypress");

module.exports = defineConfig({
  video: true,                 // Activa grabación
  videosFolder: 'cypress/videos', // Carpeta destino
  screenshotOnRunFailure: true, // Capturas en errores
  trashAssetsBeforeRuns: true,  // Limpia antes de cada ejecución
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
