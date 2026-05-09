describe('Login - Módulo Financeiro', () => {

  it('deve fazer login com sucesso', () => {
    cy.visit('/login')
    cy.get('#j_username').type(Cypress.env('USER'))
    cy.get('#j_password').type(Cypress.env('PASS'))
    cy.get('[type="submit"]').click()
    cy.url().should('not.include', '/login')
  })

  it('deve bloquear login com credenciais inválidas', () => {
    cy.visit('/login')
    cy.get('#j_username').type('usuario_invalido')
    cy.get('#j_password').type('senha_errada')
    cy.get('[type="submit"]').click()
    cy.url().should('include', '/login')
  })

})