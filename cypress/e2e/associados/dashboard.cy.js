describe('Dashboard - Associados', () => {

  beforeEach(() => {
    cy.login()
  })

  it('deve exibir o menu lateral de associados', () => {
    cy.contains('a', 'Associado').should('be.visible') // botão adicionar
    cy.contains('Relatórios').should('be.visible')
    cy.contains('Configurações').should('be.visible')
  })

  it('deve exibir o menu topo com todos os módulos', () => {
    cy.get('#navbarDropdownMenuLink').first().click()
    cy.contains('Financeiro').should('be.visible')
    cy.contains('Portaria').should('be.visible')
    cy.contains('Eventos').should('be.visible')
    cy.contains('Ambientes').should('be.visible')
  })

  it('deve navegar para financeiro pelo menu topo', () => {
    cy.get('#navbarDropdownMenuLink').first().click()
    cy.get('#dropdownSistemas_financeiro').first().click()
    cy.url().should('include', '/financeiro/visaoGeral')
  })

  it('deve navegar para financeiro pelo menu topo', () => {
    cy.get('#navbarDropdownMenuLink').first().click()
    cy.contains('a.dropdown-item', 'Financeiro').click()
    cy.url().should('include', '/financeiro/visaoGeral')
  })

})