/*describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://example.cypress.io')
  })
})
*/
// =============================================================
// 🧩 egresos_tests.cy.js
// Casos automatizados Cypress: TC-1 y TC-5
// =============================================================

// ==============================
// 🔸 Versión clásica (directa)
// ==============================

describe('Egresos - Validaciones del campo Fecha de Facturación', () => {
  // Configuración parametrizada
  const config = {
    baseUrl: 'https://www.comunidadfeliz.cl/'
  };

  const locators = {
    nombre: '#user_demo_name',
    loginEmailInput: '#user_demo_email',
    loginCellphoneInput: '#user_demo_number',
    userTypeselect: 'select[name="demo_type"]',
    loginButton: 'form[data-gtm-form-interact-id="0"] [name="commit"]'
  };

  beforeEach(() => {
    Cypress.on('uncaught:exception', () => false);
    cy.visit(config.baseUrl);
    cy.scrollTo(0, 600);
    cy.get(locators.nombre).should('be.visible').type('Neal');
    cy.get(locators.loginEmailInput).should('be.visible').type('nealdeoroing@hotmail.com');
    cy.get(locators.loginCellphoneInput).should('be.visible').type('3176091871');
    cy.get(locators.userTypeselect).eq(0)
      .should('exist')
      .select('administrador', { force: true })
      .should('have.value', 'administrador');
    cy.get(locators.loginButton).click();
  });

  // ==================================
  // ✅ TC-1: Setting deshabilitada
  // ==================================
  it.only('CFEG-5 - Validar la creación de un egreso registrando los campos obligatorios, sin el campo "Fecha de facturación".', () => {
    cy.origin('https://app.comunidadfeliz.com', () => {
      const locators = {
        egresosMenu: 'a[href="/egresos"]',
        fechaFacturacionField: '[data-testid="fecha-facturacion"]',
        descripcionInput: '#description-field',
        montoInput: '#service_billing_price',
        guardarButton: '#submit_button_service_billing',
        successMessage: '#flash_notice'
      }
      cy.get('button.close-tour-modal').should('be.visible').click();
      cy.get(locators.egresosMenu)
        .should('exist')
        .should('be.visible')
        .click();
      cy.wait(5000);
      cy.get('div[data-intro="Agregar nuevo egreso."]').eq(0).should('be.visible').click()
      cy.get('body').then(($body) => {
        if ($body.find(locators.fechaFacturacionField).length > 0) {
          cy.get(locators.fechaFacturacionField).should('not.be.visible');
        } else {
          cy.log('✅ Campo "Fecha de facturación" no presente en el DOM (correcto)');
        }
      });
      cy.get(locators.descripcionInput).type('Egreso sin fecha de facturación');
      cy.get(locators.montoInput).type('10000');
      cy.get(locators.guardarButton).click({force:true});

      // Validar éxito
      cy.get(locators.successMessage)
        .should('be.visible')
        .and('contain.text', 'El egreso ha sido creado exitosamente.');
      });
    });
  });