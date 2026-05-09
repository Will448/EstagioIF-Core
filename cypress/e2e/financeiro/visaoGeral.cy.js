// cypress/e2e/financeiro/visaoGeral.cy.js
describe('Financeiro - Visão Geral', () => {

  before(() => {
    cy.login()           // faz login → vai para /clube/home
    cy.irParaFinanceiro() // navega pelo menu topo → /financeiro/visaoGeral
  })

  beforeEach(() => {
    cy.visit('/financeiro/visaoGeral') // reutiliza a sessão já logada
  })

  it('deve exibir a visão geral do financeiro', () => {
    cy.contains('h1', 'Visão geral').should('be.visible')
  })

  it('deve exibir cards de saldo dos caixas', () => {
    cy.contains('IUGU').should('be.visible')
    cy.contains('SICREDI').should('be.visible')
    cy.contains('Total geral').should('be.visible')
  })

  it('deve exibir tabelas de contas', () => {
    cy.contains('Contas a pagar').should('be.visible')
    cy.contains('Contas a receber').should('be.visible')
    cy.contains('Contas a pagar vencidas').should('be.visible')
    cy.contains('Contas a receber vencidas').should('be.visible')
  })

  it('deve navegar para movimentações via menu lateral', () => {
    cy.contains('a', 'Movimentações').first().click()
    cy.url().should('include', '/financeiro/movimentacoes')
  })

})