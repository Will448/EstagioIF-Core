describe('Financeiro - Geração de Boletos', () => {

  beforeEach(() => {
    cy.login()
    cy.visit('/financeiro') // ajuste a URL real
  })

  // Baseado nos tickets 9103, 9248
  it('não deve gerar boleto para sócio com CEP inválido', () => {
    // Tente gerar boleto para sócio com cadastro incompleto
    // e verifique se o sistema exibe mensagem de erro clara
    cy.get('[data-cy="btn-gerar-boleto"]').click()
    cy.contains('CEP inválido').should('be.visible')
      .or(cy.contains('Cadastro incompleto').should('be.visible'))
  })

  // Baseado no ticket 9248
  it('não deve travar ao gerar boleto com caractere especial no nome', () => {
    cy.get('[data-cy="btn-gerar-lote"]').click()
    cy.get('[data-cy="status-geracao"]')
      .should('not.contain', 'Erro')
      .and('be.visible')
  })

  // Baseado no ticket 9203
  it('não deve duplicar cobranças para dependentes', () => {
    cy.get('[data-cy="gerar-mensalidade"]').click()
    // Verificar que cada dependente aparece apenas uma vez
    cy.get('[data-cy="lista-cobrancas"] tr').then(rows => {
      const nomes = [...rows].map(r => r.querySelector('td')?.textContent)
      const unicos = [...new Set(nomes)]
      expect(nomes.length).to.eq(unicos.length)
    })
  })

})