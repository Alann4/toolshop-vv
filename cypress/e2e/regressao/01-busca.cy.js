describe('US01 - Busca de produtos', () => {
  beforeEach(() => {
    cy.fixture('massa').as('massa');
    cy.visit('/');
    // Garante que o catálogo carregou: sem isso, uma busca quebrada pareceria vazia.
    cy.dt('product-name').should('have.length.greaterThan', 0);
  });

  it('CT01 (positivo) exibe somente produtos que correspondem ao termo', function () {
    cy.buscar(this.massa.buscaValida);

    cy.dt('product-name').should('have.length.greaterThan', 0).each(($nome) => {
      expect($nome.text().toLowerCase()).to.include(this.massa.buscaValida);
    });
    cy.dt('product-name').its('length').then((qtd) => {
      cy.dt('search-result-count').should('contain.text', `${qtd} products found`);
    });
  });

  it('CT02 (negativo) informa quando nenhum produto é encontrado', function () {
    cy.buscar(this.massa.buscaInexistente);

    cy.dt('no-results').should('be.visible').and('contain.text', 'There are no products found.');
    cy.dt('product-name').should('not.exist');
  });

  it('CT02 (valor limite) não executa a busca com 2 caracteres', () => {
    cy.dt('search-query').type('ha');
    cy.dt('search-submit').click();

    cy.dt('search-term').should('not.exist');
    cy.dt('search-query').should('have.value', 'ha');
  });
});
