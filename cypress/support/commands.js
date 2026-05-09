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

// Login simples — vai para /clube/home após autenticar
Cypress.Commands.add('login', () => {
  cy.visit('/login')
  cy.get('#j_username').type(Cypress.env('USER'))
  cy.get('#j_password').type(Cypress.env('PASS'))
  cy.get('[type="submit"]').click()
  cy.url().should('include', '/clube/home')
})

// Navega para o financeiro pelo menu "Módulos" no topo
Cypress.Commands.add('irParaFinanceiro', () => {
  cy.get('#navbarDropdownMenuLink').first().click()
  cy.get('#dropdownSistemas_financeiro').first().click()
  cy.url().should('include', '/financeiro/visaoGeral')
})