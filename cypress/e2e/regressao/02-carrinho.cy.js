describe('US02 - Carrinho de compras', () => {
  beforeEach(function () {
    cy.fixture('massa').as('massa').then((massa) => {
      cy.abrirProduto(massa.produto);
      cy.adicionarAoCarrinho(1);
      cy.abrirCarrinho();
    });
  });

  it('CT04 (positivo) recalcula o total ao alterar a quantidade', function () {
    cy.dt('product-title').should('contain.text', this.massa.produto);

    cy.valorDe('product-price').then((preco) => {
      cy.alterarQuantidade(3);
      cy.contains('Product quantity updated.').should('be.visible');
      cy.dt('cart-quantity').should('have.text', '3');
      cy.valorDe('line-price').should('be.closeTo', preco * 3, 0.001);
      cy.valorDe('cart-total').should('be.closeTo', preco * 3, 0.001);
    });
  });

  it('CT05 (negativo) limita a 99 unidades quando 100 são informadas', function () {
    cy.alterarQuantidade(this.massa.limitePorItem + 1);

    cy.contains('You can order at most 99 of this product.').should('be.visible');
    cy.dt('cart-quantity').should('have.text', '99');
    cy.dt('product-quantity').should('have.value', '99');
  });

  it('CT05 (valor limite) corrige a quantidade 0 para 1', () => {
    cy.alterarQuantidade(0);

    cy.contains('Product quantity updated.').should('be.visible');
    cy.dt('product-quantity').should('have.value', '1');
  });
});
