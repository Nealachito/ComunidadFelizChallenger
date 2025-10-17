require('cypress-xpath');
// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

// cypress/support/commands.js
Cypress.Commands.add('clickIfVisible', (xpathSelector) => {
  cy.xpath(xpathSelector).then(($el) => {
    if ($el.length > 0) {
      cy.wrap($el).click();
      cy.log(`🟢 Click realizado en: ${xpathSelector}`);
    } else {
      cy.log(`ℹ️ Elemento no encontrado: ${xpathSelector}`);
    }
  });
});

Cypress.on('uncaught:exception', (err, runnable) => {
  // ⚠️ NO uses cy.log() aquí — usa console.log()
  console.log('⚠️ Error de aplicación ignorado:', err.message);
  return false; // Impide que Cypress falle el test
});

