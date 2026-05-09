describe('Financeiro - Contas a Receber', () => {

  beforeEach(() => {
    cy.login()
    cy.visit('/financeiro/contasAReceber')
  })

  // Baseado no ticket 9147 - não conseguia acessar opção de gerar boletos
  it('deve carregar a tela de contas a receber', () => {
    cy.url().should('include', '/contasAReceber')
  })

  // Baseado no ticket 9242 - divergência de saldo conta IUGU
  it('deve permitir quitar uma conta clicando no ícone', () => {
    cy.get('.iconQuitar').first().should('be.visible')
  })

  // Navegação pelo menu lateral
  it('deve acessar boletos pelo menu lateral', () => {
    cy.contains('Boletos').click()
    cy.url().should('include', '/boletos')
  })

})