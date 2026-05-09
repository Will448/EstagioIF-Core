// cypress/e2e/financeiro/fluxoCompleto.cy.js
describe('Fluxo Completo - Login até Financeiro', () => {

  it('deve percorrer o fluxo completo do usuário', () => {
    // 1. Login
    cy.visit('/login')
    cy.get('#j_username').type(Cypress.env('USER'))
    cy.get('#j_password').type(Cypress.env('PASS'))
    cy.get('[type="submit"]').click()

    // 2. Dashboard de Associados
    cy.url().should('include', '/clube/home')
    cy.log('✅ Chegou no dashboard de Associados')

    // 3. Navega para Financeiro pelo menu topo
    cy.contains('Módulos').click()
    cy.get('#dropdownSistemas_financeiro').first().click()

    // 4. Visão Geral do Financeiro
    cy.url().should('include', '/financeiro/visaoGeral')
    cy.contains('Visão geral').should('be.visible')
    cy.log('✅ Chegou no módulo Financeiro')

    // 5. Acessa Contas a Receber
    cy.contains('a', 'Contas a receber').first().click()
    cy.url().should('include', '/contasAReceber')
    cy.log('✅ Chegou em Contas a Receber')

    // 6. Volta para visão geral
    cy.visit('/financeiro/visaoGeral')
    cy.contains('Visão geral').should('be.visible')
    cy.log('✅ Fluxo completo executado com sucesso')
  })

})